/* The Weaveguys sculpture: one woven ribbon, 96 warp threads by 16 weft, that folds
   into a different form on each page. All thread geometry is computed on the GPU.
   Shapes: 0 = W fold, 1 = flat cloth, 2 = Moebius loop, 3 = coil. */
(() => {
  const NU = 96, NV = 16, LIME = 10;

  const VERT = `
  attribute float aI;
  uniform float uFam,uShapeA,uShapeB,uMix,uPatA,uPatB,uPatMix,uTime,uGrow,uR;
  varying vec3 vN; varying vec3 vP; varying float vAO; varying float vI; varying float vT; varying float vCut; varying float vL;
  const float PI=3.14159265;
  const float NU=${NU}.0, NV=${NV}.0;
  vec3 S(float s, vec2 p){
    if(s<.5){                                   // W
      float a=p.x*2.*PI;
      float y=cos(a)*1.32; if(abs(p.x)<.25) y=mix(y,cos(a)*.86,smoothstep(.25,.0,abs(p.x)));
      return vec3(p.x*2.25+.05*sin(2.*a), y+.05*sin(uTime*.5+p.x*3.), p.y*.8+.10*sin(p.x*3.+uTime*.35));
    }
    if(s<1.5){                                  // cloth
      float z=.26*sin(p.x*4.2+uTime*.45)+.10*sin(p.y*2.4+p.x*7.-uTime*.3);
      return vec3(p.x*4.2,z,p.y*.8);
    }
    if(s<2.5){                                  // Moebius loop
      float a=p.x*PI; float w=p.y*.62; float r=1.42+w*cos(a*.5);
      return vec3(r*cos(a),r*sin(a),w*sin(a*.5)*1.25);
    }
    float a=p.x*PI*3.; float r=.95+.08*sin(uTime*.4+p.x*4.);   // coil
    return vec3(r*cos(a),p.x*1.75+p.y*.42,r*sin(a));
  }
  float over(float k,float i,float j){
    float m;
    if(k<.5) m=mod(i+j,2.);                                         // plain
    else if(k<1.5) m=step(1.5,mod(i+j,4.));                         // 2/2 twill
    else if(k<2.5) m=mod(floor(i*.5)+floor(j*.5),2.);               // basket
    else if(k<3.5){ float q=mod(i,16.); q=q<8.?q:15.-q; m=step(1.5,mod(q+j,4.)); } // herringbone
    else if(k<4.5) m=step(.5,mod(i*2.+j,5.));                       // satin
    else m=step(.5,mod(i+floor(j*.334),2.));                        // rib
    return m*2.-1.;
  }
  float ov(float i,float j){ return mix(over(uPatA,i,j),over(uPatB,i,j),uPatMix); }
  float hgt(vec2 p){
    vec2 c=vec2((p.x+1.)*.5*NU-.5,(p.y+1.)*.5*NV-.5);
    if(uFam<.5){ float j=floor(c.y),f=smoothstep(.12,.88,c.y-j),i=floor(aI+.5); return mix(ov(i,j),ov(i,j+1.),f); }
    float i=floor(c.x),f=smoothstep(.12,.88,c.x-i),j=floor(aI+.5); return -mix(ov(i,j),ov(i+1.,j),f);
  }
  vec3 SM(vec2 p){ return uMix<.001?S(uShapeA,p):uMix>.999?S(uShapeB,p):mix(S(uShapeA,p),S(uShapeB,p),uMix); }
  vec3 NM(vec2 p){ float e=.004; vec3 a=SM(p); return normalize(cross(SM(p+vec2(0.,e*3.))-a,SM(p+vec2(e,0.))-a)); }
  void main(){
    float t=position.x, ang=position.y; vec2 p,d;
    vI=aI; vT=t; vec3 pos,n;
    if(uFam>1.5){                                // beads riding the lime thread
      float u=fract(aI/3.+uTime*.012)*2.-1.; p=vec2(u,(${LIME}.5)/NV*2.-1.);
      vec3 c=SM(p)+NM(p)*.12; pos=c+position*.125; n=position; vAO=1.; vL=.55; vCut=uGrow-1.2;
    } else {
      if(uFam<.5){ p=vec2((aI+.5)/NU*2.-1.,(t*2.-1.)); d=vec2(0.,.006); }
      else       { p=vec2(t*2.-1.,(aI+.5)/NV*2.-1.); d=vec2(.0012,0.); }
      vec3 N=NM(p); vec3 wn=normalize(normalMatrix*N); if(wn.z<0.) wn=-wn;
      vL=pow(max(dot(wn,normalize(vec3(-.74,.42,.52))),0.),1.6); float h=hgt(p);
      vec3 c=SM(p)+N*h*uR*.92;
      vec3 c2=SM(p+d)+N*hgt(p+d)*uR*.92;
      vec3 T=normalize(c2-c), B=normalize(cross(T,N)), M=cross(B,T);
      n=cos(ang)*B+sin(ang)*M;
      pos=c+uR*(cos(ang)*B*1.12+sin(ang)*M*.9);
      vAO=1.-.62*smoothstep(-.1,.9,-sin(ang)*h);
      float del=uFam<.5?aI/NU*.9:mod(aI*7.,NV)/NV*.5;
      vCut=(uGrow-del)*1.0-(uFam<.5?abs(t-.5)*.6:t);
    }
    vec4 mv=modelViewMatrix*vec4(pos,1.); vP=mv.xyz; vN=normalize(normalMatrix*n);
    gl_Position=projectionMatrix*mv;
  }`;

  const FRAG = `
  precision highp float;
  uniform float uFam,uTime,uDepth,uDark; uniform vec2 uLight; uniform vec3 uTint;
  varying vec3 vN; varying vec3 vP; varying float vAO; varying float vI; varying float vT; varying float vCut; varying float vL;
  float box(vec2 q,vec2 c,vec2 h,float s){ vec2 d=smoothstep(h+s,h-s,abs(q-c)); return d.x*d.y; }
  vec3 env(vec3 r){                              // a photographic studio: strip, key panel, floor
    r.xy+=uLight*.35; r=normalize(r);
    vec2 q=vec2(atan(r.x,r.z),asin(clamp(r.y,-1.,1.)));
    vec3 c=mix(mix(vec3(.16,.11,.085),vec3(.62,.60,.59),smoothstep(-.7,.9,r.y)),mix(vec3(.02,.014,.01),vec3(.22,.20,.19),smoothstep(-.5,1.1,r.y)),uDark);
    c+=vec3(1.5,1.52,1.56)*box(q,vec2(.75,.78),vec2(.55,.30),.10);
    c+=vec3(.92,.96,1.04)*box(q,vec2(-1.35,.25),vec2(.13,.95),.07);
    c+=vec3(.20,.21,.235)*box(q,vec2(-.15,.05),vec2(.5,.42),.35);
    c+=vec3(.42,.44,.50)*box(q,vec2(2.5,.1),vec2(.35,.7),.2);
    c+=vec3(.20,.21,.24)*box(q,vec2(.2,-.75),vec2(1.3,.16),.14);
    c+=vec3(.30,.13,.04)*smoothstep(.35,1.,-r.y);
    return c;
  }
  void main(){
    if(vCut<0.) discard;
    vec3 n=normalize(vN), v=normalize(vP); if(!gl_FrontFacing) n=-n;
    float f=pow(1.-max(dot(n,-v),0.),4.);
    vec3 r=reflect(v,n), col;
    bool lime=uFam>.5&&uFam<1.5&&abs(vI-${LIME}.)<.5;
    float id=mod(vI*(uFam<.5?5.:3.),7.);
    if(lime){
      col=vec3(.012,.008,.006)+env(r)*(.10+.4*f);
    } else if(uFam>1.5){
      col=env(r)*(.8+.7*f)+env(refract(v,n,.75))*.7*vec3(.92,.97,1.);
    } else {
      vec3 tint=uFam<.5?(id<1.?vec3(.86,.80,.75):vec3(1.,.97,.94)):(id<2.?vec3(1.,.42,.12):id<4.?vec3(1.,.22,.03):vec3(1.,.30,.05));
      col=env(r)*(tint+f*.35)+tint*mix(.20,.07,uDark);
    }
    col*=(lime?mix(1.,vAO,.6):vAO)*uTint*(lime?.95+.25*vL:.80+1.0*vL);
    float fog=smoothstep(uDepth-1.1,uDepth+2.6,-vP.z);
    col=mix(col,mix(vec3(.90,.72,.60),vec3(.05,.032,.022),uDark),fog*(lime?.15:.45));
    col=col/(1.+col*.18); col=pow(col,vec3(1./1.75));
    gl_FragColor=vec4(col,1.);
  }`;

  function start(canvas) {
    const T = window.THREE; if (!T) return null;
    let gl;
    try { gl = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' }); }
    catch (e) { return null; }
    const small = matchMedia('(max-width:900px)').matches;
    gl.outputColorSpace = T.LinearSRGBColorSpace;
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 60), rig = new T.Group();
    cam.position.z = 10; scene.add(rig);
    const shared = { uShapeA: { value: 0 }, uShapeB: { value: 0 }, uMix: { value: 0 }, uPatA: { value: 1 }, uPatB: { value: 1 }, uPatMix: { value: 0 },
      uDark: { value: 0 }, uTime: { value: 0 }, uGrow: { value: 0 }, uR: { value: .034 }, uLight: { value: new T.Vector2() }, uDepth: { value: 10 }, uTint: { value: new T.Vector3(1, 1, 1) } };

    const tube = (segs, rad, count, fam) => {
      const g = new T.InstancedBufferGeometry(), pos = [], idx = [];
      for (let i = 0; i <= segs; i++) for (let k = 0; k <= rad; k++) pos.push(i / segs, k / rad * Math.PI * 2, 0);
      for (let i = 0; i < segs; i++) for (let k = 0; k < rad; k++) { const a = i * (rad + 1) + k, b = a + rad + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
      return mesh(g, count, fam);
    };
    const mesh = (g, count, fam) => {
      g.setAttribute('aI', new T.InstancedBufferAttribute(Float32Array.from({ length: count }, (_, i) => i), 1)); g.instanceCount = count;
      const m = new T.Mesh(g, new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, side: T.DoubleSide, uniforms: { ...shared, uFam: { value: fam } } }));
      m.frustumCulled = false; rig.add(m); return m;
    };
    tube(NV * (small ? 4 : 6), small ? 6 : 9, NU, 0);
    tube(NU * (small ? 4 : 6), small ? 6 : 9, NV, 1);
    const sp = new T.SphereGeometry(1, 28, 20), sg = new T.InstancedBufferGeometry(); sg.index = sp.index; sg.setAttribute('position', sp.attributes.position);
    mesh(sg, 3, 2);

    let W = 0, H = 0;
    const size = () => {
      W = canvas.clientWidth; H = canvas.clientHeight; if (!W || !H) return;
      gl.setPixelRatio(window.WG_LITE ? .75 : Math.min(devicePixelRatio || 1, small ? 1.5 : 1.75)); gl.setSize(W, H, false);
      cam.aspect = W / H; cam.updateProjectionMatrix();
    };
    size();
    const halfH = Math.tan(15 * Math.PI / 180) * 10;
    return {
      u: shared, size,
      // x and y are fractions of the half screen; s is height relative to the screen
      pose(p, ptr) {
        rig.position.set(p.x * halfH * cam.aspect, p.y * halfH, 0); rig.scale.setScalar(p.s);
        rig.rotation.set(p.rx + ptr.y * .16, p.ry + ptr.x * .26, p.rz);
        shared.uShapeA.value = p.a; shared.uShapeB.value = p.b; shared.uMix.value = p.m;
        shared.uLight.value.set(ptr.x, -ptr.y);
      },
      draw() { gl.render(scene, cam); }
    };
  }

  /* The same six weaves, drawn flat as SVG swatches. */
  const over = [
    (i, j) => (i + j) % 2, (i, j) => +((i + j) % 4 > 1), (i, j) => ((i >> 1) + (j >> 1)) % 2,
    (i, j) => { const q = i % 16 < 8 ? i % 16 : 15 - i % 16; return +((q + j) % 4 > 1); },
    (i, j) => +((i * 2 + j) % 5 > 0), (i, j) => (i + Math.floor(j / 3)) % 2
  ];
  const swatch = (k, cols = 16, rows = 10, lime = 4) => {
    let warp = '', weft = '', top = '';
    const c = 10;
    for (let i = 0; i < cols; i++) warp += `<rect x="${i * c + 1.2}" y="0" width="7.6" height="${rows * c}"/>`;
    for (let j = 0; j < rows; j++) weft += `<rect class="${j === lime ? 'l' : 'e'}" x="0" y="${j * c + 1.2}" width="${cols * c}" height="7.6"/>`;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) if (over[k](i, j)) top += `<path d="M${i * c + .4} ${j * c}h9.2v10h-9.2z" class="g"/><path d="M${i * c + 1.2} ${j * c - .6}h7.6v11.2h-7.6z"/>`;
    return `<svg class="sw" viewBox="0 0 ${cols * c} ${rows * c}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${warp}${weft}${top}</svg>`;
  };
  window.Weave = { start, swatch, NU, NV };
})();
