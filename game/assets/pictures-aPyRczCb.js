import{a as e,b as t,i as n,r,s as i,u as a,x as o,y as s}from"./palette-C3xdxmew.js";import{A as c,B as l,Dn as u,K as d,Ln as f,Mt as p,Pn as m,Pt as h,T as g,_t as _,at as ee,c as te,cr as ne,gt as v,ht as re,lr as y,m as b,qn as ie,s as x,u as ae,xn as oe}from"./three.core-D_oulq9x.js";import{t as se}from"./painted-sOJYCj3z.js";var S=M([-.55,1,-.45]),ce=[.68,.55,.78],le=[.08,.16],ue={castShadow:[.68,.45,.66],halftone:[.6,.48,.68],contour:[.5,.3,.46],outsideBand:[.9,.78,.86],vignette:[.86,.68,.8]},de=[1,.93,.84];function fe(e){let t=e/720;return{u:t,shadowStep:3.8*t,contourReach:1.2*t,rimReach:3*t,halftoneCell:5*t}}var pe=M([-.55,.45]),me={low:[.84,.85,.91],high:[.73,.78,.88]},he=.6,C={low:[.24,.3,.42],high:[.215,.165,.28],keep:.7,lamplight:[1,.74,.46]},w={low:[.56,.55,.66],high:[.5,.45,.55],keep:.9,lamplight:[.86,.81,.72]},T=[1,1,1];function ge(e,n,r=null){let i=i=>{let a=t(T,me[i],e);return t(a,r?r[i]:T,n)};return{low:i(`low`),high:i(`high`),keep:s(1,r?.keep??1,n),lamplight:r?.lamplight??T,shadeLeft:(1-.5*e)*(1-.6*n)}}var E={top:0,cutaway:.5,threeQuarter:.75},D=M([-.55,.8,.6]),_e=M([-.442,.821,-.362]),ve=M([-.75,.5,.45]);function ye(e,t){return M(N(e,t))}var O={faceLight:S,shadowLight:S,lift:E.top,bands:`screen`,cookie:null,contour:.03,rim:[.0015,.012]},be={...O,painted:!0,night:w},k={faceLight:D,shadowLight:D,lift:E.cutaway,bands:`world`,cookie:{across:ye(D,[1,0,1]),edges:[-1.6,.4,1.5,2.3],second:.8,period:13.2},contour:.03,rim:[.004,.03]},A={...k,bands:`none`,cookie:null,painted:!0,night:C},xe={...A,night:{...w,lamplight:C.lamplight}},Se={...A,night:void 0},j={faceLight:ve,shadowLight:_e,lift:E.threeQuarter,bands:`none`,cookie:null,contour:.03,rim:[.004,.03],groundGrain:!0},Ce={...j,painted:!0,night:C};function M(e){let t=Math.hypot(...e);return e.map(e=>e/t)}function we(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function N(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}var P=256,Te=[0,1,0],F={sway:.13,core:.05,edge:.04,bend:7.5,sways:4},I=1.2,L={puff:0,piece:1,strand:2},Ee=new y(0,0,-1),R={pull:9,lies:.15,apart:.07},De=new b(1,.97,.93),Oe=class{points;puffs=[];material;geometry=new te;steamDue=new Map;random;toWindow;across;drift;constructor(e=S,t=Te,n=1,i=!1){this.random=o(n);let a=new y(...t);this.toWindow=new y(...e).addScaledVector(a,-a.dot(new y(...e))).normalize(),this.across=this.toWindow.clone().cross(a),this.drift=this.toWindow.clone().multiplyScalar(.52);let s=this.geometry;s.setAttribute(`position`,new x(new Float32Array(P*3),3).setUsage(c)),s.setAttribute(`color`,new x(new Float32Array(P*3),3).setUsage(c)),s.setAttribute(`size`,new x(new Float32Array(P),1).setUsage(c)),s.setAttribute(`alpha`,new x(new Float32Array(P),1).setUsage(c)),s.setAttribute(`solid`,new x(new Float32Array(P),1).setUsage(c)),s.setAttribute(`shape`,new x(new Float32Array(P),1).setUsage(c)),s.setDrawRange(0,0);let l=de.map(e=>e.toFixed(3)).join(`, `);this.material=new f({transparent:!0,depthWrite:!1,vertexColors:!0,defines:i?{HAZE:``}:{},uniforms:{pxPerUnit:{value:100},edge:{value:new b(r.soil)}},vertexShader:`uniform float pxPerUnit;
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
          gl_PointSize = size * pxPerUnit * ${I.toFixed(1)};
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
            float turn = at.y * ${F.bend.toFixed(2)} + vShape;
            float slope = ${(F.sway*F.bend).toFixed(4)} * cos(turn);
            float off = abs(at.x - ${F.sway.toFixed(3)} * sin(turn)) / sqrt(1.0 + slope * slope);
            // Thinner to nothing at both ends, its rims softened over a pixel.
            float thin = sqrt(max(0.0, 1.0 - 4.0 * at.y * at.y));
            float soft = 0.5 / vPx;
            float core = 1.0 - smoothstep(-soft, soft, off - ${F.core.toFixed(3)} * thin);
            float whole = 1.0 - smoothstep(-soft, soft, off - ${(F.core+F.edge).toFixed(3)} * thin);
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
          vec3 col = mix(vC, vec3(${l}), 0.4);
          #ifdef HAZE
            float body = pow(1.0 - 2.0 * d, 1.4);
          #else
            float body = 1.0 - smoothstep(0.22, 0.5, d);
          #endif
          gl_FragColor = vec4(col, vA * 0.7 * body);
        }`}),this.points=new h(s,this.material),this.points.frustumCulled=!1,this.points.layers.set(1)}setScale(e){this.material.uniforms.pxPerUnit.value=e}steam(e,t,n,r,i){let a=(this.steamDue.get(e)??0)+n*r;for(;a>=1;a--)this.rise(t,i);this.steamDue.set(e,a)}rise(e,{colour:t=De,rise:n=1,size:r=1,life:i=1,opacity:a=1,wander:o=1}={}){let s=()=>this.random()-.5,c=e.clone().add(new y(s()*.2,0,s()*.2)),l=this.toWindow.clone().multiplyScalar(.3+this.random()*.25).add(this.across.clone().multiplyScalar(s()*.4*o));l.y=.4*n,this.add({pos:c,vel:l,life:(2.4+this.random()*.8)*i,size:(.16+this.random()*.08)*r,colour:new b(t),steam:!0,opacity:a})}strand(e,{colour:t,length:n,climb:r,life:a}){let o=this.random()*i;this.add({pos:e.clone(),vel:Ee.clone().multiplyScalar(r),life:a,size:n/I,colour:t,steam:!1,opacity:1,wave:o})}get count(){return this.puffs.length}dust(e,t,n,{spread:r=1,rise:i=1,size:a=1,opacity:o=1}={}){for(let s=0;s<n;s++){let n=this.random()*Math.PI*2,s=(.4+this.random()*.6)*r,c=new y(Math.cos(n)*s,(.4+this.random()*.4)*i,Math.sin(n)*s);this.add({pos:e.clone(),vel:c,life:.6+this.random()*.5,size:(.05+this.random()*.05)*a,colour:t,steam:!1,opacity:o})}}pieces(e,t,n,{spread:r,rise:i,size:a}){for(let o=0;o<n;o++){let s=(o+this.random())/n*Math.PI*2,c=(.3+this.random()*.7)*r,l=(.55+this.random()*.45)*i,u=new y(Math.cos(s)*c,l,Math.sin(s)*c),d=e.clone().add(new y(u.x,0,u.z).multiplyScalar(R.apart));this.add({pos:d,vel:u,life:2*l/R.pull+R.lies,size:(.35+this.random()*.65)*a,colour:t[o%t.length],steam:!1,opacity:1,ground:e.y})}}update(e){let t=this.puffs;if(t.length!==0||this.geometry.drawRange.count!==0){for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.life-=e,r.life<=0){t.splice(n,1);continue}if(r.wave!==void 0){r.pos.addScaledVector(r.vel,e);continue}if(r.ground!==void 0){r.vel.y-=R.pull*e,r.pos.addScaledVector(r.vel,e),r.pos.y<=r.ground&&r.vel.y<0&&(r.pos.y=r.ground,r.vel.set(0,0,0));continue}r.vel.addScaledVector(this.drift,e),r.vel.y+=(r.steam?.1:-.4)*e;let i=Math.exp(-(r.steam?.6:3)*e);r.vel.x*=i,r.vel.z*=i,r.pos.addScaledVector(r.vel,e)}this.write()}}dispose(){this.geometry.dispose(),this.material.dispose()}add(e){this.puffs.length>=P&&this.puffs.shift(),this.puffs.push({...e,max:e.life,colour:e.colour.clone(),shape:this.puffs.length?(this.puffs[this.puffs.length-1].shape+.382)%1:0})}write(){let e=this.geometry,t=e.getAttribute(`position`),n=e.getAttribute(`color`),r=e.getAttribute(`size`),i=e.getAttribute(`alpha`),a=e.getAttribute(`shape`),o=e.getAttribute(`solid`);this.puffs.forEach((e,s)=>{let c=e.life/e.max;t.setXYZ(s,e.pos.x,e.pos.y,e.pos.z),n.setXYZ(s,e.colour.r,e.colour.g,e.colour.b),a.setX(s,e.shape),e.wave===void 0?(o.setX(s,e.ground===void 0?L.puff:L.piece),e.ground===void 0?(r.setX(s,e.size*(e.steam?1+(1-c)*2.5:3.2-c*2.2)),i.setX(s,(e.steam?Math.sin(Math.PI*c)*.5:Math.min(1,c*1.6)*.9)*e.opacity)):(r.setX(s,e.size),i.setX(s,Math.min(1,e.life/R.lies)))):(o.setX(s,L.strand),a.setX(s,e.wave+(e.max-e.life)*F.sways),r.setX(s,e.size),i.setX(s,Math.min(1,2*Math.sin(Math.PI*c))*e.opacity))});for(let e of[t,n,r,i,a,o])e.needsUpdate=!0;e.setDrawRange(0,this.puffs.length)}},z=.35,ke={mat:-20,tray:-19,prop:-18,stove:-18,fire:-17.5,bowl:-17,lip:-16.8,rimGlow:-16.5,cup:-16,floor:-15,powder:-14,piece:-10,cue:0,pestle:5,carried:6};function Ae(e,t={}){let n=new f({defines:t,side:2,uniforms:{map:{value:e}},vertexShader:`varying float vH;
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
      }`});return n.allowOverride=!1,n}var je=e=>new _({map:e,transparent:!0,alphaTest:z,side:2});function Me(e,t){e.opacity=t,e.alphaTest>0&&(e.alphaTest=Math.max(.001,z*t))}function B(e){let{width:t,height:n}=e.image;return n/t}function Ne(e,{width:t,at:n=[.5,.5],y:r=0,stands:i=0,order:a,band:o=[0,1]}){let s=t*B(e),[c,u]=o,d=()=>{let e=new p(t*(u-c),s).rotateX(-Math.PI/2).translate(((c+u)/2-n[0])*t,r,(.5-n[1])*s),i=e.getAttribute(`uv`);for(let e=0;e<i.count;e++)i.setX(e,c+i.getX(e)*(u-c));return e},f=new v(d(),je(e));f.layers.set(1),f.renderOrder=a;let m=new l().add(f);if(i>0){let t=new v(d().translate(0,i,0),Ae(e));t.layers.set(3),m.add(t)}return m}function Pe(e,t){e.renderOrder=t;let n=e.material;n.transparent=!0,n.depthTest=n.depthWrite=!1}function V(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);if(!i)throw Error(`No 2D canvas context`);n(i,e,t);let a=new ae(r);return a.colorSpace=m,a.anisotropy=4,a}var Fe={base:r.coral,grainDark:n(r.brickRed),grainLight:n(r.peach),seam:e(r.brickRed,.55),angle:-.3};function Ie(e,t,n){let r=o(47),i=Fe;e.fillStyle=i.base,e.fillRect(0,0,t,n),e.save(),e.translate(t/2,n/2),e.rotate(i.angle);let a=n/4.5,s=t*1.3;e.lineCap=`round`;for(let n=-s/2;n<s/2;n+=a){e.fillStyle=r()<.5?`rgba(${i.grainLight},${.1+r()*.12})`:`rgba(${i.grainDark},${.05+r()*.07})`,e.fillRect(-s,n,s*2,a);for(let t=0;t<14;t++){let t=n+12+r()*(a-24),o=-s+r()*s*2,c=300+r()*1e3,l=2+r()*6,u=90+r()*180,d=r()*6;e.strokeStyle=`rgba(${r()<.75?i.grainDark:i.grainLight},${.3+r()*.4})`,e.lineWidth=2+r()*3,e.beginPath(),e.moveTo(o,t+Math.sin(d)*l);for(let n=30;n<=c;n+=30)e.lineTo(o+n,t+Math.sin(d+n/u)*l*Math.min(1,n/200));e.stroke()}if(r()<.5){let o=-t/2+r()*t,s=n+a*(.3+r()*.4);for(let t=1;t<=3;t++)e.strokeStyle=`rgba(${i.grainDark},${.55-t*.12})`,e.lineWidth=2.5,e.beginPath(),e.ellipse(o,s,18*t+6,6*t+3,0,0,Math.PI*2),e.stroke()}e.strokeStyle=i.seam,e.lineWidth=5,e.beginPath(),e.moveTo(-s,n),e.lineTo(s,n),e.stroke()}e.restore()}var H=12,U=1,Le=2,Re=.7,W=.6,ze=255,G=e=>Math.round(a(e,0,1)*ze);function Be(e,t){let n=(t.cols+2)*H,r=(t.rows+2)*H,i=new Float32Array(n*r),a=new Float32Array(n*r);e.forEach(({soil:e},r)=>{if(e===`grass`)return;let o=(r%t.cols+U)*H,s=(Math.floor(r/t.cols)+U)*H;for(let t=s;t<s+H;t++)i.fill(1,t*n+o,t*n+o+H),e===`wet`&&a.fill(1,t*n+o,t*n+o+H)});let o=K(i,n,r),s=K(a,n,r),c=new Uint8Array(n*r*2);return o.forEach((e,t)=>{c[t*2]=G(e),c[t*2+1]=G(e>0?s[t]/e:0)}),{area:{x:t.x-U,z:t.z-U,w:t.cols+2,h:t.rows+2},width:n,height:r,data:c}}function K(e,t,n){let r=(e,t,n,r)=>{let i=new Float32Array(e.length);for(let a=0;a<e.length;a++){let o=r(a),s=0;for(let r=-2;r<=Le;r++)o+r>=0&&o+r<n&&(s+=e[a+r*t]);i[a]=s/5}return i};return r(r(e,1,t,e=>e%t),t,n,e=>Math.floor(e/t))}function Ve(e,t){let n=Math.round(t.w*H),r=Math.round(t.h*H),i=new Uint8Array(n*r*2),a=e.flatMap(e=>e.slice(1).map((t,n)=>[e[n],t]));for(let e=0;e<n*r;e++){let r=t.x+(e%n+.5)/H,o=t.z+(Math.floor(e/n)+.5)/H,s=a.reduce((e,[t,n])=>He(e,q(r,o,t,n)),1/0);i[e*2]=G(.5-s/Re)}return{area:t,width:n,height:r,data:i}}function q(e,t,n,r){let i=r.x-n.x,o=r.z-n.z,s=a(((e-n.x)*i+(t-n.z)*o)/(i*i+o*o),0,1);return Math.hypot(e-n.x-i*s,t-n.z-o*s)-(n.r+(r.r-n.r)*s)}function He(e,t){if(e===1/0)return t;let n=Math.max(0,W-Math.abs(e-t))/W;return Math.min(e,t)-n*n*W/4}var Ue=.3;function We(e){let t=e.flat(),[n,r]=[t.map(([e])=>e),t.map(([,e])=>e)],i={x:Math.min(...n)-U,z:Math.min(...r)-U,w:Math.max(...n)-Math.min(...n)+2,h:Math.max(...r)-Math.min(...r)+2},a=Math.round(i.w*H),o=Math.round(i.h*H),s=new Uint8Array(a*o*2),c=e.map(e=>e.map(([t,n],r)=>[{x:t,z:n,r:0},{x:e[(r+1)%e.length][0],z:e[(r+1)%e.length][1],r:0}]));for(let e=0;e<a*o;e++){let t=i.x+(e%a+.5)*i.w/a,n=i.z+(Math.floor(e/a)+.5)*i.h/o,r=Math.min(...c.map(e=>Ge(t,n,e)));s.fill(G(.5-r/Ue),e*2,e*2+2)}return{area:i,width:a,height:o,data:s}}function Ge(e,t,n){let r=Math.min(...n.map(([n,r])=>q(e,t,n,r)));return n.filter(([n,r])=>n.z>t!=r.z>t&&e<n.x+(t-n.z)*(r.x-n.x)/(r.z-n.z)).length%2?-r:r}var Ke=.5,qe=.26;function J({data:e,width:t,height:n}){let r=new g(e,t,n,oe);return r.minFilter=r.magFilter=ee,r.unpackAlignment=1,r.needsUpdate=!0,r}function Je(e,t,{covers:n,rim:i,furrows:a=!1},o){let{x:s,z:c,w:l,h:d}=t.area;e.wrapS=e.wrapT=u,e.repeat.set(l/n[0],d/n[1]);let f=J(t),m={value:0},h=new _({map:e,transparent:!0,depthWrite:!1});h.onBeforeCompile=e=>{Object.assign(e.uniforms,{shape:{value:f},tiles:{value:new ne(l,d)},plum:{value:new b(r.plum)},rim:{value:i},furrow:{value:a?qe:0},soaked:m}),e.vertexShader=e.vertexShader.replace(`void main() {`,`varying vec2 vGround;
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
        dark = 1.0 - (1.0 - dark) * (1.0 - max(soaked, ${Ke.toFixed(2)} * smoothstep(0.4, 0.6, worn.g)));
        diffuseColor.rgb = mix(diffuseColor.rgb, plum, dark);`)};let g=new v(new p(l,d).rotateX(-Math.PI/2),h);return g.position.set(s+l/2,.005,c+d/2),g.renderOrder=o,g.layers.set(1),h.addEventListener(`dispose`,()=>f.dispose()),{mesh:g,redraw:({data:e})=>{f.image.data=e,f.needsUpdate=!0},soak:e=>m.value=e}}var Y=`lost`,X={columns:8,rows:14},Ye=new ie,Z=e=>Ye.loadAsync(se(e)),Q=new Map,Xe=!1;function Ze(e){if(!Xe)for(let t of e)Q.set(t,Z(t).catch(()=>null))}async function Qe(e,t=[]){Xe=!0;let n=await Promise.all(e.map(async e=>{let n=()=>Z(e),r=Q.get(e);Q.delete(e);let i=await r??await n().catch(n).catch(()=>{let n=`Painting ${e} failed to load`;if(t.includes(e))throw Error(n);return console.error(n),$e()});return i.colorSpace=m,i.anisotropy=4,[e,i]}));return new Map(n)}function $e(){let e=new g(new Uint8Array(4),1,1);return e.name=Y,e.needsUpdate=!0,e}var $=e=>new _({map:e,transparent:!0,depthWrite:!1,depthTest:!1});function et(e,t){let n=t===void 0?void 0:e?.get(t);return n&&n.name!==Y?n:null}function tt(e,t,n){return t&&(e.onBeforeCompile=e=>{Object.assign(e.uniforms,{nightMap:{value:t},nightShare:n}),e.fragmentShader=`uniform sampler2D nightMap;\nuniform float nightShare;\n${e.fragmentShader}`.replace(`#include <map_fragment>`,`#include <map_fragment>
vec3 overnight = mix(sqrt(diffuseColor.rgb), sqrt(diffuse * texture2D(nightMap, vMapUv).rgb), nightShare);
diffuseColor.rgb = overnight * overnight;`)}),e}function nt(e,t,n,r=1){let i=t/B(e),a=new p(i,t/r,X.columns,X.rows).translate(0,t/r/2,0),o=new v(a,$(e));return o.renderOrder=n,o.layers.set(1),o}function rt(e,t){e.traverse(e=>{e.isMesh&&(e.renderOrder=t)})}function it(){let t=V(128,64,(t,n,i)=>{t.clearRect(0,0,n,i),t.scale(1,i/n);let a=t.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);a.addColorStop(0,e(r.plum,.5)),a.addColorStop(.6,e(r.plum,.32)),a.addColorStop(1,e(r.plum,0)),t.fillStyle=a,t.fillRect(0,0,n,n)});return at(new _({map:t,transparent:!0,depthWrite:!1}))}function at(e){return e.userData.shade=e.opacity,e}function ot(e,t){e.traverse(e=>{let n=e.material;typeof n?.userData?.shade==`number`&&(n.opacity=n.userData.shade*t)})}function st(e,t){let n=new v(new p(e,e*.22),it());return n.renderOrder=t,n.layers.set(1),n}function ct(e,t){let n=new d(new p(1,.5).rotateX(-Math.PI/2).translate(0,.01,0),it(),e);return n.count=0,n.frustumCulled=!1,n.renderOrder=t,n.layers.set(1),n}function lt(e,t,n,r=new re){return r.makeScale(n,1,n).setPosition(e+n*.1,0,t)}function ut(e,t,n,r,i){let a=e.clone();a.wrapS=u,a.repeat.set(t*B(e)/n,1);let o=new v(new p(t,n/i).translate(0,n/i/2,0),$(a));return o.renderOrder=r,o.layers.set(1),o}var dt=.125;function ft(e,t,n,r,i,a){let o=new p(t,n).rotateX(-Math.PI/2).translate(0,r/a,-n/2),s=o.getAttribute(`uv`);for(let t=0;t<s.count;t++)s.setXY(t,s.getY(t)*n*B(e)/r,1-dt*s.getX(t));let c=e.clone();c.wrapS=u;let l=new v(o,$(c));return l.renderOrder=i,l.layers.set(1),l}function pt(e,t){let n=We(e),{x:i,z:a,w:o,h:s}=n.area,c=J(n);c.repeat.y=-1,c.offset.y=1;let l=new v(new p(o,s).rotateX(-Math.PI/2),at(new _({color:r.plum,alphaMap:c,transparent:!0,opacity:.32,depthWrite:!1})));return l.position.set(i+o/2,.01,a+s/2),l.renderOrder=t,l.layers.set(1),l}export{le as A,O as B,Ne as C,Oe as D,B as E,S as F,fe as G,Ce as H,ue as I,ge as K,be as L,A as M,Se as N,he as O,E as P,k as R,Me as S,je as T,N as U,pe as V,we as W,Be as _,pt as a,ke as b,$ as c,rt as d,ot as f,Ve as g,Je as h,ct as i,ce as j,j as k,nt as l,ft as m,st as n,Qe as o,ut as p,M as q,et as r,tt as s,Ze as t,lt as u,V as v,Pe as w,Ae as x,Ie as y,xe as z};