import{E as e,a as t,i as n,l as r,v as i,w as a}from"./painted-CkHV889c.js";import{In as o,cr as s,gt as c,ht as l,jt as u,lr as d,m as f,mt as p,s as m,sr as h,z as g}from"./three.core-DfLoDbx_.js";import{t as _}from"./BufferGeometryUtils-Z8ViFf53.js";import{_ as v}from"./pictures-C6Ygn2Vo.js";var y=new WeakMap,b=e=>`vec3(${e.map(e=>e.toFixed(4)).join(`, `)})`;function x({light:e,...i}={}){let a=new c(i),o=e??r;return y.set(a,i),a.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vFlatN;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vec3 flatN = normal;
        #ifdef USE_INSTANCING
          flatN = mat3(instanceMatrix) * flatN;
        #endif
        vFlatN = mat3(modelMatrix) * flatN;`),e.fragmentShader=`varying vec3 vFlatN;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 flatNn = normalize(vFlatN) * (gl_FrontFacing ? 1.0 : -1.0);
        float flatLit = smoothstep(${n[0].toFixed(3)}, ${n[1].toFixed(3)}, dot(flatNn, ${b(o)}));
        diffuseColor.rgb *= mix(${b(t)}, vec3(1.0), flatLit);`)},e&&(a.customProgramCacheKey=()=>`flat ${b(e)}`),a}function S(e,t){return e.traverse(e=>{let n=e;if(!n.isMesh)return;let r=e=>{let n=y.get(e);return n?(e.dispose(),x({...n,light:t})):e};n.material=Array.isArray(n.material)?n.material.map(r):r(n.material)}),e}function C(){return new o({side:2,vertexShader:`varying float vH;
      void main() {
        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        wp = modelMatrix * wp;
        vH = wp.y;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`varying float vH; void main() { gl_FragColor = vec4(vH, 0.0, 0.0, 1.0); }`})}var w=[[-.613,.617],[.17,-.04],[-.299,-.792],[.645,.493],[-.651,0],[.421,-.733],[-.06,.95],[.912,-.14]];function T(){let e=w.map(([e,t])=>`vec2(${e.toFixed(3)}, ${t.toFixed(3)})`).join(`, `);return new o({side:2,uniforms:{tShadow:{value:null},lightMatrix:{value:new p},shadowSize:{value:1},shadowRadius:{value:new h},depthPerUnit:{value:1},shadowBias:{value:.01},shadowSlope:{value:.02},toLight:{value:new s(0,1,0)},toCamera:{value:new s(0,1,0)},bandAcross:{value:new s},bandEdges:{value:new d},bandSecond:{value:0},bandPeriod:{value:0}},vertexShader:`varying vec3 vWorld;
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
        float lit = smoothstep(${n[0].toFixed(3)}, ${n[1].toFixed(3)}, ndl);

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
      }`})}function E(e){return e.traverse(e=>{let t=e;if(!t.isMesh)return;let n=e=>{let t=e,n=x({color:t.color??0xffffff,map:t.map??null,transparent:e.transparent,opacity:e.opacity,side:e.side,vertexColors:e.vertexColors});return e.dispose(),n};t.material=Array.isArray(t.material)?t.material.map(n):n(t.material)}),e}function D(e){e.updateMatrixWorld(!0);let t=e.matrixWorld.clone().invert(),n=[],r=!1;e.traverse(e=>{let i=e;if(!i.isMesh)return;let a=Array.isArray(i.material)?i.material[0]:i.material;a.side===2&&(r=!0);let o=i.geometry.clone().applyMatrix4(new p().multiplyMatrices(t,i.matrixWorld));o.index&&(o=o.toNonIndexed()),o.attributes.normal||o.computeVertexNormals();let s=o.attributes.position.count,c=o.attributes.color,l=a.color??new f(1,1,1),u=new Float32Array(s*3);for(let e=0;e<s;e++)u[e*3]=l.r*(c?c.getX(e):1),u[e*3+1]=l.g*(c?c.getY(e):1),u[e*3+2]=l.b*(c?c.getZ(e):1);for(let e of Object.keys(o.attributes))e!==`position`&&e!==`normal`&&o.deleteAttribute(e);o.setAttribute(`color`,new m(u,3)),n.push(o)}),e.traverse(e=>{let t=e;if(t.isMesh){t.geometry.dispose();for(let e of Array.isArray(t.material)?t.material:[t.material])e.dispose()}});let i=n.length?_(n):null;for(let e of n)e.dispose();return{geometry:i,doubleSided:r}}function O(e){let t=0,n=!0;if(e.traverse(e=>{let r=e;if(!r.isMesh)return;t++;let i=r.material;(Array.isArray(r.material)||!y.has(i)||i.map||i.vertexColors||i.transparent)&&(n=!1)}),!n||t<2)return e;let{geometry:r,doubleSided:i}=D(e);if(!r)return e;let a=new l(r,x({vertexColors:!0,side:i?2:0}));return a.userData={...e.userData},a}function k(e){if(!e.children.some(e=>e.name))return O(e);let t=new g;t.userData={...e.userData};let n=e.children.filter(e=>e.name),r=e.children.filter(e=>!e.name);r.length&&t.add(O(new g().add(...r)));for(let e of n){let n=k(e);n!==e&&(n.name=e.name,n.position.copy(e.position),n.quaternion.copy(e.quaternion),n.scale.copy(e.scale)),t.add(n)}return t}function A(e){let t=new g,n=[i(e.up,e.toCamera),e.up,e.toCamera].map(e=>new s(...e));return t.setRotationFromMatrix(new p().makeBasis(n[0],n[1],n[2])),t.layers.set(1),t}function j(e){return Object.assign(e,{transparent:!0,blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:201,blendDstAlpha:201})}function M(e){return e.traverse(e=>{let t=e;if(t.isMesh)for(let e of Array.isArray(t.material)?t.material:[t.material]){if(e.transparent){j(e);continue}let t=e.onBeforeCompile,n=e.customProgramCacheKey();e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.fragmentShader=n.fragmentShader.replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
  gl_FragColor.a = 2.0;`)},e.customProgramCacheKey=()=>`lit ${n}`}}),e}function N(){return v(128,128,(t,n)=>{let r=n/2,i=t.createRadialGradient(r,r,0,r,r,r);i.addColorStop(0,e(a.limeWash,1)),i.addColorStop(.35,e(a.limeWash,.45)),i.addColorStop(1,e(a.limeWash,0)),t.fillStyle=i,t.fillRect(0,0,n,n)})}function P(e,t,n,r,i=0){let a=new c({map:e,color:r,transparent:!0,depthTest:!1,depthWrite:!1,blending:2}),o=new l(new u(t,n),a);return o.renderOrder=i,o.layers.set(1),o}var F=(e,t)=>.5+.3*Math.sin(e*6.1+t)+.2*Math.sin(e*10.7+t*2.3);export{M as a,x as c,O as d,k as f,j as i,C as l,E as m,P as n,A as o,S as p,N as r,D as s,F as t,T as u};