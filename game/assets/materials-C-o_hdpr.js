import{t as e}from"./BufferGeometryUtils-Z8ViFf53.js";import{In as t,cr as n,gt as r,ht as i,lr as a,m as o,mt as s,s as c,sr as l,z as u}from"./three.core-DfLoDbx_.js";import{n as d,o as f,r as p}from"./look-D_-hP4Q5.js";var m=new WeakMap,h=e=>`vec3(${e.map(e=>e.toFixed(4)).join(`, `)})`;function g({light:e,...t}={}){let n=new r(t),i=e??f;return m.set(n,t),n.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vFlatN;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vec3 flatN = normal;
        #ifdef USE_INSTANCING
          flatN = mat3(instanceMatrix) * flatN;
        #endif
        vFlatN = mat3(modelMatrix) * flatN;`),e.fragmentShader=`varying vec3 vFlatN;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 flatNn = normalize(vFlatN) * (gl_FrontFacing ? 1.0 : -1.0);
        float flatLit = smoothstep(${d[0].toFixed(3)}, ${d[1].toFixed(3)}, dot(flatNn, ${h(i)}));
        diffuseColor.rgb *= mix(${h(p)}, vec3(1.0), flatLit);`)},e&&(n.customProgramCacheKey=()=>`flat ${h(e)}`),n}function _(e,t){return e.traverse(e=>{let n=e;if(!n.isMesh)return;let r=e=>{let n=m.get(e);return n?(e.dispose(),g({...n,light:t})):e};n.material=Array.isArray(n.material)?n.material.map(r):r(n.material)}),e}function v(){return new t({side:2,vertexShader:`varying float vH;
      void main() {
        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        wp = modelMatrix * wp;
        vH = wp.y;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`varying float vH; void main() { gl_FragColor = vec4(vH, 0.0, 0.0, 1.0); }`})}var y=[[-.613,.617],[.17,-.04],[-.299,-.792],[.645,.493],[-.651,0],[.421,-.733],[-.06,.95],[.912,-.14]];function b(){let e=y.map(([e,t])=>`vec2(${e.toFixed(3)}, ${t.toFixed(3)})`).join(`, `);return new t({side:2,uniforms:{tShadow:{value:null},lightMatrix:{value:new s},shadowSize:{value:1},shadowRadius:{value:new l},depthPerUnit:{value:1},shadowBias:{value:.01},shadowSlope:{value:.02},toLight:{value:new n(0,1,0)},toCamera:{value:new n(0,1,0)},bandAcross:{value:new n},bandEdges:{value:new a},bandSecond:{value:0},bandPeriod:{value:0}},vertexShader:`varying vec3 vWorld;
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
        float lit = smoothstep(${d[0].toFixed(3)}, ${d[1].toFixed(3)}, ndl);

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
      }`})}function x(e){return e.traverse(e=>{let t=e;if(!t.isMesh)return;let n=e=>{let t=e,n=g({color:t.color??0xffffff,map:t.map??null,transparent:e.transparent,opacity:e.opacity,side:e.side,vertexColors:e.vertexColors});return e.dispose(),n};t.material=Array.isArray(t.material)?t.material.map(n):n(t.material)}),e}function S(t){t.updateMatrixWorld(!0);let n=t.matrixWorld.clone().invert(),r=[],i=!1;t.traverse(e=>{let t=e;if(!t.isMesh)return;let a=Array.isArray(t.material)?t.material[0]:t.material;a.side===2&&(i=!0);let l=t.geometry.clone().applyMatrix4(new s().multiplyMatrices(n,t.matrixWorld));l.index&&(l=l.toNonIndexed()),l.attributes.normal||l.computeVertexNormals();let u=l.attributes.position.count,d=l.attributes.color,f=a.color??new o(1,1,1),p=new Float32Array(u*3);for(let e=0;e<u;e++)p[e*3]=f.r*(d?d.getX(e):1),p[e*3+1]=f.g*(d?d.getY(e):1),p[e*3+2]=f.b*(d?d.getZ(e):1);for(let e of Object.keys(l.attributes))e!==`position`&&e!==`normal`&&l.deleteAttribute(e);l.setAttribute(`color`,new c(p,3)),r.push(l)}),t.traverse(e=>{let t=e;if(t.isMesh){t.geometry.dispose();for(let e of Array.isArray(t.material)?t.material:[t.material])e.dispose()}});let a=r.length?e(r):null;for(let e of r)e.dispose();return{geometry:a,doubleSided:i}}function C(e){let t=0,n=!0;if(e.traverse(e=>{let r=e;if(!r.isMesh)return;t++;let i=r.material;(Array.isArray(r.material)||!m.has(i)||i.map||i.vertexColors||i.transparent)&&(n=!1)}),!n||t<2)return e;let{geometry:r,doubleSided:a}=S(e);if(!r)return e;let o=new i(r,g({vertexColors:!0,side:a?2:0}));return o.userData={...e.userData},o}function w(e){if(!e.children.some(e=>e.name))return C(e);let t=new u;t.userData={...e.userData};let n=e.children.filter(e=>e.name),r=e.children.filter(e=>!e.name);r.length&&t.add(C(new u().add(...r)));for(let e of n){let n=w(e);n!==e&&(n.name=e.name,n.position.copy(e.position),n.quaternion.copy(e.quaternion),n.scale.copy(e.scale)),t.add(n)}return t}export{C as a,x as c,b as i,g as n,w as o,v as r,_ as s,S as t};