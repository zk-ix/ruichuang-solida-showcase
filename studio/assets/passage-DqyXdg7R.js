import{b as K}from"./selection-IFqMglk7.js";import{u as V,v as q,L as O,w as X,e as Y,P as Q,h as Z,i as J,K as $,V as N,c as U,f as j,g as ee,k as E,r as oe,R as te}from"./three-core-D7aPPj9X.js";import{s as H}from"./localProbe-cqUhGBoz.js";import{t as ae}from"./tireMeasurements-CWl6PWog.js";import"./index-CHLwCzaJ.js";import"./react-vendor-BG5THqhU.js";import"./findFilms-D1PkMzRu.js";function re(){const d=[],l=[],u=[],o=[],x=[],i=new Y().toNonIndexed(),f=new Q().toNonIndexed(),n=new N,v=new N,a=new $;function g(r,e,s,m,w,b=[0,0,0],k=0){const z=r.attributes;a.set(...b);for(let R=0;R<z.position.count;R++)n.fromBufferAttribute(z.position,R),n.set(n.x*w[0],n.y*w[1],n.z*w[2]).applyEuler(a),d.push(n.x+m[0],n.y+m[1],n.z+m[2]),v.fromBufferAttribute(z.normal,R).applyEuler(a),l.push(v.x,v.y,v.z),u.push(...s),o.push(e),x.push(z.uv.getX(R),1-(k+1-z.uv.getY(R))/8)}const c=[.64,.63,.605],y=[.122,.15,.18],h=[.83,.85,.84],p=[.08,.097,.122],C=[.99,.312,.043],P=[6.8,7.4,8.55],M=[4.3,1.62,.24],t=(r,e,s,m)=>g(i,r,e,s,m),_=(r,e,s,m,w=0)=>g(f,4,h,e,[s,m,1],[0,w,0],r),A=Math.PI;g(f,0,h,[0,-.004,-6],[51,71,1],[-A/2,0,0]),g(f,1,c,[0,4.42,-20],[21.4,40,1],[A/2,0,0]),g(f,1,c,[0,2.21,-39.9],[21.3,4.42,1]),t(2,p,[0,.64,-39.85],[21.3,1.28,.1]);for(let r=0;r<7;r++){const e=-.36-r*6;t(1,c,[0,4.13,e],[21.3,.59,.53]),t(2,y,[0,3.85,e+.289],[21.1,.048,.035]);for(const s of[-1,1]){const m=s*6.1;t(1,c,[m,1.97,e],[.8,3.94,.68]),t(2,p,[m,.55,e],[.82,1.1,.7]),t(2,C,[m,1.16,e],[.823,.12,.708]),t(1,c,[m,3.66,e],[1.4,.21,1.12]);for(const b of[-1,1]){t(2,y,[m+b*.364,.43,e+.365],[.086,.86,.044]);for(let k=0;k<3;k++)t(2,C,[m+b*.364,.17+.22*k,e+.391],[.082,.097,.012])}r%2===0&&_(r,[m,2.51,e+.342],.65,.64),r%2===1&&_(r,[m-.402*s,2.51,e],.58,.57,-s*A/2);const w=s*1.65;for(const b of[-1,1])t(2,y,[w+b*1.1,4.1,e-.99],[.016,.622,.016]);t(2,p,[w,3.823,e-.99],[2.76,.089,.19]),t(3,P,[w,3.768,e-.99],[2.67,.032,.145]),t(2,y,[s*8.27,3.58,e-1.65],[3.8,.082,.19]),t(3,P,[s*8.27,3.519,e-1.65],[3.72,.04,.134]),t(2,c,[s*8.12,.073,e-2.65],[.21,.146,4.92]);for(let b=0;b<2;b++){const k=e-.84-b*3;t(1,c,[s*10.22,2.2,k],[.33,4.4,.32]),t(2,y,[s*10.01,2.29,k],[.06,.81,.072]),t(3,M,[s*9.964,2.28,k],[.038,.69,.053])}}if(r%2===1){t(2,p,[0,3.421,e],[4.31,.53,.093]),_(7,[0,3.42,e+.052],4.07,.413),_(7,[0,3.42,e-.052],4.07,.413,A);for(const s of[-1,1])t(2,y,[s*1.7,3.787,e],[.027,.238,.047])}}for(const r of[-1,1]){t(1,c,[r*10.49,.72,-20],[.43,1.44,40]),t(1,c,[r*10.49,3.89,-20],[.43,1.06,40]),t(2,y,[r*10.19,1.48,-20],[.16,.067,40]);for(let e=0;e<4;e++)t(2,p,[r*10.44,1.778+e*.29,-20],[.13,.051,40]);t(2,y,[r*6.14,4,-20],[.6,.32,40]);for(const e of[0,1,2])t(2,e===0?[.49,.087,.041]:y,[r*(4.68+.17*e),3.58,-20],[.083,.085,40]);t(2,p,[r*5.3,4.53,-.12],[10.61,.41,.29]),t(3,M,[r*5.3,4.353,.029],[10.61,.014,.016]),t(1,c,[r*13,.51,13.55],[.34,1.02,29.5]),t(2,y,[r*13,1.085,13.55],[.22,.06,29.5]);for(let e=0;e<9;e++)t(2,p,[r*13,1.01,e*3.2],[.047,.21,.05])}i.dispose(),f.dispose();const S=new Z;for(const[r,e,s]of[["position",d,3],["normal",l,3],["uv",x,2],["pigment",u,3],["kind",o,1]])S.setAttribute(r,new J(e,s));return S.computeBoundingSphere(),S}function ne(d=!1){const l=d?.5:1,u=document.createElement("canvas");u.width=1024*l,u.height=2048*l;const o=u.getContext("2d",{willReadFrequently:!0});o.scale(l,l),o.textAlign="center",o.textBaseline="middle";for(let a=0;a<7;a++)o.fillStyle="#262827",o.font="bold 47px Arial",o.fillText("P    A    R    K",512,a*256+36),o.save(),o.translate(512,a*256+157),o.scale(3.4,1),o.font="bold 177px Arial",o.fillText("0"+(a+1),0,0),o.restore();o.save(),o.translate(512,1920),o.scale(1,2.4),o.fillStyle="#f7f5eb",o.font="bold 61px Arial",o.fillText("EXIT      /      P1                 RCWRAP",0,0),o.fillStyle="#ec8530",o.fillRect(31,-28,10,58),o.restore();const{width:x,height:i}=u,f=o.getImageData(0,0,x,i).data,n=new Uint8Array(x*i);for(let a=0;a<i;++a){const g=(i-a-1)*x*4;for(let c=0;c<x;++c)n[a*x+c]=f[g+4*c+3]}u.width=u.height=1;const v=new V(n,x,i,q);return v.generateMipmaps=!0,v.magFilter=O,v.minFilter=X,v.anisotropy=4,v.needsUpdate=!0,v}const se=`
varying vec3 place, n, ink;
varying vec2 tex;
varying float k;
attribute vec3 pigment;
attribute float kind;
void main(){
  place=position;n=normal;ink=pigment;tex=uv;k=kind;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,ie=`
