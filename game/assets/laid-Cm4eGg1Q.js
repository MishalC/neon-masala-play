import{In as e,gt as t,ht as n,jt as r,z as i}from"./three.core-DfLoDbx_.js";import"./puffs-CYu3vT7C.js";var a=.35,o={mat:-20,tray:-19,prop:-18,stove:-18,fire:-17.5,bowl:-17,rimGlow:-16.5,cup:-16,floor:-15,powder:-14,piece:-10,cue:0,pestle:5,carried:6};function s(t){let n=new e({side:2,uniforms:{map:{value:t}},vertexShader:`varying float vH;
      varying vec2 vUv;
      void main() {
        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        wp = modelMatrix * wp;
        vH = wp.y;
        vUv = uv;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`uniform sampler2D map;
      varying float vH;
      varying vec2 vUv;
      void main() {
        if (texture2D(map, vUv).a < 0.5) discard;
        gl_FragColor = vec4(vH, 0.0, 0.0, 1.0);
      }`});return n.allowOverride=!1,n}var c=e=>new t({map:e,transparent:!0,alphaTest:a,side:2});function l(e,t){e.opacity=t,e.alphaTest>0&&(e.alphaTest=Math.max(.001,a*t))}function u(e){let{width:t,height:n}=e.image;return n/t}function d(e,{width:t,at:a=[.5,.5],y:o=0,stands:l=0,order:d}){let f=t*u(e),p=()=>new r(t,f).rotateX(-Math.PI/2).translate((.5-a[0])*t,o,(.5-a[1])*f),m=new n(p(),c(e));m.layers.set(1),m.renderOrder=d;let h=new i().add(m);if(l>0){let t=new n(p().translate(0,l,0),s(e));t.layers.set(3),h.add(t)}return h}function f(e,t){e.renderOrder=t;let n=e.material;n.transparent=!0,n.depthTest=n.depthWrite=!1}export{f as a,d as i,s as n,c as o,l as r,u as s,o as t};