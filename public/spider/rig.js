export const meshes=[[0, 9504, 9030], [1, 9504, 9030], [2, 2880, 2622], [3, 2880, 2622], [4, 2880, 2622], [5, 2880, 2622], [8, 2880, 2622], [6, 2880, 2622], [7, 540, 432]], parts=[0, 1, 2, 3, 6, 4, 5, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 2, 3, 6, 4, 5, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8];
export const vertex=`#version 300 es
precision highp float;
precision highp int;
in vec3 pos,nor;
uniform mat3 M;
uniform vec3 O;
uniform float zoom;
out vec3 N,P,S,fiber;
uniform bool light;

void main(){
fiber=M[1];P=pos;N=M*nor;vec3 v=M*pos+O;
vec3 L=normalize(vec3(-.52,.76,.62));
vec3 U=normalize(cross(vec3(0.,1.,0.),L));
S=vec3(dot(v,U),dot(v,cross(L,U)),-dot(v,L))/150.;
gl_Position=light?vec4(S,1.):vec4(v.xy*zoom/400.,-v.z/220.,1.-v.z/480.);
}`, fragment=`#version 300 es
precision highp float;
precision highp int;
in vec3 N,P,S,fiber;
uniform bool light;
uniform sampler2D sm;
uniform int id;
out vec4 color;
float line(vec2 p,vec2 a,vec2 b){
 vec2 h=b-a;return length(p-a-h*clamp(dot(p-a,h)/dot(h,h),0.,1.));
}
void main(){
 if(light){color=vec4(1.);return;}
 vec3 n=normalize(N);
 float x=abs(P.x),y=P.y,z=P.z;
 float u=atan(P.x,P.z),v=y;
 bool red=true;bool gold=false;bool black=false;bool white=false;
 if(id==0){
   float trim=x-(9.+max(y-26.,0.)*.82);
   red=y>5.+.19*x && (y<11.+.17*x||trim<0.);
   black=abs(trim)<.8 && y>12.+.17*x;
   gold=abs(trim-.9)<.3 && y>12.+.17*x;
   if(z>0.){
    vec2 q=vec2(x,y-43.);
    black=length(q*vec2(.62,.31))<1. || length((q-vec2(0,3.6))*vec2(.83,.8))<1.;
    for(int i=0;i<4;i++){
     float s=i<2?1.:-1.,k=float(i%2);
     vec2 j=vec2(4.+k*2.,s*(2.+k*1.6));
     black=black||line(q,vec2(0,s),j)<.51||line(q,j,vec2(3.+k*3.,s*(8.-k*2.)))<.38;
    }
   }
   v+=2.*cos(4.*u);
 }
 if(id==1){
   u=atan(P.x,y+1.);v=length(vec2(P.x,y+1.));
   if(z<0.)v=33.-v;
   if(z>0.){
    float a=(x-1.)/9.4;
    float top=-.1+5.9*a+1.4*a*a;
    float bottom=-.1-5.55*sqrt(max(0.,1.-pow(abs(a-.54)/.54,2.)))+2.65*a*a;
    float edge=min(min(top-y,y-bottom),min(x-1.,10.6-x-.12*(7.-y)));
    black=edge>-.35;white=edge>1.28;
   }
 }
 if(id==2){red=false;black=abs(abs(u)-1.95)<.085;}
 if(id==3){red=y>12.;black=abs(y-12.)<1.5;gold=abs(y-14.)<.5;}
 if(id==4){red=y<14.;black=abs(y-14.)<1.2;}
 if(id==5){red=y>6.;black=abs(y-6.)<1.5;gold=abs(y-8.)<.6;}
 if(id==8){black=z>4.3||y>19.||abs(y-7.)<.8;gold=abs(y-8.)<.35;}
 if(id==5){black=black||y>22.||abs(u)>2.65;}
 if(id==4){red=red||abs(u)<.43;black=black&&abs(u)>.43;}
 if(id==3){black=black||abs(u)>2.65;}
 float a=u*(id==1?14.:id==0?20.:10.)/6.283185;
 float b=v/(id==1?3.45:5.)+.115*cos(6.283185*a);
 float grid=min(abs(fract(a+.5)-.5),abs(fract(b+.5)-.5));
 // Filter the raised suit seams at small scales to avoid sparkling in motion.
 float footprint=clamp(.5*fwidth(grid),.008,.16);
 float seam=1.-smoothstep(.032-footprint,.044+footprint,grid);
 vec3 base=red?vec3(.78,.073,.098):vec3(.043,.109,.255);
 if(red && id!=7){
   base=mix(base,vec3(.05,.047,.063),seam*.92);
   base+=.085*exp(-pow(abs(grid-.06)*43.,2.))*(1.-footprint*5.);
 }
 if(black)base=vec3(.022,.022,.036);
 if(gold)base=vec3(.91,.57,.19);
 if(white)base=vec3(.87,.94,1.);
 // Compression folds collect around the knees, elbows and waist.
 float crease=0.;
 if(id>=2 && id<=5){
   float joint=min(abs(y-3.),abs(y-26.));
   crease=exp(-joint*.25)*sin(2.35*y+2.5*cos(u*2.));
 }else if(id==0){
   crease=exp(-abs(y-10.)*.21)*sin(1.75*y+3.*cos(u*2.));
 }
 float weave=sin(76.*u+6.6*y)*sin(76.*u-6.6*y);
 float grain=.5*sin(12.*P.x+9.*P.z)*cos(12.*P.y-8.*P.z);
 vec3 L=normalize(vec3(-.52,.76,.62));
 float fabric=1.-smoothstep(.18,.85,length(fwidth(P))); weave*=fabric;grain*=fabric;
 if(!white && !gold){
   n=normalize(n+vec3(.048*weave,.045*grain+.13*crease,0.));
   base*=1.+.105*crease;
 }
 float key=max(0.,dot(n,L));
 float rim=pow(max(0.,1.-abs(n.z)),3.);
 float gloss=max(0.,dot(n,normalize(L+vec3(0,0,1))));
 float spec=pow(gloss,gold?78.:black?46.:22.);
 float occ=0.;
 vec3 q=S*.5+.5;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  float gap=q.z-texture(sm,q.xy+vec2(i,j)*.0022).r;
  occ+=smoothstep(.0025,.009,gap)*.111;
 }
 float sky=max(0.,n.y);
 vec3 fill=vec3(.174,.24,.41)*pow(max(0.,dot(n,normalize(vec3(.84,.14,-.28)))),3.);
 // Warm key, cool skylight and a softer grazing highlight on the cloth.
 vec3 direct=base*key*.8+vec3(1.,.94,.87)*spec*(gold?.62:black?.24:.16);
 vec3 rgb=direct*(1.-occ*.74)+base*(.4+.12*n.y+.07*weave+.065*grain);
 rgb+=vec3(.39,.52,.73)*rim*.43+fill*.82+vec3(.10,.116,.16)*sky*sky;
 rgb+=vec3(.19,.105,.068)*pow(max(0.,dot(n,normalize(vec3(-.86,.22,-.45)))),3.);
 rgb+=vec3(.068,.074,.10)*pow(1.-abs(n.z),1.8);
 // Warm diffusion under the cloth and silk sheen along the local weave.
 if(!white && !black && !gold && id!=7){
   float wrap=clamp((dot(n,L)+.42)/1.42,0.,1.);
   rgb+=base*vec3(.93,.48,.34)*max(0.,wrap-key)*(1.-.55*occ);
   vec3 h=normalize(L+vec3(0.,0.,1.));
   vec3 thread=fiber-n*dot(fiber,n);
   float len=length(thread);
   float along=dot(thread/max(len,.001),h);
   float sheen=exp(-42.*along*along)*pow(gloss,5.)*smoothstep(.03,.4,len);
   rgb+=mix(base,vec3(.87,.9,1.),.62)*(.29*sheen+.17*rim)*(1.-.68*occ);
 }
 if(white){
   vec3 reflected=reflect(vec3(0.,0.,-1.),n);
   float horizon=smoothstep(-.12,.17,reflected.y);
   rgb=mix(vec3(.55,.63,.72),vec3(.95,.98,1.),horizon);
   float glint=exp(-140.*pow(abs(reflected.y-.46+.18*reflected.x),2.));
   rgb+=.44*pow(gloss,65.)+.16*rim+.17*glint;
   rgb*=1.-.22*occ;
 }
 color=vec4(rgb,1.);
}`;
