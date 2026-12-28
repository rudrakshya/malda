(function(){let gi=(e,t)=>e*100003+t;function fe(e,t,n,r){let[i,a]=t,o=Math.max(1,Math.ceil(Math.hypot(n[0]-i,n[1]-a)/r)),s=(n[0]-i)/o,c=(n[1]-a)/o;if(!s&&!c)return[i,a];for(let t=0;t<o;t++){if(!e(i+s,a+c)){i+=s,a+=c;continue}let t=!1;for(let n=10;n<=80&&!t;n+=10)for(let r of[1,-1]){let o=r*n*Math.PI/180,l=Math.cos(o),u=i+(s*Math.cos(o)-c*Math.sin(o))*l,d=a+(s*Math.sin(o)+c*Math.cos(o))*l;if(!e(u,d)){i=u,a=d,t=!0;break}}if(!t)break}return[i,a]}var sn=class{open=()=>!0;cells=/* @__PURE__ */ new Map;owners=/* @__PURE__ */ new Map;log;get size(){return this.cells.size}addAll(e,t){let n=this.owners.get(e)??[];this.owners.set(e,n);for(let e of t)this.put(e,n)}drop(e){for(let[t,n]of this.owners.get(e)??[]){let e=this.cells.get(t),r=e?.indexOf(n)??-1;e&&r>=0&&e.splice(r,1),e&&!e.length&&this.cells.delete(t)}this.owners.delete(e)}add(e){this.log?.push([e]),this.put([e])}span(e){let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let[a,o]of e)t=Math.min(t,a),r=Math.max(r,a),n=Math.min(n,o),i=Math.max(i,o);let a=[];for(let e=Math.floor((t-1)/8);e<=Math.floor((r+1)/8);e++)for(let t=Math.floor((n-1)/8);t<=Math.floor((i+1)/8);t++)a.push(gi(e,t));return a}put(e,t){for(let n of this.span(e[0])){let r=this.cells.get(n);r?r.push(e):this.cells.set(n,[e]),t?.push([n,e])}}remove(e){let t=t=>t[0].length===e.length&&t[0].every(([t,n],r)=>Math.abs(t-e[r][0])<1e-6&&Math.abs(n-e[r][1])<1e-6),n=!1;for(let r of this.span(e)){let e=this.cells.get(r),i=e?.findIndex(t)??-1;e&&i>=0&&(e.splice(i,1),n=!0,e.length||this.cells.delete(r))}return n}blocked(e,t,n){if(!this.open(e,t))return!0;for(let r of this.cells.get(gi(Math.floor(e/8),Math.floor(t/8)))??[]){let i=!1;for(let a of r)for(let r=0,o=a.length-1;r<a.length;o=r++){let[s,c]=a[r],[l,u]=a[o];c>t!=u>t&&e<(l-s)*(t-c)/(u-c)+s&&(i=!i);let d=l-s,f=u-c,p=Math.max(0,Math.min(1,((e-s)*d+(t-c)*f)/(d*d+f*f||1)));if(Math.hypot(e-s-p*d,t-c-p*f)<n)return!0}if(i)return!0}return!1}hit(e,t,n){if(!this.open(e,t))return{depth:n,nx:0,nz:0};let r;for(let i of this.cells.get(gi(Math.floor(e/8),Math.floor(t/8)))??[]){let a=!1,o=1/0,s=0,c=0,l=0,u=0;for(let n of i)for(let r=0,i=n.length-1;r<n.length;i=r++){let[d,f]=n[r],[p,m]=n[i];f>t!=m>t&&e<(p-d)*(t-f)/(m-f)+d&&(a=!a);let h=p-d,g=m-f,_=Math.max(0,Math.min(1,((e-d)*h+(t-f)*g)/(h*h+g*g||1))),v=d+_*h,y=f+_*g,b=Math.hypot(e-v,t-y);b<o&&(o=b,s=v,c=y,l=h,u=g)}let d=a?n+o:n-o;if(!(!a&&o>=n)&&!(r&&r.depth>=d)){if(o<1e-9){let e=Math.hypot(l,u)||1;r={depth:d,nx:-u/e,nz:l/e,what:i[0]}}else{let n=(a?1:-1)/o;r={depth:d,nx:(s-e)*n,nz:(c-t)*n,what:i[0]}}}}return r}slide(e,t,n){if(this.blocked(e[0],e[1],n)){let r=this.nearestFree(e,n);t=[t[0]+r[0]-e[0],t[1]+r[1]-e[1]],e=r}return fe((e,t)=>this.blocked(e,t,n),e,t,n*.5)}nearestFree(e,t){for(let n=0;n<80;n+=.5)for(let r=0;r<16;r++){let i=e[0]+n*Math.cos(r*Math.PI/8),a=e[1]+n*Math.sin(r*Math.PI/8);if(!this.blocked(i,a,t))return[i,a]}return e}};let e={lean:1,lock:.62,ease:3.4},i={cycle:{en:`Bicycle`,bn:`সাইকেল`,long:1.75,wide:.55,base:1.06,top:6.4,back:.9,pull:1.7,stop:4,coast:.3,grip:4.5,...e},ladies:{en:`Ladies' cycle`,bn:`লেডিস সাইকেল`,long:1.75,wide:.55,base:1.06,top:6,back:.9,pull:1.6,stop:4,coast:.3,grip:4.5,...e},bike:{en:`Motorbike`,bn:`মোটরবাইক`,long:1.9,wide:.7,base:1.3,top:22.2,back:1.1,pull:4.6,stop:8,coast:.8,grip:7.5,...e},bullet:{en:`Heavy motorbike`,bn:`ভারী মোটরবাইক`,long:2.05,wide:.78,base:1.39,top:23.5,back:1.1,pull:4.2,stop:8,coast:.8,grip:7,...e},toto:{en:`Toto`,bn:`টোটো`,long:2.9,wide:1.25,base:2.12,top:10,back:2.2,pull:1.9,stop:4.5,coast:.7,grip:4.2,lock:.66,ease:2.2,lean:-.016},auto:{en:`Auto`,bn:`অটো`,long:2.7,wide:1.3,base:1.88,top:12.5,back:2.4,pull:2.4,stop:5,coast:.8,grip:4.6,lock:.62,ease:2.4,lean:-.014},car:{en:`Car`,bn:`গাড়ি`,long:3.9,wide:1.75,base:2.45,top:25,back:5,pull:4.2,stop:8.5,coast:.8,grip:7.5,lock:.56,ease:2.6,lean:-.008},taxi:{en:`Taxi`,bn:`ট্যাক্সি`,long:3.9,wide:1.75,base:2.45,top:25,back:5,pull:4.2,stop:8.5,coast:.8,grip:7.5,lock:.56,ease:2.6,lean:-.008},hatch:{en:`Small car`,bn:`ছোট গাড়ি`,long:3.6,wide:1.58,base:2.36,top:23,back:5,pull:3.7,stop:8,coast:.8,grip:6.8,lock:.6,ease:2.8,lean:-.014},amby:{en:`Old car`,bn:`পুরনো গাড়ি`,long:4.4,wide:1.8,base:2.54,top:21,back:4.5,pull:2.9,stop:7,coast:.8,grip:6,lock:.56,ease:2.2,lean:-.012},jeep:{en:`Big car`,bn:`বড় গাড়ি`,long:4.4,wide:1.85,base:2.64,top:23,back:5,pull:3.6,stop:7.5,coast:.8,grip:6.2,lock:.58,ease:2.4,lean:-.012},suv:{en:`SUV`,bn:`এসইউভি`,long:4.4,wide:1.85,base:2.7,top:25,back:5,pull:4,stop:8,coast:.8,grip:6.4,lock:.58,ease:2.4,lean:-.014},pickup:{en:`Pickup`,bn:`পিকআপ`,long:4.6,wide:1.8,base:2.92,top:20,back:4.5,pull:2.9,stop:6.5,coast:.8,grip:5.6,lock:.58,ease:2.2,lean:-.012},mini:{en:`Mini truck`,bn:`ছোট হাতি`,long:3.8,wide:1.55,base:2.1,top:17,back:4,pull:2.5,stop:6.5,coast:.8,grip:5.2,lock:.62,ease:2.4,lean:-.014}},a=e=>e in i;function o(e,t,n,r,i){let a=Math.cos(i),o=Math.sin(i),s=e/2,c=(e,t)=>[n+e*a+t*o,r-e*o+t*a];return[c(s,t/2),c(-s,t/2),c(-s,-t/2),c(s,-t/2)]}
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
let s=1001,c=2300,l=`srgb`,u=`srgb-linear`,d=`linear`;function f(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function p(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function m(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}let h={};function g(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function _(...e){e=g(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function v(...e){e=g(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function y(...e){let t=e.join(` `);t in h||(h[t]=!0,_(...e))}var b=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}};let x=/* @__PURE__ */ `00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`);function S(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(x[e&255]+x[e>>8&255]+x[e>>16&255]+x[e>>24&255]+`-`+x[t&255]+x[t>>8&255]+`-`+x[t>>16&15|64]+x[t>>24&255]+`-`+x[n&63|128]+x[n>>8&255]+`-`+x[n>>16&255]+x[n>>24&255]+x[r&255]+x[r>>8&255]+x[r>>16&255]+x[r>>24&255]).toLowerCase()}function C(e,t,n){return Math.max(t,Math.min(n,e))}function w(e,t){return(e%t+t)%t}function T(e,t,n){return(1-n)*e+n*t}function E(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function D(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=E(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function O(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=E(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var k=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=C(this.x,e.x,t.x),this.y=C(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=C(this.x,e,t),this.y=C(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(C(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(C(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},A=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:_(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(C(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(N.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(N.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=C(this.x,e.x,t.x),this.y=C(this.y,e.y,t.y),this.z=C(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=C(this.x,e,t),this.y=C(this.y,e,t),this.z=C(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(C(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return M.copy(this).projectOnVector(e),this.sub(M)}reflect(e){return this.sub(M.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(C(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};let M=/*@__PURE__*/ new j,N=/*@__PURE__*/ new A;var P=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return y(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(F.makeScale(e,t)),this}rotate(e){return y(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(F.makeRotation(-e)),this}translate(e,t){return y(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(F.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};let F=/*@__PURE__*/ new P,ee=/*@__PURE__*/ new P().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),te=/*@__PURE__*/ new P().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ne=/*@__PURE__*/ function(){let e={enabled:!0,workingColorSpace:u,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=re(e.r),e.g=re(e.g),e.b=re(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ie(e.r),e.g=ie(e.g),e.b=ie(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?d:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[u]:{primaries:t,whitePoint:r,transfer:d,toXYZ:ee,fromXYZ:te,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:l},outputColorSpaceConfig:{drawingBufferColorSpace:l}},[l]:{primaries:t,whitePoint:r,transfer:`srgb`,toXYZ:ee,fromXYZ:te,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:l}}}),e}();function re(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ie(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}let ae;var oe=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ae===void 0&&(ae=m(`canvas`)),ae.width=e.width,ae.height=e.height;let t=ae.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ae}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=m(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=re(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(re(t[e]/255)*255):t[e]=re(t[e]);return{data:t,width:e.width,height:e.height}}return _(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}};let se=0;var ce=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:se++}),this.uuid=S(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(le(r[t].image)):e.push(le(r[t]))}else e=le(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function le(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?oe.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(_(`Texture: Unable to serialize Texture.`),{})}let ue=0,de=/*@__PURE__*/ new j;var t=class e extends b{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=s,i=s,a=1006,o=1008,c=1023,l=1009,u=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ue++}),this.uuid=S(),this.name=``,this.source=new ce(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new k(0,0),this.repeat=new k(1,1),this.center=new k(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new P,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(de).x}get height(){return this.source.getSize(de).y}get depth(){return this.source.getSize(de).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){_(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?_(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x-=Math.floor(e.x);break;case s:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y-=Math.floor(e.y);break;case s:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};t.DEFAULT_IMAGE=null,t.DEFAULT_MAPPING=300,t.DEFAULT_ANISOTROPY=1,class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=C(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=C(this.x,e.x,t.x),this.y=C(this.y,e.y,t.y),this.z=C(this.z,e.z,t.z),this.w=C(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=C(this.x,e,t),this.y=C(this.y,e,t),this.z=C(this.z,e,t),this.w=C(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(C(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var pe=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/me.setFromMatrixColumn(e,0).length(),i=1/me.setFromMatrixColumn(e,1).length(),a=1/me.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ge,e,_e)}lookAt(e,t,n){let r=this.elements;return nt.subVectors(e,t),nt.lengthSq()===0&&(nt.z=1),nt.normalize(),et.crossVectors(n,nt),et.lengthSq()===0&&(Math.abs(n.z)===1?nt.x+=1e-4:nt.z+=1e-4,nt.normalize(),et.crossVectors(n,nt)),et.normalize(),tt.crossVectors(nt,et),r[0]=et.x,r[4]=tt.x,r[8]=nt.x,r[1]=et.y,r[5]=tt.y,r[9]=nt.y,r[2]=et.z,r[6]=tt.z,r[10]=nt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=me.set(r[0],r[1],r[2]).length(),o=me.set(r[4],r[5],r[6]).length(),s=me.set(r[8],r[9],r[10]).length();i<0&&(a=-a),he.copy(this);let c=1/a,l=1/o,u=1/s;return he.elements[0]*=c,he.elements[1]*=c,he.elements[2]*=c,he.elements[4]*=l,he.elements[5]*=l,he.elements[6]*=l,he.elements[8]*=u,he.elements[9]*=u,he.elements[10]*=u,t.setFromRotationMatrix(he),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};let me=/*@__PURE__*/ new j,he=/*@__PURE__*/ new pe,ge=/*@__PURE__*/ new j(0,0,0),_e=/*@__PURE__*/ new j(1,1,1),et=/*@__PURE__*/ new j,tt=/*@__PURE__*/ new j,nt=/*@__PURE__*/ new j,rt=/*@__PURE__*/ new pe,it=/*@__PURE__*/ new A;var at=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(C(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-C(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(C(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-C(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(C(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-C(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:_(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return it.setFromEuler(this),this.setFromQuaternion(it,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};at.DEFAULT_ORDER=`XYZ`;var ot=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}};let st=0,ct=/*@__PURE__*/ new j,lt=/*@__PURE__*/ new A,ut=/*@__PURE__*/ new pe,dt=/*@__PURE__*/ new j,ft=/*@__PURE__*/ new j,pt=/*@__PURE__*/ new j,mt=/*@__PURE__*/ new A,ht=/*@__PURE__*/ new j(1,0,0),gt=/*@__PURE__*/ new j(0,1,0),_t=/*@__PURE__*/ new j(0,0,1),en={type:`added`},tn={type:`removed`},nn={type:`childadded`,child:null},rn={type:`childremoved`,child:null},an=!0,on=!0;var n=class e extends b{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:st++}),this.uuid=S(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new j,n=new at,r=new A,i=new j(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new P}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=an,this.matrixWorldAutoUpdate=on,this.matrixWorldNeedsUpdate=!1,this.layers=new ot,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lt.setFromAxisAngle(e,t),this.quaternion.multiply(lt),this}rotateOnWorldAxis(e,t){return lt.setFromAxisAngle(e,t),this.quaternion.premultiply(lt),this}rotateX(e){return this.rotateOnAxis(ht,e)}rotateY(e){return this.rotateOnAxis(gt,e)}rotateZ(e){return this.rotateOnAxis(_t,e)}translateOnAxis(e,t){return ct.copy(e).applyQuaternion(this.quaternion),this.position.add(ct.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ht,e)}translateY(e){return this.translateOnAxis(gt,e)}translateZ(e){return this.translateOnAxis(_t,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ut.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dt.copy(e):dt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ft.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ut.lookAt(ft,dt,this.up):ut.lookAt(dt,ft,this.up),this.quaternion.setFromRotationMatrix(ut),r&&(ut.extractRotation(r.matrixWorld),lt.setFromRotationMatrix(ut),this.quaternion.premultiply(lt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?v(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(en),nn.child=e,this.dispatchEvent(nn),nn.child=null):v(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tn),rn.child=e,this.dispatchEvent(rn),rn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ut.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ut.multiply(e.parent.matrixWorld)),e.applyMatrix4(ut),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(en),nn.child=e,this.dispatchEvent(nn),nn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ft,e,pt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ft,mt,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return y(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),an}static set DEFAULT_MATRIX_AUTO_UPDATE(e){y(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),an=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return y(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),on}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){y(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),on=e}};n.DEFAULT_UP=/*@__PURE__*/ new j(0,1,0);let cn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ln={h:0,s:0,l:0},un={h:0,s:0,l:0};function dn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var I=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=l){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ne.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ne.workingColorSpace){return this.r=e,this.g=t,this.b=n,ne.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ne.workingColorSpace){if(e=w(e,1),t=C(t,0,1),n=C(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=dn(i,r,e+1/3),this.g=dn(i,r,e),this.b=dn(i,r,e-1/3)}return ne.colorSpaceToWorking(this,r),this}setStyle(e,t=l){function n(t){t!==void 0&&parseFloat(t)<1&&_(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:_(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);_(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=l){let n=cn[e.toLowerCase()];return n===void 0?_(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=re(e.r),this.g=re(e.g),this.b=re(e.b),this}copyLinearToSRGB(e){return this.r=ie(e.r),this.g=ie(e.g),this.b=ie(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=l){return ne.workingToColorSpace(L.copy(this),e),Math.round(C(L.r*255,0,255))*65536+Math.round(C(L.g*255,0,255))*256+Math.round(C(L.b*255,0,255))}getHexString(e=l){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ne.workingColorSpace){ne.workingToColorSpace(L.copy(this),t);let n=L.r,r=L.g,i=L.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ne.workingColorSpace){return ne.workingToColorSpace(L.copy(this),t),e.r=L.r,e.g=L.g,e.b=L.b,e}getStyle(e=l){ne.workingToColorSpace(L.copy(this),e);let t=L.r,n=L.g,r=L.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ln),this.setHSL(ln.h+e,ln.s+t,ln.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ln),e.getHSL(un),ln.s===0&&(ln.h=un.h),un.s===0&&(un.h=ln.h);let n=T(ln.h,un.h,t),r=T(ln.s,un.s,t),i=T(ln.l,un.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};let L=/*@__PURE__*/ new I;I.NAMES=cn;var fn=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,mn):mn.fromBufferAttribute(r,t),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),hn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),hn.copy(e.boundingBox)),hn.applyMatrix4(e.matrixWorld),this.union(hn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ir),ar.subVectors(this.max,ir),gn.subVectors(e.a,ir),_n.subVectors(e.b,ir),er.subVectors(e.c,ir),!lr(cr,gn,_n,er,ar)))return!1;tr.subVectors(_n,gn),nr.subVectors(er,_n),rr.subVectors(gn,er);let t=[0,-tr.z,tr.y,0,-nr.z,nr.y,0,-rr.z,rr.y,tr.z,0,-tr.x,nr.z,0,-nr.x,rr.z,0,-rr.x,-tr.y,tr.x,0,-nr.y,nr.x,0,-rr.y,rr.x,0];return lr(t,gn,_n,er,ar)?(or.crossVectors(tr,nr),t=[or.x,or.y,or.z],lr(t,gn,_n,er,ar)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}};let pn=[/*@__PURE__*/ new j,/*@__PURE__*/ new j,/*@__PURE__*/ new j,/*@__PURE__*/ new j,/*@__PURE__*/ new j,/*@__PURE__*/ new j,/*@__PURE__*/ new j,/*@__PURE__*/ new j],mn=/*@__PURE__*/ new j,hn=/*@__PURE__*/ new fn,gn=/*@__PURE__*/ new j,_n=/*@__PURE__*/ new j,er=/*@__PURE__*/ new j,tr=/*@__PURE__*/ new j,nr=/*@__PURE__*/ new j,rr=/*@__PURE__*/ new j,ir=/*@__PURE__*/ new j,ar=/*@__PURE__*/ new j,or=/*@__PURE__*/ new j,sr=/*@__PURE__*/ new j,cr=[1,0,0,0,1,0,0,0,1];function lr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){sr.fromArray(e,a);let o=i.x*Math.abs(sr.x)+i.y*Math.abs(sr.y)+i.z*Math.abs(sr.z),s=t.dot(sr),c=n.dot(sr),l=r.dot(sr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}let R=/*@__PURE__*/ new j,ur=/*@__PURE__*/ new k,dr=0;var fr=class extends b{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e===void 0?void 0:E(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.applyMatrix3(e),this.setXY(t,ur.x,ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)R.fromBufferAttribute(this,t),R.applyMatrix3(e),this.setXYZ(t,R.x,R.y,R.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)R.fromBufferAttribute(this,t),R.applyMatrix4(e),this.setXYZ(t,R.x,R.y,R.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)R.fromBufferAttribute(this,t),R.applyNormalMatrix(e),this.setXYZ(t,R.x,R.y,R.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)R.fromBufferAttribute(this,t),R.transformDirection(e),this.setXYZ(t,R.x,R.y,R.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?D(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?O(e,this.array):Math.round(e*t)}},pr=class extends fr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},mr=class extends fr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},hr=class extends fr{constructor(e,t,n){super(new Float32Array(e),t,n)}};let gr=/*@__PURE__*/ new fn,_r=/*@__PURE__*/ new j,ei=/*@__PURE__*/ new j;var ti=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?gr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_r.subVectors(e,this.center);let t=_r.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(_r,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ei.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_r.copy(e.center).add(ei)),this.expandByPoint(_r.copy(e.center).sub(ei)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};let ni=0,ri=/*@__PURE__*/ new pe,ii=/*@__PURE__*/ new n,ai=/*@__PURE__*/ new j,oi=/*@__PURE__*/ new fn,si=/*@__PURE__*/ new fn,ci=/*@__PURE__*/ new j,li=/*@__PURE__*/ new j,ui=/*@__PURE__*/ new j;var di=class e extends b{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ni++}),this.uuid=S(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(f(e)?mr:pr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new P().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return ii.lookAt(e),ii.updateMatrix(),this.applyMatrix4(ii.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ai).negate(),this.translate(ai.x,ai.y,ai.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new hr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&_(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)v(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];oi.setFromBufferAttribute(n),this.morphTargetsRelative?(li.addVectors(this.boundingBox.min,oi.min),ui.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(li),this.boundingBox.expandByPoint(ui)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&v(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)v(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new j,1/0);else if(e){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];si.setFromBufferAttribute(n),this.morphTargetsRelative?(li.addVectors(oi.min,si.min),ui.addVectors(oi.max,si.max),oi.expandByPoint(li),oi.expandByPoint(ui)):(oi.expandByPoint(si.min),oi.expandByPoint(si.max))}oi.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ci.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ci));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ci.fromBufferAttribute(a,t),o&&(ai.fromBufferAttribute(e,t),ci.add(ai)),r=Math.max(r,n.distanceToSquared(ci))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&v(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){v(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new fr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new j,s[e]=new j;let l=new j,u=new j,d=new j,f=new k,p=new k,m=new k,h=new j,g=new j;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let t=0,n=y.length;t<n;++t){let n=y[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let b=new j,x=new j,S=new j,C=new j;function w(e){S.fromBufferAttribute(r,e),C.copy(S);let t=o[e];b.copy(t),b.sub(S.multiplyScalar(S.dot(t))).normalize(),b.lengthSq()===0&&(Math.abs(C.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(C,b).normalize()),x.crossVectors(C,t);let n=x.dot(s[e])<0?-1:1;a.setXYZW(e,b.x,b.y,b.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&w(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new fr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new j,i=new j,a=new j,o=new j,s=new j,c=new j,l=new j,u=new j;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ci.fromBufferAttribute(e,t),ci.normalize(),e.setXYZ(t,ci.x,ci.y,ci.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new fr(a,r,i)}if(this.index===null)return _(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},fi=class e extends di{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new hr(c,3)),this.setAttribute(`normal`,new hr(l,3)),this.setAttribute(`uv`,new hr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new j;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pi=class e extends di{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new j,_=new j,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new hr(u,3)),this.setAttribute(`normal`,new hr(d,3)),this.setAttribute(`uv`,new hr(f,2));function _(n){let i=p,a=new k,m=new j,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){_(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new k:new j);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new j,r=[],i=[],a=[],o=new j,s=new pe;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new j)}i[0]=new j,a[0]=new j;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(C(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(C(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},hi=class extends mi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new k){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},r=class extends hi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function _i(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}let ea=/*@__PURE__*/ new j,ta=/*@__PURE__*/ new j,na=/*@__PURE__*/ new _i,ra=/*@__PURE__*/ new _i,ia=/*@__PURE__*/ new _i;var aa=class extends mi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new j){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ta.subVectors(n[0],n[1]).add(n[0]),s=ta);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(ea.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=ea),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),na.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),ra.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),ia.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(na.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),ra.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),ia.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(na.calc(o),ra.calc(o),ia.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new j().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function oa(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function sa(e,t){let n=1-e;return n*n*t}function ca(e,t){return 2*(1-e)*e*t}function la(e,t){return e*e*t}function ua(e,t,n,r){return sa(e,t)+ca(e,n)+la(e,r)}function da(e,t){let n=1-e;return n*n*n*t}function fa(e,t){let n=1-e;return 3*n*n*e*t}function pa(e,t){return 3*(1-e)*e*e*t}function ma(e,t){return e*e*e*t}function ha(e,t,n,r,i){return da(e,t)+fa(e,n)+pa(e,r)+ma(e,i)}var ga=class extends mi{constructor(e=new k,t=new k,n=new k,r=new k){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new k){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ha(e,n.x,r.x,i.x,a.x),ha(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends mi{constructor(e=new j,t=new j,n=new j,r=new j){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new j){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ha(e,n.x,r.x,i.x,a.x),ha(e,n.y,r.y,i.y,a.y),ha(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eo=class extends mi{constructor(e=new k,t=new k){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new k){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends mi{constructor(e=new j,t=new j){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new j){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends mi{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=this.v0,r=this.v1,i=this.v2;return t.set(ua(e,n.x,r.x,i.x),ua(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends mi{constructor(e=new j,t=new j,n=new j){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){let n=this.v0,r=this.v1,i=this.v2;return t.set(ua(e,n.x,r.x,i.x),ua(e,n.y,r.y,i.y),ua(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=/*#__PURE__*/ Object.freeze({__proto__:null,ArcCurve:r,CatmullRomCurve3:aa,CubicBezierCurve:ga,CubicBezierCurve3:_a,EllipseCurve:hi,LineCurve:eo,LineCurve3:to,QuadraticBezierCurve:no,QuadraticBezierCurve3:ro,SplineCurve:class extends mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new k){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(oa(a,o.x,s.x,c.x,l.x),oa(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new k().fromArray(n))}return this}}});function ao(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=oo(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=mo(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return co(a,o,n,s,c,l,0),o}function oo(e,t,n,r,i){let a;if(i===tc(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=gs(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=gs(i/r|0,e[i],e[i+1],a);return a&&cs(a,a.next)&&(_s(a),a=a.next),a}function so(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(cs(n,n.next)||z(n.prev,n,n.next)===0)){if(_s(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function co(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ts(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?uo(e,r,i,a):lo(e))t.push(c.i,e.i,l.i),_s(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=fo(so(e),t),co(e,t,n,r,i,a,2)):o===2&&po(e,t,n,r,i,a):co(so(e),t,n,r,i,a,1);break}}}function lo(e){let t=e.prev,n=e,r=e.next;if(z(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&os(i,s,a,c,o,l,m.x,m.y)&&z(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function uo(e,t,n,r){let i=e.prev,a=e,o=e.next;if(z(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=rs(p,m,t,n,r),v=rs(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&os(s,u,c,d,l,f,y.x,y.y)&&z(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&os(s,u,c,d,l,f,b.x,b.y)&&z(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&os(s,u,c,d,l,f,y.x,y.y)&&z(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&os(s,u,c,d,l,f,b.x,b.y)&&z(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function fo(e,t){let n=e;do{let r=n.prev,i=n.next.next;!cs(r,i)&&ls(r,n,n.next,i)&&ps(r,i)&&ps(i,r)&&(t.push(r.i,n.i,i.i),_s(n),_s(n.next),n=e=i),n=n.next}while(n!==e);return so(n)}function po(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ss(o,e)){let s=hs(o,e);o=so(o,o.next),s=so(s,s.next),co(o,t,n,r,i,a,0),co(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function mo(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=oo(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(is(o))}i.sort(ho);for(let e=0;e<i.length;e++)n=go(i[e],n);return n}function ho(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function go(e,t){let n=_o(e,t);if(!n)return t;let r=hs(n,e);return so(r,r.next),so(n,n.next)}function _o(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(cs(e,n))return n;do{if(cs(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&as(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);ps(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&es(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function es(e,t){return z(e.prev,e,t.prev)<0&&z(t.next,e,e.next)<0}function ts(e,t,n,r){let i=e;do i.z===0&&(i.z=rs(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,ns(i)}function ns(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function rs(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function is(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function as(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function os(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&as(e,t,n,r,i,a,o,s)}function ss(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!fs(e,t)&&(ps(e,t)&&ps(t,e)&&ms(e,t)&&(z(e.prev,e,t.prev)||z(e,t.prev,t))||cs(e,t)&&z(e.prev,e,e.next)>0&&z(t.prev,t,t.next)>0)}function z(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function cs(e,t){return e.x===t.x&&e.y===t.y}function ls(e,t,n,r){let i=ds(z(e,t,n)),a=ds(z(e,t,r)),o=ds(z(n,r,e)),s=ds(z(n,r,t));return!!(i!==a&&o!==s||i===0&&us(e,n,t)||a===0&&us(e,r,t)||o===0&&us(n,e,r)||s===0&&us(n,t,r))}function us(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ds(e){return e>0?1:e<0?-1:0}function fs(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ls(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ps(e,t){return z(e.prev,e,e.next)<0?z(e,t,e.next)>=0&&z(e,e.prev,t)>=0:z(e,t,e.prev)<0||z(e,e.next,t)<0}function ms(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function hs(e,t){let n=ec(e.i,e.x,e.y),r=ec(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function gs(e,t,n,r){let i=ec(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function _s(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ec(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tc(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var nc=class{static triangulate(e,t,n=2){return ao(e,t,n)}},rc=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ic(e),ac(n,e);let a=e.length;t.forEach(ic);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ac(n,t[e]);let o=nc.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ic(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ac(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var oc=class e extends di{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new j,d=new j,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new hr(p,3)),this.setAttribute(`normal`,new hr(m,3)),this.setAttribute(`uv`,new hr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},sc=class e extends di{constructor(e=new ro(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new j,s=new j,c=new k,l=new j,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new hr(u,3)),this.setAttribute(`normal`,new hr(d,3)),this.setAttribute(`uv`,new hr(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new io[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function cc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(uc(i))i.isRenderTargetTexture?(_(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(uc(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function lc(e){let t={};for(let n=0;n<e.length;n++){let r=cc(e[n]);for(let e in r)t[e]=r[e]}return t}function uc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function dc(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function fc(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var pc=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},mc=class extends pc{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:i=e,o=2*t-n;break;case 2402:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,s=2*n-t;break;case 2402:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},hc=class extends pc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},gc=class extends pc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_c=class extends pc{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=nl(n,t,g,y,r);i[p]=el(x,o,_,b,m)}return i}};function el(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function tl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function nl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=el(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=tl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var rl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=dc(t,this.TimeBufferType),this.values=dc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dc(e.times,Array),values:dc(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),fc(e.settings)&&(n.settings={inTangents:dc(e.settings.inTangents,Array),outTangents:dc(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _c(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case c:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return _(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return c;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;fc(this.settings)&&(il(this.settings.inTangents,e),il(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;fc(this.settings)&&(al(this.settings.inTangents,e),al(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(v(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(v(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){v(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){v(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&p(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){v(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,fc(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function il(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function al(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}rl.prototype.ValueTypeName=``,rl.prototype.TimeBufferType=Float32Array,rl.prototype.ValueBufferType=Float32Array,rl.prototype.DefaultInterpolation=2301;var ol=class extends rl{constructor(e,t,n){super(e,t,n)}};ol.prototype.ValueTypeName=`bool`,ol.prototype.ValueBufferType=Array,ol.prototype.DefaultInterpolation=c,ol.prototype.InterpolantFactoryMethodLinear=void 0,ol.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends rl{constructor(e,t,n,r){super(e,t,n,r)}};sl.prototype.ValueTypeName=`color`;var cl=class extends rl{constructor(e,t,n,r){super(e,t,n,r)}};cl.prototype.ValueTypeName=`number`;var ll=class extends pc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)A.slerpFlat(i,0,a,c-o,a,c,s);return i}},ul=class extends rl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}};ul.prototype.ValueTypeName=`quaternion`,ul.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends rl{constructor(e,t,n){super(e,t,n)}};dl.prototype.ValueTypeName=`string`,dl.prototype.ValueBufferType=Array,dl.prototype.DefaultInterpolation=c,dl.prototype.InterpolantFactoryMethodLinear=void 0,dl.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends rl{constructor(e,t,n,r){super(e,t,n,r)}};fl.prototype.ValueTypeName=`vector`;let pl={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(ml(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!ml(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function ml(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}let hl=/*@__PURE__*/ new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}};var gl=class{constructor(e){this.manager=e===void 0?hl:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};gl.DEFAULT_MATERIAL_NAME=`__DEFAULT`;let _l=/* @__PURE__ */ new WeakMap;var eu=class extends gl{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=pl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=_l.get(a);e===void 0&&(e=[],_l.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=m(`img`);function s(){l(),t&&t(this);let n=_l.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}_l.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),pl.remove(`image:${e}`);let n=_l.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}_l.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),pl.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};let tu=/* @__PURE__ */ RegExp(`[\\[\\]\\.:\\/]`,`g`),nu=/* @__PURE__ */ RegExp(`^((?:[^\\[\\]\\.:\\/]+[\\/:])*)([^\\[\\]:\\/]+)?(?:\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?)?\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?$`),ru=[`material`,`materials`,`bones`,`map`],iu=[`__proto__`,`constructor`,`prototype`];var au=class{constructor(e,t,n){let r=n||B.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},B=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(tu,``)}static parseTrackName(e){let t=nu.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ru.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){_(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(iu.includes(r)||iu.includes(n.objectIndex)||iu.includes(i)||iu.includes(a)){v(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){v(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){v(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){v(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){v(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){v(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){v(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){v(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){v(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){v(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){v(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){v(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};B.Composite=au,B.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},B.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},B.prototype.GetterByBindingType=[B.prototype._getValue_direct,B.prototype._getValue_array,B.prototype._getValue_arrayElement,B.prototype._getValue_toArray],B.prototype.SetterByBindingTypeAndVersioning=[[B.prototype._setValue_direct,B.prototype._setValue_direct_setNeedsUpdate,B.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[B.prototype._setValue_array,B.prototype._setValue_array_setNeedsUpdate,B.prototype._setValue_array_setMatrixWorldNeedsUpdate],[B.prototype._setValue_arrayElement,B.prototype._setValue_arrayElement_setNeedsUpdate,B.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[B.prototype._setValue_fromArray,B.prototype._setValue_fromArray_setNeedsUpdate,B.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?_(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
let V={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},H={common:{diffuse:{value:/*@__PURE__*/ new I(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:/*@__PURE__*/ new P},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new P},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:/*@__PURE__*/ new P}},envmap:{envMap:{value:null},envMapRotation:{value:/*@__PURE__*/ new P},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:/*@__PURE__*/ new P}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:/*@__PURE__*/ new P}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:/*@__PURE__*/ new P},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:/*@__PURE__*/ new P},normalScale:{value:/*@__PURE__*/ new k(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:/*@__PURE__*/ new P},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:/*@__PURE__*/ new P}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:/*@__PURE__*/ new P}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:/*@__PURE__*/ new P}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:/*@__PURE__*/ new I(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:/*@__PURE__*/ new I(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new P},alphaTest:{value:0},uvTransform:{value:/*@__PURE__*/ new P}},sprite:{diffuse:{value:/*@__PURE__*/ new I(0xffffff)},opacity:{value:1},center:{value:/*@__PURE__*/ new k(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:/*@__PURE__*/ new P},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new P},alphaTest:{value:0}}},ou={basic:{uniforms:/*@__PURE__*/ lc([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:V.meshbasic_vert,fragmentShader:V.meshbasic_frag},lambert:{uniforms:/*@__PURE__*/ lc([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:/*@__PURE__*/ new I(0)},envMapIntensity:{value:1}}]),vertexShader:V.meshlambert_vert,fragmentShader:V.meshlambert_frag},phong:{uniforms:/*@__PURE__*/ lc([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:/*@__PURE__*/ new I(0)},specular:{value:/*@__PURE__*/ new I(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:V.meshphong_vert,fragmentShader:V.meshphong_frag},standard:{uniforms:/*@__PURE__*/ lc([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:/*@__PURE__*/ new I(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:V.meshphysical_vert,fragmentShader:V.meshphysical_frag},toon:{uniforms:/*@__PURE__*/ lc([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:/*@__PURE__*/ new I(0)}}]),vertexShader:V.meshtoon_vert,fragmentShader:V.meshtoon_frag},matcap:{uniforms:/*@__PURE__*/ lc([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:V.meshmatcap_vert,fragmentShader:V.meshmatcap_frag},points:{uniforms:/*@__PURE__*/ lc([H.points,H.fog]),vertexShader:V.points_vert,fragmentShader:V.points_frag},dashed:{uniforms:/*@__PURE__*/ lc([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:V.linedashed_vert,fragmentShader:V.linedashed_frag},depth:{uniforms:/*@__PURE__*/ lc([H.common,H.displacementmap]),vertexShader:V.depth_vert,fragmentShader:V.depth_frag},normal:{uniforms:/*@__PURE__*/ lc([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:V.meshnormal_vert,fragmentShader:V.meshnormal_frag},sprite:{uniforms:/*@__PURE__*/ lc([H.sprite,H.fog]),vertexShader:V.sprite_vert,fragmentShader:V.sprite_frag},background:{uniforms:{uvTransform:{value:/*@__PURE__*/ new P},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:V.background_vert,fragmentShader:V.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:/*@__PURE__*/ new P}},vertexShader:V.backgroundCube_vert,fragmentShader:V.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:V.cube_vert,fragmentShader:V.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:V.equirect_vert,fragmentShader:V.equirect_frag},distance:{uniforms:/*@__PURE__*/ lc([H.common,H.displacementmap,{referencePosition:{value:/*@__PURE__*/ new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:V.distance_vert,fragmentShader:V.distance_frag},shadow:{uniforms:/*@__PURE__*/ lc([H.lights,H.fog,{color:{value:/*@__PURE__*/ new I(0)},opacity:{value:1}}]),vertexShader:V.shadow_vert,fragmentShader:V.shadow_frag}};ou.physical={uniforms:/*@__PURE__*/ lc([ou.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:/*@__PURE__*/ new P},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:/*@__PURE__*/ new P},clearcoatNormalScale:{value:/*@__PURE__*/ new k(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:/*@__PURE__*/ new P},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:/*@__PURE__*/ new P},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:/*@__PURE__*/ new P},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:/*@__PURE__*/ new P},sheen:{value:0},sheenColor:{value:/*@__PURE__*/ new I(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:/*@__PURE__*/ new P},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:/*@__PURE__*/ new P},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:/*@__PURE__*/ new P},transmissionSamplerSize:{value:/*@__PURE__*/ new k},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:/*@__PURE__*/ new P},attenuationDistance:{value:0},attenuationColor:{value:/*@__PURE__*/ new I(0)},specularColor:{value:/*@__PURE__*/ new I(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:/*@__PURE__*/ new P},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:/*@__PURE__*/ new P},anisotropyVector:{value:/*@__PURE__*/ new k},anisotropyMap:{value:null},anisotropyMapTransform:{value:/*@__PURE__*/ new P}}]),vertexShader:V.meshphysical_vert,fragmentShader:V.meshphysical_frag},(/*@__PURE__*/ new P()).set(-1,0,0,0,1,0,0,0,1),(/*@__PURE__*/ new P()).set(-1,0,0,0,1,0,0,0,1),new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let su=/* @__PURE__ */ new Set([`trunk`,`primary`,`secondary`]);function cu(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}let lu=(e,t,n)=>{let r=1/0;for(let i of e)for(let e=1;e<i.length;e++){let[a,o]=i[e-1],[s,c]=i[e];if(Math.min(a,s)>t+20||Math.max(a,s)<t-20||Math.min(o,c)>n+20||Math.max(o,c)<n-20)continue;let l=s-a,u=c-o,d=Math.max(0,Math.min(1,((t-a)*l+(n-o)*u)/(l*l+u*u||1)));r=Math.min(r,Math.hypot(t-a-l*d,n-o-u*d))}return r},uu=2048,du=(e,t,n=1,r=1)=>[(e*256+3)/uu,1-((t+r)*256-3)/uu,((e+n)*256-3)/uu,1-(t*256+3)/uu],U={plain:0,cage:1,green:2,red:3,glass:4,empty:5,vent:6,slim:7},fu=(e,t=!1)=>du(e,+!!t),W={green:0,grille:1,glass:2,wood:3},pu=(e,t=!1)=>du(e+(t?4:0),2,1,2),mu={jaali:0,rings:1,slots:2,curtain:3,tiles:4,college:5,collector:6,medical:7},hu=(e,t=!1)=>du(e,t&&[3,5,6,7].includes(e)?5:4),gu=(e=!1)=>du(e?2:1,5),_u=()=>du(4,5),ed=()=>du(0,5);cu(2024);let td=new I(1,1,1);var G=class{n=0;m=0;room=256;pos=/* @__PURE__ */ new Float32Array(768);nor=/* @__PURE__ */ new Int8Array(1024);col=/* @__PURE__ */ new Uint8Array(1024);uv=/* @__PURE__ */ new Float32Array(512);ext=/* @__PURE__ */ new Float32Array(512);idx=/* @__PURE__ */ new Uint32Array(512);get empty(){return!this.m}need(e,t){if(this.n+e>this.room){for(;this.n+e>this.room;)this.room*=2;let t=(e,t)=>{let n=new e.constructor(this.room*t);return n.set(e),n};this.pos=t(this.pos,3),this.nor=t(this.nor,4),this.col=t(this.col,4),this.uv=t(this.uv,2),this.ext=t(this.ext,2)}if(this.m+t>this.idx.length){let e=new Uint32Array(Math.max(this.idx.length*2,this.m+t));e.set(this.idx),this.idx=e}}point(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=this.n++,m=p*3,h=p*4,g=p*2;this.pos[m]=e,this.pos[m+1]=t,this.pos[m+2]=n,this.nor[h]=Math.round(r*127),this.nor[h+1]=Math.round(i*127),this.nor[h+2]=Math.round(a*127),this.col[h]=Math.round(Math.min(1,o)*255),this.col[h+1]=Math.round(Math.min(1,s)*255),this.col[h+2]=Math.round(Math.min(1,c)*255),this.col[h+3]=255,this.uv[g]=l,this.uv[g+1]=u,this.ext[g]=d,this.ext[g+1]=f}quad(e,t,n,r,i,a,o=td,s=[0,50,0,50]){this.need(4,6);let c=this.n,[l,u,d]=i,{r:f,g:p,b:m}=o;this.point(e[0],e[1],e[2],l,u,d,f,p,m,a[0],a[1],s[0],s[1]),this.point(t[0],t[1],t[2],l,u,d,f,p,m,a[2],a[1],s[2],s[1]),this.point(n[0],n[1],n[2],l,u,d,f,p,m,a[2],a[3],s[2],s[3]),this.point(r[0],r[1],r[2],l,u,d,f,p,m,a[0],a[3],s[0],s[3]);let h=this.idx,g=this.m;h[g++]=c,h[g++]=c+1,h[g++]=c+2,h[g++]=c,h[g++]=c+2,h[g++]=c+3,this.m=g}flat(e,t,n,r,i=td){this.need(e.length,t.length*3);let a=this.n;for(let[t,a]of e)this.point(t,n,a,0,1,0,i.r,i.g,i.b,t/r,a/r,0,50);for(let[n,r,i]of t){let[t,o]=e[n],[s,c]=e[r],[l,u]=e[i],d=(c-o)*(l-t)-(s-t)*(u-o)>0;this.idx[this.m++]=a+n,this.idx[this.m++]=a+(d?r:i),this.idx[this.m++]=a+(d?i:r)}}shaded([e,t,n,r],i,a,o,s=0){this.need(4,6);let c=this.n;[e,t,n,r].forEach((e,t)=>{this.point(e[0],e[1],e[2],i[0],i[1],i[2],a.r*o[t],a.g*o[t],a.b*o[t],0,0,0,50),this.col[(c+t)*4+3]=Math.round(255*(1-s))});let l=this.idx,u=this.m;l[u++]=c,l[u++]=c+1,l[u++]=c+2,l[u++]=c,l[u++]=c+2,l[u++]=c+3,this.m=u}dome(e,t,n,r,i,a,o,s){this.need(s*2+1,s*9);let c=this.n,l=e=>[a.r*o*e,a.g*o*e,a.b*o*e];for(let[a,o,c]of[[0,1,.72],[.68,.73,1]])for(let u=0;u<s;u++){let d=u/s*6.2832,f=Math.cos(d),p=Math.sin(d),m=Math.hypot(o,a||.15);this.point(e+f*r*o,t+i*a,n+p*r*o,f*o/m,(a||.15)/m,p*o/m,...l(c),0,0,0,50)}this.point(e,t+i,n,0,1,0,...l(1.08),0,0,0,50);for(let e=0;e<s;e++){let t=c+e,n=c+(e+1)%s,r=t+s,i=n+s;for(let e of[t,r,n,n,r,i,r,c+s*2,i])this.idx[this.m++]=e}}drum(e,t,n,r,i,a,o,s,c,l){this.need(l*3+1,l*9);let u=this.n;for(let[s,u,d]of[[0,r,.62],[a,i,1]])for(let r=0;r<l;r++){let i=r/l*6.2832;this.point(e+Math.cos(i)*u,t+s,n+Math.sin(i)*u,Math.cos(i),.1,Math.sin(i),o.r*c*d,o.g*c*d,o.b*c*d,0,0,0,50)}for(let r=0;r<l;r++){let o=r/l*6.2832;this.point(e+Math.cos(o)*i*.93,t+a,n+Math.sin(o)*i*.93,0,1,0,s.r*c,s.g*c,s.b*c,0,0,0,50)}this.point(e,t+a,n,0,1,0,s.r*c,s.g*c,s.b*c,0,0,0,50);for(let e=0;e<l;e++){let t=u+e,n=u+(e+1)%l,r=t+l,i=n+l;for(let a of[t,r,n,n,r,i,u+l*2+e,u+l*3,u+l*2+(e+1)%l])this.idx[this.m++]=a}}data(){let{n:e}=this;return{pos:this.pos.slice(0,e*3),nor:this.nor.slice(0,e*4),col:this.col.slice(0,e*4),uv:this.uv.slice(0,e*2),ext:this.ext.slice(0,e*2),idx:this.idx.slice(0,this.m)}}};function nd(e){let t=e.getAttribute(`position`),n=e.getAttribute(`normal`),r=e.getAttribute(`color`),i=t.count,a=new Int8Array(i*4),o=new Uint8Array(i*4).fill(255);for(let e=0;e<i;e++)a.set([n.getX(e)*127,n.getY(e)*127,n.getZ(e)*127],e*4),o.set([r.getX(e)*255,r.getY(e)*255,r.getZ(e)*255],e*4);return{pos:new Float32Array(t.array),nor:a,col:o}}var K=class{a;base;rise;length;t;n;constructor(e,t,n=0,r=0){this.a=e,this.base=n,this.rise=r,this.length=Math.hypot(t[0]-e[0],t[1]-e[1]),this.t=[(t[0]-e[0])/this.length,(t[1]-e[1])/this.length],this.n=[-this.t[1],this.t[0]]}at(e,t,n){return[this.a[0]+this.t[0]*e+this.n[0]*n,this.base+t+this.rise*e/this.length,this.a[1]+this.t[1]*e+this.n[1]*n]}face(e,t,n,r,i,a,o,s,c){e.quad(this.at(t,r,a),this.at(n,r,a),this.at(n,i,a),this.at(t,i,a),[this.n[0],0,this.n[1]],o,s,c)}box(e,t,n,r,i,a,o,s,c=2.5,l){let{t:u,n:d}=this,f=(e,t,n)=>this.at(e,t,n),p=(n-t)/c,m=(i-r)/c,h=(o-a)/c;l||this.face(e,t,n,r,i,o,[t/c,r/c,t/c+p,r/c+m],s),a!==0&&e.quad(f(n,r,a),f(t,r,a),f(t,i,a),f(n,i,a),[-d[0],0,-d[1]],[0,0,p,m],s),e.quad(f(t,r,a),f(t,r,o),f(t,i,o),f(t,i,a),[-u[0],0,-u[1]],[0,0,h,m],s),e.quad(f(n,r,o),f(n,r,a),f(n,i,a),f(n,i,o),[u[0],0,u[1]],[0,0,h,m],s),e.quad(f(t,i,o),f(n,i,o),f(n,i,a),f(t,i,a),[0,1,0],[0,0,p,h],s),e.quad(f(t,r,a),f(n,r,a),f(n,r,o),f(t,r,o),[0,-1,0],[0,0,p,h],s)}};let rd=e=>e.reduce((t,[n,r],i)=>{let[a,o]=e[(i+1)%e.length];return t+n*o-a*r},0)/2,id={townEn:[0,0,1024,160],townBn:[1024,0,1024,160],museumEn:[0,160,1024,128],collegeGate:[1024,160,1024,160],medical:[0,288,1024,160],gantry:[1024,320,1024,256],neonBn:[0,448,512,128],neonHi:[512,448,512,128],neonEn:[0,576,512,128],platform:[512,576,512,256],museumBn:[1024,576,512,160],collegePg:[1536,576,512,128],bridge:[1024,736,512,160],zilla:[1536,704,512,128],collector:[0,704,512,128],post:[1536,832,512,128],clock:[0,832,256,256],emblem:[256,832,256,256],crest:[512,832,256,256],time:[768,832,256,96],foara:[768,928,512,96],mango:[1280,928,256,96],led:[768,1024,512,64],ground:[1536,960,512,128],park:[0,1088,512,128],court:[512,1088,512,128],library:[1024,1088,512,128]};Object.keys(id);let ad=e=>{let[t,n,r,i]=id[e];return[(t+2)/2048,1-(n+i-2)/2048,(t+r-2)/2048,1-(n+2)/2048]},od=e=>id[e][2]/id[e][3],sd=(e,t)=>[(t-88.1449)*100950.4,-(e-24.9997)*110772.9],cd=(e,t,n,r,i,a=0)=>({en:e,bn:t,at:sd(n,r),r:i,face:a}),ld=[cd(`Malda Town Station`,`মালদা টাউন স্টেশন`,25.0157,88.1316,190,250),cd(`Rathbari More`,`রথবাড়ি মোড়`,25.0032,88.1359,170,165),cd(`Foara More`,`ফোয়ারা মোড়`,24.99972,88.14486,150,90),cd(`Malda College`,`মালদা কলেজ`,25.0014,88.137,150,45),cd(`Netaji More`,`নেতাজি মোড়`,25.0007,88.1474,120,270),cd(`Malda Museum`,`মালদা জাদুঘর`,24.99686,88.1464,110,0),cd(`Malda Medical College`,`মালদা মেডিকেল কলেজ`,24.9954,88.1376,170,270),cd(`Buraburi Kali Mandir`,`বুড়াবুড়ি কালী মন্দির`,25.0022,88.1331,80,0),cd(`Kanir More`,`কানির মোড়`,25.01065,88.1356,130,180),cd(`420 More`,`৪২০ মোড়`,25.01084,88.14115,130,45),cd(`Mahananda Bridge`,`মহানন্দা সেতু`,25.0136,88.1434,200,38),cd(`South bridge`,`দক্ষিণ সেতু`,24.9982,88.1507,190,115),cd(`Mangalbari`,`মঙ্গলবাড়ি`,25.0187,88.1477,220,0),cd(`Sadar Ghat`,`সদরঘাট`,25.0071,88.1521,130,90),cd(`Jhaljhalia`,`ঝলঝলিয়া`,25.0133,88.1332,170,0),cd(`Malda Court Station`,`মালদা কোর্ট স্টেশন`,25.0114,88.1625,170,90)],ud={"Malda Medical College":[[-810.5,544.5],82],"Mahananda Bridge":[[-128,-1583.3],37],"Malda Town Station":[[-1376.4,-1782.9],250],"Foara More":[[-13.6,6.2],75],"Malda College":[[-839.3,-153.5],0],"Malda Museum":[[163.8,313.9],292]};for(let e of ld)ud[e.en]&&([e.stand,e.face]=ud[e.en]);let dd=(e,t,n=!1)=>ld.some(({at:r,stand:i,face:a})=>{let o=i??r,s=a*Math.PI/180,c=e-o[0],l=t-o[1],u=c*Math.sin(s)-l*Math.cos(s),d=Math.max(0,Math.min(4.6,-u));return n&&i&&u>0&&u<34&&Math.abs(c*Math.cos(s)+l*Math.sin(s))<3+u*.3?!0:Math.hypot(c+Math.sin(s)*d,l-Math.cos(s)*d)<1.7}),fd={college:{floor:3.7,bay:3.4,base:.6,wall:`#f3f0df`,trim:`#2a3aa0`,cap:`#2a3aa0`,cell:e=>hu(mu.college,e)},medical:{floor:3.4,bay:3.8,base:.4,wall:`#1f8fe0`,trim:`#f2f5f7`,cap:`#1668b8`,cell:e=>hu(mu.medical,e),board:`medical`,wide:11},collectorate:{floor:3.6,bay:3.6,base:.5,wall:`#f0eee4`,trim:`#2f6fb5`,cap:`#2f6fb5`,cell:e=>hu(mu.collector,e),board:`collector`,wide:10,roof:!0},zilla:{floor:4.5,bay:3.2,base:.55,wall:`#e9bb3c`,trim:`#a63a24`,cap:`#2f2a26`,cell:()=>_u(),board:`zilla`,wide:6,roof:!0},post:{floor:4,bay:3.2,base:.5,wall:`#f0dfb8`,trim:`#b5281e`,cap:`#b5281e`,cell:e=>fu(U.slim,e),board:`post`,wide:9}};function pd(e,t,n,r){let i=fd[e.k],a=cu(e.s+5),o=new I(i.wall),s=new I(i.trim),c=new I(i.cap),l=i.base+e.f*i.floor,u=l+.9,d=rd(e.p)>0,f=new I(`#ffffff`),p=e.k===`zilla`||e.k===`post`,m=e.p.reduce((t,n)=>[t[0]+n[0]/e.p.length,t[1]+n[1]/e.p.length],[0,0]),h=ld.map(e=>e.stand??e.at).filter(([t,n])=>Math.hypot(t-m[0],n-m[1])<(e.k===`medical`?55:70)).sort((e,t)=>Math.hypot(e[0]-m[0],e[1]-m[1])-Math.hypot(t[0]-m[0],t[1]-m[1]))[0],g,_=e=>[2,5,9].filter(t=>{let[n,,i]=e.at(e.length/2,0,t);return!r.blocked(n,i,.3)}).length;if(e.p.forEach((n,r)=>{let v=e.p[(r+1)%e.p.length],y=d?new K(v,n):new K(n,v),b=y.length;if(b<.3)return;let x=t=>t.length*(1+_(t))*(e.e.includes(r)?1.6:1)*(h?1+2.4*Math.max(0,(t.n[0]*(h[0]-m[0])+t.n[1]*(h[1]-m[1]))/(Math.hypot(h[0]-m[0],h[1]-m[1])||1)):1);if((!g||x(y)>x(g))&&(g=y),y.face(t.coat,0,b,0,u,0,[0,0,1,1],o),t.coat.quad(y.at(b,l,-.2),y.at(0,l,-.2),y.at(0,u,-.2),y.at(b,u,-.2),[-y.n[0],0,-y.n[1]],[0,0,1,1],o),y.box(t.coat,-.06,b+.06,u,u+.14,-.24,.12,c),y.box(t.coat,0,b,0,i.base,0,.12,e.k===`medical`?c:s),b<2)return;let S=Math.max(1,Math.round(b/i.bay)),C=b/S;for(let n=0;n<e.f;n++)for(let r=0;r<S;r++){let o=i.base+n*i.floor;if(p){let n=C*(r+.5),c=e.k===`zilla`?0:.7,l=e.k===`zilla`?C*.48:.8;y.face(t.front,n-l,n+l,o+c,o+(e.k===`zilla`?3.4:2.7),.03,i.cell(a()<.5)),e.k===`post`&&y.box(t.coat,n-1,n+1,o+2.75,o+2.87,0,.35,s)}else y.face(t.front,C*r,C*(r+1),o,o+i.floor,.03,i.cell(a()<.45))}for(let n=1;n<=e.f;n++)y.box(t.coat,0,b,i.base+n*i.floor-.12,i.base+n*i.floor+.08,0,e.k===`zilla`?.7:.22,s);if(e.k===`medical`)for(let e=0;e<=S;e+=5){let n=Math.min(b-.7,C*e);y.box(t.coat,n,n+.7,0,u+.5,0,.3,f)}if(e.k===`zilla`)for(let e=0;e<=S;e+=2){let n=Math.min(b-.7,C*e);y.box(t.coat,n,n+.7,u,u+.45,-.24,.14,c)}}),t.concrete.flat(e.p,rc.triangulateShape(e.p.map(([e,t])=>new k(e,t)),[]),l,3),g&&i.board&&g.length>6&&(e.k!==`medical`||h)){let e=Math.min(g.length*.8,i.wide),n=e/od(i.board),r=(g.length-e)/2,a=i.roof?u+.5:i.base+i.floor-.4,o=i.roof?.02:.42;if(g.box(t.coat,r-.08,r+e+.08,a-.08,a+n+.08,o-.16,o-.02,new I(`#2a2c30`)),g.face(t.names,r,r+e,a,a+n,o,ad(i.board)),i.roof)for(let n of[.12,.88])g.box(t.coat,r+e*n-.05,r+e*n+.05,u-.8,a,-.12,-.02,new I(`#2a2c30`))}let[v,y]=e.p;for(let t=0;t<3;t++){let r=(v[0]+y[0]+e.p[2][0])/3+t*1.4,i=(v[1]+y[1]+e.p[2][1])/3,a=!1;for(let t=0,n=e.p.length-1;t<e.p.length;n=t++){let[o,s]=e.p[t],[c,l]=e.p[n];s>i!=l>i&&r<(c-o)*(i-s)/(l-s)+o&&(a=!a)}a&&n.push({x:r,y:l,z:i,s:1.1})}}let md=(e,t,n,r)=>[(e+2)/2048,1-(t+r-2)/1024,(e+n-2)/2048,1-(t+2)/1024],hd=e=>md(e%4*512,Math.floor(e%8/4)*256,512,256),gd=e=>md(e%2*1024,512+Math.floor(e%8/2)*128,1024,128),_d=e=>{let t=e%4*512,n=Math.floor(e/4)*256;return[(t+2)/2048,1-(n+256-2)/2048,(t+512-2)/2048,1-(n+2)/2048]},ef=[0,1,2,3,4,5,6,7,8],tf=[9,10,11,4,12,13],nf=new j;function rf(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;nf.copy(t),nf[r]=0,nf.normalize();let l=.5*o/(o+s),u=1-nf.angleTo(e)/c;return Math.sign(nf[n])===1?u*l:s/(o+s)+l+l*(1-u)}var af=class e extends fi{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new j,c=new j,l=new j(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new j,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=rf(m,c,`z`,`y`,i,n),f[a+1]=1-rf(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-rf(m,c,`z`,`y`,i,n),f[a+1]=1-rf(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-rf(m,c,`x`,`z`,i,e),f[a+1]=rf(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-rf(m,c,`x`,`z`,i,e),f[a+1]=1-rf(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-rf(m,c,`x`,`y`,i,e),f[a+1]=1-rf(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=rf(m,c,`x`,`y`,i,e),f[a+1]=1-rf(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function of(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new di;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=sf(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=sf(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function sf(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?1015:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new fr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array((/* @__PURE__ */ new Float64Array(1)).buffer);function q(e,t,n=[0,0,0],r=[0,0,0]){let i=e.index?e.toNonIndexed():e,a=new I(t),o=i.getAttribute(`position`).count,s=new Float32Array(o*3);for(let e=0;e<o;e++)s.set([a.r,a.g,a.b],e*3);return i.setAttribute(`color`,new hr(s,3)),i.deleteAttribute(`uv`),i.setAttribute(`tint`,new hr(new Float32Array(o).fill(+(t===`#ffffff`)),1)),r[0]&&i.rotateX(r[0]),r[1]&&i.rotateY(r[1]),r[2]&&i.rotateZ(r[2]),i.translate(...n),i}let cf=(e,t,n)=>new fi(e,t,n),lf=(e,t,n,r=.06,i=2)=>new af(e,t,n,i,Math.min(r,e/2.1,t/2.1,n/2.1)),uf=(e,t,n=t,r=8)=>new pi(n,t,e,r,1,!1),df=e=>of(e);function ff(e,t,n=!1){let r=e[0].length,i=e.flat().flat(),a=[],o=(e,t)=>Math.hypot(i[e*3]-i[t*3],i[e*3+1]-i[t*3+1],i[e*3+2]-i[t*3+2])<1e-5,s=(e,t,r)=>{o(e,t)||o(t,r)||o(e,r)||a.push(e,...n?[r,t]:[t,r])};for(let t=0;t<e.length-1;t++)for(let e=0;e<r-1;e++){let n=t*r+e,i=n+r;s(n,n+1,i),s(n+1,i+1,i)}let c=new di;c.setAttribute(`position`,new hr(i,3)),c.setIndex(a),c.computeVertexNormals();let l=c.getAttribute(`normal`);for(let e=0;e<l.count;e++)if(Math.abs(i[e*3+2])<1e-4){let t=Math.hypot(l.getX(e),l.getY(e))||1;l.setXYZ(e,l.getX(e)/t,l.getY(e)/t,0)}return q(c,t)}let pf=(e,t)=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let[r,i]=e[n-1],[a,o]=e[n];return i+(o-i)*(t-r)/(a-r)}return e[e.length-1][1]},mf=(e,t)=>new aa(e.map(([e,t])=>new j(e,t,0)),!1,`centripetal`).getPoints(t).map(e=>[e.x,e.y]);var hf=class{l;line=[];hood;back;posts;knots;constructor(e){this.l=e;let[t,n]=[e.plan[1],e.plan[e.plan.length-2]],r=mf([[t[0],-t[1]],...e.plan,[n[0],-n[1]]],1600).filter(([,e])=>e>=-1e-6),i=0;r.forEach(([e,t],n)=>{n&&(i+=Math.hypot(e-r[n-1][0],t-r[n-1][1])),this.line.push({x:e,z:Math.max(0,t),u:i})}),this.line[0].z=0,this.line[this.line.length-1].z=0,this.hood=mf(e.bonnet,80),this.back=e.boot?mf(e.boot.line,80):[],this.knots=[...new Set([...e.sides,...e.nose,...e.tail].map(([e])=>e))].sort((e,t)=>e-t),this.posts=e.posts.map(([e,t])=>[e.length===1?this.on(this.side(e[0]),this.belt(e[0])):e,t])}get end(){return this.line[this.line.length-1].u}nose(e){return this.line.find(t=>t.z>=e).u}side(e){return this.line.find(t=>t.x<=e&&t.z>.3).u}tail(e){for(let t=this.line.length-1;t>=0;t--)if(this.line[t].z>=e)return this.line[t].u;return this.end}on(e,t,n=0){let r=this.line,i=Math.max(0,Math.min(this.end,e)),a=0,o=r.length-1;for(;o-a>1;){let e=a+o>>1;r[e].u<=i?a=e:o=e}let s=r[a],c=r[o],l=(i-s.u)/(c.u-s.u||1),u=r[Math.max(0,a-6)],d=r[Math.min(r.length-1,o+6)],f=d.z-u.z,p=u.x-d.x;(i<1e-6||i>this.end-1e-6)&&(p=0);let m=Math.hypot(f,p)||1;f/=m,p/=m;let h=f*f,g=n-(pf(this.l.sides,t)*(1-h)+pf(f>0?this.l.nose:this.l.tail,t)*h);return[s.x+(c.x-s.x)*l+f*g,t,Math.max(0,s.z+(c.z-s.z)*l+p*g)]}bonnet(e,t){return pf(e>0?this.hood:this.back,e)-this.l.crown*(t/.7)**2}belt(e){let{belt:t}=this.l;return typeof t==`number`?t:pf(t,e)}top(e){let{boot:t,cowl:n}=this.l,r=.9;for(let i=0;i<8;i++){let[i,,a]=this.on(e,r);if(i<=n&&!(t&&i<t.from))return this.belt(i);r=this.bonnet(i,a)}return r}low(e){let{axles:t,arch:n,hub:r,sill:i}=this.l,[a]=this.on(e,.5);for(let e of t)if(Math.abs(a-e)<n)return r+Math.sqrt(n*n-(a-e)**2);return i}cuts(e,t,n,r){let{axles:i,arch:a}=this.l,o=[0,...t.map(e=>this.nose(e)),...n.map(e=>this.side(e)),...r.map(e=>this.tail(e)),this.end];for(let t of i){for(let n=e;n<180;n+=e)o.push(this.side(t+a*Math.cos(n*Math.PI/180)));for(let e of[-1,1])o.push(this.side(t+e*(a-.002)),this.side(t+e*(a+.002)))}return o.sort((e,t)=>e-t).filter((e,t,n)=>!t||e-n[t-1]>1e-4)}hull(e,t=this.knots){return ff(e.map(e=>{let n=this.low(e),r=this.top(e);return t.map(t=>this.on(e,Math.max(n,Math.min(r,t))))}),`#ffffff`)}lid(e,t){let n=this.side(this.l.cowl);return this.cover([...e.filter(e=>e<n-.01),n-1e-4],t)}deck(e,t){let n=this.side(this.l.boot.from);return this.cover([n+1e-4,...e.filter(e=>e>n+.01)],t)}cover(e,t){return ff(e.map(e=>{let[n,r,i]=this.on(e,this.top(e));return t.map(e=>e?[n,this.bonnet(n,i*(1-e)),i*(1-e)]:[n,r,i])}),`#ffffff`)}levels(e,t){return[e,...this.knots.filter(n=>n>e+.004&&n<t-.004),t]}spread(e,t,n){let r=Math.max(1,Math.ceil((t-e)/n));return Array.from({length:r+1},(n,i)=>e+(t-e)*i/r)}patch(e,t,n,r,i,a,o=.05){return ff(this.spread(e,t,o).map(e=>this.levels(n,r).map(t=>this.on(e,t,i))),a)}swept(e,t,n,r,i,a,{from:o=0,to:s=1,inset:c=0,step:l=.04}={}){let u=this.spread(o,s,l/(t-e)),d=Math.min(...u.map(n)),f=Math.max(...u.map(r)),p=[d,...this.knots.filter(e=>e>d&&e<f),f];return ff(u.map(a=>{let o=n(a)+c,s=Math.max(o,r(a)-c);return p.map(n=>this.on(e+(t-e)*a,Math.max(o,Math.min(s,n)),i))}),a)}wrap(e,t,n,r,i=.06){let a=e=>n.map(([t,n])=>this.on(e,n,t)),o=(e,t)=>{let i=a(e),o=this.on(e,n.reduce((e,t)=>e+t[1],0)/n.length,0);return ff([i,i.map(()=>o)],r,t)};return[ff(this.spread(e,t,i).map(a),r),...e>.001?[o(e,!0)]:[],...t<this.end-.001?[o(t,!1)]:[]]}seam(e,t=.009,n=`#0c0d0e`,r=.004){return e.slice(1).map((i,a)=>{let o=e[a],s=Math.hypot(i[0]-o[0],i[1]-o[1])||1,c=-(i[1]-o[1])/s*t*.5,l=(i[0]-o[0])/s*t*.5,u=Math.max(1,Math.ceil(s/.12)),d=[];for(let e=0;e<=u;e++){let t=o[0]+(i[0]-o[0])*e/u,n=o[1]+(i[1]-o[1])*e/u;d.push([this.on(t-c,n-l,r),this.on(t+c,n+l,r)])}return ff(d,n)})}lip(e,t,n,r,i=12){let{arch:a,hub:o,sill:s}=this.l,c=Array.from({length:i+1},(e,t)=>t/i*Math.PI),l=(t,n,r)=>this.on(this.side(e+Math.cos(t)*n),Math.max(s,o+Math.sin(t)*n),r);return[ff(c.map(e=>[l(e,a,n),l(e,a+t,n),l(e,a+t,0)]),r),ff(c.map(e=>[l(e,a,-.09),l(e,a,n)]),`#141517`)]}cabin(e,t,n=0){let r=this.posts,i=(e,t)=>{let n=Math.max(0,Math.min(r.length-2,Math.floor(e))),i=e-n,a=(e,t)=>r[n][e][t]+(r[n+1][e][t]-r[n][e][t])*i;return new j(a(0,0)+(a(1,0)-a(0,0))*t,a(0,1)+(a(1,1)-a(0,1))*t,a(0,2)+(a(1,2)-a(0,2))*t)},a=i(e,t);if(!n)return a.toArray();let o=r.length-1,s=i(e,1).sub(i(e,0)).cross(i(Math.min(o,e+.5),t).sub(i(Math.max(0,e-.5),t))).normalize();return(e<1e-4||e>o-1e-4)&&s.setZ(0).normalize(),a.addScaledVector(s,n).toArray()}stops(e,t){return[e,...Array.from({length:this.l.posts.length},(e,t)=>t).filter(n=>n>e+1e-4&&n<t-1e-4),t]}panel(e,t,n,r,i,a,o=!1){return ff(this.stops(e,t).map(e=>[this.cabin(e,n,i),this.cabin(e,r,i)]),a,o)}frame(e,t,n=!1){let r=[],i=0;for(let{from:a,to:o,low:s,high:c}of this.l.panes)a>i&&r.push(this.panel(i,a,0,1,e,t,n)),r.push(this.panel(a,o,0,s,e,t,n),this.panel(a,o,c,1,e,t,n)),i=o;return i<this.l.posts.length-1&&r.push(this.panel(i,this.l.posts.length-1,0,1,e,t,n)),r}glass(e,t){return this.l.panes.map(({from:n,to:r,low:i,high:a})=>this.panel(n,r,i,a,e,t))}seals(e,t,n){let r=this.l.posts.length-1,i=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]);return this.l.panes.flatMap(({from:a,to:o,low:s,high:c})=>{let l=e/i(this.cabin(a,0),this.cabin(a,1)),u=e/i(this.cabin(a,s),this.cabin(a+1,s)),d=e/i(this.cabin(o-1,s),this.cabin(o,s)),f=[this.panel(a,o,s,s+l,t,n),this.panel(a,o,c-l,c,t,n)],p=(e,r,i,a)=>{let o=this.cabin(e,i,t),s=this.cabin(e+r*3,i,t),c=this.cabin(e,i+a*3,t);f.push(ff(r*a>0?[[o,c],[s,s]]:[[o,s],[c,c]],n))};return a>0&&(f.push(this.panel(a,a+u,s,c,t,n)),p(a+u*.9,u,s+l*.9,l),p(a+u*.9,u,c-l*.9,-l)),o<r&&(f.push(this.panel(o-d,o,s,c,t,n)),p(o-d*.9,-d,s+l*.9,l),p(o-d*.9,-d,c-l*.9,-l)),f})}roof(e,t,n=0,r=!1){let[i,a,o]=this.l.ridge;return ff(this.l.posts.map((t,r)=>{let[s,c,l]=this.cabin(r,1,-n),u=Math.max(a,Math.min(i,s));return e.map(e=>[s+(u-s)*e,c+(o-n-c)*(1-(1-Math.sqrt(e))**2),l*(1-e)])}),t,r)}};new hf({plan:[[1.765,0],[1.752,.26],[1.715,.48],[1.64,.63],[1.52,.71],[1.32,.747],[.95,.765],[.4,.778],[-.4,.78],[-1,.77],[-1.4,.75],[-1.62,.705],[-1.72,.61],[-1.755,.42],[-1.765,0]],sides:[[.21,.062],[.3,.03],[.42,.012],[.6,.002],[.8,0],[.815,.009],[.9,.024],[.975,.045]],nose:[[.21,.05],[.42,.004],[.6,0],[.72,.006],[.8,.026],[.84,.05],[.9,.09]],tail:[[.21,.04],[.42,0],[.8,.002],[.9,.012],[.975,.026]],axles:[1.18,-1.18],hub:.285,arch:.345,sill:.21,belt:.975,cowl:.94,bonnet:[[.8,1.012],[.95,1.003],[1.2,.98],[1.42,.945],[1.57,.905],[1.67,.858],[1.722,.81],[1.74,.775]],crown:.03,posts:[[[.99,1,0],[.46,1.565,0]],[[.965,.998,.32],[.44,1.56,.28]],[[.895,.988,.6],[.385,1.545,.52]],[[.85,.98,.69],[.335,1.54,.585]],[[.76,.975,.724],[.265,1.54,.618]],[[-.14,.975,.735],[-.15,1.545,.63]],[[-.24,.975,.735],[-.245,1.545,.63]],[[-.98,.975,.726],[-.95,1.545,.622]],[[-1.07,.975,.721],[-1.04,1.545,.618]],[[-1.44,.975,.699],[-1.39,1.54,.597]],[[-1.6,.975,.665],[-1.525,1.535,.565]],[[-1.69,.975,.58],[-1.605,1.53,.49]],[[-1.727,.975,.42],[-1.64,1.53,.355]],[[-1.74,.975,0],[-1.655,1.53,0]]],panes:[{from:0,to:2,low:.05,high:.95},{from:4,to:5,low:.05,high:.87},{from:6,to:7,low:.05,high:.87},{from:8,to:9,low:.08,high:.85},{from:11,to:13,low:.1,high:.86}],ridge:[.1,-1.25,1.622]}),new hf({plan:[[1.95,0],[1.932,.3],[1.875,.53],[1.77,.69],[1.61,.775],[1.38,.815],[1,.832],[.4,.845],[-.4,.845],[-1,.836],[-1.45,.81],[-1.72,.755],[-1.86,.65],[-1.925,.45],[-1.945,0]],sides:[[.2,.075],[.3,.035],[.42,.014],[.57,.002],[.77,0],[.785,.011],[.87,.027],[.94,.05],[1,.07]],nose:[[.2,.06],[.3,.01],[.42,0],[.54,0],[.57,.02],[.68,.045],[.77,.09],[.87,.145],[1,.2]],tail:[[.2,.06],[.3,.01],[.42,0],[.54,0],[.57,.02],[.77,.03],[.87,.042],[.94,.058],[1,.09]],axles:[1.25,-1.2],hub:.295,arch:.352,sill:.2,belt:[[-2,1],[-1.3,.985],[-.9,.96],[0,.94],[.98,.93]],cowl:.98,bonnet:[[.85,1],[1,.99],[1.25,.965],[1.5,.92],[1.7,.855],[1.82,.79],[1.88,.73],[1.91,.67]],crown:.045,boot:{from:-1.3,line:[[-1.94,.88],[-1.905,.945],[-1.87,.99],[-1.8,1.022],[-1.6,1.036],[-1.3,1.035],[-1.1,1.035]]},posts:[[[1.06,.988,0],[.34,1.462,0]],[[1.03,.982,.36],[.32,1.458,.29]],[[.94,.958,.66],[.25,1.449,.52]],[[.87,.938,.755],[.19,1.445,.585]],[[.76],[.1,1.442,.61]],[[-.2],[-.22,1.442,.63]],[[-.3],[-.31,1.442,.63]],[[-1.02],[-.92,1.432,.61]],[[-1.27],[-1,1.425,.585]],[[-1.37,.998,.655],[-1.06,1.42,.51]],[[-1.45,1.024,.36],[-1.1,1.42,.28]],[[-1.475,1.035,0],[-1.11,1.42,0]]],panes:[{from:0,to:2,low:.04,high:.94},{from:4,to:5,low:.05,high:.88},{from:6,to:7,low:.05,high:.88},{from:9,to:11,low:.04,high:.91}],ridge:[.02,-.86,1.5]});let gf={sides:[[.42,.03],[.5,.01],[.6,0],[.9,0],[.915,.012],[1.01,.018],[1.1,.03]],nose:[[.42,.03],[.5,0],[.9,0],[1.01,.022],[1.06,.055],[1.1,.1]],hood:[[.8,1.131],[.95,1.128],[1.3,1.116],[1.7,1.092],[1.92,1.068],[1.99,1.042],[2.03,.99]]};new hf({plan:[[2.05,0],[2.045,.35],[2.03,.62],[1.98,.76],[1.88,.825],[1.6,.845],[.9,.855],[-.5,.86],[-1.5,.855],[-1.9,.84],[-2.01,.79],[-2.045,.66],[-2.055,.3],[-2.055,0]],sides:gf.sides,nose:gf.nose,tail:[[.42,.02],[.5,0],[1.01,.004],[1.1,.01]],axles:[1.34,-1.3],hub:.36,arch:.42,sill:.42,belt:1.1,cowl:.95,bonnet:gf.hood,crown:.02,posts:[[[1,1.127,0],[.62,1.75,0]],[[.985,1.124,.36],[.61,1.746,.32]],[[.945,1.112,.68],[.575,1.738,.62]],[[.915,1.103,.775],[.54,1.734,.7]],[[.85],[.49,1.732,.725]],[[-.12],[-.13,1.732,.74]],[[-.22],[-.225,1.732,.74]],[[-1.02],[-1.01,1.732,.735]],[[-1.12],[-1.11,1.732,.735]],[[-1.8],[-1.77,1.73,.72]],[[-1.94],[-1.9,1.727,.69]],[[-2.032,1.1,.68],[-1.98,1.722,.59]],[[-2.045,1.1,.33],[-1.993,1.72,.28]],[[-2.045,1.1,0],[-1.993,1.72,0]]],panes:[{from:0,to:2,low:.04,high:.93},{from:4,to:5,low:.04,high:.87},{from:6,to:7,low:.04,high:.87},{from:8,to:9,low:.04,high:.85},{from:11,to:13,low:.05,high:.84}],ridge:[.35,-1.75,1.8]}),new hf({plan:[[2.15,0],[2.135,.34],[2.085,.6],[1.98,.76],[1.8,.835],[1.5,.86],[.9,.872],[-.5,.878],[-1.5,.868],[-1.88,.84],[-2.05,.77],[-2.125,.6],[-2.15,.3],[-2.155,0]],sides:[[.42,.05],[.52,.015],[.66,0],[.93,0],[.945,.014],[1.05,.028],[1.14,.05]],nose:[[.42,.05],[.52,.005],[.66,0],[.93,.02],[1.05,.06],[1.14,.13]],tail:[[.42,.04],[.52,0],[.93,0],[1.05,.01],[1.14,.025]],axles:[1.38,-1.32],hub:.37,arch:.44,sill:.42,belt:1.14,cowl:.96,bonnet:[[.8,1.189],[.96,1.184],[1.3,1.166],[1.65,1.13],[1.9,1.08],[2.02,1.025],[2.08,.965],[2.11,.9]],crown:.03,posts:[[[1.03,1.181,0],[.42,1.818,0]],[[1,1.175,.36],[.4,1.813,.31]],[[.92,1.158,.68],[.345,1.803,.58]],[[.87,1.146,.785],[.3,1.799,.66]],[[.78],[.22,1.797,.69]],[[-.16],[-.19,1.797,.715]],[[-.26],[-.28,1.797,.715]],[[-1.04],[-1.03,1.797,.71]],[[-1.15],[-1.14,1.797,.705]],[[-1.8],[-1.72,1.793,.685]],[[-1.98],[-1.86,1.788,.65]],[[-2.09,1.14,.63],[-1.955,1.783,.55]],[[-2.12,1.14,.32],[-1.98,1.78,.28]],[[-2.13,1.14,0],[-1.985,1.78,0]]],panes:[{from:0,to:2,low:.04,high:.94},{from:4,to:5,low:.05,high:.87},{from:6,to:7,low:.05,high:.87},{from:8,to:9,low:.07,high:.84},{from:11,to:13,low:.08,high:.86}],ridge:[.15,-1.6,1.865]}),new hf({plan:[[2.23,0],[2.225,.35],[2.21,.62],[2.16,.76],[2.06,.825],[1.78,.845],[1.08,.855],[.3,.855],[-.06,.845],[-.16,.8],[-.19,.68],[-.2,.3],[-.2,0]],sides:gf.sides,nose:gf.nose,tail:[[.42,.02],[.5,0],[1.01,.004],[1.1,.01]],axles:[1.52],hub:.35,arch:.42,sill:.42,belt:1.1,cowl:1.13,bonnet:gf.hood.map(([e,t])=>[e+.18,t]),crown:.02,posts:[[[1.18,1.127,0],[.8,1.75,0]],[[1.165,1.124,.36],[.79,1.746,.32]],[[1.125,1.112,.68],[.755,1.738,.62]],[[1.095,1.103,.775],[.72,1.734,.7]],[[1.03],[.67,1.732,.725]],[[.04],[.03,1.732,.735]],[[-.08],[-.07,1.73,.715]],[[-.18,1.1,.68],[-.14,1.724,.6]],[[-.19,1.1,.3],[-.15,1.72,.26]],[[-.19,1.1,0],[-.15,1.72,0]]],panes:[{from:0,to:2,low:.04,high:.93},{from:4,to:5,low:.04,high:.87},{from:7,to:9,low:.12,high:.8}],ridge:[.5,.1,1.8]}),new hf({plan:[[1.86,0],[1.845,.3],[1.8,.51],[1.72,.64],[1.58,.71],[1.35,.733],[1,.74],[.7,.74],[.52,.728],[.45,.68],[.425,.56],[.42,.3],[.42,0]],sides:[[.34,.03],[.46,.008],[.66,0],[.8,0],[.815,.01],[.92,.016],[1.02,.03]],nose:[[.34,.04],[.46,0],[.66,0],[.8,.025],[.92,.07],[1.02,.13]],tail:[[.34,.02],[.46,0],[1.02,.01]],axles:[1.14],hub:.27,arch:.33,sill:.34,belt:1.02,cowl:1.5,bonnet:[[1.3,1.062],[1.5,1.05],[1.62,1.015],[1.7,.965],[1.76,.9],[1.8,.82]],crown:.03,posts:[[[1.6,1.02,0],[1.2,1.705,0]],[[1.58,1.02,.3],[1.185,1.702,.27]],[[1.51,1.02,.54],[1.14,1.694,.48]],[[1.46,1.02,.655],[1.1,1.69,.575]],[[1.36],[1.03,1.688,.605]],[[.66],[.66,1.688,.62]],[[.54],[.55,1.684,.605]],[[.436,1.02,.57],[.475,1.678,.5]],[[.43,1.02,.28],[.465,1.675,.25]],[[.43,1.02,0],[.465,1.675,0]]],panes:[{from:0,to:2,low:.05,high:.93},{from:4,to:5,low:.05,high:.86},{from:7,to:9,low:.14,high:.78}],ridge:[.95,.7,1.765]});let _f=[3.1,-2.9],ep=[[[4.955,1.62,0],[4.73,2.84,0]],[[4.94,1.62,.55],[4.715,2.836,.53]],[[4.88,1.62,.98],[4.65,2.825,.93]],[[4.77,1.62,1.12],[4.55,2.812,1.05]],[[4.6],[4.42,2.8,1.12]],[[3.84],[3.84,2.8,1.135]],...Array.from({length:8},(e,t)=>[3.7-t*1.02,3.7-t*1.02-.92]).flat().map(e=>[[e],[e,2.8,1.135]]),[[-4.62],[-4.58,2.8,1.11]],[[-4.86,1.62,1.09],[-4.8,2.795,1.02]],[[-4.955,1.62,.88],[-4.9,2.79,.83]],[[-4.985,1.62,.4],[-4.93,2.79,.38]],[[-4.985,1.62,0],[-4.93,2.79,0]]],tp=ep.length-1;new hf({plan:[[5,0],[4.99,.6],[4.95,.94],[4.84,1.12],[4.65,1.2],[4.2,1.225],[2,1.23],[-2,1.23],[-4.3,1.225],[-4.7,1.19],[-4.91,1.08],[-4.985,.82],[-5,.4],[-5,0]],sides:[[.55,.04],[.72,.008],[1,0],[1.5,0],[1.62,.012]],nose:[[.55,.06],[.72,.01],[1,0],[1.5,.02],[1.62,.045]],tail:[[.55,.05],[.72,0],[1.5,0],[1.62,.015]],axles:_f,hub:.5,arch:.6,sill:.55,belt:1.62,cowl:9,bonnet:[[8,1.6],[9,1.6],[10,1.6]],crown:0,posts:ep,panes:[{from:0,to:2,low:.02,high:.8},{from:4,to:5,low:.03,high:.86},...Array.from({length:8},(e,t)=>({from:6+t*2,to:7+t*2,low:.03,high:.86})),{from:tp-2,to:tp,low:.12,high:.84}],ridge:[4.2,-4.4,3.06]});let np=e=>2.95-e*.98;[...Array.from({length:8},(e,t)=>[.9,-.9,.46,-.46].map(e=>({u:np(t)+.03,v:e,up:.95,turn:0,plain:!0}))).flat()];var rp=class{cells=/* @__PURE__ */ new Map;owners=/* @__PURE__ */ new Map;drop(e){for(let[t,n]of this.owners.get(e)??[]){let e=this.cells.get(t),r=e?.indexOf(n)??-1;e&&r>=0&&e.splice(r,1),e&&!e.length&&this.cells.delete(t)}this.owners.delete(e)}add(e){let t=[];this.owners.set(e.id,t);for(let n of e.roads)for(let e=1;e<n.p.length;e++){let r={a:n.p[e-1],b:n.p[e],w:n.w,main:su.has(n.c),name:n.n,o:n.o,river:!!n.b},i=Math.min(r.a[0],r.b[0])-14,a=Math.max(r.a[0],r.b[0])+14,o=Math.min(r.a[2],r.b[2])-14,s=Math.max(r.a[2],r.b[2])+14;for(let e=Math.floor(i/24);e<=Math.floor(a/24);e++)for(let n=Math.floor(o/24);n<=Math.floor(s/24);n++){let i=`${e},${n}`,a=this.cells.get(i);a?a.push(r):this.cells.set(i,[r]),t.push([i,r])}}}near(e,t){return(this.cells.get(`${Math.floor(e/24)},${Math.floor(t/24)}`)??[]).map(n=>{let r=n.b[0]-n.a[0],i=n.b[2]-n.a[2],a=Math.max(0,Math.min(1,((e-n.a[0])*r+(t-n.a[2])*i)/(r*r+i*i||1))),o=n.a[0]+r*a,s=n.a[2]+i*a;return{s:n,d:Math.hypot(e-o,t-s),y:n.a[1]+(n.b[1]-n.a[1])*a,px:o,pz:s}})}edge(e,t){let n=14;for(let{s:r,d:i,y:a}of this.near(e,t))a<3&&(n=Math.min(n,i-r.w/2));return n}onMain(e,t){return this.near(e,t).some(({s:e,d:t,y:n})=>e.main&&n<3&&t<e.w/2+.3)}between(e,t){let n=this.near(e,t).filter(e=>e.s.main&&e.y<3&&e.d>.5&&e.d<12.5);return n.some((r,i)=>n.slice(i+1).some(n=>((r.px-e)*(n.px-e)+(r.pz-t)*(n.pz-t))/(r.d*n.d)<-.7))}underDeck(e,t){return this.near(e,t).some(({s:e,d:t,y:n})=>n>.4&&t<e.w/2+3.8)}onDeck(e,t,n){return this.near(e,t).some(({s:e,d:t,y:r})=>Math.abs(r-n)<.7&&t<e.w/2-.2)}deckHit(e,t,n,r){let i;for(let{s:a,d:o,y:s,px:c,pz:l}of this.near(e,t)){if(Math.abs(s-n)>=.7)continue;let u=o+r-a.w/2-.15;if(u<=0)return;(!i||u<i.depth)&&(i={depth:u,nx:(c-e)/(o||1),nz:(l-t)/(o||1)})}return i??{depth:r,nx:0,nz:0}}bridge(e,t){let n=0;for(let r of this.near(e,t))r.s.river&&r.d<r.s.w/2-.2&&(n=Math.max(n,r.y));return n}height(e,t,n){let r=0,i=1/0;for(let a of this.near(e,t))Math.max(a.s.a[1],a.s.b[1])>.01&&a.d<a.s.w/2+.4&&Math.abs(a.y-n)<.7&&(a.d<i-1e-6||a.d<i+1e-6&&a.y>r)&&(i=a.d,r=a.y);return r}mouth(e,t,n=5){let r=this.near(e,t).filter(e=>e.s.w>2.2&&e.y<.6&&e.d<e.s.w/2+n).map(({s:e})=>{let t=e.b[0]-e.a[0],n=e.b[2]-e.a[2],r=Math.hypot(t,n)||1;return[t/r,n/r]});return r.some((e,t)=>r.slice(t+1).some(t=>Math.abs(e[0]*t[0]+e[1]*t[1])<.94))}crossing(e,t,n){return this.near(e,t).some(({s:e,d:t,y:r})=>{if(!e.main||r>.5||t>e.w/2+1)return!1;let i=e.b[0]-e.a[0],a=e.b[2]-e.a[2];return Math.abs((i*n[0]+a*n[1])/(Math.hypot(i,a)||1))<.93})}name(e,t){let n=12,r=``;for(let i of this.near(e,t))i.s.name&&i.d<n&&(n=i.d,r=i.s.name);return r}};let ip=new I(1,1,1),ap=new I(`#d9d5c6`),op=new I(`#c9c4b6`),sp=new I(`#e0a81c`),cp=new I(`#26262a`),lp=new I(`#c79a2e`);function up(e,t,n,r){for(let i of t){let t=i.map(e=>e.map(([e,t])=>new k(e,t)));e.flat(i.flat(),rc.triangulateShape(t[0],t.slice(1)),n,r,ip)}}let dp=new I(`#b9a88c`);function fp(e,t,n,r){let i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G,d=new G,f=new G,p=new G,m=new G,[h,g]=e.id.split(`_`).map(Number),_=h*n,v=g*n;up(c,e.ground,0,4),up(i,e.road,.03,2.6),up(a,e.walk,.17,1.8),up(u,e.apron,.02,3.4),up(l,e.water,-1.6,5);let y=(e,t)=>e[0]===t[0]&&(e[0]===_||e[0]===_+n)||e[1]===t[1]&&(e[1]===v||e[1]===v+n);for(let t of e.green??[]){let e=t.r.map(e=>e.map(([e,t])=>new k(e,t)));p.flat(t.r.flat(),rc.triangulateShape(e[0],e.slice(1)),.012,4,pp[t.k])}for(let t of e.platform??[])em(t,m,d,y);for(let t of e.tower??[])tm(t,d);for(let t of e.water)t.forEach((e,t)=>{let n=rd(e)>0==(t===0);e.forEach((t,r)=>{let i=e[(r+1)%e.length];if(y(t,i)||Math.hypot(i[0]-t[0],i[1]-t[1])<.05)return;let a=n?new K(t,i):new K(i,t),o=a.length;c.quad(a.at(0,-2.7,4.5),a.at(o,-2.7,4.5),a.at(o,0,0),a.at(0,0,0),[a.n[0]*.5,.86,a.n[1]*.5],[0,0,o/4,1.3],dp)})});for(let t of e.walk)for(let e of t)e.forEach((t,n)=>{let r=e[(n+1)%e.length];if(!(y(t,r)||t[0]===r[0]&&t[1]===r[1]))for(let[e,n]of[[t,r],[r,t]]){let t=new K(e,n);t.face(o,0,t.length,0,.17,0,[0,0,t.length/2,.08],op)}});for(let n of e.roads)if(Math.max(...n.p.map(e=>e[1]))>.05?cm(n.p,n.w,i,o,s,d,!!n.b,t):su.has(n.c)&&im(n.p,n.w,s,t),n.w>3)for(let e of nm(n.p,r))rm(e,n.w,d,s,f);for(let t of e.median)um(t)||fm(t,o,s,d);return pm(e,o,c),[[`asphalt`,i],[`apron`,u],[`pavers`,a],[`concrete`,o],[`coat`,d],[`line`,s],[`dirt`,c],[`water`,l],[`sheet`,f],[`grass`,p],[`concrete`,m]].filter(([,e])=>!e.empty).map(([e,t])=>({mat:e,data:t.data(),cast:e===`concrete`||e===`coat`||e===`sheet`}))}let pp={pitch:new I(.5,1,1),park:new I(.2,1,1),grass:new I(.3,1,1)},mp=new I(`#e8e2cf`),hp=new I(`#8fc3e6`),gp=new I(`#c9dbe6`),_p=new I(`#b5622f`);function em(e,t,n,r){let i=e.map(e=>e.map(([e,t])=>new k(e,t)));t.flat(e.flat(),rc.triangulateShape(i[0],i.slice(1)),.85,2.4,new I(`#b9b6ae`)),e.forEach((e,i)=>{let a=rd(e)>0==(i===0);e.forEach((i,o)=>{let s=e[(o+1)%e.length];if(r(i,s)||Math.hypot(s[0]-i[0],s[1]-i[1])<.05)return;let c=a?new K(s,i):new K(i,s);c.face(t,0,c.length,0,.85,0,[0,0,c.length/2,.4],new I(`#8d857a`)),c.box(n,0,c.length,.83,.87,-.4,.06,mp)})})}function tm([e,t,n],r){let i=Math.max(3,n),a=17.5,o=(n,r)=>[e+Math.cos(n/16*Math.PI*2)*r,t+Math.sin(n/16*Math.PI*2)*r];for(let n=0;n<16;n++){let s=o(n+1,i),c=o(n,i),l=new K(s,c);l.face(r,0,l.length,13,a,0,[0,0,1,1],hp);for(let e of[13,17.2])l.box(r,0,l.length,e,e+.3,0,.12,mp);r.quad([s[0],a,s[1]],[c[0],a,c[1]],[e,a+i*.34,t],[e,a+i*.34,t],[(s[0]-e)/i/2,.8,(s[1]-t)/i/2],[0,0,1,1],_p),r.quad([c[0],13,c[1]],[s[0],13,s[1]],[e,13-i*.3,t],[e,13-i*.3,t],[0,-1,0],[0,0,1,1],hp)}for(let e=0;e<8;e++){let[t,n]=o(e*2,i*.72);new K([t-.22,n],[t+.22,n]).box(r,0,.44,0,13,-.22,.22,gp);for(let a of[4.2,8.6]){let s=o(e*2+2,i*.72),c=new K([t,n],s);c.box(r,0,c.length,a,a+.34,-.14,.14,mp)}}}function nm(e,[t,n,r,i]){let a=[],o=([e,,a])=>e<t+12||e>r-12||a<n+12||a>i-12;for(let[t,n]of[[e[0],e[1]],[e[e.length-1],e[e.length-2]]])if(n&&o(t)&&Math.hypot(t[0]-n[0],t[2]-n[2])>.5){let e=Math.hypot(n[0]-t[0],n[2]-t[2]);a.push({at:[t[0]+(n[0]-t[0])/e*5,t[2]+(n[2]-t[2])/e*5],back:[(n[0]-t[0])/e,(n[2]-t[2])/e],y:t[1]})}return a.filter(({at:e})=>e[0]>t&&e[0]<r&&e[1]>n&&e[1]<i)}function rm({at:e,back:t,y:n},r,i,a,o){let s=r/2+.4,c=[t[1],-t[0]],l=new K([e[0]-c[0]*s,e[1]-c[1]*s],[e[0]+c[0]*s,e[1]+c[1]*s],n),u=l.length,d=Math.max(2,Math.round(u/.6)),f=Math.min(u*.9,5);for(let e of[.35,.95]){l.box(i,0,u,e,e+.32,-.06,0,om);for(let t=0;t<d;t++)l.face(a,u*t/d,u*(t+1)/d,e,e+.32,.01,[0,0,1,1],t%2?sp:cp)}for(let e=.1;e<u;e+=1.6)l.box(i,e,e+.12,0,1.3,-.2,-.06,lp);l.box(i,(u-f)/2-.05,(u+f)/2+.05,1.45,1.55+f/2,-.08,0,om),l.face(o,(u-f)/2,(u+f)/2,1.5,1.5+f/2,.02,_d(31))}function im(e,t,n,r){let i=0;for(let a=1;a<e.length;a++){let o=new K([e[a-1][0],e[a-1][2]],[e[a][0],e[a][2]]);if(o.length<.5)continue;let s=(e,t,r,i)=>n.quad(o.at(e,.045,r+i),o.at(t,.045,r+i),o.at(t,.045,r-i),o.at(e,.045,r-i),[0,1,0],[0,0,1,1],ap),c=o.at(o.length/2,0,0);if(r.crossing(c[0],c[2],o.t))i+=o.length;else{for(let e=-(i%9);e<o.length;e+=9){let t=Math.max(0,e),n=Math.min(o.length,e+3);n-t>.3&&s(t,n,0,.07)}for(let e of[-1,1])s(0,o.length,e*(t/2-.35),.06);i+=o.length}}}let am=new I(`#5f86cc`),om=new I(`#dcd6c6`),sm=new I(`#4b4d52`);function cm(e,t,n,r,i,a,o,s){let c=t/2+.35,l=e.map((t,n)=>{let r=e[Math.max(0,n-1)],i=e[Math.min(e.length-1,n+1)],a=Math.hypot(i[0]-r[0],i[2]-r[2])||1;return[-(i[2]-r[2])/a,(i[0]-r[0])/a]}),u=(t,n,r)=>[e[t][0]+l[t][0]*n,e[t][1]+r,e[t][2]+l[t][1]*n],d=(t,n,r,i,a,o,s,c)=>{let l=Math.hypot(e[n][0]-e[n-1][0],e[n][2]-e[n-1][2])/c;t.quad(u(n-1,r,a),u(n,r,a),u(n,i,a),u(n-1,i,a),[0,o,0],[n*l,0,n*l+l,Math.abs(i-r)/c],s)},f=0,p=lm(e,s);for(let t=1;t<e.length;t++){let s=Math.min(e[t][1],e[t-1][1]),m=Math.max(e[t][1],e[t-1][1]);if(m<.05||(d(n,t,c,-c,.04,1,ip,2.6),d(i,t,.07,-.07,.055,1,ap,3),m<.4))continue;let h=s>3.2||o;for(let e of[1,-1]){let n=u(t-+(e>0),e*c,0),r=u(t-(e>0?0:1),e*c,0),i=new K([n[0],n[2]],[r[0],r[2]],n[1],r[1]-n[1]),o=i.length;if(i.box(a,0,o,-.22,.16,-.5,.06,om),h){i.box(a,0,o,-1.42,-.22,-.55,-.12,am),i.box(a,0,o,-1.56,-1.42,-.6,.02,om);for(let e=2.5;e<o;e+=5)i.box(a,e-.17,e+.17,-1.42,-.22,-.12,0,om)}else a.quad([n[0],0,n[2]],[r[0],0,r[2]],[r[0],r[1]-.2,r[2]],[n[0],n[1]-.2,n[2]],[i.n[0],0,i.n[1]],[0,0,o/2.5,m/2.5],am);let s=o/Math.max(1,Math.round(o/2.4));for(let e=0,t=0;e<o-.1;e+=s,t++)i.box(a,e,e+.3,.16,1.16,-.32,0,am),(t+Math.round(f/10))%5==0&&i.box(a,e+.42,e+.72,.16,1.16,-.32,0,am);for(let e of[.3,.6,.9])i.box(a,0,o,e,e+.17,-.24,-.09,om)}if(h){d(r,t,-c,c,-.24,-1,sm,3);let n=new K([e[t-1][0],e[t-1][2]],[e[t][0],e[t][2]],e[t-1][1],e[t][1]-e[t-1][1]);for(let e of[-2.7,-.9,.9,2.7])n.box(r,0,n.length,-1.4,-.24,e-.22,e+.22,sm)}if(o&&t%2==0&&new K([e[t][0]-l[t][0]*2.4,e[t][2]-l[t][1]*2.4],[e[t][0]+l[t][0]*2.4,e[t][2]+l[t][1]*2.4],-2.8).box(a,0,4.8,0,2.8+e[t][1]-1.4,-.5,.5,om),p.has(t)){let n=e[t][1]-1.5,r=new K([e[t][0]-l[t][0]*1.6,e[t][2]-l[t][1]*1.6],[e[t][0]+l[t][0]*1.6,e[t][2]+l[t][1]*1.6]);r.box(a,0,3.2,0,1.5,-.57,.57,om),r.box(a,0,3.2,1.5,n-.8,-.55,.55,am),r.box(a,-2.6,5.8,n-.8,n,-.75,.75,om)}f+=Math.hypot(e[t][0]-e[t-1][0],e[t][2]-e[t-1][2])}}function lm(e,t){let n=/* @__PURE__ */ new Set,r=t=>t>0&&t<e.length&&Math.max(e[t-1][1],e[t][1])>=4,i=n=>{if(!t)return!0;let r=e[n-1],i=e[Math.min(e.length-1,n+1)],a=Math.hypot(i[0]-r[0],i[2]-r[2])||1;return[-2.2,-1.1,0,1.1,2.2].every(o=>t.edge(e[n][0]-(i[2]-r[2])/a*o,e[n][2]+(i[0]-r[0])/a*o)>.5)};for(let t=3;t<e.length;t+=3)if(r(t)){let e=[t,t+1,t-1].find(e=>r(e)&&i(e));e!==void 0&&n.add(e)}return n}let um=e=>[e[0],e[e.length-1]].some(([e,t])=>Math.hypot(e+919.2,t+326.9)<3);function dm(e,t,n,r){if(n){for(let r of e.roads)if(r.w>3)for(let{at:e,back:i}of nm(r.p,n)){let n=r.w/2+.4,a=(t,n)=>[e[0]+i[1]*t+i[0]*n,e[1]-i[0]*t+i[1]*n];t.add([a(n,.2),a(-n,.2),a(-n,-.3),a(n,-.3)])}}for(let[n,r,i]of e.tower??[]){let e=Math.max(3,i)*.72;for(let i=0;i<8;i++){let a=i/8*Math.PI*2,o=n+Math.cos(a)*e,s=r+Math.sin(a)*e;t.add([[o-.24,s-.24],[o+.24,s-.24],[o+.24,s+.24],[o-.24,s+.24]])}}for(let n of e.median)if(!r||!um(n))for(let e=1;e<n.length;e++){let r=new K(n[e-1],n[e]);r.length>=.5&&t.add([[0,-.45],[r.length,-.45],[r.length,.45],[0,.45]].map(([e,t])=>{let[n,,i]=r.at(e,0,t);return[n,i]}))}for(let n of e.roads)for(let e=1,i=lm(n.p,r);e<n.p.length;e++){let[r,a,o]=n.p[e-1],[s,c,l]=n.p[e],u=new K([r,o],[s,l]),d=Math.max(a,c),f=n.w/2+.35,p=(e,n,r,i)=>t.add([[e,r],[n,r],[n,i],[e,i]].map(([e,t])=>{let[n,,r]=u.at(e,0,t);return[n,r]}));u.length<.1||d<.4||(d<4?(p(0,u.length,f-.2,f),p(0,u.length,-f,-f+.2)):Math.min(a,c)<4&&p(u.length-.3,u.length,-f,f),i.has(e)&&p(u.length-.55,u.length+.55,-1.6,1.6))}}function fm(e,t,n,r,i=.45){for(let a=1;a<e.length;a++){let o=new K(e[a-1],e[a]),s=Math.max(1,Math.round(o.length));if(!(o.length<.5)){o.box(t,0,o.length,0,.26,-i,i,op);for(let e=0;e<s;e++)for(let t of[i+.01,-i-.01]){let r=o.length*e/s,i=o.length*(e+1)/s,a=e%2?sp:cp;t>0?o.face(n,r,i,.05,.25,t,[0,0,1,1],a):n.quad(o.at(i,.05,t),o.at(r,.05,t),o.at(r,.25,t),o.at(i,.25,t),[-o.n[0],0,-o.n[1]],[0,0,1,1],a)}for(let e of[.42,1.18])o.box(r,0,o.length,e,e+.05,-.025,.025,lp);for(let e=.08;e<o.length;e+=.27)o.box(r,e,e+.035,.26,1.32,-.017,.017,lp);for(let e=0;e<o.length;e+=2.4)o.box(r,e,e+.09,.26,1.4,-.045,.045,lp)}}}function pm(e,t,n){let r=new I(`#8b7f72`),i=new I(`#5a4a40`);for(let a of e.rail)for(let e=1;e<a.length;e++){let o=new K(a[e-1],a[e]);if(!(o.length<.2)){o.box(n,0,o.length,0,.22,-1.7,1.7,r,1.5);for(let e of[-.84,.84])o.box(t,0,o.length,.3,.46,e-.035,e+.035,i);for(let e=.3;e<o.length;e+=.65)o.box(t,e,e+.24,.2,.31,-1.35,1.35,op)}}}let mm=[-914.5,-360],hm=[.707,.707],gm=[-.707,.707],_m=[.829,.559],eh=(e,t)=>Math.hypot(e-mm[0],t-mm[1]),th=(e,t)=>[mm[0]+hm[0]*e+gm[0]*t,mm[1]+hm[1]*e+gm[1]*t],nh=`#f0ede4`,rh=new I(`#f3f0e8`),ih=new I(`#2f7fae`),ah=new I(`#c9c2b2`);function oh(e,t,n){let r=[],i=[],a=new G,o=new G,s=new G,c=new G,l=new G,u=new G,d=new G,f=[],p=[],m=cu(732101),h=(e,t,n)=>{f.push([e,t,n])},g=(e,n,r=.15)=>t.add([[e-r,n-r],[e+r,n-r],[e+r,n+r],[e-r,n+r]]),_=(e,r,i)=>[[0,0],[i,0],[-i,0],[0,i],[0,-i]].every(([i,a])=>n.edge(e+i,r+a)>.5&&!t.blocked(e+i,r+a,.4))&&f.every(([t,n,a])=>Math.hypot(t-e,n-r)>i+a);for(let[e,t]of[[1,ef],[-1,tf]]){let i=-e,o=t.length*4,s=new K(th(i*-o/2,i*6.5),th(i*o/2,i*6.5));t.forEach((e,t)=>{s.face(a,t*4+.05,t*4+3.95,5.8,7.75,.06,_d(e)),s.box(l,t*4-.04,t*4+.04,5.4,8.5,-.05,.05,rh)});for(let e of[5.45,5.74,7.77])s.box(l,0,o,e,e+.06,-.04,.04,rh);for(let e=0;e<o;e+=.5)r.push(q(uf(.3,.018,.018,4),nh,s.at(e+.25,5.6,0),[0,-Math.atan2(s.t[1],s.t[0]),0]).rotateX(0));for(let e of[0,o/2,o]){let[t,,r]=s.at(e,0,0);if(h(t,r,.8),n.edge(t,r)<.6||n.between(t,r))for(let t of[5.5,6.6])s.box(l,e-.05,e+.05,t,t+.1,-2.1,0,rh);else{for(let t of[-.28,.28])s.box(l,e+t-.04,e+t+.04,0,5.5,-.04,.04,rh);for(let t=.3;t<5.4;t+=.55)s.box(l,e-.28,e+.28,t,t+.04,-.02,.02,rh);g(t,r,.35)}}}let v=[],y=(e,t,n,r)=>{let a=(r,i,a)=>{let o=.36+1.85*r**2.5,s=a+i*((.2+.34*r)*Math.sqrt(Math.max(0,1-r**9)));return[e+Math.cos(s)*o,.45+n*r,t+Math.sin(s)*o]};for(let e=0;e<6;e++){let t=r+e/6*Math.PI*2,n=[Math.cos(t),-.15,Math.sin(t)];for(let e=0;e<14;e++)for(let[r,i]of[[-1,-.33],[-.33,.33],[.33,1]]){let s=e/14,c=(e+1)/14;o.quad(a(s,r,t),a(s,i,t),a(c,i,t),a(c,r,t),n,[r*.45,s*3.4,i*.45,c*3.4])}let i=[...Array(15).keys()].map(e=>a(e/14,-1,t)),s=[...Array(15).keys()].map(e=>a(1-e/14,1,t));v.push(q(new sc(new aa([...i,...s].map(e=>new j(...e))),34,.05,5),nh))}let s=new pi(3,2.25,1.25,28,1,!0).getAttribute(`position`);for(let r=0;r<28;r++){let i=r=>[s.getX(r)+e,s.getY(r)+n+.75,s.getZ(r)+t],a=i(r);o.quad(i(r+28+1),i(r+28+2),i(r+1),a,[a[0]-e,.2,a[2]-t].map(e=>e/3),[r*.42,0,r*.42+.42,.7])}for(let[r,i]of[[3,n+1.37],[2.25,n+.13]])v.push(q(new sc(new aa([...Array(20).keys()].map(n=>new j(e+Math.cos(n/20*6.283)*r,i,t+Math.sin(n/20*6.283)*r)),!0),40,.05,5),nh));i.push(q(cf(.3,.2,.3),`#ffffff`,[e+.9,.62,t])),g(e,t,.5)},b=(e,n,r,i,a,o)=>{let c=(t,o)=>{let s=t/30*Math.PI*2,c=Math.cos(s)*(i/2+o),l=Math.sin(s)*(a/2+o);return[e+r[0]*c-r[1]*l,n+r[1]*c+r[0]*l]},l=e=>[...Array(30).keys()].map(t=>c(t,e)),f=l(0),g=l(-.35),_=l(1.1);f.map((e,t)=>t).forEach(e=>{let t=(e+1)%30,n=new K(f[t],f[e]);n.face(s,0,n.length,0,.5,0,[0,0,.8,.2],ah);let r=new K(g[e],g[t]);r.face(s,0,r.length,.1,.5,0,[0,0,.8,.2],ah),s.quad([f[e][0],.5,f[e][1]],[f[t][0],.5,f[t][1]],[g[t][0],.5,g[t][1]],[g[e][0],.5,g[e][1]],[0,1,0],[0,0,.8,.2],ah);let i=new K(_[t],_[e]);i.box(s,0,i.length,0,.2,-.12,.12,ah),i.face(u,0,i.length,.2,1.15,0,[0,0,i.length/.55,1],ih)}),d.flat(g,g.slice(2).map((e,t)=>[0,t+1,t+2]),.36,4),t.add(_),h(e,n,i/2+1),o.forEach((t,a)=>{let s=(a-(o.length-1)/2)*(i/o.length),c=a%2?.7:-.5;y(e+r[0]*s-r[1]*c,n+r[1]*s+r[0]*c,t,a)});for(let t=0;t<12;t++){let t=m()*6.28,o=.55+m()*.3,s=i/2*Math.cos(t)*o,c=a/2*Math.sin(t)*o;p.push({x:e+r[0]*s-r[1]*c,z:n+r[1]*s+r[0]*c,s:.16+m()*.13,a:m()*6,k:`mango`})}};b(-891,-326.5,_m,18,6.4,[7.6,6.7,6]),b(...th(-31,11),hm,16,6.4,[6,6.6,7.4]);let x=(e,t)=>{r.push(q(uf(15,.17,.09,10),`#a7a59c`,[e,7.5,t])),g(e,t,.25),h(e,t,1);for(let n=0;n<6;n++){let a=n/6*6.283,o=e+Math.cos(a)*1.05,s=t+Math.sin(a)*1.05;r.push(q(uf(1.1,.03),`#6d6f70`,[e+Math.cos(a)*.52,14.7,t+Math.sin(a)*.52],[0,0,Math.PI/2]).translate(-e-Math.cos(a)*.52,0,-t-Math.sin(a)*.52).rotateY(-a).translate(e+Math.cos(a)*.52,0,t+Math.sin(a)*.52),q(cf(.12,.62,.72),`#8d8f8c`).rotateZ(-.5).rotateY(-a).translate(o,15,s)),i.push(q(cf(.02,.52,.62),`#ffffff`,[.075,0,0]).rotateZ(-.5).rotateY(-a).translate(o,15,s))}};for(let e of[[-899.5,-333.5],th(-44,8)])x(...e);let S=new Set(e.flatMap(e=>e.median.filter(um).flatMap(e=>[e[0],e[e.length-1]]))),C=e.flatMap(e=>e.median.flatMap(e=>[[e[0],e[1]],[e[e.length-1],e[e.length-2]]])).filter(([e])=>eh(...e)<75&&!n.underDeck(...e)),w=[],T=(e,t,n)=>{for(let n=0;n<13;n++)r.push(q(new pi(.1,.1,.5,8),n%2?`#25262a`:`#e0a81c`,[e,.25+n*.5,t]));let i=r=>r.rotateY(n).translate(e,0,t);r.push(i(q(cf(.12,.12,3.4),`#e0a81c`,[0,6.4,1.6])),i(q(lf(.3,.5,1.4,.05),`#202226`,[0,6.05,2.9]))),[[`#ff2a1a`,2.48],[`#4a3410`,2.9],[`#143b1f`,3.32]].forEach(([e,t])=>{for(let n of[-1,1])w.push({g:i(q(new oc(.14,10,6),e,[n*.13,6.05,t])),c:e})});let o=18+Math.floor(m()*13),s=[Math.cos(n),-Math.sin(n)],c=[Math.sin(n),Math.cos(n)];for(let n of[1,-1]){let r=new K([e+s[0]*.14*n-c[0]*.8*-n,t+s[1]*.14*n-c[1]*.8*-n],[e+s[0]*.14*n+c[0]*.8*-n,t+s[1]*.14*n+c[1]*.8*-n]);r.face(a,0,r.length,3.6,4.5,0,_d(o)),r.box(l,-.05,r.length+.05,3.55,4.55,-.14,-.02,new I(`#2a2c30`))}g(e,t),h(e,t,1)},E=[];for(let[e,t]of C)E.some(t=>Math.hypot(t[0]-e[0],t[1]-e[1])<22)||(E.push(e),S.has(e)?(m(),h(e[0],e[1],1)):T(e[0],e[1],-Math.atan2(t[1]-e[1],t[0]-e[0])));let D=((e,t,n,r)=>{for(let i=0;i<24;i++){let a=th(e+r*i,t);if(_(a[0],a[1],n))return a}})(-19,-2,2.6,-1);if(D){let e=-Math.atan2(hm[1],hm[0]),[n,i]=D;h(n,i,4),r.push(q(cf(5.4,2.7,2.6),nh,[0,1.35,0]).rotateY(e).translate(n,0,i),q(cf(5.8,.14,3.2),`#2f4fa8`,[0,2.78,0]).rotateY(e).translate(n,0,i));for(let t=0;t<9;t++)r.push(q(cf(.3,.95,2.64),`#2f4fa8`,[-2.4+t*.6,.48,0]).rotateY(e).translate(n,0,i));for(let t of[-1.7,0,1.7])r.push(q(cf(1.2,.95,2.66),`#27343c`,[t,1.6,0]).rotateY(e).translate(n,0,i));for(let e of[1,-1]){let t=new K([n-(hm[0]*2.8-gm[0]*1.7)*e,i-(hm[1]*2.8-gm[1]*1.7)*e],[n+(hm[0]*2.8+gm[0]*1.7)*e,i+(hm[1]*2.8+gm[1]*1.7)*e]);t.face(a,0,t.length/2,2.9,4,0,_d(14)),t.face(a,t.length/2,t.length,2.9,4,0,_d(16)),t.box(l,0,t.length,2.88,4.02,-.08,-.02,rh)}t.add([[-2.7,-1.3],[2.7,-1.3],[2.7,1.3],[-2.7,1.3]].map(([e,t])=>[n+hm[0]*e+gm[0]*t,i+hm[1]*e+gm[1]*t]))}for(let e=0;e<16;e++){let i=-886.6+e*.41,a=-400-e*1.8;n.edge(i,a)<.05||t.blocked(i,a,.1)||(r.push(q(uf(1,.055,.05,9),`#e0441c`,[i,.5,a]),q(uf(.09,.058,.058,9),nh,[i,.84,a]),q(uf(.05,.13,.13,9),`#2a2a2c`,[i,.03,a])),g(i,a,.06),h(i,a,.5))}for(let e=0;e<9;e++){let r=th(e<5?-12-e*2.4:14+(e-5)*2.4,e<5?-9:-8.5);if(n.edge(...r)<.2||t.blocked(r[0],r[1],.3))continue;let i=new K(th(0,0).map((e,t)=>r[t]-hm[t]),th(0,0).map((e,t)=>r[t]+hm[t])),o=new K([i.at(2,0,0)[0],i.at(2,0,0)[2]],i.a);for(let e of[i,o])e.face(a,.05,1.95,.35,1.25,.02,_d(17));for(let e of[.05,1.95])i.box(l,e-.03,e+.03,0,1.3,-.3,.3,new I(`#c99a1c`));t.add([[i.at(0,0,.2),i.at(2,0,.2),i.at(2,0,-.2),i.at(0,0,-.2)].map(e=>[e[0],e[2]])][0]),h(r[0],r[1],1.1)}let O=0;for(let r of e)for(let e of r.roads)if(!(!su.has(e.c)||Math.max(...e.p.map(e=>e[1]))>.3))for(let r of[1,-1]){let i=[],a=0,o=()=>{if(i.length>2){fm(i,s,c,l,.32);for(let e=1;e<i.length;e++){let n=new K(i[e-1],i[e]);t.add([[0,-.3],[n.length,-.3],[n.length,.3],[0,.3]].map(([e,t])=>{let r=n.at(e,0,t);return[r[0],r[2]]}))}}i=[]};for(let s=1;s<e.p.length;s++){let c=new K([e.p[s-1][0],e.p[s-1][2]],[e.p[s][0],e.p[s][2]]);if(!(c.length<.3))for(let s=0;s<c.length;s+=2.5){a+=2.5;let l=c.at(s,0,r*(e.w/2+.7)),u=c.at(s,0,r*(e.w/2+3.4)),d=c.at(s,0,r*(e.w/2+7)),f=eh(l[0],l[2]);if(f>44&&f<235&&a%60>7&&n.edge(l[0],l[2])>.35&&n.edge(u[0],u[2])>2.2&&n.edge(d[0],d[2])>.8&&!t.blocked(l[0],l[2],.35)&&!n.underDeck(l[0],l[2])?i.push([l[0],l[2]]):o(),a>=O&&f<230&&f>85){let i=c.at(s,0,r*(e.w/2+9.2));n.edge(i[0],i[2])>4&&!t.blocked(i[0],i[2],.6)&&!n.underDeck(i[0],i[2])&&_(i[0],i[2],.8)&&(k(i[0],i[2],-Math.atan2(c.t[1],c.t[0])+(m()-.5)*.5,5.5+m()*3),O=a+34+m()*22)}}}o(),O=0}function k(e,t,n,i){let o=i/2,s=4.4+m()*1.6,c=Math.cos(n),u=-Math.sin(n),d=[-u,c];h(e,t,1.2),g(e,t,.3);for(let n of[-.3,.3])r.push(q(uf(s+o,.09),`#5c5f61`,[e+d[0]*i*n,(s+o)/2,t+d[1]*i*n]));for(let n of[1,-1]){let r=18+Math.floor(m()*13),l=[e-d[0]*i*n/2+c*.12*n,t-d[1]*i*n/2+u*.12*n];new K([e+d[0]*i*n/2+c*.12*n,t+d[1]*i*n/2+u*.12*n],l).face(a,0,i,s,s+o,0,_d(r))}new K([e-d[0]*i/2,t-d[1]*i/2],[e+d[0]*i/2,t+d[1]*i/2]).box(l,-.06,i+.06,s-.06,s+o+.06,-.09,.09,new I(`#7f8385`))}let A=[[`sheet`,a],[`lace`,o],[`concrete`,s],[`coat`,l],[`line`,c],[`railing`,u],[`water`,d]].filter(([,e])=>!e.empty).map(([e,t])=>({mat:e,data:t.data(),cast:e!==`railing`&&e!==`water`&&e!==`line`})),M=[[`metal`,df([...r,...v]),!0],[`bulbs`,df(i),!1],[`red`,df(w.map(e=>e.g)),!1]].map(([e,t,n])=>({mat:e,data:nd(t),cast:n}));return{parts:[...A,...M],bushes:p,keep:(e,t)=>f.some(([n,r,i])=>Math.hypot(n-e,r-t)<i+.6)}}new eu,Promise.resolve(),new Promise(e=>{});let sh=(...e)=>e.map(e=>new I(e).toArray()),ch=sh(`#e8e6df`,`#8fb4d8`,`#d8d2c0`,`#c0392b`,`#3b5a8c`,`#d9a441`,`#5d8a5a`,`#7a5a8c`,`#e2c7b0`,`#2f3a4a`,`#b7c9b0`,`#cf6a4a`),lh=sh(`#c2185b`,`#d32f2f`,`#7b1fa2`,`#f57c00`,`#00796b`,`#283593`,`#ad8b00`,`#2e7d32`,`#b03a7a`,`#e0c9a6`),uh=sh(`#4a6fa5`,`#7a8c4f`,`#8a4f4f`,`#4f7a7a`,`#6a5a8a`),dh=[0,1,2,3,4,7];function fh(e,t=`stand`){let n=e(),r=n<.17?0:n<.32?1:n<.44?2:n<.5?3:n<.58?4:n<.65?5:n<.69?6:n<.78?7:n<.84?5:n<.89?6:8;t===`sit`&&!dh.includes(r)&&(r=dh[Math.floor(e()*4)]);let i=r===8||r===5?lh:r===7?uh:ch;return{who:r,c:i[Math.floor(e()*i.length)]}}function ph(e){let t=fh(e,`sit`),n=Math.floor((t.c[0]*7+t.c[2]*13)*10);return t.who===1?{who:5,c:lh[n%lh.length]}:t.who===2&&n%2?{who:6,c:t.c}:t}let mh=[[`আম্রপালি মিষ্টান্ন ভাণ্ডার`,`AMRAPALI SWEETS`],[`রসকদম্ব সুইটস`,`ROSOKODOMBO SWEETS`],[`মহানন্দা মেডিকেল হল`,`MAHANANDA MEDICAL HALL`],[`ফজলি ফার্মেসি`,`FAZLI PHARMACY`],[`গৌড় বস্ত্রালয়`,`GOUR BASTRALAYA`],[`রেশমি শাড়ি ঘর`,`RESHMI SAREE GHAR`],[`টিপটপ টেলার্স`,`TIPTOP TAILORS`],[`নতুন আলো ইলেকট্রিক`,`NATUN ALO ELECTRIC`],[`বন্ধু মোবাইল সেন্টার`,`BONDHU MOBILE CENTRE`],[`হাসিখুশি স্টুডিও`,`HASIKHUSHI STUDIO`],[`দাদুর চায়ের দোকান`,`DADUR TEA STALL`],[`হিমসাগর ফল ভাণ্ডার`,`HIMSAGAR FRUITS`],[`লক্ষ্মণভোগ হোটেল`,`LAKSHMANBHOG HOTEL`],[`পেটপুরে ভাতের হোটেল`,`PET-PURE RICE HOTEL`],[`বইপোকা পুস্তকালয়`,`BOIPOKA BOOKS`],[`কচিকাঁচা খেলাঘর`,`KOCHIKANCHA TOYS`],[`মজবুত হার্ডওয়্যার`,`MOJBUT HARDWARE`],[`রঙবাহার পেইন্টস`,`RONGBAHAR PAINTS`],[`টোটো দাদা গ্যারেজ`,`TOTO DADA GARAGE`],[`চটপট চপ কর্নার`,`CHOTPOT CHOP CORNER`],[`ঝিকিমিকি জুয়েলার্স`,`JHIKIMIKI JEWELLERS`],[`পায়ে পায়ে সু হাউস`,`PAYE PAYE SHOE HOUSE`],[`চোখের আলো অপটিক্যাল`,`CHOKHER ALO OPTICAL`],[`টাটকা মুদিখানা`,`TATKA GROCERY`],[`ভোরের আলো বেকারি`,`BHORER ALO BAKERY`],[`স্বপ্ন ফার্নিচার`,`SWAPNO FURNITURE`],[`দূরপাল্লা ট্রাভেলস`,`DURPALLA TRAVELS`],[`গম্ভীরা মিউজিক`,`GAMBHIRA MUSIC`],[`ঠান্ডা ঘর কুলিং`,`THANDA GHAR COOLING`],[`সাইকেল বাহার`,`CYCLE BAHAR`],[`চুলচেরা সেলুন`,`CHULCHERA SALON`],[`অঙ্ক স্যারের কোচিং`,`ANKO SIR COACHING`]],hh=[[`আমসত্ত্ব চা`,`এক চুমুকেই মালদা`,`AAMSATTA CHAI`,`#f4b400`,`#7a1204`],[`লোহাদাদা টিএমটি`,`দাদার মতোই শক্ত`,`LOHADADA TMT BARS`,`#ffd500`,`#12306e`],[`ঘুমপাড়ানি গদি`,`শুলেই সকাল`,`GHUMPARANI MATTRESS`,`#17407d`,`#ffffff`],[`ফজলি টিভি`,`ছবি যেন সত্যি`,`FAZLI TV`,`#c2185b`,`#ffffff`],[`গণিত গুরু`,`৯৯% পাশ, বাকিটা দাদার ছেলে`,`GONIT GURU COACHING`,`#0b6b3a`,`#fff27a`],[`হোটেল আরাম`,`মশা ছাড়া সব আছে`,`HOTEL AARAM`,`#7b1fa2`,`#ffe082`],[`টোটোমিটার`,`ভাড়া নিয়ে আর ঝগড়া নয়`,`TOTOMETER`,`#e64a19`,`#ffffff`],[`আম খান, ভালো থাকুন`,`ইংলিশ বাজার আমপ্রেমী সমিতি`,`CITY OF MANGOES`,`#2e7d32`,`#ffeb3b`]],gh=(e,t,n,r,i=2)=>[(e+i)/2048,1-(t+r-i)/2048,(e+n-i)/2048,1-(t+i)/2048],_h=[6,6,0,0,1,1,2,4,5,5,6,3,6,6,0,0,4,0,4,6,6,0,0,0,6,1,0,5,5,4,0,0];function eg(e,t){let n=[...Array(64).keys()].filter(t=>e===void 0||_h[t%mh.length]===e);return n[Math.floor(t*n.length)]}let tg=e=>{let t=e%64;return gh(t%4*512,Math.floor(t/4)*80,512,80)},ng=e=>gh(e%8*256,1280,256,256),rg=e=>gh(e%4*512,1536+Math.floor(e%8/4)*256,512,256),ig=hh.length,ag=/* @__PURE__ */ new Set([`college`,`medical`,`collectorate`,`zilla`,`post`]),og=/* @__PURE__ */ new Set([`station`,`museum`]);function sg(e){if(og.has(e.k))return`site`;if(ag.has(e.k))return`civic`;if(e.k)return`plain`;let t=0,n=0;for(let r of e.p)t+=r[0]/e.p.length,n+=r[1]/e.p.length;if(eh(t,n)<260)return`plain`;let r=cu(e.s^0x5bd1e995)(),i=Math.abs(rd(e.p)),a=e.m<22,o=(...e)=>{let t=0;for(let[n,i]of e)if(t+=i,r<t)return n;return e[e.length-1][0]};return e.f===1?i<70?o([`hut`,.5],[`house`,.24],[`raw`,.16],[`bare`,.1]):o([`house`,.5],[`old`,.12],[`raw`,.16],[`hut`,.1],[`bare`,.12]):e.f>3?a?o([`flats`,.46],[`complex`,.2],[`shophouse`,.14],[`raw`,.1],[`plain`,.1]):o([`flats`,.62],[`raw`,.16],[`bare`,.1],[`plain`,.12]):a?o([`shophouse`,.38],[`old`,.2],[`complex`,.1],[`flats`,.12],[`raw`,.12],[`plain`,.08]):o([`house`,.42],[`old`,.12],[`raw`,.2],[`bare`,.1],[`flats`,.1],[`plain`,.06])}let cg=(...e)=>e.map(e=>new I(e)),lg={plain:[],flats:cg(`#efb3bd`,`#a9d3ec`,`#f6f3ea`,`#f4e3a4`,`#b5e0cb`,`#f3c7a2`,`#d7c6e6`,`#f5ead2`,`#9cc3e8`),shophouse:cg(`#f3dc92`,`#f0c9a8`,`#dfe9cf`,`#f4efe0`,`#bcdcea`,`#f1b9b4`,`#e9d3a8`),old:cg(`#e6b951`,`#dcae4c`,`#e7cf9a`,`#d9886a`,`#cfd6b4`,`#efe3c2`),raw:cg(`#ffffff`),bare:cg(`#b7b2a7`,`#a9a59b`,`#c2bcae`),house:cg(`#f6dd8c`,`#f7e8bd`,`#a8dcc6`,`#f2b6a8`,`#b8d8ee`,`#e9e6da`,`#f4c06a`,`#cfe3a8`,`#e3b7d2`),complex:cg(`#f1efe8`,`#dfe3e4`,`#e9dfc9`),hut:cg(`#c9b38f`,`#b99c78`,`#9fb7a4`,`#c7c0b0`,`#8fa9bd`)},ug=cg(`#c8432f`,`#2f6fb5`,`#e08a2c`,`#7a3a86`,`#1f8a72`,`#f7f5ee`,`#b5573a`,`#3f4e8c`),dg=cg(`#d9873a`,`#3f8a5c`,`#4a86bd`,`#b5472f`,`#c9ccc8`),fg=cg(`#d8483a`,`#f0c33a`,`#5aa0c8`,`#f1ede2`,`#8a4fa0`,`#3f9a6a`,`#e58aa8`),pg=new I(`#b4aea3`),mg=new I(`#ffffff`),hg=new I(`#4d4a45`),gg=new I(`#6d6a66`),_g=new I(`#3b322b`),e_=new I(`#a83a28`);function t_(e,t,n,r,i,a,o,s,c=[]){let l=cu(e.s+17),u=e=>e[Math.floor(l()*e.length)],d=Math.abs(rd(e.p)),f=e.m<22,p=t===`hut`,m=p?2.55+l()*.35:Y+e.f*J,h=rd(e.p)>0,g=u(lg[t]),_=t===`old`?e_:t===`raw`||t===`bare`?pg:u(ug),v=t===`raw`?n.brick:n.plaster,y=p?m:m+.95,b=()=>l()<.4,x=Math.floor(l()*4),S=u(dg),C=t=>{let n=e.p[t],r=e.p[(t+1)%e.p.length];return Math.hypot(r[0]-n[0],r[1]-n[1])},w=e.e.length?e.e:[e.p.map((e,t)=>t).reduce((e,t)=>C(t)>C(e)?t:e,0)],T=l(),E=t===`raw`?{set:n.brick,col:mg}:t===`bare`||T<.24?{set:n.plaster,col:pg}:T<.5&&!p?{set:n.brick,col:mg}:{set:v,col:g},D=f&&!p?{rooms:[],fronts:c,shape:e.p,seed:e.s}:void 0,O;e.p.forEach((r,i)=>{let o=e.p[(i+1)%e.p.length],s=h?new K(o,r):new K(r,o),c=s.length;if(c<.3)return;let l=w.includes(i),u=l?{set:v,col:g}:E,d=(e,t,n,i)=>{t>e+.001&&i>n&&s.face(u.set,e,t,n,i,0,[e/2.5,n/2.5,t/2.5,i/2.5],u.col,[r[0]+r[1]+e,y-n,r[0]+r[1]+t,y-i])};if(O=D&&l&&c>=1.7?{skin:d,side:i}:void 0,d(0,c,O?Y+2.27:0,y),p||(u.set.quad(s.at(c,m,-.14),s.at(0,m,-.14),s.at(0,y,-.14),s.at(c,y,-.14),[-s.n[0],0,-s.n[1]],[0,0,c/2.5,.36],u.col,[0,.9,c,0]),s.box(l?n.coat:n.concrete,-.03,c+.03,y,y+.08,-.18,.05,t===`old`?_g:l?_:pg)),c<1.7)return;let f=s.at(c/2,0,.9);(l||!a.blocked(f[0],f[2],.1))&&(l?p?j(s,c):te(s,c):A(s,c))}),p?function(){let t=l()<.55?mg:u(dg);if(e.p.length===4){let r=C(0)>=C(1)?0:1,[i,a,o,s]=[0,1,2,3].map(t=>e.p[(t+r)%4]),c=(i[0]+a[0]+o[0]+s[0])/4,l=(i[1]+a[1]+o[1]+s[1])/4,[u,d,f,p]=[i,a,o,s].map(e=>{let t=Math.hypot(e[0]-c,e[1]-l)||1;return[e[0]+(e[0]-c)/t*.45,e[1]+(e[1]-l)/t*.45]}),h=[(u[0]+p[0])/2,(u[1]+p[1])/2],g=[(d[0]+f[0])/2,(d[1]+f[1])/2],_=m+.05,v=_+Math.min(1.1,C((r+1)%4)*.2),y=Math.hypot(d[0]-u[0],d[1]-u[1])/1.6;for(let[e,r,i,a]of[[u,d,g,h],[f,p,h,g]]){let o=Math.hypot(i[0]-r[0],i[1]-r[1])||1;n.tin.quad([e[0],_,e[1]],[r[0],_,r[1]],[i[0],v,i[1]],[a[0],v,a[1]],[(r[0]-i[0])/o*.35,.94,(r[1]-i[1])/o*.35],[0,0,y,o/1.6],t)}for(let[e,t,n]of[[i,s,h],[a,o,g]])E.set.quad([e[0],_-.05,e[1]],[t[0],_-.05,t[1]],[n[0],v-.05,n[1]],[n[0],v-.05,n[1]],[(e[0]-c)/9,0,(e[1]-l)/9],[0,0,1,.4],E.col,[0,9,1,9])}else n.tin.flat(e.p,rc.triangulateShape(e.p.map(([e,t])=>new k(e,t)),[]),m+.06,1.6,t)}():function(){n.concrete.flat(e.p,rc.triangulateShape(e.p.map(([e,t])=>new k(e,t)),[]),m,3);let a=0,o=0;for(let[t,n]of e.p)a+=t/e.p.length,o+=n/e.p.length;let s=(t,n)=>{let r=!1;for(let i=0,a=e.p.length-1;i<e.p.length;a=i++){let[o,s]=e.p[i],[c,l]=e.p[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r};if(!s(a,o))return;let[c,f]=e.p,p=Math.hypot(f[0]-c[0],f[1]-c[1])||1,h=[(f[0]-c[0])/p,(f[1]-c[1])/p],_=(e,t)=>[a+h[0]*e-h[1]*t,o+h[1]*e+h[0]*t];if(d>48&&l()<.7){let e=new K(_(-1.4,0),_(1.4,0),m);e.box(t===`raw`?n.brick:n.plaster,0,2.8,0,2.3,-1.3,1.3,t===`raw`?mg:g),e.box(n.concrete,-.2,3,2.3,2.42,-1.5,1.5,pg),e.face(n.front,1,1.9,.05,2,1.32,pu(W.wood)),l()<.75&&r.push({x:a,y:m+2.42,z:o,s:.85+l()*.35})}else l()<.55&&r.push({x:a,y:m,z:o,s:.8+l()*.3});if(e.f>2&&d>80&&l()<.022){let[e,t]=_(2.4,0);s(e,t)&&i.push({x:e,y:m,z:t,s:.8+l()*.4})}if(t===`raw`||l()<.16)for(let[t,r]of e.p){let e=.5/(Math.hypot(a-t,o-r)||1),i=[t+(a-t)*e-h[0]*.13,r+(o-r)*e-h[1]*.13],s=new K(i,[i[0]+h[0]*.26,i[1]+h[1]*.26],m);s.box(n.concrete,0,.26,0,1.5,-.13,.13,pg),s.box(n.concrete,.04,.07,1.5,2.3,-.08,-.05,hg),s.box(n.concrete,.19,.22,1.5,2.2,.05,.08,hg)}if(d>40&&l()<.2){let e=m+1.75,t=_(-2.2,1.9),r=_(2.2,1.9);if(s(...t)&&s(...r)){let i=new K(t,r,0);for(let t of[0,i.length])i.box(n.concrete,t-.03,t+.03,m,e+.05,-.03,.03,hg);for(let t=.3;t<i.length-.9;t+=.95)if(l()<.8){let r=.6+l()*.7;n.cloth.quad(i.at(t,e-r,0),i.at(t+.75,e-r,0),i.at(t+.75,e,0),i.at(t,e,0),[i.n[0],0,i.n[1]],[0,0,1,1],u(fg))}}}if(d>60&&l()<.1){let e=[_(-3,-2.6),_(.2,-2.6),_(.2,-.2),_(-3,-.2)];if(e.every(e=>s(...e))){let t=u(dg);n.tin.quad([e[0][0],m+2,e[0][1]],[e[1][0],m+2,e[1][1]],[e[2][0],m+2.5,e[2][1]],[e[3][0],m+2.5,e[3][1]],[0,1,0],[0,0,2,1.5],t);for(let[t,r]of e)new K([t-.04,r],[t+.04,r],m).box(n.concrete,0,.08,0,2.1,-.04,.04,hg)}}}();function A(r,i){let s=r.at(i/2,0,4);if(o.edge(s[0],s[2])<9&&!a.blocked(s[0],s[2],.3)&&i>4.4&&!p&&l()<(f?.42:.16)){let e=Math.min(i-.8,6.4),t=(i-e)*l(),a=.5+l()*.5;r.face(n.mural,t,t+e,a,a+e/2,.02,hd(Math.floor(l()*8)))}else if(!p){let a=Math.floor(i/3.4);for(let o=0;o<e.f;o++)for(let e=0;e<a;e++)if(l()<.5){let s=i*(e+.5)/a,c=Y+o*J,u=l()<.3;r.face(n.front,s-(u?.35:.55),s+(u?.35:.55),c+(u?1.5:1),c+2.15,.02,fu(u?U.vent:t===`raw`&&l()<.5?U.empty:U.plain,!u&&b())),u||r.box(n.concrete,s-.7,s+.7,c+2.2,c+2.28,0,.4,pg)}}l()<.5&&r.box(n.concrete,i*.92,i*.92+.1,0,m,.02,.12,hg)}function j(e,t){let r=t*(.3+l()*.3);if(e.face(n.front,r-.45,r+.45,.1,1.95,.02,pu(W.wood)),t>3.4&&e.face(n.front,r+.9,Math.min(t-.2,r+1.7),.95,1.75,.02,fu(U.plain,b())),e.box(n.concrete,0,t,0,.28,0,.5,pg),f&&l()<.6){let r=Math.min(t*.9,3.2);e.face(n.sign,(t-r)/2,(t+r)/2,2,2+r/6.4,.06,tg(Math.floor(l()*64)))}}function M(e,t,r,i,a,o){e.box(n.concrete,t,r,i-.12,i+.05,0,a,pg);let s=(e,t,r,i)=>{let a=(e,t)=>[e[0],e[1]+t,e[2]];o===0?n.railing.quad(e,t,a(t,.95),a(e,.95),r,[0,0,i/.9,1],gg):o===1?n.coat.quad(e,t,a(t,.9),a(e,.9),r,[0,0,1,1],_):n.front.quad(e,t,a(t,.9),a(e,.9),r,hu(o===2?mu.rings:mu.slots),g)},c=Math.max(1,Math.round((r-t)/1.6));for(let n=0;n<c;n++){let o=t+(r-t)*n/c,l=t+(r-t)*(n+1)/c;s(e.at(o,i+.05,a),e.at(l,i+.05,a),[e.n[0],0,e.n[1]],l-o)}if(s(e.at(t,i+.05,0),e.at(t,i+.05,a),[-e.t[0],0,-e.t[1]],a),s(e.at(r,i+.05,a),e.at(r,i+.05,0),[e.t[0],0,e.t[1]],a),o&&e.box(n.coat,t-.03,r+.03,i+.95,i+1.02,a-.08,a+.04,o===1?mg:_),l()<.3){let o=t+.2,s=Math.min(r-.1,o+.9);n.cloth.quad(e.at(o,i+.3,a+.05),e.at(s,i+.3,a+.05),e.at(s,i+1.04,a+.05),e.at(o,i+1.04,a+.05),[e.n[0],0,e.n[1]],[0,0,1,1],u(fg))}}function N(e,t,r,i,a,o,s){e.face(n.front,t-i,t+i,r+a,r+o,.03,fu(s,b()))}function P(e,t,r,i,a){e.box(n.concrete,t-i-.15,t+i+.15,r+a,r+a+.08,0,.45,pg)}function F(e,t,r,i,a){let[o,s]=[t-i-.2,t+i+.2];n.tin.quad(e.at(o,r+a-.12,.62),e.at(s,r+a-.12,.62),e.at(s,r+a+.26,.02),e.at(o,r+a+.26,.02),[e.n[0]*.5,.86,e.n[1]*.5],[0,0,(s-o)*1.2,.5],S)}function ee(e,t,r){e.box(n.concrete,t,t+.7,r+.3,r+.82,.05,.42,mg)}function te(r,i){let a=Math.max(1,Math.floor(i/3)),c=i/a,u=f?l()<.94:l()<(t===`shophouse`?.8:.16),p=+!!u;u?c1(r,n,l,f,o,O&&{...D,...O}):O?.skin(0,i,0,Y+2.27);let h=u&&O?Y+J-.14:0,v=t=>{for(let n=p;n<e.f;n++)for(let e=0;e<a;e++)t(c*(e+.5),Y+n*J,n,e)},S=(t,n,a=.07,o=.16)=>{for(let s=1;s<=e.f;s++)r.box(t,0,i,Y+s*J-o,Y+s*J,0,a,n)},C=(e,i)=>r.face(n.front,e-.58,e+.58,i-.05,i+2.27,.03,pu(t===`old`?W.green:t===`house`?W.grille:W.wood,b()));if(t===`flats`){S(n.concrete,pg),r.box(n.coat,0,i,y-.5,y-.2,0,.04,_);let e=x%2,t=Math.min(c*.9,2.7);v((i,o,s,c)=>{s===0?c===0?C(i,o):N(r,i,o,.7,.9,2.2,U.cage):c%2===e||a===1?(r.face(n.front,i-.55,i+.55,o+.05,o+2.3,.03,pu(l()<.5?W.glass:W.wood,b())),M(r,i-t/2,i+t/2,o,1.1,[1,2,0,3][x])):(N(r,i,o,.72,.85,2.2,x>1?U.glass:U.plain),P(r,i,o,.72,2.26),l()<.22&&ee(r,i+.8,o))});for(let e=0;e<=a;e+=2){let t=Math.min(i-.34,Math.max(0,c*e-.17));r.box(n.coat,t,t+.34,p?Y+J:0,y,0,.1,_)}}else if(t===`shophouse`){if(S(n.coat,_,.1),p<e.f&&M(r,.05,i-.05,Y+Math.max(1,p)*J,1,[0,0,3,2][x]),v((e,t,i,a)=>{i===0?a===0?C(e,t):N(r,e,t,.6,.8,2.2,U.green):i===1?(r.face(n.front,e-.62,e+.62,t+.05,t+2.4,.03,pu(x%2?W.green:W.wood,b())),r.box(n.coat,c*a-.07,c*a+.07,t,t+J-.14,.86,1,mg)):(N(r,e,t,.66,.7,2.25,x%2?U.green:U.red),P(r,e,t,.66,2.32))}),e.f>1&&r.box(n.concrete,0,i,Y+2*J-.12,Y+2*J+.02,0,1.05,pg),ne(r,i),f&&i>4){let e=i*(.5+l()*.4),t=(i-e)*l(),a=Y+J+.12;r.box(n.concrete,t,t+e,a,a+.82,1.02,1.1,hg,2.5,[0,0,1,1]),r.face(n.sign,t,t+e,a,a+.82,1.11,tg(Math.floor(l()*64)))}}else if(t===`old`){S(n.coat,e_,.14,.2),h||r.box(n.coat,0,i,0,.55,0,.05,e_);for(let e=0;e<=a;e++){let t=Math.min(i-.3,Math.max(0,c*e-.15));r.box(n.plaster,t,t+.3,h||.55,m,0,.1,g)}v((e,t,i,o)=>{i===0&&o===Math.floor(a/2)?C(e,t):(N(r,e,t,.66,.6,2.45,x%3?U.green:U.red),r.box(n.coat,e-.8,e+.8,t+2.5,t+2.62,0,.2,e_))}),ne(r,i)}else if(t===`raw`){S(n.concrete,pg,.05,.3);for(let e=0;e<=a;e++){let t=Math.min(i-.28,Math.max(0,c*e-.14));r.box(n.concrete,t,t+.28,h,m,0,.05,pg)}v((e,t,n,i)=>{if(n===0&&i===0){C(e,t);return}let a=l()<.4;N(r,e,t,.62,.9,2.15,a?U.empty:U.plain),a||P(r,e,t,.62,2.2)})}else if(t===`bare`)S(n.concrete,pg),v((e,t,i,a)=>{i===0&&a===0?C(e,t):i&&a%3==x%3?(r.face(n.front,e-.5,e+.5,t+.05,t+2.2,.03,pu(W.wood)),M(r,e-c*.44,e+c*.44,t,.95,0)):(N(r,e,t,.64,.9,2.2,U.plain),P(r,e,t,.64,2.26))});else if(t===`house`){if(r.box(n.coat,0,i,y-.62,y-.12,0,.05,_),e.f>1&&x<3)for(let t=1;t<e.f;t++){let e=Math.max(1,Math.round(i/1.1));for(let a=0;a<e;a++)r.face(n.front,i*a/e,i*(a+1)/e,Y+t*J-.35,Y+t*J+.65,.05,hu(mu.jaali),g)}v((e,t,i,o)=>{i===0&&o===x%a?(r.face(n.front,e-.95,e+.95,t-.05,t+2.35,.03,pu(W.grille,b())),r.box(n.coat,e-1.3,e+1.3,t+2.45,t+2.6,0,1,_),r.box(n.concrete,e-1,e+1,0,Y,0,.8,pg)):(N(r,e,t,.7,.92,2.15,[U.slim,U.cage,U.glass,U.plain][x]),(x%2?P:F)(r,e,t,.7,2.24))})}else if(t===`complex`){v((e,t,i)=>{if(i===0){N(r,e,t,1,.6,2.4,U.glass);return}let a=Math.max(1,Math.round(c/3));for(let i=0;i<a;i++)r.face(n.front,e-c/2+c*i/a,e-c/2+c*(i+1)/a,t,t+J,.06,hu(mu.curtain,b()))});for(let t=1;t<=e.f;t++)r.box(n.coat,0,i,Y+t*J-.22,Y+t*J+.22,0,.14,t===1?_:mg);for(let e of[0,i-.5])r.box(n.coat,e,e+.5,Y+J,y,0,.2,_);if(i>6&&e.f>2){let t=Math.min(i*.6,8),a=(i-t)/2,o=Y+(e.f-1)*J-.6;r.box(n.concrete,a,a+t,o,o+t/2,.1,.28,hg,2.5,[0,0,1,1]),r.face(n.sign,a,a+t,o,o+t/2,.3,rg(Math.floor(l()*ig)))}}if(f&&e.f>2&&l()<.5){let e=Y+J+1.2,a=l()<.5?.35:i-.35,o=ng(Math.floor(l()*8)),s=t===`shophouse`?1.2:.25;for(let[t,i]of[[a+.03,1],[a-.03,-1]]){let[a,c]=i>0?[s+1.3,s]:[s,s+1.3];n.sign.quad(r.at(t,e,a),r.at(t,e,c),r.at(t,e+1.3,c),r.at(t,e+1.3,a),[r.t[0]*i,0,r.t[1]*i],o)}r.box(n.concrete,a-.04,a+.04,e+1.3,e+1.36,0,s+1.35,hg)}if(e.m<16&&e.f>1&&i>8&&d>90&&s.n>0&&l()<.45){let t=Math.min(i-.6,9),a=t/2,o=(i-t)/2,c=y+.9;r.face(n.sign,o,o+t,c,c+a,-.3,rg((e.s+s.n--)%ig));for(let e=0;e<=4;e++)r.box(n.concrete,o+t*e/4-.05,o+t*e/4+.05,m,c+a,-.5,-.36,hg);for(let e of[0,.5,1])r.box(n.concrete,o,o+t,c+a*e-.04,c+a*e+.04,-.46,-.36,hg)}}function ne(e,r){if(r<4)return;let i=t===`old`?_g:_,a=r/2;e.box(n.plaster,a-r*.2,a+r*.2,y,y+.55,-.16,.03,g),e.box(n.coat,a-r*.21,a+r*.21,y+.55,y+.66,-.2,.08,i);for(let t of[.1,a-r*.2,a+r*.2-.5,r-.6])e.box(n.coat,t,t+.5,y,y+.34,-.2,.07,i)}}let n_=2048,r_=(e,t,n,r,i=2)=>[(e+i)/n_,1-(t+r-i)/n_,(e+n-i)/n_,1-(t+i)/n_],i_=(e,t)=>r_(e%8*256,t?256:0,256,256),a_=(e,t)=>r_(e%4*256+(t?1024:0),512,256,512),o_=e=>r_(e%4*512,1024+Math.floor(e/4)*341,512,341),s_=(...e)=>e.map(e=>new I(e)),c_=s_(`#ece6d6`,`#e9dfc3`,`#e6d3a0`,`#cfdcc4`,`#e3b9a4`,`#b9cfd9`,`#d9cdb8`,`#f0ece2`,`#c9b79a`,`#dcc7d0`,`#bcd0c0`,`#e8c98c`),l_=s_(`#b9503a`,`#7c8f9c`,`#d8d2c4`,`#5f8f86`,`#c98f3f`,`#f3efe4`,`#8a4a3a`),u_=new I(`#f4f2ea`),d_=s_(`#3f7fc0`,`#3f7fc0`,`#5d93bd`,`#9c8f80`,`#a8553a`,`#c9ccc8`),f_=new I(`#b4aea3`),p_=new I(`#ffffff`),m_=new I(`#55524c`),h_=new I(`#6d6a66`),g_=s_(`#2f63a8`,`#2f63a8`,`#d9a21b`,`#b2382c`,`#2f8a5b`,`#e6e0d0`),J=3.1,Y=.35;function __(e,t,n){let r={plaster:new G,brick:new G,concrete:new G,facade:new G,sign:new G,railing:new G,cloth:new G,tin:new G,coat:new G,front:new G,mural:new G,names:new G,stand:new G},i=[],a=[],o=[],s={n:2};for(let c of e.buildings){let e=sg(c);e===`plain`?e1(c,r,a,t,n,s,i):e===`civic`?pd(c,r,a,t):e!==`site`&&t_(c,e,r,a,o,t,n,s,i)}return{parts:Object.entries(r).filter(([,e])=>!e.empty).map(([e,t])=>({mat:e,data:t.data(),cast:e!==`railing`&&e!==`mural`&&e!==`names`&&e!==`stand`})),tanks:a,masts:o,shops:i}}function e1(e,t,n,r,i,a,o){let s=e.p.reduce((t,n)=>t+n[0]/e.p.length,0),c=e.p.reduce((t,n)=>t+n[1]/e.p.length,0),l=e.m<22?{rooms:[],fronts:o,shape:e.p,seed:e.s}:void 0,u=eh(s,c)<i1,d=cu(e.s),f=Math.abs(rd(e.p)),p=e.m<22,m=.35+e.f*3.1,h=rd(e.p)>0,g=e.k===`market`||e.f===1&&f<45&&!p&&d()<.45,_=e.k===`ribbon`||e.k===`vents`,v=!p&&!_&&d()<.24,y=_?u_:v?p_:d()<.1?f_:c_[Math.floor(d()*c_.length)],b=_?u_:d()<.5?l_[Math.floor(d()*l_.length)]:y,x=v?t.brick:t.plaster,S=Math.floor(d()*8),C=d()<(p?.5:.35),w=p?.95:.3,T=g?m:m+.9;e.p.forEach((n,o)=>{let s=e.p[(o+1)%e.p.length],c=h?new K(s,n):new K(n,s),v=c.length;if(v<.3)return;let E=e.e.includes(o),D=(e,t,r,i)=>{t>e+.001&&i>r&&c.face(x,e,t,r,i,0,[e/2.5,r/2.5,t/2.5,i/2.5],y,[n[0]+n[1]+e,T-r,n[0]+n[1]+t,T-i])},O=l&&E&&!_&&v>=1.7?2.62:0;if(D(0,v,O,T),g||(x.quad(c.at(v,m,-.14),c.at(0,m,-.14),c.at(0,T,-.14),c.at(v,T,-.14),[-c.n[0],0,-c.n[1]],[0,0,v/2.5,.36],y,[0,.9,v,0]),c.box(t.concrete,-.04,v+.04,T,T+.07,-.18,.05,b)),_&&v>.4&&!(E&&v>5&&e.k===`vents`)){t1(c,t,e,0);return}if(v<1.7)return;let k=c.at(v/2,0,.9);if(!E&&r.blocked(k[0],k[2],.1))return;if(E)for(let n=1;n<=e.f;n++)c.box(t.concrete,0,v,.35+n*3.1-.12,.35+n*3.1+.04,0,.09,b);let A=E&&d()<w;if(A?c1(c,t,d,p,i,O?{...l,skin:D,side:o}:void 0):O&&D(0,v,0,O),_){t1(c,t,e,+!!A);return}if(E&&p&&e.f>1&&v>4&&!C&&d()<.75){let n=d(),r=Math.floor(d()*64),i=v*(.55+d()*.42),a=(v-i)*d();if(c.box(t.concrete,a,a+i,3.43,4.29,0,.13,m_,2.5,[0,0,1,1]),c.face(t.sign,a,a+i,3.43,4.29,.14,tg(r)),n<.5&&e.f>2){let e=Math.min(v*.7,6),n=(v-e)*d(),r=6.85;c.box(t.concrete,n,n+e,r,r+e/2,0,.2,m_,2.5,[0,0,1,1]),c.face(t.sign,n,n+e,r,r+e/2,.21,rg(Math.floor(d()*ig)))}}let j=Math.max(1,Math.floor(v/2.9)),M=v/j;for(let n=+!!A;n<e.f;n++)for(let e=0;e<j;e++){let r=M*(e+.5),i=.35+n*3.1,a=d()<.42;if(!E&&d()<.3)continue;if(n===0&&E&&e===0){c.face(t.facade,r-.55,r+.55,i,i+2.2,.03,a_(S,!1));continue}if(E&&C&&n>0&&(e+S)%3!=0){c.box(t.concrete,r-M/2+.05,r+M/2-.05,i-.1,i+.06,0,1.05,b),c.face(t.facade,r-.6,r+.6,i+.06,i+2.3,.03,a_(S,a));let e=r-M/2+.08,n=r+M/2-.08;c.face(t.railing,e,n,i+.06,i+1,1,[0,0,(n-e)/.9,1],h_);for(let r of[e,n])t.railing.quad(c.at(r,i+.06,0),c.at(r,i+.06,1),c.at(r,i+1,1),c.at(r,i+1,0),[c.t[0],0,c.t[1]],[0,0,1.1,1],h_);d()<.3&&t.cloth.quad(c.at(e+.3,i+.35,1.04),c.at(e+1.2,i+.35,1.04),c.at(e+1.2,i+1.03,1.04),c.at(e+.3,i+1.03,1.04),[c.n[0],0,c.n[1]],[0,0,1,1],g_[Math.floor(d()*6)]);continue}let o=Math.min(.68,M*.36);if(c.face(t.facade,r-o,r+o,i+.9,i+2.2,.03,i_(S,a)),c.box(t.concrete,r-o-.15,r+o+.15,i+2.27,i+2.35,0,.45,b),E&&c.box(t.concrete,r-o-.06,r+o+.06,i+.82,i+.9,0,.12,b),E&&l&&u){for(let e of[-1,1])c.box(t.concrete,r+e*(o+.045)-.045,r+e*(o+.045)+.045,i+.9,i+2.27,0,.13,b);c.box(t.concrete,r-o-.09,r+o+.09,i+2.2,i+2.27,0,.14,b);for(let e of[1.3,1.75])c.box(t.concrete,r-o,r+o,i+e,i+e+.018,.09,.108,m_);for(let e=1;e<6;e++)c.box(t.concrete,r-o+e*o/3-.008,r-o+e*o/3+.008,i+.9,i+2.2,.092,.106,m_)}d()<(p?.16:.04)&&c.box(t.concrete,r+o+.1,r+o+.75,i+.35,i+.85,.05,.4,p_)}if(d()<.6&&c.box(t.concrete,v-.3,v-.2,0,m,.02,.12,m_),E&&p&&e.f>2&&d()<.6){let e=4.05,n=d()<.5?.35:v-.35,r=Math.floor(d()*8),i=ng(r),a=n+.03,o=n-.03;t.sign.quad(c.at(a,e,1.55),c.at(a,e,.25),c.at(a,5.35,.25),c.at(a,5.35,1.55),[c.t[0],0,c.t[1]],i),t.sign.quad(c.at(o,e,.25),c.at(o,e,1.55),c.at(o,5.35,1.55),c.at(o,5.35,.25),[-c.t[0],0,-c.t[1]],i),c.box(t.concrete,n-.04,n+.04,5.35,5.41,0,1.6,m_)}if(E&&e.m<16&&e.f>1&&v>8&&f>90&&a.n>0&&d()<.34){let n=Math.min(v-.6,9),r=n/2,i=(v-n)/2,o=T+.9;c.face(t.sign,i,i+n,o,o+r,-.3,rg((e.s+a.n--)%ig));for(let e=0;e<=4;e++)c.box(t.concrete,i+n*e/4-.05,i+n*e/4+.05,m,o+r,-.5,-.36,m_);for(let e of[0,.5,1])c.box(t.concrete,i,i+n,o+r*e-.04,o+r*e+.04,-.46,-.36,m_)}}),l1(e,t,d,m,g,f,n)}function t1(e,t,n,r){let i=e.length;for(let a=r;a<n.f;a++){let r=.35+a*3.1;if(n.k===`ribbon`){let o=Math.max(1,Math.round(i/1.35)),s=i/o;for(let i=0;i<o;i++)e.face(t.facade,i*s,(i+1)*s,r+.95,r+2.2,.02,i_(2,(n.s>>i+a*3)%3==0));for(let[n,a]of[[2.2,.42],[.83,.16]])e.box(t.concrete,0,i,r+n,r+n+.12,0,a,u_)}else{let n=Math.max(1,Math.floor(i/6.5)),a=i/n;for(let i=0;i<n;i++){let n=i*a+.8,o=(i+1)*a-.8;if(!(o-n<.8)){e.box(t.concrete,n,o,r+1.25,r+2.25,0,.02,m_);for(let i=n;i<o;i+=.3)e.box(t.concrete,i,i+.1,r+1.25,r+2.25,.02,.1,u_);e.box(t.concrete,n-.1,o+.1,r+2.25,r+2.35,0,.3,u_)}}}}}function n1(e,t,n,r,i){for(let a=r;a>.55;a-=.15)if([-n,0,n].every(n=>{let[r,,o]=e.at(t+n,0,a);return i.edge(r,o)>.15}))return a;return 0}function r1(e,t,n,r,i,a,o){let s=Math.max(6,Math.round(r*2/.27)),c=r*2/s,l=a.clone().lerp(u_,.72),u=o%3>0,d=[t.n[0]*.3,.95,t.n[1]*.3];for(let o=0;o<s;o++){let s=n-r+o*c,f=s+c,p=u&&o%2?l:a,m=(s+f)/2,h=i+.012;e.quad(t.at(s,2.3,i),t.at(f,2.3,i),t.at(f,2.68,.1),t.at(s,2.68,.1),d,[0,0,1,1],p),e.quad(t.at(s,2.17,h),t.at(f,2.17,h),t.at(f,2.3,i),t.at(s,2.3,i),[t.n[0],0,t.n[1]],[0,0,1,1],p),e.quad(t.at(s,2.17,h),t.at(m-c*.16,2.09,h),t.at(m+c*.16,2.09,h),t.at(f,2.17,h),[t.n[0],0,t.n[1]],[0,0,1,1],p)}for(let o of[-1,1]){let s=n+o*r;e.quad(t.at(s,2.17,i),t.at(s,2.3,i),t.at(s,2.68,.1),t.at(s,2.36,.1),[t.t[0]*o,0,t.t[1]*o],[0,0,1,1],a)}}let i1=260,a1=(e,t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r};function o1(e,t,n,{shape:r,rooms:i}){for(let a=2.3;a>.65;a-=.2){if(![-1,0,1].flatMap(r=>[.15,.5,1].map(i=>e.at(t+r*(n+.05),0,-(a+.12)*i))).every(([e,,t])=>a1(r,e,t)))continue;let[o,,s]=e.at(t,0,-a/2),c={c:[o,s],t:e.t,a:n,b:a/2};if(!i.some(e=>s1(c,e)))return i.push(c),a}return 0}let s1=(e,t)=>{for(let n of[e,t])for(let[r,i]of[n.t,[-n.t[1],n.t[0]]]){let n=Math.abs((t.c[0]-e.c[0])*r+(t.c[1]-e.c[1])*i),a=e=>Math.abs(e.t[0]*r+e.t[1]*i)*e.a+Math.abs(-e.t[1]*r+e.t[0]*i)*e.b;if(n>a(e)+a(t)-.02)return!1}return!0};function c1(e,t,n,r,i,a){let o=Math.max(1,Math.floor(e.length/3.3)),s=e.length/o;for(let c=0;c<o;c++){let o=s*(c+.5),l=Math.min(s/2-.12,1.75),u=n()<(r?.68:.5),d=Math.floor(n()*7),f=a&&u?o1(e,o,l,a):0,p=a?a.seed*31+a.side*977+c*131+7:0,m=!a||u&&!f;if(m&&e.face(t.facade,o-l,o+l,.24999999999999997,2.62,.04,o_(u?5+d:d%5)),a){let n=2.62;if(m?a.skin(s*c,s*(c+1),0,n):(a.skin(s*c,o-l,0,n),a.skin(o+l,s*(c+1),0,n),a.skin(o-l,o+l,0,.35)),!m){let[r,,i]=e.at(o,0,0);e.face(t.stand,o-l,o+l,.35,n,-.05,o_(u?5+d:d%5),void 0,[r,i,r,i])}}for(let n of[-1,1])e.box(t.concrete,o+n*(l+.06)-.09,o+n*(l+.06)+.09,0,2.7,0,.16,f_);let h=-1;if(n()<.88){let r=h=eg(u?d:void 0,n()),i=Math.min(.85,2*l/5),s=a?.3:.17;if(e.box(t.concrete,o-l,o+l,2.72,2.72+i,0,s,m_,2.5,[0,0,1,1]),e.face(t.sign,o-l,o+l,2.72,2.72+i,s+.01,tg(r)),a)for(let[n,r,a,c]of[[o-l-.03,o+l+.03,2.69,2.72],[o-l-.03,o+l+.03,2.72+i,2.75+i]])e.box(t.concrete,n,r,a,c,0,s+.05,h_)}if(a&&!m){let[t,,n]=e.at(0,0,0),[r,,s]=e.at(e.length,0,0);a.fronts.push({a:[t,n],b:[r,s],u:o,half:l,floor:.35,deep:f,sign:h<0?eg(d,.5):h,shutter:d%5,seed:p,step:[-l,0,l].every(t=>{let[n,,r]=e.at(o+t,0,.45);return i.edge(n,r)>.1})})}let g=n1(e,o,l,1.2+n()*.7,i);if(n()<.42&&g){let r=g_[Math.floor(n()*g_.length)],i=n()<.4?t.tin:t.cloth;if(a&&i===t.cloth){r1(t.cloth,e,o,l,g,r,p);for(let n of[-1,1]){let r=o+n*(l-.05);e.box(t.concrete,r-.022,r+.022,0,2.3,g-.05,g-.006,m_),e.box(t.concrete,r-.015,r+.015,2.24,2.27,0,g-.05,m_)}continue}i.quad(e.at(o-l,2.3,g),e.at(o+l,2.3,g),e.at(o+l,2.68,.1),e.at(o-l,2.68,.1),[e.n[0]*.3,.95,e.n[1]*.3],[0,0,l,.6],i===t.tin?p_:r),i===t.cloth&&i.quad(e.at(o-l,2.08,g),e.at(o+l,2.08,g),e.at(o+l,2.3,g),e.at(o-l,2.3,g),[e.n[0],0,e.n[1]],[0,0,1,1],r);for(let n of[-1,1])e.box(t.concrete,o+n*(l-.05)-.025,o+n*(l-.05)+.025,0,2.3,g-.05,g,m_)}}}function l1(e,t,n,r,i,a,o){let s=rc.triangulateShape(e.p.map(([e,t])=>new k(e,t)),[]);if(i){t.tin.flat(e.p,s,r+.06,1.6,e.k===`market`?d_[Math.floor(n()*d_.length)]:void 0);return}t.concrete.flat(e.p,s,r,3);let c=0,l=0;for(let[t,n]of e.p)c+=t/e.p.length,l+=n/e.p.length;if(!((t,n)=>{let r=!1;for(let i=0,a=e.p.length-1;i<e.p.length;a=i++){let[o,s]=e.p[i],[c,l]=e.p[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r})(c,l))return;let[u,d]=e.p,f=Math.hypot(d[0]-u[0],d[1]-u[1])||1,p=[(d[0]-u[0])/f,(d[1]-u[1])/f];if(a>48&&n()<.7){let e=new K([c-p[0]*1.4,l-p[1]*1.4],[c+p[0]*1.4,l+p[1]*1.4],r);e.box(t.plaster,0,2.8,0,2.3,-1.3,1.3,f_),e.box(t.concrete,-.2,3,2.3,2.42,-1.5,1.5,f_),e.face(t.facade,1,1.9,.05,2,1.32,a_(Math.floor(n()*4),!1)),n()<.75&&o.push({x:c,y:r+2.42,z:l,s:.85+n()*.35})}else n()<.5&&o.push({x:c,y:r,z:l,s:.8+n()*.3});if(n()<.28)for(let[n,i]of e.p){let e=.5/(Math.hypot(c-n,l-i)||1),a=[n+(c-n)*e-p[0]*.13,i+(l-i)*e-p[1]*.13],o=new K(a,[a[0]+p[0]*.26,a[1]+p[1]*.26],r);o.box(t.concrete,0,.26,0,1.5,-.13,.13,f_),o.box(t.concrete,.04,.07,1.5,2.3,-.08,-.05,m_),o.box(t.concrete,.19,.22,1.5,2.2,.05,.08,m_)}}let u1=[`coat`,`concrete`,`plaster`,`pavers`,`front`,`names`,`neon`,`tin`,`railing`,`grass`,`water`,`sheet`,`jet`,`line`,`facade`],X=e=>new I(e);var d1=class{tiles;grid;roads;f=Object.fromEntries(u1.map(e=>[e,new G]));solid=[];glow=[];plants=[];floors=[];tall=[];folk=[];strollers=[];r;claims=[];boxes=[];walls=[];constructor(e,t,n,r){this.tiles=e,this.grid=t,this.roads=n,this.r=cu(r)}claim(e,t,n){this.claims.push([e,t,n])}claimBox(e,t,n,r,i){this.boxes.push([e,t,n,r,i])}block(...e){this.walls.push([e]),this.grid.add(e)}post(e,t,n=.15){this.block([e-n,t-n],[e+n,t-n],[e+n,t+n],[e-n,t+n])}blockBox(e,t,n,r,i){this.block(...[[t,r],[n,r],[n,i],[t,i]].map(([t,n])=>{let r=e.at(t,0,n);return[r[0],r[2]]}))}floor(e,t,n,r,i,a){this.floors.push([a,[[[t,r],[n,r],[n,i],[t,i]].map(([t,n])=>{let r=e.at(t,0,n);return[r[0],r[2]]})]])}open(e,t,n=.4,r=.3){return this.roads.edge(e,t)>r&&!this.grid.blocked(e,t,n)}name(e,t,n,r,i,a,o=`names`,s){let c=i/od(t);return s&&e.box(this.f.coat,n-.06,n+i+.06,r-.06,r+c+.06,a-.14,a-.015,s),e.face(this.f[o],n,n+i,r,r+c,a,ad(t)),c}rod(e,t,n,r,i=6){let a=new j(t[0]-e[0],t[1]-e[1],t[2]-e[2]),o=new pi(n,n,a.length(),i,1).applyQuaternion(new A().setFromUnitVectors(new j(0,1,0),a.clone().normalize()));this.solid.push(q(o,r,[(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2]))}hoarding(e,t,n,r,i=4){let a=r/2,o=Math.cos(n),s=-Math.sin(n),c=[-s,o];this.claim(e,t,1.4);for(let n of[-.32,.32])this.post(e+c[0]*r*n,t+c[1]*r*n,.12),this.rod([e+c[0]*r*n,0,t+c[1]*r*n],[e+c[0]*r*n,i+a,t+c[1]*r*n],.09,`#5c5f61`);for(let n of[1,-1]){let l=[e-c[0]*r*n/2+o*.12*n,t-c[1]*r*n/2+s*.12*n];new K([e+c[0]*r*n/2+o*.12*n,t+c[1]*r*n/2+s*.12*n],l).face(this.f.sheet,0,r,i,i+a,0,_d(18+Math.floor(this.r()*13)))}new K([e-c[0]*r/2,t-c[1]*r/2],[e+c[0]*r/2,t+c[1]*r/2]).box(this.f.coat,-.06,r+.06,i-.06,i+a+.06,-.09,.09,X(`#7f8385`))}lamp(e,t,n,r=0){let i=Math.cos(r),a=-Math.sin(r);this.rod([e,0,t],[e,n,t],.075,`#8d9294`,8),this.rod([e,n-.15,t],[e+i*.7,n+.05,t+a*.7],.035,`#8d9294`,5),this.glow.push(q(cf(.5,.06,.26),`#ffffff`).rotateY(r).translate(e+i*.85,n+.03,t+a*.85)),this.post(e,t,.13),this.claim(e,t,.8)}jet(e,t,n,r,i,a=.16){for(let o=0;o<6;o++){let s=o/6*6.283+this.r(),c=Math.cos(s),l=Math.sin(s),u=(o,s)=>{let u=i*o*o,d=r*(1-(1.42*o-.42)**2)*(o>0?1:.82);return[e+c*u-l*s*a*(.5+o),t+Math.max(0,d),n+l*u+c*s*a*(.5+o)]};for(let e=0;e<8;e++){let t=e/8,n=(e+1)/8;this.f.jet.quad(u(t,-1),u(t,1),u(n,1),u(n,-1),[c,.4,l],[0,t*1.6,1,n*1.6])}}}person(e,t,n,r,i,a){let o=e.at(t,0,n);this.folk.push({x:o[0],y:r,z:o[2],a:i,pose:a,...fh(this.r,a)})}stroll(e,t,n,r,i){let a=e.at(t,0,r),o=e.at(n,0,r),s=Math.abs(n-t);this.strollers.push({path:[[a[0],a[2]],[o[0],o[2]]],length:s,at:this.r()*s*2,speed:.95+this.r()*.4,side:(this.r()-.5)*.8,y:i,s:.94+this.r()*.1,...fh(this.r,`walk`)})}hedge(e,t,n,r,i,a){e.box(this.f.grass,t,n,0,a,r,i,X(`#330000`).setRGB(0,0,1)),this.blockBox(e,t,n,r,i)}rail(e,t,n,r,i,a,o,s=!0){e.face(this.f.railing,t,n,i,i+a,r,[0,0,(n-t)/.8,1],o);for(let s=t;s<=n+.01;s+=Math.max(1,(n-t)/Math.max(1,Math.round((n-t)/2.4))))e.box(this.f.coat,s-.04,s+.04,0,i+a+.06,r-.04,r+.04,o);s&&this.blockBox(e,t,n,r-.08,r+.08)}done(e=[]){let t=(e,t)=>this.claims.some(([n,r,i])=>Math.hypot(n-e,r-t)<i+.6)||this.boxes.some(([n,r,i,a,o])=>{let s=e-n.a[0],c=t-n.a[1],l=s*n.t[0]+c*n.t[1],u=s*n.n[0]+c*n.n[1];return l>r&&l<i&&u>a&&u<o}),n=new globalThis.Set([`railing`,`water`,`line`,`names`,`neon`,`grass`,`jet`,`sheet`]),r=u1.filter(e=>!this.f[e].empty).map(e=>({mat:e,data:this.f[e].data(),cast:!n.has(e),far:!0}));return this.solid.length&&r.push({mat:`metal`,data:nd(df(this.solid)),cast:!0,far:!0}),this.glow.length&&r.push({mat:`bulbs`,data:nd(df(this.glow)),cast:!1,far:!0}),{parts:r,bushes:this.plants,keep:t,walls:[...this.walls,...e],floors:this.floors,tall:this.tall,folk:this.folk,strollers:this.strollers}}};let f1=[],p1={foara:[[-8.9,8.4],[13,5.1]],college:[[-843.4,-170],[-835.2,-170]],museum:[[155.2,299.6],[148.2,316.8]]},m1=X(`#c2261b`),h1=X(`#f3e4bb`),g1=X(`#1c1a1b`),_1=X(`#2a2420`),e0=X(`#f4f2ea`),t0=X(`#9b978d`),n0=X(`#8f979b`),r0=X(`#2a3aa0`),i0=X(`#5a2a22`),Z=new K([-1369.81,-1681.88],[-1369.81-.348*180,-1850.63]),Q=(e,t)=>{let n=Z.at(e,0,t);return[n[0],n[2]]},a0=[88,98],o0=[-20.8,-25.4,-39.3,-43,-56.3,-60.9,-75.1];function s0(e,t,n,r){let{f:i}=e,a=X(`#ecd08a`),o=X(`#7d1f22`),s=X(`#a9aaa6`),c=new K([Z.at(180,0,t)[0],Z.at(180,0,t)[2]],[Z.at(0,0,t)[0],Z.at(0,0,t)[2]]);for(let l=0;l<=r;l++){let u=n+l*22.400000000000002,d=u+21.6,f=l===r,p=f?X(`#c8381f`):a;Z.box(i.coat,u,d,1.15,3.75,t-1.38,t+1.38,p),Z.box(i.coat,u,d,3.75,4.05,t-1.15,t+1.15,s),Z.box(i.coat,u+.2,d-.2,4.05,4.2,t-.7,t+.7,s),Z.box(i.coat,u+.6,d-.6,.75,1.15,t-1.2,t+1.2,g1);for(let[e,n]of[[Z,u],[c,180-d]]){let r=e===Z?t+1.4:1.4;if(e.face(i.coat,n,n+21.6,1.5,1.75,r,[0,0,1,1],f?e0:o),f)for(let t of[.7,19.1])e.face(i.front,n+t,n+t+1.8,2.5,3.5,r,fu(U.glass,!0));else{for(let t of[0,19.200000000000003])e.face(i.coat,n+t,n+t+2.4,1.15,3.75,r,[0,0,1,1],o);for(let t of[.5,20.150000000000002])e.face(i.front,n+t,n+t+.95,1.2,3.5,r+.01,pu(W.glass));for(let t=2.9;t<18.200000000000003;t+=1.62)e.face(i.front,n+t,n+t+1.05,2.3,3.2,r+.01,fu(U.vent))}}for(let n of[2.6,19])for(let r of[-1.3,1.3])for(let i of[-.72,.72])e.solid.push(q(new pi(.46,.46,.14,12),`#2b2725`,[0,0,0],[Math.PI/2,0,0]).rotateY(-Math.atan2(Z.t[1],Z.t[0])).translate(...Z.at(u+n+r,.92,t+i)))}e.blockBox(Z,n,n+(r+1)*22.400000000000002,t-1.4,t+1.4);let l=n+(r+1)*22.400000000000002;e.tall.push([Q(n,t-1.4),Q(l,t-1.4),Q(l,t+1.4),Q(n,t+1.4)])}let c0=[1.9,2.1];function l0(e,t,n,r,i){let a=Math.cos(r),o=-Math.sin(r),s=X(`#4b3524`),c=X(`#7a5a3a`),l=e=>({w:.72*(1-Math.abs(e)**2.6),up:.42+.5*Math.abs(e)**2.4}),u=(e,r,i)=>[t+a*e*4.2-o*r,-1.5+i,n+o*e*4.2+a*r],d=(t,n,r,i,a,o)=>{let s=r.map((e,n)=>e-t[n]),c=i.map((e,t)=>e-n[t]);(s[1]*c[2]-s[2]*c[1])*a[0]+(s[2]*c[0]-s[0]*c[2])*a[1]+(s[0]*c[1]-s[1]*c[0])*a[2]>0?e.f.coat.quad(t,n,r,i,a,[0,0,1,1],o):e.f.coat.quad(n,t,i,r,a,[0,0,1,1],o)};for(let e=0;e<12;e++){let t=e/12*2-1,n=(e+1)/12*2-1,r=l(t),i=l(n);for(let e of[1,-1]){let l=u(t,e*r.w*.45,0),f=u(n,e*i.w*.45,0),p=u(n,e*i.w,i.up),m=u(t,e*r.w,r.up);d(l,f,p,m,[-o*e,.2,a*e],s),d(l,f,p,m,[o*e,.3,-a*e],c)}d(u(t,r.w*.7,.2),u(n,i.w*.7,.2),u(n,-i.w*.7,.2),u(t,-r.w*.7,.2),[0,1,0],c)}if(i)for(let e=0;e<7;e++){let t=e/7*Math.PI,n=(e+1)/7*Math.PI,r=(e,t)=>u(t,Math.cos(e)*.7,.4+Math.sin(e)*.95);d(r(t,.36),r(t,-.36),r(n,-.36),r(n,.36),[-o*Math.cos((t+n)/2),Math.sin((t+n)/2),a*Math.cos((t+n)/2)],X(e%2?`#a58a58`:`#957a4a`)),d(r(n,.35),r(n,-.35),r(t,-.35),r(t,.35),[0,-1,0],X(`#5a4a32`))}e.rod(u(.95,.1,.8),u(1.05,.2,3.4),.025,`#8a7347`,5)}let u0=[{id:`rathbari`,home:`-4_-2`,at:[-914.5,-360],reach:270,make:(e,t,n)=>{t.log=[];let r=oh(e,t,n),i=t.log;return t.log=void 0,{parts:r.parts.map(e=>({...e,far:!0})),bushes:r.bushes,keep:r.keep,walls:i,floors:[],tall:[]}}},{id:`station`,home:`-6_-8`,at:Q(98,5),reach:190,path:[Q(93,11.2),Q(93,4),Q(93,-5),Q(93,-13.5)],make:function(e,t,n){let r=new d1(e,t,n,1862),{f:i}=r,a=r.r,o=()=>a()<.5,s=-9.8,c=(e,t,n,r)=>{let s=Math.round((t-e)/3.6),c=(t-e)/s,l=r/2;Z.face(i.coat,e,t,0,r,n,[0,0,1,1],h1),Z.box(i.coat,e,t,r,r+.95,n-.2,n+.12,m1),Z.box(i.coat,e,t,0,.5,n,n+.1,g1);for(let t=0;t<s;t++){let r=e+c*(t+.5);for(let e of[.55,l+.25])Z.face(i.front,r-1.5,r+1.5,e,e+3,n+.02,gu(o()));a()<.3&&Z.box(i.coat,r+.6,r+1.35,l+.5,l+1.05,n,n+.38,e0)}for(let a=0;a<=s;a++){let o=Math.min(t-.34,e+c*a);Z.box(i.coat,o,o+.34,0,r,n,n+.42,m1)}Z.box(i.coat,e,t,l-.1,l+.24,n,n+.3,m1)},l=(e,t,n,r,a)=>{for(let[o,s]of[[e,-1],[t,1]]){let e=Z.at(o,0,s<0?n:r),t=Z.at(o,0,s<0?r:n),c=new K([e[0],e[2]],[t[0],t[2]]);c.face(i.coat,0,c.length,0,a+.9,0,[0,0,1,1],h1)}i.concrete.quad(Z.at(e,a,r),Z.at(t,a,r),Z.at(t,a,n),Z.at(e,a,n),[0,1,0],[0,0,(t-e)/3,(r-n)/3],e0)},u=[0,80.3,0],d=[116.3,180,4.9];c(...u,8),c(...d,8.6),l(0,80.3,s,0,8),l(116.3,180,s,4.9,8.6),l(80.3,116.3,s,5.4,9.6);let f=80.3,p=116.3,m=4.35,h=[101.5,116.3];Z.face(i.coat,f,p,m,9.6,4.300000000000001,[0,0,1,1],h1),i.coat.quad(Z.at(f,m,s),Z.at(p,m,s),Z.at(p,m,5.4),Z.at(f,m,5.4),[0,-1,0],[0,0,1,1],h1);for(let e=0;e<10;e++){let t=f+3.6*e,n=t+1.8;Z.box(i.coat,t+.36,t+3.6,m,6.35,4.300000000000001,5.4,h1),Z.face(i.front,n-1.1,n+1.1,6.449999999999999,7.85,4.32,gu(o()))}for(let e=0;e<=10;e++){let t=Math.min(115.94,f+3.6*e),n=t>a0[0]-.5&&t<a0[1]-.2;Z.box(i.coat,t,t+.36,n?m:2.5,7.699999999999999,4.300000000000001,5.8500000000000005,m1),n||(Z.box(i.coat,t-.12,t+.48,0,2.5,4.300000000000001,5.8500000000000005,g1),r.blockBox(Z,t-.12,t+.48,4.300000000000001,5.8500000000000005))}let g=7.699999999999999,_=6.8500000000000005;i.coat.quad(Z.at(78.3,g,5.9),Z.at(117.3,g,5.9),Z.at(117.3,8.2,_),Z.at(78.3,8.2,_),[Z.n[0]*.5,-.8,Z.n[1]*.5],[0,0,1,1],m1),Z.box(i.coat,78.3,117.3,8.2,10.2,5.2,_,m1),Z.box(i.coat,78.25,117.35,10.2,10.299999999999999,5.1000000000000005,6.91,X(`#8e1a12`)),r.name(Z,`townEn`,79.3,8.319999999999999,12,6.880000000000001),r.name(Z,`townBn`,92.5,8.319999999999999,12,6.880000000000001),Z.face(i.names,109.89999999999999,111.89999999999999,8.25,10.149999999999999,6.890000000000001,ad(`emblem`));for(let[e,t,n]of[[`neonHi`,88.8,11.1],[`neonEn`,97.4,11.1],[`neonBn`,93.1,13.049999999999999]])r.name(Z,e,t,n,7.8,5,`neon`);for(let e of[88.8,93,97,101.1,105.2])r.rod(Z.at(e,9.6,4.800000000000001),Z.at(e,11.1+(Math.abs(e-97)<5?3.9:1.9),4.800000000000001),.05,`#6d3029`);for(let e of[11.049999999999999,13])r.rod(Z.at(88.7,e,4.800000000000001),Z.at(105.3,e,4.800000000000001),.04,`#6d3029`);for(let e of[83.5,112.4]){r.name(Z,`time`,e,11.4,3,5.6000000000000005,`neon`,g1),Z.box(i.coat,e-.3,e+3.3,12.65,12.75,4.6000000000000005,6,t0);for(let t of[.2,2.8])r.rod(Z.at(e+t,9.6,5.300000000000001),Z.at(e+t,12.6,5.300000000000001),.05,`#4c4f52`)}Z.box(i.coat,h[0]-1.5,h[1]+1.2,4.5,5.35,5.4,11.600000000000001,m1);for(let e=h[0]+4;e<h[1]-3;e+=2)Z.face(i.front,e,e+2,5.5,7.4,5.9,hu(mu.rings),h1);for(let e of[h[0]+.2,h[1]-.9])Z.box(i.coat,e,e+.7,0,4.5,7.2,7.9,X(`#4a3029`)),r.blockBox(Z,e,e+.7,7.2,7.9);for(let e=0;e<4;e++)r.glow.push(q(cf(1.3,.05,.12),`#ffffff`).rotateY(-Math.atan2(Z.t[1],Z.t[0])).translate(...Z.at(h[0]+2+e*3.4,4.46,8.4)));for(let[e,t]of[[7.300000000000001,.2],[6.800000000000001,.4]])Z.box(i.concrete,80.8,116,t-.2,t,5.4,e,t0),r.floor(Z,80.8,116,4.2,e,t);i.concrete.quad(Z.at(f,.6,6.300000000000001),Z.at(p,.6,6.300000000000001),Z.at(p,.6,s),Z.at(f,.6,s),[0,1,0],[0,0,12,5],X(`#cfc9bd`)),Z.box(i.concrete,80.8,116,.4,.6,5.9,6.300000000000001,t0),r.floor(Z,f,p,-10.100000000000001,6.300000000000001,.6);for(let[e,t,n]of[[f,a0[0],1],[a0[1],p,-1]]){let a=n>0?t:e,c=Z.at(a,0,n>0?3.4000000000000004:s),l=Z.at(a,0,n>0?s:3.4000000000000004),u=new K([c[0],c[2]],[l[0],l[2]]);u.face(i.coat,0,u.length,.6,m,0,[0,0,1,1],h1),u.box(i.coat,0,u.length,.6,1.7,0,.05,g1);for(let e=0;e<3;e++)u.face(i.front,1.5+e*3.4,3.7+e*3.4,1.7,3.2,.06,fu(U.glass,!0));Z.face(i.coat,e,t,.6,m,3.4000000000000004,[0,0,1,1],X(`#d9c99b`));for(let n=e+1;n<t-1.6;n+=2.6)Z.face(i.front,n,n+1.5,.6,3.6,3.4200000000000004,pu(W.glass,o()));r.blockBox(Z,e,t,s,3.4000000000000004)}for(let e of[1,-4.5])for(let t of[a0[0]+1.4,a0[1]-2.7])r.glow.push(q(cf(1.3,.05,.12),`#ffffff`).rotateY(-Math.atan2(Z.t[1],Z.t[0])).translate(...Z.at(t+.6,4.3,e)));r.blockBox(Z,u[0],u[1],s,.42),r.blockBox(Z,d[0],d[1],s,d[2]+.42);for(let[e,t,n]of[[0,a0[0],0],[a0[1],180,4.9]])r.tall.push([[e,s],[t,s],[t,n],[e,n]].map(([e,t])=>Q(e,t)));let v=new K(Q(180,s),Q(0,s));for(let[e,t]of[[0,180-a0[1]],[180-a0[0],180]]){v.face(i.coat,e,t,0,8.9,0,[0,0,1,1],h1),v.box(i.coat,e,t,8,8.95,-.1,.12,m1),v.box(i.coat,e,t,.85,1.9,0,.06,X(`#7a2a22`));for(let n=e+2;n<t-2.4;n+=4.6)v.face(i.front,n,n+1.6,.86,3.9,.07,pu(a()<.5?W.wood:W.grille,o()))}for(let e of a0)Z.box(i.coat,e-.3,e+.3,.6,m,-9.850000000000001,-9.3,m1);Z.face(i.coat,a0[0],a0[1],m,8.9,s,[0,0,1,1],h1),v.face(i.coat,180-a0[1],180-a0[0],m,8.95,0,[0,0,1,1],h1);let y=[[-18.4,-9.9],[-36.7,-26.8],[-54,-45.6],[-72.5,-62.9]];y.forEach(([e,t],n)=>{let a=(e+t)/2,o=(t-e)/2-.5;for(let s=24;s<=168;s+=9){let c=n?a:e+2.4;Z.box(i.coat,s-.13,s+.13,.85,4.9,c-.13,c+.13,n%2?X(`#2f5fa8`):X(`#8a2a22`)),Z.box(i.coat,s-.06,s+.06,4.7,4.88,n?a-o:e+.4,n?a+o:t,n0),r.blockBox(Z,s-.15,s+.15,c-.15,c+.15),s%2&&r.glow.push(q(cf(1.3,.05,.12),`#ffffff`).rotateY(-Math.atan2(Z.t[1],Z.t[0])).translate(...Z.at(s+4.5,4.62,c)))}let c=(e,t,n,r)=>{for(let a=20;a<172;a+=19)i.tin.quad(Z.at(a,t,e),Z.at(a+19,t,e),Z.at(a+19,r,n),Z.at(a,r,n),[0,1,0],[0,0,12,Math.abs(n-e)/1.6],X(`#c4c8c8`))};n?(c(a,4.9,a+o,5.5),c(a-o,5.5,a,4.9)):c(e+.4,5.3,t,4.8);for(let e=32;e<165;e+=18){let t=a+(n?1.6:.4);Z.box(i.coat,e,e+2,1.26,1.32,t,t+.5,n0),Z.box(i.coat,e,e+2,1.55,1.85,t-.04,t,n0);for(let n of[.2,1.7])Z.box(i.coat,e+n,e+n+.08,.85,1.28,t+.1,t+.4,n0);r.blockBox(Z,e,e+2,t-.05,t+.5)}for(let e of[8,176]){for(let[t,n]of[[Z,e],[v,180-e-3.6]]){let e=t===Z?a+.09:-(a-s)+.09;r.name(t,`platform`,n,1.75,3.6,e)}Z.box(i.coat,e-.24,e+3.6+.24,1.7,3.6,a-.07,a+.07,g1);for(let t of[e-.12,e+3.6+.12])Z.box(i.coat,t-.16,t+.16,1.5,3.75,a-.16,a+.16,X(`#f2b807`)),Z.box(i.coat,t-.16,t+.16,.85,1.5,a-.16,a+.16,g1);r.blockBox(Z,e-.3,e+3.6+.3,a-.2,a+.2)}});let b=Math.atan2(-Z.n[1],Z.n[0]);y.slice(0,3).forEach(([e,n],i)=>{let o=(e+n)/2,s=[34,22,12][i];for(let e=32;e<165;e+=18)for(let t of[.45,1.45])a()<[.75,.5,.3][i]&&r.person(Z,e+t,o+(i?1.6:.4)+.22,.82,b,`sit`);for(let i=0;i<s;i++){let i=26+a()*138,o=a()<.5,s=o?e+.9+a()*.8:e+1.4+a()*(n-e-2.6);if(Math.abs((i-24)%9)<.5||i>50&&i<58)continue;let c=Z.at(i,0,s);t.blocked(c[0],c[2],.3)||(a()<.3?(r.person(Z,i,s,.85,Z.t[0]<0?b+Math.PI/2:0,`talk`),r.person(Z,i+.85,s+.1,.85,b-Math.PI/2,`talk`)):r.person(Z,i,s,.85,o?b+Math.PI+(a()-.5):a()*6.28,`stand`))}for(let t=0;t<[9,6,3][i];t++)r.stroll(Z,27+a()*20,120+a()*44,e+(i?1.7:3.9)+a()*.5,.85)});for(let e=0;e<9;e++)r.person(Z,a0[0]+.7+a()*8.6,-8+a()*9,.6,a()*6.28,a()<.3?`talk`:`stand`);for(let e=0;e<4;e++)r.stroll(Z,84,113,12.4+e*.25,.03);for(let e of[44,47.2]){Z.box(i.coat,e-.08,e+.08,6.1,6.3,-74,-11,X(`#5f6f7a`)),Z.box(i.coat,e-.06,e+.06,7.5,7.62,-74,-11,X(`#5f6f7a`));for(let t=-74;t<-11.5;t+=2.1)r.rod(Z.at(e,6.2,t),Z.at(e,7.55,t+2.1),.04,`#5f6f7a`,4)}i.concrete.quad(Z.at(44,6.25,-11),Z.at(47.2,6.25,-11),Z.at(47.2,6.25,-74),Z.at(44,6.25,-74),[0,1,0],[0,0,1,20],t0),i.concrete.quad(Z.at(47.2,6.08,-11),Z.at(44,6.08,-11),Z.at(44,6.08,-74),Z.at(47.2,6.08,-74),[0,-1,0],[0,0,1,20],t0);for(let e=0;e<1;e++)i.tin.quad(Z.at(43.6,8.7,-10.5),Z.at(47.6,8.7,-10.5),Z.at(47.6,8.7,-74.5),Z.at(43.6,8.7,-74.5),[0,1,0],[0,0,2.5,40],X(`#6f95b8`));for(let[e,t]of y){let n=(e+t)/2;for(let e of[44.1,47.1])Z.box(i.coat,e-.14,e+.14,.85,8.7,n-.14,n+.14,X(`#5f6f7a`)),r.blockBox(Z,e-.16,e+.16,n-.16,n+.16);for(let e=0;e<18;e++)Z.box(i.concrete,47.2+e*.52,47.76+e*.52,5.95-e*.29,6.2-e*.29,n-1.1,n+1.1,t0);r.blockBox(Z,52.4,56.7,n-1.15,n+1.15);for(let e of[1.25,1.75])Z.box(i.coat,56.72,56.8,e,e+.12,n-1.2,n+1.2,e<1.5?m1:e0);for(let e of[-1.2,1.12])Z.box(i.coat,56.7,56.82,.85,1.95,n+e,n+e+.08,n0)}let x=e.flatMap(e=>e.rail),S=(e,t)=>{for(let n=0;n<24;n++)for(let r of[1,-1]){let i=Z.at(e,0,t+r*n*.3);if(lu(x,i[0],i[2])>2.5)return t+r*n*.3}return t};for(let e=-52;e<235;e+=41){let t=S(e,-19.6),n=S(e,-78);for(let i of[t,n]){for(let t of[-.22,.22])r.rod(Z.at(e+t,0,i),Z.at(e+t,8,i),.05,`#a9adad`,4);for(let t=.6;t<7.6;t+=.9)r.rod(Z.at(e-.22,t,i),Z.at(e+.22,t+.7,i),.025,`#a9adad`,4);r.blockBox(Z,e-.28,e+.28,i-.1,i+.1)}for(let i of[7.5,8])r.rod(Z.at(e,i,t),Z.at(e,i,n),.05,`#a9adad`,4);for(let t of o0)r.rod(Z.at(e,7.5,t),Z.at(e,5.9,t),.03,`#a9adad`,4)}for(let e of o0)for(let t of[5.75,6.6])Z.box(i.coat,-52,235,t,t+.025,e-.012,e+.012,_1);s0(r,-79.8,-34,9);for(let e=62;e<150;e+=15){let t=e,n=e+12.4,o=14.4,s=23.1;if(![[t,o],[n,o],[t,s],[n,s],[(t+n)/2,18.75]].every(([e,t])=>r.open(...Q(e,t),.5,.35)))continue;i.grass.quad(Z.at(t,.14,s),Z.at(n,.14,s),Z.at(n,.14,o),Z.at(t,.14,o),[0,1,0],[0,0,3,2],X(`#330000`).setRGB(.2,1,1));let c=[Q(t,s),Q(n,s),Q(n,o),Q(t,o)];c.forEach((e,t)=>{let n=new K(e,c[(t+1)%4]),r=Math.round(n.length/.62);for(let e=0;e<r;e++)n.box(i.coat,n.length*e/r,n.length*(e+1)/r,0,.3,-.12,.12,e%2?X(`#2f6fd0`):e0);n.face(i.railing,0,n.length,.3,1.15,0,[0,0,n.length/.55,1],X(`#4f8fc4`))}),r.blockBox(Z,t-.12,n+.12,14.280000000000001,23.220000000000002);for(let e=0;e<9;e++)r.plants.push({x:Q(t+1+a()*10,15.6+a()*6)[0],z:Q(t+1+a()*10,15.6+a()*6)[1],s:.8+a()*.7,a:a()*6,k:e%3==2?`flower`:`bush`});let l=(t+n)/2,[u,d]=Q(l,21.6);(l<74||l>118)&&r.plants.push({x:u,z:d,s:.7+a()*.3,a:a()*6,k:`palm`})}for(let[e,t]of[[74.8,18.7],[119.8,18.7]]){let[n,i]=Q(e,t);r.rod([n,0,i],[n,11,i],.11,`#a7a59c`,8),r.post(n,i,.2);for(let e=0;e<4;e++){let t=e/4*6.283;r.rod([n,10.8,i],[n+Math.cos(t)*1.1,11,i+Math.sin(t)*1.1],.03,`#6d6f70`,4),r.glow.push(q(cf(.5,.06,.34),`#ffffff`).rotateY(-t).translate(n+Math.cos(t)*1.2,10.96,i+Math.sin(t)*1.2))}}return r.claimBox(Z,-6,186,-76,9.3),r.claimBox(Z,58,152,13.4,24.2),r.done()}},{id:`foara`,home:(([e,t])=>`${Math.floor(e/250)}_${Math.floor(t/250)}`)(c0),at:c0,reach:60,make:function(e,t,n){let r=new d1(e,t,n,77),{f:i}=r,[a,o]=c0,s=(e,t)=>[a+Math.cos(e)*t,o+Math.sin(e)*t],c=(e,t=36)=>e/t*Math.PI*2,l=X(`#a87463`),u=X(`#8a6757`);for(let e=0;e<36;e++){let t=c(e),n=c(e+1),u=new K(s(n,3.75),s(t,3.75));u.box(i.coat,0,u.length,0,.62,-.4,0,l),u.box(i.coat,0,u.length,0,.14,0,.24,g1);for(let[e,r,a,o]of[[3.37,.58,2.6,.86],[2.6,.86,1.6,.98]]){let c=s(t,e),l=s(n,e),u=s(n,a),d=s(t,a);i.grass.quad([l[0],r,l[1]],[c[0],r,c[1]],[d[0],o,d[1]],[u[0],o,u[1]],[0,1,0],[0,0,1,1],X(`#330000`).setRGB(.15,1,1))}let d=s(t,1.6),f=s(n,1.6);i.water.quad([f[0],.94,f[1]],[d[0],.94,d[1]],[a,.94,o],[a,.94,o],[0,1,0],[0,0,1,1]);let p=new K(s(n,1.6),s(t,1.6));p.box(i.coat,0,p.length,.8,1.08,-.1,.1,l);let m=new K(s(n,3.2),s(t,3.2));for(let e of[1,1.36])m.box(i.coat,0,m.length,e,e+.06,-.03,.03,i0);if(e%2==0){let[e,n]=s(t,3.2);r.rod([e,.7,n],[e,1.46,n],.035,`#5a2a22`,5)}}for(let e=0;e<20;e++){let[t,n]=s(c(e,20),4.38),[i,a]=s(c(e+1,20),4.38);if(!(r.roads.edge(t,n)<.12)&&(r.rod([t,0,n],[t,.72,n],.06,`#4a231d`,7),r.solid.push(q(new oc(.085,8,6),`#4a231d`,[t,.78,n])),r.roads.edge(i,a)>=.12)){let e=[(t+i)/2,.42,(n+a)/2];r.rod([t,.62,n],e,.018,`#3a1f1a`,4),r.rod(e,[i,.62,a],.018,`#3a1f1a`,4)}}r.block(...Array.from({length:20},(e,t)=>s(c(t,20),4.49)));for(let[e,t]of p1.foara)r.lamp(e,t,7,-Math.atan2(o-t,a-e));let d=new K([a-.35,o-1.56],[a+.35,o+1.56]),f=e=>1.35*Math.max(0,1-e/3.1)**2.3;for(let e of[-1,1])for(let t=0;t<26;t++){let n=.7+7.8*t/26,r=.7+7.8*(t+1)/26,a=e<0?0:.35,o=e=>Math.min(e,8.5-a),s=[1.6+e*.78,1.6+e*(1.38+f(n))],c=[1.6+e*.78,1.6+e*(1.38+f(r))],l=o(n),p=o(r),m=ed(),h=(e=>[m[0],m[1]+(m[3]-m[1])*e/3,m[2],m[1]+(m[3]-m[1])*(e+1)/3])(t%3);if(p<=l)continue;let[g,_]=s,[v,y]=c;for(let[t,n]of[[.52,1],[-.52,-1]]){let r=e*n<0?[d.at(_,l,t),d.at(g,l,t),d.at(v,p,t),d.at(y,p,t)]:[d.at(g,l,t),d.at(_,l,t),d.at(y,p,t),d.at(v,p,t)];i.front.quad(...r,[d.n[0]*n,0,d.n[1]*n],h,u)}let b=[d.at(_,l,e*.52),d.at(_,l,-e*.52),d.at(y,p,-e*.52),d.at(y,p,e*.52)],x=[d.at(g,l,-e*.52),d.at(g,l,e*.52),d.at(v,p,e*.52),d.at(v,p,-e*.52)];i.front.quad(...b,[d.t[0]*e,.1,d.t[1]*e],h,u),i.front.quad(...x,[-d.t[0]*e,0,-d.t[1]*e],h,u)}for(let e of[-1,1])d.box(i.coat,1.6+e*1.08-.31,1.6+e*1.08+.31,8.5-(e<0?0:.35)-.02,8.5-(e<0?0:.35)+.04,-.54,.54,u);d.box(i.coat,.84,2.36,4.1,7,-.36,.36,X(`#34373a`));let p=new K([a+.35,o+1.56],[a-.35,o-1.56]);for(let e of[d,p])e.face(i.names,.92,2.28,5.2,6.56,.38,ad(`clock`)),r.name(e,`foara`,.55,6.65,2.1,.62,`names`,_1),r.name(e,`mango`,.95,4.52,1.3,.62,`names`,_1),r.name(e,`led`,.5,4.12,2.2,.62,`neon`,g1),e.face(i.names,.95,2.25,7.15,8.45,.06,ad(`crest`));r.jet(a,.95,o,3.5,.75,.2);for(let e=0;e<4;e++){let[t,n]=s(c(e,4)+.785,1.25);r.jet(t,.95,n,1.7,.4,.11),r.glow.push(q(new pi(.12,.12,.08,10),`#ffffff`,[t,.97,n]))}let m=[[-26,-27],[-27,9],[17,34],[-20,34],[31,-36],[-34,-30],[22,26]],h=0;for(let[e,t]of m){if(h>=5||!r.open(e,t,.7,1))continue;let n=-Math.atan2(o-t,a-e),i=6+r.r()*2,s=i*.32+.1;[-1,1].every(i=>r.open(e+Math.sin(n)*s*i,t+Math.cos(n)*s*i,.2,.3))&&(r.hoarding(e,t,n,i,3.6+r.r()),h++)}for(let[e,t]of[[34.2,-14.2],[31.4,-11.4],[37,-17.1],[39.7,-20],[28.7,-8.5]]){if(!r.open(e,t,.3,.3))continue;let n=new K([e,t],[e-.695*7.6,t-.72*7.6]);r.name(n,`gantry`,.4,5.1,7.2,.14,`names`,n0),r.rod([e,0,t],[e,7.1,t],.15,`#6d7376`,8);for(let e of[5.4,6.6])r.rod(n.at(0,e,-.05),n.at(7.5,e,-.05),.07,`#6d7376`,6);r.post(e,t,.2),r.claim(e,t,1.5),r.claimBox(n,-2,8,0,22);break}return r.claim(a,o,4.7),r.done()}},{id:`college`,home:`-4_-1`,at:[-839,-185],reach:175,make:function(e,t,n){let r=new d1(e,t,n,1944),{f:i}=r,a=new K([-861.82,-184.76],[-816.74,-185.26]),o=a.length/2,s=(e,t,n,r,a,o,s,c)=>{for(let l=0;l<c;l++)e.box(i.coat,t,n,r+(a-r)*l/c,r+(a-r)*(l+1)/c,o,s,l%2?e0:r0)};s(a,o-5,o+5,3.15,4,0,3.5,7);for(let e of[-1,1])for(let t of[1.7,3.6]){let n=o+e*t;s(a,n-.32,n+.32,.3,3.15,2.5,3.1,11),r.blockBox(a,n-.34,n+.34,2.48,3.12)}r.name(a,`collegePg`,o-3.6,4.1,7.2,2.6,`names`,r0),a.face(i.front,o-1.2,o+1.2,.35,3.1,.06,pu(W.grille,!0));for(let[e,t]of[[4.3,.15],[3.8,.3]])a.box(i.concrete,o-4.6,o+4.6,t-.15,t,0,e,t0),r.floor(a,o-4.6,o+4.6,0,e,t);i.concrete.quad(a.at(o-1.5,.05,27),a.at(o+1.5,.05,27),a.at(o+1.5,.05,4.2),a.at(o-1.5,.05,4.2),[0,1,0],[0,0,1,8],e0);for(let e of[-1,1]){let t=o+e*1.75,n=o+e*2.9;r.hedge(a,Math.min(t,n),Math.max(t,n),5.4,27,.85);for(let t=5.4;t<27;t+=.44)a.box(i.coat,o+e*1.6-.08,o+e*1.6+.08,0,.2,t,t+.3,X(`#7f9fc8`));let s=o+(e<0?-13:3.4),c=s+9.6;i.grass.quad(a.at(s,.05,25),a.at(c,.05,25),a.at(c,.05,3),a.at(s,.05,3),[0,1,0],[0,0,1,1],X(`#330000`).setRGB(.15,1,1));for(let t=0;t<4;t++){let n=a.at(o+e*(4.6+r.r()*7),0,6+t*5+r.r()*2);r.plants.push({x:n[0],z:n[2],s:.8+r.r()*.3,a:r.r()*6,k:`banana`})}for(let t=0;t<12;t++){let t=a.at(o+e*(3.8+r.r()*8.4),0,4+r.r()*20);r.plants.push({x:t[0],z:t[2],s:.6+r.r()*.4,a:r.r()*6,k:`flower`})}}for(let[e,t]of p1.college)r.lamp(e,t,5,Math.PI/2);r.claimBox(a,o-14,o+14,-1,29);let c=[-752,-128],l=(e,t)=>{for(let n of[-3.66,3.66])r.rod([c[0]+n,0,e],[c[0]+n,2.44,e],.06,`#f1f1ee`,7),r.post(c[0]+n,e,.1),r.rod([c[0]+n,2.44,e],[c[0]+n,0,e+t*1.6],.03,`#d9d9d4`,4);r.rod([c[0]-3.66,2.44,e],[c[0]+3.66,2.44,e],.06,`#f1f1ee`,7)};l(c[1]-46,-1),l(c[1]+46,1);let u=(e,t,n,r)=>{let a=new K([e,t],[n,r]);i.line.quad(a.at(0,.035,.06),a.at(a.length,.035,.06),a.at(a.length,.035,-.06),a.at(0,.035,-.06),[0,1,0],[0,0,1,1],e0)};for(let[e,t,n,r]of[[-30,-46,30,-46],[30,-46,30,46],[30,46,-30,46],[-30,46,-30,-46],[-30,0,30,0],[-10,-46,-10,-34],[-10,-34,10,-34],[10,-34,10,-46],[-10,46,-10,34],[-10,34,10,34],[10,34,10,46]])u(c[0]+e,c[1]+t,c[0]+n,c[1]+r);for(let e=0;e<24;e++)u(...[e,e+1].flatMap(e=>[c[0]+Math.cos(e/24*6.283)*9.15,c[1]+Math.sin(e/24*6.283)*9.15]));let d=!1,f=e.flatMap(e=>e.green).filter(e=>e.n===`Malda College ground`);for(let e of f){let t=e.r[0],a=t.reduce((e,[n,r],i)=>{let[a,o]=t[(i+1)%t.length];return e+n*o-a*r},0)>0;t.forEach((e,o)=>{let c=t[(o+1)%t.length],l=a?new K(c,e):new K(e,c);if(l.length<5)return;let u=l.at(l.length/2,0,12);if(!n.near(u[0],u[2]).some(e=>su.has(`trunk`)&&e.s.main&&e.d<16))return;let f=l.length,p=!d&&f>24?f*.28:-9,m=p>0?p+7.4:-9,h=(e,t)=>{for(let n=e;n<t-.5;n+=3){let e=Math.min(t,n+3),a=l.at((n+e)/2,0,-.4);r.open(a[0],a[2],.3,.25)&&(l.box(i.coat,n,e,0,.75,-.5,-.28,X(`#f3f0df`)),l.box(i.coat,n,e,.75,.83,-.54,-.24,r0),l.face(i.railing,n,e,.83,1.75,-.39,[0,0,(e-n)/.7,1],r0),l.box(i.coat,n-.13,n+.13,0,1.95,-.54,-.24,X(`#f3f0df`)),r.blockBox(l,n,e,-.5,-.28))}};if(p<0){h(.2,f-.2);return}d=!0,h(.2,p-.6),h(m+.6,f-.2);for(let e of[p-.45,m-.45])l.box(i.coat,e,e+.9,0,4.3,-.85,0,X(`#f3f0df`)),s(l,e-.04,e+.94,3.6,4.3,-.89,.04,5),r.blockBox(l,e,e+.9,-.85,0);l.box(i.coat,p-.6,m+.6,4.3,5.7,-.75,-.1,r0),r.name(l,`collegeGate`,p-.3,4.4,8,-.06);let g=new K([l.at(f,0,0)[0],l.at(f,0,0)[2]],l.a);r.name(g,`collegeGate`,f-m-.3,4.4,8,.79),r.name(l,`ground`,m+4,1.9,5,-.3,`names`,n0);for(let e of[m+4.4,m+8.6]){let t=l.at(e,0,-.45);r.rod([t[0],0,t[2]],[t[0],3.1,t[2]],.06,`#6d7376`,6)}})}return r.done()}},{id:`museum`,home:`0_1`,at:[151.8,309],reach:40,make:function(e,t,n){let r=new d1(e,t,n,1937),{f:i}=r,a=[[157.8,294.19],[141.7,287.71],[129.68,317.24],[145.78,323.72]],o=X(`#e3e6de`),s=X(`#7f98a6`),c=X(`#8d6b58`),l=new K(a[3],a[0]),u=l.length,d=u/2,f=-1.3;for(let[e,t]of[[0,d-2.2],[d+2.2,u]])l.face(i.coat,e,t,0,7.4,0,[0,0,1,1],o),l.box(i.coat,e-.05,t+.05,7.4,7.62,-.4,.14,s),l.box(i.coat,e,t,0,.55,0,.05,c);for(let[e,t]of[[d-2.2,1],[d+2.2,-1]]){let n=l.at(e,0,t>0?0:f),r=l.at(e,0,t>0?f:0),a=new K([n[0],n[2]],[r[0],r[2]]);a.face(i.coat,0,a.length,0,7.4,0,[0,0,1,1],o)}l.face(i.coat,d-2.2,d+2.2,0,7.300000000000001,f,[0,0,1,1],o),l.box(i.coat,d-2.2-.05,d+2.2+.05,6.800000000000001,7.2,f,.2,s),l.box(i.coat,d-2.2-.1,d+2.2+.1,3.35,3.5,f,.55,s),r.name(l,`museumEn`,d-1.9,5.5,3.8,-1.25),r.name(l,`museumBn`,d-1.85,4.05,3.7,-1.12,`names`,s),l.face(i.front,d-1.05,d+1.05,.12,3.1,-1.26,pu(W.wood)),l.box(i.coat,d-1.15,d+1.15,3.05,3.2,f,-1.1800000000000002,i0),l.box(i.concrete,d-2.2,d+2.2,0,.14,f,.9,t0),r.glow.push(q(cf(.3,.12,.3),`#ffffff`,l.at(d,3.25,-.3)));for(let e=0;e<3;e++){let t=new K(a[(e+1)%4],a[e]);if(e>2)break;t.face(i.coat,0,t.length,0,7.4,0,[0,0,1,1],o),t.box(i.coat,-.05,t.length+.05,7.4,7.62,-.4,.14,s),t.box(i.coat,0,t.length,0,.55,0,.05,c);let n=Math.floor(t.length/4.6);for(let e=0;e<n;e++){let r=t.length*(e+.5)/n;t.face(i.front,r-.5,r+.5,4.9,6.1,.03,fu(U.vent)),t.box(i.coat,r-.8,r+.8,6.15,6.25,0,.5,s)}}i.concrete.quad([a[3][0],7.4,a[3][1]],[a[0][0],7.4,a[0][1]],[a[1][0],7.4,a[1][1]],[a[2][0],7.4,a[2][1]],[0,1,0],[0,0,6,10],e0),l.at(d,0,0),r.block(...a.slice(0,3),a[3],...[[d-2.2,0],[d-2.2,f],[d+2.2,f],[d+2.2,0]].map(([e,t])=>{let n=l.at(e,0,t);return[n[0],n[2]]})),r.tall.push(a);for(let[e,t]of p1.museum)r.lamp(e,t,5,-Math.atan2(-l.n[1],-l.n[0]));let p=[6.6,6,5.4,4.8].find(e=>[2,d,u-2].every(t=>{let n=l.at(t,0,e);return r.open(n[0],n[2],.3,.5)}))??4.4;for(let[e,t]of[[.3,d-2.4],[d+2.4,u-.3]])l.box(i.coat,e,t,0,.6,p-.12,p+.12,o),l.box(i.coat,e,t,.6,.7,p-.16,p+.16,s),r.rail(l,e,t,p,.7,.85,s,!1),r.blockBox(l,e,t,p-.14,p+.14),i.grass.quad(l.at(e,.05,p-.2),l.at(t,.05,p-.2),l.at(t,.05,.3),l.at(e,.05,.3),[0,1,0],[0,0,1,1],X(`#330000`).setRGB(.15,1,1));for(let e of[d-2.4,d+2])r.blockBox(l,e,e+.4,p-.2,p+.2),l.box(i.coat,e,e+.4,0,2.3,p-.2,p+.2,o),l.box(i.coat,e-.08,e+.48,2.3,2.45,p-.28,p+.28,s);i.pavers.quad(l.at(d-1.6,.06,p),l.at(d+1.6,.06,p),l.at(d+1.6,.06,.8),l.at(d-1.6,.06,.8),[0,1,0],[0,0,1.8,3],e0);let m=Math.min(3,p-1.6);for(let e=0;e<8;e++){let t=e<4?2+e*2.7:d+3.6+(e-4)*2.7,n=l.at(t,0,m),i=-Math.atan2(l.t[1],l.t[0]);if(r.solid.push(q(cf(.9,.5,.9),`#b9b2a2`).rotateY(i).translate(n[0],.25,n[2])),r.post(n[0],n[2],.46),e%3==0){r.solid.push(q(new pi(.2,.24,1.7,12),`#2f3130`,[n[0],1.35,n[2]]),q(cf(.62,.2,.62),`#2f3130`).rotateY(i).translate(n[0],2.28,n[2]));for(let e of[.75,1.3,1.9])r.solid.push(q(new pi(.28,.28,.09,12),`#3b3e3c`,[n[0],e,n[2]]))}else e%3==1?r.solid.push(q(lf(.72,1.35,.24,.1),`#2b2d2c`).rotateY(i).translate(n[0],1.18,n[2]),q(lf(.5,1,.3,.12),`#454846`).rotateY(i).translate(n[0],1.12,n[2])):r.solid.push(q(new pi(.42,.48,.3,14),`#35383a`,[n[0],.65,n[2]]),q(new pi(.3,.42,.34,14),`#2b2d2c`,[n[0],.97,n[2]]))}r.claimBox(l,-.5,u+.5,-2,p+.5),r.claimBox(l,d-5,d+5,p,13);let h=new K([161.41,292.6],[169.6,271.42]);return r.name(h,`library`,h.length/2-3,3.3,6,.2,`names`,r0),r.done()}},{id:`bridge`,home:`-1_-7`,at:[-78,-1650],reach:200,make:function(e,t,n){let r=new d1(e,t,n,34);for(let[e,t]of[[[-193,-1497],[-168,-1531]],[[42,-1809],[18,-1777]]]){let n=new K(e,t),i=new K([n.at(9,0,0)[0],n.at(9,0,0)[2]],n.a);for(let[e,t]of[7,13,19,26,34,42].flatMap(e=>[5.6,6.2,6.8,7.4,8,9,-5.6,-6.2,-6.8,-7.4,-8,-9].map(t=>[e,t]))){let a=i.at(e,0,t);if(![-2,-1,0,1,2].every(e=>r.open(a[0]+n.n[0]*e,a[2]+n.n[1]*e,.4,.35)))continue;-n.t[0],-n.t[1];let o=[n.t[1],-n.t[0]],s=[a[0]-o[0]*-1.9,a[2]-o[1]*-1.9],c=[a[0]+o[0]*-1.9,a[2]+o[1]*-1.9],l=new K(s,c);l.n[0]*n.t[0]+l.n[1]*n.t[1]>0&&(l=new K(c,s)),r.name(l,`bridge`,0,1.5,l.length,.1,`names`,r0),l.box(r.f.coat,.2,l.length-.2,0,1.5,-.25,.06,e0),r.blockBox(l,0,l.length,-.3,.12),r.claim(a[0],a[2],2.6),r.claimBox(l,-3.5,l.length+3.5,0,26);break}}let i=e.flatMap(e=>e.water),a=(e,t)=>i.some(n=>{let r=!1;for(let i of n)for(let n=0,a=i.length-1;n<i.length;a=n++){let[o,s]=i[n],[c,l]=i[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}),o=0;for(let e=0;e<300&&o<9;e++){let e=60+r.r()*250,t=(15+r.r()*75)*(r.r()<.5?1:-1),i=-193+.602*e+.799*t,s=-1497-.799*e+.602*t;[[0,0],[6,0],[-6,0],[0,6],[0,-6]].every(([e,t])=>a(i+e,s+t))&&!n.near(i,s).some(e=>e.s.river&&e.d<13)&&(l0(r,i,s,.9+r.r()*.5+(r.r()<.5?Math.PI:0),o%3!=1),o++)}return r.done()}}];f1.push([-899.5,-333.5,14,170,0xffe2b8],[-951.26,-385.45,14,170,0xffe2b8],[...Q(74.8,18.7),11,105,0xfff0d8],[...Q(119.8,18.7),11,105,0xfff0d8],[...p1.foara[0],7,60,0xffd2a0],[...p1.foara[1],7,60,0xffd2a0],[...p1.college[0],5,34,0xfff0d8],[...p1.college[1],5,34,0xfff0d8],[...p1.museum[0],5,26,0xfff0d8],[...p1.museum[1],5,26,0xfff0d8]);let d0={evening:{sun:new j(-.78,.46,.44),top:`#7aa4cf`,low:`#e6dfce`,glow:`#ffdca6`,fog:`#d9d2c0`,density:.0031,light:`#ffd49c`,power:4,sky:`#c4d3e6`,earth:`#97886d`,fill:1.25,env:.6,exposure:.88},night:{sun:new j(.4,.75,-.5),top:`#0a1226`,low:`#3f342e`,glow:`#1c1f2c`,fog:`#3d3022`,density:.0044,light:`#93a8d4`,power:.5,sky:`#5c6c98`,earth:`#a56a36`,fill:1.9,env:1,exposure:1.2}}.evening.sun.clone().normalize();V.fog_pars_vertex=V.fog_pars_vertex.replace(`varying float vFogDepth;`,`varying float vFogDepth; varying vec3 vFogWay;`),V.fog_vertex=V.fog_vertex.replace(`vFogDepth = - mvPosition.z;`,`vFogDepth = - mvPosition.z; vFogWay = transpose( mat3( viewMatrix ) ) * mvPosition.xyz;`),V.fog_pars_fragment=V.fog_pars_fragment.replace(`varying float vFogDepth;`,`varying float vFogDepth; varying vec3 vFogWay;`),V.fog_fragment=V.fog_fragment.replace(`mix( gl_FragColor.rgb, fogColor, fogFactor )`,`mix( gl_FragColor.rgb, mix( fogColor, vec3( 1.0, 0.68, 0.36 ), step( 0.2, fogColor.g ) * 0.62 * pow( max( dot( normalize( vFogWay ), vec3( ${d0.toArray().map(e=>e.toFixed(4)).join(`, `)} ) ), 0.0 ), 5.0 ) ), fogFactor )`);let f0={...Object.fromEntries(Object.entries(i).map(([e,t])=>[e,[t.long,t.wide]])),pitch:[3.4,2.4],trafo:[2.7,1.2],bus:[10.2,2.7],stall:[1.9,1.3],teaStall:[2.4,1.9]},$=(...e)=>e.map(e=>new I(e).toArray()),p0={toto:$(`#1c9aa3`,`#1c9aa3`,`#2583bd`,`#2aa0b4`,`#1f8f5c`,`#2c6fb0`,`#b0825f`),auto:$(`#1f7a3c`,`#1f7a3c`,`#1f7a3c`,`#e0b21c`,`#d9691c`),jeep:$(`#dcd9d0`,`#dcd9d0`,`#dcd9d0`,`#b4b9bd`,`#c9bfa8`,`#7a1d1e`),suv:$(`#dcd9d0`,`#dcd9d0`,`#1f2124`,`#1f2124`,`#b4b9bd`,`#6b1b1d`,`#4a5056`),pickup:$(`#dcd9d0`,`#dcd9d0`,`#dcd9d0`,`#c9bfa8`),mini:$(`#dcd9d0`,`#dcd9d0`,`#c98f1c`,`#27467a`,`#8c1c1a`),bus:$(`#1f6fb5`,`#1f6fb5`,`#2a8a57`,`#b3261e`,`#d97a1a`,`#5b3a8a`),car:$(`#dcd9d0`,`#dcd9d0`,`#dcd9d0`,`#b4b9bd`,`#b4b9bd`,`#5f656b`,`#5c1a1c`,`#2b4a73`,`#8b7b61`),taxi:$(`#dedbd3`,`#dedbd3`,`#dedbd3`,`#b9bdc0`),hatch:$(`#dcd9d0`,`#dcd9d0`,`#dcd9d0`,`#b4b9bd`,`#b4b9bd`,`#85898d`,`#8c1c1a`,`#27467a`,`#c9bfa8`),amby:$(`#f1efe6`,`#efe9d2`,`#e9c53a`),bike:$(`#15161a`,`#15161a`,`#15161a`,`#8e1418`,`#1b3d78`,`#4b5157`),bullet:$(`#121316`,`#121316`,`#4a1013`,`#1d3326`,`#6d7072`),cycle:$(`#141517`,`#141517`,`#141517`,`#12331f`,`#4a1216`,`#14294f`),ladies:$(`#1f5fae`,`#1f5fae`,`#1f5fae`,`#a3184a`,`#6b2a7a`,`#8c1c1a`),stall:$(`#f0c33a`,`#d8483a`,`#5aa0c8`,`#6fae5a`)},m0={cow:$(`#e9e6de`,`#dcd6ca`,`#a58868`,`#7d5f49`,`#453c37`,`#c2b39b`,`#e4dfd3`),goat:$(`#1d1a19`,`#1d1a19`,`#2a2422`,`#6b4630`,`#d9d2c4`,`#8a6a4e`),dog:$(`#b8986f`,`#a88460`,`#7d5f48`,`#cdbb9d`,`#3a312c`,`#bda280`)},h0=(e,t,n)=>{if(e!==`car`&&e!==`jeep`&&e!==`bike`&&e!==`cycle`)return e;let r=Math.sin(t*12.9898+n*78.233)*43758.5453,i=r-Math.floor(r);return e===`bike`?i<.22?`bullet`:e:e===`cycle`?i<.35?`ladies`:e:e===`car`?i<.5?`hatch`:i>.84?`taxi`:e:i<.36?`suv`:i<.56?`mini`:i<.7?`pickup`:e};function g0(e,t,n,r,i,s=[]){let[c,l]=e.id.split(`_`).map(Number),u=cu(c*7919+l*104729+5),d=/* @__PURE__ */ new Map,f=[],p=[],m=[],h=[],g=[],_=[],v=[],y=[],b=(e,t)=>{let n=d.get(e);n?n.push(t):d.set(e,[t])},x=(e,t,n)=>m.every(([r,i,a])=>Math.hypot(r-e,i-t)>n+a),S=(e,r,s,d,f=.03,p=!1)=>{let[g,_]=f0[e],v=g/2;if(Math.min(r-c*250,(c+1)*250-r,s-l*250,(l+1)*250-s)<v+.2||t.edge(r,s)>0&&t.between(r,s)||i(r,s)||dd(r,s)||!x(r,s,v*.8)||n.blocked(r,s,_*.6))return!1;let y=h0(e,r,s),S=p0[y],C={x:r,y:f,z:s,a:d,c:S?S[Math.floor(u()*S.length)]:void 0},w=h.length;b(y,C),m.push([r,s,v*.8]);let T=Math.cos(d),E=Math.sin(d),D=(e,t)=>[r+e*T+t*E,s-e*E+t*T],O=(t,n,r,i,a)=>{let[o,s]=D(t,n);h.push({x:o,y:f+r,z:s,a:d+i,pose:a,...e===`toto`&&t<0?ph(u):fh(u,a)})},k=t.edge(r,s)<0;if(!p){if(e===`toto`)(k||u()<.6)&&O(.3,0,.36,0,`sit`),u()<(k?.7:.25)&&O(-.98,.24,.34,0,`sit`),u()<(k?.5:.15)&&O(-.98,-.24,.34,0,`sit`),k&&u()<.4&&O(-.22,.22,.34,Math.PI,`sit`);else if(e===`auto`)(k||u()<.5)&&O(.08,0,.3,0,`sit`);else if(e===`bike`&&k)O(-.3,0,.42,0,`sit`);else if(e===`pitch`){O((u()-.5)*1.4,-1.15,0,-Math.PI/2,`stand`);for(let e=0;e<3;e++)u()<.62&&O(-1.3+e*1.2+u()*.4,1.45+u()*.5,0,Math.PI/2+(u()-.5)*.8,u()<.4?`talk`:`stand`)}else if(e===`stall`)O((u()-.5)*.6,-.95,0,-Math.PI/2,`stand`),u()<.6&&O((u()-.5)*1.2,1,0,Math.PI/2,`stand`);else if(e===`teaStall`)for(let e=0;e<3;e++)u()<.75&&O(-.9+e*.8,-1.35-u()*.5,0,u()*6.28,u()<.5?`talk`:`stand`)}return a(e)&&!h.slice(w).some(e=>e.pose===`sit`)&&(C.free=!0),f<1&&n.add(o(...f0[y],r,s,d)),!0};for(let e of r)b(`tank`,{x:e.x,y:e.y,z:e.z,a:e.x,s:e.s});for(let e of s)b(`mast`,{x:e.x,y:e.y,z:e.z,a:e.x,s:e.s});for(let t of e.median){if(um(t))continue;let e=0;for(let n=1;n<t.length;n++){let r=Math.hypot(t[n][0]-t[n-1][0],t[n][1]-t[n-1][1]);(e+=r)>=26&&(e=0,b(`lamp`,{x:t[n][0],z:t[n][1],a:-Math.atan2(t[n][1]-t[n-1][1],t[n][0]-t[n-1][0])}))}}for(let r of e.roads){let e=su.has(r.c),i=e&&Math.min(...r.p.map(e=>eh(e[0],e[2])))<235,a=[],o=6+u()*6,s=10,c=10+u()*20,l=0;if(e||[`residential`,`unclassified`,`tertiary`].includes(r.c)){for(let f=1;f<r.p.length;f++){let[p,g,v]=r.p[f-1],[x,C,w]=r.p[f],T=Math.hypot(x-p,w-v),E=(x-p)/T,D=(w-v)/T;if(T<.5)continue;let O=-Math.atan2(D,E),k=Math.max(g,C)<.3,A=e=>O+((r.o?r.o<0:e>0)?Math.PI:0),M=(e,t)=>[p+E*e-D*t,v+D*e+E*t],N=(e,n)=>{let[i,a]=M(e,n*(r.w/2+3)),[o,s]=M(e,n*(r.w/2+7)),[c,l]=M(e,n*(r.w/2+11));return t.edge(i,a)>1.6&&t.edge(o,s)>.6&&t.edge(c,l)>0};if(e&&g>.6&&f%2==0){let e=f%4?1:-1,[t,n]=M(0,e*(r.w/2+.2));b(`deckLamp`,{x:t,y:g,z:n,a:O+(e>0?Math.PI:0)})}if(k&&i)for(;o<l+T;o+=2.3+u()*1.7)for(let e of[-1,1]){let t=o-l;if(!N(t,e))continue;let n=u(),i=n<.3?`toto`:n<.38?`auto`:n<.42?`jeep`:n<.44?`car`:void 0,a=A(e);if(i){let[n,o]=M(t,e*(r.w/2+2.4+u()*1.6));S(i,n,o,a+(u()<.2?Math.PI:0)+(u()-.5)*.25)}let s=u(),c=s<.3?`bike`:s<.56?`pitch`:s<.68?`stall`:s<.75?`teaStall`:void 0;if(c){let[n,i]=M(t,e*(r.w/2+8.2+u()*1.4));S(c,n,i,c===`bike`?O+Math.PI/2+(u()-.5)*.5:a+(u()-.5)*.3)}}if(k&&e){if(!i)for(;o<l+T;o+=2.6+u()*2.8)for(let e of[-1,1]){let t=o-l,n=u();if(!N(t,e)||n>.62)continue;let i=n<.24?`toto`:n<.42?`bike`:n<.48?`car`:n<.5?`amby`:n<.515?`bus`:n<.59?`stall`:`teaStall`,a=i===`stall`||i===`teaStall`||i===`bike`,[s,c]=M(t,e*(r.w/2+(i===`bike`?.75:a?1.35:-f0[i][1]/2-.15)));S(i,s,c,i===`teaStall`?O+(e>0?Math.PI:0):i===`bike`?O+Math.PI/2+(u()-.5)*.5:A(e)+(u()-.5)*(a?.3:.1),a?.18:.03)}for(;c<l+T;c+=i?5.5+u()*10:13+u()*26){let e=c-l,n=u(),i=r.o||(u()<.5?1:-1),[a,o]=M(e,r.o?(u()<.5?-2:2)+(u()-.5)*.9:-i*1.9),s=h.length,f=n<.5?`toto`:n<.68?`bike`:n<.77?`jeep`:n<.84?`auto`:n<.9?`car`:n<.93?`amby`:`bus`;!t.crossing(a,o,[E,D])&&S(f,a,o,O+(i>0?0:Math.PI)+(u()-.5)*.08)&&y.push({kind:h0(f,a,o),put:d.get(h0(f,a,o)).at(-1),crew:h.slice(s)})}}else if(k)for(;o<l+T;o+=14+u()*40){let e=u()<.5?1:-1,[n,i]=M(o-l,e*(r.w/2-.5));t.onMain(n,i)||S(u()<.6?`bike`:`toto`,n,i,A(e))}for(;s<l+T;s+=e?30:34){let i=s-l,o=!1;for(let s of[1,-1]){let[c,l]=M(i,s*(r.w/2+(e?2.2:.35)));k&&!o&&(!e||N(i,s))&&t.edge(c,l)>.1&&!t.underDeck(c,l)&&!t.between(c,l)&&!n.blocked(c,l,.15)&&(o=!0,n.add([[c-.14,l-.14],[c+.14,l-.14],[c+.14,l+.14],[c-.14,l+.14]]),b(`pole`,{x:c,y:0,z:l,a:O}),eh(c,l)>255&&_.push(new j(c,0,l)),a.push({p:new j(c,0,l),side:new j(-D,0,E)}),m.push([c,l,.3]))}}l+=T}for(let e=1;e<a.length;e++){let t=a[e-1],n=a[e];if(!(t.p.distanceTo(n.p)>75))for(let[e,r,i]of[[8.32,-.76,.5],[8.32,.76,.55],[7.62,-.58,.6],[7.62,.58,.7],[6.4,.1,1],[6.2,.16,1.3],[5.9,.12,1.15]])ev(p,t.p.clone().addScaledVector(t.side,r).setY(e),n.p.clone().addScaledVector(n.side,r).setY(e),i)}if(e){for(let{p:e,side:n}of a)if(u()<.4){let i=t.edge(e.x+n.x*4,e.z+n.z*4)<0?1:-1;ev(p,e.clone().setY(6.8),e.clone().addScaledVector(n,i*(r.w+9+u()*12)).setY(6+u()*3),.7)}}}}for(let r of e.roads)if(!(!su.has(r.c)||Math.min(...r.p.map(e=>eh(e[0],e[2])))>235||Math.max(...r.p.map(e=>e[1]))>.3)){for(let e of[1,-1]){let a=[],o=()=>{let e=a.reduce((e,t,n)=>n?e+Math.hypot(t[0]-a[n-1][0],t[1]-a[n-1][1]):0,0);if(e>9)for(let t=0;t<e/4.5;t++)g.push({path:a,length:e,at:u()*e*2,speed:1.05+u()*.45,side:(u()-.5)*.9,s:.93+u()*.12,...fh(u,`walk`)});a=[]};for(let s=1;s<r.p.length;s++){let[c,,l]=r.p[s-1],[u,,d]=r.p[s],f=Math.hypot(u-c,d-l),p=(u-c)/f,m=(d-l)/f;for(let s=0;s<f;s+=1.5){let u=e*(r.w/2+5.7),d=c+p*s-m*u,f=l+m*s+p*u;t.edge(d,f)>.8&&!t.between(d,f)&&!i(d,f)&&!n.blocked(d,f,.7)?a.push([d,f]):o()}}o()}for(let e=2;e<r.p.length;e+=3)if(u()<.6){let[a,,o]=r.p[e],s=r.w/2+.35,[c,,l]=r.p[e-1],d=Math.atan2(o-l,a-c),f=u()<.5?1:-1,p=a-Math.sin(d)*s*f,m=o+Math.cos(d)*s*f;t.edge(p,m)>.05&&!t.between(p,m)&&!n.blocked(p,m,.2)&&x(p,m,.4)&&!i(p,m)&&h.push({x:p,y:.03,z:m,a:u()*6.28,pose:`stand`,...fh(u)})}}for(let r=0;r<420&&f.length<88;r++){let r=(c+u())*250,a=(l+u())*250,o=u()<.3,s=eh(r,a)<330;if(eh(r,a)<48||i(r,a)||dd(r,a,!0)||(e.platform??[]).some(e=>nv(e,r,a))||t.edge(r,a)<1.6||t.underDeck(r,a)||n.blocked(r,a,o?.7:1.7)||!x(r,a,2.4)||tv(e,r,a))continue;let d=Math.abs(Math.sin(r*12.9898+a*78.233)*43758.5453)%1,p=o?`palm`:s?`mango`:d<.09?`krishna`:d<.34?`banana`:`mango`;f.push({x:r,z:a,s:o?.75+u()*.5:(s?.95:.7)+u()*.7,a:u()*6.28,k:p}),m.push([r,a,1.4]),n.add([[r-.2,a-.2],[r+.2,a-.2],[r+.2,a+.2],[r-.2,a+.2]])}let C=(e,t,n,r,i)=>{let a=0,o=r,s=su.has(e.c);for(let r=1;r<e.p.length;r++){let[c,l,u]=e.p[r-1],[d,f,p]=e.p[r],m=Math.hypot(d-c,p-u),h=(d-c)/m,g=(p-u)/m;if(m>.5&&Math.max(l,f)<.3)for(;o<a+m;o+=i())for(let r of[-1,1]){let i=o-a,l=r*(e.w/2+t);n(c+h*i-g*l,u+g*i+h*l,-Math.atan2(g,h)+((e.o?e.o<0:r>0)?Math.PI:0),r,s,[h,g])}else o=Math.max(o,a+m);a+=m}},w=[`residential`,`unclassified`,`tertiary`];for(let n of e.roads)(su.has(n.c)||w.includes(n.c))&&C(n,su.has(n.c)?.8:-.3,(e,n,r,i,a)=>{u()<.5&&(a||!t.onMain(e,n))&&S(`cycle`,e,n,r+(u()-.5)*.3,a?.18:.03,!0)},12+u()*20,()=>26+u()*40);for(let{at:[n,r]}of ld)for(let i of[`toto`,`bike`,`cycle`,`car`]){let a=f0[i][1],o=[];for(let s of e.roads)(su.has(s.c)||w.includes(s.c)||s.c===`service`)&&C(s,i===`toto`||i===`car`?su.has(s.c)?-a/2-.1:a/2-.1:su.has(s.c)?.8:-.35,(e,a,s,c,l,u)=>{let d=Math.hypot(e-n,a-r);d>6&&d<80&&!t.mouth(e,a)&&(l?!t.crossing(e,a,u):!t.onMain(e,a))&&o.push([d,[e,a],s,l&&i!==`toto`&&i!==`car`?.18:.03])},3,()=>2.5);o.sort((e,t)=>e[0]-t[0]),o.some(([,[e,t],n,r])=>S(i,e,t,n,r,!0))}let T=cu(c*6151+l*92821+71),E=c*250,D=l*250,O=(t,n)=>(e.green??[]).find(e=>nv(e.r,t,n))?.k,k=(r,a,o,s)=>eh(r,a)>262&&r>E+.8&&r<E+250-.8&&a>D+.8&&a<D+250-.8&&!i(r,a)&&!dd(r,a,!0)&&t.edge(r,a)>s&&!t.underDeck(r,a)&&!n.blocked(r,a,o)&&x(r,a,o)&&!tv(e,r,a)&&!(e.platform??[]).some(e=>nv(e,r,a))&&!e.rail.some(e=>e.some(([e,t])=>Math.hypot(e-r,t-a)<7)),A=(e,t,r,i)=>{f.push({x:e,z:t,s:i,a:T()*6.28,k:r}),m.push([e,t,r===`banana`?1:1.5]),n.add([[e-.2,t-.2],[e+.2,t-.2],[e+.2,t+.2],[e-.2,t+.2]])},M=e=>{let t=JSON.stringify([e]),r=n.log?.findIndex(e=>JSON.stringify(e)===t)??-1;r>=0&&n.log.splice(r,1)};for(let e=f.length-1;e>=0;e--){let{x:t,z:n}=f[e];O(t,n)===`pitch`&&(M([[t-.2,n-.2],[t+.2,n-.2],[t+.2,n+.2],[t-.2,n+.2]]),f.splice(e,1))}let N=e.buildings.length<45&&Math.hypot(E+125+450,D+125+500)>1750,P=0;if(N){let e=T()*.8,t=Math.cos(e),n=Math.sin(e),r=T()*6;for(let e=-20;e<=20;e++)for(let i=-20;i<=20;i++){let a=e*10.2,o=i*10.2,s=E+125+a*t-o*n,c=D+125+a*n+o*t;T()<.1||Math.sin(s*.031+r)+Math.cos(c*.027-r)<-.25||O(s,c)===`pitch`||!k(s,c,2.2,3)||A(s,c,`mango`,.8+T()*.35)}}for(let e=0;e<900&&P<(N?25:105);e++){let e=E+T()*250,t=D+T()*250,r=T(),i=O(e,t),a=!i&&n.blocked(e,t,4.5);if(i===`pitch`||!i&&!a&&r>.4||i===`grass`&&r>.3)continue;let o=i===`park`?r<.62?`mango`:r<.78?`krishna`:`palm`:a?r<.4?`banana`:r<.72?`mango`:`palm`:r<.1?`krishna`:`mango`;k(e,t,o===`banana`?.9:o===`palm`?.7:1.6,o===`palm`||o===`banana`?1.1:1.8)&&(A(e,t,o,o===`banana`?.8+T()*.5:o===`palm`?.75+T()*.5:a?.55+T()*.45:.8+T()*.55),P++)}for(let n of _){let r=[];for(let t of e.buildings){if(Math.abs(t.p[0][0]-n.x)+Math.abs(t.p[0][1]-n.z)>60)continue;let e=17,i;t.p.forEach(([r,a],o)=>{let[s,c]=t.p[(o+1)%t.p.length],l=s-r,u=c-a,d=Math.max(0,Math.min(1,((n.x-r)*l+(n.z-a)*u)/(l*l+u*u||1))),f=Math.hypot(n.x-r-d*l,n.z-a-d*u);f<e&&(e=f,i=[r+d*l,a+d*u])}),i&&t.f>0&&r.push([e,...i,Math.min(6.1,t.f*3.1-.35)])}r.sort((e,t)=>e[0]-t[0]);for(let[,e,i,a]of r.slice(0,2+Math.floor(T()*3))){let r=6.2+T()*.5,o=.2+T()*.2;a<2.5||[.1,.25,.4,.55,.7,.85,1].some(s=>r+(a-r)*s-o<4.5&&t.edge(n.x+(e-n.x)*s,n.z+(i-n.z)*s)<.3)||ev(p,n.clone().setY(r),new j(e,a,i),o)}if(T()<.34)for(let[e,t]of[[.34,5.5],[.26,5.62]])for(let r=0;r<9;r++){let i=r/9*6.283,a=(r+1)/9*6.283,o=T()*.02;p.push(n.x+Math.cos(i)*e,t+Math.sin(i)*e,n.z+.16+o,n.x+Math.cos(a)*e,t+Math.sin(a)*e,n.z+.16+o)}}for(let r of e.roads)if(su.has(r.c)){let e=60+T()*110;C(r,2.4,(n,r,i)=>{(e+=3)>190&&eh(n,r)>262&&t.edge(n,r)>1.3&&S(`trafo`,n,r,i,.03,!0)&&(e=0)},4,()=>6)}else w.includes(r.c)&&C(r,.35,(e,a,o,s,c,l)=>{if(s>0||eh(e,a)<262||t.onMain(e,a)||T()<.35)return;let u=r.w+.7,d=[e-l[1]*u,a+l[0]*u];if(![[e,a],d].some(([e,r])=>e<E+.3||e>E+250-.3||r<D+.3||r>D+250-.3||t.edge(e,r)<.08||i(e,r)||n.blocked(e,r,.12))){for(let[t,r]of[[e,a],d])n.add([[t-.06,r-.06],[t+.06,r-.06],[t+.06,r+.06],[t-.06,r+.06]]);v.push({a:[e,a],b:d,id:Math.floor(T()*8)})}},40+T()*120,()=>150+T()*160);let F=cu(c*3571+l*65537+19),ee=[],te=[],ne=(e,t)=>ld.reduce((n,r)=>{let[i,a]=r.stand??r.at;return Math.min(n,Math.hypot(i-e,a-t))},999),re=(r,a,o)=>!n.blocked(r,a,o)&&!i(r,a)&&!t.underDeck(r,a)&&!tv(e,r,a)&&r>E+.6&&r<E+250-.6&&a>D+.6&&a<D+250-.6&&!e.rail.some(e=>e.some(([e,t])=>Math.hypot(e-r,t-a)<5));for(let n of e.roads){let e=su.has(n.c),r=w.includes(n.c);if(!e&&!r||Math.max(...n.p.map(e=>e[1]))>.3)continue;let i=n.p[n.p.length>>1],a=ne(i[0],i[2]),o=e?a<130?5:a<280?14:34:a<160?18:55;if(!e||eh(i[0],i[2])>240)for(let r of[1,-1]){let i=[],a=()=>{let t=i.reduce((e,t,n)=>n?e+Math.hypot(t[0]-i[n-1][0],t[1]-i[n-1][1]):0,0);if(t>12)for(let n=F()*.9;n<t/o;n++)g.push({path:i,length:t,at:F()*t*2,speed:.95+F()*.5,side:(F()-.5)*(e?1:.3),y:e?.17:.03,s:.93+F()*.12,...fh(F,`walk`)});i=[]};for(let o=1;o<n.p.length;o++){let[s,,c]=n.p[o-1],[l,,u]=n.p[o],d=Math.hypot(l-s,u-c)||1,f=(l-s)/d,p=(u-c)/d;for(let o=0;o<d;o+=1.5){let l=r*(n.w/2+(e?1.35:.05)),u=s+f*o-p*l,d=c+p*o+f*l;(e?t.edge(u,d)>.75&&!t.between(u,d):t.edge(u,d)>-.3&&!t.onMain(u,d))&&re(u,d,e?.62:.4)?i.push([u,d]):a()}}a()}if(e&&(a<190||eh(i[0],i[2])<220)){for(let e=1;e<n.p.length;e++)if(F()<.4){let[r,,i]=n.p[e-1],[a,,o]=n.p[e],s=Math.hypot(a-r,o-i)||1,c=-(o-i)/s*(n.w/2+.75),l=(a-r)/s*(n.w/2+.75),u=(r+a)/2,d=(i+o)/2;!t.mouth(u,d,3)&&[1,-1].every(e=>[-1,0,1].every(t=>re(u+c*e+(a-r)/s*t,d+l*e+(o-i)/s*t,.35))&&t.edge(u+c*e,d+l*e)>.3)&&te.push({a:[u+c,d+l],b:[u-c,d-l],y:.03,people:1+Math.floor(F()*2.6)})}}C(n,0,(i,a,o,s,c,l)=>{let u=e=>[i+s*-l[1]*e,a+s*l[0]*e],d=F(),f=F()*6.28;if(!dd(i,a)){if((e||n.c===`tertiary`)&&d<.07&&ee.filter(e=>e.k===`cow`).length<3){let[e,r]=u(F()<.3&&n.w>6.5&&!t.mouth(i,a)?-.7:1.5+F()*1.5);re(e,r,1.05)&&!t.between(e,r)&&(ee.push({k:`cow`,x:e,z:r,a:F()<.6?o:f,s:.88+F()*.2,c:m0.cow[Math.floor(F()*m0.cow.length)],lie:F()<.4}),m.push([e,r,1.1]))}else if(r&&d>.9)for(let e=Math.floor(F()*4);e>=0;e--){let[e,n]=[u(.9+F()*2.4),F()*2.4-1.2].flat(),r=e+l[0]*(F()*3-1.5),i=n+l[1]*(F()*3-1.5);re(r,i,.4)&&t.edge(r,i)>.25&&ee.push({k:`goat`,x:r,z:i,a:F()*6.28,s:.8+F()*.35,c:m0.goat[Math.floor(F()*m0.goat.length)],lie:F()<.3})}else if(d>.5&&d<.62){let[e,n]=u(.7+F()*1.2);re(e,n,.4)&&t.edge(e,n)>.2&&ee.push({k:`dog`,x:e,z:n,a:f,s:.9+F()*.22,c:m0.dog[Math.floor(F()*m0.dog.length)],lie:F()<.45})}}},8+F()*25,()=>24+F()*30)}for(let e=0;e<150;e++){let e=E+F()*250,n=D+F()*250,r=ne(e,n),i=t.edge(e,n);if(r>105||i<.7||i>7||F()<r/160||eh(e,n)<200||dd(e,n)||t.between(e,n)||!re(e,n,.75)||!x(e,n,.7))continue;let a=1+Math.floor(F()*2.7),o=F()*6.28;for(let r=0;r<a;r++){let s=o+r/a*6.28;h.push({x:e+(a>1?Math.cos(s)*.55:0),y:i<2.4&&t.onMain(e+.01,n)?.17:.03,z:n-(a>1?Math.sin(s)*.55:0),a:s+Math.PI,pose:a>1&&F()<.6?`talk`:`stand`,...fh(F)})}m.push([e,n,1])}for(let e of d.get(`pole`)??[])if(F()<.16)for(let t=Math.floor(F()*3);t>=0;t--){let t=(F()-.5)*1.5;ee.push({k:`crow`,x:e.x+t*Math.sin(e.a),z:e.z+t*Math.cos(e.a),y:8.25,a:e.a+(F()<.5?0:Math.PI)+F()*.6,s:1,c:[1,1,1],lie:!1})}for(let e=0;e<5;e++){let e=E+F()*250,n=D+F()*250;if(!(t.edge(e,n)<1.2||t.edge(e,n)>9))for(let r=2+Math.floor(F()*5);r>0;r--){let r=e+(F()-.5)*5,i=n+(F()-.5)*5;re(r,i,.3)&&t.edge(r,i)>.4&&ee.push({k:`crow`,x:r,z:i,a:F()*6.28,s:1,c:[1,1,1],lie:!1})}}let ie=(e,t)=>{let[n,r]=f0[e],i=Math.cos(t.a),a=Math.sin(t.a);y.push({kind:e,put:t,crew:h.filter(e=>{let o=e.x-t.x,s=e.z-t.z;return e.pose===`sit`&&Math.abs(o*i-s*a)<n/2+.3&&Math.abs(o*a+s*i)<r/2+.2})})},ae=[];for(let[e,n]of d)if(a(e)||e===`bus`)for(let r of n){if(y.some(e=>e.put===r)||t.edge(r.x,r.z)>.2)continue;let[n,i]=f0[e];if(t.mouth(r.x,r.z)){ie(e,r);continue}let a=t.near(r.x,r.z).filter(e=>e.s.main&&e.y<.6&&e.d<e.s.w/2+.3).sort((e,t)=>e.d-t.d)[0];if(!a)continue;let o=a.s.w/2-a.d+i/2;if(o>i+.6){ie(e,r);continue}if(a.s.o)continue;let s=a.s.b[0]-a.s.a[0],c=a.s.b[2]-a.s.a[2],l=Math.hypot(s,c)||1,u=s/l,d=c/l,f=Math.sign((r.x-a.px)*d-(r.z-a.pz)*u);ae.find(e=>{let t=e.tx*u+e.tz*d;return Math.abs(t)>.9&&e.side*Math.sign(t)!==f&&Math.abs((e.x-r.x)*u+(e.z-r.z)*d)<(e.long+n)/2+5&&Math.abs((e.x-r.x)*d-(e.z-r.z)*u)<a.s.w&&a.s.w-o-e.into<5.4})?ie(e,r):ae.push({x:r.x,z:r.z,long:n,into:o,side:f,tx:u,tz:d})}for(let[e,r]of d)if(a(e))for(let a of r){if(y.some(e=>e.put===a)||t.edge(a.x,a.z)>.3||t.onMain(a.x,a.z))continue;let r=t.near(a.x,a.z).filter(e=>e.s.w>2.2&&e.y<.6).sort((e,t)=>e.d-e.s.w/2-(t.d-t.s.w/2))[0];if(!r||r.d<.3)continue;let[s,c]=f0[e],l=(a.x-r.px)/r.d,u=(a.z-r.pz)/r.d,d=r.s.w/2+c/2-.12-r.d;if(d<.1)continue;let f=o(s,c,a.x,a.z,a.a),p=Math.cos(a.a),m=Math.sin(a.a);n.remove(f);let g=[1,.8,.6,.4,.2].map(e=>e*d).find(e=>[-.36,0,.36].every(t=>{let r=a.x+l*e+p*s*t,o=a.z+u*e-m*s*t;return!n.blocked(r,o,c/2+.06)&&!i(r,o)&&r>E+.3&&r<E+250-.3&&o>D+.3&&o<D+250-.3}))??0;if(g){M(f);for(let e of h){let t=e.x-a.x,n=e.z-a.z;e.pose===`sit`&&Math.abs(t*p-n*m)<s/2+.3&&Math.abs(t*m+n*p)<c/2+.2&&(e.x+=l*g,e.z+=u*g)}a.x+=l*g,a.z+=u*g,n.add(o(s,c,a.x,a.z,a.a))}else{let e=n.log;n.log=void 0,n.add(f),n.log=e}}for(let{kind:e,put:t,crew:n}of y){let r=d.get(e),i=r.indexOf(t);if(!(i<0)){r.splice(i,1),M(o(...f0[e],t.x,t.z,t.a));for(let e of n){let t=h.indexOf(e);t>=0&&h.splice(t,1)}}}let oe=(e,n)=>t.near(e,n).some(e=>e.s.river&&e.y>.3&&e.d<e.s.w/2+.6);if(e.roads.some(e=>e.b))for(let[e,t]of d){if(!f0[e])continue;let[n,r]=f0[e];d.set(e,t.filter(e=>{if(!oe(e.x,e.z))return!0;M(o(n,r,e.x,e.z,e.a));let t=Math.cos(e.a),i=Math.sin(e.a);for(let a=h.length-1;a>=0;a--){let o=h[a],s=o.x-e.x,c=o.z-e.z;Math.abs(s*t-c*i)<n/2+1&&Math.abs(s*i+c*t)<r/2+(o.pose===`sit`?0:1)&&h.splice(a,1)}return!1}))}return{puts:d,line:p,plants:f,people:h,walkers:g,hung:v,beasts:ee,fords:te}}function _0(e){let t=new G,n=new G,r=new I(`#a58a52`);for(let{a:i,b:a,id:o}of e){let e=new K(i,a),s=Math.min(.85,e.length/6.2),c=5.35;e.face(t,.12,e.length-.12,c,c+s,.015,gd(o));let l=new K(a,i);l.face(t,.12,l.length-.12,c,c+s,.015,gd(o));for(let t of[0,e.length])e.box(n,t-.045,t+.045,0,c+s+.3,-.045,.045,r)}return e.length?[{mat:`banner`,data:t.data(),cast:!1},{mat:`coat`,data:n.data(),cast:!0}]:[]}function ev(e,t,n,r){let i=t;for(let a=1;a<=8;a++){let o=a/8,s=t.clone().lerp(n,o);s.y-=r*4*o*(1-o),e.push(i.x,i.y,i.z,s.x,s.y,s.z),i=s}}function tv(e,t,n){return e.water.some(([e])=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r})}function nv(e,t,n){let r=!1;for(let i of e)for(let e=0,a=i.length-1;e<i.length;a=e++){let[o,s]=i[e],[c,l]=i[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}let rv=e=>e.split(`_`).map(Number),iv=e=>{let[t,n]=rv(e);return[-1,0,1].flatMap(e=>[-1,0,1].map(r=>`${t+e}_${n+r}`))},av=({at:[e,t],reach:n},r)=>{let[i,a]=rv(r);return Math.hypot(Math.max(i*250-e,0,e-(i+1)*250),Math.max(a*250-t,0,t-(a+1)*250))<n};function ov(e,t){let n=new rp,r=new sn;for(let t of e)n.add(t);for(let n of e){for(let e of n.buildings)e.k!==`station`&&r.add(e.p);dm(n,r,t),n.wet.length&&r.addAll(`wet`,n.wet)}return{roads:n,grid:r}}let sv=/* @__PURE__ */ new WeakMap,cv={parts:[],bushes:[],keep:()=>!1,walls:[],floors:[],tall:[]};function lv(e,t,n,r){let i=r?e.id:`${e.id}, making do`,a=sv.get(t)??/* @__PURE__ */ new Map;sv.set(t,a);let o=a.get(i);return o||(o=(async()=>{let i=await Promise.all(iv(e.home).map(e=>r?t(e):t(e).catch(()=>void 0))),a=i.filter(e=>e!==void 0);if(!i[4])return cv;let{roads:o,grid:s}=ov(a,n);return e.make(a,s,o)})(),a.set(i,o),o.catch(()=>a.delete(i))),o}function uv(e,t,n){if(!n.length)return;let r=(e,t)=>lu(n,e,t),i=[],a=(e,n,r)=>{for(let i=t.length-1;i>=0;i--){let a=t[i][0];a.length===4&&Math.hypot(a.reduce((e,t)=>e+t[0],0)/4-e,a.reduce((e,t)=>e+t[1],0)/4-n)<r&&t.splice(i,1)}};for(let[t,n]of e.puts){if(t===`deckLamp`)continue;let[s,c]=f0[t]??[.3,.3];e.puts.set(t,n.filter(e=>(e.y??0)>3||r(e.x,e.z)>1.9&&o(s,c,e.x,e.z,e.a).every(([e,t])=>r(e,t)>1.9)?!0:(a(e.x,e.z,.25),i.push([e.x,e.z,e.a,s,c]),!1)))}e.people=e.people.filter(e=>e.y>3||r(e.x,e.z)>1.9&&!i.some(([t,n,r,i,a])=>{let o=Math.cos(r),s=Math.sin(r),c=e.x-t,l=e.z-n;return Math.abs(c*o-l*s)<i/2+.6&&Math.abs(c*s+l*o)<a/2+.9})),e.plants=e.plants.filter(e=>r(e.x,e.z)>2.6||(a(e.x,e.z,.05),!1));let s=e=>e.some((t,n)=>{if(!n)return r(...t)<2.2;let[i,a]=e[n-1],o=Math.ceil(Math.hypot(t[0]-i,t[1]-a)/2);for(let e=1;e<=o;e++)if(r(i+(t[0]-i)*e/o,a+(t[1]-a)*e/o)<2.2)return!0;return!1});e.walkers=e.walkers.filter(e=>!s(e.path)),e.beasts=e.beasts.filter(e=>(e.y??0)>3||r(e.x,e.z)>2.6),e.fords=e.fords.filter(e=>!s([e.a,e.b]))}async function dv(e,t,n,r=0){let i=await Promise.all(iv(e).map(n=>n===e||r<2?t(n):t(n).catch(()=>void 0))),a=i[4];if(!a)throw Error(`There is no tile ${e}.`);let s=await Promise.all(u0.filter(t=>av(t,e)).map(async e=>({q:e,m:await lv(e,t,n,!0).catch(i=>{if(r<2)throw i;return lv(e,t,n,!1)})}))),{roads:c,grid:l}=ov(i.filter(e=>e!==void 0),n);for(let{q:e,m:t}of s)l.addAll(e.id,t.walls);let u=new sn;u.log=[];for(let e of a.buildings)e.k!==`station`&&u.add(e.p);dm(a,u,n,c);let{parts:d,tanks:f,masts:p,shops:m}=__(a,l,c);l.log=u.log;let h=g0(a,c,l,f,(e,t)=>s.some(({m:n})=>n.keep(e,t)),p);l.log=void 0,uv(h,u.log,i.flatMap(e=>e?.rail??[]));let g=s.filter(({q:t})=>t.home===e).map(({m:e})=>e),_=g.flatMap(e=>e.walls),v=new Set([...h.puts].flatMap(([e,t])=>f0[e]?t.map(t=>String(o(...f0[e],t.x,t.z,t.a)[0])):[]));return{id:e,parts:[...fp(a,c,250,n),...d,..._0(h.hung),...structuredClone(g.flatMap(e=>e.parts))],puts:[...h.puts],line:new Float32Array(h.line),plants:[...h.plants,...g.flatMap(e=>e.bushes)],people:[...h.people,...g.flatMap(e=>e.folk??[])],walkers:[...h.walkers,...g.flatMap(e=>e.strollers??[])],shops:m,beasts:h.beasts,fords:h.fords,walls:[...u.log,...a.wet,..._],hard:[...u.log,..._].filter(e=>!v.has(String(e[0][0]))),site:{walls:_.length},floors:[...(a.platform??[]).map(e=>[.85,e]),...g.flatMap(e=>e.floors)],tall:[...a.buildings.filter(e=>e.k!==`station`).map(e=>[e.p]),...g.flatMap(e=>e.tall.map(e=>[e])),...(h.puts.get(`bus`)??[]).map(e=>[o(10.2,2.7,e.x,e.z,e.a)])],roads:a.roads,map:{water:a.water,road:a.road,rail:a.rail,walk:a.walk,buildings:a.buildings.map(({p:e,k:t})=>({p:e,k:t}))}}}let fv=e=>[e.line.buffer,...e.parts.flatMap(({data:e})=>Object.values(e).filter(e=>e!==void 0).map(e=>e.buffer))],pv=/* @__PURE__ */ new Map,mv=``,hv=/* @__PURE__ */ new Set,gv=[0,0,0,0],_v=e=>{if(!hv.has(e))return Promise.resolve(void 0);let t=pv.get(e);return t?(pv.delete(e),pv.set(e,t)):((t=fetch(`${mv}${e}.json`).then(async t=>{if(!t.ok)throw Error(`Map file ${e} did not load (${t.status}).`);if(!t.headers.get(`content-type`)?.includes(`json`))throw Error(`Map file ${e} is missing on the server. If the map was just rebuilt, restart the server.`);return{...await t.json(),id:e}})).catch(()=>pv.delete(e)),pv.set(e,t),pv.size>70&&pv.delete(pv.keys().next().value)),t};addEventListener(`message`,async({data:e})=>{if(e.setup)({base:mv,extent:gv}=e.setup),hv=new Set(e.setup.ids);else try{let t=await dv(e.id,_v,gv,e.tries);postMessage({id:e.id,built:t},{transfer:fv(t)})}catch(t){postMessage({id:e.id,error:t instanceof Error?t.message:String(t)})}})})();