varying vec3 place,n,ink;
varying vec2 tex;
varying float k;
uniform float travel;
uniform sampler2D concrete, stucco, signs;
uniform float lightOn;
float band(float x,float r,float w){return 1.-smoothstep(r-w,r+w,abs(x));}
float cells(float x,float s){return abs(mod(x+s*.5,s)-s*.5);}
float square(float a){return a*a;}
float spot(vec2 v){return 1./(1.+dot(v,v));}
float smoothing(float v){return max(.003,min(.16,.6*fwidth(v)));}
vec3 road(vec3 p,vec3 eye,float day){
  vec2 g=p.xz;
  vec3 sampleA=texture2D(concrete,g/5.8).rgb;
  vec3 sampleB=texture2D(concrete,vec2(g.y,-g.x)/16.7).rgb;
  float wear=dot(sampleA,vec3(.27,.53,.2))-.5;
  float f=.82+.66*wear+.44*(sampleB.r-.46);
  float x=abs(p.x),z=p.z;
  float b=1.-smoothstep(-1.,2.,z);
  float lane=band(x-3.75,.054,smoothing(x));
  float white=band(cells(z,3.),.044,smoothing(z))*smoothstep(3.77,3.82,x)*b;
  float stripe=band(x-3.97,.028,smoothing(x))*b;
  float grid=min(cells(g.x,5.5),cells(g.y,6.));
  float seam=band(grid,.009,smoothing(grid))*(1.-smoothstep(.008,.055,fwidth(grid)));
  float track=band(x-.79,.158,.1)*(.052+.11*abs(wear));
  float wp=clamp((white+stripe)*(1.-abs(wear)*1.8),0.,1.);
  vec3 ground=mix(vec3(.22,.245,.27),vec3(.31,.292,.267),day)*f;
  ground=mix(ground,vec3(.76,.71,.58)*f,wp);
  ground=mix(ground,vec3(.87,.45,.07)*f,lane*clamp(1.-abs(wear)*1.35,0.,1.));
  float drain=band(z+.28,.145,smoothing(z));
  float slot=band(cells(g.x,.063),.016,smoothing(g.x));
  ground*=1.-drain*(.58+.34*slot);
  float c=cells(z+1.35,6.);
  float overhead=spot(vec2((x-1.25)*.66,c*.63))+.3*spot(vec2((x-6.5),c*.62));
  float shade=spot(vec2((x-6.1)*1.6,cells(z+.36,6.)*1.9));
  float wash=smoothstep(-10.,1.,z);
  vec3 light=mix(vec3(.118,.145,.186)+vec3(.235,.26,.292)*overhead+.25*wash,
                 vec3(.89,.91,.96),day);
  ground*=light*(1.-.58*shade*b)*(1.-.30*seam)*(1.-track);
  // Resin reflections follow the view ray, with a wide lobe for grit.
  vec2 h=g-eye.xz*(3.76/max(.08,eye.y));
  float r=cells(h.y+1.35,6.);
  float width=.29+abs(wear)*.53+.025*length(g-cameraPosition.xz);
  float line=band(abs(h.x)-1.65,1.32,width)*spot(vec2(r/(width*.52),0.));
  float pool=(.38+f*.65)*line*(1.-smoothstep(-2.,.0,h.y));
  ground+=vec3(.18,.212,.24)*pool*(1.-day*.9);
  ground+=vec3(.27,.245,.216)*square(1.-abs(eye.y))*smoothstep(-4.,6.,h.y)*(.34+wear*.35);
  vec2 rel=vec2(x,z-travel);
  float head=spot((rel-vec2(.71,3.72))*vec2(2.05,.61));
  ground+=vec3(.165,.162,.124)*lightOn*head*smoothstep(1.98,2.61,rel.y)*(1.-day);
  return ground;
}
void main(){
  vec3 p=place;
  vec3 here=p-vec3(0.,0.,travel);
  // Section the near wall on tight portrait lenses, leave far architecture solid.
  if(k>.5 && ((cameraPosition.y>3.05&&p.y>2.94) ||
     (dot(cameraPosition.xz,here.xz)>0. && length(here.xz)>3.9 && abs(p.x)>4.1) ||
     (p.y>3.05 && dot(cameraPosition.xz,here.xz)>0.))) discard;
  vec3 eye=normalize(cameraPosition-here);
  float hit=p.z-.24*p.x+.41*p.y;
  float day=smoothstep(-.105,.105,hit);
  vec3 color;
  if(k<.5){
    color=road(p,eye,day);
  }else{
    vec2 u=abs(n.y)>.7?p.xz:(abs(n.x)>.7?p.zy:p.xy);
    vec3 marks=texture2D(stucco,u/3.45).rgb;
    float patina=(marks.r-.47)*1.4+.83;
    float seam=min(cells(u.x,2.5),cells(u.y,1.25));
    float joint=.18*band(seam,.009,smoothing(seam));
    float hole=length(vec2(cells(u.x-.31,1.25),cells(u.y-.28,.63)));
    float bolt=.54*band(hole,.014,smoothing(hole));
    float direct=dot(n,normalize(vec3(3.35,6.8,5.)));
    float c=cells(p.z+1.35,6.);
    float tube=spot(vec2(c*.82,(p.y-3.8)*1.1));
    float sky=smoothstep(-8.,1.,p.z);
    float edge=smoothstep(.0,.69,p.y)*(.95-.49*smoothstep(3.16,4.47,p.y));
    float ao=(.34+.68*edge)*(.80+.2*smoothstep(.0,.16,p.y));
    float aoPier=spot(vec2((abs(p.x)-6.1)*2.4,cells(p.z+.36,6.)*1.92));
    float lateral=smoothstep(1.,8.3,abs(p.x));
    float skyGap=smoothstep(.89,2.63,p.y)*(1.-smoothstep(2.56,3.76,p.y));
    vec3 artificial=vec3(.084,.104,.139)*(.54+max(.0,n.y)*.4)+vec3(.099,.125,.156)*tube;
    artificial+=lateral*skyGap*vec3(.18,.192,.216)*(.45+.54*max(-sign(p.x)*n.x,0.));
    artificial+=vec3(.19,.195,.183)*exp(-abs(c)*1.24)*band(abs(p.x)-1.6,1.42,.53);
    artificial*=1.-.46*aoPier*smoothstep(3.3,4.42,p.y);
    vec3 sun=vec3(1.52,1.35,1.12)*max(0.,direct)*smoothstep(-1.2,.02,p.z);
    vec3 diffuse=artificial+sun+vec3(.29,.32,.34)*sky;
    float side=clamp(.85-dot(n,vec3(.23,-.18,-.27)),.48,1.2);
    color=ink*diffuse*ao*side;
    if(k<1.5)color*=max(.18,patina-joint-bolt);
    else if(k<2.5)color*=.91+.18*patina;
    else if(k<3.5)color=ink;
    else {
      float coverage=texture2D(signs,tex).r;
      if(coverage<.38)discard;
      vec3 label=tex.y>.125 ? vec3(.0194,.0212,.0203)
        : tex.x<.049 ? vec3(.839,.234,.0296) : vec3(.93,.913,.83);
      color=label*(.46+.47*sky+.21*tube);
    }
  }
  float d=length(cameraPosition-p+vec3(0.,0.,travel));
  color=mix(color,vec3(.132,.142,.157),.44*smoothstep(12.,48.,d));
  float diff=smoothstep(7.,22.,d);
  if(k>.5&&k<2.5)color*=mix(1.,.85,diff);
  gl_FragColor=vec4(color,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,le=new Set(["wrapkit-wheels","wrapkit-tire-rubber","wrapkit-brake-rotor","HL_RimSpoke","RC_innerRim","RC_hubBadge","RC_urusHub","RC_badgeInk"]),ce={"bmw-m4-csl":["RC_metal","RC_black"],"tesla-model-x":["RC_black"],"ferrari-458-spider":["RC_crest","RC_inside"]};function fe(d,l){if(le.has(l)||l==="RC_metal"&&(d==="tesla-model-x"||d==="huracan-sto"))return"rigid";if(ce[d]?.includes(l))return"hub"}const pe=`
uniform vec4 axleHub[4];
uniform vec4 axleAxis[4];
uniform float rolling;
`,me=`
#include <beginnormal_vertex>
vec3 posW=(modelMatrix*vec4(position,1.)).xyz;
int hubId=(posW.x>0.?1:0)+(posW.z>0.?2:0);
vec4 hub=axleHub[hubId];
vec4 spinAxis=axleAxis[hubId];
vec3 rel=posW-hub.xyz;
vec3 dir=normalize(spinAxis.xyz);
float along=dot(dir,rel);
float phase=rolling/hub.w;
#ifdef RC_SHARED_RIM
 float normR=length(rel-dir*along);
 if(normR>=hub.w*1.052 || abs(along)>=spinAxis.w+.019)phase=0.;
#endif
float co=cos(phase),si=sin(phase);
vec3 newRel=rel*co+cross(dir,rel)*si+dir*(along*(1.-co));
mat3 space=mat3(modelMatrix),undo=inverse(space);
vec3 originalN=space*objectNormal;
objectNormal=undo*(originalN*co+cross(dir,originalN)*si+dir*(dot(dir,originalN)*(1.-co)));
`;function de(d,l){const u=ae[l],o={value:0},x=new Map;if(u){const i=u.corners.map(n=>new U().fromArray(n)),f=u.corners.map(n=>new U().fromArray(n,4));d.traverse(n=>{if(!(n instanceof j))return;const v=Array.isArray(n.material)?n.material:[n.material];for(const a of v){const g=fe(l,a.name);if(x.has(a)||!g)continue;const c=a.onBeforeCompile,y=a.customProgramCacheKey,h=y.call(a);a.onBeforeCompile=(p,C)=>{c.call(a,p,C),p.uniforms.rolling=o,p.uniforms.axleHub={value:i},p.uniforms.axleAxis={value:f},p.vertexShader=(g==="hub"?`#define RC_SHARED_RIM
`:"")+pe+p.vertexShader.replace("#include <beginnormal_vertex>",me).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed+=undo*(newRel-rel);`)},a.customProgramCacheKey=()=>h+"|rc-roll-"+g,a.needsUpdate=!0,x.set(a,()=>{a.onBeforeCompile=c,a.customProgramCacheKey=y,a.needsUpdate=!0})}})}return{rolling:o,dispose(){x.forEach(i=>i()),x.clear()}}}const ue=""+new URL("concrete_floor_02-D9PHLpI_.webp",import.meta.url).href,ve=""+new URL("concrete_wall_007-BjkYNMTQ.webp",import.meta.url).href;function T(d,l,u){const o=new oe().load(d,l,void 0,u);return o.wrapS=o.wrapT=te,o.anisotropy=4,o}function ze(d){const{scene:l,lights:u,vehicle:o,id:x}=d,{key:i,fill:f,rim:n,sky:v,floor:a,origin:g}=u,c=g?.y??0,y=[...d.materials],h={pos:i.position.clone(),fill:f.position.clone(),rim:n.position.clone(),key:i.intensity,edge:n.intensity,bounce:f.intensity,hemi:v.intensity,shadow:a.material.opacity,keyC:i.color.clone(),fillC:f.color.clone(),rimC:n.color.clone(),env:l.environmentIntensity};let p=!1,C=!1;const P=()=>{p||d.redraw()},M=()=>{!p&&!C&&(C=!0,d.warn(),P())},t=T(ue,P,M),_=T(ve,P,M),A=ne(d.mobile),S={value:0},r={value:1},e=new ee({vertexShader:se,fragmentShader:ie,uniforms:{travel:S,lightOn:r,concrete:{value:t},stucco:{value:_},signs:{value:A}}}),s=new j(re(),e);s.name="P1 · exterior portal",s.frustumCulled=!1,l.add(s);const m=de(o,x),w=new U,b=new E("#e6effb"),k=new E("#fff0da");return i.position.set(4.2,8.4,5.25),i.shadow.needsUpdate=!0,f.position.set(-4,3.5,1),n.position.set(.6,4,-3.1),{update(z,R){if(p)return;const{z:B,p:W,sun:I,entrance:F,strip:L}=K(z);s.position.z=-B,S.value=B,g&&(g.y=c+B),r.value=R?1:0,m.rolling.value=W*26,w.set(B,I,F,1);for(const G of y)H(G,w);const D=1-I;i.color.copy(b).lerp(k,I),i.intensity=.47+1.54*I+.34*L,f.color.copy(b),f.intensity=.29+.24*D,n.color.copy(b).lerp(k,F),n.intensity=.29+D*(.68+.49*L),v.intensity=.56+.195*D,a.material.opacity=.18+.36*I,l.environmentIntensity=.435+.475*I},dispose(){p=!0,m.dispose(),g&&(g.y=c),s.removeFromParent(),e.dispose(),s.geometry.dispose();for(const z of[t,_,A])z.dispose();for(const z of y)H(z);i.position.copy(h.pos),i.color.copy(h.keyC),i.intensity=h.key,f.position.copy(h.fill),f.color.copy(h.fillC),f.intensity=h.bounce,n.position.copy(h.rim),n.color.copy(h.rimC),n.intensity=h.edge,i.shadow.needsUpdate=!0,v.intensity=h.hemi,a.material.opacity=h.shadow,l.environmentIntensity=h.env}}}export{ze as passage};
