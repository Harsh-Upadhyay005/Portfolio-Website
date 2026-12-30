import {renderer} from './renderer.js';
const clamp=x=>Math.max(0,Math.min(1,x));
function smooth(x){x=clamp(x);return x*x*(3-2*x)}
const ease=(a,b,x)=>smooth((x-a)/(b-a));
const P=2.56, start=1.72;
const ids=['about','skills','hackathons','projects','blog','contact'];

// Transform an arm as a group around its shoulder, including all fingertips.
function rotateGroup(joints,first,last,angle,a=0,b=1){
  const c=Math.cos(angle),s=Math.sin(angle),pivot=joints[first].o;
  const x=pivot[a],y=pivot[b];
  for(let i=first;i<=last;i++){
    const {o,m}=joints[i],dx=o[a]-x,dy=o[b]-y;
    o[a]=x+c*dx-s*dy;o[b]=y+s*dx+c*dy;
    for(let j=0;j<9;j+=3){
      const u=m[j+a],v=m[j+b];m[j+a]=c*u-s*v;m[j+b]=s*u+c*v;
    }
  }
}

// Unfold the final seated frame at the hips and knees, then roll onto the roof.
function lieDown(j,amount){
  const turn=(first,last,angle,a=0,b=1)=>rotateGroup(j,first,last,angle*amount,a,b);
  turn(0,33,-.38,0,2);
  turn(0,33,-.65,1,2);
  // Aim each segment from its pivot, carrying all attached joints with it.
  function extend(first,last,bend,spread){
    const from=j[first].o,to=j[first+1].o;
    const dx=to[0]-from[0],dy=to[1]-from[1],dz=to[2]-from[2];
    turn(first,last,Math.atan2(dz,-dy)-bend,1,2);
    turn(first,last,spread-Math.atan2(dx,Math.hypot(dy,dz)));
  }
  for(const hip of [2,18]){
    const near=hip===2;
    extend(hip,hip+2,near?.08:.37,near?-.04:.04);
    extend(hip+1,hip+2,near?-.15:-.42,0);
    const foot=j[hip+2].m;
    turn(hip+2,hip+2,Math.atan2(foot[4],foot[5])+.28,1,2);
    const arm=hip+3;
    extend(arm,hip+15,.05,near?-.09:.09);
    extend(arm+1,hip+15,.72,near?.76:-.76);
    turn(arm+2,hip+15,.92,1,2);
  }
  turn(0,33,-1.18,0,2);
  turn(0,33,Math.PI/2);
}
export function mount(host){
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const controller=new AbortController(),{signal}=controller;
  let dispose,loading=false;
  async function init(){
    if(motion.matches||signal.aborted||loading||dispose)return;
    loading=true;
    try{
      const res=await fetch(host.dataset.rig || '/spider/rig.bin',{signal});
      if(!res.ok)throw Error('Missing rig.bin');
      const bytes=await res.arrayBuffer();
      if(signal.aborted||motion.matches)return;
      dispose=run(host,bytes);
    }catch(e){if(!signal.aborted)console.warn('Spider overlay disabled:',e)}
    finally{loading=false}
  }
  motion.addEventListener('change',()=>{if(motion.matches){dispose?.();dispose=null}else init()},{signal});
  init();
  return ()=>{controller.abort();dispose?.()};
}
function run(host,bytes){
  const events=new AbortController(), opts={signal:events.signal};
  const canvas=document.createElement('canvas'),web=document.createElement('canvas');
  const ctx=web.getContext('2d'),rig=renderer(canvas,bytes);
  const root=document.createElement('div');
  root.setAttribute('aria-hidden','true');
  root.style.cssText='position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:'+(Number(host.dataset.layer)||35);
  canvas.style.cssText='position:absolute;left:0;top:0;filter:drop-shadow(3px 8px 9px #160f294d)';
  root.append(web,canvas);host.append(root);
  let width,height,size,stops,raf=0,timer,previous=0,current=0,target=0,velocity=0;
  let action=-Infinity,lastPose=NaN,lastAction=NaN,dirty=true;
  let prevX,prevY;
  let ability=-1,previousShot=0,previousArc;
  let lastScroll=-Infinity,side=1;
  let silk;
  let rest=1,restY,findSpace=true;
  let home,atBottom=false;
  function updateTheme(){
    silk=document.documentElement.classList.contains('dark')?'#fff':'#000';
    wake();
  }
  function measure(){
    home=document.querySelector('.spider-home');
    width=document.documentElement.clientWidth;height=innerHeight;
    const ratio=Math.min(devicePixelRatio,1.6);
    web.width=Math.ceil(width*ratio);web.height=Math.ceil(height*ratio);
    web.style.width=width+'px';web.style.height=height+'px';ctx.setTransform(ratio,0,0,ratio,0,0);
    size=Math.min(width*.37,height*.42,Math.max(190,width-1080),360)*(Number(host.dataset.scale)||1);
    canvas.width=canvas.height=Math.min(896,Math.ceil(size*Math.min(3,Math.max(2,devicePixelRatio*1.5))));
    canvas.style.width=canvas.style.height=size+'px';
    const max=Math.max(0,document.documentElement.scrollHeight-height);
    const points=(host.dataset.sections||ids.join(',')).split(',').map(id=>document.getElementById(id.trim()))
      .filter(Boolean).map(el=>el.getBoundingClientRect().top+scrollY-height*.16)
      .filter(y=>y>60&&y<max-Math.max(90,height*.32)).sort((a,b)=>a-b);
    stops=[0,...points.filter((y,i)=>!i||y-points[i-1]>75),max];
    dirty=true;findSpace=true;onScroll();
  }
  function onScroll(event){
    if(event?.type==='scroll'){lastScroll=performance.now();findSpace=true}
    let i=0;
    while(i<stops.length-2&&scrollY>stops[i+1])i++;
    const fraction=clamp((scrollY-stops[i])/Math.max(1,stops[i+1]-stops[i]));
    target=(i+fraction)*6/(stops.length-1);
    if(home){
      const remaining=stops[stops.length-1]-scrollY;
      atBottom=remaining<=(atBottom?36:8);
      // Reserve the last part of the rig for a timed landing on the roof.
      target=atBottom?6:target*.945;
      if(target>5.4)action=-Infinity;
      if(!atBottom)home.removeAttribute('data-resting');
    }
    wake();
  }
  function wake(){
    if(!raf&&!document.hidden)raf=requestAnimationFrame(tick);
  }
  function power(){
    if(atBottom||(home&&target>5.4)||document.hidden||document.querySelector('#scout-player:not([hidden])'))return;
    if(performance.now()-action>2200){
      ability=(ability+1)%3;
      action=performance.now();
      wake();
    }
  }
  function throwSound(){
    if(!document.hidden && !document.querySelector('.iron-man[data-playing=true]'))
      window.dispatchEvent(new Event('spider:throw'));
  }
  function line(a,b,f){
    if(f<.005)return;
    const dx=(b[0]-a[0])*f,dy=(b[1]-a[1])*f;
    ctx.beginPath();ctx.moveTo(...a);
    const slack=Math.min(32,Math.hypot(dx,dy)*.12)*(1-f);
    ctx.quadraticCurveTo(a[0]+dx*.46+slack*.35,a[1]+dy*.46+slack,a[0]+dx,a[1]+dy);
    ctx.strokeStyle=silk;ctx.lineWidth=1.65;ctx.stroke();
    if(f>.985){
      for(let k=0;k<7;k++){
        ctx.beginPath();ctx.moveTo(...b);ctx.lineTo(b[0]+8*Math.cos(k*.9),b[1]+8*Math.sin(k*.9));ctx.stroke();
      }
    }
  }
  function tick(now){
    raf=0;
    const dt=Math.min(.16,(now-previous)/1000);previous=now;
    // Exact critically damped response, independent of screen refresh rate.
    const rate=home&&current>5.4?7:12, error=current-target, c=velocity+rate*error, decay=Math.exp(-rate*dt);
    current=target+(error+c*dt)*decay;velocity=(velocity-rate*c*dt)*decay;
    const moving=Math.abs(current-target)>.00008||Math.abs(velocity)>.001;
    if(!moving){current=target;velocity=0}
    const phase=(now-action)/1000, active=phase>=0&&phase<2.15;
    const pull=ease(.54,.98,phase)*(1-ease(1.16,2.1,phase));
    const recoil=ease(.91,1.06,phase)*(1-ease(1.06,1.32,phase));
    const sense=ease(0,.14,phase)*(1-ease(.47,.76,phase));
    const reach=ease(.21,.56,phase)*(1-ease(1.33,1.92,phase));
    // Only the portfolio has a home. Other pages retrace the opening swings.
    const p=home?clamp(current/6)*6:Math.max(0,3-Math.abs(current-3));
    const landing=home?ease(5.42,6,p):0;
    const scrollTime=start+P*p-.89*(1-ease(0,.30,p))+.96*ease(5.69,6,p);
    const arc=Math.floor((scrollTime-start+.33)/P);
    if(previousArc!==undefined && arc!==previousArc && moving && arc>=0)throwSound();
    previousArc=arc;
    // Leave the inverted pose for a web-assisted vault, then return to the scroll pose.
    const vault=(1-ease(0,.27,p))*ease(.32,1.03,phase)*(1-ease(1.08,2.11,phase));
    const t=scrollTime+(2.42-scrollTime)*vault;
    const [x,y,z]=rig.pose(t),j=rig.joints;
    const padding=size*.34+6;
    const lateral=clamp((x-255)/930);
    // Swing across while scrolling, then clear the reading column.
    const elapsed=now-lastScroll;
    const resting=elapsed>180;
    rest=clamp(rest+(resting ? dt/.62 : -dt/.22));
    if(!resting && rest===0)side=lateral>.5?1:0;
    if(resting && findSpace){
      findSpace=false;
      side=lateral>.5?1:0;
      restY=undefined;
      if(width<1250){
        const boxes=Array.from(document.querySelectorAll(
          'main :is(p,h1,h2,h3,h4,li,pre,img,video,figcaption,footer),.signature-word,a,button,input,textarea,summary'
        ),el=>el.getBoundingClientRect()).filter(r=>r.width&&r.height&&r.bottom>0&&r.top<height);
        let best=Infinity;
        const preferred=side;
        for(const edge of [preferred,1-preferred]){
          const x=edge?width-padding:padding;
          const nearby=boxes.filter(r=>r.left<x+size*.31&&r.right>x-size*.31);
          for(let y=padding+28;y<height-padding-60;y+=12){
            const overlap=nearby.reduce((sum,r)=>sum+Math.max(0,
              Math.min(r.bottom,y+size*.42)-Math.max(r.top,y-size*.42)),0);
            const score=overlap*20+Math.abs(y-height*.38)+(edge===preferred?0:100);
            if(score<best){best=score;restY=y;side=edge}
          }
        }
      }
    }
    const swing=lateral+(.5-lateral)*.19*pull;
    const sway=active?Math.sin(phase*8)*Math.sin(Math.PI*phase/2.15)*size*.035:0;
    let cx=padding+(width-2*padding)*(swing+(side-swing)*smooth(rest))+sway;
    const cy=height*(.32+.43*clamp((y-370)/337))-(.112*height)*pull+height*.023*recoil;
    const scale=size/800;
    let magnify=z*(1+.08*pull);
    let originY=Math.min(height-padding,Math.max(padding,cy+((restY??cy)-cy)*smooth(rest)));
    // Bank around the hips and let the free elbow follow its shoulder.
    const load=Math.tanh(velocity*.42)*ease(.03,.38,p)*(1-landing)*(1-reach);
    if(load){
      const beat=(scrollTime-start)/P*Math.PI;
      rotateGroup(j,0,j.length-1,.13*load*Math.cos(beat));
      for(const [i,arm] of [5,21].entries()){
        const free=.5-.5*Math.sin(beat-i*Math.PI);
        const swing=load*free*free;
        rotateGroup(j,arm,arm+12,.32*swing*Math.sin(beat-.35));
        rotateGroup(j,arm+1,arm+12,.19*swing*Math.sin(beat-.82));
      }
    }
    if(landing){
      const box=home.getBoundingClientRect();
      lieDown(j,ease(5.89,6,p));
      const bodyScale=Math.min(box.width/204,size/207);
      // Keep the head on the pillow even when the canvas limits the body length.
      cx+=(box.left+box.width*.13+bodyScale*73.44-cx)*landing;
      originY+=(box.top+box.height*.15-bodyScale*12-originY)*landing;
      magnify+=(bodyScale/scale-magnify)*landing;
      home.toggleAttribute('data-resting',atBottom&&!moving);
    }
    const point=(index,v=0)=>{
      const {m,o}=j[index],k=magnify*scale/(1-(o[2]+v*m[5])/480);
      return [cx+(o[0]+v*m[3])*k,originY-(o[1]+v*m[4])*k];
    };
    const anchors=[[width*.46,20],[width*.54,20]];
    const extra=[[width*.07,38],[width*.93,38]];
    if(width<1250){
      const edge=side?width-18:18;
      for(const anchor of anchors)anchor[0]+=(edge-anchor[0])*smooth(rest);
      for(const [i,anchor] of extra.entries()){
        anchor[0]+=(edge+(side?-1:1)*i*size*.52-anchor[0])*smooth(rest);
        anchor[1]+=(Math.max(35,originY-size)-anchor[1])*smooth(rest);
      }
    }
    // Rotate the whole rig at the waist so the hands, webs and click areas stay aligned.
    if(active && ability===2){
      rotateGroup(j,0,j.length-1,2*Math.PI*ease(.52,1.48,phase));
    }
    if(reach){
      for(const [k,shoulder,palm] of [[0,5,7],[1,21,23]]){
        const a=point(shoulder),b=point(palm),d=extra[k];
        const delta=Math.atan2(b[1]-a[1],b[0]-a[0])-Math.atan2(d[1]-a[1],d[0]-a[0]);
        rotateGroup(j,shoulder,shoulder+12,Math.atan2(Math.sin(delta),Math.cos(delta))*reach*.84);
      }
    }
    if(sense)rotateGroup(j,1,1,.15*sense);
    canvas.style.transform='translate3d('+(cx-size/2)+'px,'+(originY-size/2)+'px,0)';
    const dx=cx-(prevX??cx),dy=originY-(prevY??originY);
    const travel=Math.hypot(dx,dy);
    const streak=dirty||!dt?0:Math.min(size*.055,travel*.009/dt);
    prevX=cx;prevY=originY;
    if(dirty||moving||streak>1||t!==lastPose||lastAction!==reach||active||lastAction!==0)rig.paint(magnify);
    lastPose=t;lastAction=reach;dirty=false;
    ctx.clearRect(0,0,width,height);
    // Short directional exposure behind the sharp WebGL pass.
    if(streak>1){
      ctx.save();
      for(let i=4;i>0;i--){
        const offset=streak*i/(4*travel);
        ctx.globalAlpha=(5-i)*.038*smooth((streak-1)/4);
        ctx.drawImage(canvas,cx-size/2-dx*offset,originY-size/2-dy*offset,size,size);
      }
      ctx.restore();
    }
    if(landing){
      const unit=magnify*scale;
      ctx.save();
      ctx.translate(cx,originY+unit*12);
      ctx.scale(unit*99,unit*8);
      const shade=ctx.createRadialGradient(0,0,0,0,0,1);
      shade.addColorStop(0,'#090517cf');shade.addColorStop(1,'#09051700');
      ctx.globalAlpha=landing*landing;ctx.fillStyle=shade;ctx.fillRect(-1,-1,2,2);
      ctx.restore();
    }
    const grips=[point(7,6),point(23,6)];
    const burst=ability===1;
    const shot=burst
      ? Math.max(...[.32,.72,1.12].map(at=>ease(at,at+.14,phase)*(1-ease(at+.23,at+.39,phase))))
      : ease(.37,.61,phase)*(1-ease(1.38,1.68,phase));
    if(shot>.01 && previousShot<=.01)throwSound();
    previousShot=shot;
    for(let k=0;k<(home?6:3);k++){
      const a=start+P*k;
      line(grips[k%2],anchors[k%2],ease(a-.33,a-.1,t)*(1-ease(a+P,a+P+.13,t))*(1-shot)*(1-landing));
    }
    line(grips[1],[cx,0],(1-ease(1.59,1.73,t))*(1-shot));
    for(let k=0;k<2;k++){
      const hand=grips[k],anchor=extra[k];
      line(hand,anchor,shot);
      if(ability!==0||shot<.01)continue;
      // Two side strands and curved cross threads form a spreading capture net.
      const radius=Math.min(46,width*.065)*shot;
      const angle=Math.atan2(anchor[1]-hand[1],anchor[0]-hand[0]);
      const dx=-Math.sin(angle)*radius,dy=Math.cos(angle)*radius;
      for(const sign of [-1,1])line(hand,[anchor[0]+sign*dx,anchor[1]+sign*dy],shot);
      ctx.beginPath();
      for(const depth of [.38,.56,.76,.96]){
        const f=shot*depth;
        const x=hand[0]+(anchor[0]-hand[0])*f,y=hand[1]+(anchor[1]-hand[1])*f;
        ctx.moveTo(x-dx*f,y-dy*f);
        ctx.quadraticCurveTo(x,y+radius*.3,x+dx*f,y+dy*f);
      }
      ctx.lineWidth=1;ctx.stroke();
    }
    // Expand short radial webs where the two wrist lines strike.
    if(phase>.57&&phase<1.78){
      ctx.save();ctx.lineWidth=1.1;
      ctx.globalAlpha=burst?shot:ease(.57,.67,phase)*(1-ease(1.28,1.78,phase));
      ctx.strokeStyle=silk;
      const r=Math.min(36,width*.065)*ease(.57,.84,phase);
      for(const [x,y] of extra){
        ctx.beginPath();
        for(let n=0;n<10;n++){
          const a=n*Math.PI/5,b=a+Math.PI/5;
          ctx.moveTo(x,y);ctx.lineTo(x+r*Math.cos(a),y+r*Math.sin(a));
          for(const k of [.38,.66,.94]){
            ctx.moveTo(x+k*r*Math.cos(a),y+k*r*Math.sin(a));
            ctx.quadraticCurveTo(x+.72*k*r*Math.cos((a+b)/2),y+.72*k*r*Math.sin((a+b)/2),x+k*r*Math.cos(b),y+k*r*Math.sin(b));
          }
        }
        ctx.stroke();
      }
      ctx.restore();
    }
    if(sense){
      const [hx,hy]=point(1),r=scale*magnify*20;
      ctx.save();ctx.translate(hx,hy);ctx.globalAlpha=sense;ctx.lineCap='round';
      for(let k=0;k<11;k++){
        ctx.rotate(Math.PI*2/11);ctx.beginPath();ctx.moveTo(r,0);
        ctx.lineTo(1.25*r,-.13*r);ctx.lineTo(1.38*r,.1*r);ctx.lineTo(r*(1.6+.3*phase),0);
        ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();ctx.strokeStyle='#bd2034';ctx.lineWidth=1.4;ctx.stroke();
      }
      ctx.restore();
    }
    if(streak>1||moving||active||!resting||rest<1)wake();
  }
  const themeObserver=new MutationObserver(updateTheme);
  themeObserver.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  updateTheme();
  addEventListener('scroll',onScroll,{...opts,passive:true});
  addEventListener('resize',measure,opts);
  addEventListener('spider:power',power,opts);
  document.addEventListener('visibilitychange',wake,opts);
  canvas.addEventListener('webglcontextlost',()=>{root.hidden=true},opts);
  const observer=new ResizeObserver(measure);observer.observe(document.body);
  measure();current=target;
  if(host.dataset.idle!=='off'){
    const idle=()=>{if(!document.hidden&&Math.abs(velocity)<.04)power();timer=setTimeout(idle,14500)};
    timer=setTimeout(idle,3200);
  }
  return ()=>{home?.removeAttribute('data-resting');events.abort();clearTimeout(timer);cancelAnimationFrame(raf);observer.disconnect();themeObserver.disconnect();rig.destroy();root.remove()};
}
