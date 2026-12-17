import{c as W}from"./localProbe-cqUhGBoz.js";import{k as H,c as P,t as O,C as N,S as U,R as w}from"./three-core-D7aPPj9X.js";import{D as V}from"./index-CHLwCzaJ.js";const S={"0035":["gloss","#0169cc","#095fb7",.292,.079,.99,.064,.16,.12,.045,.09],"0116":["gloss","#fb7c33","#f46217",.303,.028,.99,.073,.1,.115,.026,.09],"0067":["metallic","#dbe0e5","#dfe0dc",.347,.15,.91,.101,.71,.19,.72,.22],"0015":["matte","#4d4d4e","#464548",.69,.067,.18,.515,.082,.12,.045,.92],"0050":["satin","#9c9c9d","#99999a",.436,.495,.54,.29,.29,.24,.22,.54],"0081":["liquid-metallic","#a5a5a9","#aaaeb4",.195,.746,.948,.083,.245,.415,.17,.13],"0045":["carbon","#1e1e20","#222326",.342,.248,.952,.108,0,.31,.04,.16],"0336":["chameleon","#40795f","#105f53",.273,.422,.923,.091,.61,.334,.32,.185,["#145397","#72368c",.958,.046]],"0431":["chameleon","#74629c","#303792",.232,.412,.91,.081,.66,.315,.285,.178,["#702694","#e7a24d",.91,.003]],"0239":["chameleon","#4a7f69","#20725d",.326,.44,.865,.102,.74,.316,.36,.212,["#204f57","#ae3b61",.94,.057]]},se=Object.keys(S).map(e=>"RC-PPF-"+e);function K(e,r,a,t){if(!e?.startsWith("RC-PPF-"))return;const n=t?.optics;if(n&&n.id===e&&n.finish===a&&n.hex===r.toLowerCase())return n.fit;const o=e.slice(7),c=Object.hasOwn(S,o)?S[o]:void 0;if(!c||a!==c[0]||r.toLowerCase()!==c[1])return;const[,,l,f,s,h,p,m,d,u,y,k]=c;return{face:l,rough:f,metal:s,coat:h,blur:p,flake:m,flop:d,mica:u,nap:y,angle:k}}const j=`
  vec3 rcV=normalize(vViewPosition);
  float rcFace=1.-rcEdge;
  float rcScale=0.;
  float rcAngle=0.;
  float rcGlint=0.;
  float rcSheen=0.;
  if(rcTravelMid.a>0.||rcFilm.x>0.||rcMica>0.){
    #if NUM_DIR_LIGHTS>0
      // Three sorts shadow-casting directional lights first. The primary
      // is the only shadow caster in the studio, including the drive.
      vec3 key=directionalLights[0].direction;
      vec3 halfKey=rcV+key;
      halfKey*=inversesqrt(max(1.e-5,dot(halfKey,halfKey)));
      float incidence=max(0.,dot(normal,key));
      float cosHalf=clamp(dot(normal,halfKey),0.,1.);
      float power=dot(directionalLights[0].color,vec3(.213,.715,.072));
      float strength=smoothstep(.0,.34,incidence)*power;
      rcSheen=strength*pow(cosHalf,12.);
      rcGlint=strength*pow(cosHalf,32.);
      rcScale=(.15+.85*pow(cosHalf,3.))*strength;
      rcAngle=rcScale*(1.-clamp(dot(halfKey,rcV),0.,1.));
    #endif
    #ifdef RC_BOX_AVAILABLE
      if(rcBox.w>0.){
        vec3 aimed=mat3(viewMatrix)*normalize(rcBox.xyz-rcFilmPoint);
        vec3 halfway=rcV+aimed;
        halfway*=inversesqrt(max(1.e-5,dot(halfway,halfway)));
        float peak=clamp(dot(normal,halfway),0.,1.);
        float side=smoothstep(.0,.47,dot(normal,aimed))*rcBox.w;
        float flow=side*(.33+2.72*pow(peak,4.));
        rcAngle+=flow*(1.-clamp(dot(halfway,rcV),0.,1.));
        rcScale+=flow;
        rcSheen+=side*pow(peak,9.);
        rcGlint+=side*pow(peak,21.)*.65;
      }
    #endif
  }
  if(rcTravelMid.a>0.){
    // A wide environment samples a range of flake orientations. Blend its
    // view-dependent return with direct light weighted by projected energy.
    float edge=clamp((rcEdge*1.34+rcAngle)/(1.34+rcScale),0.,1.);
    float travel=mix(edge,sqrt(max(0.,edge*(2.-edge))),.31)-rcTravelEdge.a;
    float onset=smoothstep(-.015,.585,travel);
    float end=smoothstep(.407,.875,travel);
    vec3 tint=mix(rcTravelMid.rgb,rcTravelEdge.rgb,end);
    float strength=onset*rcTravelMid.a*rcExposed*smoothstep(.0,.034,edge);
    diffuseColor.rgb=mix(diffuseColor.rgb,tint,strength);
  }
  // A broad sheen from aligned platelets beneath the neutral cover.
  // It narrows for liquid finishes and diffuses through satin.
  float rcParticles=rcExposed*min(1.25,rcFilm.x);
  if(rcParticles>0.){
    float directional=clamp(rcSheen-.22*rcScale,-.42,1.36);
    diffuseColor.rgb*=1.+directional*rcFilm.w*.52*rcParticles;
  }
`,J=`
  if(rcParticles>0.&&rcGlint>.012&&rcArea<.000009){
    vec3 cell=rcHash(floor(rcFilmPoint*386.7));
    float aperture=1.-smoothstep(.00000074,.0000085,rcArea);
    float power=(smoothstep(.84,.995,cell.x)-.082)*aperture*rcParticles*rcSpread;
    float dose=power*min(1.65,rcGlint)*(1.-.71*rcFilm.z);
    diffuseColor.rgb*=1.+dose*.48;
    roughnessFactor=clamp(roughnessFactor-dose*.047,.086,.97);
    metalnessFactor=clamp(metalnessFactor+dose*.067,0.,1.);
  }
`,$=`
  #ifdef USE_CLEARCOAT
    vec3 nx=dFdx(nonPerturbedNormal),ny=dFdy(nonPerturbedNormal);
    float v=min(.0068,(dot(nx,nx)+dot(ny,ny))*.125);
    float a2=material.clearcoatRoughness*material.clearcoatRoughness;
    material.clearcoatRoughness=min(1.,sqrt(sqrt(a2*a2+v)));
  #endif
`,X={"0098":[5465218,9004931,.46,.08],"0128":[2188955,6447012,.77,.06],"0129":[8862366,12212113,.72,.03],"0148":[12246746,15254479,.49,.03],"0149":[4478833,8740954,.57,.05],"0150":[15509401,14927753,.51,.04],"0239":[2384993,10700392,.91,.04],"0289":[1402969,3762577,.83,.02],"0331":[5603439,6582417,.55,.04],"0336":[2382496,8404639,.94,.07],"0350":[15199266,16759869,.57,.03],"0351":[10084641,15912739,.76,.04],"0360":[4571100,7466438,.68,.04],"0363":[15059423,16177327,.52,.07],"0406":[7640492,10074543,.62,.04],"0431":[5518499,14129226,.94,.015],"0448":[7441568,11701112,.55,.04],"0450":[3570809,4213385,.76,.05],"0453":[6641081,13659307,.95,.02],"0454":[11557534,14977637,.95,.01],"0455":[10564209,13067595,.93,.02],"0456":[11119157,14715442,.95,.01],"0457":[12675709,14986344,.92,.01],"0458":[11559071,8672689,.93,.01],"0472":[3949208,3119260,.82,.03],"0509":[7500673,12895691,.92,.05],"0531":[14904847,16757554,.7,.04]};function Q(){const e=new P(0,0,0,0),r=new P(0,0,0,0),a=new H;return{middle:e,edge:r,set(t,n,o){if(o){a.set(o[0]),e.set(a.r,a.g,a.b,o[2]),a.set(o[1]),r.set(a.r,a.g,a.b,o[3]-Math.max(-120,Math.min(180,n))*.0011);return}const c=t?.startsWith("RC-PPF-")?X[t.slice(7)]:void 0;if(!c){e.set(0,0,0,0),r.set(0,0,0,0);return}a.setHex(c[0]),e.set(a.r,a.g,a.b,c[2]),a.setHex(c[1]),r.set(a.r,a.g,a.b,c[3]-Math.max(-120,Math.min(180,n))*.0011)}}}const Y=`
  vec3 rcPanelN = inverseTransformDirection(normal,viewMatrix);
  vec3 rcTurn = vec3(0.);
  vec3 rcFoot = abs(rcDx)+abs(rcDy);
  vec3 rcP = rcFilmPoint;
  float rcJoin = 1.198-.0405*rcP.z;
  float rcBand = 1.-smoothstep(.10,.32,abs(rcPanelN.y));
  if(abs(rcPanelN.x)>.82){
    // Shallow stamp bow. Each of the four skins has its own edge return.
    float rcTop = rcJoin-rcP.y;
    float rcBottom = rcP.y-.55;
    float rcWidth = max(.001,rcFoot.y+.041*rcFoot.z);
    float rcFlank = smoothstep(.39,.55,rcP.y)*(1.-smoothstep(.0,.01,-rcTop));
    float rcCrown = clamp((rcP.y-.842)*3.1,-1.,1.);
    float rcLip = 1.-smoothstep(.002,.013+rcWidth*.55,abs(rcTop));
    float rcHem = 1.-smoothstep(.001,.009+rcWidth*.5,abs(rcBottom));
    rcTurn.y = .035*rcCrown*rcFlank*rcBand;
    rcTurn.y += rcLip*(rcTop>=0.?.096:-.054)*min(1.,.013/rcWidth);
    rcTurn.y -= rcHem*(rcBottom>=0.?.068:-.04)*min(1.,.008/rcWidth);
    vec3 rcGap = vec3(rcP.z)-vec3(1.304,.197,-.819);
    float rcD = abs(rcGap.x)<abs(rcGap.y)?rcGap.x:rcGap.y;
    if(abs(rcGap.z)<abs(rcD))rcD=rcGap.z;
    float rcBead = 1.-smoothstep(.002,.014+.35*rcFoot.z,abs(rcD));
    rcTurn.z = -.069*sign(rcD)*rcBead*rcBand*rcFlank*min(1.,.011/max(.001,rcFoot.z));
    rcTurn.z += .008*sin((rcP.z-.197)*5.9)*rcFlank;
  }else if(abs(rcPanelN.z)>.83){
    rcTurn.xy = vec2(.012*rcP.x,.027*clamp((rcP.y-.89)*4.,-1.,1.));
    // The shallow tailgate crease spans two planes, each at 0.029 rad.
    // Blend their center normals across the folded lip, leaving it planar
    // on the edges and leaving the underlying mesh intact.
    if(rcPanelN.z<-.98){
      float rcTail=1.-smoothstep(0.,.074,abs(rcP.x));
      rcTurn.x-=rcPanelN.x*rcTail;
    }
  }else if(rcPanelN.y>.8){
    rcTurn.xz = vec2(.016*rcP.x,.026*(rcP.z-2.406));
  }
  rcTurn = mat3(viewMatrix)*rcTurn;
  normal = normalize(normal+rcTurn);
  #ifdef USE_CLEARCOAT
    clearcoatNormal = normalize(clearcoatNormal+rcTurn);
  #endif
`,F=new WeakMap;function Z(e){return F.has(e)}const ee={gloss:{flake:0,grain:.12,flop:.03},metallic:{flake:1,grain:.24,flop:.29},"liquid-metallic":{flake:.45,grain:.1,flop:.33},satin:{flake:.22,grain:.83,flop:.17},matte:{flake:0,grain:1,flop:.06},chameleon:{flake:.48,grain:.18,flop:.33},carbon:{flake:0,grain:.08,flop:.2}};function ae(e,r,a,t,n,o){const c=ee[r],l=a?.flakeStrength??c.flake,f=r==="matte"?.19:r==="satin"?.55:r==="liquid-metallic"?.43:r==="gloss"?.67:1,s=F.get(e);s?.travel.set(r==="chameleon"?n:void 0,t.chameleonShift,o?.angle),s&&(s.mica.value=o?.mica??0),s?.surface.set(Math.max(0,Math.min(2,(o?.flake??l*f)*t.flake)),r==="carbon"?1:0,o?.nap??c.grain,o?.flop??c.flop)}const re=`
varying vec3 rcFilmPoint;
uniform vec4 rcFilm;
uniform vec4 rcTravelMid;
uniform vec4 rcTravelEdge;
uniform float rcMica;
vec3 rcHash(vec3 p) {
  p=fract(p*vec3(.1031,.11369,.13787));
  p+=dot(p,p.yxz+19.19);
  return fract((p.xxy+p.yzz)*p.zyx);
}
// Smooth three-dimensional relief for the protective top layer, sampled only
// when its footprint is resolved. Trilinear interpolation across lattice
// boundaries keeps the reflection continuous as the user orbits the panel.
vec3 rcPeel(vec3 p){
  vec3 q=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  vec3 a=mix(rcHash(q),rcHash(q+vec3(1.,0.,0.)),f.x);
  vec3 b=mix(rcHash(q+vec3(0.,1.,0.)),rcHash(q+vec3(1.,1.,0.)),f.x);
  vec3 c=mix(rcHash(q+vec3(0.,0.,1.)),rcHash(q+vec3(1.,0.,1.)),f.x);
  vec3 d=mix(rcHash(q+vec3(0.,1.,1.)),rcHash(q+vec3(1.)),f.x);
  return mix(mix(a,b,f.y),mix(c,d,f.y),f.z)-.5;
}
float rcWeave(vec2 v){
  vec2 q=v;
  vec2 ij=floor(q);
  vec2 t=fract(q);
  float over=step(2.,mod(ij.x-ij.y,4.));
  float s=mix(t.x,t.y,over);
  float ridge=sin(s*3.14159);
  return (.64+.56*ridge)*mix(.57,1.42,over);
}
`,D=`
  float rcExposed = RC_UNCOVERED;
  float rcEdge = 1. - clamp(dot(normal,normalize(vViewPosition)),0.,1.);
  vec3 rcDx = dFdx(rcFilmPoint), rcDy = dFdy(rcFilmPoint);
  float rcArea = max(dot(rcDx,rcDx),dot(rcDy,rcDy));
  ${j}
  // At the same particle spread a polished metallic base reflects a much
  // sharper environment. Resolve broad glints, integrating the contribution
  // of subpixel platelets into the underlying lobe before perturbing normals.
  float rcAlignment=metalnessFactor*(1.-smoothstep(.186,.385,roughnessFactor));
  float rcSpread=mix(1.,.15,rcAlignment);
  float rcFootprint=1.-smoothstep(.00000042,.0000058,rcArea);
  // Mica platelets have a broader tinted return below the clear surface.
  // Sample at two spatial scales, fading out under minification. Vary the
  // specular response with the half-vector instead of whitening the whole car.
  if(rcMica>0.){
    float facing=1.-rcEdge;
    float luster=rcMica*rcExposed;
    float comb=1.-smoothstep(.000008,.000074,rcArea);
    float beam=min(1.,rcSheen);
    if(comb>0. && rcFilm.x>0.){
      vec3 q=rcHash(floor(rcFilmPoint*317.));
      float streak=smoothstep(.74,.996,q.y)-.13;
      float contrast=comb*luster*min(1.4,rcFilm.x)*mix(.64,1.,rcSpread);
      diffuseColor.rgb*=1.+streak*contrast*(.125+.34*beam);
      roughnessFactor-=contrast*streak*(.078+.08*beam);
    }
    // Cool at a glancing angle, warm pearl on a face turned to the key.
    vec3 hue=mix(vec3(.872,.971,1.079),vec3(1.092,1.032,.927),
        smoothstep(.36,.96,facing*.79+beam*.38));
    diffuseColor.rgb*=mix(vec3(1.),hue,luster);
  }
  // A pixel can cover many flakes even at a moderate zoom. Model the
  // averaged variation of platelet orientation at an intermediate scale.
  float rcBundle = (1.-smoothstep(.000001,.000014,rcArea))*rcExposed;
  if(rcBundle>0. && (rcFilm.x>0. || rcFilm.z>.75)) {
    vec3 packet=rcHash(floor(rcFilmPoint*481.));
    float dose=min(1.15,rcFilm.x)*rcBundle*rcSpread*(.48+.52*rcFootprint);
    float nap=rcFilm.z*rcBundle*(.68+.32*rcFootprint);
    normal=normalize(normal+mat3(viewMatrix)*(packet-.5)*(.026*dose+.015*nap));
    float glint=smoothstep(.82,.99,packet.x);
    roughnessFactor=clamp(roughnessFactor+(.5-packet.z)*(.036*dose+.028*nap)
      -.042*glint*dose,.09,.97);
    metalnessFactor=clamp(metalnessFactor+(packet.x-.5)*.045*dose,0.,1.);
    diffuseColor.rgb*=1.+(packet.y-.5)*(.041*dose+.037*nap);
  }
  float rcEnvelope = 1.-smoothstep(.0000017,.000014,rcArea);
  #ifdef USE_CLEARCOAT
    if(rcEnvelope>0.) {
      vec3 peel=mat3(viewMatrix)*rcPeel(rcFilmPoint*258.);
      clearcoatNormal=normalize(clearcoatNormal+peel*
        ((.0048+.008*rcFilm.z)*rcEnvelope*rcExposed));
    }
  #endif
  float rcFocus = 1.-smoothstep(.00000025,.0000028,rcArea);
  if (rcFocus > 0.) {
    vec3 seed = rcHash(floor(rcFilmPoint*806.));
    vec3 tilt = mat3(viewMatrix)*(seed-.5);
    float weight = rcExposed*rcFocus;
    float rcNap = (seed.y-.5)*rcFilm.z*weight;
    // Microscopic surface relief broadens the reflection rather than placing
    // bright dots over shadows. The upper layer is much smoother than the base.
    normal = normalize(normal + tilt*(.034*rcFilm.z*weight));
    roughnessFactor += rcNap*.084;
    diffuseColor.rgb *= 1. + rcNap*.068;
    #ifdef USE_CLEARCOAT
      clearcoatNormal = normalize(clearcoatNormal + tilt*((.001+.009*rcFilm.z)*weight));
    #endif
    if(rcFilm.x>0.) {
      vec3 flake = rcHash(floor(rcFilmPoint*890.));
      float amount = rcFilm.x*weight*.58*rcSpread;
      float platelet = smoothstep(.72,.95,flake.z);
      // Flakes redistribute the actual incoming highlights. Dark occluded
      // corners do not gain a white emissive sparkle.
      normal = normalize(normal + mat3(viewMatrix)*(flake-.5)*(.088*amount));
      roughnessFactor = clamp(roughnessFactor + ((flake.y-.5)*.092-.093*platelet)*amount,.09,.97);
      metalnessFactor = clamp(metalnessFactor+((flake.z-.5)*.135+.17*platelet)*amount,0.,1.);
      diffuseColor.rgb *= 1.+(flake.x-.5)*.154*amount;
      diffuseColor.rgb = mix(diffuseColor.rgb,vec3(1.),.022*platelet*amount);
    }
  }
  ${J}
  if(rcFilm.y>.5 && rcArea<.000035) {
    vec3 w=pow(abs(inverseTransformDirection(normal,viewMatrix)),vec3(6.));
    w/=max(dot(w,vec3(1.)),.0001);
    vec3 p=rcFilmPoint*255.;
    float weave=dot(w,vec3(rcWeave(p.zy),rcWeave(p.xz),rcWeave(p.xy)));
    float focus=1.-smoothstep(.000001,.000034,rcArea);
    diffuseColor.rgb *= mix(1.,mix(1.,weave,focus),rcExposed);
    roughnessFactor = clamp(roughnessFactor + (1.-weave)*.154*focus*rcExposed,.1,.97);
    metalnessFactor = clamp(metalnessFactor+(weave-1.)*.23*focus*rcExposed,0.,1.);
  }
`,te=`
  // Metal flakes darken obliquely viewed pigment while the upper Fresnel
  // reflection stays neutral. The normal-incidence color remains the card.
  material.diffuseContribution *= 1.-rcFilm.w*rcExposed*rcEdge*(2.-rcEdge);
  #ifdef USE_IRIDESCENCE
    float side = smoothstep(.04,.56,rcEdge);
    material.iridescence *= rcExposed*(.39+.61*side)*(rcTravelMid.a > 0. ? .16 : 1.);
    // Approximate wavelength-dependent scattering from the flake layer with
    // three samples of optical path length. Follow the same thickness and IOR
    // as the thin-film specular lobe, leaving the clearcoat neutral.
    float indexFilm = material.iridescenceIOR;
    float path = 4.*PI*material.iridescenceThickness*sqrt(indexFilm*indexFilm-rcEdge*(2.-rcEdge));
    vec3 wave = .5+.5*cos(path/vec3(620.,535.,460.));
    vec3 luma = vec3(.2126,.7152,.0722);
    float mean = dot(material.diffuseContribution,luma);
    vec3 pearl = min(vec3(1.),wave*mean/max(.23,dot(wave,luma)));
    material.diffuseContribution = mix(material.diffuseContribution,pearl,
      .81*material.iridescence*side*(1.-smoothstep(.74,1.,rcEdge)));
  #endif
`;function ie(e,r=!1){if(F.has(e))return;const a=new P(0,0,0,0),t=Q(),n={value:0};F.set(e,{surface:a,travel:t,mica:n});const o=e.onBeforeCompile,c=e.customProgramCacheKey();e.onBeforeCompile=(l,f)=>{o.call(e,l,f),l.uniforms.rcFilm={value:a},l.uniforms.rcMica=n,l.uniforms.rcTravelMid={value:t.middle},l.uniforms.rcTravelEdge={value:t.edge},r&&(l.fragmentShader=`#define RC_FOLDED_PANEL
`+l.fragmentShader),l.vertexShader=`varying vec3 rcFilmPoint;
`+l.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
rcFilmPoint=(modelMatrix*vec4(transformed,1.)).xyz;`);const s=l.fragmentShader.includes("float vWrap2dBlendAlpha;")?"(1.-vWrap2dBlendAlpha)":"1.",h="#include <lights_physical_fragment>",p=r?D.replace("float rcEnvelope",Y+"float rcEnvelope"):D;l.fragmentShader=re+l.fragmentShader.replace(h,p.replace("RC_UNCOVERED",s)+h+$+te)},e.customProgramCacheKey=()=>c+"|rc-pigment-v7"+(r?"|ct-fold":""),e.needsUpdate=!0}const fe=[{id:"gloss",label:"高光亮面",labelEn:"Gloss",desc:"纯正饱和色底 + 镜面清漆，通透饱满"},{id:"metallic",label:"金属珠光",labelEn:"Metallic",desc:"细密金属铝粉 + 清漆立体高光"},{id:"liquid-metallic",label:"液态金属",labelEn:"Liquid Metal",desc:"流动水银般高反光金属质感"},{id:"satin",label:"丝绸缎面",labelEn:"Satin",desc:"柔润缎面微光，高级克制质感"},{id:"matte",label:"深邃哑光",labelEn:"Matte",desc:"深邃磨砂质感，凸显车身肌肉线条"},{id:"chameleon",label:"幻彩变色龙",labelEn:"Chameleon",desc:"随视角切换彩虹薄膜干涉"},{id:"carbon",label:"锻造/斜纹碳纤",labelEn:"Carbon",desc:"高精 2×2 斜纹碳纤维编织质感"}];let b=null,x=null;function oe(){if(b&&x)return{albedo:b,normal:x};const e=256,r=document.createElement("canvas");r.width=e,r.height=e;const a=r.getContext("2d"),t=document.createElement("canvas");t.width=e,t.height=e;const n=t.getContext("2d"),o=32;for(let f=0;f<e;f+=o)for(let s=0;s<e;s+=o){const p=((s/o+f/o)%4+4)%4<2,m=a.createLinearGradient(s,f,s+o,f+o);p?(m.addColorStop(0,"#3e444c"),m.addColorStop(.5,"#7e8690"),m.addColorStop(1,"#32373e")):(m.addColorStop(0,"#181b20"),m.addColorStop(.5,"#343942"),m.addColorStop(1,"#13161a")),a.fillStyle=m,a.fillRect(s,f,o,o),n.fillStyle=p?"rgb(148, 134, 248)":"rgb(108, 122, 248)",n.fillRect(s,f,o,o)}const c=new N(r);c.colorSpace=U,c.wrapS=w,c.wrapT=w,c.repeat.set(34,34);const l=new N(t);return l.wrapS=w,l.wrapT=w,l.repeat.set(34,34),b=c,x=l,{albedo:c,normal:l}}const B=new WeakMap;function L(e,r,a){let t=B.get(e);t||(t={scene:1,finish:1},B.set(e,t)),r!==void 0&&(t.scene=r),a!==void 0&&(t.finish=a),e.envMapIntensity=t.scene*t.finish}function me(e,r){for(const a of e)a.envMap!==r.environment&&(a.envMap=r.environment,a.needsUpdate=!0),W(a,r.environment?.userData),a.envMapRotation.copy(r.environmentRotation),L(a,r.environmentIntensity)}const i=O.clamp,C=new H(1,1,1),E={gloss:{rough:.31,coat:.98,blur:.09,specular:.61,reflection:1.05},metallic:{rough:.315,coat:.91,blur:.099,specular:.79,reflection:1.05},"liquid-metallic":{rough:.192,coat:.92,blur:.083,specular:.76,reflection:1.06},satin:{rough:.45,coat:.54,blur:.33,specular:.76,reflection:.95},matte:{rough:.645,coat:.16,blur:.52,specular:.66,reflection:.89},chameleon:{rough:.27,coat:.87,blur:.112,specular:.76,reflection:1.02},carbon:{rough:.32,coat:.89,blur:.13,specular:.69,reflection:.99}};function de(e,r,a,t,n=V,o){const c=e.userData.rcInterchangeable===!0,l=c?1e-7:0,f=a==="satin"||a==="matte",s=i(n.clearcoat,0,1.4),h=i(n.flake,0,2),p=a==="carbon"&&(t?.roughness??0)>=.55,m=a==="liquid-metallic"&&(t?.roughness??0)>=.45,d=p?E.matte:m?E.satin:E[a],u=a==="matte"||a==="satin"||p||m,y=e.map,k=e.normalMap;e.color.set(r),e.map=null,e.normalMap=null,e.normalScale.set(0,0),e.ior=1.49,e.specularIntensity=d.specular,e.specularColor.copy(C),e.sheen=a==="satin"?.15:a==="matte"?.066:l,e.sheenRoughness=a==="satin"?.46:.75,e.sheenColor.copy(e.color).lerp(C,a==="satin"?.19:.09);const M=t?.roughness??(u?d.rough:.24);e.roughness=u?i(M,d.rough-.08,d.rough+.11):i(d.rough+(M-.24)*.55,.155,.48);const _=t?.clearcoat??d.coat,T=t?.coatRoughness??(u?d.blur:.07);e.clearcoat=i(_*s,0,u?d.coat*1.5:1),e.clearcoatRoughness=i((u?T:d.blur+(T-.07)*.62)/Math.sqrt(Math.max(.5,s)),u?d.blur-.07:.075,.78),L(e,void 0,d.reflection);const z=t?.flakeStrength??1,g=t?.metalness;switch(a){case"gloss":e.metalness=i(g??0,0,.25);break;case"metallic":e.metalness=i((g??.24)+.13+.065*h*z,.06,.62);break;case"liquid-metallic":e.metalness=i((g??.24)+(m?.16:.34)+.045*h*z,.3,.77);break;case"satin":e.metalness=i(g??.23,0,.44);break;case"matte":e.metalness=i(g??.018,0,.14);break;case"chameleon":e.metalness=i((g??0)+.39,.25,.62);break;case"carbon":if(!Z(e)){const{albedo:G,normal:I}=oe();e.map=G,e.normalMap=I,e.normalScale.set(.12,.12)}e.metalness=i(g??.17,0,.29);break}const A=i(t?.flipStrength??(a==="chameleon"?.36:0),0,1),R=a==="chameleon"?i(.56+A*.93,0,.95):Math.min(A,.55);e.iridescence=Math.max(l,R),e.iridescenceIOR=a==="chameleon"?1.68:1.42;const q=c&&!R?0:306+i(n.chameleonShift,-120,180);e.iridescenceThicknessRange=[q,q];const v=K(o,r,a,t);v&&(e.color.set(v.face),e.roughness=v.rough,e.metalness=v.metal,e.clearcoat=i(v.coat*s,0,1),e.clearcoatRoughness=i(v.blur/Math.sqrt(Math.max(.5,s)),.055,.82),e.sheenColor.copy(e.color).lerp(C,a==="satin"?.14:.045)),c&&!f&&e.sheenColor.setRGB(0,0,0),ae(e,a,t,n,o,v),(y!==e.map||k!==e.normalMap)&&(e.needsUpdate=!0)}function pe(){b?.dispose(),x?.dispose(),b=null,x=null}export{fe as F,ie as a,de as b,me as c,pe as d,se as f,ae as s};
