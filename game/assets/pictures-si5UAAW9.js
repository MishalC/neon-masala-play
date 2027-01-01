import{S as e,a as t,b as n,i as r,r as i,s as a,u as o,y as s}from"./palette-CDbniXHy.js";import{t as c}from"./painted-sOJYCj3z.js";import{A as l,B as u,Dn as d,K as f,Ln as p,Mt as m,Pn as h,Pt as g,T as _,_t as v,at as ee,c as te,cr as ne,gt as y,ht as re,lr as b,m as x,qn as ie,s as S,u as ae,xn as oe}from"./three.core-D_oulq9x.js";var C=j([-.55,1,-.45]),se=[.68,.55,.78],ce=[.08,.16],le={castShadow:[.68,.45,.66],halftone:[.6,.48,.68],contour:[.5,.3,.46],outsideBand:[.9,.78,.86],vignette:[.86,.68,.8]},ue=[1,.93,.84];function de(e){let t=e/720;return{u:t,shadowStep:3.8*t,contourReach:1.2*t,rimReach:3*t,halftoneCell:5*t}}var fe=j([-.55,.45]),w={low:[.84,.85,.91],high:[.73,.78,.88]},pe={colour:[.2,.12,.03],reach:[280,215]},me=e=>n([1,1,1],w.high,e),T={low:[.24,.3,.42],high:[.215,.165,.28],keep:.7,lamplight:[1,.74,.46]},he={low:[.56,.55,.66],high:[.5,.45,.55],keep:.9,lamplight:[.86,.81,.72]},E=[1,1,1];function ge(e,t,r=null){let i=i=>{let a=n(E,w[i],e);return n(a,r?r[i]:E,t)};return{low:i(`low`),high:i(`high`),keep:s(1,r?.keep??1,t),lamplight:r?.lamplight??E,shadeLeft:(1-.5*e)*(1-.6*t)}}var D={top:0,cutaway:.5,threeQuarter:.75},O=j([-.55,.8,.6]),_e=j([-.442,.821,-.362]),ve=j([-.75,.5,.45]);function ye(e,t){return j(M(e,t))}var be={faceLight:C,shadowLight:C,lift:D.top,bands:`screen`,cookie:null,contour:.03,rim:[.0015,.012]},xe={...be,painted:!0,night:he,warmPool:!0},Se={faceLight:O,shadowLight:O,lift:D.cutaway,bands:`world`,cookie:{across:ye(O,[1,0,1]),edges:[-1.6,.4,1.5,2.3],second:.8,period:13.2},contour:.03,rim:[.004,.03]},k={...Se,bands:`none`,cookie:null,painted:!0,night:T},Ce={...k,night:void 0,rainPainted:!0},A={faceLight:ve,shadowLight:_e,lift:D.threeQuarter,bands:`none`,cookie:null,contour:.03,rim:[.004,.03],groundGrain:!0},we={...A,painted:!0,night:T};function j(e){let t=Math.hypot(...e);return e.map(e=>e/t)}function Te(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function M(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}var N=256,Ee=[0,1,0],P={sway:.13,core:.05,edge:.04,bend:7.5,sways:4},De=1.2,F={puff:0,piece:1,strand:2},Oe=new b(0,0,-1),I={pull:9,lies:.15,apart:.07},ke=new x(1,.97,.93),Ae=class{points;puffs=[];material;geometry=new te;steamDue=new Map;random;toWindow;across;drift;constructor(t=C,n=Ee,r=1,a=!1){this.random=e(r);let o=new b(...n);this.toWindow=new b(...t).addScaledVector(o,-o.dot(new b(...t))).normalize(),this.across=this.toWindow.clone().cross(o),this.drift=this.toWindow.clone().multiplyScalar(.52);let s=this.geometry;s.setAttribute(`position`,new S(new Float32Array(N*3),3).setUsage(l)),s.setAttribute(`color`,new S(new Float32Array(N*3),3).setUsage(l)),s.setAttribute(`size`,new S(new Float32Array(N),1).setUsage(l)),s.setAttribute(`alpha`,new S(new Float32Array(N),1).setUsage(l)),s.setAttribute(`solid`,new S(new Float32Array(N),1).setUsage(l)),s.setAttribute(`shape`,new S(new Float32Array(N),1).setUsage(l)),s.setDrawRange(0,0);let c=ue.map(e=>e.toFixed(3)).join(`, `);this.material=new p({transparent:!0,depthWrite:!1,vertexColors:!0,defines:a?{HAZE:``}:{},uniforms:{pxPerUnit:{value:100},edge:{value:new x(i.soil)}},vertexShader:`uniform float pxPerUnit;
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
          gl_PointSize = size * pxPerUnit * ${De.toFixed(1)};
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
            float turn = at.y * ${P.bend.toFixed(2)} + vShape;
            float slope = ${(P.sway*P.bend).toFixed(4)} * cos(turn);
            float off = abs(at.x - ${P.sway.toFixed(3)} * sin(turn)) / sqrt(1.0 + slope * slope);
            // Thinner to nothing at both ends, its rims softened over a pixel.
            float thin = sqrt(max(0.0, 1.0 - 4.0 * at.y * at.y));
            float soft = 0.5 / vPx;
            float core = 1.0 - smoothstep(-soft, soft, off - ${P.core.toFixed(3)} * thin);
            float whole = 1.0 - smoothstep(-soft, soft, off - ${(P.core+P.edge).toFixed(3)} * thin);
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
          vec3 col = mix(vC, vec3(${c}), 0.4);
          #ifdef HAZE
            float body = pow(1.0 - 2.0 * d, 1.4);
          #else
            float body = 1.0 - smoothstep(0.22, 0.5, d);
          #endif
          gl_FragColor = vec4(col, vA * 0.7 * body);
        }`}),this.points=new g(s,this.material),this.points.frustumCulled=!1,this.points.layers.set(1)}setScale(e){this.material.uniforms.pxPerUnit.value=e}steam(e,t,n,r,i){let a=(this.steamDue.get(e)??0)+n*r;for(;a>=1;a--)this.rise(t,i);this.steamDue.set(e,a)}rise(e,{colour:t=ke,rise:n=1,size:r=1,life:i=1,opacity:a=1,wander:o=1,toward:s}={}){let c=()=>this.random()-.5,l=e.clone().add(new b(c()*.2,0,c()*.2)),u=s??this.toWindow,d=s?new b(-s.z,0,s.x):this.across,f=u.clone().multiplyScalar(.3+this.random()*.25).add(d.clone().multiplyScalar(c()*.4*o));f.y=.4*n,this.add({pos:l,vel:f,life:(2.4+this.random()*.8)*i,size:(.16+this.random()*.08)*r,colour:new x(t),steam:!0,opacity:a,drift:s?.clone().multiplyScalar(this.drift.length())})}strand(e,{colour:t,length:n,climb:r,life:i}){let o=this.random()*a;this.add({pos:e.clone(),vel:Oe.clone().multiplyScalar(r),life:i,size:n/De,colour:t,steam:!1,opacity:1,wave:o})}get count(){return this.puffs.length}dust(e,t,n,{spread:r=1,rise:i=1,size:a=1,opacity:o=1}={}){for(let s=0;s<n;s++){let n=this.random()*Math.PI*2,s=(.4+this.random()*.6)*r,c=new b(Math.cos(n)*s,(.4+this.random()*.4)*i,Math.sin(n)*s);this.add({pos:e.clone(),vel:c,life:.6+this.random()*.5,size:(.05+this.random()*.05)*a,colour:t,steam:!1,opacity:o})}}pieces(e,t,n,{spread:r,rise:i,size:a}){for(let o=0;o<n;o++){let s=(o+this.random())/n*Math.PI*2,c=(.3+this.random()*.7)*r,l=(.55+this.random()*.45)*i,u=new b(Math.cos(s)*c,l,Math.sin(s)*c),d=e.clone().add(new b(u.x,0,u.z).multiplyScalar(I.apart));this.add({pos:d,vel:u,life:2*l/I.pull+I.lies,size:(.35+this.random()*.65)*a,colour:t[o%t.length],steam:!1,opacity:1,ground:e.y})}}update(e){let t=this.puffs;if(t.length!==0||this.geometry.drawRange.count!==0){for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.life-=e,r.life<=0){t.splice(n,1);continue}if(r.wave!==void 0){r.pos.addScaledVector(r.vel,e);continue}if(r.ground!==void 0){r.vel.y-=I.pull*e,r.pos.addScaledVector(r.vel,e),r.pos.y<=r.ground&&r.vel.y<0&&(r.pos.y=r.ground,r.vel.set(0,0,0));continue}r.vel.addScaledVector(r.drift??this.drift,e),r.vel.y+=(r.steam?.1:-.4)*e;let i=Math.exp(-(r.steam?.6:3)*e);r.vel.x*=i,r.vel.z*=i,r.pos.addScaledVector(r.vel,e)}this.write()}}dispose(){this.geometry.dispose(),this.material.dispose()}add(e){this.puffs.length>=N&&this.puffs.shift(),this.puffs.push({...e,max:e.life,colour:e.colour.clone(),shape:this.puffs.length?(this.puffs[this.puffs.length-1].shape+.382)%1:0})}write(){let e=this.geometry,t=e.getAttribute(`position`),n=e.getAttribute(`color`),r=e.getAttribute(`size`),i=e.getAttribute(`alpha`),a=e.getAttribute(`shape`),o=e.getAttribute(`solid`);this.puffs.forEach((e,s)=>{let c=e.life/e.max;t.setXYZ(s,e.pos.x,e.pos.y,e.pos.z),n.setXYZ(s,e.colour.r,e.colour.g,e.colour.b),a.setX(s,e.shape),e.wave===void 0?(o.setX(s,e.ground===void 0?F.puff:F.piece),e.ground===void 0?(r.setX(s,e.size*(e.steam?1+(1-c)*2.5:3.2-c*2.2)),i.setX(s,(e.steam?Math.sin(Math.PI*c)*.5:Math.min(1,c*1.6)*.9)*e.opacity)):(r.setX(s,e.size),i.setX(s,Math.min(1,e.life/I.lies)))):(o.setX(s,F.strand),a.setX(s,e.wave+(e.max-e.life)*P.sways),r.setX(s,e.size),i.setX(s,Math.min(1,2*Math.sin(Math.PI*c))*e.opacity))});for(let e of[t,n,r,i,a,o])e.needsUpdate=!0;e.setDrawRange(0,this.puffs.length)}},L=.35,je={mat:-20,tray:-19,prop:-18,stove:-18,fire:-17.5,bowl:-17,lip:-16.8,rimGlow:-16.5,cup:-16,floor:-15,powder:-14,piece:-10,cue:0,pestle:5,carried:6};function R(e,t={}){let n=new p({defines:t,side:2,uniforms:{map:{value:e}},vertexShader:`varying float vH;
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
      }`});return n.allowOverride=!1,n}var z=e=>new v({map:e,transparent:!0,alphaTest:L,side:2});function Me(e,t){e.opacity=t,e.alphaTest>0&&(e.alphaTest=Math.max(.001,L*t))}function B(e){let{width:t,height:n}=e.image;return n/t}function Ne(e,{width:t,at:n=[.5,.5],y:r=0,stands:i=0,order:a,band:o=[0,1]}){let s=t*B(e),[c,l]=o,d=()=>{let e=new m(t*(l-c),s).rotateX(-Math.PI/2).translate(((c+l)/2-n[0])*t,r,(.5-n[1])*s),i=e.getAttribute(`uv`);for(let e=0;e<i.count;e++)i.setX(e,c+i.getX(e)*(l-c));return e},f=new y(d(),z(e));f.layers.set(1),f.renderOrder=a;let p=new u().add(f);if(i>0){let t=new y(d().translate(0,i,0),R(e));t.layers.set(3),p.add(t)}return p}function Pe(e,t){e.renderOrder=t;let n=e.material;n.transparent=!0,n.depthTest=n.depthWrite=!1}function V(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);if(!i)throw Error(`No 2D canvas context`);n(i,e,t);let a=new ae(r);return a.colorSpace=h,a.anisotropy=4,a}var Fe={base:i.coral,grainDark:r(i.brickRed),grainLight:r(i.peach),seam:t(i.brickRed,.55),angle:-.3};function Ie(t,n,r){let i=e(47),a=Fe;t.fillStyle=a.base,t.fillRect(0,0,n,r),t.save(),t.translate(n/2,r/2),t.rotate(a.angle);let o=r/4.5,s=n*1.3;t.lineCap=`round`;for(let e=-s/2;e<s/2;e+=o){t.fillStyle=i()<.5?`rgba(${a.grainLight},${.1+i()*.12})`:`rgba(${a.grainDark},${.05+i()*.07})`,t.fillRect(-s,e,s*2,o);for(let n=0;n<14;n++){let n=e+12+i()*(o-24),r=-s+i()*s*2,c=300+i()*1e3,l=2+i()*6,u=90+i()*180,d=i()*6;t.strokeStyle=`rgba(${i()<.75?a.grainDark:a.grainLight},${.3+i()*.4})`,t.lineWidth=2+i()*3,t.beginPath(),t.moveTo(r,n+Math.sin(d)*l);for(let e=30;e<=c;e+=30)t.lineTo(r+e,n+Math.sin(d+e/u)*l*Math.min(1,e/200));t.stroke()}if(i()<.5){let r=-n/2+i()*n,s=e+o*(.3+i()*.4);for(let e=1;e<=3;e++)t.strokeStyle=`rgba(${a.grainDark},${.55-e*.12})`,t.lineWidth=2.5,t.beginPath(),t.ellipse(r,s,18*e+6,6*e+3,0,0,Math.PI*2),t.stroke()}t.strokeStyle=a.seam,t.lineWidth=5,t.beginPath(),t.moveTo(-s,e),t.lineTo(s,e),t.stroke()}t.restore()}var H=12,U=1,Le=2,Re=.7,W=.6,G=255,K=e=>Math.round(o(e,0,1)*G);function ze(e,t){let n=(t.cols+2)*H,r=(t.rows+2)*H,i=new Float32Array(n*r),a=new Float32Array(n*r);e.forEach(({soil:e},r)=>{if(e===`grass`)return;let o=(r%t.cols+U)*H,s=(Math.floor(r/t.cols)+U)*H;for(let t=s;t<s+H;t++)i.fill(1,t*n+o,t*n+o+H),e===`wet`&&a.fill(1,t*n+o,t*n+o+H)});let o=q(i,n,r),s=q(a,n,r),c=new Uint8Array(n*r*2);return o.forEach((e,t)=>{c[t*2]=K(e),c[t*2+1]=K(e>0?s[t]/e:0)}),{area:{x:t.x-U,z:t.z-U,w:t.cols+2,h:t.rows+2},width:n,height:r,data:c}}function q(e,t,n){let r=(e,t,n,r)=>{let i=new Float32Array(e.length);for(let a=0;a<e.length;a++){let o=r(a),s=0;for(let r=-2;r<=Le;r++)o+r>=0&&o+r<n&&(s+=e[a+r*t]);i[a]=s/5}return i};return r(r(e,1,t,e=>e%t),t,n,e=>Math.floor(e/t))}function Be(e,t){let n=Math.round(t.w*H),r=Math.round(t.h*H),i=new Uint8Array(n*r*2),a=e.flatMap(e=>e.slice(1).map((t,n)=>[e[n],t]));for(let e=0;e<n*r;e++){let r=t.x+(e%n+.5)/H,o=t.z+(Math.floor(e/n)+.5)/H,s=a.reduce((e,[t,n])=>Ve(e,J(r,o,t,n)),1/0);i[e*2]=K(.5-s/Re)}return{area:t,width:n,height:r,data:i}}function J(e,t,n,r){let i=r.x-n.x,a=r.z-n.z,s=o(((e-n.x)*i+(t-n.z)*a)/(i*i+a*a),0,1);return Math.hypot(e-n.x-i*s,t-n.z-a*s)-(n.r+(r.r-n.r)*s)}function Ve(e,t){if(e===1/0)return t;let n=Math.max(0,W-Math.abs(e-t))/W;return Math.min(e,t)-n*n*W/4}var He=.3;function Ue(e){let t=e.flat(),[n,r]=[t.map(([e])=>e),t.map(([,e])=>e)],i={x:Math.min(...n)-U,z:Math.min(...r)-U,w:Math.max(...n)-Math.min(...n)+2,h:Math.max(...r)-Math.min(...r)+2},a=Math.round(i.w*H),o=Math.round(i.h*H),s=new Uint8Array(a*o*2),c=e.map(e=>e.map(([t,n],r)=>[{x:t,z:n,r:0},{x:e[(r+1)%e.length][0],z:e[(r+1)%e.length][1],r:0}]));for(let e=0;e<a*o;e++){let t=i.x+(e%a+.5)*i.w/a,n=i.z+(Math.floor(e/a)+.5)*i.h/o,r=Math.min(...c.map(e=>We(t,n,e)));s.fill(K(.5-r/He),e*2,e*2+2)}return{area:i,width:a,height:o,data:s}}function We(e,t,n){let r=Math.min(...n.map(([n,r])=>J(e,t,n,r)));return n.filter(([n,r])=>n.z>t!=r.z>t&&e<n.x+(t-n.z)*(r.x-n.x)/(r.z-n.z)).length%2?-r:r}function Ge({area:e,width:t,height:n,data:r},i,a){let o=Math.floor((i-e.x)/e.w*t),s=Math.floor((a-e.z)/e.h*n);return o<0||s<0||o>=t||s>=n?0:r[(s*t+o)*2]/G}var Ke=.5,qe=.26;function Y({data:e,width:t,height:n}){let r=new _(e,t,n,oe);return r.minFilter=r.magFilter=ee,r.unpackAlignment=1,r.needsUpdate=!0,r}function Je(e,t,{covers:n,rim:r,furrows:a=!1},o){let{x:s,z:c,w:l,h:u}=t.area;e.wrapS=e.wrapT=d,e.repeat.set(l/n[0],u/n[1]);let f=Y(t),p={value:0},h=new v({map:e,transparent:!0,depthWrite:!1});h.onBeforeCompile=e=>{Object.assign(e.uniforms,{shape:{value:f},tiles:{value:new ne(l,u)},plum:{value:new x(i.plum)},rim:{value:r},furrow:{value:a?qe:0},soaked:p}),e.vertexShader=e.vertexShader.replace(`void main() {`,`varying vec2 vGround;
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
        diffuseColor.rgb = mix(diffuseColor.rgb, plum, dark);`)};let g=new y(new m(l,u).rotateX(-Math.PI/2),h);return g.position.set(s+l/2,.005,c+u/2),g.renderOrder=o,g.layers.set(1),h.addEventListener(`dispose`,()=>f.dispose()),{mesh:g,redraw:({data:e})=>{f.image.data=e,f.needsUpdate=!0},soak:e=>p.value=e}}var X=`lost`,Z={columns:8,rows:14},Ye=new ie,Xe=e=>Ye.loadAsync(c(e)),Q=new Map,Ze=!1;function Qe(e){if(!Ze)for(let t of e)Q.set(t,Xe(t).catch(()=>null))}async function $e(e,t=[]){Ze=!0;let n=await Promise.all(e.map(async e=>{let n=()=>Xe(e),r=Q.get(e);Q.delete(e);let i=await r??await n().catch(n).catch(()=>{let n=`Painting ${e} failed to load`;if(t.includes(e))throw Error(n);return console.error(n),et()});return i.colorSpace=h,i.anisotropy=4,[e,i]}));return new Map(n)}function et(){let e=new _(new Uint8Array(4),1,1);return e.name=X,e.needsUpdate=!0,e}var $=e=>new v({map:e,transparent:!0,depthWrite:!1,depthTest:!1});function tt(e,t){let n=t===void 0?void 0:e?.get(t);return n&&n.name!==X?n:null}function nt(e,t,n){return t&&(e.onBeforeCompile=e=>{Object.assign(e.uniforms,{nightMap:{value:t},nightShare:n}),e.fragmentShader=`uniform sampler2D nightMap;\nuniform float nightShare;\n${e.fragmentShader}`.replace(`#include <map_fragment>`,`#include <map_fragment>
vec3 overnight = mix(sqrt(diffuseColor.rgb), sqrt(diffuse * texture2D(nightMap, vMapUv).rgb), nightShare);
diffuseColor.rgb = overnight * overnight;`)}),e}function rt(e){let{r:t,g:n,b:r}=new x(i.paper),a=[t,n,r].map(e=>e.toFixed(4)).join(`, `);e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>\n  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${a}), 0.14);`)}}function it(e,t,n,r=1){let i=t/B(e),a=new m(i,t/r,Z.columns,Z.rows).translate(0,t/r/2,0),o=new y(a,$(e));return o.renderOrder=n,o.layers.set(1),o}function at(e,t){e.traverse(e=>{e.isMesh&&(e.renderOrder=t)})}function ot(){let e=V(128,64,(e,n,r)=>{e.clearRect(0,0,n,r),e.scale(1,r/n);let a=e.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);a.addColorStop(0,t(i.plum,.5)),a.addColorStop(.6,t(i.plum,.32)),a.addColorStop(1,t(i.plum,0)),e.fillStyle=a,e.fillRect(0,0,n,n)});return st(new v({map:e,transparent:!0,depthWrite:!1}))}function st(e){return e.userData.shade=e.opacity,e}function ct(e,t){e.traverse(e=>{let n=e.material;typeof n?.userData?.shade==`number`&&(n.opacity=n.userData.shade*t)})}function lt(e,t){let n=new y(new m(e,e*.22),ot());return n.renderOrder=t,n.layers.set(1),n}function ut(e,t){let n=new f(new m(1,.5).rotateX(-Math.PI/2).translate(0,.01,0),ot(),e);return n.count=0,n.frustumCulled=!1,n.renderOrder=t,n.layers.set(1),n}function dt(e,t,n,r=new re){return r.makeScale(n,1,n).setPosition(e+n*.1,0,t)}function ft(e,t,n,r,i){let a=e.clone();a.wrapS=d,a.repeat.set(t*B(e)/n,1);let o=new y(new m(t,n/i).translate(0,n/i/2,0),$(a));return o.renderOrder=r,o.layers.set(1),o}var pt=.125;function mt(e,t,n,r,i,a){let o=new m(t,n).rotateX(-Math.PI/2).translate(0,r/a,-n/2),s=o.getAttribute(`uv`);for(let t=0;t<s.count;t++)s.setXY(t,s.getY(t)*n*B(e)/r,1-pt*s.getX(t));let c=e.clone();c.wrapS=d;let l=new y(o,$(c));return l.renderOrder=i,l.layers.set(1),l}function ht(e,t){let n=Ue(e),{x:r,z:a,w:o,h:s}=n.area,c=Y(n);c.repeat.y=-1,c.offset.y=1;let l=new y(new m(o,s).rotateX(-Math.PI/2),st(new v({color:i.plum,alphaMap:c,transparent:!0,opacity:.32,depthWrite:!1})));return l.position.set(r+o/2,.01,a+s/2),l.renderOrder=t,l.layers.set(1),l}export{A,be as B,R as C,z as D,Pe as E,D as F,Te as G,pe as H,C as I,ge as J,de as K,le as L,se as M,k as N,B as O,Ce as P,xe as R,je as S,Ne as T,we as U,fe as V,M as W,j as Y,Be as _,ht as a,V as b,$ as c,dt as d,at as f,Je as g,mt as h,ut as i,ce as j,Ae as k,rt as l,ft as m,lt as n,$e as o,ct as p,me as q,tt as r,nt as s,Qe as t,it as u,ze as v,Me as w,Ie as x,Ge as y,Se as z};