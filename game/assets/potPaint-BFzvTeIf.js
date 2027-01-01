import{T as e,r as t,w as n,x as r}from"./pictures-Ze20r2A9.js";import{r as i,t as a,u as o}from"./mortarPaint-CImLAQ9O.js";import{et as s}from"./config-C8m8CdZF.js";import{A as c,Ln as l,Mt as u,c as d,cr as f,gt as p,lr as m,s as h,ur as g,x as _}from"./three.core-D_oulq9x.js";import{_ as v,n as y,s as b,t as x}from"./palette-CDbniXHy.js";import{r as S}from"./roastLook-Disc6u4s.js";import{a as C,d as w,i as T,s as E}from"./roastPaint-NWysh-K2.js";var D=10*b,O=`
  float hash1(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.23); return fract(p.x * p.y); }
  vec2 hash2(vec2 p) { return vec2(hash1(p), hash1(p + 17.17)); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash1(i), hash1(i + vec2(1, 0)), f.x), mix(hash1(i + vec2(0, 1)), hash1(i + vec2(1, 1)), f.x), f.y);
  }
  // Light in a few flat tones with short blends, as the paintings are brushed.
  float flatTones(float t, float n, float soft) {
    float x = clamp(t, 0.0, 1.0) * n, f = floor(x);
    return (f + smoothstep(0.5 - soft, 0.5 + soft, x - f)) / n;
  }
  vec3 ramp4(vec3 a, vec3 b, vec3 c, vec3 d, float t) {
    return t < 0.35 ? mix(a, b, t / 0.35) : t < 0.68 ? mix(b, c, (t - 0.35) / 0.33) : mix(c, d, (t - 0.68) / 0.32);
  }
  vec3 toLinear(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }
  float under(float x, float at, float px) { return 1.0 - smoothstep(at - px, at + px, x); }
`,ee=`
  varying vec2 vP;
  uniform float uTime, uTurn, uSpin, uDepth, uFull, uClear, uThick, uCover, uSize, uFoam, uDome, uSpill, uTip, uSpecks, uBubbleTime;
  uniform vec3 uTones[4], uFroth[4], uShine, uMark, uAim;
  uniform vec3 uTrail[TRAIL_POINTS];
  uniform vec3 uSplash;
  uniform vec2 uLines[MAX_LINES];
  ${O}
  vec2 turn(vec2 p, float a) { float s = sin(a), c = cos(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }

  /** Bubbles in a grid of cells: x is their body, y their dark edge, z their shine, w the light they lift. */
  vec4 bubbles(vec2 q, float cells, float cover, float seed, float px) {
    vec2 g = q * cells, home = floor(g);
    vec4 sum = vec4(0.0);
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec2 id = home + vec2(i, j);
      vec2 h = hash2(id + seed);
      float t = uBubbleTime * (0.7 + 0.6 * h.x) + h.y * 7.0;
      float life = fract(t);
      vec2 again = hash2(id + seed + floor(t) * 3.7);
      vec2 at = id + 0.5 + (again - 0.5) * 0.55;
      // They crowd where the boil comes up, and move about.
      float here = vnoise(at / cells * 2.3 + vec2(uTime * 0.13, seed));
      if (again.x * 0.55 + here * 0.45 > cover * 0.92) continue;
      float full = (0.17 + 0.21 * again.y) * smoothstep(0.0, 0.55, life);
      float gone = smoothstep(0.86, 1.0, life);
      vec2 off = g - at;
      float far = length(off * vec2(1.0, 1.1));
      float s = px * cells;
      float body = under(far, full * (1.0 + gone * 0.35), s) * (1.0 - gone);
      float ring = under(abs(far - full * (1.0 + gone * 0.35)), full * 0.13 + s * 0.5, s) * (1.0 - gone * 0.7);
      float shine = under(length(off + full * vec2(0.34, 0.36)), full * 0.24, s) * (1.0 - gone);
      sum = max(sum, vec4(body, ring, shine, body * (1.0 - far / max(full, 0.01))));
    }
    return sum;
  }

  void main() {
    const vec2 SQ = vec2(1.0, SQUASH);
    float px = fwidth(vP.x);
    vec2 p = vP;
    float rim = length(p / SQ);
    // Most of the plane is dry: leave it at once, or every frame pays for all of the shader over an empty pot.
    if (rim > 1.34 && (uSpill <= 0.0 || p.y <= 0.0)) discard;
    float opening = under(rim, 1.0, px * 1.2);
    float r = 1.0 - TAPER * uDepth;
    vec2 mid = vec2(-0.1 * uTip, uDepth * TALL * (1.0 - 0.35 * uTip));
    vec2 q = (p - mid) / (r * SQ);
    float d = length(q);
    float surface = under(d, 1.0, px * 1.2) * uFull;

    // The lines marked on the back wall. The one to boil down to shows faintly through the liquid above it.
    float marks = 0.0, sunk = 0.0; vec3 markInk = uMark;
    for (int i = 0; i < MAX_LINES; i++) {
      if (uLines[i].x < 0.0) continue;
      float lr = 1.0 - TAPER * uLines[i].x;
      vec2 lp = p - vec2(0.0, uLines[i].x * TALL);
      float ld = abs(1.0 - length(lp / SQ) / lr) * lr;
      float w = mix(0.011, 0.019, uLines[i].y);
      float on = under(ld, w, px) * step(lp.y, 0.0) * under(abs(lp.x), mix(0.42, 0.56, uLines[i].y) * lr, 0.03);
      sunk = max(sunk, on * uLines[i].y);
      if (on > marks) { marks = on; markInk = mix(uMark, uAim, uLines[i].y); }
    }

    if (uFull < 0.5 && uSpill <= 0.0) {
      if (marks < 0.02) discard;
      gl_FragColor = vec4(toLinear(markInk), marks * opening * 0.9);
      return;
    }

    // The colour, brushed, turning with the stir: two flows cross-faded, so it never winds up.
    vec2 f0 = q, f1 = q;
    float p0 = fract(uTime * 0.45), p1 = fract(p0 + 0.5);
    float drag = (1.0 - 0.7 * d) * uSpin * 1.6;
    f0 = turn(q, uTurn + drag * (p0 - 0.5));
    f1 = turn(q, uTurn + drag * (p1 - 0.5));
    float churn = uCover * (1.0 - uThick * 0.6);
    vec2 roll = vec2(vnoise(q * 2.4 + uTime * 0.35), vnoise(q * 2.4 + 9.0 - uTime * 0.3)) - 0.5;
    float n0 = vnoise(f0 * vec2(3.4, 4.4) + roll * churn * 2.2 + 3.0) * 0.65 + vnoise(f0 * vec2(8.0, 10.0) + 7.0) * 0.35;
    float n1 = vnoise(f1 * vec2(3.4, 4.4) + roll * churn * 2.2 + 23.0) * 0.65 + vnoise(f1 * vec2(8.0, 10.0) + 31.0) * 0.35;
    float brush = mix(n0, n1, abs(1.0 - 2.0 * p0)) - 0.5;
    float t = 0.52 - 0.15 * q.x - 0.11 * q.y + brush * (0.62 - 0.2 * uClear) - 0.24 * smoothstep(0.74, 1.0, d);
    // The wall between it and the window shades its far side.
    t -= 0.2 * smoothstep(0.2, 0.95, -(q.x * 0.55 + q.y * 0.95)) * (0.4 + uDepth);

    // The spoon's trail: a groove in what is thick, a ripple in what is thin.
    float groove = 0.0, bank = 0.0;
    for (int i = 0; i < TRAIL_POINTS - 1; i++) {
      vec3 a = uTrail[i], b = uTrail[i + 1];
      if (a.z <= 0.0 || b.z <= 0.0) continue;
      vec2 ab = (b.xy - a.xy) / vec2(1.0, 0.92), ap = (p - a.xy) / vec2(1.0, 0.92);
      float along = clamp(dot(ap, ab) / max(dot(ab, ab), 1e-5), 0.0, 1.0);
      float far = length(ap - ab * along);
      float open = mix(a.z, b.z, along);
      float wide = 0.17 * (0.4 + 0.6 * open);
      groove = max(groove, open * (1.0 - smoothstep(wide * 0.3, wide, far)));
      bank = max(bank, open * (1.0 - smoothstep(0.0, 0.055, abs(far - wide - 0.03))));
    }
    bank *= 1.0 - smoothstep(0.1, 0.5, groove);
    vec2 slope = vec2(dFdx(groove), -dFdy(groove)) / px;
    float lit = clamp(dot(slope, vec2(0.6, 0.8)) * 0.09, -1.0, 1.0);
    t += (lit * 0.5 + bank * 0.16 - groove * 0.2) * mix(0.35, 1.0, uThick);

    // Where the pour lands.
    float land = length((p - uSplash.xy) / vec2(1.0, 0.75));
    for (int i = 0; i < 2; i++) {
      float grow = fract(uTime * 1.7 + float(i) * 0.5);
      t += uSplash.z * 0.42 * (1.0 - grow) * under(abs(land - grow * 0.42), 0.022, 0.012);
    }

    vec3 col = ramp4(uTones[0], uTones[1], uTones[2], uTones[3], flatTones(t, 6.0, 0.42));
    float alpha = mix(1.0, 0.58, uClear);

    // Scorched bits lift off the bottom once it has caught.
    vec2 bits = turn(q, uTurn * 0.9) * 9.0;
    vec2 bh = hash2(floor(bits));
    float bit = under(length(fract(bits) - 0.3 - bh * 0.4), 0.05 + 0.09 * bh.x, px * 9.0) * step(bh.y, uSpecks);
    col = mix(col, uTones[0] * 0.45, bit * 0.8);

    // Bubbles: a simmer keeps to the edge, a boil comes up all over.
    vec2 b = turn(p, uTurn * 0.8) ;
    float edge = smoothstep(0.55, 0.95, d);
    float all_ = smoothstep(0.25, 0.75, uCover);
    float cover = uCover * mix(edge, 1.0, all_);
    vec4 small = bubbles(b, 9.5 / uSize, cover, 3.0, px) * (1.0 - uThick * 0.45);
    vec4 large = bubbles(b, 4.4 / uSize, max(0.0, cover - 0.22) * 0.8, 41.0, px);
    vec4 bub = max(small, large) * (1.0 - groove * uThick);
    vec3 film = mix(uTones[2], uTones[3], 0.55 + 0.35 * uClear);
    col = mix(col, mix(uTones[0], uTones[1], 0.35), bub.y * 0.62);
    col = mix(col, mix(film, uTones[1], uThick * 0.55), bub.x * (0.62 - 0.2 * uThick));
    col = mix(col, uShine, bub.z * 0.9);
    alpha = max(alpha, max(bub.y, bub.z) * 0.85);

    // A bright line where it meets the steel, on the side the light reaches.
    float round_ = atan(q.y, q.x);
    float meniscus = under(abs(d - 0.985) * r, 0.011, px) * (0.3 + 0.7 * smoothstep(-0.2, 1.0, cos(round_ - 0.8)));
    col = mix(col, uTones[3], meniscus * 0.7);

    col = mix(col, uAim, sunk * 0.42);

    // Foam closes in from the edge, then stands up over the rim.
    float swell = uTime * (0.05 + 0.22 * uFoam);
    vec2 fq = turn(q, uTurn * 0.6) * (1.0 - 0.12 * uFoam);
    float m1 = vnoise(fq * 1.7 + vec2(swell, 4.0)), m2 = vnoise(fq * 4.2 + vec2(8.0, swell * 1.6));
    float shore = d * 1.05 + (m1 - 0.5) * 0.75 + (m2 - 0.5) * 0.6 + (vnoise(fq * 12.0) - 0.5) * 0.16;
    float open_ = mix(1.75, -0.75, uFoam) + groove * 0.75;
    float froth = smoothstep(open_ - 0.025, open_ + 0.025, shore) * step(0.001, uFoam);
    float over = 1.0 + uDome * (0.08 + 0.07 * vnoise(vec2(round_ * 2.5, uTime * 0.8)));
    // It stands up as well as out, so its middle rises.
    float crown = length((p + vec2(0.0, 0.07 * uDome)) / SQ);
    float heap = mix(surface, under(crown, over, px * 1.5) * uFull, smoothstep(0.0, 0.4, uDome));
    float seam = smoothstep(open_ - 0.17, open_, shore) * (1.0 - froth) * step(0.001, uFoam);
    col = mix(col, uTones[0], seam * 0.42);
    vec4 fine = bubbles(turn(p, uTurn * 0.6), 13.0, 0.62, 71.0, px);
    float fl = 0.60 - 0.22 * q.x - 0.18 * q.y + (m2 - 0.5) * 0.5 + (vnoise(fq * 11.0) - 0.5) * 0.28;
    vec3 fcol = ramp4(uFroth[0], uFroth[1], uFroth[2], uFroth[3], flatTones(fl, 5.0, 0.5));
    float nearShore = 1.0 - smoothstep(0.05, 0.4, shore - open_);
    fcol = mix(fcol, uFroth[0] * 0.86, fine.y * mix(0.3, 0.75, nearShore));
    fcol = mix(fcol, uFroth[3], fine.x * 0.35);
    fcol = mix(fcol, uShine, fine.z * 0.9);
    // The heap's own rounded edge, once it stands over the rim.
    fcol = mix(fcol, uFroth[0], uDome * smoothstep(0.86, 1.0, crown / over) * 0.7);
    col = mix(col, fcol, froth);
    alpha = mix(alpha, 1.0, froth);

    float wet = max(surface * opening, froth * heap * uDome);
    vec4 result = vec4(col, alpha * wet);

    // What the liquid leaves dry: the marks.
    result = mix(result, vec4(markInk, marks * opening * 0.9), step(result.a, 0.02) * step(0.02, marks));

    // What ran over goes down the front in tongues.
    if (uSpill > 0.0 && p.y > 0.0) {
      float lip = SQUASH * sqrt(max(0.0, 1.0 - p.x * p.x / 1.1));
      float down = p.y - lip, run = 0.0;
      // Tongues of their own widths and lengths, round at the end and joined under the rim.
      for (int i = 0; i < 9; i++) {
        vec2 h = hash2(vec2(float(i) * 3.1 + 1.0, 8.3));
        float at = (float(i) - 4.0) * 0.19 + (h.x - 0.5) * 0.12;
        float wide = 0.055 + 0.06 * h.y;
        float reach = (0.14 + 0.52 * h.x * (1.0 - 0.35 * abs(at))) * uSpill;
        float far = length(vec2(p.x - at, max(0.0, down - reach)));
        float neck = wide * (1.0 + 0.9 * exp(-max(0.0, down) * 9.0));
        run = max(run, 1.0 - far / neck);
      }
      run = max(run, 0.8 - (down + 0.02) / (0.09 * uSpill)) * step(abs(p.x), 0.9);
      float on = smoothstep(0.0, 0.12, run) * step(-0.12, down) * uFull;
      vec3 drip = ramp4(uFroth[0], uFroth[1], uFroth[2], uFroth[3], flatTones(0.3 + min(run, 1.0) * 0.55 - p.x * 0.15, 4.0, 0.4));
      result = mix(result, vec4(drip, 1.0), on * min(1.0, uSpill * 4.0) * (1.0 - wet));
    }
    if (result.a < 0.004) discard;
    gl_FragColor = vec4(toLinear(result.rgb), result.a);
  }
`,k=e=>new m(...e),A=class{mesh;u;turned=0;bubbled=0;constructor(){let e=()=>Array.from({length:4},()=>new m);this.u={uTime:{value:0},uBubbleTime:{value:0},uTurn:{value:0},uSpin:{value:0},uDepth:{value:1},uFull:{value:0},uClear:{value:1},uThick:{value:0},uCover:{value:0},uSize:{value:1},uFoam:{value:0},uDome:{value:0},uSpill:{value:0},uTip:{value:0},uSpecks:{value:0},uTones:{value:e()},uFroth:{value:e()},uShine:{value:k(v(y.steam))},uMark:{value:k(v(y.iron))},uAim:{value:k(v(y.bookMargin))},uTrail:{value:Array.from({length:28},()=>new m)},uSplash:{value:new m},uLines:{value:Array.from({length:2},()=>new f(-1,0))}};let t=e=>e.toFixed(4),n=new l({defines:{TRAIL_POINTS:28,MAX_LINES:2,SQUASH:t(s.squash),TALL:t(s.tall),TAPER:t(s.taper)},uniforms:this.u,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vP;
        void main() {
          vP = position.xz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:ee}),i=s.squash+.85,a=s.squash+.12;this.mesh=new p(new u(2.4,i+a).rotateX(-Math.PI/2).translate(0,0,(i-a)/2),n),this.mesh.layers.set(1),this.mesh.renderOrder=r.floor}get turnedBy(){return this.turned}draw(e,t,n){let r=this.u;this.turned=(this.turned+e.spin*n)%D,this.bubbled+=n*e.bubbles.rate,r.uTime.value+=n,r.uBubbleTime.value=this.bubbled,r.uTurn.value=this.turned,r.uSpin.value=e.spin,r.uDepth.value=e.depth,r.uFull.value=+!!e.full,r.uClear.value=e.clear,r.uThick.value=e.thick,r.uCover.value=e.bubbles.cover,r.uSize.value=e.bubbles.size,r.uFoam.value=e.foam,r.uDome.value=e.dome,r.uSpill.value=e.spill,r.uTip.value=e.tip,r.uSpecks.value=e.specks,e.tones.forEach((e,t)=>r.uTones.value[t].set(...e)),e.froth.forEach((e,t)=>r.uFroth.value[t].set(...e)),r.uSplash.value.set(e.splash.x,e.splash.z,e.splash.strength),r.uTrail.value.forEach((e,n)=>{let r=t.points[n];e.set(r?.x??0,r?.z??0,r?.open??0)}),r.uLines.value.forEach((t,n)=>{let r=e.lines[n];t.set(r?r.depth:-1,+!!r?.aim)})}},j=class e{mesh;static STEPS=28;curve=new _;at=new m;along=new m;head=0;tail=0;u={uTime:{value:0},uHead:{value:0},uTail:{value:0},uTones:{value:Array.from({length:4},()=>new m)},uMap:{value:null},uPainted:{value:0}};constructor(t,n=null){let r=e.STEPS+1,i=new d;i.setAttribute(`position`,new h(new Float32Array(r*6),3).setUsage(c)),i.setAttribute(`uv`,new h(new Float32Array(Array.from({length:r},(e,t)=>[0,t/(r-1),1,t/(r-1)]).flat()),2)),i.setIndex(Array.from({length:r-1},(e,t)=>[2*t,2*t+1,2*t+2,2*t+1,2*t+3,2*t+2]).flat()),this.u.uMap.value=n,this.u.uPainted.value=+!!n;let a=new l({uniforms:this.u,transparent:!0,depthTest:!1,depthWrite:!1,side:2,vertexShader:`varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vUv;
        uniform float uTime, uHead, uTail, uPainted;
        uniform sampler2D uMap;
        uniform vec3 uTones[4];
        ${O}
        void main() {
          float wave = (vnoise(vec2(vUv.y * 7.0 - uTime * 9.0, 2.0)) - 0.5) * 0.16;
          float x = vUv.x + wave * vUv.y;
          float ends = min(vUv.y - uTail, uHead - vUv.y);
          float body = (1.0 - smoothstep(0.40, 0.47, abs(x - 0.5))) * smoothstep(0.0, 0.04, ends);
          if (body < 0.01) discard;
          float run = vnoise(vec2(x * 3.0, vUv.y * 9.0 - uTime * 11.0));
          float t = 0.62 - abs(x - 0.36) * 1.15 + (run - 0.5) * 0.4;
          if (uPainted > 0.5) {
            vec3 paint = texture2D(uMap, vec2(clamp(x, 0.0, 1.0), 1.0 - vUv.y)).rgb;
            t = 0.5 + (dot(paint, vec3(0.3, 0.59, 0.11)) - 0.35) * 1.4 + (run - 0.5) * 0.2;
          }
          vec3 col = ramp4(uTones[0], uTones[1], uTones[2], uTones[3], flatTones(t, 4.0, 0.35));
          gl_FragColor = vec4(toLinear(col), body);
        }`});this.mesh=new p(i,a),this.mesh.layers.set(1),this.mesh.renderOrder=t,this.mesh.frustumCulled=!1,this.mesh.visible=!1}get landing(){return this.mesh.visible?Math.max(0,Math.min(1,(this.head-.9)*10))*+(this.tail<.9):0}draw(t,n,r,i,a,o){let s=.22;t?(this.tail>0&&(this.head=this.tail=0),this.head=Math.min(1,this.head+o/s)):(this.tail=Math.min(1,this.tail+o/s),this.head=Math.min(1,this.head+o/s));let c=this.head>0&&this.tail<1&&(t||this.tail<this.head);if(this.mesh.visible=c,!c&&(this.head=0,this.tail=0,!t))return;let{uTime:l,uHead:u,uTail:d,uTones:f}=this.u;l.value+=o,u.value=this.head,d.value=this.tail,a.forEach((e,t)=>f.value[t].set(...e)),this.curve.v0.copy(n[0]),this.curve.v1.copy(n[1]),this.curve.v2.copy(n[2]),this.curve.v3.copy(n[3]);let p=this.mesh.geometry.getAttribute(`position`);for(let t=0;t<=e.STEPS;t++){let n=t/e.STEPS;this.curve.getPoint(n,this.at),this.curve.getTangent(n,this.along);let a=(r+(i-r)*n)/2,o=Math.hypot(this.along.x,this.along.z)||1,s=-this.along.z/o*a,c=this.along.x/o*a;p.setXYZ(2*t,this.at.x+s,0,this.at.z+c),p.setXYZ(2*t+1,this.at.x-s,0,this.at.z-c)}p.needsUpdate=!0}},M=class{mesh;u;constructor(e,t,n,r){this.u={uFill:{value:0},uTones:{value:Array.from({length:4},()=>new m)},uTop:{value:new g(...e.top)},uFloor:{value:new g(...e.floor)},uSee:{value:+!!e.seeThrough},uShine:{value:k(v(x.milk[3]))}};let i=new l({uniforms:this.u,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vAt;
        void main() { vAt = vec2(uv.x, 1.0 - uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vAt;
        uniform float uFill, uSee;
        uniform vec3 uTones[4], uShine;
        uniform vec4 uTop, uFloor;
        ${O}
        void main() {
          if (uFill <= 0.0) discard;
          float px = fwidth(vAt.x);
          vec4 s = mix(uFloor, uTop, uFill);
          vec2 q = (vAt - s.xy) / s.zw;
          float top = under(length(q), 1.0, px / s.z);
          float open = uSee > 0.5 ? 1.0 : under(length((vAt - uTop.xy) / uTop.zw), 1.06, px / uTop.z);
          float side = 0.0;
          if (uSee > 0.5) {
            float down = clamp((vAt.y - s.y) / max(0.001, uFloor.y - s.y), 0.0, 1.0);
            float half_ = mix(s.z, uFloor.z, down);
            float inFloor = under(length((vAt - uFloor.xy) / uFloor.zw), 1.0, px / uFloor.z);
            float between = step(s.y, vAt.y) * step(vAt.y, uFloor.y) * under(abs(vAt.x - s.x), half_, px);
            side = max(inFloor, between);
          }
          float cover = max(top, side) * open;
          if (cover < 0.01) discard;
          float body = 0.5 - 0.16 * (vAt.x - 0.5) + (vnoise(vAt * vec2(16.0, 5.0)) - 0.5) * 0.12;
          vec3 col = ramp4(uTones[0], uTones[1], uTones[2], uTones[3], flatTones(body, 6.0, 0.4));
          // The glass catches the window down its left side.
          col = mix(col, uShine, uSee * 0.35 * under(abs(vAt.x - 0.21 - 0.12 * (vAt.y - 0.5)), 0.018, 0.008));
          float t = 0.68 - 0.13 * q.x - 0.1 * q.y + (vnoise(vAt * 9.0) - 0.5) * 0.3 - 0.2 * smoothstep(0.75, 1.0, length(q));
          col = mix(col, ramp4(uTones[0], uTones[1], uTones[2], uTones[3], flatTones(t, 6.0, 0.4)), top);
          float line = under(abs(length(q) - 0.98) * s.z, 0.008, px) * step(0.0, q.y);
          col = mix(col, uTones[3], line * 0.75);
          gl_FragColor = vec4(toLinear(col), cover * mix(1.0, 0.93, uSee));
        }`});this.mesh=new p(new u(t,n).rotateX(-Math.PI/2),i),this.mesh.layers.set(1),this.mesh.renderOrder=r}draw(e,t){this.u.uFill.value=e,this.mesh.visible=e>0,t.forEach((e,t)=>this.u.uTones.value[t].set(...e))}},N=`pot_saucepan`,P=`pot_strainer`,F=`pot_glass`,I=`table_brass_plate`,L={water:`pot_jug_water`,milk:`pot_jug_milk`},R={water:`pot_jug_water_pour`,milk:`pot_jug_milk_pour`},z=[E,N],B={water:`pot_stream_water`,milk:`pot_stream_milk`,drink:`pot_stream_drink`},V=[...z,T,P,F,I,L.water,L.milk,R.water,R.milk,B.water,B.milk,B.drink,...S,o.cup,...a.filter(e=>e!==I),...i],H={at:[.342,.435],half:.3284},U=[.5,.25],W=[.91,1],G={at:[.704,.606],half:.26},K={top:[.5,.32,.43,.15],floor:[.5,.83,.33,.09],seeThrough:!0},q={top:[.505,.46,.45,.365],floor:[.53,.55,.36,.3],seeThrough:!1},J={top:[.5,.47,.43,.34],floor:[.52,.66,.3,.17],seeThrough:!1};function Y(e,i){let a=t(e,N);return a&&n(a,{width:1/H.half,at:H.at,stands:i,order:r.bowl})}function X(t,i,a){if(!t)return null;let o=n(t,{width:i,at:a,stands:.4,order:r.carried});return e(o.children[0],r.carried),o}function Z(e,n,r){return X(t(e,L[n]),r,U)}function Q(e,n,r){return X(t(e,R[n]),r,W)}function te(e,i){let a=t(e,P);return a&&n(a,{width:i/G.half,at:G.at,stands:.3,order:r.pestle})}var ne=.02;function $(e,r,i,a,o,s){let c=t(e,r);if(!c)return null;let l=n(c,{width:a,stands:s,order:o}),{height:u,width:d}=c.image,f=new M(i,a,a*u/d,o+.1);return l.add(f.mesh),{object:l,fill:f}}var re=(e,t)=>$(e,F,K,t,r.cup,.3),ie=(e,t)=>$(e,I,q,t,r.cup,.2),ae=(e,t)=>$(e,o.cup,J,t,r.carried,.3);function oe(e,t){let n=w(e,t);if(!n)return null;let r={value:1},i=n.children[0].material;i.alphaTest=ne;let{width:a,height:o}=i.map.image;return i.onBeforeCompile=e=>{e.uniforms.uShown=r;let[t,n]=C.at;e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uShown;`).replace(`#include <map_fragment>`,`#include <map_fragment>
      vec2 fromBowl = (vMapUv - vec2(${t.toFixed(4)}, ${(1-n).toFixed(4)})) * vec2(1.0, ${(o/a).toFixed(4)});
      // The neck goes under a little way up from the bowl, along a level line.
      float under = 1.0 - smoothstep(0.92, 1.04, length(fromBowl) / ${(C.half*1.4).toFixed(4)});
      diffuseColor.a *= mix(1.0, uShown, under);`)},{object:n,show:e=>void(r.value=e)}}export{ae as a,Y as c,oe as d,A as f,ie as i,te as l,V as n,re as o,j as p,B as r,Z as s,z as t,Q as u};