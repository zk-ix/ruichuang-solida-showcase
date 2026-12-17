import{k as p,P as x,g as y,c as u,A as M,f as w,V as m,a2 as k,t as h,D as V,a3 as R}from"./three-core-D7aPPj9X.js";const G=(r,e)=>r>0&&e*16===r*5,S=`
  vec2 rcLatitude(float v,bool band){
    if(!band)return vec2(v,1.);
    float q=abs(v-.5);
    float tail=max(0.,q-.125);
    float inv=1./(1.+2.66666667*tail);
    return vec2(.5+sign(v-.5)*1.6*(min(q,.125)+tail*inv),1.6*inv*inv);
  }`;function L(r,e,o=new u){const t=h.clamp(Number.isFinite(r)?r:.5,0,1),i=2*Math.PI*t-2.56,c=2.24+1.03*Math.cos(i+1.94)+.32*Math.cos(2*i+.62);return o.set(4.82*Math.sin(i),c,4.82*Math.cos(i),h.clamp(Number.isFinite(e)?e:0,0,1))}function F(r,e){const o=new u(0,3,4,0),t={color:new p,intensity:0,pos:new m},i=new p(1,1,1),c=new m,d=new k,l=new x(2.9,5.45),f=new y({transparent:!0,depthTest:!0,depthWrite:!1,blending:M,uniforms:{rcBox:{value:o}},vertexShader:`
      varying vec2 local;
      void main(){
        local=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform vec4 rcBox;
      varying vec2 local;
      void main(){
        vec2 uv=local*local;
        float energy=pow(max(0.,1.-dot(uv,vec2(1.03,1.02))),3.);
        gl_FragColor=vec4(vec3(.88,.95,1.),energy*rcBox.w*.084);
      }`}),s=new w(l,f);s.name="Strip · spill",s.visible=!1,s.renderOrder=1,r.add(s);function g(n,a=1){if(n===null||!Number.isFinite(a)||a<=0){o.w>0&&(e.intensity=t.intensity,e.position.copy(t.pos),e.color.copy(t.color)),o.w=0,s.visible=!1;return}o.w===0&&(t.pos.copy(e.position),t.color.copy(e.color),t.intensity=e.intensity),L(n,a,o),c.set(o.x,o.y-.68,o.z),e.parent&&c.applyQuaternion(e.parent.getWorldQuaternion(d).invert()),e.position.copy(t.pos).setLength(c.length()).lerp(c,Math.min(1,o.w*3)),e.color.copy(t.color).lerp(i,o.w),e.intensity=t.intensity+o.w*.97,s.visible=!0,s.rotation.set(-Math.PI/2,Math.atan2(o.x,o.z),0,"YXZ"),s.position.set(o.x*.83,.002,o.z*.83)}return{box:o,set:g,dispose(){s.removeFromParent(),f.dispose(),l.dispose()}}}const q=`
  #define RC_BOX_AVAILABLE
  uniform vec4 rcBox;
  float rcSoftbox(vec3 ray,float rough){
    vec3 axis=normalize(rcBox.xyz-vec3(0.,.68,0.));
    float dp=dot(ray,axis);
    if(dp<.08)return 0.;
    vec3 delta=rcProbeOrigin-rcBox.xyz;
    float t=-dot(delta,axis)/dp;
    vec3 tangent=normalize(vec3(axis.z,0.,-axis.x));
    vec3 q=delta+ray*t;
    vec2 coords=vec2(dot(q,tangent),dot(q,cross(axis,tangent)));
    vec2 halfSize=vec2(.55,1.65);
    float spread=.82*t*rough*rough;
    vec2 edge=vec2(.075,.23)+spread;
    vec2 envelope=1.-smoothstep(halfSize-edge,halfSize+edge,abs(coords));
    float slope=smoothstep(-.66-spread,.51+spread,coords.x);
    float body=(.36+.64*slope)*(.64+.36*smoothstep(-1.73,.64,coords.y));
    float loss=1./((1.+spread*.82)*(1.+spread*.26));
    // A recessed diffuser has a slim black edge. A little falloff at
    // the sides keeps the source legible against a bright sky.
    float inset=1.-smoothstep(.25-spread,.59+spread,abs(coords.x));
    return envelope.x*envelope.y*body*loss*(.68+.42*inset);
  }
`,O=`
  if(rcBox.w>0.&&roughness<.82)
    envMapColor.rgb+=vec3(1.)*(rcBox.w*13.6*rcSoftbox(reflectVec,roughness));
`,D=`
  uniform vec4 rcDrive;
  float rcWindow(float v,float lo,float hi,float feather) {
    return smoothstep(lo-feather,lo+feather,v)*(1.-smoothstep(hi-feather,hi+feather,v));
  }
  vec3 rcGarageReflection(vec3 ray,float rough,vec3 outdoor){
    vec3 o=rcProbeOrigin+vec3(0.,0.,rcDrive.x);
    float sy=ray.y>=0.?1.:-1.;
    float tY=((sy>0.?3.76:0.)-o.y)/(sy*max(abs(ray.y),.0001));
    float tX=(10.3-sign(ray.x)*o.x)/max(abs(ray.x),.0001);
    float d=min(tX,tY);
    vec3 q=o+d*ray;
    float blur=.028+d*rough*rough*.57;
    float portion=(1.-smoothstep(-.28-blur,.25+blur,q.z))*smoothstep(-1.5,2.,-o.z+4.);
    float tone=(.23+.77*smoothstep(.08,2.,q.y));
    float phase=abs(mod(q.z+4.35,6.)-3.);
    vec3 section=vec3(.132,.147,.156)*tone;
    if(tX<tY){
      float glass=rcWindow(q.y,1.41,3.36,.036+blur);
      float pier=rcWindow(phase,.7,1.31,.045+blur);
      section+=vec3(.24,.26,.29)*(1.-pier)*tone;
      section+=glass*(1.-.88*pier)*(.56*outdoor+vec3(1.,1.04,1.12)*.68);
      section+=vec3(.49,.17,.04)*rcWindow(q.y,1.08,1.22,.03+blur);
    } else if(sy>0.){
      float x=abs(q.x);
      float lamp=rcWindow(x,.315,2.985,.04+blur)*rcWindow(phase,-.077,.077,.015+blur);
      float bay=rcWindow(x,6.42,10.14,.04+blur)*rcWindow(phase,.55,.78,.01+blur);
      float beam=rcWindow(phase,.75,1.29,.08+blur);
      section=mix(vec3(.211,.232,.248),vec3(.057,.065,.077),beam);
      section+=vec3(.944,.956,1.)*min(16.,lamp*19.+bay*5.);
      section+=vec3(.25,.285,.34)*exp(-1.85*phase)*rcWindow(x,.03,3.6,.34+blur);
    } else {
      section=vec3(.12,.143,.166)*(.68+.32*exp(-.91*phase));
      section+=vec3(.355,.159,.016)*rcWindow(abs(q.x),3.7,3.8,.04+blur);
    }
    vec3 indoor=mix(section,.36*outdoor+.12,smoothstep(.26,.8,rough));
    return mix(outdoor,indoor,portion);
  }
`,B=`
  if(rcDrive.w>.5)
    envMapColor.rgb=rcGarageReflection(reflectVec,roughness,envMapColor.rgb);
`,_=`
  if(rcDrive.w>.5){
    float z=rcDrive.x+rcProbeOrigin.z-.24*rcProbeOrigin.x+.41*rcProbeOrigin.y;
    float sun=smoothstep(-.09,.14,z);
    float lamp=cos(1.04719755*(rcDrive.x+rcProbeOrigin.z+1.35))*.5+.5;
    float edge=smoothstep(-6.,1.,z);
    vec3 shadow=vec3(.684,.694,.73)*(.805+.19*lamp+.15*edge);
    outgoingLight*=mix(shadow,vec3(1.),sun);
    outgoingLight+=reflectedLight.indirectDiffuse*vec3(.145,.15,.166)*(1.-sun);
  }
  #include <opaque_fragment>`,v=new WeakMap,W=`
  ${S}
  varying vec3 rcProbeOrigin;
  uniform float rcProbeRadius;
  uniform sampler2D rcPanorama;
  uniform vec4 rcLatlong;
  uniform vec3 rcLightTint;

  // The existing log-radiance panorama contains small light sources and
  // architecture that the mobile prefilter loses. Only sample the resolved
  // coat and glazing here. Diffuse lighting and rough finishes stay on PMREM.
  vec3 rcSceneDetail(vec3 direction,float blur,vec3 filtered){
    float k=abs(rcLatlong.y)*(1.-smoothstep(.067,.238,blur));
    if(k<.001)return filtered;
    vec2 uv=vec2(atan(direction.z,direction.x)*.15915494+.5+rcLatlong.x,
      asin(clamp(direction.y,-1.,1.))*.318309886+.5);
    uv.y=rcLatitude(uv.y,rcLatlong.y<0.).x;
    float lod=max(.25,log2(max(1.,rcLatlong.z*blur*blur*.207)));
    vec3 source=textureLod(rcPanorama,uv,lod).rgb;
    vec3 radiance=(exp2(10.*source)-1.)*(rcLatlong.w/32.)*rcLightTint;
    // A concentrated sun already has a directional lobe in the light rig.
    float peak=max(max(radiance.x,radiance.y),radiance.z);
    radiance*=1./(1.+.056*max(peak-5.,0.));
    // Keep the dynamic range of real small lights after filtering log maps.
    return mix(filtered,radiance*(1.+.33*smoothstep(.27,2.7,peak)),k);
  }
  uniform vec4 rcRig;
  uniform vec4 rcOffset;
  float rcCard(vec3 ray,vec2 normal,float roughness,vec4 bounds){
    float facing=dot(ray.xz,normal);
    if(facing<.085)return 0.;
    float t=(bounds.x-dot(rcProbeOrigin.xz,normal))/facing;
    vec3 q=rcProbeOrigin+t*ray;
    float x=dot(q.xz,vec2(-normal.y,normal.x))/bounds.z;
    float y=(q.y-bounds.y+.16*x)/bounds.w;
    float blur=roughness*roughness*t*.72;
    vec2 spread=min(vec2(2.2),vec2(.17,.31)+blur/bounds.zw);
    vec2 mask=1.-smoothstep(vec2(1.)-spread,vec2(1.)+spread,abs(vec2(x,y)));
    float fade=.21+.79*smoothstep(-1.-spread.y,.58+spread.y*.33,y);
    float roughAttenuation=1./((1.+.49*spread.x)*(1.+.58*spread.y));
    return mask.x*mask.y*fade*roughAttenuation;
  }
`,A=`
  vec3 rcDirection=reflectVec;
  if(rcProbeRadius>0.){
    // The car moves through the lot, so glass and clearcoat see the
    // same translated exterior as the tracking camera.
    vec3 start=rcProbeOrigin+vec3(rcOffset.x,-rcRig.w,rcOffset.y+rcDrive.x);
    vec3 basis=start;
    vec3 axis=reflectVec;
    bool day=rcRig.z>0.;
    if(day){basis.y=0.;axis.y=0.;}
    float along=dot(basis,axis);
    float raySq=max(.0001,dot(axis,axis));
    float distanceToWall=(sqrt(max(.01,along*along+raySq*(rcProbeRadius*rcProbeRadius-dot(basis,basis))))-along)/raySq;
    if(rcOffset.z<0.)distanceToWall=min(3000.,abs((axis.x<0.?rcOffset.z:rcOffset.w)-start.x)/max(.0001,abs(axis.x)));
    if(day && reflectVec.y<-.001)distanceToWall=min(distanceToWall,max(0.,-rcProbeOrigin.y/reflectVec.y));
    rcDirection=normalize(start+reflectVec*distanceToWall);
    rcDirection=normalize(mix(rcDirection,reflectVec,smoothstep(.25,.93,roughness)));
  }
  vec4 envMapColor=textureCubeUV(envMap,envMapRotation*rcDirection,roughness);
  envMapColor.rgb=rcSceneDetail(rcDirection,roughness,envMapColor.rgb);
  if(rcProbeRadius>0. && rcRig.z==0. && roughness<.65) {
    // Out-of-frame kickers at sill height. Use the reflected world ray
    // and a finite plane, so the soft ends roll past the panels in motion.
    mat2 swing=mat2(rcRig.x,-rcRig.y,rcRig.y,rcRig.x);
    float kick=rcCard(reflectVec,swing*vec2(.862,-.507),roughness,vec4(4.7,.51,3.75,.46));
    float rim=rcCard(reflectVec,swing*vec2(-.791,-.612),roughness,vec4(4.5,.55,3.95,.43));
    float nose=rcCard(reflectVec,swing*vec2(-.499,.867),roughness,vec4(5.1,1.21,3.75,.47));
    envMapColor.rgb+=(vec3(.82,.94,1.)*(kick*1.32+rim*1.17)+vec3(1.,.94,.84)*nose*.94)
      *(1.-smoothstep(.27,.65,roughness));
  }
  if(rcRig.z>0. && roughness<.76){
    mat2 swing=mat2(rcRig.x,-rcRig.y,rcRig.y,rcRig.x);
    #ifdef RC_FOLDED_PANEL
      // The lower doors face the ground. Keep both bounce panels low so
      // their reflections reach the long facets as the light rig sweeps.
      float side=rcCard(reflectVec,swing*vec2(.965,-.262),roughness,vec4(4.65,.63,4.17,.85));
      float back=rcCard(reflectVec,swing*vec2(-.928,-.372),roughness,vec4(5.25,.56,3.95,.98));
      float nose=rcCard(reflectVec,swing*vec2(.381,.925),roughness,vec4(5.2,.81,2.65,.8));
      vec3 emitter=vec3(.85,.926,1.)*(side*1.28+back*1.12)+vec3(1.,.955,.88)*nose*.63;
    #else
      // A soft neutral bounce along the two flanks, plus a slender overhead
      // scrim reflected in the shoulder. Position is in metres in world space.
      float side=rcCard(reflectVec,swing*vec2(.875,-.484),roughness,vec4(5.24,1.63,4.30,.76));
      float back=rcCard(reflectVec,swing*vec2(-.769,-.639),roughness,vec4(5.8,2.65,4.42,.76));
      float brow=rcCard(reflectVec,swing*vec2(.254,.967),roughness,vec4(5.4,3.80,3.93,.66));
      // A large low bounce board grades the downward-facing sill.
      float floorLight=rcCard(reflectVec,swing*vec2(.837,-.547),roughness,vec4(3.6,.38,3.4,.38));
      float rearLow=rcCard(reflectVec,swing*vec2(-.817,.576),roughness,vec4(4.1,.42,3.9,.36));
      vec3 emitter=vec3(.876,.937,1.)*side*2.23+vec3(1.,.95,.88)*(back*1.24+brow*1.23)
        +vec3(.92,.956,1.)*(floorLight*1.05+rearLow*.88);
    #endif
    envMapColor.rgb+=rcRig.z*emitter*(1.-smoothstep(.43,.76,roughness));
  }
`;function E(r,e){const o=v.get(r);o&&(e?o.drive.value.copy(e):o.drive.value.set(0,0,0,0))}const P=R.envmap_physical_pars_fragment,b=P.replace(/vec4 envMapColor = textureCubeUV\( envMap, envMapRotation \* reflectVec, roughness \);/,A+B+O);function U(r,e){const o=v.get(r);if(!o)return;o.source.value=e?.rcPanorama??null,o.panel.value=e?.rcBox??z;const t=e?.rcPanorama?.isTexture?.88:0,i=!!e?.rcPanorama?.userData?.rcBand;o.latlong.value.set(e?.rcYaw??0,i?-t:t,e?.rcHeightTex??0,e?.rcEnergy??0),o.tint.value.fromArray(e?.rcBalance??[1,1,1]);const c=e?.rcLightAngle??0;o.radius.value=e?.rcRadius??0,o.offset.value.set(e?.rcOffsetX??0,e?.rcOffsetZ??0,e?.rcLeft??0,e?.rcRight??0),o.rig.value.set(Math.cos(c),Math.sin(c),e?.rcBounce??0,e?.rcHeight??.98)}const z=new u(0,0,0,0);function X(r,e=!1){if(v.has(r)||P===b)return;const o={value:0},t={value:new u(1,0,0,.98)},i={value:new u},c={value:null},d={value:new u},l={value:new m},f={value:new u(0,0,0,0)},s={value:z};v.set(r,{radius:o,rig:t,offset:i,source:c,latlong:d,tint:l,drive:f,panel:s});const g=r.onBeforeCompile,n=r.customProgramCacheKey();r.onBeforeCompile=(a,C)=>{g.call(r,a,C),a.uniforms.rcPanorama=c,a.uniforms.rcLatlong=d,a.uniforms.rcLightTint=l,a.uniforms.rcProbeRadius=o,a.uniforms.rcRig=t,a.uniforms.rcOffset=i,a.vertexShader=`varying vec3 rcProbeOrigin;
`+a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
rcProbeOrigin=(modelMatrix*vec4(transformed,1.)).xyz;`),a.uniforms.rcDrive=f,a.uniforms.rcBox=s,a.fragmentShader=W+q+D+a.fragmentShader.replace("#include <envmap_physical_pars_fragment>",b),a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",_),e&&(a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
        float rcView=abs(dot(normal,normalize(vViewPosition)));
        float rcGrazing=pow(1.-clamp(rcView,0.,1.),4.);
        // Path through laminated glazing lengthens at oblique angles. Avoid
        // shading the sky twice when two sides of a window are visible.
        float rcThickness=1./max(.4,sqrt(.56+.44*rcView*rcView));
        diffuseColor.a=1.-pow(clamp(1.-diffuseColor.a,0.,1.),rcThickness);
        diffuseColor.a=mix(diffuseColor.a,.96,rcGrazing);
        // Physical Fresnel reflection is on the outside of the laminate.
        // Compensate for standard alpha blending at the final sRGB pass.
        float surfaceGain=clamp(.85/max(diffuseColor.a,.23)-1.,0.,1.6);
        outgoingLight+=reflectedLight.indirectSpecular*(surfaceGain+.38*rcGrazing);
        #include <opaque_fragment>`))},r.customProgramCacheKey=()=>n+"|local-probe-v8"+(e?"-laminate":""),r.needsUpdate=!0}function j(r){const e=[],o=new x(1,1);for(const[t,i,c,d,l,f]of[[131,7.6,1.05,4.72,3.14,0],[309,6.8,.92,4.6,2.53,1],[227,6.5,1.55,4.8,1.58,1],[50,6.7,1.18,4.6,1.83,0],[105,5.8,-1.83,1.6,1.12,0],[258,6.9,-1.9,1.4,1.22,1]]){const s=t*Math.PI/180,g=new y({side:V,uniforms:{emission:{value:new p(f?"#fff4dc":"#e9f2ff").multiplyScalar(l)}},vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 emission;varying vec2 coord;
      void main(){
        float rise=coord.y+.245*(coord.x-.5);
        float sweep=1.-smoothstep(.24,.93,abs(1.43*coord.x-.47));
        float aperture=smoothstep(.005,.12,coord.x)*(1.-smoothstep(.68,1.,coord.x));
        float grad=smoothstep(.01,.61,rise)*(1.-smoothstep(.66,1.,rise));
        float veil=(.26+.91*sweep)*(.67+.33*smoothstep(.32,.36,rise));
        float strip=.91*smoothstep(.62,.655,rise)*(1.-smoothstep(.66,.77,rise));
        gl_FragColor=vec4(emission*grad*aperture*(veil+strip*sweep),1.);
      }`});e.push(g);const n=new w(o,g);n.position.set(5.95*Math.sin(s),c,5.95*Math.cos(s)),n.rotation.y=s,n.scale.set(i,d,1),r.add(n)}return()=>{o.dispose(),e.forEach(t=>t.dispose())}}export{X as a,j as b,U as c,G as i,S as l,F as m,E as s};
