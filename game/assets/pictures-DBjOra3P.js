import{D as e,E as t,M as n,T as r,V as i,f as a,k as o,l as s,t as c}from"./painted-C6AMxyjX.js";import{A as l,B as u,Dn as d,K as f,Ln as p,Mt as m,Pn as h,Pt as g,T as _,_t as v,at as ee,c as te,cr as y,gt as b,ht as ne,lr as x,m as S,qn as C,s as w,u as re,xn as T}from"./three.core-D_oulq9x.js";var E=256,ie=[0,1,0],D={sway:.13,core:.05,edge:.04,bend:7.5,sways:4},O=1.2,k={puff:0,piece:1,strand:2},A=new x(0,0,-1),j={pull:9,lies:.15,apart:.07},ae=new S(1,.97,.93),oe=class{points;puffs=[];material;geometry=new te;steamDue=new Map;random;toWindow;across;drift;constructor(e=s,t=ie,n=1,o=!1){this.random=i(n);let c=new x(...t);this.toWindow=new x(...e).addScaledVector(c,-c.dot(new x(...e))).normalize(),this.across=this.toWindow.clone().cross(c),this.drift=this.toWindow.clone().multiplyScalar(.52);let u=this.geometry;u.setAttribute(`position`,new w(new Float32Array(E*3),3).setUsage(l)),u.setAttribute(`color`,new w(new Float32Array(E*3),3).setUsage(l)),u.setAttribute(`size`,new w(new Float32Array(E),1).setUsage(l)),u.setAttribute(`alpha`,new w(new Float32Array(E),1).setUsage(l)),u.setAttribute(`solid`,new w(new Float32Array(E),1).setUsage(l)),u.setAttribute(`shape`,new w(new Float32Array(E),1).setUsage(l)),u.setDrawRange(0,0);let d=a.map(e=>e.toFixed(3)).join(`, `);this.material=new p({transparent:!0,depthWrite:!1,vertexColors:!0,defines:o?{HAZE:``}:{},uniforms:{pxPerUnit:{value:100},edge:{value:new S(r.soil)}},vertexShader:`uniform float pxPerUnit;
        attribute float size;
        attribute float alpha;
        attribute float shape;
        attribute float solid;
        varying vec3 vC;
        varying float vA;
        varying float vShape;
        varying float vSolid;
        varying float vPx;
        void main() {
          vC = color;
          vA = alpha;
          vShape = shape;
          vSolid = solid;
          gl_PointSize = size * pxPerUnit * ${O.toFixed(1)};
          vPx = gl_PointSize;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`uniform vec3 edge;
        varying vec3 vC;
        varying float vA;
        varying float vShape;
        varying float vSolid;
        varying float vPx;
        void main() {
          vec2 at = gl_PointCoord - 0.5;
          if (vSolid > 1.5) {
            float turn = at.y * ${D.bend.toFixed(2)} + vShape;
            float slope = ${(D.sway*D.bend).toFixed(4)} * cos(turn);
            float off = abs(at.x - ${D.sway.toFixed(3)} * sin(turn)) / sqrt(1.0 + slope * slope);
            // Thinner to nothing at both ends, its rims softened over a pixel.
            float thin = sqrt(max(0.0, 1.0 - 4.0 * at.y * at.y));
            float soft = 0.5 / vPx;
            float core = 1.0 - smoothstep(-soft, soft, off - ${D.core.toFixed(3)} * thin);
            float whole = 1.0 - smoothstep(-soft, soft, off - ${(D.core+D.edge).toFixed(3)} * thin);
            gl_FragColor = vec4(mix(edge, vC, core), vA * whole);
            return;
          }
          float d = length(at);
          if (vSolid > 0.5) {
            gl_FragColor = vec4(vC, vA * (1.0 - smoothstep(0.4, 0.5, d)));
            return;
          }
          #ifdef HAZE
            float turn = atan(at.y, at.x);
            float k = vShape * 6.2832;
            d *= 1.22 + 0.2 * sin(2.0 * turn + k * 3.0) + 0.13 * sin(3.0 * turn - k * 5.0) + 0.07 * sin(7.0 * turn + k * 11.0);
          #endif
          if (d > 0.5) discard;
          vec3 col = mix(vC, vec3(${d}), 0.4);
          #ifdef HAZE
            float body = pow(1.0 - 2.0 * d, 1.4);
          #else
            float body = 1.0 - smoothstep(0.22, 0.5, d);
          #endif
          gl_FragColor = vec4(col, vA * 0.7 * body);
        }`}),this.points=new g(u,this.material),this.points.frustumCulled=!1,this.points.layers.set(1)}setScale(e){this.material.uniforms.pxPerUnit.value=e}steam(e,t,n,r,i){let a=(this.steamDue.get(e)??0)+n*r;for(;a>=1;a--)this.rise(t,i);this.steamDue.set(e,a)}rise(e,{colour:t=ae,rise:n=1,size:r=1,life:i=1,opacity:a=1,wander:o=1}={}){let s=()=>this.random()-.5,c=e.clone().add(new x(s()*.2,0,s()*.2)),l=this.toWindow.clone().multiplyScalar(.3+this.random()*.25).add(this.across.clone().multiplyScalar(s()*.4*o));l.y=.4*n,this.add({pos:c,vel:l,life:(2.4+this.random()*.8)*i,size:(.16+this.random()*.08)*r,colour:new S(t),steam:!0,opacity:a})}strand(e,{colour:t,length:n,climb:r,life:i}){let a=this.random()*o;this.add({pos:e.clone(),vel:A.clone().multiplyScalar(r),life:i,size:n/O,colour:t,steam:!1,opacity:1,wave:a})}get count(){return this.puffs.length}dust(e,t,n,{spread:r=1,rise:i=1,size:a=1,opacity:o=1}={}){for(let s=0;s<n;s++){let n=this.random()*Math.PI*2,s=(.4+this.random()*.6)*r,c=new x(Math.cos(n)*s,(.4+this.random()*.4)*i,Math.sin(n)*s);this.add({pos:e.clone(),vel:c,life:.6+this.random()*.5,size:(.05+this.random()*.05)*a,colour:t,steam:!1,opacity:o})}}pieces(e,t,n,{spread:r,rise:i,size:a}){for(let o=0;o<n;o++){let s=(o+this.random())/n*Math.PI*2,c=(.3+this.random()*.7)*r,l=(.55+this.random()*.45)*i,u=new x(Math.cos(s)*c,l,Math.sin(s)*c),d=e.clone().add(new x(u.x,0,u.z).multiplyScalar(j.apart));this.add({pos:d,vel:u,life:2*l/j.pull+j.lies,size:(.35+this.random()*.65)*a,colour:t[o%t.length],steam:!1,opacity:1,ground:e.y})}}update(e){let t=this.puffs;if(t.length!==0||this.geometry.drawRange.count!==0){for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.life-=e,r.life<=0){t.splice(n,1);continue}if(r.wave!==void 0){r.pos.addScaledVector(r.vel,e);continue}if(r.ground!==void 0){r.vel.y-=j.pull*e,r.pos.addScaledVector(r.vel,e),r.pos.y<=r.ground&&r.vel.y<0&&(r.pos.y=r.ground,r.vel.set(0,0,0));continue}r.vel.addScaledVector(this.drift,e),r.vel.y+=(r.steam?.1:-.4)*e;let i=Math.exp(-(r.steam?.6:3)*e);r.vel.x*=i,r.vel.z*=i,r.pos.addScaledVector(r.vel,e)}this.write()}}dispose(){this.geometry.dispose(),this.material.dispose()}add(e){this.puffs.length>=E&&this.puffs.shift(),this.puffs.push({...e,max:e.life,colour:e.colour.clone(),shape:this.puffs.length?(this.puffs[this.puffs.length-1].shape+.382)%1:0})}write(){let e=this.geometry,t=e.getAttribute(`position`),n=e.getAttribute(`color`),r=e.getAttribute(`size`),i=e.getAttribute(`alpha`),a=e.getAttribute(`shape`),o=e.getAttribute(`solid`);this.puffs.forEach((e,s)=>{let c=e.life/e.max;t.setXYZ(s,e.pos.x,e.pos.y,e.pos.z),n.setXYZ(s,e.colour.r,e.colour.g,e.colour.b),a.setX(s,e.shape),e.wave===void 0?(o.setX(s,e.ground===void 0?k.puff:k.piece),e.ground===void 0?(r.setX(s,e.size*(e.steam?1+(1-c)*2.5:3.2-c*2.2)),i.setX(s,(e.steam?Math.sin(Math.PI*c)*.5:Math.min(1,c*1.6)*.9)*e.opacity)):(r.setX(s,e.size),i.setX(s,Math.min(1,e.life/j.lies)))):(o.setX(s,k.strand),a.setX(s,e.wave+(e.max-e.life)*D.sways),r.setX(s,e.size),i.setX(s,Math.min(1,2*Math.sin(Math.PI*c))*e.opacity))});for(let e of[t,n,r,i,a,o])e.needsUpdate=!0;e.setDrawRange(0,this.puffs.length)}},M=.35,se={mat:-20,tray:-19,prop:-18,stove:-18,fire:-17.5,bowl:-17,rimGlow:-16.5,cup:-16,floor:-15,powder:-14,piece:-10,cue:0,pestle:5,carried:6};function N(e,t={}){let n=new p({defines:t,side:2,uniforms:{map:{value:e}},vertexShader:`varying float vH;
      varying vec2 vUv;
      #ifdef ROW_CELLS
        attribute float cell_;
      #endif
      void main() {
        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        wp = modelMatrix * wp;
        vH = wp.y;
        vUv = uv;
        #ifdef ROW_CELLS
          vUv.x = (vUv.x + cell_) / ROW_CELLS;
        #endif
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`uniform sampler2D map;
      varying float vH;
      varying vec2 vUv;
      void main() {
        if (texture2D(map, vUv).a < 0.5) discard;
        gl_FragColor = vec4(vH, 0.0, 0.0, 1.0);
      }`});return n.allowOverride=!1,n}var P=e=>new v({map:e,transparent:!0,alphaTest:M,side:2});function ce(e,t){e.opacity=t,e.alphaTest>0&&(e.alphaTest=Math.max(.001,M*t))}function F(e){let{width:t,height:n}=e.image;return n/t}function le(e,{width:t,at:n=[.5,.5],y:r=0,stands:i=0,order:a,band:o=[0,1]}){let s=t*F(e),[c,l]=o,d=()=>{let e=new m(t*(l-c),s).rotateX(-Math.PI/2).translate(((c+l)/2-n[0])*t,r,(.5-n[1])*s),i=e.getAttribute(`uv`);for(let e=0;e<i.count;e++)i.setX(e,c+i.getX(e)*(l-c));return e},f=new b(d(),P(e));f.layers.set(1),f.renderOrder=a;let p=new u().add(f);if(i>0){let t=new b(d().translate(0,i,0),N(e));t.layers.set(3),p.add(t)}return p}function ue(e,t){e.renderOrder=t;let n=e.material;n.transparent=!0,n.depthTest=n.depthWrite=!1}function I(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);if(!i)throw Error(`No 2D canvas context`);n(i,e,t);let a=new re(r);return a.colorSpace=h,a.anisotropy=4,a}var L={base:r.coral,grainDark:t(r.brickRed),grainLight:t(r.peach),seam:e(r.brickRed,.55),angle:-.3};function R(e,t,n){let r=i(47),a=L;e.fillStyle=a.base,e.fillRect(0,0,t,n),e.save(),e.translate(t/2,n/2),e.rotate(a.angle);let o=n/4.5,s=t*1.3;e.lineCap=`round`;for(let n=-s/2;n<s/2;n+=o){e.fillStyle=r()<.5?`rgba(${a.grainLight},${.1+r()*.12})`:`rgba(${a.grainDark},${.05+r()*.07})`,e.fillRect(-s,n,s*2,o);for(let t=0;t<14;t++){let t=n+12+r()*(o-24),i=-s+r()*s*2,c=300+r()*1e3,l=2+r()*6,u=90+r()*180,d=r()*6;e.strokeStyle=`rgba(${r()<.75?a.grainDark:a.grainLight},${.3+r()*.4})`,e.lineWidth=2+r()*3,e.beginPath(),e.moveTo(i,t+Math.sin(d)*l);for(let n=30;n<=c;n+=30)e.lineTo(i+n,t+Math.sin(d+n/u)*l*Math.min(1,n/200));e.stroke()}if(r()<.5){let i=-t/2+r()*t,s=n+o*(.3+r()*.4);for(let t=1;t<=3;t++)e.strokeStyle=`rgba(${a.grainDark},${.55-t*.12})`,e.lineWidth=2.5,e.beginPath(),e.ellipse(i,s,18*t+6,6*t+3,0,0,Math.PI*2),e.stroke()}e.strokeStyle=a.seam,e.lineWidth=5,e.beginPath(),e.moveTo(-s,n),e.lineTo(s,n),e.stroke()}e.restore()}var z=12,B=1,V=2,H=.7,U=.6,de=255,W=e=>Math.round(n(e,0,1)*de);function fe(e,t){let n=(t.cols+2)*z,r=(t.rows+2)*z,i=new Float32Array(n*r),a=new Float32Array(n*r);e.forEach(({soil:e},r)=>{if(e===`grass`)return;let o=(r%t.cols+B)*z,s=(Math.floor(r/t.cols)+B)*z;for(let t=s;t<s+z;t++)i.fill(1,t*n+o,t*n+o+z),e===`wet`&&a.fill(1,t*n+o,t*n+o+z)});let o=G(i,n,r),s=G(a,n,r),c=new Uint8Array(n*r*2);return o.forEach((e,t)=>{c[t*2]=W(e),c[t*2+1]=W(e>0?s[t]/e:0)}),{area:{x:t.x-B,z:t.z-B,w:t.cols+2,h:t.rows+2},width:n,height:r,data:c}}function G(e,t,n){let r=(e,t,n,r)=>{let i=new Float32Array(e.length);for(let a=0;a<e.length;a++){let o=r(a),s=0;for(let r=-2;r<=V;r++)o+r>=0&&o+r<n&&(s+=e[a+r*t]);i[a]=s/5}return i};return r(r(e,1,t,e=>e%t),t,n,e=>Math.floor(e/t))}function pe(e,t){let n=Math.round(t.w*z),r=Math.round(t.h*z),i=new Uint8Array(n*r*2),a=e.flatMap(e=>e.slice(1).map((t,n)=>[e[n],t]));for(let e=0;e<n*r;e++){let r=t.x+(e%n+.5)/z,o=t.z+(Math.floor(e/n)+.5)/z,s=a.reduce((e,[t,n])=>me(e,K(r,o,t,n)),1/0);i[e*2]=W(.5-s/H)}return{area:t,width:n,height:r,data:i}}function K(e,t,r,i){let a=i.x-r.x,o=i.z-r.z,s=n(((e-r.x)*a+(t-r.z)*o)/(a*a+o*o),0,1);return Math.hypot(e-r.x-a*s,t-r.z-o*s)-(r.r+(i.r-r.r)*s)}function me(e,t){if(e===1/0)return t;let n=Math.max(0,U-Math.abs(e-t))/U;return Math.min(e,t)-n*n*U/4}var he=.3;function ge(e){let t=e.flat(),[n,r]=[t.map(([e])=>e),t.map(([,e])=>e)],i={x:Math.min(...n)-B,z:Math.min(...r)-B,w:Math.max(...n)-Math.min(...n)+2,h:Math.max(...r)-Math.min(...r)+2},a=Math.round(i.w*z),o=Math.round(i.h*z),s=new Uint8Array(a*o*2),c=e.map(e=>e.map(([t,n],r)=>[{x:t,z:n,r:0},{x:e[(r+1)%e.length][0],z:e[(r+1)%e.length][1],r:0}]));for(let e=0;e<a*o;e++){let t=i.x+(e%a+.5)*i.w/a,n=i.z+(Math.floor(e/a)+.5)*i.h/o,r=Math.min(...c.map(e=>_e(t,n,e)));s.fill(W(.5-r/he),e*2,e*2+2)}return{area:i,width:a,height:o,data:s}}function _e(e,t,n){let r=Math.min(...n.map(([n,r])=>K(e,t,n,r)));return n.filter(([n,r])=>n.z>t!=r.z>t&&e<n.x+(t-n.z)*(r.x-n.x)/(r.z-n.z)).length%2?-r:r}var ve=.5,ye=.26;function q({data:e,width:t,height:n}){let r=new _(e,t,n,T);return r.minFilter=r.magFilter=ee,r.unpackAlignment=1,r.needsUpdate=!0,r}function be(e,t,{covers:n,rim:i,furrows:a=!1},o){let{x:s,z:c,w:l,h:u}=t.area;e.wrapS=e.wrapT=d,e.repeat.set(l/n[0],u/n[1]);let f=q(t),p={value:0},h=new v({map:e,transparent:!0,depthWrite:!1});h.onBeforeCompile=e=>{Object.assign(e.uniforms,{shape:{value:f},tiles:{value:new y(l,u)},plum:{value:new S(r.plum)},rim:{value:i},furrow:{value:a?ye:0},soaked:p}),e.vertexShader=e.vertexShader.replace(`void main() {`,`varying vec2 vGround;
void main() {
  vGround = vec2(uv.x, 1.0 - uv.y);`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform sampler2D shape;
uniform vec2 tiles;
uniform vec3 plum;
uniform float rim;
uniform float furrow;
uniform float soaked;
varying vec2 vGround;
void main() {`).replace(`#include <map_fragment>`,`#include <map_fragment>
        vec2 at = vGround * tiles;
        vec2 wobble = 0.045 * sin(at.yx * 4.3 + 1.7 * sin(at * 1.9)) + 0.02 * sin(at.yx * 11.0 + 2.0 * sin(at * 5.3));
        vec2 worn = vec2(texture2D(shape, (at + wobble) / tiles).r, texture2D(shape, (at + wobble * 2.6) / tiles).g);
        float soft = fwidth(worn.r) * 0.75 + 0.01;
        diffuseColor.a *= smoothstep(0.5 - soft, 0.5 + soft, worn.r);
        float dark = rim * (1.0 - smoothstep(0.62, 0.74, worn.r));
        float row = abs(fract(at.y + wobble.y * 1.4) - 0.5);
        dark = max(dark, furrow * smoothstep(0.415, 0.45, row));
        dark = 1.0 - (1.0 - dark) * (1.0 - max(soaked, ${ve.toFixed(2)} * smoothstep(0.4, 0.6, worn.g)));
        diffuseColor.rgb = mix(diffuseColor.rgb, plum, dark);`)};let g=new b(new m(l,u).rotateX(-Math.PI/2),h);return g.position.set(s+l/2,.005,c+u/2),g.renderOrder=o,g.layers.set(1),h.addEventListener(`dispose`,()=>f.dispose()),{mesh:g,redraw:({data:e})=>{f.image.data=e,f.needsUpdate=!0},soak:e=>p.value=e}}var J=`lost`,Y={columns:8,rows:14};async function xe(e,t=[]){let n=new C,r=await Promise.all(e.map(async e=>{let r=()=>n.loadAsync(c(e)),i=await r().catch(r).catch(()=>{let n=`Painting ${e} failed to load`;if(t.includes(e))throw Error(n);return console.error(n),Se()});return i.colorSpace=h,i.anisotropy=4,[e,i]}));return new Map(r)}function Se(){let e=new _(new Uint8Array(4),1,1);return e.name=J,e.needsUpdate=!0,e}var X=e=>new v({map:e,transparent:!0,depthWrite:!1,depthTest:!1});function Ce(e,t){let n=t===void 0?void 0:e?.get(t);return n&&n.name!==J?n:null}function we(e,t,n){return t&&(e.onBeforeCompile=e=>{Object.assign(e.uniforms,{nightMap:{value:t},nightShare:n}),e.fragmentShader=`uniform sampler2D nightMap;\nuniform float nightShare;\n${e.fragmentShader}`.replace(`#include <map_fragment>`,`#include <map_fragment>
vec3 overnight = mix(sqrt(diffuseColor.rgb), sqrt(diffuse * texture2D(nightMap, vMapUv).rgb), nightShare);
diffuseColor.rgb = overnight * overnight;`)}),e}function Te(e,t,n,r=1){let i=t/F(e),a=new m(i,t/r,Y.columns,Y.rows).translate(0,t/r/2,0),o=new b(a,X(e));return o.renderOrder=n,o.layers.set(1),o}function Ee(e,t){e.traverse(e=>{e.isMesh&&(e.renderOrder=t)})}function Z(){let t=I(128,64,(t,n,i)=>{t.clearRect(0,0,n,i),t.scale(1,i/n);let a=t.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);a.addColorStop(0,e(r.plum,.5)),a.addColorStop(.6,e(r.plum,.32)),a.addColorStop(1,e(r.plum,0)),t.fillStyle=a,t.fillRect(0,0,n,n)});return Q(new v({map:t,transparent:!0,depthWrite:!1}))}function Q(e){return e.userData.shade=e.opacity,e}function De(e,t){e.traverse(e=>{let n=e.material;typeof n?.userData?.shade==`number`&&(n.opacity=n.userData.shade*t)})}function Oe(e,t){let n=new b(new m(e,e*.22),Z());return n.renderOrder=t,n.layers.set(1),n}function ke(e,t){let n=new f(new m(1,.5).rotateX(-Math.PI/2).translate(0,.01,0),Z(),e);return n.count=0,n.frustumCulled=!1,n.renderOrder=t,n.layers.set(1),n}function Ae(e,t,n,r=new ne){return r.makeScale(n,1,n).setPosition(e+n*.1,0,t)}function je(e,t,n,r,i){let a=e.clone();a.wrapS=d,a.repeat.set(t*F(e)/n,1);let o=new b(new m(t,n/i).translate(0,n/i/2,0),X(a));return o.renderOrder=r,o.layers.set(1),o}var Me=.125;function $(e,t,n,r,i,a){let o=new m(t,n).rotateX(-Math.PI/2).translate(0,r/a,-n/2),s=o.getAttribute(`uv`);for(let t=0;t<s.count;t++)s.setXY(t,s.getY(t)*n*F(e)/r,1-Me*s.getX(t));let c=e.clone();c.wrapS=d;let l=new b(o,X(c));return l.renderOrder=i,l.layers.set(1),l}function Ne(e,t){let n=ge(e),{x:i,z:a,w:o,h:s}=n.area,c=q(n);c.repeat.y=-1,c.offset.y=1;let l=new b(new m(o,s).rotateX(-Math.PI/2),Q(new v({color:r.plum,alphaMap:c,transparent:!0,opacity:.32,depthWrite:!1})));return l.position.set(i+o/2,.01,a+s/2),l.renderOrder=t,l.layers.set(1),l}export{ue as C,oe as E,le as S,F as T,I as _,xe as a,N as b,Te as c,De as d,je as f,fe as g,pe as h,Ne as i,Ae as l,be as m,Ce as n,we as o,$ as p,ke as r,X as s,Oe as t,Ee as u,R as v,P as w,ce as x,se as y};