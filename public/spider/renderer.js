import {meshes,parts,vertex,fragment} from './rig.js';

export function renderer(canvas, bytes) {
  const g=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true});
  if(!g) throw Error('WebGL 2 unavailable');
  const program=g.createProgram();
  for (const [type,source] of [[g.VERTEX_SHADER,vertex],[g.FRAGMENT_SHADER,fragment]]) {
    const shader=g.createShader(type);
    g.shaderSource(shader,source); g.compileShader(shader);
    if(!g.getShaderParameter(shader,g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(shader));
    g.attachShader(program,shader); g.deleteShader(shader);
  }
  g.linkProgram(program);
  if(!g.getProgramParameter(program,g.LINK_STATUS)) throw Error(g.getProgramInfoLog(program));
  g.useProgram(program);
  const loc=name=>g.getUniformLocation(program,name);
  const M=loc('M'), O=loc('O'), id=loc('id'), light=loc('light'), zoom=loc('zoom');
  let offset=0;
  const buffers=[];
  function upload(type,view){
    const b=g.createBuffer(); buffers.push(b);
    g.bindBuffer(type,b);g.bufferData(type,view,g.STATIC_DRAW);
    offset+=view.byteLength;
  }
  const geometry=meshes.map(([material,n,count])=>{
    const vao=g.createVertexArray();g.bindVertexArray(vao);
    upload(g.ARRAY_BUFFER,new Float32Array(bytes,offset,n));
    upload(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(bytes,offset,count));
    ['pos','nor'].forEach((key,i)=>{
      const a=g.getAttribLocation(program,key);g.enableVertexAttribArray(a);
      g.vertexAttribPointer(a,3,g.FLOAT,false,24,i*12);
    });
    return {vao,material,count};
  });
  const data=new Int16Array(bytes,offset), stride=3+7*parts.length;
  const joints=parts.map(i=>({...geometry[i],m:new Float32Array(9),o:new Float32Array(3)}));
  const depth=g.createTexture(), fb=g.createFramebuffer();
  g.bindTexture(g.TEXTURE_2D,depth);
  g.texStorage2D(g.TEXTURE_2D,1,g.DEPTH_COMPONENT24,768,768);
  for(const k of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.NEAREST);
  g.bindFramebuffer(g.FRAMEBUFFER,fb);
  g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,depth,0);
  g.drawBuffers([g.NONE]);g.readBuffer(g.NONE);
  if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('Shadow buffer unavailable');
  g.enable(g.DEPTH_TEST);
  // Shortest-path normalized quaternion interpolation keeps limbs rigid in reverse.
  function pose(t){
    const frame=Math.max(0,Math.min(.999999,(t-.83)/17.22))*(data.length/stride-1);
    const base=Math.floor(frame)*stride, f=frame%1;
    const read=(i,sign=1)=>data[base+i]*(1-f)+sign*f*data[base+i+stride];
    let i=3;
    for(const {m,o} of joints){
      for(let k=0;k<3;k++)o[k]=read(i++)/180;
      let dot=0;
      for(let k=0;k<4;k++)dot+=data[base+i+k]*data[base+i+k+stride];
      const sign=dot<0?-1:1;
      let x=read(i++,sign),y=read(i++,sign),z=read(i++,sign),w=read(i++,sign);
      const q=2/(x*x+y*y+z*z+w*w);
      m.set([1-q*(y*y+z*z),q*(x*y+w*z),q*(x*z-w*y),
        q*(x*y-w*z),1-q*(x*x+z*z),q*(y*z+w*x),
        q*(x*z+w*y),q*(y*z-w*x),1-q*(x*x+y*y)]);
    }
    return [read(0)/16,read(1)/16,read(2)/4096];
  }
  function paint(scale){
    g.uniform1f(zoom,scale);
    for(const shadow of [true,false]){
      const size=shadow?768:canvas.width;
      g.bindTexture(g.TEXTURE_2D,shadow?null:depth);
      g.bindFramebuffer(g.FRAMEBUFFER,shadow?fb:null);
      g.viewport(0,0,size,size);
      g.clear(g.DEPTH_BUFFER_BIT|g.COLOR_BUFFER_BIT);
      g.uniform1i(light,+shadow);
      for(const {vao,material,count,o,m} of joints){
        g.bindVertexArray(vao);
        g.uniformMatrix3fv(M,false,m);g.uniform3fv(O,o);g.uniform1i(id,material);
        g.drawElements(g.TRIANGLES,count,g.UNSIGNED_SHORT,0);
      }
    }
  }
  function destroy(){
    geometry.forEach(({vao})=>g.deleteVertexArray(vao));
    buffers.forEach(b=>g.deleteBuffer(b));g.deleteFramebuffer(fb);g.deleteTexture(depth);g.deleteProgram(program);
  }
  return {pose,paint,joints,destroy};
}
