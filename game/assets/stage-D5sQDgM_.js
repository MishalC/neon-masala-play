import{E as e,_ as t,a as n,c as r,d as i,f as a,g as o,i as s,l as c,n as l,o as u,p as d,r as f,s as p,t as m}from"./angle-B_cuL7iI.js";import{Cn as h,D as g,Dt as _,Fn as v,In as y,Nt as b,a as x,c as S,cr as C,fr as w,gt as T,ht as E,k as D,lr as O,m as k,mt as A,s as j,sr as M,wn as N,z as P}from"./three.core-DfLoDbx_.js";import{t as F}from"./BufferGeometryUtils-Z8ViFf53.js";import{i as I}from"./assets-ilIWeekP.js";var L=new WeakMap,R=e=>`vec3(${e.map(e=>e.toFixed(4)).join(`, `)})`;function z({light:e,...t}={}){let n=new T(t),i=e??c;return L.set(n,t),n.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vFlatN;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vec3 flatN = normal;
        #ifdef USE_INSTANCING
          flatN = mat3(instanceMatrix) * flatN;
        #endif
        vFlatN = mat3(modelMatrix) * flatN;`),e.fragmentShader=`varying vec3 vFlatN;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 flatNn = normalize(vFlatN) * (gl_FrontFacing ? 1.0 : -1.0);
        float flatLit = smoothstep(${p[0].toFixed(3)}, ${p[1].toFixed(3)}, dot(flatNn, ${R(i)}));
        diffuseColor.rgb *= mix(${R(r)}, vec3(1.0), flatLit);`)},e&&(n.customProgramCacheKey=()=>`flat ${R(e)}`),n}function B(e,t){return e.traverse(e=>{let n=e;if(!n.isMesh)return;let r=e=>{let n=L.get(e);return n?(e.dispose(),z({...n,light:t})):e};n.material=Array.isArray(n.material)?n.material.map(r):r(n.material)}),e}function V(){return new y({side:2,vertexShader:`varying float vH;
      void main() {
        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        wp = modelMatrix * wp;
        vH = wp.y;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`varying float vH; void main() { gl_FragColor = vec4(vH, 0.0, 0.0, 1.0); }`})}var H=[[-.613,.617],[.17,-.04],[-.299,-.792],[.645,.493],[-.651,0],[.421,-.733],[-.06,.95],[.912,-.14]];function U(){let e=H.map(([e,t])=>`vec2(${e.toFixed(3)}, ${t.toFixed(3)})`).join(`, `);return new y({side:2,uniforms:{tShadow:{value:null},lightMatrix:{value:new A},shadowSize:{value:1},shadowRadius:{value:new M},depthPerUnit:{value:1},shadowBias:{value:.01},shadowSlope:{value:.02},toLight:{value:new C(0,1,0)},toCamera:{value:new C(0,1,0)},bandAcross:{value:new C},bandEdges:{value:new O},bandSecond:{value:0},bandPeriod:{value:0}},vertexShader:`varying vec3 vWorld;
      varying vec3 vN;
      void main() {
        vec4 wp = vec4(position, 1.0);
        vec3 n = normal;
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
          n = mat3(instanceMatrix) * n;
        #endif
        wp = modelMatrix * wp;
        vWorld = wp.xyz;
        vN = mat3(modelMatrix) * n;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`uniform sampler2D tShadow;
      uniform mat4 lightMatrix;
      uniform float shadowSize;
      uniform vec2 shadowRadius;
      uniform float depthPerUnit;
      uniform float shadowBias;
      uniform float shadowSlope;
      uniform vec3 toLight;
      uniform vec3 toCamera;
      uniform vec3 bandAcross;
      uniform vec4 bandEdges;
      uniform float bandSecond;
      uniform float bandPeriod;
      varying vec3 vWorld;
      varying vec3 vN;
      const vec2 TAPS[8] = vec2[8](${e});

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

      void main() {
        vec3 n = normalize(vN) * (gl_FrontFacing ? 1.0 : -1.0);
        float ndl = dot(n, toLight);
        float lit = smoothstep(${p[0].toFixed(3)}, ${p[1].toFixed(3)}, ndl);

        vec4 lp = lightMatrix * vec4(vWorld, 1.0);
        vec3 sc = lp.xyz / lp.w * 0.5 + 0.5;
        float slope = sqrt(max(0.0, 1.0 - ndl * ndl)) / max(ndl, 0.1);
        float ref = sc.z - (shadowBias + shadowSlope * min(slope, 4.0)) * depthPerUnit;
        // How this surface's light depth changes across the map, so each tap compares against the
        // surface's own depth there and a wide penumbra raises no acne on a tilted wall.
        vec3 sx = dFdx(sc);
        vec3 sy = dFdy(sc);
        float det = sx.x * sy.y - sx.y * sy.x;
        vec2 slopeUv = abs(det) > 1e-14 ? vec2(sx.z * sy.y - sy.z * sx.y, sy.z * sx.x - sx.z * sy.x) / det : vec2(0.0);
        vec2 texel = floor(sc.xy * shadowSize);
        float a = hash(texel) * 6.2832;
        mat2 turn = mat2(cos(a), sin(a), -sin(a), cos(a));
        float occ = 0.0;
        for (int i = 0; i < 8; i++) {
          vec2 o = turn * TAPS[i] * shadowRadius;
          occ += step(texture2D(tShadow, sc.xy + o).r, ref + dot(slopeUv, o));
        }
        occ /= 8.0;
        // A dot wherever the covered share beats the texel's own threshold: a stippled penumbra.
        float sh = float(occ > hash(texel + 19.7)) * lit;
        sh *= step(0.0, sc.x) * step(sc.x, 1.0) * step(0.0, sc.y) * step(sc.y, 1.0);

        float s = dot(vWorld, bandAcross);
        float aa = fwidth(s) * 1.5;
        // The seam falls half a period from the pair's middle, as far from any band edge as it can be.
        float seam = (bandEdges.x + bandEdges.w - bandPeriod) * 0.5;
        if (bandPeriod > 0.0) s = seam + mod(s - seam, bandPeriod);
        float band = smoothstep(bandEdges.x, bandEdges.x + aa, s) * (1.0 - smoothstep(bandEdges.y, bandEdges.y + aa, s))
                   + smoothstep(bandEdges.z, bandEdges.z + aa, s) * (1.0 - smoothstep(bandEdges.w, bandEdges.w + aa, s)) * bandSecond;

        gl_FragColor = vec4(dot(vWorld, toCamera), sh, band, 1.0);
      }`})}function W(e){return e.traverse(e=>{let t=e;if(!t.isMesh)return;let n=e=>{let t=e,n=z({color:t.color??0xffffff,map:t.map??null,transparent:e.transparent,opacity:e.opacity,side:e.side,vertexColors:e.vertexColors});return e.dispose(),n};t.material=Array.isArray(t.material)?t.material.map(n):n(t.material)}),e}function G(e){e.updateMatrixWorld(!0);let t=e.matrixWorld.clone().invert(),n=[],r=!1;e.traverse(e=>{let i=e;if(!i.isMesh)return;let a=Array.isArray(i.material)?i.material[0]:i.material;a.side===2&&(r=!0);let o=i.geometry.clone().applyMatrix4(new A().multiplyMatrices(t,i.matrixWorld));o.index&&(o=o.toNonIndexed()),o.attributes.normal||o.computeVertexNormals();let s=o.attributes.position.count,c=o.attributes.color,l=a.color??new k(1,1,1),u=new Float32Array(s*3);for(let e=0;e<s;e++)u[e*3]=l.r*(c?c.getX(e):1),u[e*3+1]=l.g*(c?c.getY(e):1),u[e*3+2]=l.b*(c?c.getZ(e):1);for(let e of Object.keys(o.attributes))e!==`position`&&e!==`normal`&&o.deleteAttribute(e);o.setAttribute(`color`,new j(u,3)),n.push(o)}),e.traverse(e=>{let t=e;if(t.isMesh){t.geometry.dispose();for(let e of Array.isArray(t.material)?t.material:[t.material])e.dispose()}});let i=n.length?F(n):null;for(let e of n)e.dispose();return{geometry:i,doubleSided:r}}function K(e){let t=0,n=!0;if(e.traverse(e=>{let r=e;if(!r.isMesh)return;t++;let i=r.material;(Array.isArray(r.material)||!L.has(i)||i.map||i.vertexColors||i.transparent)&&(n=!1)}),!n||t<2)return e;let{geometry:r,doubleSided:i}=G(e);if(!r)return e;let a=new E(r,z({vertexColors:!0,side:i?2:0}));return a.userData={...e.userData},a}function q(e){if(!e.children.some(e=>e.name))return K(e);let t=new P;t.userData={...e.userData};let n=e.children.filter(e=>e.name),r=e.children.filter(e=>!e.name);r.length&&t.add(K(new P().add(...r)));for(let e of n){let n=q(e);n!==e&&(n.name=e.name,n.position.copy(e.position),n.quaternion.copy(e.quaternion),n.scale.copy(e.scale)),t.add(n)}return t}var J=256,Y=[0,1,0],X=new k(1,.97,.93),Z=class{points;puffs=[];material;geometry=new S;steamDue=new Map;random=e(1);toWindow;across;drift;constructor(e=c,t=Y){let n=new C(...t);this.toWindow=new C(...e).addScaledVector(n,-n.dot(new C(...e))).normalize(),this.across=this.toWindow.clone().cross(n),this.drift=this.toWindow.clone().multiplyScalar(.52);let r=this.geometry;r.setAttribute(`position`,new j(new Float32Array(J*3),3).setUsage(D)),r.setAttribute(`color`,new j(new Float32Array(J*3),3).setUsage(D)),r.setAttribute(`size`,new j(new Float32Array(J),1).setUsage(D)),r.setAttribute(`alpha`,new j(new Float32Array(J),1).setUsage(D)),r.setDrawRange(0,0);let a=i.map(e=>e.toFixed(3)).join(`, `);this.material=new y({transparent:!0,depthWrite:!1,vertexColors:!0,uniforms:{pxPerUnit:{value:100}},vertexShader:`uniform float pxPerUnit;
        attribute float size;
        attribute float alpha;
        varying vec3 vC;
        varying float vA;
        void main() {
          vC = color;
          vA = alpha;
          gl_PointSize = size * pxPerUnit * 1.2;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`varying vec3 vC;
        varying float vA;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          if (d > 0.5) discard;
          vec3 col = mix(vC, vec3(${a}), 0.4);
          gl_FragColor = vec4(col, vA * 0.7 * (1.0 - smoothstep(0.22, 0.5, d)));
        }`}),this.points=new b(r,this.material),this.points.frustumCulled=!1,this.points.layers.set(1)}setScale(e){this.material.uniforms.pxPerUnit.value=e}steam(e,t,n,r,i){let a=(this.steamDue.get(e)??0)+n*r;for(;a>=1;a--)this.rise(t,i);this.steamDue.set(e,a)}rise(e,{colour:t=X,rise:n=1,size:r=1,life:i=1,opacity:a=1}={}){let o=()=>this.random()-.5,s=e.clone().add(new C(o()*.2,0,o()*.2)),c=this.toWindow.clone().multiplyScalar(.3+this.random()*.25).add(this.across.clone().multiplyScalar(o()*.4));c.y=.4*n,this.add({pos:s,vel:c,life:(2.4+this.random()*.8)*i,size:(.16+this.random()*.08)*r,colour:new k(t),steam:!0,opacity:a})}get count(){return this.puffs.length}dust(e,t,n,{spread:r=1,rise:i=1,size:a=1}={}){for(let o=0;o<n;o++){let n=this.random()*Math.PI*2,o=(.4+this.random()*.6)*r,s=new C(Math.cos(n)*o,(.4+this.random()*.4)*i,Math.sin(n)*o);this.add({pos:e.clone(),vel:s,life:.6+this.random()*.5,size:(.05+this.random()*.05)*a,colour:t,steam:!1,opacity:1})}}update(e){let t=this.puffs;for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.life-=e,r.life<=0){t.splice(n,1);continue}r.vel.addScaledVector(this.drift,e),r.vel.y+=(r.steam?.1:-.4)*e;let i=Math.exp(-(r.steam?.6:3)*e);r.vel.x*=i,r.vel.z*=i,r.pos.addScaledVector(r.vel,e)}this.write()}dispose(){this.geometry.dispose(),this.material.dispose()}add(e){this.puffs.length>=J&&this.puffs.shift(),this.puffs.push({...e,max:e.life,colour:e.colour.clone()})}write(){let e=this.geometry,t=e.getAttribute(`position`),n=e.getAttribute(`color`),r=e.getAttribute(`size`),i=e.getAttribute(`alpha`);this.puffs.forEach((e,a)=>{let o=e.life/e.max;t.setXYZ(a,e.pos.x,e.pos.y,e.pos.z),n.setXYZ(a,e.colour.r,e.colour.g,e.colour.b),r.setX(a,e.size*(e.steam?1+(1-o)*2.5:3.2-o*2.2)),i.setX(a,(e.steam?Math.sin(Math.PI*o)*.5:Math.min(1,o*1.6)*.9)*e.opacity)});for(let e of[t,n,r,i])e.needsUpdate=!0;e.setDrawRange(0,this.puffs.length)}},Q=2048,$=4096,ee=(e,t)=>e<=t?e:Q,te=class{size;camera=new _;matrix=new A;target;depthOnly=new T({colorWrite:!1,side:2});span=1;depthSpan=1;constructor(e=Q){this.size=e,this.target=new w(e,e,{format:N,depthTexture:new g(e,e)})}fit(e,t){let{min:n,max:r}=t,i=s(e,[n.x,n.y,n.z],[r.x,r.y,r.z]),a=this.camera;Object.assign(a,{left:i.left,right:i.right,top:i.top,bottom:i.bottom,near:i.near,far:i.far}),a.position.set(...i.eye),a.up.set(...i.up),a.lookAt(...i.target),a.updateProjectionMatrix(),a.updateMatrixWorld(),this.matrix.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this.span=Math.max(i.right-i.left,i.top-i.bottom),this.depthSpan=i.far-i.near}render(e,t){t.overrideMaterial=this.depthOnly,e.setRenderTarget(this.target),e.render(t,this.camera),t.overrideMaterial=null}bind(e,t){e.tShadow.value=this.target.depthTexture,e.lightMatrix.value.copy(this.matrix),e.shadowSize.value=this.size;let n=t/this.span;e.shadowRadius.value.set(n,n),e.depthPerUnit.value=1/this.depthSpan}dispose(){this.target.depthTexture?.dispose(),this.target.dispose(),this.depthOnly.dispose()}},ne=new Map([[f,d],[m,a],[l,u]]),re=class{angle;scene=new v;camera=new _(-1,1,1,-1,.1,100);puffs;look;tableFrame=null;ray=new h;shearMatrix;bounds=null;castersMoved=!0;bufferPxPerUnit=0;cameraOn=null;constructor(e=f){this.angle=e;let t=ne.get(e);if(!t)throw Error(`Stage: unknown angle ${e.name}`);this.look=t,this.puffs=e===f?new Z:new Z(t.shadowLight,e.toCamera),this.camera.position.set(...e.fromPlane(0,0,50)),this.camera.up.set(...e.up),this.camera.lookAt(0,0,0),this.camera.layers.enable(1),this.camera.layers.enable(2),this.scene.add(this.puffs.points),this.shearMatrix=e.lift===0?null:new A().fromArray(n(e))}get table(){return this.tableFrame}frame(e,t){let n=new o(e,t,this.angle.lift),r=n.camera();return Object.assign(this.camera,r),this.camera.updateProjectionMatrix(),this.shearMatrix&&(this.camera.projectionMatrix.multiply(this.shearMatrix),this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert()),this.camera.updateMatrixWorld(),this.tableFrame=n,n}update(e,t){let n=Math.min(.1,Math.max(0,t/1e3));this.draw(e,n),this.puffs.update(n)}pick(e,t){let n=this.tableFrame;if(!n)return null;let r=n.toNdc(e,t),i=new C(r.x,r.y,-1).unproject(this.camera),a=new C(r.x,r.y,1).unproject(this.camera);this.ray.set(i,a.sub(i).normalize()),this.ray.camera=this.camera,this.ray.layers.set(0);for(let e of this.ray.intersectObjects(this.scene.children,!0))for(let t=e.object;t;t=t.parent)if(typeof t.userData.key==`string`)return t.userData.key;return null}setBufferScale(e){this.tableFrame&&(this.bufferPxPerUnit=this.tableFrame.focus.pxPerUnit*e,this.puffs.setScale(this.bufferPxPerUnit))}get cameraAt(){return this.cameraOn}shadowSize=Q;shadowBounds(){if(!this.bounds){this.scene.updateMatrixWorld(),this.bounds=new x;for(let e of this.scene.children)e.layers.isEnabled(0)&&this.bounds.expandByObject(e)}return this.bounds}takeCastersMoved(){let e=this.castersMoved;return this.castersMoved=!1,e}dispose(){I(this.scene),this.puffs.dispose()}moveCamera(e,n){let r=this.bufferPxPerUnit,i={x:t(e,r),y:t(n,r)};this.cameraOn=i,this.camera.position.set(...this.angle.fromPlane(i.x,i.y,50)),this.camera.updateMatrixWorld()}moveCasters(){this.castersMoved=!0}};export{G as a,U as c,B as d,W as f,ee as i,K as l,$ as n,z as o,te as r,V as s,re as t,q as u};