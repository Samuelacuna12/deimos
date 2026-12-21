/*! Three.js
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{var an={i:12,ref:"DM-C13",f:"C",mm:38,len:45,n:"Ónix",id:"9039",l:!0,col:"Negro laca",dial:"#111113",ink:"#edb68d",h:"Hoja",ix:"Cuñas",s:"negro",back:"Ciego",finish:"Laca brillante",box:"Acero 316L",th:10.2,k:"onyx",sy:38,cierre:"presión",glass:"Zafiro con antirreflejo interior",nota:"El carro de DEIMOS queda grabado en el centro del fondo macizo de acero. Las asas delgadas se curvan hacia la muñeca y se unen al cuero negro.",story:"Las agujas de hoja y los índices en tono oro rosa destacan sobre la laca negra. El bisel pulido se prolonga en cuatro asas curvas."};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var gl=0,Ja=1,_l=2;var $a=1,xl=2,wn=3,Fn=0,Be=1,En=2,kn=0,gi=1,Ka=2,Qa=3,ja=4,vl=5,Qn=100,yl=101,Ml=102,Sl=103,bl=104,Tl=200,wl=201,El=202,Al=203,Nr=204,Fr=205,Cl=206,Rl=207,Il=208,Pl=209,Ll=210,Dl=211,Ul=212,Nl=213,Fl=214,lo=0,ho=1,uo=2,_i=3,fo=4,po=5,mo=6,go=7,tc=0,Ol=1,Bl=2,Vn=0,zl=1,kl=2,Vl=3,_o=4,Gl=5,Hl=6,Wl=7;var ec=300,Ei=301,Ai=302,rs=303,xo=304,tr=306,jn=1e3,Kn=1001,Or=1002,We=1003,Xl=1004;var er=1005;var Je=1006,vo=1007;var ii=1008,nc=1008,pn=1009,ic=1010,sc=1011,os=1012,yo=1013,si=1014,sn=1015,as=1016,Mo=1017,So=1018,cs=1020,rc=35902,oc=35899,ac=1021,cc=1022,Ie=1023,Ji=1026,ls=1027,lc=1028,bo=1029,hc=1030,To=1031;var wo=1033,nr=33776,ir=33777,sr=33778,rr=33779,Eo=35840,Ao=35841,Co=35842,Ro=35843,Io=36196,Po=37492,Lo=37496,Do=37808,Uo=37809,No=37810,Fo=37811,Oo=37812,Bo=37813,zo=37814,ko=37815,Vo=37816,Go=37817,Ho=37818,Wo=37819,Xo=37820,qo=37821,Yo=36492,Zo=36494,Jo=36495,$o=36283,Ko=36284,Qo=36285,jo=36286;var As=2300,Br=2301,Ur=2302,Ba=2400,za=2401,ka=2402;var ql=3200,Yl=3201;var uc=0,Zl=1,Gn="",ue="srgb",xi="srgb-linear",Cs="linear",te="srgb";var mi=7680;var Va=519,Jl=512,$l=513,Kl=514,fc=515,Ql=516,jl=517,th=518,eh=519,Ga=35044;var dc="300 es",un=2e3,Rs=2001;var On=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ua=Math.PI/180,zr=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function cu(i,t){return(i%t+t)%t}function fa(i,t,e){return(1-e)*i+e*t}function vs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function He(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*_,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let A=Math.sqrt(S),E=Math.atan2(A,p*M);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}let x=a*M;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+_*x,m===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return da.copy(this).projectOnVector(t),this.sub(da)}reflect(t){return this.sub(da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},da=new z,Yc=new Bn,Wt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],M=s[1],S=s[4],x=s[7],A=s[2],E=s[5],C=s[8];return r[0]=o*_+a*M+l*A,r[3]=o*m+a*S+l*E,r[6]=o*p+a*x+l*C,r[1]=c*_+h*M+u*A,r[4]=c*m+h*S+u*E,r[7]=c*p+h*x+u*C,r[2]=d*_+f*M+g*A,r[5]=d*m+f*S+g*E,r[8]=d*p+f*x+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(pa.makeScale(t,e)),this}rotate(t){return this.premultiply(pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pa=new Wt;function pc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Is(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nh(){let i=Is("canvas");return i.style.display="block",i}var Zc={};function $i(i){i in Zc||(Zc[i]=!0,console.warn(i))}function ih(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Jc=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$c=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lu(){let i={enabled:!0,workingColorSpace:xi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===te&&(s.r=Nn(s.r),s.g=Nn(s.g),s.b=Nn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===te&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gn?Cs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return $i("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return $i("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xi]:{primaries:t,whitePoint:n,transfer:Cs,toXYZ:Jc,fromXYZ:$c,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ue},outputColorSpaceConfig:{drawingBufferColorSpace:ue}},[ue]:{primaries:t,whitePoint:n,transfer:te,toXYZ:Jc,fromXYZ:$c,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ue}}}),i}var Kt=lu();function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fi,kr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fi===void 0&&(Fi=Is("canvas")),Fi.width=t.width,Fi.height=t.height;let s=Fi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Is("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Nn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hu=0,Ki=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ma(s[o].image)):r.push(ma(s[o]))}else r=ma(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ma(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var uu=0,ga=new z,Fe=class i extends On{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=Je,o=ii,a=Ie,l=pn,c=i.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=hs(),this.name="",this.source=new Ki(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ga).x}get height(){return this.source.getSize(ga).y}get depth(){return this.source.getSize(ga).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ec)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jn:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case Or:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jn:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case Or:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=ec;Fe.DEFAULT_ANISOTROPY=1;var de=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,x=(f+1)/2,A=(p+1)/2,E=(h+d)/4,C=(u+_)/4,I=(g+m)/4;return S>x&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=C/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=I/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=C/r,s=I/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vr=class extends On{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Fe(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ki(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Vr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ps=class extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gr=class extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,cn):cn.fromBufferAttribute(r,o),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(t.matrixWorld),this.union(dr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ys),pr.subVectors(this.max,ys),Oi.subVectors(t.a,ys),Bi.subVectors(t.b,ys),zi.subVectors(t.c,ys),Wn.subVectors(Bi,Oi),Xn.subVectors(zi,Bi),ui.subVectors(Oi,zi);let e=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-ui.z,ui.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,ui.z,0,-ui.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-ui.y,ui.x,0];return!_a(e,Oi,Bi,zi,pr)||(e=[1,0,0,0,1,0,0,0,1],!_a(e,Oi,Bi,zi,pr))?!1:(mr.crossVectors(Wn,Xn),e=[mr.x,mr.y,mr.z],_a(e,Oi,Bi,zi,pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},In=[new z,new z,new z,new z,new z,new z,new z,new z],cn=new z,dr=new yn,Oi=new z,Bi=new z,zi=new z,Wn=new z,Xn=new z,ui=new z,ys=new z,pr=new z,mr=new z,fi=new z;function _a(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fi.fromArray(i,r);let a=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),l=t.dot(fi),c=e.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var fu=new yn,Ms=new z,xa=new z,Qi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):fu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);let e=Ms.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ms,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(xa)),this.expandByPoint(Ms.copy(t.center).sub(xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pn=new z,va=new z,gr=new z,qn=new z,ya=new z,_r=new z,Ma=new z,Hr=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){va.copy(t).add(e).multiplyScalar(.5),gr.copy(e).sub(t).normalize(),qn.copy(this.origin).sub(va);let r=t.distanceTo(e)*.5,o=-this.direction.dot(gr),a=qn.dot(this.direction),l=-qn.dot(gr),c=qn.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(va).addScaledVector(gr,d),f}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);let n=Pn.dot(this.direction),s=Pn.dot(Pn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,s,r){ya.subVectors(e,t),_r.subVectors(n,t),Ma.crossVectors(ya,_r);let o=this.direction.dot(Ma),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qn.subVectors(this.origin,t);let l=a*this.direction.dot(_r.crossVectors(qn,_r));if(l<0)return null;let c=a*this.direction.dot(ya.cross(qn));if(c<0||l+c>o)return null;let h=-a*qn.dot(Ma);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ki.setFromMatrixColumn(t,0).length(),r=1/ki.setFromMatrixColumn(t,1).length(),o=1/ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(du,t,pu)}lookAt(t,e,n){let s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Yn.crossVectors(n,Ye),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Yn.crossVectors(n,Ye)),Yn.normalize(),xr.crossVectors(Ye,Yn),s[0]=Yn.x,s[4]=xr.x,s[8]=Ye.x,s[1]=Yn.y,s[5]=xr.y,s[9]=Ye.y,s[2]=Yn.z,s[6]=xr.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],S=n[7],x=n[11],A=n[15],E=s[0],C=s[4],I=s[8],b=s[12],y=s[1],P=s[5],V=s[9],Z=s[13],U=s[2],W=s[6],k=s[10],st=s[14],G=s[3],at=s[7],ut=s[11],rt=s[15];return r[0]=o*E+a*y+l*U+c*G,r[4]=o*C+a*P+l*W+c*at,r[8]=o*I+a*V+l*k+c*ut,r[12]=o*b+a*Z+l*st+c*rt,r[1]=h*E+u*y+d*U+f*G,r[5]=h*C+u*P+d*W+f*at,r[9]=h*I+u*V+d*k+f*ut,r[13]=h*b+u*Z+d*st+f*rt,r[2]=g*E+_*y+m*U+p*G,r[6]=g*C+_*P+m*W+p*at,r[10]=g*I+_*V+m*k+p*ut,r[14]=g*b+_*Z+m*st+p*rt,r[3]=M*E+S*y+x*U+A*G,r[7]=M*C+S*P+x*W+A*at,r[11]=M*I+S*V+x*k+A*ut,r[15]=M*b+S*Z+x*st+A*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],M=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,S=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,x=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,A=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,E=e*M+n*S+s*x+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return t[0]=M*C,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*C,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*C,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*C,t[4]=S*C,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*C,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*C,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*C,t[8]=x*C,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*C,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*C,t[12]=A*C,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*C,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*C,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,M=l*c,S=l*h,x=l*u,A=n.x,E=n.y,C=n.z;return s[0]=(1-(_+p))*A,s[1]=(f+x)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(f-x)*E,s[5]=(1-(d+p))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(g+S)*C,s[9]=(m-M)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ki.set(s[0],s[1],s[2]).length(),o=ki.set(s[4],s[5],s[6]).length(),a=ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ln.copy(this);let c=1/r,h=1/o,u=1/a;return ln.elements[0]*=c,ln.elements[1]*=c,ln.elements[2]*=c,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=u,ln.elements[9]*=u,ln.elements[10]*=u,e.setFromRotationMatrix(ln),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=un,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===un)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Rs)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=un,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===un)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Rs)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ki=new z,ln=new ge,du=new z(0,0,0),pu=new z(1,1,1),Yn=new z,xr=new z,Ye=new z,Kc=new ge,Qc=new Bn,fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qc.setFromEuler(this),this.setFromQuaternion(Qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mu=0,jc=new z,Vi=new Bn,Ln=new ge,vr=new z,Ss=new z,gu=new z,_u=new Bn,tl=new z(1,0,0),el=new z(0,1,0),nl=new z(0,0,1),il={type:"added"},xu={type:"removed"},Gi={type:"childadded",child:null},Sa={type:"childremoved",child:null},Re=class i extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new fn,n=new Bn,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Wt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(tl,t)}rotateY(t){return this.rotateOnAxis(el,t)}rotateZ(t){return this.rotateOnAxis(nl,t)}translateOnAxis(t,e){return jc.copy(t).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tl,t)}translateY(t){return this.translateOnAxis(el,t)}translateZ(t){return this.translateOnAxis(nl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vr.copy(t):vr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(Ss,vr,this.up):Ln.lookAt(vr,Ss,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(Ln),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(il),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xu),Sa.child=t,this.dispatchEvent(Sa),Sa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(il),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,t,gu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,_u,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Re.DEFAULT_UP=new z(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hn=new z,Dn=new z,ba=new z,Un=new z,Hi=new z,Wi=new z,sl=new z,Ta=new z,wa=new z,Ea=new z,Aa=new de,Ca=new de,Ra=new de,$n=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hn.subVectors(t,e),s.cross(hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hn.subVectors(s,e),Dn.subVectors(n,e),ba.subVectors(t,e);let o=hn.dot(hn),a=hn.dot(Dn),l=hn.dot(ba),c=Dn.dot(Dn),h=Dn.dot(ba),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(o,Un.y),l.addScaledVector(a,Un.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Aa.setScalar(0),Ca.setScalar(0),Ra.setScalar(0),Aa.fromBufferAttribute(t,e),Ca.fromBufferAttribute(t,n),Ra.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Aa,r.x),o.addScaledVector(Ca,r.y),o.addScaledVector(Ra,r.z),o}static isFrontFacing(t,e,n,s){return hn.subVectors(n,e),Dn.subVectors(t,e),hn.cross(Dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),hn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Hi.subVectors(s,n),Wi.subVectors(r,n),Ta.subVectors(t,n);let l=Hi.dot(Ta),c=Wi.dot(Ta);if(l<=0&&c<=0)return e.copy(n);wa.subVectors(t,s);let h=Hi.dot(wa),u=Wi.dot(wa);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Hi,o);Ea.subVectors(t,r);let f=Hi.dot(Ea),g=Wi.dot(Ea);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Wi,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return sl.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(sl,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Hi,o).addScaledVector(Wi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},yr={h:0,s:0,l:0};function Ia(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=cu(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ia(o,r,t+1/3),this.g=Ia(o,r,t),this.b=Ia(o,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ue){let n=sh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ue){return Kt.workingToColorSpace(Ae.copy(this),t),Math.round(Yt(Ae.r*255,0,255))*65536+Math.round(Yt(Ae.g*255,0,255))*256+Math.round(Yt(Ae.b*255,0,255))}getHexString(t=ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Ae.copy(this),e);let n=Ae.r,s=Ae.g,r=Ae.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=ue){Kt.workingToColorSpace(Ae.copy(this),t);let e=Ae.r,n=Ae.g,s=Ae.b;return t!==ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(yr);let n=fa(Zn.h,yr.h,e),s=fa(Zn.s,yr.s,e),r=fa(Zn.l,yr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ae=new Zt;Zt.NAMES=sh;var vu=0,ti=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=gi,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nr,this.blendDst=Fr,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=_i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Va,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mi,this.stencilZFail=mi,this.stencilZPass=mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nr&&(n.blendSrc=this.blendSrc),this.blendDst!==Fr&&(n.blendDst=this.blendDst),this.blendEquation!==Qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Va&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ds=class extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var _e=new z,Mr=new yt,yu=0,be=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ga,this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mr.fromBufferAttribute(this,e),Mr.applyMatrix3(t),this.setXY(e,Mr.x,Mr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=He(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vs(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vs(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vs(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array),r=He(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ga&&(t.usage=this.usage),t}};var Us=class extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ns=class extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Mu=0,en=new ge,Pa=new Re,Xi=new z,Ze=new yn,bs=new yn,Me=new z,pe=class i extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pc(t)?Ns:Us)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return Pa.lookAt(t),Pa.updateMatrix(),this.applyMatrix4(Pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];bs.setFromBufferAttribute(a),this.morphTargetsRelative?(Me.addVectors(Ze.min,bs.min),Ze.expandByPoint(Me),Me.addVectors(Ze.max,bs.max),Ze.expandByPoint(Me)):(Ze.expandByPoint(bs.min),Ze.expandByPoint(bs.max))}Ze.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Me.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Me));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Me.fromBufferAttribute(a,c),l&&(Xi.fromBufferAttribute(t,c),Me.add(Xi)),s=Math.max(s,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new z,l[I]=new z;let c=new z,h=new z,u=new z,d=new yt,f=new yt,g=new yt,_=new z,m=new z;function p(I,b,y){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[I].add(_),a[b].add(_),a[y].add(_),l[I].add(m),l[b].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,b=M.length;I<b;++I){let y=M[I],P=y.start,V=y.count;for(let Z=P,U=P+V;Z<U;Z+=3)p(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let S=new z,x=new z,A=new z,E=new z;function C(I){A.fromBufferAttribute(s,I),E.copy(A);let b=a[I];S.copy(b),S.sub(A.multiplyScalar(A.dot(b))).normalize(),x.crossVectors(E,b);let P=x.dot(l[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,P)}for(let I=0,b=M.length;I<b;++I){let y=M[I],P=y.start,V=y.count;for(let Z=P,U=P+V;Z<U;Z+=3)C(t.getX(Z+0)),C(t.getX(Z+1)),C(t.getX(Z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new be(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rl=new ge,di=new Hr,Sr=new Qi,ol=new z,br=new z,Tr=new z,wr=new z,La=new z,Er=new z,al=new z,Ar=new z,xe=class extends Re{constructor(t=new pe,e=new Ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Er.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(La.fromBufferAttribute(u,t),o?Er.addScaledVector(La,h):Er.addScaledVector(La.sub(e),h))}e.add(Er)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(r),di.copy(t.ray).recast(t.near),!(Sr.containsPoint(di.origin)===!1&&(di.intersectSphere(Sr,ol)===null||di.origin.distanceToSquared(ol)>(t.far-t.near)**2))&&(rl.copy(r).invert(),di.copy(t.ray).applyMatrix4(rl),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,A=S;x<A;x+=3){let E=a.getX(x),C=a.getX(x+1),I=a.getX(x+2);s=Cr(this,p,t,n,c,h,u,E,C,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);s=Cr(this,o,t,n,c,h,u,M,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,A=S;x<A;x+=3){let E=x,C=x+1,I=x+2;s=Cr(this,p,t,n,c,h,u,E,C,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=m,S=m+1,x=m+2;s=Cr(this,o,t,n,c,h,u,M,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Su(i,t,e,n,s,r,o,a){let l;if(t.side===Be?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Fn,a),l===null)return null;Ar.copy(a),Ar.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ar);return c<e.near||c>e.far?null:{distance:c,point:Ar.clone(),object:i}}function Cr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,br),i.getVertexPosition(l,Tr),i.getVertexPosition(c,wr);let h=Su(i,t,e,n,br,Tr,wr,al);if(h){let u=new z;$n.getBarycoord(al,br,Tr,wr,u),s&&(h.uv=$n.getInterpolatedAttribute(s,a,l,c,u,new yt)),r&&(h.uv1=$n.getInterpolatedAttribute(r,a,l,c,u,new yt)),o&&(h.normal=$n.getInterpolatedAttribute(o,a,l,c,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new z,materialIndex:0};$n.getNormal(br,Tr,wr,d.normal),h.face=d,h.barycoord=u}return h}var nn=class i extends pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function g(_,m,p,M,S,x,A,E,C,I,b){let y=x/C,P=A/I,V=x/2,Z=A/2,U=E/2,W=C+1,k=I+1,st=0,G=0,at=new z;for(let ut=0;ut<k;ut++){let rt=ut*P-Z;for(let K=0;K<W;K++){let lt=K*y-V;at[_]=lt*M,at[m]=rt*S,at[p]=U,c.push(at.x,at.y,at.z),at[_]=0,at[m]=0,at[p]=E>0?1:-1,h.push(at.x,at.y,at.z),u.push(K/C),u.push(1-ut/I),st+=1}}for(let ut=0;ut<I;ut++)for(let rt=0;rt<C;rt++){let K=d+rt+W*ut,lt=d+rt+W*(ut+1),bt=d+(rt+1)+W*(ut+1),Tt=d+(rt+1)+W*ut;l.push(K,lt,Tt),l.push(lt,bt,Tt),G+=6}a.addGroup(f,G,b),f+=G,d+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ci(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Pe(i){let t={};for(let e=0;e<i.length;e++){let n=Ci(i[e]);for(let s in n)t[s]=n[s]}return t}function bu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var rh={clone:Ci,merge:Pe},Tu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tu,this.fragmentShader=wu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ci(t.uniforms),this.uniformsGroups=bu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Fs=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Jn=new z,cl=new yt,ll=new yt,Ce=class extends Fs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,cl,ll),e.subVectors(ll,cl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ua*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qi=-90,Yi=1,Wr=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ce(qi,Yi,t,e);s.layers=this.layers,this.add(s);let r=new Ce(qi,Yi,t,e);r.layers=this.layers,this.add(r);let o=new Ce(qi,Yi,t,e);o.layers=this.layers,this.add(o);let a=new Ce(qi,Yi,t,e);a.layers=this.layers,this.add(a);let l=new Ce(qi,Yi,t,e);l.layers=this.layers,this.add(l);let c=new Ce(qi,Yi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Os=class extends Fe{constructor(t=[],e=Ei,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xr=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Os(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new nn(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:kn});r.uniforms.tEquirect.value=e;let o=new xe(s,r),a=e.minFilter;return e.minFilter===ii&&(e.minFilter=Je),new Wr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Se=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},Eu={type:"move"},ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Eu)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Bs=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var vi=class extends Fe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=We,h=We,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Da=new z,Au=new z,Cu=new Wt,_n=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Da.subVectors(n,e).cross(Au.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Da),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cu.getNormalMatrix(t),s=this.coplanarPoint(Da).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},pi=new Qi,Ru=new yt(.5,.5),Rr=new z,ts=class{constructor(t=new _n,e=new _n,n=new _n,s=new _n,r=new _n,o=new _n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=un,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],S=r[13],x=r[14],A=r[15];if(s[0].setComponents(c-o,f-h,p-g,A-M).normalize(),s[1].setComponents(c+o,f+h,p+g,A+M).normalize(),s[2].setComponents(c+a,f+u,p+_,A+S).normalize(),s[3].setComponents(c-a,f-u,p-_,A-S).normalize(),n)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,f-d,p-m,A-x).normalize();else if(s[4].setComponents(c-l,f-d,p-m,A-x).normalize(),e===un)s[5].setComponents(c+l,f+d,p+m,A+x).normalize();else if(e===Rs)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){pi.center.set(0,0,0);let e=Ru.distanceTo(t.center);return pi.radius=.7071067811865476+e,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Rr.x=s.normal.x>0?t.max.x:t.min.x,Rr.y=s.normal.y>0?t.max.y:t.min.y,Rr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $e=class extends Fe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},zs=class extends Fe{constructor(t,e,n=si,s,r,o,a=We,l=We,c,h=Ji,u=1){if(h!==Ji&&h!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ki(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ks=class extends Fe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var zn=class i extends pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;M(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function M(){let x=new z,A=new z,E=0,C=(e-t)/n;for(let I=0;I<=r;I++){let b=[],y=I/r,P=y*(e-t)+t;for(let V=0;V<=s;V++){let Z=V/s,U=Z*l+a,W=Math.sin(U),k=Math.cos(U);A.x=P*W,A.y=-y*n+m,A.z=P*k,u.push(A.x,A.y,A.z),x.set(W,C,k).normalize(),d.push(x.x,x.y,x.z),f.push(Z,1-y),b.push(g++)}_.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){let y=_[b][I],P=_[b+1][I],V=_[b+1][I+1],Z=_[b][I+1];(t>0||b!==0)&&(h.push(y,P,Z),E+=3),(e>0||b!==r-1)&&(h.push(P,V,Z),E+=3)}c.addGroup(p,E,0),p+=E}function S(x){let A=g,E=new yt,C=new z,I=0,b=x===!0?t:e,y=x===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let P=g;for(let V=0;V<=s;V++){let U=V/s*l+a,W=Math.cos(U),k=Math.sin(U);C.x=b*k,C.y=m*y,C.z=b*W,u.push(C.x,C.y,C.z),d.push(0,y,0),E.x=W*.5+.5,E.y=k*.5*y+.5,f.push(E.x,E.y),g++}for(let V=0;V<s;V++){let Z=A+V,U=P+V;x===!0?h.push(U,U+1,Z):h.push(U+1,U,Z),I+=3}c.addGroup(p,I,x===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Oe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new yt:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],o=[],a=new z,l=new ge;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Yt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},es=class extends Oe{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qr=class extends es{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ir=new z,Ua=new gc,Na=new gc,Fa=new gc,Mn=class extends Oe{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ir.subVectors(s[0],s[1]).add(s[0]),c=Ir);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ir.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ir),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ua.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),Na.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Fa.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Ua.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Na.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Fa.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ua.calc(l),Na.calc(l),Fa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hl(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Iu(i,t){let e=1-i;return e*e*t}function Pu(i,t){return 2*(1-i)*i*t}function Lu(i,t){return i*i*t}function ws(i,t,e,n){return Iu(i,t)+Pu(i,e)+Lu(i,n)}function Du(i,t){let e=1-i;return e*e*e*t}function Uu(i,t){let e=1-i;return 3*e*e*i*t}function Nu(i,t){return 3*(1-i)*i*i*t}function Fu(i,t){return i*i*i*t}function Es(i,t,e,n,s){return Du(i,t)+Uu(i,e)+Nu(i,n)+Fu(i,s)}var Vs=class extends Oe{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Es(t,s.x,r.x,o.x,a.x),Es(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yr=class extends Oe{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Es(t,s.x,r.x,o.x,a.x),Es(t,s.y,r.y,o.y,a.y),Es(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gs=class extends Oe{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends Oe{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hs=class extends Oe{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ws(t,s.x,r.x,o.x),ws(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ws=class extends Oe{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ws(t,s.x,r.x,o.x),ws(t,s.y,r.y,o.y),ws(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xs=class extends Oe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(hl(a,l.x,c.x,h.x,u.x),hl(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Jr=Object.freeze({__proto__:null,ArcCurve:qr,CatmullRomCurve3:Mn,CubicBezierCurve:Vs,CubicBezierCurve3:Yr,EllipseCurve:es,LineCurve:Gs,LineCurve3:Zr,QuadraticBezierCurve:Hs,QuadraticBezierCurve3:Ws,SplineCurve:Xs}),$r=class extends Oe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jr[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Jr[s.type]().fromJSON(s))}return this}},Sn=class extends $r{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Gs(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Hs(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Vs(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Xs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new es(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},re=class extends Sn{constructor(t){super(t),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Sn().fromJSON(s))}return this}};function Ou(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=oh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Gu(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return qs(r,o,e,a,l,c,0),o}function oh(i,t,e,n,s){let r;if(s===ju(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=ul(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ul(o/n|0,i[o],i[o+1],r);return r&&ns(r,r.next)&&(Zs(r),r=r.next),r}function yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ns(e,e.next)||fe(e.prev,e,e.next)===0)){if(Zs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function qs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Yu(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?zu(i,n,s,r):Bu(i)){t.push(l.i,i.i,c.i),Zs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ku(yi(i),t),qs(i,t,e,n,s,r,2)):o===2&&Vu(i,t,e,n,s,r):qs(yi(i),t,e,n,s,r,1);break}}}function Bu(i){let t=i.prev,e=i,n=i.next;if(fe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ts(s,a,r,l,o,c,g.x,g.y)&&fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zu(i,t,e,n){let s=i.prev,r=i,o=i.next;if(fe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),_=Math.max(a,l,c),m=Math.max(h,u,d),p=Ha(f,g,t,e,n),M=Ha(_,m,t,e,n),S=i.prevZ,x=i.nextZ;for(;S&&S.z>=p&&x&&x.z<=M;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&Ts(a,h,l,u,c,d,S.x,S.y)&&fe(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ts(a,h,l,u,c,d,x.x,x.y)&&fe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&Ts(a,h,l,u,c,d,S.x,S.y)&&fe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ts(a,h,l,u,c,d,x.x,x.y)&&fe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ku(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ns(n,s)&&ch(n,e,e.next,s)&&Ys(n,s)&&Ys(s,n)&&(t.push(n.i,e.i,s.i),Zs(e),Zs(e.next),e=i=s),e=e.next}while(e!==i);return yi(e)}function Vu(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$u(o,a)){let l=lh(o,a);o=yi(o,o.next),l=yi(l,l.next),qs(o,t,e,n,s,r,0),qs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Gu(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=oh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ju(c))}s.sort(Hu);for(let r=0;r<s.length;r++)e=Wu(s[r],e);return e}function Hu(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Wu(i,t){let e=Xu(i,t);if(!e)return t;let n=lh(e,i);return yi(n,n.next),yi(e,e.next)}function Xu(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ns(i,e))return e;do{if(ns(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ah(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Ys(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&qu(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function qu(i,t){return fe(i.prev,i,t.prev)<0&&fe(t.next,i,i.next)<0}function Yu(i,t,e,n){let s=i;do s.z===0&&(s.z=Ha(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Zu(s)}function Zu(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ha(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ju(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ah(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ts(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&ah(i,t,e,n,s,r,o,a)}function $u(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ku(i,t)&&(Ys(i,t)&&Ys(t,i)&&Qu(i,t)&&(fe(i.prev,i,t.prev)||fe(i,t.prev,t))||ns(i,t)&&fe(i.prev,i,i.next)>0&&fe(t.prev,t,t.next)>0)}function fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ns(i,t){return i.x===t.x&&i.y===t.y}function ch(i,t,e,n){let s=Lr(fe(i,t,e)),r=Lr(fe(i,t,n)),o=Lr(fe(e,n,i)),a=Lr(fe(e,n,t));return!!(s!==r&&o!==a||s===0&&Pr(i,e,t)||r===0&&Pr(i,n,t)||o===0&&Pr(e,i,n)||a===0&&Pr(e,t,n))}function Pr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Lr(i){return i>0?1:i<0?-1:0}function Ku(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ch(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ys(i,t){return fe(i.prev,i,i.next)<0?fe(i,t,i.next)>=0&&fe(i,i.prev,t)>=0:fe(i,t,i.prev)<0||fe(i,i.next,t)<0}function Qu(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function lh(i,t){let e=Wa(i.i,i.x,i.y),n=Wa(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ul(i,t,e,n){let s=Wa(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Zs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wa(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ju(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Xa=class{static triangulate(t,e,n=2){return Ou(t,e,n)}},xn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];fl(t),dl(n,t);let o=t.length;e.forEach(fl);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,dl(n,e[l]);let a=Xa.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function fl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var bn=class i extends pe{constructor(t=new re([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:tf,S,x=!1,A,E,C,I;p&&(S=p.getSpacedPoints(h),x=!0,d=!1,A=p.computeFrenetFrames(h,!1),E=new z,C=new z,I=new z),d||(m=0,f=0,g=0,_=0);let b=a.extractPoints(c),y=b.shape,P=b.holes;if(!xn.isClockWise(y)){y=y.reverse();for(let pt=0,ht=P.length;pt<ht;pt++){let tt=P[pt];xn.isClockWise(tt)&&(P[pt]=tt.reverse())}}function Z(pt){let tt=10000000000000001e-36,ot=pt[0];for(let Mt=1;Mt<=pt.length;Mt++){let mt=Mt%pt.length,wt=pt[mt],Ot=wt.x-ot.x,Nt=wt.y-ot.y,w=Ot*Ot+Nt*Nt,v=Math.max(Math.abs(wt.x),Math.abs(wt.y),Math.abs(ot.x),Math.abs(ot.y)),X=tt*v*v;if(w<=X){pt.splice(mt,1),Mt--;continue}ot=wt}}Z(y),P.forEach(Z);let U=P.length,W=y;for(let pt=0;pt<U;pt++){let ht=P[pt];y=y.concat(ht)}function k(pt,ht,tt){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),pt.clone().addScaledVector(ht,tt)}let st=y.length;function G(pt,ht,tt){let ot,Mt,mt,wt=pt.x-ht.x,Ot=pt.y-ht.y,Nt=tt.x-pt.x,w=tt.y-pt.y,v=wt*wt+Ot*Ot,X=wt*w-Ot*Nt;if(Math.abs(X)>Number.EPSILON){let nt=Math.sqrt(v),N=Math.sqrt(Nt*Nt+w*w),D=ht.x-Ot/nt,Q=ht.y+wt/nt,q=tt.x-w/N,L=tt.y+Nt/N,B=((q-D)*w-(L-Q)*Nt)/(wt*w-Ot*Nt);ot=D+wt*B-pt.x,Mt=Q+Ot*B-pt.y;let F=ot*ot+Mt*Mt;if(F<=2)return new yt(ot,Mt);mt=Math.sqrt(F/2)}else{let nt=!1;wt>Number.EPSILON?Nt>Number.EPSILON&&(nt=!0):wt<-Number.EPSILON?Nt<-Number.EPSILON&&(nt=!0):Math.sign(Ot)===Math.sign(w)&&(nt=!0),nt?(ot=-Ot,Mt=wt,mt=Math.sqrt(v)):(ot=wt,Mt=Ot,mt=Math.sqrt(v/2))}return new yt(ot/mt,Mt/mt)}let at=[];for(let pt=0,ht=W.length,tt=ht-1,ot=pt+1;pt<ht;pt++,tt++,ot++)tt===ht&&(tt=0),ot===ht&&(ot=0),at[pt]=G(W[pt],W[tt],W[ot]);let ut=[],rt,K=at.concat();for(let pt=0,ht=U;pt<ht;pt++){let tt=P[pt];rt=[];for(let ot=0,Mt=tt.length,mt=Mt-1,wt=ot+1;ot<Mt;ot++,mt++,wt++)mt===Mt&&(mt=0),wt===Mt&&(wt=0),rt[ot]=G(tt[ot],tt[mt],tt[wt]);ut.push(rt),K=K.concat(rt)}let lt;if(m===0)lt=xn.triangulateShape(W,P);else{let pt=[],ht=[];for(let tt=0;tt<m;tt++){let ot=tt/m,Mt=f*Math.cos(ot*Math.PI/2),mt=g*Math.sin(ot*Math.PI/2)+_;for(let wt=0,Ot=W.length;wt<Ot;wt++){let Nt=k(W[wt],at[wt],mt);At(Nt.x,Nt.y,-Mt),ot===0&&pt.push(Nt)}for(let wt=0,Ot=U;wt<Ot;wt++){let Nt=P[wt];rt=ut[wt];let w=[];for(let v=0,X=Nt.length;v<X;v++){let nt=k(Nt[v],rt[v],mt);At(nt.x,nt.y,-Mt),ot===0&&w.push(nt)}ot===0&&ht.push(w)}}lt=xn.triangulateShape(pt,ht)}let bt=lt.length,Tt=g+_;for(let pt=0;pt<st;pt++){let ht=d?k(y[pt],K[pt],Tt):y[pt];x?(C.copy(A.normals[0]).multiplyScalar(ht.x),E.copy(A.binormals[0]).multiplyScalar(ht.y),I.copy(S[0]).add(C).add(E),At(I.x,I.y,I.z)):At(ht.x,ht.y,0)}for(let pt=1;pt<=h;pt++)for(let ht=0;ht<st;ht++){let tt=d?k(y[ht],K[ht],Tt):y[ht];x?(C.copy(A.normals[pt]).multiplyScalar(tt.x),E.copy(A.binormals[pt]).multiplyScalar(tt.y),I.copy(S[pt]).add(C).add(E),At(I.x,I.y,I.z)):At(tt.x,tt.y,u/h*pt)}for(let pt=m-1;pt>=0;pt--){let ht=pt/m,tt=f*Math.cos(ht*Math.PI/2),ot=g*Math.sin(ht*Math.PI/2)+_;for(let Mt=0,mt=W.length;Mt<mt;Mt++){let wt=k(W[Mt],at[Mt],ot);At(wt.x,wt.y,u+tt)}for(let Mt=0,mt=P.length;Mt<mt;Mt++){let wt=P[Mt];rt=ut[Mt];for(let Ot=0,Nt=wt.length;Ot<Nt;Ot++){let w=k(wt[Ot],rt[Ot],ot);x?At(w.x,w.y+S[h-1].y,S[h-1].x+tt):At(w.x,w.y,u+tt)}}}J(),j();function J(){let pt=s.length/3;if(d){let ht=0,tt=st*ht;for(let ot=0;ot<bt;ot++){let Mt=lt[ot];Ct(Mt[2]+tt,Mt[1]+tt,Mt[0]+tt)}ht=h+m*2,tt=st*ht;for(let ot=0;ot<bt;ot++){let Mt=lt[ot];Ct(Mt[0]+tt,Mt[1]+tt,Mt[2]+tt)}}else{for(let ht=0;ht<bt;ht++){let tt=lt[ht];Ct(tt[2],tt[1],tt[0])}for(let ht=0;ht<bt;ht++){let tt=lt[ht];Ct(tt[0]+st*h,tt[1]+st*h,tt[2]+st*h)}}n.addGroup(pt,s.length/3-pt,0)}function j(){let pt=s.length/3,ht=0;xt(W,ht),ht+=W.length;for(let tt=0,ot=P.length;tt<ot;tt++){let Mt=P[tt];xt(Mt,ht),ht+=Mt.length}n.addGroup(pt,s.length/3-pt,1)}function xt(pt,ht){let tt=pt.length;for(;--tt>=0;){let ot=tt,Mt=tt-1;Mt<0&&(Mt=pt.length-1);for(let mt=0,wt=h+m*2;mt<wt;mt++){let Ot=st*mt,Nt=st*(mt+1),w=ht+ot+Ot,v=ht+Mt+Ot,X=ht+Mt+Nt,nt=ht+ot+Nt;Bt(w,v,X,nt)}}}function At(pt,ht,tt){l.push(pt),l.push(ht),l.push(tt)}function Ct(pt,ht,tt){Xt(pt),Xt(ht),Xt(tt);let ot=s.length/3,Mt=M.generateTopUV(n,s,ot-3,ot-2,ot-1);R(Mt[0]),R(Mt[1]),R(Mt[2])}function Bt(pt,ht,tt,ot){Xt(pt),Xt(ht),Xt(ot),Xt(ht),Xt(tt),Xt(ot);let Mt=s.length/3,mt=M.generateSideWallUV(n,s,Mt-6,Mt-3,Mt-2,Mt-1);R(mt[0]),R(mt[1]),R(mt[3]),R(mt[1]),R(mt[2]),R(mt[3])}function Xt(pt){s.push(l[pt*3+0]),s.push(l[pt*3+1]),s.push(l[pt*3+2])}function R(pt){r.push(pt.x),r.push(pt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ef(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Jr[s.type]().fromJSON(s)),new i(n,t.options)}},tf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new yt(r,o),new yt(a,l),new yt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new yt(o,1-l),new yt(c,1-u),new yt(d,1-g),new yt(_,1-p)]:[new yt(a,1-l),new yt(h,1-u),new yt(f,1-g),new yt(m,1-p)]}};function ef(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Mi=class i extends pe{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Yt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new z,d=new yt,f=new z,g=new z,_=new z,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=e;M++){let S=n+M*h*s,x=Math.sin(S),A=Math.cos(S);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*x,u.y=t[E].y,u.z=t[E].x*A,o.push(u.x,u.y,u.z),d.x=M/e,d.y=E/(t.length-1),a.push(d.x,d.y);let C=l[3*E+0]*x,I=l[3*E+1],b=l[3*E+0]*A;c.push(C,I,b)}}for(let M=0;M<e;M++)for(let S=0;S<t.length-1;S++){let x=S+M*t.length,A=x,E=x+t.length,C=x+t.length+1,I=x+1;r.push(A,E,I),r.push(C,I,E)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Si=class i extends pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let M=p*d-o;for(let S=0;S<c;S++){let x=S*u-r;g.push(x,-M,0),_.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let S=M+c*p,x=M+c*(p+1),A=M+1+c*(p+1),E=M+1+c*p;f.push(S,x,E),f.push(x,A,E)}this.setIndex(f),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},bi=class i extends pe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new z,g=new yt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let p=0;p<n;p++){let M=p+m,S=M,x=M+n+1,A=M+n+2,E=M+1;a.push(S,x,E),a.push(x,A,E)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ti=class i extends pe{constructor(t=new re([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;xn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let M=g[m];xn.isClockWise(M)===!0&&(g[m]=M.reverse())}let _=xn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){let M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=_.length;m<p;m++){let M=_[m],S=M[0]+u,x=M[1]+u,A=M[2]+u;n.push(S,x,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return nf(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function nf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var is=class i extends pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new z,d=new z,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let M=[],S=p/n,x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let E=A/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(E+x,1-S),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let S=h[p][M+1],x=h[p][M],A=h[p+1][M],E=h[p+1][M+1];(p!==0||o>0)&&f.push(S,x,E),(p!==n-1||l<Math.PI)&&f.push(x,A,E)}this.setIndex(f),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Tn=class i extends pe{constructor(t=new Ws(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new yt,h=new z,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function _(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),M(),p()}function m(S){h=t.getPointAt(S/e,h);let x=o.normals[S],A=o.binormals[S];for(let E=0;E<=s;E++){let C=E/s*Math.PI*2,I=Math.sin(C),b=-Math.cos(C);l.x=b*x.x+I*A.x,l.y=b*x.y+I*A.y,l.z=b*x.z+I*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=e;S++)for(let x=1;x<=s;x++){let A=(s+1)*(S-1)+(x-1),E=(s+1)*S+(x-1),C=(s+1)*S+x,I=(s+1)*(S-1)+x;g.push(A,E,I),g.push(E,C,I)}}function M(){for(let S=0;S<=e;S++)for(let x=0;x<=s;x++)c.x=S/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Jr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ke=class extends ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uc,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ss=class extends Ke{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Kr=class extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ql,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qr=class extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Dr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var wi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jr=class extends wi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ba,endingEnd:Ba}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case za:r=t,a=2*e-n;break;case ka:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case za:o=t,l=2*n-e;break;case ka:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,M=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-f)*m+(1.5+f)*_+.5*g,x=f*m-f*_;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+M*o[c+A]+S*o[l+A]+x*o[u+A];return r}},to=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},eo=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Dr(e,this.TimeBufferType),this.values=Dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Dr(t.times,Array),values:Dr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case As:e=this.InterpolantFactoryMethodDiscrete;break;case Br:e=this.InterpolantFactoryMethodLinear;break;case Ur:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return As;case this.InterpolantFactoryMethodLinear:return Br;case this.InterpolantFactoryMethodSmooth:return Ur}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&sf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ur,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Qe.prototype.ValueTypeName="";Qe.prototype.TimeBufferType=Float32Array;Qe.prototype.ValueBufferType=Float32Array;Qe.prototype.DefaultInterpolation=Br;var ei=class extends Qe{constructor(t,e,n){super(t,e,n)}};ei.prototype.ValueTypeName="bool";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=As;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends Qe{constructor(t,e,n,s){super(t,e,n,s)}};no.prototype.ValueTypeName="color";var io=class extends Qe{constructor(t,e,n,s){super(t,e,n,s)}};io.prototype.ValueTypeName="number";var so=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Bn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Js=class extends Qe{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new so(this.times,this.values,this.getValueSize(),t)}};Js.prototype.ValueTypeName="quaternion";Js.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends Qe{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="string";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=As;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends Qe{constructor(t,e,n,s){super(t,e,n,s)}};ro.prototype.ValueTypeName="vector";var oo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hh=new oo,ao=class{constructor(t){this.manager=t!==void 0?t:hh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var $s=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ks=class extends $s{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Oa=new ge,pl=new z,ml=new z,qa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;pl.setFromMatrixPosition(t.matrixWorld),e.position.copy(pl),ml.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ml),e.updateMatrixWorld(),Oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Qs=class extends Fs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ya=class extends qa{constructor(){super(new Qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends $s{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new Ya}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var co=class extends Ce{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var _c="\\[\\]\\.:\\/",rf=new RegExp("["+_c+"]","g"),xc="[^"+_c+"]",of="[^"+_c.replace("\\.","")+"]",af=/((?:WC+[\/:])*)/.source.replace("WC",xc),cf=/(WCOD+)?/.source.replace("WCOD",of),lf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xc),hf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xc),uf=new RegExp("^"+af+cf+lf+hf+"$"),ff=["material","materials","bones","map"],Za=class{constructor(t,e,n){let s=n||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rf,"")}static parseTrackName(t){let e=uf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ff.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=Za;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s2=new Float32Array(1);function vc(i,t,e,n){let s=df(n);switch(e){case ac:return i*t;case lc:return i*t/s.components*s.byteLength;case bo:return i*t/s.components*s.byteLength;case hc:return i*t*2/s.components*s.byteLength;case To:return i*t*2/s.components*s.byteLength;case cc:return i*t*3/s.components*s.byteLength;case Ie:return i*t*4/s.components*s.byteLength;case wo:return i*t*4/s.components*s.byteLength;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sr:case rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ao:case Ro:return Math.max(i,16)*Math.max(t,8)/4;case Eo:case Co:return Math.max(i,8)*Math.max(t,8)/2;case Io:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case No:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yo:case Zo:case Jo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $o:case Ko:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qo:case jo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function df(i){switch(i){case pn:case ic:return{byteLength:1,components:1};case os:case sc:case as:return{byteLength:2,components:1};case Mo:case So:return{byteLength:2,components:4};case si:case yo:case sn:return{byteLength:4,components:1};case rc:case oc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Uh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mf(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bf=`#ifdef USE_ALPHAHASH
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
#endif`,Tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,If=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ff=`#ifdef USE_BUMPMAP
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Xf=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,qf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Yf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",jf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,td=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ed=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,od=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ad=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ld=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ud=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,pd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,md=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,yd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Md=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Td=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ed=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ad=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Id=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pd=`#if defined( USE_POINTS_UV )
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
#endif`,Ld=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ud=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Od=`#ifdef USE_MORPHTARGETS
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
#endif`,Bd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,kd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wd=`#ifdef USE_NORMALMAP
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
#endif`,Xd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$d=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Kd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,o0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S0=`uniform sampler2D t2D;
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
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
}`,C0=`#if DEPTH_PACKING == 3200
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
}`,R0=`#define DISTANCE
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
}`,I0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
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
}`,U0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,z0=`#define MATCAP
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
}`,k0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,G0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,H0=`#define PHONG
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
}`,W0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,X0=`#define STANDARD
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
}`,q0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Y0=`#define TOON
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
}`,Z0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,J0=`uniform float size;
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
}`,$0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,Q0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,j0=`uniform float rotation;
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
}`,t1=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Sf,alphahash_pars_fragment:bf,alphamap_fragment:Tf,alphamap_pars_fragment:wf,alphatest_fragment:Ef,alphatest_pars_fragment:Af,aomap_fragment:Cf,aomap_pars_fragment:Rf,batching_pars_vertex:If,batching_vertex:Pf,begin_vertex:Lf,beginnormal_vertex:Df,bsdfs:Uf,iridescence_fragment:Nf,bumpmap_pars_fragment:Ff,clipping_planes_fragment:Of,clipping_planes_pars_fragment:Bf,clipping_planes_pars_vertex:zf,clipping_planes_vertex:kf,color_fragment:Vf,color_pars_fragment:Gf,color_pars_vertex:Hf,color_vertex:Wf,common:Xf,cube_uv_reflection_fragment:qf,defaultnormal_vertex:Yf,displacementmap_pars_vertex:Zf,displacementmap_vertex:Jf,emissivemap_fragment:$f,emissivemap_pars_fragment:Kf,colorspace_fragment:Qf,colorspace_pars_fragment:jf,envmap_fragment:td,envmap_common_pars_fragment:ed,envmap_pars_fragment:nd,envmap_pars_vertex:id,envmap_physical_pars_fragment:pd,envmap_vertex:sd,fog_vertex:rd,fog_pars_vertex:od,fog_fragment:ad,fog_pars_fragment:cd,gradientmap_pars_fragment:ld,lightmap_pars_fragment:hd,lights_lambert_fragment:ud,lights_lambert_pars_fragment:fd,lights_pars_begin:dd,lights_toon_fragment:md,lights_toon_pars_fragment:gd,lights_phong_fragment:_d,lights_phong_pars_fragment:xd,lights_physical_fragment:vd,lights_physical_pars_fragment:yd,lights_fragment_begin:Md,lights_fragment_maps:Sd,lights_fragment_end:bd,logdepthbuf_fragment:Td,logdepthbuf_pars_fragment:wd,logdepthbuf_pars_vertex:Ed,logdepthbuf_vertex:Ad,map_fragment:Cd,map_pars_fragment:Rd,map_particle_fragment:Id,map_particle_pars_fragment:Pd,metalnessmap_fragment:Ld,metalnessmap_pars_fragment:Dd,morphinstance_vertex:Ud,morphcolor_vertex:Nd,morphnormal_vertex:Fd,morphtarget_pars_vertex:Od,morphtarget_vertex:Bd,normal_fragment_begin:zd,normal_fragment_maps:kd,normal_pars_fragment:Vd,normal_pars_vertex:Gd,normal_vertex:Hd,normalmap_pars_fragment:Wd,clearcoat_normal_fragment_begin:Xd,clearcoat_normal_fragment_maps:qd,clearcoat_pars_fragment:Yd,iridescence_pars_fragment:Zd,opaque_fragment:Jd,packing:$d,premultiplied_alpha_fragment:Kd,project_vertex:Qd,dithering_fragment:jd,dithering_pars_fragment:t0,roughnessmap_fragment:e0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:s0,shadowmap_vertex:r0,shadowmask_pars_fragment:o0,skinbase_vertex:a0,skinning_pars_vertex:c0,skinning_vertex:l0,skinnormal_vertex:h0,specularmap_fragment:u0,specularmap_pars_fragment:f0,tonemapping_fragment:d0,tonemapping_pars_fragment:p0,transmission_fragment:m0,transmission_pars_fragment:g0,uv_pars_fragment:_0,uv_pars_vertex:x0,uv_vertex:v0,worldpos_vertex:y0,background_vert:M0,background_frag:S0,backgroundCube_vert:b0,backgroundCube_frag:T0,cube_vert:w0,cube_frag:E0,depth_vert:A0,depth_frag:C0,distanceRGBA_vert:R0,distanceRGBA_frag:I0,equirect_vert:P0,equirect_frag:L0,linedashed_vert:D0,linedashed_frag:U0,meshbasic_vert:N0,meshbasic_frag:F0,meshlambert_vert:O0,meshlambert_frag:B0,meshmatcap_vert:z0,meshmatcap_frag:k0,meshnormal_vert:V0,meshnormal_frag:G0,meshphong_vert:H0,meshphong_frag:W0,meshphysical_vert:X0,meshphysical_frag:q0,meshtoon_vert:Y0,meshtoon_frag:Z0,points_vert:J0,points_frag:$0,shadow_vert:K0,shadow_frag:Q0,sprite_vert:j0,sprite_frag:t1},Pt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},An={basic:{uniforms:Pe([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Pe([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Pe([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Pe([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Pe([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Pe([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Pe([Pt.points,Pt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Pe([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Pe([Pt.common,Pt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Pe([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Pe([Pt.sprite,Pt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Pe([Pt.common,Pt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Pe([Pt.lights,Pt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};An.physical={uniforms:Pe([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var ta={r:0,b:0,g:0},Ri=new fn,e1=new ge;function n1(i,t,e,n,s,r,o){let a=new Zt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function _(S){let x=!1,A=g(S);A===null?p(a,l):A&&A.isColor&&(p(A,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,x){let A=g(x);A&&(A.isCubeTexture||A.mapping===tr)?(h===void 0&&(h=new xe(new nn(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Ci(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ri.copy(x.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(e1.makeRotationFromEuler(Ri)),h.material.toneMapped=Kt.getTransfer(A.colorSpace)!==te,(u!==A||d!==A.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new xe(new Si(2,2),new dn({name:"BackgroundMaterial",uniforms:Ci(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(A.colorSpace)!==te,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,x){S.getRGB(ta,mc(i)),n.buffers.color.setClear(ta.r,ta.g,ta.b,x,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,x=1){a.set(S),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:_,addToRenderList:m,dispose:M}}function i1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,P,V,Z,U){let W=!1,k=u(Z,V,P);r!==k&&(r=k,c(r.object)),W=f(y,Z,V,U),W&&g(y,Z,V,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(y,P,V,Z),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,P,V){let Z=V.wireframe===!0,U=n[y.id];U===void 0&&(U={},n[y.id]=U);let W=U[P.id];W===void 0&&(W={},U[P.id]=W);let k=W[Z];return k===void 0&&(k=d(l()),W[Z]=k),k}function d(y){let P=[],V=[],Z=[];for(let U=0;U<e;U++)P[U]=0,V[U]=0,Z[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:V,attributeDivisors:Z,object:y,attributes:{},index:null}}function f(y,P,V,Z){let U=r.attributes,W=P.attributes,k=0,st=V.getAttributes();for(let G in st)if(st[G].location>=0){let ut=U[G],rt=W[G];if(rt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),ut===void 0||ut.attribute!==rt||rt&&ut.data!==rt.data)return!0;k++}return r.attributesNum!==k||r.index!==Z}function g(y,P,V,Z){let U={},W=P.attributes,k=0,st=V.getAttributes();for(let G in st)if(st[G].location>=0){let ut=W[G];ut===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor));let rt={};rt.attribute=ut,ut&&ut.data&&(rt.data=ut.data),U[G]=rt,k++}r.attributes=U,r.attributesNum=k,r.index=Z}function _(){let y=r.newAttributes;for(let P=0,V=y.length;P<V;P++)y[P]=0}function m(y){p(y,0)}function p(y,P){let V=r.newAttributes,Z=r.enabledAttributes,U=r.attributeDivisors;V[y]=1,Z[y]===0&&(i.enableVertexAttribArray(y),Z[y]=1),U[y]!==P&&(i.vertexAttribDivisor(y,P),U[y]=P)}function M(){let y=r.newAttributes,P=r.enabledAttributes;for(let V=0,Z=P.length;V<Z;V++)P[V]!==y[V]&&(i.disableVertexAttribArray(V),P[V]=0)}function S(y,P,V,Z,U,W,k){k===!0?i.vertexAttribIPointer(y,P,V,U,W):i.vertexAttribPointer(y,P,V,Z,U,W)}function x(y,P,V,Z){_();let U=Z.attributes,W=V.getAttributes(),k=P.defaultAttributeValues;for(let st in W){let G=W[st];if(G.location>=0){let at=U[st];if(at===void 0&&(st==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),st==="instanceColor"&&y.instanceColor&&(at=y.instanceColor)),at!==void 0){let ut=at.normalized,rt=at.itemSize,K=t.get(at);if(K===void 0)continue;let lt=K.buffer,bt=K.type,Tt=K.bytesPerElement,J=bt===i.INT||bt===i.UNSIGNED_INT||at.gpuType===yo;if(at.isInterleavedBufferAttribute){let j=at.data,xt=j.stride,At=at.offset;if(j.isInstancedInterleavedBuffer){for(let Ct=0;Ct<G.locationSize;Ct++)p(G.location+Ct,j.meshPerAttribute);y.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Ct=0;Ct<G.locationSize;Ct++)m(G.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Ct=0;Ct<G.locationSize;Ct++)S(G.location+Ct,rt/G.locationSize,bt,ut,xt*Tt,(At+rt/G.locationSize*Ct)*Tt,J)}else{if(at.isInstancedBufferAttribute){for(let j=0;j<G.locationSize;j++)p(G.location+j,at.meshPerAttribute);y.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let j=0;j<G.locationSize;j++)m(G.location+j);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let j=0;j<G.locationSize;j++)S(G.location+j,rt/G.locationSize,bt,ut,rt*Tt,rt/G.locationSize*j*Tt,J)}}else if(k!==void 0){let ut=k[st];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(G.location,ut);break;case 3:i.vertexAttrib3fv(G.location,ut);break;case 4:i.vertexAttrib4fv(G.location,ut);break;default:i.vertexAttrib1fv(G.location,ut)}}}}M()}function A(){I();for(let y in n){let P=n[y];for(let V in P){let Z=P[V];for(let U in Z)h(Z[U].object),delete Z[U];delete P[V]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;let P=n[y.id];for(let V in P){let Z=P[V];for(let U in Z)h(Z[U].object),delete Z[U];delete P[V]}delete n[y.id]}function C(y){for(let P in n){let V=n[P];if(V[y.id]===void 0)continue;let Z=V[y.id];for(let U in Z)h(Z[U].object),delete Z[U];delete V[y.id]}}function I(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function s1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function r1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Ie&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let I=C===as&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==pn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==sn&&!I)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:A,maxSamples:E}}function o1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new _n,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,S=M*4,x=p.clippingState||null;l.value=x,x=h(g,d,S,f);for(let A=0;A!==S;++A)x[A]=e[A];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,x=f;S!==_;++S,x+=4)o.copy(u[S]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function a1(i){let t=new WeakMap;function e(o,a){return a===rs?o.mapping=Ei:a===xo&&(o.mapping=Ai),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===rs||a===xo)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Xr(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var fs=4,uh=[.125,.215,.35,.446,.526,.582],Li=20,yc=new Qs,fh=new Zt,Mc=null,Sc=0,bc=0,Tc=!1,Pi=(1+Math.sqrt(5))/2,us=1/Pi,dh=[new z(-Pi,us,0),new z(Pi,us,0),new z(-us,0,Pi),new z(us,0,Pi),new z(0,Pi,-us),new z(0,Pi,us),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],c1=new z,ps=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=c1}=r;Mc=this._renderer.getRenderTarget(),Sc=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mc,Sc,bc),this._renderer.xr.enabled=Tc,t.scissorTest=!1,ea(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ei||t.mapping===Ai?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mc=this._renderer.getRenderTarget(),Sc=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:as,format:Ie,colorSpace:xi,depthBuffer:!1},s=ph(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ph(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l1(r)),this._blurMaterial=h1(r,t,e)}return s}_compileMaterial(t){let e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,yc)}_sceneToCubeUV(t,e,n,s,r){let l=new Ce(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(fh),u.toneMapping=Vn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Ds({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),m=new xe(new nn,_),p=!1,M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,p=!0):(_.color.copy(fh),p=!0);for(let S=0;S<6;S++){let x=S%3;x===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):x===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let A=this._cubeSize;ea(s,x*A,S>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ei||t.mapping===Ai;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ea(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,yc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dh[(s-r-1)%dh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new xe(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Li-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Li;m>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Li}`);let p=[],M=0;for(let C=0;C<Li;++C){let I=C/_,b=Math.exp(-I*I/2);p.push(b),C===0?M+=b:C<m&&(M+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let x=this._sizeLods[s],A=3*x*(s>S-fs?s-S+fs:0),E=4*(this._cubeSize-x);ea(e,A,E,3*x,2*x),l.setRenderTarget(e),l.render(u,yc)}};function l1(i){let t=[],e=[],n=[],s=i,r=i-fs+1+uh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-fs?l=uh[o-i+fs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*f),S=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let E=0;E<f;E++){let C=E%3*2/3-1,I=E>2?0:-1,b=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];M.set(b,_*g*E),S.set(d,m*g*E);let y=[E,E,E,E,E,E];x.set(y,p*g*E)}let A=new pe;A.setAttribute("position",new be(M,_)),A.setAttribute("uv",new be(S,m)),A.setAttribute("faceIndex",new be(x,p)),t.push(A),s>fs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ph(i,t,e){let n=new vn(i,t,e);return n.texture.mapping=tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ea(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function h1(i,t,e){let n=new Float32Array(Li),s=new z(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function mh(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function gh(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Uc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function u1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===rs||l===xo,h=l===Ei||l===Ai;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ps(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ps(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function f1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$i("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function d1(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let M=f.array;_=f.version;for(let S=0,x=M.length;S<x;S+=3){let A=M[S+0],E=M[S+1],C=M[S+2];d.push(A,E,E,C,C,A)}}else if(g!==void 0){let M=g.array;_=g.version;for(let S=0,x=M.length/3-1;S<x;S+=3){let A=S+0,E=S+1,C=S+2;d.push(A,E,E,C,C,A)}}else return;let m=new(pc(d)?Ns:Us)(d,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function p1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*_[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function m1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function g1(i,t,e){let n=new WeakMap,s=new de;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let x=a.attributes.position.count*S,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*A*4*u),C=new Ps(E,x,A,u);C.type=sn,C.needsUpdate=!0;let I=S*4;for(let y=0;y<u;y++){let P=m[y],V=p[y],Z=M[y],U=x*A*4*y;for(let W=0;W<P.count;W++){let k=W*I;f===!0&&(s.fromBufferAttribute(P,W),E[U+k+0]=s.x,E[U+k+1]=s.y,E[U+k+2]=s.z,E[U+k+3]=0),g===!0&&(s.fromBufferAttribute(V,W),E[U+k+4]=s.x,E[U+k+5]=s.y,E[U+k+6]=s.z,E[U+k+7]=0),_===!0&&(s.fromBufferAttribute(Z,W),E[U+k+8]=s.x,E[U+k+9]=s.y,E[U+k+10]=s.z,E[U+k+11]=Z.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new yt(x,A)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function _1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Nh=new Fe,_h=new zs(1,1),Fh=new Ps,Oh=new Gr,Bh=new Os,xh=[],vh=[],yh=new Float32Array(16),Mh=new Float32Array(9),Sh=new Float32Array(4);function ms(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xh[s];if(r===void 0&&(r=new Float32Array(s),xh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sa(i,t){let e=vh[t];e===void 0&&(e=new Int32Array(t),vh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function x1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2fv(this.addr,t),ye(e,t)}}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ve(e,t))return;i.uniform3fv(this.addr,t),ye(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4fv(this.addr,t),ye(e,t)}}function S1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;Sh.set(n),i.uniformMatrix2fv(this.addr,!1,Sh),ye(e,n)}}function b1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;Mh.set(n),i.uniformMatrix3fv(this.addr,!1,Mh),ye(e,n)}}function T1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;yh.set(n),i.uniformMatrix4fv(this.addr,!1,yh),ye(e,n)}}function w1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2iv(this.addr,t),ye(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3iv(this.addr,t),ye(e,t)}}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4iv(this.addr,t),ye(e,t)}}function R1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2uiv(this.addr,t),ye(e,t)}}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3uiv(this.addr,t),ye(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4uiv(this.addr,t),ye(e,t)}}function D1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_h.compareFunction=fc,r=_h):r=Nh,e.setTexture2D(t||r,s)}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Oh,s)}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Bh,s)}function F1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fh,s)}function O1(i){switch(i){case 5126:return x1;case 35664:return v1;case 35665:return y1;case 35666:return M1;case 35674:return S1;case 35675:return b1;case 35676:return T1;case 5124:case 35670:return w1;case 35667:case 35671:return E1;case 35668:case 35672:return A1;case 35669:case 35673:return C1;case 5125:return R1;case 36294:return I1;case 36295:return P1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return F1}}function B1(i,t){i.uniform1fv(this.addr,t)}function z1(i,t){let e=ms(t,this.size,2);i.uniform2fv(this.addr,e)}function k1(i,t){let e=ms(t,this.size,3);i.uniform3fv(this.addr,e)}function V1(i,t){let e=ms(t,this.size,4);i.uniform4fv(this.addr,e)}function G1(i,t){let e=ms(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function H1(i,t){let e=ms(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function W1(i,t){let e=ms(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function X1(i,t){i.uniform1iv(this.addr,t)}function q1(i,t){i.uniform2iv(this.addr,t)}function Y1(i,t){i.uniform3iv(this.addr,t)}function Z1(i,t){i.uniform4iv(this.addr,t)}function J1(i,t){i.uniform1uiv(this.addr,t)}function $1(i,t){i.uniform2uiv(this.addr,t)}function K1(i,t){i.uniform3uiv(this.addr,t)}function Q1(i,t){i.uniform4uiv(this.addr,t)}function j1(i,t,e){let n=this.cache,s=t.length,r=sa(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Nh,r[o])}function tp(i,t,e){let n=this.cache,s=t.length,r=sa(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Oh,r[o])}function ep(i,t,e){let n=this.cache,s=t.length,r=sa(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Bh,r[o])}function np(i,t,e){let n=this.cache,s=t.length,r=sa(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fh,r[o])}function ip(i){switch(i){case 5126:return B1;case 35664:return z1;case 35665:return k1;case 35666:return V1;case 35674:return G1;case 35675:return H1;case 35676:return W1;case 5124:case 35670:return X1;case 35667:case 35671:return q1;case 35668:case 35672:return Y1;case 35669:case 35673:return Z1;case 5125:return J1;case 36294:return $1;case 36295:return K1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return j1;case 35679:case 36299:case 36307:return tp;case 35680:case 36300:case 36308:case 36293:return ep;case 36289:case 36303:case 36311:case 36292:return np}}var Ec=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=O1(e.type)}},Ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ip(e.type)}},Cc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},wc=/(\w+)(\])?(\[|\.)?/g;function bh(i,t){i.seq.push(t),i.map[t.id]=t}function sp(i,t,e){let n=i.name,s=n.length;for(wc.lastIndex=0;;){let r=wc.exec(n),o=wc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){bh(e,c===void 0?new Ec(a,i,t):new Ac(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Cc(a),bh(e,u)),e=u}}}var ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);sp(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Th(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var rp=37297,op=0;function ap(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var wh=new Wt;function cp(i){Kt._getMatrix(wh,Kt.workingColorSpace,i);let t=`mat3( ${wh.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Cs:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Eh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ap(i.getShaderSource(t),a)}else return r}function lp(i,t){let e=cp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hp(i,t){let e;switch(t){case zl:e="Linear";break;case kl:e="Reinhard";break;case Vl:e="Cineon";break;case _o:e="ACESFilmic";break;case Hl:e="AgX";break;case Wl:e="Neutral";break;case Gl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var na=new z;function up(){Kt.getLuminanceCoefficients(na);let i=na.x.toFixed(4),t=na.y.toFixed(4),e=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function dp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pp(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function or(i){return i!==""}function Ah(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ch(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(mp,_p)}var gp=new Map;function _p(i,t){let e=qt[t];if(e===void 0){let n=gp.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rc(e)}var xp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(i){return i.replace(xp,vp)}function vp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ih(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function yp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$a?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===xl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(t="SHADOWMAP_TYPE_VSM"),t}function Mp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ei:case Ai:t="ENVMAP_TYPE_CUBE";break;case tr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Sp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ai:t="ENVMAP_MODE_REFRACTION";break}return t}function bp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tc:t="ENVMAP_BLENDING_MULTIPLY";break;case Ol:t="ENVMAP_BLENDING_MIX";break;case Bl:t="ENVMAP_BLENDING_ADD";break}return t}function Tp(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function wp(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=yp(e),c=Mp(e),h=Sp(e),u=bp(e),d=Tp(e),f=fp(e),g=dp(r),_=s.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(or).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(or).join(`
`),p.length>0&&(p+=`
`)):(m=[Ih(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),p=[Ih(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?hp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,lp("linearToOutputTexel",e.outputColorSpace),up(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(or).join(`
`)),o=Rc(o),o=Ah(o,e),o=Ch(o,e),a=Rc(a),a=Ah(a,e),a=Ch(a,e),o=Rh(o),a=Rh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=M+m+o,x=M+p+a,A=Th(s,s.VERTEX_SHADER,S),E=Th(s,s.FRAGMENT_SHADER,x);s.attachShader(_,A),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(P){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(_)||"",Z=s.getShaderInfoLog(A)||"",U=s.getShaderInfoLog(E)||"",W=V.trim(),k=Z.trim(),st=U.trim(),G=!0,at=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,E);else{let ut=Eh(s,A,"vertex"),rt=Eh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+ut+`
`+rt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(k===""||st==="")&&(at=!1);at&&(P.diagnostics={runnable:G,programLog:W,vertexShader:{log:k,prefix:m},fragmentShader:{log:st,prefix:p}})}s.deleteShader(A),s.deleteShader(E),I=new ds(s,_),b=pp(s,_)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,rp)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=op++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=E,this}var Ep=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pc(t),e.set(t,n)),n}},Pc=class{constructor(t){this.id=Ep++,this.code=t,this.usedTimes=0}};function Ap(i,t,e,n,s,r,o){let a=new Ls,l=new Ic,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,P,V,Z){let U=V.fog,W=Z.geometry,k=b.isMeshStandardMaterial?V.environment:null,st=(b.isMeshStandardMaterial?e:t).get(b.envMap||k),G=st&&st.mapping===tr?st.image.height:null,at=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let ut=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,rt=ut!==void 0?ut.length:0,K=0;W.morphAttributes.position!==void 0&&(K=1),W.morphAttributes.normal!==void 0&&(K=2),W.morphAttributes.color!==void 0&&(K=3);let lt,bt,Tt,J;if(at){let jt=An[at];lt=jt.vertexShader,bt=jt.fragmentShader}else lt=b.vertexShader,bt=b.fragmentShader,l.update(b),Tt=l.getVertexShaderID(b),J=l.getFragmentShaderID(b);let j=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),At=Z.isInstancedMesh===!0,Ct=Z.isBatchedMesh===!0,Bt=!!b.map,Xt=!!b.matcap,R=!!st,pt=!!b.aoMap,ht=!!b.lightMap,tt=!!b.bumpMap,ot=!!b.normalMap,Mt=!!b.displacementMap,mt=!!b.emissiveMap,wt=!!b.metalnessMap,Ot=!!b.roughnessMap,Nt=b.anisotropy>0,w=b.clearcoat>0,v=b.dispersion>0,X=b.iridescence>0,nt=b.sheen>0,N=b.transmission>0,D=Nt&&!!b.anisotropyMap,Q=w&&!!b.clearcoatMap,q=w&&!!b.clearcoatNormalMap,L=w&&!!b.clearcoatRoughnessMap,B=X&&!!b.iridescenceMap,F=X&&!!b.iridescenceThicknessMap,$=nt&&!!b.sheenColorMap,gt=nt&&!!b.sheenRoughnessMap,ct=!!b.specularMap,_t=!!b.specularColorMap,Rt=!!b.specularIntensityMap,O=N&&!!b.transmissionMap,ft=N&&!!b.thicknessMap,St=!!b.gradientMap,It=!!b.alphaMap,vt=b.alphaTest>0,dt=!!b.alphaHash,Ut=!!b.extensions,Ht=Vn;b.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ht=i.toneMapping);let se={shaderID:at,shaderType:b.type,shaderName:b.name,vertexShader:lt,fragmentShader:bt,defines:b.defines,customVertexShaderID:Tt,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ct,batchingColor:Ct&&Z._colorsTexture!==null,instancing:At,instancingColor:At&&Z.instanceColor!==null,instancingMorph:At&&Z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xi,alphaToCoverage:!!b.alphaToCoverage,map:Bt,matcap:Xt,envMap:R,envMapMode:R&&st.mapping,envMapCubeUVHeight:G,aoMap:pt,lightMap:ht,bumpMap:tt,normalMap:ot,displacementMap:d&&Mt,emissiveMap:mt,normalMapObjectSpace:ot&&b.normalMapType===Zl,normalMapTangentSpace:ot&&b.normalMapType===uc,metalnessMap:wt,roughnessMap:Ot,anisotropy:Nt,anisotropyMap:D,clearcoat:w,clearcoatMap:Q,clearcoatNormalMap:q,clearcoatRoughnessMap:L,dispersion:v,iridescence:X,iridescenceMap:B,iridescenceThicknessMap:F,sheen:nt,sheenColorMap:$,sheenRoughnessMap:gt,specularMap:ct,specularColorMap:_t,specularIntensityMap:Rt,transmission:N,transmissionMap:O,thicknessMap:ft,gradientMap:St,opaque:b.transparent===!1&&b.blending===gi&&b.alphaToCoverage===!1,alphaMap:It,alphaTest:vt,alphaHash:dt,combine:b.combine,mapUv:Bt&&_(b.map.channel),aoMapUv:pt&&_(b.aoMap.channel),lightMapUv:ht&&_(b.lightMap.channel),bumpMapUv:tt&&_(b.bumpMap.channel),normalMapUv:ot&&_(b.normalMap.channel),displacementMapUv:Mt&&_(b.displacementMap.channel),emissiveMapUv:mt&&_(b.emissiveMap.channel),metalnessMapUv:wt&&_(b.metalnessMap.channel),roughnessMapUv:Ot&&_(b.roughnessMap.channel),anisotropyMapUv:D&&_(b.anisotropyMap.channel),clearcoatMapUv:Q&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:q&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:B&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:F&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:$&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:gt&&_(b.sheenRoughnessMap.channel),specularMapUv:ct&&_(b.specularMap.channel),specularColorMapUv:_t&&_(b.specularColorMap.channel),specularIntensityMapUv:Rt&&_(b.specularIntensityMap.channel),transmissionMapUv:O&&_(b.transmissionMap.channel),thicknessMapUv:ft&&_(b.thicknessMap.channel),alphaMapUv:It&&_(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ot||Nt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!W.attributes.uv&&(Bt||It),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:Z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:K,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Bt&&b.map.isVideoTexture===!0&&Kt.getTransfer(b.map.colorSpace)===te,decodeVideoTextureEmissive:mt&&b.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(b.emissiveMap.colorSpace)===te,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===En,flipSided:b.side===Be,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ut&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&b.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function p(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)y.push(P),y.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(M(y,b),S(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function M(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function S(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let y=g[b.type],P;if(y){let V=An[y];P=rh.clone(V.uniforms)}else P=b.uniforms;return P}function A(b,y){let P;for(let V=0,Z=h.length;V<Z;V++){let U=h[V];if(U.cacheKey===y){P=U,++P.usedTimes;break}}return P===void 0&&(P=new wp(i,y,b,r),h.push(P)),P}function E(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:I}}function Cp(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ph(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Rp),n.length>1&&n.sort(d||Ph),s.length>1&&s.sort(d||Ph)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ip(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Lh,i.set(n,[o])):s>=r.length?(o=new Lh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Zt};break;case"SpotLight":e={position:new z,direction:new z,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function Lp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Dp=0;function Up(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Np(i){let t=new Pp,e=Lp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new ge,o=new ge;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,S=0,x=0,A=0,E=0,C=0;c.sort(Up);for(let b=0,y=c.length;b<y;b++){let P=c[b],V=P.color,Z=P.intensity,U=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=V.r*Z,u+=V.g*Z,d+=V.b*Z;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],Z);C++}else if(P.isDirectionalLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let st=P.shadow,G=e.get(P);G.shadowIntensity=st.intensity,G.shadowBias=st.bias,G.shadowNormalBias=st.normalBias,G.shadowRadius=st.radius,G.shadowMapSize=st.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=P.shadow.matrix,M++}n.directional[f]=k,f++}else if(P.isSpotLight){let k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(V).multiplyScalar(Z),k.distance=U,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[_]=k;let st=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,st.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[_]=st.matrix,P.castShadow){let G=e.get(P);G.shadowIntensity=st.intensity,G.shadowBias=st.bias,G.shadowNormalBias=st.normalBias,G.shadowRadius=st.radius,G.shadowMapSize=st.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=W,x++}_++}else if(P.isRectAreaLight){let k=t.get(P);k.color.copy(V).multiplyScalar(Z),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=k,m++}else if(P.isPointLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let st=P.shadow,G=e.get(P);G.shadowIntensity=st.intensity,G.shadowBias=st.bias,G.shadowNormalBias=st.normalBias,G.shadowRadius=st.radius,G.shadowMapSize=st.mapSize,G.shadowCameraNear=st.camera.near,G.shadowCameraFar=st.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=P.shadow.matrix,S++}n.point[g]=k,g++}else if(P.isHemisphereLight){let k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(Z),k.groundColor.copy(P.groundColor).multiplyScalar(Z),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==S||I.numSpotShadows!==x||I.numSpotMaps!==A||I.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=S,I.numSpotShadows=x,I.numSpotMaps=A,I.numLightProbes=C,n.version=Dp++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let S=c[p];if(S.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(S.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Dh(i){let t=new Np(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Fp(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Dh(i),t.set(s,[a])):r>=o.length?(a=new Dh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Op=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function zp(i,t,e){let n=new ts,s=new yt,r=new yt,o=new de,a=new Kr({depthPacking:Yl}),l=new Qr,c={},h=e.maxTextureSize,u={[Fn]:Be,[Be]:Fn,[En]:En},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Op,fragmentShader:Bp}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new pe;g.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new xe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$a;let p=this.type;this.render=function(E,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),V=i.state;V.setBlending(kn),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let Z=p!==wn&&this.type===wn,U=p===wn&&this.type!==wn;for(let W=0,k=E.length;W<k;W++){let st=E[W],G=st.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let at=G.getFrameExtents();if(s.multiply(at),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,G.mapSize.y=r.y)),G.map===null||Z===!0||U===!0){let rt=this.type!==wn?{minFilter:We,magFilter:We}:{};G.map!==null&&G.map.dispose(),G.map=new vn(s.x,s.y,rt),G.map.texture.name=st.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let ut=G.getViewportCount();for(let rt=0;rt<ut;rt++){let K=G.getViewport(rt);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),V.viewport(o),G.updateMatrices(st,rt),n=G.getFrustum(),x(C,I,G.camera,st,this.type)}G.isPointLightShadow!==!0&&this.type===wn&&M(G,I),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,P)};function M(E,C){let I=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new vn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,I,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,I,f,_,null)}function S(E,C,I,b){let y=null,P=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)y=P;else if(y=I.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let V=y.uuid,Z=C.uuid,U=c[V];U===void 0&&(U={},c[V]=U);let W=U[Z];W===void 0&&(W=y.clone(),U[Z]=W,C.addEventListener("dispose",A)),y=W}if(y.visible=C.visible,y.wireframe=C.wireframe,b===wn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let V=i.properties.get(y);V.light=I}return y}function x(E,C,I,b,y){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===wn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let Z=t.update(E),U=E.material;if(Array.isArray(U)){let W=Z.groups;for(let k=0,st=W.length;k<st;k++){let G=W[k],at=U[G.materialIndex];if(at&&at.visible){let ut=S(E,at,b,y);E.onBeforeShadow(i,E,C,I,Z,ut,G),i.renderBufferDirect(I,null,Z,ut,E,G),E.onAfterShadow(i,E,C,I,Z,ut,G)}}}else if(U.visible){let W=S(E,U,b,y);E.onBeforeShadow(i,E,C,I,Z,W,null),i.renderBufferDirect(I,null,Z,W,E,null),E.onAfterShadow(i,E,C,I,Z,W,null)}}let V=E.children;for(let Z=0,U=V.length;Z<U;Z++)x(V[Z],C,I,b,y)}function A(E){E.target.removeEventListener("dispose",A);for(let I in c){let b=c[I],y=E.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var kp={[lo]:ho,[uo]:mo,[fo]:go,[_i]:po,[ho]:lo,[mo]:uo,[go]:fo,[po]:_i};function Vp(i,t){function e(){let O=!1,ft=new de,St=null,It=new de(0,0,0,0);return{setMask:function(vt){St!==vt&&!O&&(i.colorMask(vt,vt,vt,vt),St=vt)},setLocked:function(vt){O=vt},setClear:function(vt,dt,Ut,Ht,se){se===!0&&(vt*=Ht,dt*=Ht,Ut*=Ht),ft.set(vt,dt,Ut,Ht),It.equals(ft)===!1&&(i.clearColor(vt,dt,Ut,Ht),It.copy(ft))},reset:function(){O=!1,St=null,It.set(-1,0,0,0)}}}function n(){let O=!1,ft=!1,St=null,It=null,vt=null;return{setReversed:function(dt){if(ft!==dt){let Ut=t.get("EXT_clip_control");dt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),ft=dt;let Ht=vt;vt=null,this.setClear(Ht)}},getReversed:function(){return ft},setTest:function(dt){dt?j(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(dt){St!==dt&&!O&&(i.depthMask(dt),St=dt)},setFunc:function(dt){if(ft&&(dt=kp[dt]),It!==dt){switch(dt){case lo:i.depthFunc(i.NEVER);break;case ho:i.depthFunc(i.ALWAYS);break;case uo:i.depthFunc(i.LESS);break;case _i:i.depthFunc(i.LEQUAL);break;case fo:i.depthFunc(i.EQUAL);break;case po:i.depthFunc(i.GEQUAL);break;case mo:i.depthFunc(i.GREATER);break;case go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=dt}},setLocked:function(dt){O=dt},setClear:function(dt){vt!==dt&&(ft&&(dt=1-dt),i.clearDepth(dt),vt=dt)},reset:function(){O=!1,St=null,It=null,vt=null,ft=!1}}}function s(){let O=!1,ft=null,St=null,It=null,vt=null,dt=null,Ut=null,Ht=null,se=null;return{setTest:function(jt){O||(jt?j(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(jt){ft!==jt&&!O&&(i.stencilMask(jt),ft=jt)},setFunc:function(jt,Rn,gn){(St!==jt||It!==Rn||vt!==gn)&&(i.stencilFunc(jt,Rn,gn),St=jt,It=Rn,vt=gn)},setOp:function(jt,Rn,gn){(dt!==jt||Ut!==Rn||Ht!==gn)&&(i.stencilOp(jt,Rn,gn),dt=jt,Ut=Rn,Ht=gn)},setLocked:function(jt){O=jt},setClear:function(jt){se!==jt&&(i.clearStencil(jt),se=jt)},reset:function(){O=!1,ft=null,St=null,It=null,vt=null,dt=null,Ut=null,Ht=null,se=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,S=null,x=null,A=null,E=null,C=new Zt(0,0,0),I=0,b=!1,y=null,P=null,V=null,Z=null,U=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,st=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=st>=1):G.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=st>=2);let at=null,ut={},rt=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),lt=new de().fromArray(rt),bt=new de().fromArray(K);function Tt(O,ft,St,It){let vt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(O,dt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<St;Ut++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(ft+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return dt}let J={};J[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(_i),tt(!1),ot(Ja),j(i.CULL_FACE),pt(kn);function j(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function xt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function At(O,ft){return u[O]!==ft?(i.bindFramebuffer(O,ft),u[O]=ft,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ft),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function Ct(O,ft){let St=f,It=!1;if(O){St=d.get(ft),St===void 0&&(St=[],d.set(ft,St));let vt=O.textures;if(St.length!==vt.length||St[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Ut=vt.length;dt<Ut;dt++)St[dt]=i.COLOR_ATTACHMENT0+dt;St.length=vt.length,It=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,It=!0);It&&i.drawBuffers(St)}function Bt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let Xt={[Qn]:i.FUNC_ADD,[yl]:i.FUNC_SUBTRACT,[Ml]:i.FUNC_REVERSE_SUBTRACT};Xt[Sl]=i.MIN,Xt[bl]=i.MAX;let R={[Tl]:i.ZERO,[wl]:i.ONE,[El]:i.SRC_COLOR,[Nr]:i.SRC_ALPHA,[Ll]:i.SRC_ALPHA_SATURATE,[Il]:i.DST_COLOR,[Cl]:i.DST_ALPHA,[Al]:i.ONE_MINUS_SRC_COLOR,[Fr]:i.ONE_MINUS_SRC_ALPHA,[Pl]:i.ONE_MINUS_DST_COLOR,[Rl]:i.ONE_MINUS_DST_ALPHA,[Dl]:i.CONSTANT_COLOR,[Ul]:i.ONE_MINUS_CONSTANT_COLOR,[Nl]:i.CONSTANT_ALPHA,[Fl]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(O,ft,St,It,vt,dt,Ut,Ht,se,jt){if(O===kn){_===!0&&(xt(i.BLEND),_=!1);return}if(_===!1&&(j(i.BLEND),_=!0),O!==vl){if(O!==m||jt!==b){if((p!==Qn||x!==Qn)&&(i.blendEquation(i.FUNC_ADD),p=Qn,x=Qn),jt)switch(O){case gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ka:i.blendFunc(i.ONE,i.ONE);break;case Qa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ja:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ka:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ja:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,S=null,A=null,E=null,C.set(0,0,0),I=0,m=O,b=jt}return}vt=vt||ft,dt=dt||St,Ut=Ut||It,(ft!==p||vt!==x)&&(i.blendEquationSeparate(Xt[ft],Xt[vt]),p=ft,x=vt),(St!==M||It!==S||dt!==A||Ut!==E)&&(i.blendFuncSeparate(R[St],R[It],R[dt],R[Ut]),M=St,S=It,A=dt,E=Ut),(Ht.equals(C)===!1||se!==I)&&(i.blendColor(Ht.r,Ht.g,Ht.b,se),C.copy(Ht),I=se),m=O,b=!1}function ht(O,ft){O.side===En?xt(i.CULL_FACE):j(i.CULL_FACE);let St=O.side===Be;ft&&(St=!St),tt(St),O.blending===gi&&O.transparent===!1?pt(kn):pt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let It=O.stencilWrite;a.setTest(It),It&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),mt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(O){y!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),y=O)}function ot(O){O!==gl?(j(i.CULL_FACE),O!==P&&(O===Ja?i.cullFace(i.BACK):O===_l?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),P=O}function Mt(O){O!==V&&(k&&i.lineWidth(O),V=O)}function mt(O,ft,St){O?(j(i.POLYGON_OFFSET_FILL),(Z!==ft||U!==St)&&(i.polygonOffset(ft,St),Z=ft,U=St)):xt(i.POLYGON_OFFSET_FILL)}function wt(O){O?j(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function Ot(O){O===void 0&&(O=i.TEXTURE0+W-1),at!==O&&(i.activeTexture(O),at=O)}function Nt(O,ft,St){St===void 0&&(at===null?St=i.TEXTURE0+W-1:St=at);let It=ut[St];It===void 0&&(It={type:void 0,texture:void 0},ut[St]=It),(It.type!==O||It.texture!==ft)&&(at!==St&&(i.activeTexture(St),at=St),i.bindTexture(O,ft||J[O]),It.type=O,It.texture=ft)}function w(){let O=ut[at];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function N(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function D(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function L(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function B(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function F(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(O){lt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),lt.copy(O))}function gt(O){bt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),bt.copy(O))}function ct(O,ft){let St=c.get(ft);St===void 0&&(St=new WeakMap,c.set(ft,St));let It=St.get(O);It===void 0&&(It=i.getUniformBlockIndex(ft,O.name),St.set(O,It))}function _t(O,ft){let It=c.get(ft).get(O);l.get(ft)!==It&&(i.uniformBlockBinding(ft,It,O.__bindingPointIndex),l.set(ft,It))}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,ut={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,S=null,x=null,A=null,E=null,C=new Zt(0,0,0),I=0,b=!1,y=null,P=null,V=null,Z=null,U=null,lt.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:xt,bindFramebuffer:At,drawBuffers:Ct,useProgram:Bt,setBlending:pt,setMaterial:ht,setFlipSided:tt,setCullFace:ot,setLineWidth:Mt,setPolygonOffset:mt,setScissorTest:wt,activeTexture:Ot,bindTexture:Nt,unbindTexture:w,compressedTexImage2D:v,compressedTexImage3D:X,texImage2D:B,texImage3D:F,updateUBOMapping:ct,uniformBlockBinding:_t,texStorage2D:q,texStorage3D:L,texSubImage2D:nt,texSubImage3D:N,compressedTexSubImage2D:D,compressedTexSubImage3D:Q,scissor:$,viewport:gt,reset:Rt}}function Gp(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return f?new OffscreenCanvas(w,v):Is("canvas")}function _(w,v,X){let nt=1,N=Nt(w);if((N.width>X||N.height>X)&&(nt=X/Math.max(N.width,N.height)),nt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let D=Math.floor(nt*N.width),Q=Math.floor(nt*N.height);u===void 0&&(u=g(D,Q));let q=v?g(D,Q):u;return q.width=D,q.height=Q,q.getContext("2d").drawImage(w,0,0,D,Q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+D+"x"+Q+")."),q}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function M(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,v,X,nt,N=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let D=v;if(v===i.RED&&(X===i.FLOAT&&(D=i.R32F),X===i.HALF_FLOAT&&(D=i.R16F),X===i.UNSIGNED_BYTE&&(D=i.R8)),v===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(D=i.R8UI),X===i.UNSIGNED_SHORT&&(D=i.R16UI),X===i.UNSIGNED_INT&&(D=i.R32UI),X===i.BYTE&&(D=i.R8I),X===i.SHORT&&(D=i.R16I),X===i.INT&&(D=i.R32I)),v===i.RG&&(X===i.FLOAT&&(D=i.RG32F),X===i.HALF_FLOAT&&(D=i.RG16F),X===i.UNSIGNED_BYTE&&(D=i.RG8)),v===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(D=i.RG8UI),X===i.UNSIGNED_SHORT&&(D=i.RG16UI),X===i.UNSIGNED_INT&&(D=i.RG32UI),X===i.BYTE&&(D=i.RG8I),X===i.SHORT&&(D=i.RG16I),X===i.INT&&(D=i.RG32I)),v===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(D=i.RGB8UI),X===i.UNSIGNED_SHORT&&(D=i.RGB16UI),X===i.UNSIGNED_INT&&(D=i.RGB32UI),X===i.BYTE&&(D=i.RGB8I),X===i.SHORT&&(D=i.RGB16I),X===i.INT&&(D=i.RGB32I)),v===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(D=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(D=i.RGBA16UI),X===i.UNSIGNED_INT&&(D=i.RGBA32UI),X===i.BYTE&&(D=i.RGBA8I),X===i.SHORT&&(D=i.RGBA16I),X===i.INT&&(D=i.RGBA32I)),v===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(D=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(D=i.R11F_G11F_B10F)),v===i.RGBA){let Q=N?Cs:Kt.getTransfer(nt);X===i.FLOAT&&(D=i.RGBA32F),X===i.HALF_FLOAT&&(D=i.RGBA16F),X===i.UNSIGNED_BYTE&&(D=Q===te?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(D=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(D=i.RGB5_A1)}return(D===i.R16F||D===i.R32F||D===i.RG16F||D===i.RG32F||D===i.RGBA16F||D===i.RGBA32F)&&t.get("EXT_color_buffer_float"),D}function x(w,v){let X;return w?v===null||v===si||v===cs?X=i.DEPTH24_STENCIL8:v===sn?X=i.DEPTH32F_STENCIL8:v===os&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===si||v===cs?X=i.DEPTH_COMPONENT24:v===sn?X=i.DEPTH_COMPONENT32F:v===os&&(X=i.DEPTH_COMPONENT16),X}function A(w,v){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==We&&w.minFilter!==Je?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function E(w){let v=w.target;v.removeEventListener("dispose",E),I(v),v.isVideoTexture&&h.delete(v)}function C(w){let v=w.target;v.removeEventListener("dispose",C),y(v)}function I(w){let v=n.get(w);if(v.__webglInit===void 0)return;let X=w.source,nt=d.get(X);if(nt){let N=nt[v.__cacheKey];N.usedTimes--,N.usedTimes===0&&b(w),Object.keys(nt).length===0&&d.delete(X)}n.remove(w)}function b(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let X=w.source,nt=d.get(X);delete nt[v.__cacheKey],o.memory.textures--}function y(w){let v=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(v.__webglFramebuffer[nt]))for(let N=0;N<v.__webglFramebuffer[nt].length;N++)i.deleteFramebuffer(v.__webglFramebuffer[nt][N]);else i.deleteFramebuffer(v.__webglFramebuffer[nt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[nt])}else{if(Array.isArray(v.__webglFramebuffer))for(let nt=0;nt<v.__webglFramebuffer.length;nt++)i.deleteFramebuffer(v.__webglFramebuffer[nt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let nt=0;nt<v.__webglColorRenderbuffer.length;nt++)v.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[nt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let X=w.textures;for(let nt=0,N=X.length;nt<N;nt++){let D=n.get(X[nt]);D.__webglTexture&&(i.deleteTexture(D.__webglTexture),o.memory.textures--),n.remove(X[nt])}n.remove(w)}let P=0;function V(){P=0}function Z(){let w=P;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),P+=1,w}function U(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function W(w,v){let X=n.get(w);if(w.isVideoTexture&&wt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&X.__version!==w.version){let nt=w.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(X,w,v);return}}else w.isExternalTexture&&(X.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+v)}function k(w,v){let X=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){J(X,w,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+v)}function st(w,v){let X=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){J(X,w,v);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+v)}function G(w,v){let X=n.get(w);if(w.version>0&&X.__version!==w.version){j(X,w,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+v)}let at={[jn]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[Or]:i.MIRRORED_REPEAT},ut={[We]:i.NEAREST,[Xl]:i.NEAREST_MIPMAP_NEAREST,[er]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[vo]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},rt={[Jl]:i.NEVER,[eh]:i.ALWAYS,[$l]:i.LESS,[fc]:i.LEQUAL,[Kl]:i.EQUAL,[th]:i.GEQUAL,[Ql]:i.GREATER,[jl]:i.NOTEQUAL};function K(w,v){if(v.type===sn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Je||v.magFilter===vo||v.magFilter===er||v.magFilter===ii||v.minFilter===Je||v.minFilter===vo||v.minFilter===er||v.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,at[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,at[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,at[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ut[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ut[v.minFilter]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,rt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===We||v.minFilter!==er&&v.minFilter!==ii||v.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function lt(w,v){let X=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",E));let nt=v.source,N=d.get(nt);N===void 0&&(N={},d.set(nt,N));let D=U(v);if(D!==w.__cacheKey){N[D]===void 0&&(N[D]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),N[D].usedTimes++;let Q=N[w.__cacheKey];Q!==void 0&&(N[w.__cacheKey].usedTimes--,Q.usedTimes===0&&b(v)),w.__cacheKey=D,w.__webglTexture=N[D].texture}return X}function bt(w,v,X){return Math.floor(Math.floor(w/X)/v)}function Tt(w,v,X,nt){let D=w.updateRanges;if(D.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,X,nt,v.data);else{D.sort((F,$)=>F.start-$.start);let Q=0;for(let F=1;F<D.length;F++){let $=D[Q],gt=D[F],ct=$.start+$.count,_t=bt(gt.start,v.width,4),Rt=bt($.start,v.width,4);gt.start<=ct+1&&_t===Rt&&bt(gt.start+gt.count-1,v.width,4)===_t?$.count=Math.max($.count,gt.start+gt.count-$.start):(++Q,D[Q]=gt)}D.length=Q+1;let q=i.getParameter(i.UNPACK_ROW_LENGTH),L=i.getParameter(i.UNPACK_SKIP_PIXELS),B=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let F=0,$=D.length;F<$;F++){let gt=D[F],ct=Math.floor(gt.start/4),_t=Math.ceil(gt.count/4),Rt=ct%v.width,O=Math.floor(ct/v.width),ft=_t,St=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Rt,O,ft,St,X,nt,v.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,q),i.pixelStorei(i.UNPACK_SKIP_PIXELS,L),i.pixelStorei(i.UNPACK_SKIP_ROWS,B)}}function J(w,v,X){let nt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(nt=i.TEXTURE_3D);let N=lt(w,v),D=v.source;e.bindTexture(nt,w.__webglTexture,i.TEXTURE0+X);let Q=n.get(D);if(D.version!==Q.__version||N===!0){e.activeTexture(i.TEXTURE0+X);let q=Kt.getPrimaries(Kt.workingColorSpace),L=v.colorSpace===Gn?null:Kt.getPrimaries(v.colorSpace),B=v.colorSpace===Gn||q===L?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let F=_(v.image,!1,s.maxTextureSize);F=Ot(v,F);let $=r.convert(v.format,v.colorSpace),gt=r.convert(v.type),ct=S(v.internalFormat,$,gt,v.colorSpace,v.isVideoTexture);K(nt,v);let _t,Rt=v.mipmaps,O=v.isVideoTexture!==!0,ft=Q.__version===void 0||N===!0,St=D.dataReady,It=A(v,F);if(v.isDepthTexture)ct=x(v.format===ls,v.type),ft&&(O?e.texStorage2D(i.TEXTURE_2D,1,ct,F.width,F.height):e.texImage2D(i.TEXTURE_2D,0,ct,F.width,F.height,0,$,gt,null));else if(v.isDataTexture)if(Rt.length>0){O&&ft&&e.texStorage2D(i.TEXTURE_2D,It,ct,Rt[0].width,Rt[0].height);for(let vt=0,dt=Rt.length;vt<dt;vt++)_t=Rt[vt],O?St&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,_t.width,_t.height,$,gt,_t.data):e.texImage2D(i.TEXTURE_2D,vt,ct,_t.width,_t.height,0,$,gt,_t.data);v.generateMipmaps=!1}else O?(ft&&e.texStorage2D(i.TEXTURE_2D,It,ct,F.width,F.height),St&&Tt(v,F,$,gt)):e.texImage2D(i.TEXTURE_2D,0,ct,F.width,F.height,0,$,gt,F.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){O&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,ct,Rt[0].width,Rt[0].height,F.depth);for(let vt=0,dt=Rt.length;vt<dt;vt++)if(_t=Rt[vt],v.format!==Ie)if($!==null)if(O){if(St)if(v.layerUpdates.size>0){let Ut=vc(_t.width,_t.height,v.format,v.type);for(let Ht of v.layerUpdates){let se=_t.data.subarray(Ht*Ut/_t.data.BYTES_PER_ELEMENT,(Ht+1)*Ut/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,Ht,_t.width,_t.height,1,$,se)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,_t.width,_t.height,F.depth,$,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,ct,_t.width,_t.height,F.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,_t.width,_t.height,F.depth,$,gt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,ct,_t.width,_t.height,F.depth,0,$,gt,_t.data)}else{O&&ft&&e.texStorage2D(i.TEXTURE_2D,It,ct,Rt[0].width,Rt[0].height);for(let vt=0,dt=Rt.length;vt<dt;vt++)_t=Rt[vt],v.format!==Ie?$!==null?O?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,_t.width,_t.height,$,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,ct,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?St&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,_t.width,_t.height,$,gt,_t.data):e.texImage2D(i.TEXTURE_2D,vt,ct,_t.width,_t.height,0,$,gt,_t.data)}else if(v.isDataArrayTexture)if(O){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,ct,F.width,F.height,F.depth),St)if(v.layerUpdates.size>0){let vt=vc(F.width,F.height,v.format,v.type);for(let dt of v.layerUpdates){let Ut=F.data.subarray(dt*vt/F.data.BYTES_PER_ELEMENT,(dt+1)*vt/F.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,F.width,F.height,1,$,gt,Ut)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,$,gt,F.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,F.width,F.height,F.depth,0,$,gt,F.data);else if(v.isData3DTexture)O?(ft&&e.texStorage3D(i.TEXTURE_3D,It,ct,F.width,F.height,F.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,$,gt,F.data)):e.texImage3D(i.TEXTURE_3D,0,ct,F.width,F.height,F.depth,0,$,gt,F.data);else if(v.isFramebufferTexture){if(ft)if(O)e.texStorage2D(i.TEXTURE_2D,It,ct,F.width,F.height);else{let vt=F.width,dt=F.height;for(let Ut=0;Ut<It;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,ct,vt,dt,0,$,gt,null),vt>>=1,dt>>=1}}else if(Rt.length>0){if(O&&ft){let vt=Nt(Rt[0]);e.texStorage2D(i.TEXTURE_2D,It,ct,vt.width,vt.height)}for(let vt=0,dt=Rt.length;vt<dt;vt++)_t=Rt[vt],O?St&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,$,gt,_t):e.texImage2D(i.TEXTURE_2D,vt,ct,$,gt,_t);v.generateMipmaps=!1}else if(O){if(ft){let vt=Nt(F);e.texStorage2D(i.TEXTURE_2D,It,ct,vt.width,vt.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,$,gt,F)}else e.texImage2D(i.TEXTURE_2D,0,ct,$,gt,F);m(v)&&p(nt),Q.__version=D.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function j(w,v,X){if(v.image.length!==6)return;let nt=lt(w,v),N=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+X);let D=n.get(N);if(N.version!==D.__version||nt===!0){e.activeTexture(i.TEXTURE0+X);let Q=Kt.getPrimaries(Kt.workingColorSpace),q=v.colorSpace===Gn?null:Kt.getPrimaries(v.colorSpace),L=v.colorSpace===Gn||Q===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let B=v.isCompressedTexture||v.image[0].isCompressedTexture,F=v.image[0]&&v.image[0].isDataTexture,$=[];for(let dt=0;dt<6;dt++)!B&&!F?$[dt]=_(v.image[dt],!0,s.maxCubemapSize):$[dt]=F?v.image[dt].image:v.image[dt],$[dt]=Ot(v,$[dt]);let gt=$[0],ct=r.convert(v.format,v.colorSpace),_t=r.convert(v.type),Rt=S(v.internalFormat,ct,_t,v.colorSpace),O=v.isVideoTexture!==!0,ft=D.__version===void 0||nt===!0,St=N.dataReady,It=A(v,gt);K(i.TEXTURE_CUBE_MAP,v);let vt;if(B){O&&ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Rt,gt.width,gt.height);for(let dt=0;dt<6;dt++){vt=$[dt].mipmaps;for(let Ut=0;Ut<vt.length;Ut++){let Ht=vt[Ut];v.format!==Ie?ct!==null?O?St&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut,0,0,Ht.width,Ht.height,ct,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut,Rt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut,0,0,Ht.width,Ht.height,ct,_t,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut,Rt,Ht.width,Ht.height,0,ct,_t,Ht.data)}}}else{if(vt=v.mipmaps,O&&ft){vt.length>0&&It++;let dt=Nt($[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Rt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(F){O?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,$[dt].width,$[dt].height,ct,_t,$[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Rt,$[dt].width,$[dt].height,0,ct,_t,$[dt].data);for(let Ut=0;Ut<vt.length;Ut++){let se=vt[Ut].image[dt].image;O?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut+1,0,0,se.width,se.height,ct,_t,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut+1,Rt,se.width,se.height,0,ct,_t,se.data)}}else{O?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,ct,_t,$[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Rt,ct,_t,$[dt]);for(let Ut=0;Ut<vt.length;Ut++){let Ht=vt[Ut];O?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut+1,0,0,ct,_t,Ht.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut+1,Rt,ct,_t,Ht.image[dt])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),D.__version=N.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function xt(w,v,X,nt,N,D){let Q=r.convert(X.format,X.colorSpace),q=r.convert(X.type),L=S(X.internalFormat,Q,q,X.colorSpace),B=n.get(v),F=n.get(X);if(F.__renderTarget=v,!B.__hasExternalTextures){let $=Math.max(1,v.width>>D),gt=Math.max(1,v.height>>D);N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?e.texImage3D(N,D,L,$,gt,v.depth,0,Q,q,null):e.texImage2D(N,D,L,$,gt,0,Q,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),mt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,N,F.__webglTexture,0,Mt(v)):(N===i.TEXTURE_2D||N>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,N,F.__webglTexture,D),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(w,v,X){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let nt=v.depthTexture,N=nt&&nt.isDepthTexture?nt.type:null,D=x(v.stencilBuffer,N),Q=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=Mt(v);mt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q,D,v.width,v.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,q,D,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,D,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,w)}else{let nt=v.textures;for(let N=0;N<nt.length;N++){let D=nt[N],Q=r.convert(D.format,D.colorSpace),q=r.convert(D.type),L=S(D.internalFormat,Q,q,D.colorSpace),B=Mt(v);X&&mt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,B,L,v.width,v.height):mt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,B,L,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,L,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=n.get(v.depthTexture);nt.__renderTarget=v,(!nt.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),W(v.depthTexture,0);let N=nt.__webglTexture,D=Mt(v);if(v.depthTexture.format===Ji)mt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,N,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,N,0);else if(v.depthTexture.format===ls)mt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,N,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,N,0);else throw new Error("Unknown depthTexture format")}function Bt(w){let v=n.get(w),X=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let nt=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),nt){let N=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,nt.removeEventListener("dispose",N)};nt.addEventListener("dispose",N),v.__depthDisposeCallback=N}v.__boundDepthTexture=nt}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let nt=w.texture.mipmaps;nt&&nt.length>0?Ct(v.__webglFramebuffer[0],w):Ct(v.__webglFramebuffer,w)}else if(X){v.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[nt]),v.__webglDepthbuffer[nt]===void 0)v.__webglDepthbuffer[nt]=i.createRenderbuffer(),At(v.__webglDepthbuffer[nt],w,!1);else{let N=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=v.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,D)}}else{let nt=w.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),At(v.__webglDepthbuffer,w,!1);else{let N=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,D)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(w,v,X){let nt=n.get(w);v!==void 0&&xt(nt.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Bt(w)}function R(w){let v=w.texture,X=n.get(w),nt=n.get(v);w.addEventListener("dispose",C);let N=w.textures,D=w.isWebGLCubeRenderTarget===!0,Q=N.length>1;if(Q||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=v.version,o.memory.textures++),D){X.__webglFramebuffer=[];for(let q=0;q<6;q++)if(v.mipmaps&&v.mipmaps.length>0){X.__webglFramebuffer[q]=[];for(let L=0;L<v.mipmaps.length;L++)X.__webglFramebuffer[q][L]=i.createFramebuffer()}else X.__webglFramebuffer[q]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){X.__webglFramebuffer=[];for(let q=0;q<v.mipmaps.length;q++)X.__webglFramebuffer[q]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Q)for(let q=0,L=N.length;q<L;q++){let B=n.get(N[q]);B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&mt(w)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let q=0;q<N.length;q++){let L=N[q];X.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[q]);let B=r.convert(L.format,L.colorSpace),F=r.convert(L.type),$=S(L.internalFormat,B,F,L.colorSpace,w.isXRRenderTarget===!0),gt=Mt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,$,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,X.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),At(X.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(D){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),K(i.TEXTURE_CUBE_MAP,v);for(let q=0;q<6;q++)if(v.mipmaps&&v.mipmaps.length>0)for(let L=0;L<v.mipmaps.length;L++)xt(X.__webglFramebuffer[q][L],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,L);else xt(X.__webglFramebuffer[q],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);m(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Q){for(let q=0,L=N.length;q<L;q++){let B=N[q],F=n.get(B),$=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&($=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,F.__webglTexture),K($,B),xt(X.__webglFramebuffer,w,B,i.COLOR_ATTACHMENT0+q,$,0),m(B)&&p($)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(q=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,nt.__webglTexture),K(q,v),v.mipmaps&&v.mipmaps.length>0)for(let L=0;L<v.mipmaps.length;L++)xt(X.__webglFramebuffer[L],w,v,i.COLOR_ATTACHMENT0,q,L);else xt(X.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,q,0);m(v)&&p(q),e.unbindTexture()}w.depthBuffer&&Bt(w)}function pt(w){let v=w.textures;for(let X=0,nt=v.length;X<nt;X++){let N=v[X];if(m(N)){let D=M(w),Q=n.get(N).__webglTexture;e.bindTexture(D,Q),p(D),e.unbindTexture()}}}let ht=[],tt=[];function ot(w){if(w.samples>0){if(mt(w)===!1){let v=w.textures,X=w.width,nt=w.height,N=i.COLOR_BUFFER_BIT,D=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=n.get(w),q=v.length>1;if(q)for(let B=0;B<v.length;B++)e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer);let L=w.texture.mipmaps;L&&L.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let B=0;B<v.length;B++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(N|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(N|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Q.__webglColorRenderbuffer[B]);let F=n.get(v[B]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,X,nt,0,0,X,nt,N,i.NEAREST),l===!0&&(ht.length=0,tt.length=0,ht.push(i.COLOR_ATTACHMENT0+B),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ht.push(D),tt.push(D),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,tt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let B=0;B<v.length;B++){e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.RENDERBUFFER,Q.__webglColorRenderbuffer[B]);let F=n.get(v[B]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Mt(w){return Math.min(s.maxSamples,w.samples)}function mt(w){let v=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function wt(w){let v=o.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function Ot(w,v){let X=w.colorSpace,nt=w.format,N=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||X!==xi&&X!==Gn&&(Kt.getTransfer(X)===te?(nt!==Ie||N!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),v}function Nt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=V,this.setTexture2D=W,this.setTexture2DArray=k,this.setTexture3D=st,this.setTextureCube=G,this.rebindTextures=Xt,this.setupRenderTarget=R,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=mt}function Hp(i,t){function e(n,s=Gn){let r,o=Kt.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===Mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===So)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ic)return i.BYTE;if(n===sc)return i.SHORT;if(n===os)return i.UNSIGNED_SHORT;if(n===yo)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===as)return i.HALF_FLOAT;if(n===ac)return i.ALPHA;if(n===cc)return i.RGB;if(n===Ie)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===lc)return i.RED;if(n===bo)return i.RED_INTEGER;if(n===hc)return i.RG;if(n===To)return i.RG_INTEGER;if(n===wo)return i.RGBA_INTEGER;if(n===nr||n===ir||n===sr||n===rr)if(o===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eo||n===Ao||n===Co||n===Ro)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Io||n===Po||n===Lo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Io||n===Po)return o===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Do||n===Uo||n===No||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Go||n===Ho||n===Wo||n===Xo||n===qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Do)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===No)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ko)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Go)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ho)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yo||n===Zo||n===Jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yo)return o===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$o||n===Ko||n===Qo||n===jo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xp=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ks(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new dn({vertexShader:Wp,fragmentShader:Xp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dc=class extends On{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Lc,p={},M=e.getContextAttributes(),S=null,x=null,A=[],E=[],C=new yt,I=null,b=new Ce;b.viewport=new de;let y=new Ce;y.viewport=new de;let P=[b,y],V=new co,Z=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let j=A[J];return j===void 0&&(j=new ji,A[J]=j),j.getTargetRaySpace()},this.getControllerGrip=function(J){let j=A[J];return j===void 0&&(j=new ji,A[J]=j),j.getGripSpace()},this.getHand=function(J){let j=A[J];return j===void 0&&(j=new ji,A[J]=j),j.getHandSpace()};function W(J){let j=E.indexOf(J.inputSource);if(j===-1)return;let xt=A[j];xt!==void 0&&(xt.update(J.inputSource,J.frame,c||o),xt.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",st);for(let J=0;J<A.length;J++){let j=E[J];j!==null&&(E[J]=null,A[J].disconnect(j))}Z=null,U=null,m.reset();for(let J in p)delete p[J];t.setRenderTarget(S),f=null,d=null,u=null,s=null,x=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",k),s.addEventListener("inputsourceschange",st),M.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,At=null,Ct=null;M.depth&&(Ct=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=M.stencil?ls:Ji,At=M.stencil?cs:si);let Bt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new vn(d.textureWidth,d.textureHeight,{format:Ie,type:pn,depthTexture:new zs(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let xt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new vn(f.framebufferWidth,f.framebufferHeight,{format:Ie,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function st(J){for(let j=0;j<J.removed.length;j++){let xt=J.removed[j],At=E.indexOf(xt);At>=0&&(E[At]=null,A[At].disconnect(xt))}for(let j=0;j<J.added.length;j++){let xt=J.added[j],At=E.indexOf(xt);if(At===-1){for(let Bt=0;Bt<A.length;Bt++)if(Bt>=E.length){E.push(xt),At=Bt;break}else if(E[Bt]===null){E[Bt]=xt,At=Bt;break}if(At===-1)break}let Ct=A[At];Ct&&Ct.connect(xt)}}let G=new z,at=new z;function ut(J,j,xt){G.setFromMatrixPosition(j.matrixWorld),at.setFromMatrixPosition(xt.matrixWorld);let At=G.distanceTo(at),Ct=j.projectionMatrix.elements,Bt=xt.projectionMatrix.elements,Xt=Ct[14]/(Ct[10]-1),R=Ct[14]/(Ct[10]+1),pt=(Ct[9]+1)/Ct[5],ht=(Ct[9]-1)/Ct[5],tt=(Ct[8]-1)/Ct[0],ot=(Bt[8]+1)/Bt[0],Mt=Xt*tt,mt=Xt*ot,wt=At/(-tt+ot),Ot=wt*-tt;if(j.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ot),J.translateZ(wt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ct[10]===-1)J.projectionMatrix.copy(j.projectionMatrix),J.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Nt=Xt+wt,w=R+wt,v=Mt-Ot,X=mt+(At-Ot),nt=pt*R/w*Nt,N=ht*R/w*Nt;J.projectionMatrix.makePerspective(v,X,nt,N,Nt,w),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function rt(J,j){j===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(j.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let j=J.near,xt=J.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),V.near=y.near=b.near=j,V.far=y.far=b.far=xt,(Z!==V.near||U!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),Z=V.near,U=V.far),V.layers.mask=J.layers.mask|6,b.layers.mask=V.layers.mask&3,y.layers.mask=V.layers.mask&5;let At=J.parent,Ct=V.cameras;rt(V,At);for(let Bt=0;Bt<Ct.length;Bt++)rt(Ct[Bt],At);Ct.length===2?ut(V,b,y):V.projectionMatrix.copy(b.projectionMatrix),K(J,V,At)};function K(J,j,xt){xt===null?J.matrix.copy(j.matrixWorld):(J.matrix.copy(xt.matrixWorld),J.matrix.invert(),J.matrix.multiply(j.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(j.projectionMatrix),J.projectionMatrixInverse.copy(j.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=zr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(J){return p[J]};let lt=null;function bt(J,j){if(h=j.getViewerPose(c||o),g=j,h!==null){let xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let At=!1;xt.length!==V.cameras.length&&(V.cameras.length=0,At=!0);for(let R=0;R<xt.length;R++){let pt=xt[R],ht=null;if(f!==null)ht=f.getViewport(pt);else{let ot=u.getViewSubImage(d,pt);ht=ot.viewport,R===0&&(t.setRenderTargetTextures(x,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(x))}let tt=P[R];tt===void 0&&(tt=new Ce,tt.layers.enable(R),tt.viewport=new de,P[R]=tt),tt.matrix.fromArray(pt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(pt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ht.x,ht.y,ht.width,ht.height),R===0&&(V.matrix.copy(tt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),At===!0&&V.cameras.push(tt)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let R=u.getDepthInformation(xt[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(Ct&&Ct.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let R=0;R<xt.length;R++){let pt=xt[R].camera;if(pt){let ht=p[pt];ht||(ht=new ks,p[pt]=ht);let tt=u.getCameraImage(pt);ht.sourceTexture=tt}}}}for(let xt=0;xt<A.length;xt++){let At=E[xt],Ct=A[xt];At!==null&&Ct!==void 0&&Ct.update(At,j,c||o)}lt&&lt(J,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let Tt=new Uh;Tt.setAnimationLoop(bt),this.setAnimationLoop=function(J){lt=J},this.dispose=function(){}}},Ii=new fn,qp=new ge;function Yp(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,mc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,S,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Be&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Be&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),S=M.envMap,x=M.envMapRotation;S&&(m.envMap.value=S,Ii.copy(x),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),m.envMapRotation.value.setFromMatrix4(qp.makeRotationFromEuler(Ii)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Be&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zp(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){let x=S.program;n.uniformBlockBinding(M,x)}function c(M,S){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));let A=S.program;n.updateUBOMapping(M,A);let E=t.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){let S=u();M.__bindingPointIndex=S;let x=i.createBuffer(),A=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let S=s[M.id],x=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,C=x.length;E<C;E++){let I=Array.isArray(x[E])?x[E]:[x[E]];for(let b=0,y=I.length;b<y;b++){let P=I[b];if(f(P,E,b,A)===!0){let V=P.__offset,Z=Array.isArray(P.value)?P.value:[P.value],U=0;for(let W=0;W<Z.length;W++){let k=Z[W],st=_(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,V+U,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,U),U+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,S,x,A){let E=M.value,C=S+"_"+x;if(A[C]===void 0)return typeof E=="number"||typeof E=="boolean"?A[C]=E:A[C]=E.clone(),!0;{let I=A[C];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return A[C]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(M){let S=M.uniforms,x=0,A=16;for(let C=0,I=S.length;C<I;C++){let b=Array.isArray(S[C])?S[C]:[S[C]];for(let y=0,P=b.length;y<P;y++){let V=b[y],Z=Array.isArray(V.value)?V.value:[V.value];for(let U=0,W=Z.length;U<W;U++){let k=Z[U],st=_(k),G=x%A,at=G%st.boundary,ut=G+at;x+=at,ut!==0&&A-ut<st.storage&&(x+=A-ut),V.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=st.storage}}}let E=x%A;return E>0&&(x+=A-E),M.__size=x,M.__cache={},this}function _(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){let S=M.target;S.removeEventListener("dispose",m);let x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ia=class{constructor(t={}){let{canvas:e=nh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1;this._outputColorSpace=ue;let E=0,C=0,I=null,b=-1,y=null,P=new de,V=new de,Z=null,U=new Zt(0),W=0,k=e.width,st=e.height,G=1,at=null,ut=null,rt=new de(0,0,k,st),K=new de(0,0,k,st),lt=!1,bt=new ts,Tt=!1,J=!1,j=new ge,xt=new z,At=new de,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function Xt(){return I===null?G:1}let R=n;function pt(T,H){return e.getContext(T,H)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",vt,!1),R===null){let H="webgl2";if(R=pt(H,T),R===null)throw pt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ht,tt,ot,Mt,mt,wt,Ot,Nt,w,v,X,nt,N,D,Q,q,L,B,F,$,gt,ct,_t,Rt;function O(){ht=new f1(R),ht.init(),ct=new Hp(R,ht),tt=new r1(R,ht,t,ct),ot=new Vp(R,ht),tt.reversedDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),Mt=new m1(R),mt=new Cp,wt=new Gp(R,ht,ot,mt,tt,ct,Mt),Ot=new a1(x),Nt=new u1(x),w=new Mf(R),_t=new i1(R,w),v=new d1(R,w,Mt,_t),X=new _1(R,v,w,Mt),F=new g1(R,tt,wt),q=new o1(mt),nt=new Ap(x,Ot,Nt,ht,tt,_t,q),N=new Yp(x,mt),D=new Ip,Q=new Fp(ht),B=new n1(x,Ot,Nt,ot,X,f,l),L=new zp(x,X,tt),Rt=new Zp(R,Mt,tt,ot),$=new s1(R,ht,Mt),gt=new p1(R,ht,Mt),Mt.programs=nt.programs,x.capabilities=tt,x.extensions=ht,x.properties=mt,x.renderLists=D,x.shadowMap=L,x.state=ot,x.info=Mt}O();let ft=new Dc(x,R);this.xr=ft,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let T=ht.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ht.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(k,st,!1))},this.getSize=function(T){return T.set(k,st)},this.setSize=function(T,H,et=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=T,st=H,e.width=Math.floor(T*G),e.height=Math.floor(H*G),et===!0&&(e.style.width=T+"px",e.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(k*G,st*G).floor()},this.setDrawingBufferSize=function(T,H,et){k=T,st=H,G=et,e.width=Math.floor(T*et),e.height=Math.floor(H*et),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(rt)},this.setViewport=function(T,H,et,it){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,H,et,it),ot.viewport(P.copy(rt).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(K)},this.setScissor=function(T,H,et,it){T.isVector4?K.set(T.x,T.y,T.z,T.w):K.set(T,H,et,it),ot.scissor(V.copy(K).multiplyScalar(G).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(T){ot.setScissorTest(lt=T)},this.setOpaqueSort=function(T){at=T},this.setTransparentSort=function(T){ut=T},this.getClearColor=function(T){return T.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,et=!0){let it=0;if(T){let Y=!1;if(I!==null){let Et=I.texture.format;Y=Et===wo||Et===To||Et===bo}if(Y){let Et=I.texture.type,Lt=Et===pn||Et===si||Et===os||Et===cs||Et===Mo||Et===So,Ft=B.getClearColor(),Dt=B.getClearAlpha(),Vt=Ft.r,Gt=Ft.g,zt=Ft.b;Lt?(g[0]=Vt,g[1]=Gt,g[2]=zt,g[3]=Dt,R.clearBufferuiv(R.COLOR,0,g)):(_[0]=Vt,_[1]=Gt,_[2]=zt,_[3]=Dt,R.clearBufferiv(R.COLOR,0,_))}else it|=R.COLOR_BUFFER_BIT}H&&(it|=R.DEPTH_BUFFER_BIT),et&&(it|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),B.dispose(),D.dispose(),Q.dispose(),mt.dispose(),Ot.dispose(),Nt.dispose(),X.dispose(),_t.dispose(),Rt.dispose(),nt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",gn),ft.removeEventListener("sessionend",Vc),li.stop()};function St(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=Mt.autoReset,H=L.enabled,et=L.autoUpdate,it=L.needsUpdate,Y=L.type;O(),Mt.autoReset=T,L.enabled=H,L.autoUpdate=et,L.needsUpdate=it,L.type=Y}function vt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function dt(T){let H=T.target;H.removeEventListener("dispose",dt),Ut(H)}function Ut(T){Ht(T),mt.remove(T)}function Ht(T){let H=mt.get(T).programs;H!==void 0&&(H.forEach(function(et){nt.releaseProgram(et)}),T.isShaderMaterial&&nt.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,et,it,Y,Et){H===null&&(H=Ct);let Lt=Y.isMesh&&Y.matrixWorld.determinant()<0,Ft=eu(T,H,et,it,Y);ot.setMaterial(it,Lt);let Dt=et.index,Vt=1;if(it.wireframe===!0){if(Dt=v.getWireframeAttribute(et),Dt===void 0)return;Vt=2}let Gt=et.drawRange,zt=et.attributes.position,Jt=Gt.start*Vt,ee=(Gt.start+Gt.count)*Vt;Et!==null&&(Jt=Math.max(Jt,Et.start*Vt),ee=Math.min(ee,(Et.start+Et.count)*Vt)),Dt!==null?(Jt=Math.max(Jt,0),ee=Math.min(ee,Dt.count)):zt!=null&&(Jt=Math.max(Jt,0),ee=Math.min(ee,zt.count));let me=ee-Jt;if(me<0||me===1/0)return;_t.setup(Y,it,Ft,et,Dt);let oe,ie=$;if(Dt!==null&&(oe=w.get(Dt),ie=gt,ie.setIndex(oe)),Y.isMesh)it.wireframe===!0?(ot.setLineWidth(it.wireframeLinewidth*Xt()),ie.setMode(R.LINES)):ie.setMode(R.TRIANGLES);else if(Y.isLine){let kt=it.linewidth;kt===void 0&&(kt=1),ot.setLineWidth(kt*Xt()),Y.isLineSegments?ie.setMode(R.LINES):Y.isLineLoop?ie.setMode(R.LINE_LOOP):ie.setMode(R.LINE_STRIP)}else Y.isPoints?ie.setMode(R.POINTS):Y.isSprite&&ie.setMode(R.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)$i("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ie.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))ie.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let kt=Y._multiDrawStarts,le=Y._multiDrawCounts,Qt=Y._multiDrawCount,Xe=Dt?w.get(Dt).bytesPerElement:1,Ni=mt.get(it).currentProgram.getUniforms();for(let qe=0;qe<Qt;qe++)Ni.setValue(R,"_gl_DrawID",qe),ie.render(kt[qe]/Xe,le[qe])}else if(Y.isInstancedMesh)ie.renderInstances(Jt,me,Y.count);else if(et.isInstancedBufferGeometry){let kt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,le=Math.min(et.instanceCount,kt);ie.renderInstances(Jt,me,le)}else ie.render(Jt,me)};function se(T,H,et){T.transparent===!0&&T.side===En&&T.forceSinglePass===!1?(T.side=Be,T.needsUpdate=!0,fr(T,H,et),T.side=Fn,T.needsUpdate=!0,fr(T,H,et),T.side=En):fr(T,H,et)}this.compile=function(T,H,et=null){et===null&&(et=T),p=Q.get(et),p.init(H),S.push(p),et.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),T!==et&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let it=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Et=Y.material;if(Et)if(Array.isArray(Et))for(let Lt=0;Lt<Et.length;Lt++){let Ft=Et[Lt];se(Ft,et,Y),it.add(Ft)}else se(Et,et,Y),it.add(Et)}),p=S.pop(),it},this.compileAsync=function(T,H,et=null){let it=this.compile(T,H,et);return new Promise(Y=>{function Et(){if(it.forEach(function(Lt){mt.get(Lt).currentProgram.isReady()&&it.delete(Lt)}),it.size===0){Y(T);return}setTimeout(Et,10)}ht.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let jt=null;function Rn(T){jt&&jt(T)}function gn(){li.stop()}function Vc(){li.start()}let li=new Uh;li.setAnimationLoop(Rn),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(T){jt=T,ft.setAnimationLoop(T),T===null?li.stop():li.start()},ft.addEventListener("sessionstart",gn),ft.addEventListener("sessionend",Vc),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(H),H=ft.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,H,I),p=Q.get(T,S.length),p.init(H),S.push(p),j.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),bt.setFromProjectionMatrix(j,un,H.reversedDepth),J=this.localClippingEnabled,Tt=q.init(this.clippingPlanes,J),m=D.get(T,M.length),m.init(),M.push(m),ft.enabled===!0&&ft.isPresenting===!0){let Et=x.xr.getDepthSensingMesh();Et!==null&&la(Et,H,-1/0,x.sortObjects)}la(T,H,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(at,ut),Bt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Bt&&B.addToRenderList(m,T),this.info.render.frame++,Tt===!0&&q.beginShadows();let et=p.state.shadowsArray;L.render(et,T,H),Tt===!0&&q.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=m.opaque,Y=m.transmissive;if(p.setupLights(),H.isArrayCamera){let Et=H.cameras;if(Y.length>0)for(let Lt=0,Ft=Et.length;Lt<Ft;Lt++){let Dt=Et[Lt];Hc(it,Y,T,Dt)}Bt&&B.render(T);for(let Lt=0,Ft=Et.length;Lt<Ft;Lt++){let Dt=Et[Lt];Gc(m,T,Dt,Dt.viewport)}}else Y.length>0&&Hc(it,Y,T,H),Bt&&B.render(T),Gc(m,T,H);I!==null&&C===0&&(wt.updateMultisampleRenderTarget(I),wt.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(x,T,H),_t.resetDefaultState(),b=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],Tt===!0&&q.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function la(T,H,et,it){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)et=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||bt.intersectsSprite(T)){it&&At.setFromMatrixPosition(T.matrixWorld).applyMatrix4(j);let Lt=X.update(T),Ft=T.material;Ft.visible&&m.push(T,Lt,Ft,et,At.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||bt.intersectsObject(T))){let Lt=X.update(T),Ft=T.material;if(it&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),At.copy(T.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),At.copy(Lt.boundingSphere.center)),At.applyMatrix4(T.matrixWorld).applyMatrix4(j)),Array.isArray(Ft)){let Dt=Lt.groups;for(let Vt=0,Gt=Dt.length;Vt<Gt;Vt++){let zt=Dt[Vt],Jt=Ft[zt.materialIndex];Jt&&Jt.visible&&m.push(T,Lt,Jt,et,At.z,zt)}}else Ft.visible&&m.push(T,Lt,Ft,et,At.z,null)}}let Et=T.children;for(let Lt=0,Ft=Et.length;Lt<Ft;Lt++)la(Et[Lt],H,et,it)}function Gc(T,H,et,it){let Y=T.opaque,Et=T.transmissive,Lt=T.transparent;p.setupLightsView(et),Tt===!0&&q.setGlobalState(x.clippingPlanes,et),it&&ot.viewport(P.copy(it)),Y.length>0&&ur(Y,H,et),Et.length>0&&ur(Et,H,et),Lt.length>0&&ur(Lt,H,et),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Hc(T,H,et,it){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[it.id]===void 0&&(p.state.transmissionRenderTarget[it.id]=new vn(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?as:pn,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let Et=p.state.transmissionRenderTarget[it.id],Lt=it.viewport||P;Et.setSize(Lt.z*x.transmissionResolutionScale,Lt.w*x.transmissionResolutionScale);let Ft=x.getRenderTarget(),Dt=x.getActiveCubeFace(),Vt=x.getActiveMipmapLevel();x.setRenderTarget(Et),x.getClearColor(U),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),Bt&&B.render(et);let Gt=x.toneMapping;x.toneMapping=Vn;let zt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),p.setupLightsView(it),Tt===!0&&q.setGlobalState(x.clippingPlanes,it),ur(T,et,it),wt.updateMultisampleRenderTarget(Et),wt.updateRenderTargetMipmap(Et),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let ee=0,me=H.length;ee<me;ee++){let oe=H[ee],ie=oe.object,kt=oe.geometry,le=oe.material,Qt=oe.group;if(le.side===En&&ie.layers.test(it.layers)){let Xe=le.side;le.side=Be,le.needsUpdate=!0,Wc(ie,et,it,kt,le,Qt),le.side=Xe,le.needsUpdate=!0,Jt=!0}}Jt===!0&&(wt.updateMultisampleRenderTarget(Et),wt.updateRenderTargetMipmap(Et))}x.setRenderTarget(Ft,Dt,Vt),x.setClearColor(U,W),zt!==void 0&&(it.viewport=zt),x.toneMapping=Gt}function ur(T,H,et){let it=H.isScene===!0?H.overrideMaterial:null;for(let Y=0,Et=T.length;Y<Et;Y++){let Lt=T[Y],Ft=Lt.object,Dt=Lt.geometry,Vt=Lt.group,Gt=Lt.material;Gt.allowOverride===!0&&it!==null&&(Gt=it),Ft.layers.test(et.layers)&&Wc(Ft,H,et,Dt,Gt,Vt)}}function Wc(T,H,et,it,Y,Et){T.onBeforeRender(x,H,et,it,Y,Et),T.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(x,H,et,it,T,Et),Y.transparent===!0&&Y.side===En&&Y.forceSinglePass===!1?(Y.side=Be,Y.needsUpdate=!0,x.renderBufferDirect(et,H,it,Y,T,Et),Y.side=Fn,Y.needsUpdate=!0,x.renderBufferDirect(et,H,it,Y,T,Et),Y.side=En):x.renderBufferDirect(et,H,it,Y,T,Et),T.onAfterRender(x,H,et,it,Y,Et)}function fr(T,H,et){H.isScene!==!0&&(H=Ct);let it=mt.get(T),Y=p.state.lights,Et=p.state.shadowsArray,Lt=Y.state.version,Ft=nt.getParameters(T,Y.state,Et,H,et),Dt=nt.getProgramCacheKey(Ft),Vt=it.programs;it.environment=T.isMeshStandardMaterial?H.environment:null,it.fog=H.fog,it.envMap=(T.isMeshStandardMaterial?Nt:Ot).get(T.envMap||it.environment),it.envMapRotation=it.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Vt===void 0&&(T.addEventListener("dispose",dt),Vt=new Map,it.programs=Vt);let Gt=Vt.get(Dt);if(Gt!==void 0){if(it.currentProgram===Gt&&it.lightsStateVersion===Lt)return qc(T,Ft),Gt}else Ft.uniforms=nt.getUniforms(T),T.onBeforeCompile(Ft,x),Gt=nt.acquireProgram(Ft,Dt),Vt.set(Dt,Gt),it.uniforms=Ft.uniforms;let zt=it.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(zt.clippingPlanes=q.uniform),qc(T,Ft),it.needsLights=iu(T),it.lightsStateVersion=Lt,it.needsLights&&(zt.ambientLightColor.value=Y.state.ambient,zt.lightProbe.value=Y.state.probe,zt.directionalLights.value=Y.state.directional,zt.directionalLightShadows.value=Y.state.directionalShadow,zt.spotLights.value=Y.state.spot,zt.spotLightShadows.value=Y.state.spotShadow,zt.rectAreaLights.value=Y.state.rectArea,zt.ltc_1.value=Y.state.rectAreaLTC1,zt.ltc_2.value=Y.state.rectAreaLTC2,zt.pointLights.value=Y.state.point,zt.pointLightShadows.value=Y.state.pointShadow,zt.hemisphereLights.value=Y.state.hemi,zt.directionalShadowMap.value=Y.state.directionalShadowMap,zt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,zt.spotShadowMap.value=Y.state.spotShadowMap,zt.spotLightMatrix.value=Y.state.spotLightMatrix,zt.spotLightMap.value=Y.state.spotLightMap,zt.pointShadowMap.value=Y.state.pointShadowMap,zt.pointShadowMatrix.value=Y.state.pointShadowMatrix),it.currentProgram=Gt,it.uniformsList=null,Gt}function Xc(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=ds.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function qc(T,H){let et=mt.get(T);et.outputColorSpace=H.outputColorSpace,et.batching=H.batching,et.batchingColor=H.batchingColor,et.instancing=H.instancing,et.instancingColor=H.instancingColor,et.instancingMorph=H.instancingMorph,et.skinning=H.skinning,et.morphTargets=H.morphTargets,et.morphNormals=H.morphNormals,et.morphColors=H.morphColors,et.morphTargetsCount=H.morphTargetsCount,et.numClippingPlanes=H.numClippingPlanes,et.numIntersection=H.numClipIntersection,et.vertexAlphas=H.vertexAlphas,et.vertexTangents=H.vertexTangents,et.toneMapping=H.toneMapping}function eu(T,H,et,it,Y){H.isScene!==!0&&(H=Ct),wt.resetTextureUnits();let Et=H.fog,Lt=it.isMeshStandardMaterial?H.environment:null,Ft=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:xi,Dt=(it.isMeshStandardMaterial?Nt:Ot).get(it.envMap||Lt),Vt=it.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Gt=!!et.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),zt=!!et.morphAttributes.position,Jt=!!et.morphAttributes.normal,ee=!!et.morphAttributes.color,me=Vn;it.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(me=x.toneMapping);let oe=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,ie=oe!==void 0?oe.length:0,kt=mt.get(it),le=p.state.lights;if(Tt===!0&&(J===!0||T!==y)){let Ne=T===y&&it.id===b;q.setState(it,T,Ne)}let Qt=!1;it.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==le.state.version||kt.outputColorSpace!==Ft||Y.isBatchedMesh&&kt.batching===!1||!Y.isBatchedMesh&&kt.batching===!0||Y.isBatchedMesh&&kt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&kt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&kt.instancing===!1||!Y.isInstancedMesh&&kt.instancing===!0||Y.isSkinnedMesh&&kt.skinning===!1||!Y.isSkinnedMesh&&kt.skinning===!0||Y.isInstancedMesh&&kt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&kt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&kt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&kt.instancingMorph===!1&&Y.morphTexture!==null||kt.envMap!==Dt||it.fog===!0&&kt.fog!==Et||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==q.numPlanes||kt.numIntersection!==q.numIntersection)||kt.vertexAlphas!==Vt||kt.vertexTangents!==Gt||kt.morphTargets!==zt||kt.morphNormals!==Jt||kt.morphColors!==ee||kt.toneMapping!==me||kt.morphTargetsCount!==ie)&&(Qt=!0):(Qt=!0,kt.__version=it.version);let Xe=kt.currentProgram;Qt===!0&&(Xe=fr(it,H,Y));let Ni=!1,qe=!1,xs=!1,he=Xe.getUniforms(),je=kt.uniforms;if(ot.useProgram(Xe.program)&&(Ni=!0,qe=!0,xs=!0),it.id!==b&&(b=it.id,qe=!0),Ni||y!==T){ot.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),he.setValue(R,"projectionMatrix",T.projectionMatrix),he.setValue(R,"viewMatrix",T.matrixWorldInverse);let Ge=he.map.cameraPosition;Ge!==void 0&&Ge.setValue(R,xt.setFromMatrixPosition(T.matrixWorld)),tt.logarithmicDepthBuffer&&he.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&he.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,qe=!0,xs=!0)}if(Y.isSkinnedMesh){he.setOptional(R,Y,"bindMatrix"),he.setOptional(R,Y,"bindMatrixInverse");let Ne=Y.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),he.setValue(R,"boneTexture",Ne.boneTexture,wt))}Y.isBatchedMesh&&(he.setOptional(R,Y,"batchingTexture"),he.setValue(R,"batchingTexture",Y._matricesTexture,wt),he.setOptional(R,Y,"batchingIdTexture"),he.setValue(R,"batchingIdTexture",Y._indirectTexture,wt),he.setOptional(R,Y,"batchingColorTexture"),Y._colorsTexture!==null&&he.setValue(R,"batchingColorTexture",Y._colorsTexture,wt));let tn=et.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&F.update(Y,et,Xe),(qe||kt.receiveShadow!==Y.receiveShadow)&&(kt.receiveShadow=Y.receiveShadow,he.setValue(R,"receiveShadow",Y.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(je.envMap.value=Dt,je.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&H.environment!==null&&(je.envMapIntensity.value=H.environmentIntensity),qe&&(he.setValue(R,"toneMappingExposure",x.toneMappingExposure),kt.needsLights&&nu(je,xs),Et&&it.fog===!0&&N.refreshFogUniforms(je,Et),N.refreshMaterialUniforms(je,it,G,st,p.state.transmissionRenderTarget[T.id]),ds.upload(R,Xc(kt),je,wt)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(ds.upload(R,Xc(kt),je,wt),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&he.setValue(R,"center",Y.center),he.setValue(R,"modelViewMatrix",Y.modelViewMatrix),he.setValue(R,"normalMatrix",Y.normalMatrix),he.setValue(R,"modelMatrix",Y.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let Ne=it.uniformsGroups;for(let Ge=0,ha=Ne.length;Ge<ha;Ge++){let hi=Ne[Ge];Rt.update(hi,Xe),Rt.bind(hi,Xe)}}return Xe}function nu(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function iu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,H,et){let it=mt.get(T);it.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),mt.get(T.texture).__webglTexture=H,mt.get(T.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:et,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let et=mt.get(T);et.__webglFramebuffer=H,et.__useDefaultFramebuffer=H===void 0};let su=R.createFramebuffer();this.setRenderTarget=function(T,H=0,et=0){I=T,E=H,C=et;let it=!0,Y=null,Et=!1,Lt=!1;if(T){let Dt=mt.get(T);if(Dt.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(R.FRAMEBUFFER,null),it=!1;else if(Dt.__webglFramebuffer===void 0)wt.setupRenderTarget(T);else if(Dt.__hasExternalTextures)wt.rebindTextures(T,mt.get(T.texture).__webglTexture,mt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let zt=T.depthTexture;if(Dt.__boundDepthTexture!==zt){if(zt!==null&&mt.has(zt)&&(T.width!==zt.image.width||T.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");wt.setupDepthRenderbuffer(T)}}let Vt=T.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Lt=!0);let Gt=mt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Gt[H])?Y=Gt[H][et]:Y=Gt[H],Et=!0):T.samples>0&&wt.useMultisampledRTT(T)===!1?Y=mt.get(T).__webglMultisampledFramebuffer:Array.isArray(Gt)?Y=Gt[et]:Y=Gt,P.copy(T.viewport),V.copy(T.scissor),Z=T.scissorTest}else P.copy(rt).multiplyScalar(G).floor(),V.copy(K).multiplyScalar(G).floor(),Z=lt;if(et!==0&&(Y=su),ot.bindFramebuffer(R.FRAMEBUFFER,Y)&&it&&ot.drawBuffers(T,Y),ot.viewport(P),ot.scissor(V),ot.setScissorTest(Z),Et){let Dt=mt.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+H,Dt.__webglTexture,et)}else if(Lt){let Dt=H;for(let Vt=0;Vt<T.textures.length;Vt++){let Gt=mt.get(T.textures[Vt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Vt,Gt.__webglTexture,et,Dt)}}else if(T!==null&&et!==0){let Dt=mt.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Dt.__webglTexture,et)}b=-1},this.readRenderTargetPixels=function(T,H,et,it,Y,Et,Lt,Ft=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=mt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(Dt=Dt[Lt]),Dt){ot.bindFramebuffer(R.FRAMEBUFFER,Dt);try{let Vt=T.textures[Ft],Gt=Vt.format,zt=Vt.type;if(!tt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-it&&et>=0&&et<=T.height-Y&&(T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ft),R.readPixels(H,et,it,Y,ct.convert(Gt),ct.convert(zt),Et))}finally{let Vt=I!==null?mt.get(I).__webglFramebuffer:null;ot.bindFramebuffer(R.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(T,H,et,it,Y,Et,Lt,Ft=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=mt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(Dt=Dt[Lt]),Dt)if(H>=0&&H<=T.width-it&&et>=0&&et<=T.height-Y){ot.bindFramebuffer(R.FRAMEBUFFER,Dt);let Vt=T.textures[Ft],Gt=Vt.format,zt=Vt.type;if(!tt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Jt),R.bufferData(R.PIXEL_PACK_BUFFER,Et.byteLength,R.STREAM_READ),T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ft),R.readPixels(H,et,it,Y,ct.convert(Gt),ct.convert(zt),0);let ee=I!==null?mt.get(I).__webglFramebuffer:null;ot.bindFramebuffer(R.FRAMEBUFFER,ee);let me=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await ih(R,me,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Jt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Et),R.deleteBuffer(Jt),R.deleteSync(me),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,et=0){let it=Math.pow(2,-et),Y=Math.floor(T.image.width*it),Et=Math.floor(T.image.height*it),Lt=H!==null?H.x:0,Ft=H!==null?H.y:0;wt.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,et,0,0,Lt,Ft,Y,Et),ot.unbindTexture()};let ru=R.createFramebuffer(),ou=R.createFramebuffer();this.copyTextureToTexture=function(T,H,et=null,it=null,Y=0,Et=null){Et===null&&(Y!==0?($i("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=Y,Y=0):Et=0);let Lt,Ft,Dt,Vt,Gt,zt,Jt,ee,me,oe=T.isCompressedTexture?T.mipmaps[Et]:T.image;if(et!==null)Lt=et.max.x-et.min.x,Ft=et.max.y-et.min.y,Dt=et.isBox3?et.max.z-et.min.z:1,Vt=et.min.x,Gt=et.min.y,zt=et.isBox3?et.min.z:0;else{let tn=Math.pow(2,-Y);Lt=Math.floor(oe.width*tn),Ft=Math.floor(oe.height*tn),T.isDataArrayTexture?Dt=oe.depth:T.isData3DTexture?Dt=Math.floor(oe.depth*tn):Dt=1,Vt=0,Gt=0,zt=0}it!==null?(Jt=it.x,ee=it.y,me=it.z):(Jt=0,ee=0,me=0);let ie=ct.convert(H.format),kt=ct.convert(H.type),le;H.isData3DTexture?(wt.setTexture3D(H,0),le=R.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(wt.setTexture2DArray(H,0),le=R.TEXTURE_2D_ARRAY):(wt.setTexture2D(H,0),le=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,H.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,H.unpackAlignment);let Qt=R.getParameter(R.UNPACK_ROW_LENGTH),Xe=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ni=R.getParameter(R.UNPACK_SKIP_PIXELS),qe=R.getParameter(R.UNPACK_SKIP_ROWS),xs=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,oe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,oe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Vt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Gt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,zt);let he=T.isDataArrayTexture||T.isData3DTexture,je=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let tn=mt.get(T),Ne=mt.get(H),Ge=mt.get(tn.__renderTarget),ha=mt.get(Ne.__renderTarget);ot.bindFramebuffer(R.READ_FRAMEBUFFER,Ge.__webglFramebuffer),ot.bindFramebuffer(R.DRAW_FRAMEBUFFER,ha.__webglFramebuffer);for(let hi=0;hi<Dt;hi++)he&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,mt.get(T).__webglTexture,Y,zt+hi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,mt.get(H).__webglTexture,Et,me+hi)),R.blitFramebuffer(Vt,Gt,Lt,Ft,Jt,ee,Lt,Ft,R.DEPTH_BUFFER_BIT,R.NEAREST);ot.bindFramebuffer(R.READ_FRAMEBUFFER,null),ot.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||mt.has(T)){let tn=mt.get(T),Ne=mt.get(H);ot.bindFramebuffer(R.READ_FRAMEBUFFER,ru),ot.bindFramebuffer(R.DRAW_FRAMEBUFFER,ou);for(let Ge=0;Ge<Dt;Ge++)he?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,tn.__webglTexture,Y,zt+Ge):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,tn.__webglTexture,Y),je?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ne.__webglTexture,Et,me+Ge):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ne.__webglTexture,Et),Y!==0?R.blitFramebuffer(Vt,Gt,Lt,Ft,Jt,ee,Lt,Ft,R.COLOR_BUFFER_BIT,R.NEAREST):je?R.copyTexSubImage3D(le,Et,Jt,ee,me+Ge,Vt,Gt,Lt,Ft):R.copyTexSubImage2D(le,Et,Jt,ee,Vt,Gt,Lt,Ft);ot.bindFramebuffer(R.READ_FRAMEBUFFER,null),ot.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else je?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(le,Et,Jt,ee,me,Lt,Ft,Dt,ie,kt,oe.data):H.isCompressedArrayTexture?R.compressedTexSubImage3D(le,Et,Jt,ee,me,Lt,Ft,Dt,ie,oe.data):R.texSubImage3D(le,Et,Jt,ee,me,Lt,Ft,Dt,ie,kt,oe):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Et,Jt,ee,Lt,Ft,ie,kt,oe.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Et,Jt,ee,oe.width,oe.height,ie,oe.data):R.texSubImage2D(R.TEXTURE_2D,Et,Jt,ee,Lt,Ft,ie,kt,oe);R.pixelStorei(R.UNPACK_ROW_LENGTH,Qt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Xe),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ni),R.pixelStorei(R.UNPACK_SKIP_ROWS,qe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,xs),Et===0&&H.generateMipmaps&&R.generateMipmap(le),ot.unbindTexture()},this.initRenderTarget=function(T){mt.get(T).__webglFramebuffer===void 0&&wt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?wt.setTextureCube(T,0):T.isData3DTexture?wt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?wt.setTexture2DArray(T,0):wt.setTexture2D(T,0),ot.unbindTexture()},this.resetState=function(){E=0,C=0,I=null,ot.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var ar=new z;function rn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ar.copy(t),ar[n]=0,ar.normalize();let c=.5*o/(o+a),h=1-ar.angleTo(i)/l;return Math.sign(ar[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Di=class i extends nn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new z,c=new z,h=new z(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new z,m=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[M+0]=rn(_,c,"z","y",r,n),f[M+1]=1-rn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[M+0]=1-rn(_,c,"z","y",r,n),f[M+1]=1-rn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[M+0]=1-rn(_,c,"x","z",r,t),f[M+1]=rn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[M+0]=1-rn(_,c,"x","z",r,t),f[M+1]=1-rn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[M+0]=1-rn(_,c,"x","y",r,t),f[M+1]=1-rn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[M+0]=rn(_,c,"x","y",r,t),f[M+1]=1-rn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function ra(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new pe,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=zh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=zh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function zh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new be(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Nc={x:10.2,width:2.58,height:1.88};function kh(i){let t=i==="8N24",e=String(i).startsWith("9"),[n,s]=i==="90S5"?[1.575,-6.399]:[-3.461,-5.912],r=e?4.05:4.38,o=Math.hypot(n,s),a=Math.PI,l=a*2,c=Math.cos,h=Math.sin;function u(N,D=0,Q=0,q=0){let L=new Se;return L.position.set(D,Q,q),N&&N.add(L),L}let d=u(),f=u(d),g=u(f),_=u(f),m=u(d);d.name="Automático "+i,f.rotation.z=Math.atan2(n,-s),g.name="Platina y puentes del lado de la esfera",_.name="Rodaje y órgano regulador",m.name="Masa oscilante";let p=(N,D=.29,Q=.76)=>new Ke({color:N,metalness:Q,roughness:D}),M=p(13552330,.32),S=p(16052455,.19,.83),x=p(7566458,.4),A=p(3554371,.35),E=p(1316122,.52,.32),C=p(15316581,.29),I=p(10052401,.33),b=p(16768146,.2),y=p(1525639,.26,.58),P=p(12585808,.18,.33),V=p(7078953,.23,.41),Z=t?A:M,U=e?M:C,W=512,k=new Uint8Array(W*W*4),st=7919,G=()=>(st=Math.imul(st,16807)>>>0)%65536/65536;for(let N=0;N<W;N++){let D=170+40*G()+21*Math.cos(N*.11);for(let Q=0;Q<W;Q++){let q=(Q+N*W)*4;k[q]=k[q+1]=k[q+2]=D-12+20*G(),k[q+3]=255}}let at=new vi(k,W,W,Ie);at.wrapS=at.wrapT=jn,at.magFilter=Je,at.minFilter=nc,at.generateMipmaps=!0,at.anisotropy=4,at.needsUpdate=!0;for(let N of[C,M,x])N.map=at,N.bumpMap=at,N.bumpScale=.018;function ut(N,D,Q,q,L,B,F=0){let $=new xe(D,Q);return $.position.set(q,L,B),$.rotation.z=F,N.add($),$}let rt=(N,D,Q,q,L,B,F,$=36)=>ut(N,new zn(B,B,F,$).rotateX(a/2),D,Q,q,L);function K(N,D,Q,q,L,B,F,$=0,gt=14){let ct=new bn(B,{depth:F-2*$,steps:1,curveSegments:gt,bevelEnabled:$>0,bevelSize:$,bevelThickness:$,bevelSegments:1});return ut(N,ct.translate(0,0,-F/2+$),D,Q,q,L)}function lt(N,D=0,Q=0){return new re().absarc(D,Q,N,0,l,!1)}function bt(N,D,Q=0,q=0){return N.holes.push(new Sn().absarc(Q,q,D,0,l,!0)),N}let Tt=(N,D,Q,q,L,B,F,$,gt=0,ct=20)=>K(N,D,Q,q,L,bt(lt(B),F),$,gt,ct);function J(N,D,Q,q,L=0){let B=new re().absarc(0,0,D,Q,q,!1);return B.absarc(0,0,N,q-L,Q+L,!0),B.closePath(),B}function j(N,D,Q,q,L,B,F,$,gt=0){return ut(N,new nn(B,F,$),D,Q,q,L,gt)}function xt(N,D,Q,q,L,B=.25){rt(N,x,D,Q,(q+L)/2,B,L-q,18)}function At(N,D,Q,q,L=-1,B=.45,F=y){rt(N,E,D,Q,q+L*.012,B*1.21,.055,22),rt(N,S,D,Q,q+L*.056,B*1.09,.05,22),rt(N,F,D,Q,q+L*.092,B,.055,22),j(N,E,D,Q,q+L*.124,B*1.64,B*.32,.019,D*3+Q*1.3)}function Ct(N,D,Q,q,L=-1,B=.53){rt(N,I,D,Q,q+L*.02,B*1.42,.055,32),rt(N,b,D,Q,q+L*.06,B*1.25,.052,32),rt(N,V,D,Q,q+L*.093,B,.03,22),ut(N,new is(B*.8,16,6).scale(1,1,.22),P,D,Q,q+L*.1),rt(N,S,D,Q,q+L*.175,B*.28,.035,12)}function Bt(N,D,Q,q,L,B,F,$,gt,ct=.4){let _t=Math.atan2(B-q,L-Q),Rt=Math.hypot(L-Q,B-q),O=new re().absarc(0,0,$,a*.5,a*1.5,!1);O.absarc(Rt,0,gt,-a*.5,a*.5,!1),O.closePath(),K(N,D,Q,q,F,O,ct,.045,10).rotation.z=_t}Tt(_,x,0,0,.39,12.91,11.54,1.75,.06,56),Tt(_,S,0,0,-.52,12.87,12.61,.09,.022,54),Tt(_,A,0,0,-.52,12.55,11.96,.1,.018,54),Tt(_,M,0,0,-.7,11.96,11.57,.49,.047,54);let Xt=lt(12.8);if(t?bt(Xt,11.29):(i==="82S5"||i==="90S5")&&bt(Xt,e?4.69:5.06,0,-o),K(g,Z,0,0,1.58,Xt,.64,.075,56),Tt(g,S,0,0,1.92,12.68,12.46,.1,.02,50),i==="9015"){let N=u(g,0,0,2.185);N.name="Disco de fecha del 9015",N.rotation.z=-f.rotation.z;let D=11.61,Q=8.8,q=26,L=1024,B=document.createElement("canvas");B.width=B.height=L;let F=B.getContext("2d");F.translate(L/2,L/2),F.scale(L/q,L/q),F.fillStyle="#12161a",F.font="600 1.72px Arial",F.textAlign="center",F.textBaseline="middle";for(let Rt=0;Rt<31;Rt++)F.save(),F.rotate(l*Rt/31),F.fillText(String((Rt+17)%31+1),Nc.x,.066),F.restore();Tt(N,S,0,0,-.095,D,Q,.18,.012,72);let $=new Ti(bt(lt(D),Q),72),{uv:gt,position:ct}=$.attributes;for(let Rt=0;Rt<gt.count;Rt++)gt.setXY(Rt,.5+ct.getX(Rt)/q,.5+ct.getY(Rt)/q);F.globalCompositeOperation="destination-over",F.fillStyle="#ffffff",F.fillRect(-q/2,-q/2,q,q);let _t=new $e(B);_t.colorSpace=ue,_t.anisotropy=4,ut(N,$,new Ke({map:_t,roughness:.74,metalness:.02}),0,0,0)}if(t){Tt(g,b,0,0,1.94,11.58,11.35,.1,.02,54);for(let[N,D,Q,q,L,B]of[[-10.12,5.3,-4.9,4.5,1.42,1.03],[-4.9,4.5,0,0,1.03,1.26],[0,0,4.88,1.1,1.26,.95],[4.88,1.1,10.55,4,.95,1.5],[4.88,1.1,6.54,-2.59,.95,.7],[6.54,-2.59,6,-5.52,.7,.75],[6,-5.52,8.6,-7.6,.75,1.19],[-4.9,4.5,-2.35,11.28,.93,1.37],[0,0,-10.9,-3.9,.95,1.31]])Bt(g,x,N,D,Q,q,1.53,L,B,.48);for(let[N,D]of[[-4.9,4.5],[4.88,1.1],[6.54,-2.59],[6,-5.52]])Ct(g,N,D,1.78,1,.44)}for(let N of[0,1.1,2.7,4.23,5.25])At(g,11.99*c(N),11.99*h(N),1.9,1,i==="9015"?.28:.4);rt(g,x,0,0,1.89,1.21,.3),rt(g,C,0,0,2.11,.92,.23),rt(g,M,0,0,2.34,.48,.32,26),rt(_,A,0,0,.01,1.03,2.67);let R=[];function pt(N,D,Q,q=0){let L=new re;for(let B=0;B<D;B++)for(let[F,$]of[[-Q,0],[0,.23+q],[0,.55+q],[-Q,.79]]){let gt=(B+$)*l/D,ct=(N+F)*c(gt),_t=(N+F)*h(gt);!B&&!$?L.moveTo(ct,_t):L.lineTo(ct,_t)}return L.closePath(),L}function ht(N,D,Q,q,L,B,F,$=C,gt=!1){let ct=u(_,N,D,Q),_t=pt(q,L,gt?.315:.18,gt?.2:0);for(let Rt=0;Rt<B;Rt++){let O=l*Rt/B,ft=new Sn().absarc(0,0,q-.39,O+.065,O+l/B-.065,!1);ft.absarc(0,0,q*.245,O+l/B-.172,O+.172,!0),ft.closePath(),_t.holes.push(ft)}return K(ct,$,0,0,0,_t,.19,0,18),Tt(ct,b,0,0,-.099,q-.219,q-.28,.025,0,24),rt(ct,I,0,0,.014,q*.256,.33,22),K(ct,S,0,0,-.265,pt(q*.229,11,.12),.24),xt(_,N,D,-.96,1.32,.158),R.push({w:ct,speed:F,esc:gt}),ct}let tt=ht(-4.9,4.5,.23,4.45,72,0,.033,M);rt(tt,I,0,0,.428,4.15,.43,64),rt(tt,C,0,0,.689,4.18,.11,64),rt(tt,x,0,0,-.024,4.02,.411,64),rt(tt,M,0,0,-.239,3.79,.04,60);for(let N of[3.53,3.4,1.71,1.56])Tt(tt,S,0,0,-.259,N,N-.053,.026,0,34);At(tt,0,0,-.394,-1,.68),ht(0,0,.23,2.46,39,6,-.061),ht(4.88,1.1,.23,2.69,42,5,.0575),ht(6.54,-2.59,.23,1.565,24,5,-.101),ht(6,-5.52,.23,1.56,15,4,0,b,!0),ht(1.87,6.05,.23,2.66,42,5,.0575),ht(-7.98,-1.21,.23,2.24,36,5,-.066);let ot=new re().moveTo(-10.81,3.86).bezierCurveTo(-10.83,6.5,-5.58,11.73,-.56,11.66).quadraticCurveTo(2.62,11.8,2.81,10.72).lineTo(2.74,6.02).quadraticCurveTo(2.57,4.68,1.11,5.39).bezierCurveTo(-1.92,6.82,-3.16,9.49,-6.86,8.02).bezierCurveTo(-9.83,6.85,-8.25,4.1,-9.64,3.65).quadraticCurveTo(-10.34,3.37,-10.81,3.86);K(_,Z,0,0,-.92,ot,.6,.08);for(let[N,D,Q,q,L,B]of[[10.54,4.33,4.88,1.1,1.45,.93],[4.88,1.1,6.54,-2.59,.93,.74],[6.54,-2.59,6,-5.52,.74,.77],[6,-5.52,8.95,-7.39,.77,1.19],[-11.49,-.63,-7.98,-1.21,1.2,1.04],[0,0,4.88,1.1,1.92,.83],[-4.9,4.5,-3.26,9.16,1.07,1.4]])Bt(_,Z,N,D,Q,q,-.951,L,B,.5);for(let[N,D]of[[4.88,1.1],[6.54,-2.59],[6,-5.52],[1.87,6.05],[-7.98,-1.21]])Ct(_,N,D,-1.222,-1,.415);for(let[N,D]of[[.95,10.24],[-5.72,8.97],[-10,5.26],[8.74,-7.17],[-10.66,-.71],[10.41,4.1],[-4.9,4.5]])At(_,N,D,-1.222,-1,.49);let Mt=u(_,0,-o,.021),mt=r;Tt(Mt,C,0,0,0,mt,mt-.452,.52,.045,54);for(let N of[-1,1])Tt(Mt,b,0,0,N*.274,mt-.04,mt-.138,.053,0,42);let wt=[];for(let N=0;N<3;N++){let D=l*N/3;j(Mt,C,c(D)*mt*.47,h(D)*mt*.47,0,mt*.945,.396,.238,D)}for(let N=0;N<12;N++){let D=l*N/12;wt.push(lt(.105,(mt-.245)*c(D),(mt-.245)*h(D)))}for(let N of[-1,1])K(Mt,S,0,0,N*.289,wt,.06,0,6);rt(Mt,b,0,0,0,.79,.511),xt(_,0,-o,-1.35,1.23,.195);class Ot extends Oe{getPoint(D,Q=new z){let q=D*l*7.5,L=.54+D*(mt-1.26);return Q.set(c(q)*L,h(q)*L,0)}}let Nt=ut(_,new Tn(new Ot,293,.068,5,!1),y,0,-o,.54),w=u(_,4.48,-5.78,-.347);j(w,M,-1.93,-.28,0,4.31,.262,.176,.144);for(let N of[-1,1])j(w,M,.34,N*.665,.055,1.57,.285,.259,N*1.064),j(w,P,.773,N*1.165,.179,.39,.25,.385,N*.3);if(xt(_,4.48,-5.78,-1.21,.45,.15),Bt(_,x,7.65,-8.56,4.48,-5.78,-.93,1.22,.5,.46),Ct(_,4.48,-5.78,-1.16,-1,.3),Bt(_,Z,-6.32,-9.76,0,-o,-.947,1.3,.982,.54),Bt(_,M,0,-o,-2.11,-8.33,-1.243,.712,.289,.13),At(_,-6.23,-9.82,-1.224,-1,.56),Ct(_,0,-o,-1.312,-1,.626),Bt(_,M,0,-11.69,0,-o,1.009,1.21,.84,.294),Ct(_,0,-o,1.17,1,.473),At(_,0,-11.61,1.17,1,.469),i==="9015"){let N=new re().absarc(0,0,12.54,.035,a-.035,!1);N.bezierCurveTo(-8.52,1.1,-5.03,1.59,-1.51,-.5).lineTo(1.51,-.5).bezierCurveTo(5.03,1.59,8.52,1.1,12.54*c(.035),12.54*h(.035)).closePath(),K(m,M,0,0,-1.984,N,.48,.052,80),K(m,p(11317173,.39),0,0,-2.241,J(10.02,12.51,.057,a-.057),.121,.037,72),K(m,S,0,0,-2.315,J(12.32,12.41,.07,a-.07),.032,.011,64),rt(m,x,0,0,-1.995,2.05,.54,64),rt(m,A,0,0,-2.236,1.95,.15,64),rt(m,M,0,0,-2.341,1.82,.155,64);for(let D=0;D<3;D++){let Q=a/2+D*l/3;At(m,1.04*c(Q),1.04*h(Q),-2.419,-1,.308,M)}}else{K(m,U,0,0,-1.988,J(8.84,12.56,.029,a-.029,.023),.624,.073,56);for(let[D,Q,q]of[[12.18,12.32,S],[11.93,11.99,x],[9.48,9.54,x],[9.19,9.33,S]])K(m,q,0,0,-2.314,J(D,Q,.055,a-.055),.043,.012,48);let N=[];for(let[D,Q]of[[.036,.266],[1.257,1.885],[a-.266,a-.036]])N.push(J(1.36,9.01,D,Q,-.213));K(m,U,0,0,-1.984,N,.389,.041,24),rt(m,x,0,0,-1.899,2.252,.54,58),Tt(m,S,0,0,-2.193,2.198,1.71,.193,.039,34),rt(m,E,0,0,-2.203,1.71,.093);for(let D=0;D<11;D++){let Q=D*l/11;ut(m,new is(.227,11,6).scale(1,1,.68),M,1.395*c(Q),1.395*h(Q),-2.291)}rt(m,U,0,0,-2.271,1.095,.246),At(m,0,0,-2.362,-1,.71,y)}function v(N){let D=new Map;for(let Q of[...N.children]){if(!Q.isMesh||Q===Nt)continue;Q.updateMatrix();let q=Q.geometry;q.index&&(q=q.toNonIndexed(),Q.geometry.dispose()),q.applyMatrix4(Q.matrix),D.has(Q.material)||D.set(Q.material,[]),D.get(Q.material).push(q),N.remove(Q)}for(let[Q,q]of D){let L=new pe;for(let B of["position","normal"]){let F=new Float32Array(q.reduce((gt,ct)=>gt+ct.attributes[B].array.length,0)),$=0;for(let gt of q){let ct=gt.attributes[B].array;F.set(ct,$),$+=ct.length}L.setAttribute(B,new be(F,3))}if(Q.map){let B=L.attributes.position,F=new Float32Array(B.count*2);for(let $=0;$<B.count;$++){let gt=B.getX($),ct=B.getY($);F[$*2]=gt/18,F[$*2+1]=(gt*.32+ct)/17}L.setAttribute("uv",new be(F,2))}ut(N,L,Q,0,0,0);for(let B of q)B.dispose()}}[g,_,m,Mt,w,...R.map(N=>N.w)].forEach(v);let X=e?4:3;function nt(N=0,D=0){let Q=N*X*l,q=h(Q);m.position.z=-6*D,g.position.z=4*D,m.rotation.z=.09+.66*h(N*.69)+.19*h(N*1.47),Mt.rotation.z=3.63*q,Nt.scale.setScalar(1+.048*q),w.rotation.z=.087*Math.tanh(6*q);let L=N*2*X;for(let{w:B,speed:F,esc:$}of R)B.rotation.z=$?(Math.floor(L)+Math.min(1,L%1*5))*a/15:F*N}return nt(),{group:d,update:nt,rotor:m,balance:Mt,drum:tt,core:_}}var Cn=Math.PI,Vh=z,Gh=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),ri=(i,t=.5,e=0,n={})=>new Ke({color:i,roughness:t,metalness:e,...n}),Fc=new Map;function Oc(i){if(Fc.has(i))return Fc.get(i);if(typeof document>"u"&&typeof OffscreenCanvas>"u")return null;let t=512,e=typeof document>"u"?new OffscreenCanvas(t,t):document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=n.createImageData(t,t),r=17;function o(){return r=1664525*r+1013904223>>>0,r/4294967296}let a=15,l=Array.from({length:a*a},()=>[.12+.76*o(),.12+.76*o()]);for(let u=0;u<t;u++)for(let d=0;d<t;d++){let f=160+48*(o()-.5);if(i==="textil"){let _=d/16,m=u/12.8,p=Math.sin(Cn*_),M=Math.sin(Cn*m);f=98+98*(p*M>0?Math.abs(p):Math.abs(M))+20*Math.cos((p*M>0?_:m)*Cn*8)+27*o()}else if(i==="grano"){let _=d*a/t+.036*Math.sin(8*Cn*u/t),m=u*a/t+.09*Math.cos(14*Cn*d/t),p=10,M=10;for(let S=Math.floor(m)-1;S<=Math.floor(m)+1;S++)for(let x=Math.floor(_)-1;x<=Math.floor(_)+1;x++){let[A,E]=l[(S+a)%a*a+(x+a)%a],C=(_-x-A)**2+(m-S-E)**2;C<p?(M=p,p=C):C<M&&(M=C)}f+=32-70*Math.exp(-12*(M-p))-20*p}else i==="liso"?f+=13*Math.sin((d+u)*Cn/32)*Math.cos((2*u-d)*Cn/16):i==="rayado"&&(f=155+60*Math.sin(d*71.2)+29*o());let g=(d+t*u)*4;s.data[g]=s.data[g+1]=s.data[g+2]=f,s.data[g+3]=255}n.putImageData(s,0,0);let c=new $e(e);c.wrapS=c.wrapT=jn,c.anisotropy=4;let h=i==="textil"?11:i==="grano"?16:10;return c.repeat.set(1/h,1/h),Fc.set(i,c),c}function Jp(i){let{position:t,normal:e,uv:n}=i.attributes,s=[],r=l=>[t.getX(l),t.getY(l),t.getZ(l),e.getX(l),e.getY(l),e.getZ(l),n.getX(l),n.getY(l)];function o(l,c,h){let u=[];for(let d=0;d<l.length;d++){let f=l[d],g=l[(d+1)%l.length];if(h*(f[1]-c)>=0&&u.push(f),(f[1]-c)*(g[1]-c)<0){let _=(c-f[1])/(g[1]-f[1]);u.push(f.map((m,p)=>m+(g[p]-m)*_))}}return u}for(let l=0;l<t.count;l+=3){let c=[r(l),r(l+1),r(l+2)],h=c.map(f=>f[1]),u=Math.floor(Math.min(...h)/3),d=Math.ceil(Math.max(...h)/3);for(let f=u;f<Math.max(u+1,d);f++){let g=o(o(c,f*3,1),f*3+3,-1);for(let _=1;_+1<g.length;_++)s.push(g[0],g[_],g[_+1])}}let a=new pe;for(let[l,c,h]of[["position",0,3],["normal",3,3],["uv",6,2]])a.setAttribute(l,new $t(s.flatMap(u=>u.slice(c,c+h)),h));return a}function Hh(i,t=21.5,e=0){let n=new Se,s=["A","B","C","D"].includes(i),r=i==="B"||i==="D",o=i==="negro",a=i==="liso"||i==="grano"||o,l=i==="caucho",c=a||i==="A"||i==="C"?16:18,h=ri(r?10000785:13159376,i==="D"?.52:r?.39:.3,.94,{bumpMap:Oc("rayado"),bumpScale:.013}),u=ri(r?12172472:14804199,r?.26:.17,.98),d=ri(r?5395537:7567230,.38,.87),f=ri(2171688,.42,.65),_=s?null:ri({liso:6824244,negro:1381655,grano:6502433,caucho:2238252,textil:1394004}[i]||3744800,l?.64:.51,0,{bumpMap:Oc(o?"liso":i),bumpScale:l?.024:i==="textil"?.27:a&&i==="grano"?.21:.085}),m=a?ri(o?1513241:i==="liso"?4787478:3612698,.68,0,{bumpMap:Oc("liso"),bumpScale:.07}):_,p=ri(o?3289652:i==="liso"?7745857:i==="grano"?7624265:4223098,.69),M=ri(o?526346:i==="liso"?4264477:i==="grano"?4072214:l?1382685:1192509,.5);for(let S of[1,-1]){let b=function(U,W,k=0,st=0,G=0,at=0,ut=0,rt=0){U.index&&(U=U.toNonIndexed()),at&&U.rotateX(at),ut&&U.rotateY(ut),rt&&U.rotateZ(rt),U.translate(k,st,G);let{position:K,normal:lt,uv:bt}=U.attributes;for(let Tt=0;Tt<K.count;Tt++){let J=K.getX(Tt),j=K.getY(Tt),xt=K.getZ(Tt);bt.setXY(Tt,J+.12*xt,j+.13*xt),K.setXYZ(Tt,S*J,S*(t+j),xt+I(j));let At=lt.getX(Tt),Ct=lt.getY(Tt)-C(j)*lt.getZ(Tt),Bt=lt.getZ(Tt),Xt=Math.hypot(At,Ct,Bt)||1;lt.setXYZ(Tt,S*At/Xt,S*Ct/Xt,Bt/Xt)}A.has(W)||A.set(W,[]),A.get(W).push(U)},V=function(U,W,k,st=10,G=6){let at=new Mn(U.map(ut=>new Vh(...ut)));b(new Tn(at,st,W,G,!1),k)},x=S===1,A=new Map,E=s?x?94:97:x?84:108,C=U=>-16*1.38*Math.pow(Math.max(0,U-4)/(E-4),.38)/(E-4),I=U=>-16*Math.pow(Math.max(0,U-4)/(E-4),1.38),y=(U,W,k,st,G,at,ut,rt,K=1,lt=0)=>b(new Di(st,G,at,K,ut),rt,U,W,k,0,0,lt),P=(U,W,k,st,G,at,ut="x",rt=14)=>b(new zn(st,st,G,rt),at,U,W,k,ut==="z"?Cn/2:0,0,ut==="x"?Cn/2:0);if(P(0,0,0,.4,21.5,u),P(0,0,0,.75,19.93,h),s){let U=i==="A"||i==="C",W=i==="A"?4.9:i==="C"?4.55:i==="B"?6.05:6.65,k=i==="C"?17:i==="A"?16:i==="B"?13:12,st={A:[.255,.16,.17,.16,.255],B:[.235,.53,.235],C:[.205,.114,.119,.124,.119,.114,.205],D:[.28,.44,.28]}[i],G=3.1,at=G+k*W,ut=K=>19.9-(19.9-c)*Gh(K/53);if(e>0){let K=new re,lt=9.71,bt=e+.27;K.moveTo(-lt,2.79);for(let J=0;J<=44;J++){let j=(J/22-1)*lt;K.lineTo(j,Math.sqrt(bt*bt-j*j)-t)}K.lineTo(lt,2.79).closePath();let Tt=new bn(K,{depth:3.03,bevelSize:.18,bevelThickness:.21,bevelSegments:3});b(Tt,h,0,0,-1.515)}else y(0,.93,0,19.86,4.1,3.46,.55,h,2);y(0,1.18,-1.69,7.4,1.66,.31,.13,d);for(let K of[-1,1])y(K*2.5,1.17,-1.92,1.73,1.15,.56,.19,u);for(let K=0;K<k;K++){let lt=G+(K+.5)*W,bt=ut(lt),Tt=-bt/2;for(let J=0;J<st.length;J++){let j=st[J]*bt,xt=Tt+j/2;Tt+=j;let At=J>0&&J<st.length-1,Ct=J%2===1,Bt=i==="A"&&At||i==="C"&&Ct,Xt=At?U?3.48:3.36:3.1,R=Ct?W*.45:0,pt=K===0?0:R,ht=K===k-1?0:R,tt=lt+(pt+ht)*.5,ot=W+ht-pt-.14,Mt=i==="C"&&At?.88:U?.52:i==="D"?.46:.61,mt=Bt?u:h,wt=new Di(j-.08,ot,Xt,2,Mt),Ot=wt.attributes.position;for(let Nt=0;Nt<Ot.count;Nt++){let w=Ot.getX(Nt),v=Ot.getY(Nt),X=Ot.getZ(Nt);Ot.setX(Nt,(xt+w)*ut(tt+v)/bt-xt),Ot.setZ(Nt,X-.19*((xt+w)/(bt/2))**2)}if(b(wt,mt,xt,tt,0),i==="B"&&At)for(let Nt of[-1,1])y(Nt*(j/2-.53),tt,1.68,.23,ot-1.04,.08,.034,u)}if(P(0,lt+W/2,-.26,.93,bt-.66,d),K>=k-5)for(let J of[-1,1])P(J*(bt*.5-.043),lt,-.13,.63,.096,u),b(new nn(.109,.87,.135),f,J*(bt*.5-.039),lt,-.13,.63)}let rt=E-at;if(U){y(0,at+rt/2,0,c-.07,rt-.14,3.15,.63,h,2),y(0,at+rt/2,1.51,4.84,rt-.73,.35,.16,u,2);for(let K of[-1,1])y(K*(c/2),at+rt*.62,-.21,1.33,4.7,1.63,.41,u,2),y(K*4.4,at+rt*.53,-1.72,2.2,rt-.78,1.24,.37,h);P(0,E-.83,-2.18,.72,10.45,u),y(0,E-6.96,-2.77,5.17,11.9,1.13,.44,h)}else if(x){y(0,at+rt/2,.12,c+.79,rt-.07,3.75,.72,h,2),y(0,at+rt/2,1.92,13.65,rt-1.47,.37,.17,h,2);for(let K of[-1,1])y(K*9.44,E-4.7,-.06,1.43,4.68,2.08,.48,u,2),y(K*7.98,at+rt/2,-1.92,1.87,rt-1.11,1.36,.41,d);for(let K=0;K<4;K++)y(0,at+3+K*1.3,-1.81,10.5,.64,.46,.22,u)}else{y(0,at+2.4,0,c,4.71,3.28,.54,h,2),P(0,at+4.55,-.7,1.08,15.46,u);for(let K of[-1,1])y(K*5.45,at+rt/2,-1.08,2.38,rt-.6,1.32,.49,h,2);y(0,E-1.65,-1,13.32,3.25,1.58,.54,u,2),y(0,at+rt/2,-2.05,7.56,rt-1.11,1.07,.39,h)}}else{let ut=function(){let K=new re;K.moveTo(-k(0)+.6,-.78),K.quadraticCurveTo(-k(0),-.78,-k(0),.09);for(let lt=2;lt<(x?U-1:st);lt+=2)K.lineTo(-k(lt),lt);if(x)K.lineTo(-k(U),U-.85),K.quadraticCurveTo(-k(U),U,-k(U)+.9,U),K.lineTo(-1.42,U),K.lineTo(-1.42,U-2.72),K.quadraticCurveTo(0,U-4.01,1.42,U-2.72),K.lineTo(1.42,U),K.lineTo(k(U)-.9,U),K.quadraticCurveTo(k(U),U,k(U),U-.85);else{K.lineTo(-k(U),st),K.bezierCurveTo(-k(U),U-6.18,-2.24,U,0,U),K.bezierCurveTo(2.24,U,k(U),U-6.18,k(U),st);for(let lt=0;lt<8;lt++){let bt=new Sn;bt.absellipse(0,43+7*lt,l?1.32:1.04,1.28,0,Cn*2,!1),K.holes.push(bt)}}for(let lt=x?70:96;lt>=0;lt-=2)K.lineTo(k(lt),lt);return K.quadraticCurveTo(k(0),-.78,k(0)-.6,-.78),K.closePath(),K},rt=function(K,lt,bt,Tt){let J=new bn(ut(),{depth:lt-K-2*bt,curveSegments:10,bevelSegments:2,bevelThickness:bt,bevelSize:bt,bevelEnabled:!0});b(Jp(J),Tt,0,0,K+bt)},U=x?71.9:107.65,W=c/2,k=K=>9.71-(9.71-W+.21)*Gh((K-3)/52),st=U-10,G=a?1.28:l?1.4:1.02,at=a?-1.22:-G;a?(rt(-.66,G,.22,_),rt(at,-.49,.155,m)):rt(at,G,.19,_),P(0,0,0,1.51,19.81,_,"x",24),y(5.15,.37,-1.45,5.5,1.25,.19,.08,M),P(6.66,.31,-1.65,.46,.68,u,"z"),y(6.65,.31,-2.05,1.67,1.21,.43,.2,u,2);for(let K of[-1,1]){let lt=Array.from({length:19},(bt,Tt)=>{let J=2+Tt*((x?68:st-2)/18);return[K*(k(J)-(l?1.22:.48)),J,G-.015]});if(x||lt.push([K*(W-1.45),U-6.8,G-.015],[K*3.2,U-2.89,G-.015],[0,U-.71,G-.015]),V(lt,l?.24:.082,M,41),!l){let bt=Array.from({length:21},(j,xt)=>{let At=3.5+xt*((x?63:st-3.5)/20);return[K*(k(At)-1.24),At,G]});x||bt.push([K*(W-2.53),U-6.9,G],[K*2.71,U-4.17,G],[0,U-1.82,G]);let Tt=new Mn(bt.map(j=>new Vh(...j))),J=Math.round(Tt.getLength()/2.75);for(let j=0;j<J;j++){let xt=Tt.getPointAt((j+.04)/J),At=Tt.getPointAt((j+.9)/J),Ct=Tt.getPointAt((j+.47)/J);xt.z-=.065,At.z-=.06,Ct.z+=.052,xt.x-=.08,At.x+=.08,b(new Tn(new Mn([xt,Ct,At]),4,.117,6,!1),p),y(Ct.x,Ct.y,at,.18,2.17,.17,.075,p,1,-.071)}}if(l)for(let bt=0;bt<13;bt++)y(K*4.36,7+bt*3.76,at,3.87,1.64,.27,.13,M,1,K*.14)}if(x){for(let K of[48,61]){let lt=a?4.62:5.48;for(let bt of[-1,1])y(0,K,bt*(G+.54),c+1.95,lt,1.08,.38,_,2),y(bt*(W+.43),K,0,1.13,lt,2*G+1.83,.42,_,2),y(0,K+bt*(lt/2-.58),G+1.08,c+.48,.16,.065,.029,M)}P(0,U-.7,0,.81,c+2.27,u);for(let K of[-1,1])y(K*(W+1.02),U+4.99,0,2.19,13.65,2.06,.75,h,3,-K*.041),P(K*(W+2.22),U-.7,0,.64,.27,u);y(0,U+11.03,.12,c+3.52,3.18,2.42,.82,h,3),y(0,U+11.96,1.27,c+1.3,.51,.19,.079,u,2),P(0,U-.69,0,1.19,1.95,u),V([[0,U-.69,.58],[0,U+3,.83],[0,U+7,.87],[0,U+10.4,1.91],[0,U+11.42,1.78]],.68,u,18,12)}}let Z=new Se;for(let[U,W]of A){let k=ra(W,!1);k.computeBoundingSphere();let st=new xe(k,U);st.castShadow=st.receiveShadow=!0,Z.add(st)}n.add(Z)}return n}var oa=["M318.75,45.523c-5.434,0.554 -11.844,2.275 -16.559,4.445c-10.289,4.736 -20.368,14.402 -25.308,24.272c-2.469,4.932 -3.7,8.781 -5.886,18.406c-1.778,7.825 -2.296,9.528 -3.903,12.828c-1.187,2.438 -1.664,3.125 -3.303,4.757c-2.827,2.815 -6.471,4.575 -10.961,5.293c-1.075,0.172 -2.045,0.389 -2.155,0.483c-0.26,0.22 2.103,0.873 4.921,1.36c7.732,1.335 14.586,-0.97 20.16,-6.782c3.793,-3.955 6.214,-8.074 9.354,-15.912c2.08,-5.192 3.806,-8.71 5.704,-11.626c5.557,-8.537 12.951,-14.442 21.641,-17.281c6.621,-2.164 14.848,-2.567 22.616,-1.108l1.946,0.365l1.929,-1.775c4.169,-3.836 10.496,-7.542 15.804,-9.257c1.306,-0.422 2.544,-0.827 2.75,-0.898c1.149,-0.401 -11.75,-4.685 -18.25,-6.061c-6.971,-1.476 -15.01,-2.067 -20.5,-1.508M323.831,69.774c-6.709,0.782 -13.56,3.164 -18.706,6.506c-8.187,5.315 -14.983,14.295 -19.228,25.407l-0.836,2.189l0.942,1.027c0.518,0.565 1.022,1.391 1.12,1.835c0.386,1.757 -0.5,4.416 -2.382,7.151l-0.721,1.047l2.276,-0.714c4.139,-1.297 10.205,-2.445 16.265,-3.077l1.436,-0.15l-0.595,1.581c-0.813,2.16 -1.477,3.431 -3.09,5.918c-1.458,2.247 -4.907,6.461 -5.462,6.674c-0.182,0.07 -1.319,-0.105 -2.527,-0.388c-13.114,-3.072 -29.296,-1.813 -46.072,3.583c-4.257,1.369 -5.931,1.649 -12.125,2.029c-3.122,0.191 -9.845,-0.269 -13.489,-0.923c-7.625,-1.368 -12.967,-3.345 -21.386,-7.914c-15.535,-8.432 -28.038,-12.313 -41,-12.728c-14.167,-0.453 -26.299,3.648 -37.125,12.549c-2.783,2.288 -7.153,6.711 -9.611,9.726c-1.509,1.851 -1.565,1.965 -0.892,1.796c9.326,-2.341 24.011,-4.174 37.253,-4.651c3.85,-0.139 8.406,-0.364 10.125,-0.501c8.508,-0.676 15.204,0.018 32.75,3.396c10.996,2.117 16.202,2.966 21.444,3.496c3.678,0.372 12.486,0.513 14.575,0.234c0.608,-0.082 1.5,-0.195 1.981,-0.253c0.481,-0.057 -0.756,0.463 -2.75,1.157c-4.548,1.582 -6.854,1.82 -14.171,1.465c-5.81,-0.282 -10.53,-0.869 -17.079,-2.123c-14.464,-2.769 -23.002,-2.828 -38.06,-0.261c-8.031,1.369 -11.378,1.682 -19.473,1.822c-9.382,0.161 -14.413,-0.2 -27.091,-1.946c-5.458,-0.752 -15.043,-0.931 -19.875,-0.373c-16.734,1.935 -28.453,8.963 -34.205,20.515c-3.817,7.664 -4.784,17.385 -2.76,27.749c0.268,1.375 0.544,2.689 0.613,2.921c0.097,0.325 -0.446,0.714 -2.39,1.713c-1.383,0.71 -3.835,2.172 -5.449,3.248c-14.224,9.484 -18.076,21.482 -10.258,31.951c0.547,0.732 1.031,1.295 1.076,1.25c0.045,-0.045 -0.027,-1.432 -0.161,-3.082c-0.432,-5.341 0.37,-9.661 2.096,-11.296c1.159,-1.097 2.136,-1.318 5.815,-1.316c8.403,0.006 14.523,-2.062 23.248,-7.853c7.188,-4.771 10.105,-7.868 16.923,-17.973c1.369,-2.028 2.521,-3.687 2.56,-3.687c0.039,0 -0.469,1.628 -1.131,3.618c-3.49,10.502 -9.017,17.5 -16.431,20.804c-1.82,0.811 -1.862,0.847 -0.796,0.689c2.09,-0.311 6.86,-1.89 9.391,-3.109c5.012,-2.414 9.127,-5.644 11.918,-9.354c0.837,-1.113 1.644,-2.186 1.794,-2.385c0.291,-0.387 -0.855,0.377 -3.853,2.568c-1.031,0.754 -1.906,1.341 -1.945,1.304c-0.123,-0.118 1.976,-3.696 3.453,-5.886c1.965,-2.914 2.669,-3.77 5.275,-6.411c4.926,-4.993 10.35,-7.901 16.727,-8.966c1.301,-0.217 2.928,-0.612 3.615,-0.877c7.755,-2.99 17.127,-3.255 25.875,-0.732c2.786,0.804 5.403,1.738 7.25,2.591l1.126,0.519l-4.626,0.016c-7.738,0.025 -14.373,1.422 -22.533,4.744c-5.089,2.071 -11.794,5.73 -16.487,8.998c-1.042,0.726 -2.841,1.795 -3.998,2.377c-1.156,0.582 -3.51,1.845 -5.23,2.808c-22.437,12.561 -30.228,24.685 -24.625,38.316c1.213,2.95 1.799,3.82 2.967,4.406c3.829,1.921 5.851,4.916 6.429,9.524c0.315,2.511 -0.078,6.327 -0.916,8.893c-0.915,2.803 -1.162,4.753 -0.853,6.732c0.496,3.173 2.773,6.973 5.663,9.453c1.8,1.544 3.583,2.937 3.583,2.798c0,-0.132 -1.7,-8.633 -1.872,-9.358c-0.118,-0.498 -0.006,-0.558 1.309,-0.71c4.29,-0.494 9.261,-1.841 12.188,-3.304c7.62,-3.808 11.653,-10.361 15.504,-25.191c1.639,-6.311 4.62,-11.423 9.478,-16.252c7.34,-7.296 16.913,-11.252 31.268,-12.923c5.797,-0.674 22.561,-0.208 27.337,0.761l0.837,0.17l-1.587,1.351c-0.873,0.743 -1.756,1.512 -1.962,1.708c-0.206,0.196 1.256,-0.456 3.25,-1.448c9.655,-4.806 16.056,-9.145 30.625,-20.76c11.375,-9.068 16.302,-12.76 23.476,-17.588c5.297,-3.565 5.216,-3.533 3.78,-1.491c-7.023,9.988 -18.006,20.717 -28.256,27.605c-10.373,6.97 -25.23,13.728 -37.125,16.891c-0.894,0.238 -3.313,1.13 -5.377,1.983c-4.608,1.906 -8.873,3.306 -14.472,4.752c-4.444,1.148 -12.353,2.848 -15.721,3.379c-1.07,0.169 -1.994,0.387 -2.055,0.485c-0.115,0.186 2.985,1.059 5.375,1.514c5.384,1.025 12.688,1.273 18.251,0.62c15.588,-1.831 29.609,-7.955 45.63,-19.93c8.739,-6.532 16.239,-13.177 32.239,-28.563c10.506,-10.102 21.07,-19.772 21.329,-19.522c0.041,0.04 -0.71,1.351 -1.668,2.915c-1.176,1.918 -2.109,3.858 -2.871,5.968c-4.685,12.974 -10.68,21.286 -18.155,25.168c-2.119,1.101 -3.422,2.563 -4.257,4.779c-0.911,2.416 -0.548,3.651 1.604,5.45c0.831,0.695 1.148,1.141 1.148,1.619c0,1.346 -1.792,3.179 -6.5,6.648c-11.951,8.805 -14.558,10.928 -19.032,15.498c-2.139,2.186 -2.962,3.25 -4.223,5.464c-2.791,4.902 -5.292,8.4 -8.107,11.34c-2.945,3.075 -5.786,5.035 -7.3,5.035c-2.685,0 -8.499,1.729 -13.024,3.873c-4.791,2.269 -11.834,6.708 -12.409,7.82c-0.729,1.411 -1.466,4.334 -1.32,5.236c0.421,2.593 3.337,3.196 8.382,1.735c1.118,-0.324 2.033,-0.557 2.033,-0.518c0,0.039 -0.336,0.613 -0.747,1.275c-2.48,3.998 -0.631,8.119 5.497,12.247c3.998,2.693 7.013,3.803 10.875,4.006c2.825,0.148 5.504,-0.263 8.133,-1.248c0.889,-0.333 1.841,-0.69 2.117,-0.794c0.275,-0.103 -1.581,1.019 -4.125,2.494c-2.544,1.476 -4.772,2.821 -4.952,2.989c-0.26,0.243 0.332,0.34 2.875,0.47c5.415,0.276 5.349,0.284 6.547,-0.743l1.06,-0.907l3.422,0.294c4.371,0.375 7.579,1.037 11.754,2.425c3.037,1.01 3.841,1.163 9.086,1.737c3.839,0.42 6.183,0.795 7.043,1.126c4.177,1.607 8.981,2.354 13.893,2.159c4.935,-0.196 8.764,-0.931 13.876,-2.666c1.227,-0.416 2.263,-0.724 2.302,-0.685c0.039,0.039 -1.588,1.316 -3.617,2.837c-4.318,3.237 -3.102,2.961 -14.666,3.333c-8.569,0.275 -21.393,-0.017 -37.875,-0.865c-19.402,-0.998 -29.162,-1.239 -36.921,-0.912c-12.899,0.544 -15.624,1.062 -23.204,4.41c-15.178,6.704 -27.611,17.676 -36.155,31.908c-7.168,11.939 -11.325,25.346 -12.855,41.465c-0.276,2.901 -2.447,11.49 -4.013,15.875c-1.188,3.327 -2.82,6.353 -4.181,7.754c-1.503,1.547 -2.339,1.845 -3.78,1.347c-1.262,-0.436 -1.997,-1.817 -2.565,-4.821c-1.154,-6.101 1.894,-11.468 9.799,-17.257c0.284,-0.208 -2.081,0.28 -5.486,1.132c-5.125,1.282 -6.15,1.618 -7.127,2.336c-2.416,1.774 -4.374,5.111 -5.268,8.979c-0.481,2.081 -0.54,2.87 -0.421,5.601c0.163,3.728 0.563,5.368 2.053,8.429c2.463,5.06 6.403,8.392 11.929,10.089c2.114,0.649 5.369,1.089 7.309,0.989l1.49,-0.077l-5.853,-4.875l-5.853,-4.875l4.417,-0.068l4.416,-0.068l0.759,-2.494c0.418,-1.372 1.091,-3.591 1.497,-4.932c0.406,-1.341 1.028,-3.675 1.383,-5.187c6.857,-29.23 26.775,-54.192 53.754,-67.361c11.929,-5.824 23.456,-8.973 36.709,-10.031c4.74,-0.378 15.393,-0.173 19.916,0.383c33.557,4.129 62.805,24.659 78.014,54.759c0.903,1.788 1.993,4.094 2.423,5.125c0.429,1.031 0.957,2.293 1.172,2.805l0.391,0.93l-3.635,3.04c-1.999,1.672 -3.664,2.997 -3.7,2.945c-0.036,-0.052 -0.5,-1.22 -1.031,-2.595c-8.218,-21.271 -25.218,-39.523 -46.006,-49.393c-7.781,-3.694 -16.303,-6.388 -24.379,-7.704c-6.012,-0.981 -8.295,-1.153 -15.25,-1.153c-8.504,0 -14.139,0.635 -21.494,2.42c-22.794,5.533 -42.517,19.408 -55.371,38.955c-8.131,12.365 -12.764,25.297 -14.689,41c-0.424,3.463 -0.424,15.537 0,19c0.526,4.296 1.293,8.677 2.098,11.994c8.172,33.668 34.293,59.789 67.962,67.962c7.355,1.785 12.99,2.42 21.494,2.42c6.955,0 9.238,-0.173 15.25,-1.153c9.979,-1.627 21.067,-5.532 29.822,-10.503c22.367,-12.699 38.342,-33.836 44.383,-58.726c1.799,-7.41 2.421,-12.986 2.413,-21.619c-0.007,-7.236 -0.288,-10.604 -1.389,-16.605c-0.263,-1.433 -0.45,-2.632 -0.416,-2.665c0.239,-0.233 7.12,-0.855 9.454,-0.855c2.529,0 8.043,-0.504 9.692,-0.885c0.461,-0.107 0.524,-0.208 0.302,-0.476c-0.228,-0.275 -0.1,-0.369 0.666,-0.487c0.521,-0.08 2.861,-0.435 5.198,-0.788c10.32,-1.558 21.558,-3.544 31.648,-5.593c76.064,-15.446 115.068,-23.734 154.227,-32.774c54.806,-12.651 103.184,-25.549 138.5,-36.925c3.231,-1.041 6.438,-2.062 7.125,-2.269c3.334,-1.002 24.881,-8.529 28.682,-10.019l0.682,-0.267l-0.875,-1.721c-0.481,-0.947 -1.007,-2.385 -1.169,-3.196c-0.162,-0.811 -0.31,-1.503 -0.329,-1.538c-0.019,-0.035 -3.006,1.014 -6.638,2.33c-40.648,14.739 -97.447,30.587 -167.864,46.837c-35.15,8.111 -71.895,15.983 -126.739,27.149c-7.7,1.568 -18.163,3.704 -23.25,4.747c-10.8,2.214 -19.932,3.888 -29.875,5.477c-7.105,1.135 -21.396,3.149 -22.348,3.149c-1.23,0 0.392,-0.643 5.958,-2.363c4.781,-1.477 6.006,-1.946 6.329,-2.422c0.815,-1.203 2.667,-2.687 3.982,-3.19c0.745,-0.285 4.246,-0.972 7.779,-1.526c9.207,-1.444 19.35,-3.257 29.507,-5.274l8.832,-1.754l2.168,-1.882c9.449,-8.203 23.046,-13.372 40.668,-15.459c4.926,-0.584 5.202,-0.606 4.968,-0.397c-0.496,0.44 -24.63,10.966 -32.152,14.024c-0.789,0.32 -1.396,0.621 -1.35,0.668c0.176,0.176 3.964,-0.745 9.013,-2.192c6.082,-1.743 13.463,-3.604 22.272,-5.617c7.041,-1.608 10.291,-2.647 13.359,-4.269c8.161,-4.316 14.222,-11.016 20.778,-22.971c1.131,-2.062 4.112,-7.913 6.624,-13c5.109,-10.348 6.971,-13.773 10.052,-18.491c4.996,-7.653 9.731,-12.78 15.723,-17.027c1.74,-1.234 2.622,-2.069 3.5,-3.315c3.164,-4.491 8.478,-10.079 11.931,-12.547l1.216,-0.869l-8.591,-0.211c-4.725,-0.116 -13.373,-0.226 -19.216,-0.245c-11.602,-0.037 -14.942,0.228 -21.743,1.727c-16.547,3.647 -30.259,13.499 -43.334,31.134c-4.572,6.167 -10.664,10.76 -17.298,13.041c-2.991,1.029 -4.607,1.387 -11.516,2.552c-9.841,1.66 -14.002,3.195 -19.401,7.157c-3.101,2.276 -7.929,7.299 -10.952,11.394c-1.44,1.951 -2.647,3.519 -2.682,3.484c-0.098,-0.098 2.745,-10.823 4.58,-17.283c1.719,-6.051 6.305,-20.085 8.088,-24.75c5.336,-13.967 10.114,-24.029 16.077,-33.856c3.033,-4.999 3.386,-5.446 5.409,-6.867c3.865,-2.715 5.293,-4.828 5.472,-8.1l0.114,-2.072l9.405,-7.163c16.45,-12.528 35.569,-27.547 44.281,-34.785c1.959,-1.627 3.013,-2.119 3.356,-1.564c0.178,0.288 -7.357,15.698 -13.584,27.782c-14.618,28.363 -27.502,50.483 -40.594,69.687c-3.332,4.888 -3.537,5.258 -3.545,6.397c-0.007,1.032 0.099,1.301 0.725,1.84c0.609,0.524 0.916,0.61 1.812,0.509c0.594,-0.067 1.253,-0.266 1.466,-0.442c0.57,-0.473 10.252,-15.042 14.032,-21.115c9.108,-14.633 18.04,-30.348 27.564,-48.5c3.483,-6.638 15.884,-31.473 16.509,-33.062c0.391,-0.994 0.531,-0.998 2.548,-0.083c1.515,0.687 8.482,2.833 8.65,2.665c0.058,-0.058 1.05,-5.514 1.059,-5.827c0.001,-0.031 1.023,0.562 2.271,1.319c1.248,0.757 2.386,1.401 2.529,1.432c0.142,0.031 0.573,-0.672 0.956,-1.561c0.383,-0.889 0.818,-1.657 0.966,-1.707c0.148,-0.049 5.924,1.376 12.837,3.167c71.456,18.517 106.253,26.054 146.068,31.641c19.276,2.704 30.487,3.694 42.25,3.728c7.644,0.022 8.976,-0.139 10.05,-1.213c1.175,-1.175 1.169,-2.58 -0.016,-3.766l-0.841,-0.841l-5.846,0.147c-5.94,0.149 -11.439,-0.067 -21.187,-0.834c-4.21,-0.331 -5.506,-0.357 -6.125,-0.123c-0.674,0.254 -1.293,0.175 -4.41,-0.569c-2.099,-0.501 -6.835,-1.295 -11.25,-1.885c-26.048,-3.483 -53.34,-8.715 -88.25,-16.917c-16.465,-3.869 -58.085,-14.402 -57.433,-14.536c0.439,-0.089 12.762,0.829 61.433,4.579c57.614,4.439 73.47,5.619 78.875,5.872c2.75,0.129 8.375,0.513 12.5,0.855c19.015,1.576 54.89,3.976 73,4.882c57.327,2.869 104.959,0.571 143.125,-6.905c2.544,-0.498 4.702,-0.974 4.797,-1.057c0.094,-0.083 -0.043,-0.77 -0.305,-1.526c-0.262,-0.756 -0.48,-1.978 -0.484,-2.714c-0.006,-1.064 -0.083,-1.311 -0.37,-1.201c-0.199,0.077 -2.421,0.535 -4.937,1.018c-20.503,3.939 -40.531,6.114 -68.576,7.448c-9.018,0.429 -46.741,0.429 -57.5,0c-29.36,-1.17 -70.973,-3.973 -110.951,-7.473c-9.849,-0.862 -13.632,-1.11 -14.125,-0.926c-0.496,0.185 -12.841,-0.686 -46.799,-3.303c-25.369,-1.955 -53.715,-4.12 -62.991,-4.81c-16.866,-1.256 -16.866,-1.256 -17.337,-1.902c-1.259,-1.728 -7.288,-4.962 -11.922,-6.395c-4.856,-1.502 -9.077,-1.94 -24,-2.491c-10.514,-0.388 -13.4,-0.812 -20.7,-3.038c-11.904,-3.63 -21.066,-5.662 -29.175,-6.471c-3.094,-0.308 -10.161,-0.38 -11.895,-0.12c-1.139,0.171 -1.139,0.171 -10.622,-5.815c-9.465,-5.974 -9.485,-5.988 -10.733,-7.743c-3.752,-5.277 -8.631,-9.215 -13.875,-11.201c-1.031,-0.39 -1.897,-0.719 -1.924,-0.731c-0.038,-0.017 2.268,-10.583 2.793,-12.795c0.126,-0.53 0.173,-0.523 3.484,0.562c4.12,1.349 6.436,1.851 8.546,1.851c3.991,0 5.233,-2.096 3.743,-6.318l-0.598,-1.693l1.478,-1.004c0.813,-0.552 1.473,-1.084 1.468,-1.182c-0.005,-0.098 -0.221,-1.19 -0.48,-2.428c-0.258,-1.237 -0.449,-2.27 -0.423,-2.297c0.026,-0.026 1.451,-0.223 3.167,-0.438c1.716,-0.215 3.484,-0.452 3.928,-0.526l0.808,-0.135l-2.978,-5.953l-2.979,-5.953l-0.518,-4.548l-0.518,-4.548l2.563,-3.124c5.064,-6.172 5.172,-6.357 4.18,-7.16c-0.781,-0.633 -3.961,-0.534 -6.282,0.196c-0.299,0.094 -1.404,-0.991 -3.94,-3.867l-3.525,-3.998l0.988,-4.444c0.543,-2.444 0.952,-4.48 0.907,-4.525c-0.49,-0.49 -11.502,-0.697 -15.058,-0.282M321.5,75.671c-1.74,0.179 -5.873,1.135 -7.605,1.757c-8.345,2.998 -14.718,8.918 -18.567,17.248c-0.804,1.74 -2.397,6.075 -2.232,6.075c0.036,0 1.125,-1.199 2.422,-2.665c9.511,-10.749 21.555,-17.633 35.408,-20.236c5.163,-0.97 4.948,-0.867 2.856,-1.373c-3.481,-0.843 -8.646,-1.182 -12.282,-0.806M800.25,86.933c0,0.238 -0.127,2.291 -0.283,4.563c-0.306,4.471 -0.538,5.27 -1.709,5.876c-1.456,0.753 -1.71,0.645 -5.787,-2.457c-5.072,-3.86 -9.724,-5.497 -15.596,-5.489c-3.689,0.005 -5.295,0.254 -14.103,2.192c-7.357,1.618 -10.405,2.101 -14.397,2.281c-2.921,0.132 -4.279,0.286 -4.092,0.466c0.05,0.049 1.273,0.283 2.717,0.52c3.037,0.499 3.846,0.844 4.371,1.858c0.479,0.927 0.479,1.59 0,2.517c-0.508,0.982 -1.202,1.301 -4.798,2.204c-4.845,1.218 -8.158,1.632 -13.072,1.633c-6.516,0.003 -9.507,-0.698 -18.625,-4.362c-6.414,-2.578 -8.907,-3.222 -12.5,-3.226c-5.942,-0.008 -15.189,3.424 -22.639,8.4c-4.191,2.8 -8.923,4.842 -11.219,4.842c-2.039,0 2.833,1.636 6.05,2.031c2.911,0.358 5.366,0.118 11.691,-1.141c2.41,-0.48 5.481,-1.008 6.825,-1.173l2.442,-0.3l-2.95,-1.437c-1.622,-0.79 -2.853,-1.447 -2.736,-1.458c0.117,-0.012 0.898,0.156 1.734,0.372c0.881,0.228 1.877,0.327 2.367,0.235c1.573,-0.295 6.979,-0.156 9.465,0.244c1.358,0.218 4.663,0.893 7.345,1.5c9.505,2.15 10.202,2.243 16.875,2.243c5.156,0 6.409,-0.078 8.904,-0.554c3.792,-0.724 8.212,-2.007 11.889,-3.45c9.672,-3.798 14.703,-4.808 22.618,-4.538c4.673,0.16 7.735,0.71 11.464,2.061c2.107,0.763 6.865,3.084 6.687,3.262c-0.063,0.064 -1.172,-0.082 -2.464,-0.324c-3.329,-0.623 -13.279,-0.619 -16.848,0.006c-4.412,0.773 -8.082,1.676 -15.601,3.836c-15.604,4.482 -20.404,5.281 -29.998,4.989c-2.971,-0.09 -5.885,-0.23 -6.476,-0.311l-1.075,-0.147l0.512,0.84c0.636,1.044 0.649,1.866 0.043,2.86c-0.821,1.346 -1.711,1.526 -4.497,0.908c-4.755,-1.055 -5.871,-1.178 -10.531,-1.162c-4.308,0.015 -4.779,0.064 -6.875,0.704c-3.363,1.028 -6.146,2.629 -10.803,6.215c-8.25,6.353 -11.61,8.133 -17.889,9.48c-2.122,0.455 -3.369,0.549 -7.308,0.552c-5.197,0.003 -7.861,-0.266 -12.919,-1.308l-3.331,-0.686l-2.426,2.309c-2.526,2.404 -4.309,3.725 -7.408,5.492c-1.089,0.621 -1.717,1.117 -1.547,1.222c0.654,0.404 6.279,0.421 10.332,0.032c2.311,-0.222 5.686,-0.409 7.5,-0.415c2.802,-0.01 3.193,-0.057 2.596,-0.312c-0.591,-0.254 -0.115,-0.303 3,-0.31c8.447,-0.018 14.233,-2.379 24.577,-10.028c9.306,-6.881 13.747,-8.739 20.75,-8.683c3.863,0.031 5.636,0.361 10.25,1.909c3.125,1.048 3.125,1.048 8,1.04c4.487,-0.008 5.174,-0.071 8.625,-0.794c4.736,-0.993 10.202,-2.622 15.804,-4.71c2.406,-0.897 4.421,-1.584 4.477,-1.528c0.179,0.18 -3.71,3.422 -5.657,4.715c-4.983,3.312 -11.172,5.369 -19.024,6.323c-1.706,0.208 -6.251,0.55 -10.101,0.762c-11.909,0.654 -14.811,1.173 -18.125,3.246c-11.165,6.98 -22.019,10.432 -31.713,10.087l-3.036,-0.108l1.937,0.786c2.375,0.963 4.137,1.854 6.478,3.275c1.969,1.195 4.151,2.045 7.209,2.809c9.447,2.359 18.447,0.603 27.211,-5.307c2.57,-1.734 3.196,-1.915 4.423,-1.28c1.402,0.725 1.853,2.4 1.016,3.772c-1.182,1.939 -7.743,5.956 -12.399,7.592c-6.468,2.273 -8.924,2.529 -26.5,2.757c-16,0.209 -16.788,0.273 -20.822,1.701c-3.347,1.185 -5.45,2.685 -8.178,5.836c-0.915,1.057 -1.238,1.232 -3.794,2.054c-3.264,1.05 -5.956,1.557 -9.586,1.808l-2.614,0.18l1.122,0.478c2.185,0.93 5.048,1.473 8.534,1.618c5.507,0.229 10.68,-0.625 17.869,-2.952c2.08,-0.673 3.97,-1.224 4.2,-1.224c1.218,0 2.644,1.476 2.644,2.738c0,0.61 0.057,0.615 1.642,0.153c2.327,-0.679 6.743,-1.411 14.483,-2.4c8.307,-1.061 13.315,-1.9 17.146,-2.871c9.361,-2.372 17.112,-6.29 23.91,-12.084c2.073,-1.767 2.049,-1.601 -0.271,1.84c-2.076,3.079 -7.092,8.072 -10.148,10.101c-8.028,5.329 -15.361,7.284 -33.388,8.899c-11.095,0.994 -14.493,1.532 -19.25,3.051c-3.122,0.996 -6.37,2.589 -8.343,4.091c-1.344,1.022 -1.344,1.022 -0.766,0.19c0.318,-0.457 0.901,-1.209 1.297,-1.671c0.395,-0.461 0.684,-0.87 0.641,-0.908c-0.043,-0.038 -1.413,0.37 -3.045,0.908c-7.131,2.348 -17.18,3.941 -25.033,3.971c-2.946,0.011 -3.014,-0.113 1.375,2.482c7.617,4.503 12.335,6.159 18.335,6.436c8.188,0.379 17.577,-2.609 29.152,-9.276c3.01,-1.734 3.58,-1.886 4.771,-1.269c1.315,0.68 1.819,2.263 1.138,3.579c-0.777,1.503 -9.39,8.643 -14.594,12.097c-1.322,0.878 -1.322,0.878 -0.531,1.036c0.435,0.087 1.457,0.158 2.271,0.158c1.408,0 1.552,-0.06 2.979,-1.247c5.367,-4.467 13.229,-8.234 22.473,-10.769c4.147,-1.137 9.612,-2.324 10.041,-2.18c0.608,0.203 -14.827,9.034 -23.535,13.466c-1.687,0.859 -2.447,1.361 -2.125,1.406c1.028,0.144 20.711,1.33 24.677,1.487l4.124,0.162l3.627,-6.1c1.995,-3.355 5.686,-9.644 8.202,-13.975c9.385,-16.155 15.41,-25.29 22.099,-33.5c14.329,-17.589 31.299,-28.629 51.647,-33.598c3.859,-0.942 9.818,-2.023 12.5,-2.266l1.625,-0.147l-2.408,0.749c-16.558,5.15 -30.74,15.251 -45.055,32.091c-6.179,7.268 -11.278,14.27 -22.157,30.422c-8.857,13.151 -11.421,16.839 -15.554,22.371c-2.061,2.758 -3.069,4.304 -2.875,4.407c0.164,0.088 3.505,0.235 7.424,0.328l7.125,0.169l1.471,-3.7c12.444,-31.3 30.063,-52.483 56.408,-67.818c3.842,-2.236 11.509,-6.217 10.996,-5.71c-0.206,0.204 -1.72,1.486 -3.364,2.849c-17.029,14.117 -30.569,30.042 -38.663,45.471c-1.674,3.191 -4.019,8.376 -3.918,8.663c0.038,0.108 3.726,-2.602 8.194,-6.022c4.469,-3.42 8.155,-6.188 8.191,-6.152c0.303,0.303 -4.739,7.947 -7.598,11.517c-4.157,5.191 -13.534,14.233 -19.981,19.268c-1.161,0.907 -2.111,1.713 -2.111,1.791c0,0.312 33.749,-0.404 38.908,-0.825l1.783,-0.145l0.165,-1.294c0.846,-6.626 3.851,-17.356 7.667,-27.378c1.661,-4.362 2.202,-5.283 0.967,-1.646c-3.074,9.052 -4.986,19.654 -4.989,27.668l-0.001,2.438l1.063,-0.005c0.585,-0.003 3.2,-0.17 5.813,-0.371c2.612,-0.201 5.003,-0.368 5.313,-0.37c0.562,-0.004 0.563,-0.007 0.563,-4.441c0.001,-9.228 1.124,-18.207 3.274,-26.187c0.991,-3.679 1.182,-4.106 2.081,-4.654c0.933,-0.569 1.68,-0.595 2.65,-0.094c0.876,0.453 1.029,0.721 2.027,3.55c2.375,6.733 6.026,10.916 11.572,13.257c4.178,1.764 8.956,2.395 15.287,2.02c3.372,-0.2 3.462,-0.192 4.463,0.402c1.396,0.828 5.295,3.987 8.049,6.519c2.618,2.408 2.57,2.401 5.003,0.736c1.882,-1.288 3.528,-1.71 6.093,-1.561c3.376,0.196 6.271,2.157 7.876,5.338c0.692,1.371 0.75,1.69 0.75,4.121c0,2.368 -0.068,2.766 -0.668,3.923c-0.789,1.521 -0.896,1.387 2.223,2.78c5.132,2.292 10.512,3.801 15.05,4.221l2.052,0.19l-0.892,1.041c-1.295,1.511 -2.853,2.189 -5.013,2.181c-1.752,-0.006 -1.752,-0.006 2.623,1.064c2.406,0.589 4.56,1.075 4.785,1.08c0.69,0.017 4.354,-4.077 5.194,-5.803c1.891,-3.886 1.995,-8.159 0.314,-12.96c-0.33,-0.942 -5.298,-8.611 -15.235,-23.515c-8.111,-12.164 -14.914,-22.448 -15.119,-22.852c-0.205,-0.405 -0.511,-1.354 -0.681,-2.11c-1.187,-5.29 -3.389,-11.612 -5.4,-15.505c-1.284,-2.486 -3.485,-5.745 -3.88,-5.745c-0.142,0 -0.199,-0.096 -0.126,-0.214c0.191,-0.309 -3.461,-3.769 -5.254,-4.977c-1.848,-1.245 -2.024,-1.653 -2.185,-5.059c-0.186,-3.924 -1.239,-6.452 -3.869,-9.293c-1.555,-1.68 -3.427,-3.169 -5.693,-4.531c-1.224,-0.735 -2.13,-1.657 -4.6,-4.675c-1.692,-2.068 -3.118,-3.717 -3.171,-3.665c-0.052,0.052 0.38,2.005 0.96,4.339c0.964,3.885 1.025,4.315 0.714,5.064c-0.615,1.485 -2.317,2.132 -3.704,1.408c-0.371,-0.194 -4.656,-4.525 -9.523,-9.625c-4.866,-5.1 -8.888,-9.273 -8.937,-9.273c-0.049,0 -0.09,0.195 -0.09,0.433M343.5,91.166c-7.124,1.118 -15.63,4.018 -26.635,9.082c-5.663,2.606 -7.375,3.475 -6.865,3.486c0.206,0.005 2.505,-0.384 5.108,-0.863c2.603,-0.48 4.769,-0.872 4.813,-0.872c0.044,0 0.079,2.019 0.079,4.487v4.487l3,2.526c1.65,1.389 3.002,2.379 3.003,2.201c0.002,-0.179 0.223,-3.299 0.492,-6.934c0.334,-4.503 0.591,-6.702 0.81,-6.902c0.176,-0.161 3.976,-2.519 8.445,-5.238c4.469,-2.719 8.347,-5.098 8.618,-5.285c0.509,-0.352 0.399,-0.374 -0.868,-0.175M335.565,102.951c-2.921,1.058 -5.31,1.98 -5.31,2.049c0,0.115 6.712,2.644 7.444,2.804c0.191,0.042 0.633,-0.645 1.081,-1.679c1.51,-3.487 2.197,-5.125 2.147,-5.112c-0.028,0.007 -2.441,0.879 -5.361,1.938M805.738,103.341c2.117,6.264 5.57,10.689 10.049,12.882c1.789,0.876 4.908,1.915 5.117,1.706c0.037,-0.037 -0.742,-1.272 -1.731,-2.745c-2.054,-3.06 -4.952,-6.431 -7.502,-8.729c-2.153,-1.939 -6.202,-5.204 -6.454,-5.204c-0.102,0 0.133,0.941 0.521,2.091M315.75,109.563c0,0.172 -0.322,0.987 -0.714,1.813c-1.619,3.401 -5.562,5.761 -10.842,6.49l-1.181,0.163l3.011,6.017c3.01,6.017 3.01,6.017 6.404,9.875c1.867,2.122 3.477,3.767 3.58,3.656c0.103,-0.111 1.266,-4.106 2.586,-8.876l2.4,-8.674l-2.434,-5.386c-2.215,-4.903 -2.808,-5.975 -2.809,-5.078M328.128,113.313c0.515,5.901 2.738,10.211 6.739,13.066c1.577,1.125 4.253,2.457 4.664,2.32c0.614,-0.205 -10.705,-17.448 -11.454,-17.448c-0.071,0 -0.048,0.928 0.051,2.063M927.625,118.404c2.511,2.367 6.82,4.727 10.881,5.962l2.119,0.644l-6.75,-0.106c-10.672,-0.168 -19.46,-1.717 -27.006,-4.76c-1.213,-0.489 -2.249,-0.846 -2.302,-0.794c-0.053,0.053 0.698,0.75 1.67,1.549c5.835,4.801 11.612,7.862 17.825,9.448c2.747,0.701 2.596,0.763 -2.811,1.157c-13.068,0.951 -25.21,-0.638 -33.826,-4.427c-1.083,-0.476 -2.019,-0.815 -2.081,-0.753c-0.175,0.175 4.268,4.293 6.926,6.421c5.264,4.213 11.262,7.591 17.356,9.772l1.25,0.448l-2.25,0.054c-6.321,0.153 -11.607,-0.142 -18.551,-1.037c-3.901,-0.502 -12.457,-1.963 -15.172,-2.59c-0.838,-0.194 -1.556,-0.32 -1.594,-0.281c-0.039,0.039 0.639,0.733 1.505,1.543c3.306,3.089 8.045,6.28 13.088,8.813l2.975,1.494l10.75,1.763c14.88,2.44 14.551,2.402 20.75,2.389l5.5,-0.012l4,-1.524c2.2,-0.838 5.237,-1.886 6.75,-2.328c1.513,-0.442 3.241,-1.072 3.842,-1.4c0.639,-0.349 0.963,-0.441 0.782,-0.222c-0.384,0.463 -0.223,0.463 1.501,-0.004c2.044,-0.553 8.211,-1.559 11.612,-1.895c3.294,-0.325 13.371,-0.186 14.352,0.198c0.484,0.189 0.217,0.286 -1.5,0.545c-3.1,0.467 -9.847,1.869 -13.964,2.901c-20.146,5.052 -38.825,12.961 -58.516,24.778c-2.828,1.697 -5.33,3.294 -5.561,3.548c-0.231,0.255 -1.354,1.982 -2.497,3.838l-2.078,3.375l1.591,2.358c2.113,3.131 2.66,4.234 3.411,6.881c2.115,7.459 1.035,14.21 -3.087,19.296c-0.828,1.022 -1.161,1.61 -0.955,1.686c2.144,0.792 31.394,6.661 41.692,8.364c1.719,0.284 3.425,0.578 3.792,0.652c0.638,0.129 0.679,0.073 0.953,-1.318c1.584,-8.049 5.002,-17.557 8.7,-24.203c4.949,-8.893 12.388,-16.882 19.782,-21.245c0.433,-0.255 0.428,-0.248 -1.731,2.995c-5.987,8.994 -12.082,20.358 -16.845,31.408c-2.3,5.335 -5.23,12.972 -5.047,13.155c0.143,0.143 8.983,1.435 11.646,1.702l1.625,0.163l0.471,-1.838c1.723,-6.723 5.933,-17.872 9.291,-24.601l2.115,-4.238l-0.106,1.75c-0.165,2.716 0.287,8.287 0.851,10.5c1.5,5.875 4.522,9.047 10.003,10.499c3.523,0.933 10.791,0.772 17.587,-0.39l2.712,-0.463l4.846,4.382l4.846,4.382l2.185,-0.667c1.813,-0.553 2.415,-0.877 3.538,-1.903c1.712,-1.565 2.791,-2.112 4.875,-2.476c1.825,-0.318 4.382,-0.025 5.69,0.651c1.044,0.54 1.066,0.463 0.222,-0.764c-0.426,-0.619 -0.68,-1.125 -0.566,-1.125c0.115,0 2.108,0.734 4.429,1.632c2.322,0.897 4.311,1.6 4.42,1.563c0.11,-0.038 -1.989,-3.05 -4.664,-6.694c-2.674,-3.644 -4.864,-6.709 -4.866,-6.812c-0.002,-0.103 0.137,-0.19 0.308,-0.192c0.172,-0.003 3.069,-0.45 6.438,-0.993l6.125,-0.988l0.57,0.681c1.127,1.347 6.523,9.491 8.154,12.306c2.373,4.096 3.117,6.806 1.938,7.063c-0.698,0.153 -2.082,-0.317 -3.942,-1.337c-0.98,-0.537 -2.125,-0.976 -2.545,-0.976c-1.001,0 -1.706,0.899 -1.912,2.442c-0.167,1.241 0.465,6.814 0.854,7.541c0.124,0.233 2.306,1.877 4.849,3.655c2.543,1.778 4.586,3.269 4.541,3.314c-0.096,0.096 -11.573,-3.409 -12.134,-3.706c-0.208,-0.11 -1.783,-2.287 -3.5,-4.838c-1.717,-2.551 -3.204,-4.643 -3.304,-4.648c-0.1,-0.006 -0.116,0.317 -0.036,0.716c0.249,1.247 -0.382,4.134 -1.177,5.389c-0.402,0.633 -0.73,1.255 -0.73,1.382c0,0.32 3.141,2.991 5.011,4.26c3.259,2.213 8.06,4.016 12.361,4.642l0.997,0.145l-0.747,0.313c-3.51,1.472 -7.777,1.243 -10.952,-0.589c-2.356,-1.358 -5.526,-4.593 -7.034,-7.175l-0.455,-0.78l-1.385,0.97c-1.342,0.94 -2.121,1.239 -4.124,1.581l-0.953,0.163l0.799,1.423c2.316,4.125 5.803,8.003 8.118,9.027c2.281,1.009 4.921,0.554 6.908,-1.19c0.885,-0.777 0.885,-0.777 2.733,-0.386c1.232,0.26 2.641,0.355 4.224,0.283c3.302,-0.149 4.918,-0.804 6.879,-2.789c1.831,-1.853 2.726,-3.636 3.593,-7.158c0.593,-2.406 0.763,-2.774 1.827,-3.958c3.282,-3.648 2.867,-8.088 -1.308,-14.005c-0.717,-1.017 -2.117,-2.704 -3.111,-3.75c-1.472,-1.549 -3.572,-4.691 -11.322,-16.937c-9.313,-14.716 -9.529,-15.087 -10.167,-17.43c-2.637,-9.681 -5.759,-15.333 -11.784,-21.336c-2.712,-2.702 -3.535,-3.668 -3.439,-4.036c0.099,-0.378 -0.057,-0.54 -0.708,-0.74c-2.12,-0.651 -6.946,-0.798 -9.718,-0.296c-3.943,0.715 -8.904,2.802 -12.651,5.321l-2.034,1.368l-2.453,-2.462c-1.349,-1.354 -2.403,-2.51 -2.341,-2.568c0.062,-0.058 2.025,-0.726 4.362,-1.483c11.444,-3.708 20.322,-4.378 25.178,-1.901c1.221,0.623 1.297,0.457 1.144,-2.473c-0.202,-3.871 -1.803,-7.319 -5.248,-11.304c-1.01,-1.169 -2.378,-2.463 -3.04,-2.875c-4.029,-2.512 -5.183,-3.369 -7.308,-5.425c-2.822,-2.73 -4.566,-4.956 -6.713,-8.564l-1.595,-2.682l-0.145,1.336c-0.133,1.222 -0.896,11.63 -0.896,12.221c0,0.14 -4.5,-3.802 -10,-8.76c-5.5,-4.958 -10,-8.974 -10,-8.924c0,0.124 1.712,8.671 1.874,9.354c0.114,0.48 -0.161,0.369 -2.059,-0.833c-7.107,-4.5 -13.737,-6.655 -24.94,-8.104c-4.662,-0.603 -9.078,-1.456 -12.25,-2.367c-1.237,-0.355 -2.475,-0.703 -2.75,-0.773c-0.318,-0.081 -0.044,0.302 0.75,1.051M828.218,120.867c-4.08,1.038 -7.922,3.997 -11.376,8.758c-1.584,2.184 -2.812,4.29 -2.329,3.996c0.2,-0.121 1.095,-0.714 1.988,-1.316c3.506,-2.362 8.654,-4.537 13.228,-5.589c3.197,-0.735 9.357,-0.905 12.857,-0.355c1.49,0.234 2.762,0.374 2.825,0.311c0.2,-0.2 -3.457,-2.728 -5.535,-3.826c-1.1,-0.581 -2.731,-1.299 -3.625,-1.596c-2.109,-0.7 -6.052,-0.889 -8.033,-0.385M273,128.155c-2.541,0.232 -8.327,1.179 -11.327,1.854c-8.67,1.952 -18.106,5.312 -38.923,13.86c-16.589,6.812 -28.418,9.812 -43,10.906c-5.242,0.393 -17.963,0.14 -25.75,-0.513c-3.369,-0.282 -8.375,-0.703 -11.125,-0.934c-7.024,-0.59 -19.235,-0.588 -24.125,0.005c-5.276,0.64 -12.616,2.205 -15.69,3.345c-0.317,0.118 2.352,0.167 6.091,0.111c9.718,-0.144 17.201,0.387 25.85,1.834c5.571,0.932 20.963,3.059 27.113,3.747c17.284,1.932 28.253,1.349 42.285,-2.248c10.825,-2.775 21.864,-7.063 42.477,-16.501c13.842,-6.338 25.448,-9.834 36.192,-10.903c2.941,-0.293 2.941,-0.293 4.972,-1.808c2.354,-1.756 2.468,-1.611 -1.788,-2.3c-2.296,-0.372 -10.914,-0.668 -13.25,-0.456M833.5,130.987c-3.989,0.847 -9.37,3.192 -13.93,6.068l-1.555,0.981l2.992,3.973l2.992,3.974l5.001,-1.741c2.75,-0.958 7.251,-2.525 10.001,-3.483l5,-1.741l0.395,0.929c0.217,0.511 0.731,1.766 1.141,2.789c2.672,6.662 7.967,15.59 12.539,21.14c1.905,2.312 8.025,8.505 7.536,7.625c-0.115,-0.206 -1.442,-2.344 -2.95,-4.75c-7.216,-11.516 -13.384,-23.409 -16.66,-32.125c-0.822,-2.187 -1.045,-2.553 -1.783,-2.922c-2.431,-1.217 -6.942,-1.519 -10.718,-0.716M910.75,135.26c1.33,1.072 5.484,3.718 7.75,4.937c9.972,5.362 20.156,6.334 29.125,2.778c2.806,-1.112 4.682,-2.084 3.625,-1.877c-0.344,0.067 -2.706,0.256 -5.25,0.418c-12.66,0.81 -24.335,-1.097 -33.123,-5.41c-1.513,-0.743 -2.471,-1.124 -2.127,-0.847M974.75,138.78c0,0.073 0.269,0.8 0.599,1.614c0.329,0.814 0.724,2.293 0.876,3.287c1.051,6.836 5.087,10.341 11.871,10.31l1.779,-0.008l-1.634,-0.818c-4.658,-2.332 -9.021,-6.721 -12.208,-12.28c-0.706,-1.232 -1.284,-2.179 -1.284,-2.106M98.375,141.025c-12.666,1.321 -21.481,7.447 -27.74,19.277c-2.401,4.539 -3.951,8.744 -8.64,23.448c-1.98,6.208 -3.55,10.363 -5.032,13.319c-1.123,2.238 -1.271,2.172 2.287,1.012c3.351,-1.093 6.297,-3.031 8.543,-5.621c2.054,-2.368 2.651,-3.351 5.525,-9.095c11.716,-23.417 21.606,-31.913 40.127,-34.474c7.864,-1.087 17.421,-1.009 41.679,0.34c7.012,0.39 12.786,0.677 12.83,0.639c0.358,-0.315 -19.434,-4.038 -28.455,-5.352c-20.481,-2.985 -34.538,-4.179 -41.125,-3.491M294.125,142.587c-4.231,1.405 -7.364,4.863 -9.358,10.326l-0.736,2.016l3.047,-1.564c9.275,-4.761 17.813,-6.102 26.146,-4.107c1.155,0.276 2.132,0.47 2.171,0.43c0.163,-0.163 -4.214,-2.895 -6.77,-4.226c-4.391,-2.284 -6.894,-3.03 -10.5,-3.127c-2.027,-0.055 -3.324,0.027 -4,0.251M835.125,143.835c-1.17,0.387 -2.472,1.037 -3.435,1.714l-0.685,0.482l3.395,3.86c1.867,2.123 3.415,3.86 3.44,3.86c0.024,0 0.003,-0.831 -0.049,-1.845c-0.125,-2.466 0.36,-3.529 1.925,-4.221c0.928,-0.41 1.447,-0.472 2.924,-0.347c0.988,0.083 2.091,0.264 2.452,0.401c1.088,0.413 0.764,-0.131 -0.906,-1.521c-2.196,-1.829 -3.861,-2.538 -6.183,-2.635c-1.106,-0.046 -2.292,0.058 -2.88,0.253M809.14,148.375c0.832,17.56 7.319,27.93 20,31.969c3.339,1.064 8.127,1.79 7.747,1.175c-0.078,-0.127 -1.407,-1.064 -2.952,-2.082c-12.57,-8.281 -20.62,-18.838 -24.322,-31.896l-0.614,-2.167l0.142,3M879.5,151.632c-3.851,0.436 -7.324,1.001 -10.5,1.711c-2.884,0.644 -2.911,0.611 1.067,1.271c4.689,0.778 9.635,2.477 14.963,5.142c1.873,0.937 3.955,2.046 4.625,2.465l1.22,0.762l-2.5,-0.147c-1.375,-0.081 -4.131,-0.019 -6.125,0.137c-3.716,0.291 -9.977,1.206 -10.312,1.507c-0.103,0.093 0.572,1.287 1.5,2.655l1.687,2.486l2.875,1.02c4.263,1.513 9.304,4.039 12.286,6.156c0.342,0.243 0.784,0.017 2.625,-1.339c7.05,-5.194 14.561,-10.001 22.277,-14.259l1.564,-0.863l-3.629,-0.295c-7.828,-0.636 -14.531,-2.65 -23.515,-7.064c-3.437,-1.689 -3.56,-1.727 -5.375,-1.7c-1.022,0.015 -3.152,0.174 -4.733,0.353M831.795,155.25c3.138,5.147 16.858,27.207 17.065,27.436c0.217,0.24 0.724,-0.135 2.24,-1.661l1.96,-1.971l-10.187,-11.589c-5.603,-6.375 -10.473,-11.871 -10.823,-12.215l-0.636,-0.625l0.381,0.625M969,156.87c-10.34,3.316 -17.27,6.036 -24.875,9.764c-19.288,9.456 -35.315,23.082 -51.153,43.491c-1.174,1.512 -2.226,2.906 -2.339,3.097c-0.113,0.191 1.811,-1.392 4.275,-3.518c23.401,-20.185 43.584,-31.784 60.151,-34.568c0.836,-0.141 1.922,-1.195 10.342,-10.033c5.174,-5.432 9.367,-9.912 9.316,-9.956c-0.051,-0.044 -2.624,0.732 -5.717,1.724M230.875,156.539c-0.55,0.426 -2.912,2.039 -5.25,3.584c-13.404,8.857 -27.238,14.625 -41,17.094c-10.639,1.908 -22.096,1.872 -33.05,-0.104c-5.012,-0.904 -5.107,-0.915 -3.325,-0.375c2.335,0.708 8.079,1.896 12,2.483c10.039,1.504 20.775,1.34 29.999,-0.456c14.216,-2.768 28.796,-10.463 39.801,-21.006c2.205,-2.112 2.456,-2.482 0.826,-1.219M265.787,159.966c-4.46,14.154 -12.861,26.655 -24.099,35.858c-1.34,1.098 -2.437,2.083 -2.437,2.189c0,0.328 1.512,1.485 2.784,2.129c3.088,1.565 8.576,1.775 13.466,0.516c1.306,-0.336 4.005,-0.908 5.996,-1.271c18.578,-3.384 31.764,-10.28 39.624,-20.723l1.422,-1.889l1.417,0.644c2.561,1.165 6.616,2.508 9.666,3.202c9.22,2.097 12.743,3.207 23.25,7.318c3.163,1.237 6.953,2.654 8.423,3.148c12.836,4.313 25.026,5.131 41.077,2.757c4.168,-0.617 12.622,-2.258 12.861,-2.497c0.067,-0.067 -1.394,-0.032 -3.245,0.078c-5.147,0.305 -16.992,0.224 -20.241,-0.138c-10.505,-1.171 -16.475,-2.849 -25.5,-7.163c-9.498,-4.541 -14.069,-6.071 -32.034,-10.72c-16.406,-4.246 -23.57,-6.554 -29.267,-9.429c-0.789,-0.399 -1.502,-0.725 -1.584,-0.725c-0.368,0 2.218,3.316 4.242,5.44c2.399,2.518 5.647,5.083 8.612,6.801l1.845,1.069l-2.095,1.225c-3.415,1.996 -13.578,7.01 -17.324,8.547c-9.025,3.703 -17.63,5.959 -25.396,6.658c-3.228,0.29 -6.655,0.333 -8.066,0.099c-0.941,-0.156 -0.941,-0.156 1.375,-1.65c7.056,-4.554 12.097,-13.064 14.687,-24.795c0.81,-3.667 1.587,-8.443 1.462,-8.982c-0.046,-0.195 -0.459,0.842 -0.921,2.304M271.074,173.397c-2.051,11.478 -2.051,11.478 -1.5,11.952c1.827,1.572 5.637,2.307 8.64,1.668c2.013,-0.428 6.041,-2.487 8.628,-4.409c2.136,-1.587 8.908,-7.965 8.908,-8.389c0,-0.114 -0.293,-0.095 -0.652,0.041c-1.175,0.447 -6.678,1.461 -8.848,1.631c-3.871,0.303 -7.613,-0.69 -9.785,-2.596c-0.992,-0.871 -2.258,-3.092 -2.734,-4.796c-0.173,-0.619 -0.38,-2.352 -0.46,-3.853l-0.146,-2.728l-2.051,11.478M1001.109,165.93c-3.077,1.062 -7.561,3.932 -10.694,6.843l-1.29,1.198l4,3.992l4,3.991l5.375,-2.452c2.956,-1.349 5.443,-2.41 5.525,-2.36c0.083,0.051 3.623,4.871 7.868,10.712c4.245,5.841 7.745,10.593 7.778,10.559c0.075,-0.075 -12.467,-30.915 -12.751,-31.354c-0.113,-0.174 -0.788,-0.618 -1.5,-0.986c-1.098,-0.567 -1.675,-0.681 -3.795,-0.754c-2.216,-0.075 -2.729,-0.006 -4.516,0.611M345.125,168.005c0.275,0.307 1.288,1.201 2.25,1.987c14.03,11.455 36.123,16.677 67.875,16.043l3.625,-0.072l-2.875,-0.987c-7.006,-2.406 -14.683,-3.85 -29.125,-5.478c-4.95,-0.558 -10.462,-1.236 -12.25,-1.506c-11.901,-1.8 -20.514,-4.66 -27.982,-9.291c-1.202,-0.745 -1.816,-1.026 -1.518,-0.694M857.919,178.617l-2.918,4.379l2.287,3.189c3.387,4.722 13.303,17.564 13.564,17.564c0.035,0 -0.095,-0.76 -0.289,-1.687c-0.483,-2.311 -0.314,-4.136 0.459,-4.964c1.012,-1.084 2.565,-0.784 6.624,1.281c3.896,1.982 4.281,1.963 3.296,-0.171c-0.799,-1.731 -2.916,-4.573 -7.321,-9.834c-4.243,-5.067 -12.135,-13.928 -12.514,-14.051c-0.148,-0.048 -1.582,1.884 -3.187,4.293M200.75,178.049c-8.177,5.079 -16.891,8.578 -26.065,10.465c-4.739,0.975 -10.032,1.61 -19.672,2.361c-14.157,1.102 -19.668,1.939 -27.488,4.175c-3.447,0.986 -11.718,4.078 -15.693,5.869c-16.868,7.599 -29.923,21.137 -30.757,31.894c-0.082,1.066 -0.094,1.938 -0.025,1.938c0.069,0 1.068,-1.097 2.219,-2.437c3.009,-3.504 8.682,-9.257 11.709,-11.875c15.805,-13.671 33.131,-20.298 63.896,-24.44c19.757,-2.66 32.643,-7.546 41.019,-15.554c2.025,-1.936 4.095,-4.208 3.814,-4.186c-0.046,0.004 -1.377,0.81 -2.958,1.792M978.914,180.123l-1.913,2.873l14.166,19.565c7.791,10.761 14.375,19.8 14.63,20.087c0.405,0.456 2.203,1.233 2.203,0.952c0,-0.057 -5.408,-9.565 -12.017,-21.13c-11.157,-19.521 -14.542,-25.22 -14.982,-25.22c-0.096,0 -1.035,1.293 -2.087,2.873M1004.5,182.924c-0.206,0.074 -0.86,0.343 -1.452,0.597l-1.077,0.463l2.8,3.258c1.54,1.792 2.842,3.258 2.893,3.258c0.051,0 -0.305,-0.787 -0.789,-1.75c-0.485,-0.963 -0.791,-1.75 -0.68,-1.75c0.306,0 6.064,0.732 7.02,0.892l0.84,0.141l-0.839,-1.168c-1.933,-2.691 -4.324,-4.122 -6.841,-4.093c-0.825,0.009 -1.669,0.078 -1.875,0.152M437.258,186.039c3.886,3.791 12.493,11.742 12.493,11.543c0.001,-0.4 -3.576,-9.21 -3.849,-9.48c-0.218,-0.215 -8.533,-3.32 -10.151,-3.79c-0.206,-0.06 0.472,0.717 1.507,1.727M970.12,186.25c1.005,13.47 3.887,20.823 9.69,24.724c3.087,2.075 8.114,2.87 12.906,2.042c0.05,-0.009 -0.598,-0.476 -1.44,-1.038c-1.823,-1.218 -5.46,-5.045 -8.41,-8.852c-2.211,-2.853 -8.437,-11.986 -10.994,-16.125c-0.807,-1.306 -1.567,-2.488 -1.688,-2.625c-0.13,-0.146 -0.156,0.632 -0.063,1.875M318.841,188.42c-1.269,3.676 -2.495,5.729 -4.841,8.101c-2.862,2.895 -6.32,4.554 -10.945,5.254l-2.07,0.313l-1.422,2.879c-3.993,8.088 -9.35,13.91 -15.767,17.136l-1.829,0.919l0.15,1.301c0.121,1.052 1.883,20.267 1.883,20.537c0,0.042 1.603,1.37 3.563,2.951c3.583,2.891 8.958,7.731 11.35,10.222c1.175,1.224 1.584,2.022 4.712,9.19l3.424,7.849l-7.462,7.488l-7.462,7.488l2.75,-1.678c6.451,-3.936 8.748,-5.841 22.75,-18.865c17.774,-16.532 23.578,-21.485 31.087,-26.533c8.239,-5.538 14.522,-7.453 18.857,-5.749l1.445,0.568l4.555,-3.448c14.426,-10.919 26.736,-20.473 38.748,-30.072l8.942,-7.146l-2.317,-0.203c-2.785,-0.245 -14.827,-0.042 -19.192,0.323c-7.864,0.657 -14.063,1.475 -19.875,2.62c-2.382,0.469 -4.452,0.682 -7.75,0.797c-8.361,0.291 -15.723,-0.901 -24.375,-3.948c-12.115,-4.266 -17.03,-5.798 -24.75,-7.712c-1.719,-0.426 -3.322,-0.834 -3.564,-0.906c-0.279,-0.083 -0.496,0.034 -0.595,0.324M996.299,190.5c3.174,5.684 5.751,9.591 12.762,19.351l8.064,11.226l1.572,0.579l1.572,0.579l-3.129,-4.591c-3.548,-5.206 -3.546,-4.63 -0.015,-5.145c2.792,-0.407 2.785,-0.404 2.221,-1.04c-0.259,-0.292 -5.028,-4.751 -10.596,-9.907c-5.569,-5.156 -10.789,-10.005 -11.602,-10.775l-1.477,-1.4l0.628,1.125M298.875,191.647c-9.333,7.391 -21.058,12.66 -33.089,14.87c-1.439,0.264 -2.658,0.522 -2.708,0.573c-0.143,0.143 2.797,2.8 4.058,3.668c5.938,4.085 13.155,3.924 21.795,-0.487c1.07,-0.546 2.395,-1.28 2.945,-1.631l1,-0.638l-1,0.133c-2.084,0.277 -14.433,1.616 -14.832,1.608c-0.23,-0.005 0.707,-0.38 2.082,-0.835c5.699,-1.884 9.568,-4.32 14.128,-8.894c1.721,-1.726 3.858,-4.181 4.75,-5.456c1.615,-2.309 2.877,-4.312 2.71,-4.301c-0.049,0.003 -0.876,0.629 -1.838,1.391M849.125,194.791c-0.797,0.44 -1.889,1.526 -2.272,2.259c-0.422,0.808 -0.465,3.015 -0.072,3.779c0.874,1.7 2.407,2.671 4.22,2.671c1.44,0 2.326,-0.382 3.282,-1.415c0.977,-1.056 1.218,-1.666 1.218,-3.085c0,-1.793 -0.926,-3.299 -2.55,-4.147c-0.798,-0.417 -3.114,-0.454 -3.825,-0.062M241.5,204.352c0,0.124 5.259,4.113 7.5,5.689c3.175,2.233 7.176,4.571 10.875,6.356c6.269,3.024 10.671,4.26 16,4.492l3,0.131l-6.5,-3.297c-9.837,-4.988 -17.746,-8.543 -26.361,-11.85c-4.198,-1.611 -4.514,-1.717 -4.514,-1.521M857.191,206.294c-0.493,0.396 -1.517,1.033 -2.276,1.415c-0.938,0.473 -1.317,0.794 -1.187,1.005c0.17,0.275 14.347,4.019 15.266,4.031c0.202,0.003 -0.451,-0.388 -1.452,-0.867c-2.218,-1.063 -4.75,-2.68 -7.435,-4.749l-2.019,-1.555l-0.897,0.72M123.75,211.999c-5.874,1.983 -11.818,5.449 -16.271,9.49c-4.995,4.532 -9.929,11.867 -13.631,20.262c-1.248,2.831 -5.828,14.104 -5.757,14.174c0.03,0.03 0.95,-0.167 2.045,-0.438c2.283,-0.566 5.438,-2.005 7.541,-3.441c3.714,-2.535 7.696,-7.875 9.075,-12.17c2.847,-8.866 8.231,-17.08 16.76,-25.562c1.831,-1.822 3.281,-3.306 3.222,-3.298c-0.059,0.008 -1.402,0.451 -2.983,0.984M846.1,214.1c-1.129,1.129 -1.187,2.514 -0.155,3.67c0.65,0.728 1.226,0.913 8.938,2.877c42.765,10.89 79.12,17.776 106.743,20.217c13.851,1.224 27.886,1.225 37.5,0.002c3.074,-0.391 8.725,-1.475 9.78,-1.876c0.59,-0.224 0.59,-0.224 -0.029,-1.136c-0.594,-0.875 -1.117,-2.314 -1.129,-3.102c-0.014,-1.027 -0.316,-1.065 -3.275,-0.415c-9.896,2.177 -25.209,2.548 -42.347,1.025c-26.599,-2.363 -59.547,-8.578 -102.698,-19.372c-6.022,-1.506 -11.292,-2.739 -11.712,-2.739c-0.536,0 -1.018,0.254 -1.614,0.85M653.332,215.334c-0.78,1.508 -9.548,4.833 -16.001,6.067c-2.917,0.558 -4.196,0.666 -8.206,0.692c-2.612,0.017 -5.369,-0.049 -6.125,-0.148l-1.375,-0.179l1.599,0.627c3.698,1.449 8.846,2.458 14.608,2.864c4.88,0.344 13.235,-0.062 18.317,-0.89c0.655,-0.107 0.823,-0.288 1.091,-1.185c1.026,-3.426 4.301,-5.996 8.094,-6.35c2.226,-0.208 4.077,0.379 6.604,2.094l2.063,1.4l1.853,-0.538c1.019,-0.296 2.037,-0.538 2.262,-0.538c0.742,0 1.869,0.746 2.255,1.492c0.534,1.033 0.473,1.8 -0.225,2.829c-0.456,0.672 -0.524,0.922 -0.274,1.018c0.383,0.147 2.405,-1.909 5.25,-5.339l1.971,-2.375l-2.734,-0.207c-1.504,-0.113 -9.016,-0.622 -16.695,-1.13l-13.961,-0.923l-0.371,0.719M786.429,216.753c-3.133,0.237 -5.744,0.479 -5.803,0.538c-0.156,0.155 1.69,6.429 2.709,9.209c1.663,4.537 4.567,10.698 6.637,14.079c0.536,0.876 1.165,1.96 1.397,2.41l0.423,0.817l-1.017,-0.571c-2.016,-1.133 -5.268,-3.775 -7.237,-5.879c-4.451,-4.757 -7.246,-10.346 -8.599,-17.195l-0.537,-2.716l-1.889,0.15c-8.871,0.707 -50.233,0.82 -64.639,0.177c-3.025,-0.135 -7.3,-0.318 -9.5,-0.407l-4,-0.161l-2.311,1.817c-1.271,1 -2.284,1.843 -2.25,1.874c0.034,0.031 1.917,0.186 4.186,0.344c9.598,0.668 16.294,1.715 25.125,3.927c16.278,4.078 33.07,11.542 50.918,22.634l3.418,2.124l3.582,0.156c6.123,0.268 11.871,1.345 18.322,3.436c2.058,0.667 3.774,1.18 3.813,1.141c0.039,-0.04 -0.265,-1.661 -0.677,-3.603c-1.917,-9.046 -3.788,-20.348 -4.746,-28.677c-0.681,-5.918 -0.724,-6.133 -1.221,-6.089c-0.226,0.02 -2.973,0.23 -6.106,0.467M231.783,220.938c-6.101,3.703 -12.783,8.795 -24.534,18.697c-13.901,11.714 -20.851,16.385 -29.249,19.655l-1.875,0.73l3.125,-0.122c7.223,-0.282 13.578,-2.437 20.809,-7.056c4.801,-3.067 8.156,-6.022 14.155,-12.466c2.56,-2.75 8.246,-8.628 12.637,-13.062c4.39,-4.434 7.922,-8.062 7.847,-8.062c-0.074,0 -1.386,0.76 -2.915,1.688M238.854,224.688c-13.695,15.378 -25.603,26.436 -32.324,30.016c-1.114,0.593 -3.067,1.415 -4.34,1.827c-5.939,1.919 -11.267,6.047 -17.789,13.782c-0.667,0.791 -1.145,1.438 -1.063,1.438c0.739,0 37.325,-22.558 40.912,-25.225c5.778,-4.297 11.086,-10.788 15.013,-18.36c1.748,-3.37 3.569,-7.417 3.409,-7.576c-0.049,-0.049 -1.767,1.795 -3.818,4.098M685,223.896c-1.444,0.881 -2.784,1.692 -2.979,1.804c-0.252,0.145 6.764,5.338 24.247,17.948l24.601,17.745l4.51,-2.043c11.168,-5.059 20.717,-7.907 30.121,-8.983c1.994,-0.228 3.649,-0.437 3.678,-0.465c0.135,-0.128 -31.933,-11.299 -47.082,-16.402c-12.282,-4.137 -34.063,-11.264 -34.313,-11.228c-0.087,0.012 -1.338,0.743 -2.782,1.623M664.342,222.98c-0.431,0.263 -0.964,0.736 -1.186,1.052c-0.4,0.571 -0.394,0.577 1.23,1.124c3.302,1.112 5.377,3.619 5.771,6.973l0.154,1.308l26.462,19.085l26.462,19.085l-3.43,1.815c-1.887,0.998 -7.494,3.855 -12.46,6.35l-9.03,4.535l0.829,1.259c0.456,0.692 1.086,2.086 1.4,3.097c0.314,1.011 0.685,1.838 0.826,1.837c0.264,-0.002 6.669,-3.199 26.63,-13.292c14.173,-7.167 19.16,-9.329 27.015,-11.712c6.987,-2.12 12.635,-2.874 20.058,-2.678c8.812,0.232 15.849,1.992 25.123,6.284c3.293,1.524 4.223,1.676 5.494,0.901c1.749,-1.066 2.302,-3.185 1.248,-4.777c-1.013,-1.53 -8.869,-5.03 -15.687,-6.99c-6.251,-1.797 -11.354,-2.521 -17.875,-2.538c-12.111,-0.031 -23.629,3.089 -39.668,10.748l-3.653,1.744l-0.715,-0.688c-0.673,-0.649 -57.41,-41.648 -60.796,-43.933c-1.799,-1.214 -2.918,-1.37 -4.201,-0.588M248.851,228.563c-13.295,14.487 -30.654,30.868 -45.226,42.678c-4.494,3.642 -4.494,3.642 -3.05,3.028c2.165,-0.922 8.532,-4.471 14.999,-8.36c4.525,-2.721 7.28,-4.572 9.565,-6.428c12.974,-10.53 21.037,-19.711 25.452,-28.981c1.139,-2.391 2.552,-6.25 2.289,-6.25c-0.039,0 -1.852,1.941 -4.029,4.313M841.951,227.451c-2.846,1.746 -5.18,3.253 -5.187,3.349c-0.007,0.096 8.452,7.059 18.799,15.472c10.347,8.414 19.263,15.725 19.813,16.247l1,0.949l4,-0.989c17.639,-4.363 32.419,-4.18 46.121,0.572c5.318,1.844 12.351,5.503 17.553,9.131l1.925,1.342l-0.486,-1.752c-0.463,-1.672 -0.468,-1.917 -0.112,-5.324c0.608,-5.82 1.368,-11.511 2.221,-16.633l0.801,-4.811l-0.762,-0.116c-4.188,-0.636 -13.939,-1.92 -14.014,-1.845c-0.053,0.053 -0.662,2.23 -1.354,4.839l-1.259,4.743l0.12,-2.562c0.066,-1.41 0.183,-3.663 0.261,-5.008l0.141,-2.446l-7.689,-1.332c-4.229,-0.732 -12.308,-2.259 -17.954,-3.393c-5.645,-1.134 -10.29,-2.043 -10.322,-2.02c-0.031,0.023 1.206,0.526 2.75,1.117c9.291,3.56 17.563,8.744 24.153,15.14c3.598,3.491 8.781,9.642 8.109,9.623c-0.113,-0.003 -1.498,-0.686 -3.08,-1.518c-10.024,-5.271 -23.159,-10.177 -33.75,-12.606c-4.924,-1.129 -14.146,-2.587 -16.562,-2.618c-0.103,-0.001 -0.187,-3.015 -0.187,-6.696v-6.694l-3.062,-0.698c-2.911,-0.664 -25.868,-6.325 -26.509,-6.536c-0.167,-0.055 -2.632,1.328 -5.478,3.074M258.741,228.053c-7.881,18.902 -17.21,37.915 -26.882,54.783l-1.6,2.79l2.897,-3c3.45,-3.572 8.188,-9.401 11.064,-13.611c7.951,-11.638 12.695,-23.058 14.754,-35.514c0.504,-3.051 1.048,-7.803 0.91,-7.947c-0.038,-0.04 -0.552,1.085 -1.142,2.5M821.552,228.998c-1.426,0.648 -2.26,2.339 -1.839,3.73c0.149,0.494 3.678,9.644 7.842,20.335l7.571,19.438l1.625,0.004c1.782,0.004 4.359,0.531 5.511,1.127l0.736,0.381l-0.498,-1.318c-0.273,-0.725 -3.13,-8.068 -6.347,-16.318c-3.217,-8.25 -5.815,-15.038 -5.771,-15.084c0.099,-0.106 37.119,30.017 37.119,30.204c0,0.076 -0.591,0.344 -1.312,0.596c-2.338,0.816 -15.855,5.892 -17.03,6.395l-1.14,0.489l0.509,1.15c0.28,0.633 0.638,2.101 0.797,3.262c0.159,1.162 0.348,2.112 0.422,2.112c0.073,0 2.495,-0.911 5.382,-2.024c24.945,-9.621 37.284,-12.575 50.749,-12.151c12.495,0.394 23.13,4.274 33.611,12.264c2.452,1.869 3.422,2.135 4.974,1.365c0.947,-0.471 1.253,-0.797 1.642,-1.75c0.457,-1.12 0.459,-1.221 0.052,-2.288c-0.35,-0.917 -0.836,-1.428 -2.727,-2.865c-10.022,-7.618 -20.692,-11.998 -32.426,-13.31c-3.323,-0.371 -11.037,-0.375 -14.625,-0.007c-5.784,0.594 -15.159,2.544 -20.937,4.355c-1.937,0.607 -1.937,0.607 -1.937,0.062c0,-1.712 -0.411,-2.077 -22.948,-20.398c-21.568,-17.532 -23.12,-18.704 -24.038,-18.137c-0.124,0.077 -0.457,-0.187 -0.741,-0.585c-0.473,-0.664 -2.101,-1.539 -2.84,-1.526c-0.169,0.003 -0.79,0.225 -1.381,0.492M1014.993,229.063c-1.798,0.908 -2.756,2.828 -2.389,4.785c0.365,1.945 2.421,3.653 4.397,3.653c1.976,0 4.032,-1.708 4.397,-3.653c0.5,-2.663 -1.707,-5.347 -4.397,-5.347c-0.492,0 -1.395,0.253 -2.008,0.563M274.641,232.938c-5.167,11.25 -16.162,32.219 -26.415,50.375c-1.611,2.853 -2.844,5.188 -2.739,5.188c0.212,0 5.493,-5.588 8.034,-8.5c12.347,-14.152 20.098,-30.135 21.944,-45.25c0.415,-3.393 0.53,-4.5 0.468,-4.5c-0.032,0 -0.613,1.209 -1.292,2.688M667.837,238.655c-1.25,1.302 -3.089,2.345 -4.134,2.345c-0.309,0 -0.454,0.122 -0.374,0.313c0.073,0.172 0.995,2.225 2.05,4.563c1.054,2.338 4.899,10.944 8.544,19.125c3.645,8.181 6.668,14.918 6.719,14.971c0.051,0.053 0.855,-0.146 1.788,-0.443c0.932,-0.297 2.493,-0.622 3.467,-0.721l1.772,-0.182l-3.22,-7.25c-9.312,-20.966 -15.041,-33.767 -15.174,-33.906c-0.082,-0.086 -0.729,0.448 -1.438,1.186M646.375,243.187c-10.032,4.089 -21.07,6.657 -33.625,7.822c-5.591,0.519 -21.638,0.576 -34.125,0.121c-28.705,-1.045 -41.58,-0.266 -55.813,3.382c-11.948,3.061 -24.96,9.039 -33.298,15.298c-16.123,12.102 -26.096,36.928 -29.533,73.51c-0.165,1.757 -0.243,3.252 -0.173,3.322c0.07,0.07 5.739,-1.123 12.597,-2.65c82.976,-18.48 147.449,-36.084 193.345,-52.792c3.781,-1.377 7.082,-2.612 7.334,-2.746c0.252,-0.134 0.631,-0.656 0.841,-1.161c0.211,-0.505 0.769,-1.5 1.241,-2.212l0.858,-1.294l-7.614,-17.081c-4.187,-9.394 -8.399,-18.825 -9.358,-20.956l-1.745,-3.875l-3.841,-0.006l-3.841,-0.007l-3.25,1.325M814.521,244.517c-1.707,1.109 -4.726,3.146 -6.708,4.526c-3.054,2.127 -3.585,2.591 -3.481,3.046c0.067,0.295 0.368,1.636 0.667,2.981l0.545,2.445l1.788,0.884c3.201,1.582 4.421,2.901 5.428,5.872c1.265,3.73 -0.351,8.274 -3.73,10.485c-0.582,0.381 -0.582,0.381 -0.307,3.889c0.152,1.929 0.276,4.536 0.276,5.792c0,1.256 0.085,2.334 0.188,2.396c0.446,0.267 14.938,-4.107 15.459,-4.666c0.15,-0.16 0.401,-0.75 0.56,-1.311c0.431,-1.524 2.043,-3.854 3.63,-5.246c0.774,-0.679 1.409,-1.317 1.411,-1.417c0.002,-0.145 -10.207,-26.483 -11.874,-30.631c-0.235,-0.584 -0.499,-1.062 -0.587,-1.062c-0.088,0 -1.558,0.907 -3.265,2.017M357.875,247.26c-3.439,1.15 -9.296,3.93 -13.125,6.231c-5.735,3.446 -11.199,7.384 -22.875,16.485c-18.741,14.608 -28.197,20.674 -38.553,24.728c-3.1,1.214 -4.435,1.648 -11.572,3.763c-13.68,4.055 -21.62,4.865 -51.75,5.28c-22.683,0.313 -29.903,0.7 -39.984,2.146c-28.565,4.096 -47.667,16.188 -60.74,38.449c-1.418,2.415 -4.194,7.864 -5.155,10.118c-0.717,1.683 -0.695,1.65 1.988,-2.889c14.029,-23.736 31.391,-37.317 54.267,-42.445c8.157,-1.829 16.576,-2.517 28.125,-2.298c7.767,0.147 10.474,0.306 26,1.531c12.828,1.012 17.558,1.207 25.986,1.075c11.761,-0.185 14.948,-0.694 29.336,-4.685c10.991,-3.049 22.586,-9.812 35.803,-20.884c4.442,-3.721 7.269,-6.238 16,-14.241c15.248,-13.978 20.698,-18.37 27.375,-22.062c1.306,-0.722 2.262,-1.311 2.125,-1.309c-0.137,0.002 -1.6,0.455 -3.25,1.007M680.276,247.909c0.055,0.141 3.244,7.313 7.087,15.938c6.88,15.443 6.997,15.68 7.625,15.53c0.351,-0.084 4.384,-2.022 8.962,-4.307c6.698,-3.343 8.26,-4.215 8,-4.465c-0.268,-0.257 -24.252,-17.596 -30.048,-21.723c-0.948,-0.675 -1.679,-1.113 -1.625,-0.972M654.758,251.92c-4.387,6.672 -12.825,11.641 -23.637,13.918c-10.319,2.173 -21.858,2.334 -39.371,0.547c-1.914,-0.195 6.919,1.542 11.264,2.216c18.402,2.852 32.085,2.282 40.824,-1.701c5.524,-2.517 9.266,-6.51 11.045,-11.783c0.51,-1.512 1.169,-4.628 1.015,-4.797c-0.028,-0.031 -0.541,0.69 -1.14,1.601M842.056,257.5c1.528,4.084 6.029,15.431 6.183,15.586c0.115,0.116 2.255,-0.572 4.755,-1.529l4.547,-1.74l-7.333,-5.95c-4.033,-3.272 -7.548,-6.128 -7.812,-6.346c-0.408,-0.337 -0.459,-0.34 -0.339,-0.021M537.717,257.757c-29.787,2.499 -51.412,18.704 -62.048,46.493c-3.434,8.972 -5.412,18.365 -6.529,31l-0.144,1.625l1.775,-3.125c7.522,-13.238 17.695,-25.086 30.508,-35.533c1.702,-1.387 3.207,-2.639 3.344,-2.781c0.244,-0.253 -3.988,2.6 -11.485,7.742c-2.054,1.409 -3.772,2.524 -3.818,2.478c-0.16,-0.16 1.897,-4.381 3.322,-6.817c11.784,-20.143 31.158,-31.109 60.23,-34.091c7.651,-0.785 20.873,-0.789 29.25,-0.009c1.237,0.115 2.29,0.172 2.338,0.126c0.126,-0.119 -6.475,-2.187 -10.338,-3.24c-5.706,-1.555 -13.198,-2.947 -19.5,-3.622c-3.435,-0.368 -13.674,-0.517 -16.908,-0.245M286.058,258.756c-4.275,0.88 -10.049,6.87 -15.537,16.119c-2.282,3.846 -4.247,7.554 -3.456,6.519c8.612,-11.248 14.96,-16.038 22.338,-16.851c1.83,-0.202 4.955,-0.031 6.106,0.335c0.475,0.151 0.473,0.12 -0.06,-0.782c-0.305,-0.517 -1.215,-1.646 -2.023,-2.51c-2.25,-2.406 -4.755,-3.368 -7.368,-2.83M345.336,269.44c-18.746,18.668 -37.022,43.993 -55.922,77.49l-3.416,6.054l2.438,4.383c1.341,2.41 2.494,4.382 2.563,4.382c0.069,0 0.656,-1.041 1.305,-2.312c11.679,-22.88 32.029,-56.356 52.537,-86.423c6.087,-8.924 5.981,-8.764 5.819,-8.764c-0.062,0 -2.459,2.335 -5.325,5.19M769.375,268.516c-6.748,0.525 -14.003,2.485 -23.125,6.247c-2.131,0.879 -8.544,3.953 -14.25,6.831c-17.28,8.715 -29.606,14.901 -29.858,14.985c-0.131,0.044 4.358,10.591 9.975,23.438c5.617,12.847 10.63,24.315 11.139,25.484l0.926,2.125l6.096,0.168c5.718,0.158 7.723,0.313 17.846,1.378c7.543,0.794 16.934,0.57 24.437,-0.582c2.36,-0.362 2.562,-0.354 6.375,0.265c9.461,1.536 17.648,2.231 26.063,2.213c11.7,-0.026 19.871,-1.453 27.027,-4.721c1.321,-0.603 2.614,-1.096 2.875,-1.095c0.26,0.001 3.961,1.189 8.223,2.64c14.699,5.005 25.674,8.302 36.894,11.082c6.253,1.55 8.375,2.285 13.292,4.606c17.071,8.057 30.726,21.065 38.072,36.268c2.865,5.929 5.384,9.113 8.816,11.144c1.011,0.598 1.973,1.37 2.156,1.731c0.183,0.359 0.817,2.93 1.41,5.714c0.593,2.784 1.155,5.185 1.248,5.337c0.164,0.265 16.067,-3.85 16.573,-4.288c0.117,-0.101 -0.344,-0.899 -1.024,-1.772c-1.67,-2.147 -3.266,-4.555 -7.461,-11.259c-1.952,-3.119 -4.18,-6.51 -4.952,-7.536c-1.684,-2.238 -4.196,-4.638 -5.831,-5.573c-0.656,-0.375 -2.431,-1.525 -3.943,-2.556c-11.635,-7.928 -22.849,-19.02 -30.527,-30.194c-6.405,-9.322 -13.759,-14.744 -25.029,-18.455c-1.587,-0.522 -2.642,-1.107 -4.625,-2.56c-14.416,-10.568 -24.94,-15.545 -31.686,-14.983c-1.857,0.155 -1.985,0.123 -24,-5.876c-12.173,-3.317 -22.441,-6.188 -22.817,-6.38c-0.763,-0.39 -1.442,-1.517 -1.441,-2.391c0,-0.316 0.45,-1.306 1.001,-2.2c2.709,-4.397 4.022,-9.663 4.393,-17.625c0.145,-3.12 -0.223,-12.361 -0.534,-13.4c-0.069,-0.23 -0.891,-0.668 -1.928,-1.027c-0.994,-0.345 -3.097,-1.218 -4.673,-1.941c-3.815,-1.75 -9.418,-3.592 -13.26,-4.36c-2.775,-0.555 -9.06,-1.204 -10.75,-1.111c-0.344,0.019 -1.75,0.122 -3.125,0.229M458.5,274.166c-6.24,0.611 -9.202,1.13 -13.476,2.357c-6.625,1.902 -13.332,5.404 -18.649,9.738c-2.354,1.919 -7.733,7.497 -9.125,9.464c-7.99,11.286 -13.883,16.917 -21.875,20.9c-7.653,3.814 -14.077,4.864 -27.25,4.453c-11.322,-0.353 -15.07,0.078 -19.156,2.204c-2.289,1.191 -4.036,2.607 -3.469,2.811c0.836,0.301 8.607,1.923 12,2.505c14.859,2.548 25.775,2.469 34.49,-0.251c5.505,-1.718 10.044,-4.432 14.314,-8.557c3.406,-3.29 5.039,-5.228 10.571,-12.539c5.891,-7.786 8.357,-10.685 12.661,-14.878c7.975,-7.771 16.919,-13.224 28.34,-17.28c2.813,-0.999 2.916,-1.151 0.625,-0.926M554.956,278.614c-9.448,14.279 -21.237,27.096 -33.956,36.917c-7.658,5.913 -18.608,12.304 -27.383,15.982c-1.72,0.721 -3.096,1.341 -3.06,1.378c0.037,0.037 1.474,-0.081 3.192,-0.263c13.978,-1.478 25.83,-6.251 36.125,-14.549c3.132,-2.524 8.614,-8.158 11.279,-11.591c5.053,-6.508 9.347,-13.961 13.065,-22.671c1.509,-3.536 3.612,-9.084 3.481,-9.182c-0.041,-0.03 -1.275,1.76 -2.743,3.978M565.898,276.75c-0.087,0.344 -1.442,7.038 -3.01,14.875c-2.852,14.25 -2.852,14.25 -2.31,14.671c0.836,0.65 5.077,2.695 7.219,3.482c8.233,3.023 19.031,3.622 30.578,1.698c13.317,-2.219 28.492,-7.675 46.375,-16.671c6.101,-3.07 8.584,-4.461 6.125,-3.433c-14.987,6.265 -27.83,9.856 -38.975,10.897c-4.014,0.375 -13.294,0.161 -16.731,-0.385c-6.567,-1.044 -14.956,-3.455 -19.271,-5.538c-1.048,-0.506 -0.49,0.637 -9.562,-19.596l-0.28,-0.625l-0.159,0.625M909.25,276.593c0,0.068 0.935,0.688 2.078,1.378c4.73,2.857 10.388,7.655 13.211,11.202c0.7,0.879 1.23,1.636 1.179,1.681c-0.111,0.098 -8.342,-2.549 -14.468,-4.652c-5.124,-1.759 -14.014,-5.122 -18.604,-7.037l-3.23,-1.348l-2.145,0.466c-3.385,0.735 -9.226,2.374 -13.356,3.748c-3.427,1.141 -19.15,6.916 -19.388,7.122c-0.054,0.047 0.058,0.488 0.25,0.98c0.323,0.828 0.511,0.949 2.542,1.629c3.393,1.136 5.399,2.279 8.807,5.02c1.939,1.56 5.381,5.234 6.722,7.175c1.474,2.133 4.274,15.809 5.394,26.346c0.142,1.335 0.258,2.487 0.258,2.56c0,0.073 1.077,0.929 2.394,1.901c2.028,1.498 2.84,1.921 5.313,2.767c7.221,2.471 14.04,6.58 19.25,11.599l3.205,3.088l3.356,-0.236c15.306,-1.076 37.469,-6.56 60.462,-14.96c1.158,-0.423 2.161,-0.714 2.227,-0.648c0.203,0.203 -0.94,4.093 -2.013,6.849c-1.264,3.249 -3.38,7.398 -5.426,10.643c-3.083,4.89 -8.415,11.582 -9.84,12.351c-2.158,1.165 -4.578,2.984 -5.467,4.109c-1.294,1.637 -1.9,2.876 -3.202,6.547c-1.43,4.032 -2.231,5.38 -4.644,7.809l-2.045,2.059l1.152,0.716c0.634,0.394 1.555,0.956 2.048,1.248l0.896,0.531l1.854,-1.298c1.019,-0.714 2.994,-2.427 4.388,-3.808c4.813,-4.765 7.354,-9.833 8.366,-16.685c0.341,-2.305 0.35,-2.295 1.129,1.176c0.528,2.35 0.524,6.788 -0.006,8.86c-0.894,3.489 -3.012,6.541 -6.148,8.857c-1.442,1.066 -5.449,3.133 -7.082,3.654l-0.956,0.305l1.941,2.037c1.068,1.12 2.178,2.292 2.467,2.605c0.526,0.568 0.526,0.568 4.515,-1.583c5.148,-2.776 5.429,-2.948 7.391,-4.509c3.038,-2.418 3.868,-4.243 4.971,-10.923c0.415,-2.514 0.986,-5.411 1.268,-6.437c0.282,-1.026 3.221,-9.094 6.529,-17.93l6.016,-16.064l0.907,0.539c8.054,4.784 16.186,11.193 24.064,18.964l3.674,3.625l9.772,15.687c5.375,8.627 9.772,15.912 9.772,16.188c0,0.494 0.16,0.501 12.245,0.501h12.245l-1.501,-2.286c-3.219,-4.902 -5.244,-9.263 -8.226,-17.714c-3.219,-9.121 -5.682,-13.395 -9.325,-16.18c-0.86,-0.657 -7.39,-6.989 -14.511,-14.07c-11.555,-11.49 -13.086,-13.103 -14.227,-15c-7.62,-12.661 -17.104,-18.169 -28.199,-16.379c-3.539,0.571 -13.984,0.79 -18.913,0.396c-5.497,-0.44 -14.101,-1.633 -18.375,-2.548l-1.163,-0.249l1.246,-2.641c2.167,-4.594 3.96,-10.663 4.583,-15.513l0.168,-1.309l-0.961,0.419c-0.638,0.278 -1.675,0.424 -3.086,0.434c-2.625,0.018 -3.404,-0.313 -6.912,-2.944c-7.052,-5.288 -14.081,-8.573 -21.458,-10.028c-3.504,-0.691 -5.38,-0.968 -5.38,-0.794M834.304,278.034c-2.708,1.041 -4.803,4.08 -4.803,6.966c0,3.948 3.552,7.5 7.5,7.5c2.932,0 5.941,-2.102 6.979,-4.875c2.242,-5.993 -3.703,-11.887 -9.675,-9.591M784.185,279.25c0.105,0.619 0.186,3.825 0.181,7.125c-0.01,7.022 -0.309,9.148 -2.015,14.352c-1.638,4.996 -3.745,8.57 -7.195,12.21c-0.946,0.997 -1.658,1.813 -1.582,1.813c0.431,0 4.597,-1.927 6.302,-2.915c5.508,-3.192 8.785,-7.066 10.003,-11.827c0.801,-3.13 0.452,-7.77 -0.889,-11.815c-0.629,-1.898 -3.103,-7.093 -4.2,-8.819l-0.795,-1.25l0.19,1.125M323.875,284.916c-8.299,7.645 -19.413,15.886 -28.623,21.223c-14.049,8.142 -29.304,12.79 -42.252,12.875l-2.875,0.019l2.375,0.884c9.868,3.672 20.113,4.048 29.375,1.077c15.522,-4.979 27.969,-14.283 38.125,-28.496c2.01,-2.812 5.86,-8.978 5.7,-9.125c-0.041,-0.038 -0.862,0.657 -1.825,1.544M684.325,284.7c-2.498,0.893 -4.267,2.522 -5.39,4.967c-0.843,1.834 -0.794,4.958 0.108,6.881c0.851,1.817 2.592,3.557 4.409,4.409c1.193,0.559 1.769,0.668 3.549,0.668c2.596,0 4.352,-0.714 6.131,-2.493c1.779,-1.78 2.494,-3.535 2.494,-6.132c0,-1.781 -0.108,-2.356 -0.668,-3.549c-1.879,-4.009 -6.69,-6.159 -10.632,-4.751M741.125,287.514c-3.575,0.246 -6.837,0.459 -7.25,0.474c-0.561,0.02 -0.056,0.301 2.011,1.116c6.667,2.631 12.558,6.091 17.67,10.379c2.7,2.264 6.201,6.002 8.036,8.579c0.661,0.928 1.232,1.688 1.268,1.688c0.036,0 -0.089,-0.899 -0.279,-1.999c-0.726,-4.203 -2.826,-9.278 -5.239,-12.659c-2.664,-3.733 -7.58,-8.127 -9.015,-8.059c-0.386,0.019 -3.627,0.235 -7.202,0.481M821.625,288.646c-2.152,0.743 -8.16,2.486 -11.548,3.349c-0.991,0.252 -1.055,0.324 -1.174,1.323c-0.069,0.581 -0.244,2.013 -0.39,3.182c-0.408,3.28 -0.65,3.033 2.299,2.338c3.512,-0.828 8.818,-2.363 13.361,-3.865l3.798,-1.255l-0.872,-1.142c-1.056,-1.383 -1.588,-2.376 -1.982,-3.7c-0.164,-0.55 -0.454,-1.021 -0.645,-1.046c-0.191,-0.026 -1.473,0.342 -2.848,0.818M848.125,296.162c-2.967,0.344 -5.172,0.85 -10.347,2.375c-7.69,2.265 -17.36,4.649 -25.114,6.192c-3.416,0.68 -6.274,1.299 -6.351,1.376c-0.077,0.077 -0.345,0.596 -0.594,1.154c-0.337,0.753 -0.375,1.042 -0.149,1.123c0.82,0.294 28.845,7.869 29.113,7.869c0.17,0 2.664,-1.125 5.543,-2.5c2.879,-1.375 5.508,-2.5 5.842,-2.5c1.421,0 3.782,2.585 6.048,6.621c1.123,2.002 1.166,2.042 2.451,2.365c3.298,0.827 10.134,4.005 15.246,7.089c3.143,1.896 2.94,2.161 2.178,-2.851c-0.719,-4.731 -1.645,-9.512 -2.658,-13.715c-0.871,-3.616 -0.871,-3.616 -2.643,-5.704c-5.551,-6.539 -12.044,-9.649 -18.565,-8.893M696.448,303.59c-0.785,0.725 -2.057,1.636 -2.826,2.025c-0.769,0.389 -1.347,0.832 -1.285,0.983c0.976,2.382 19.841,45.414 20.341,46.398c0.816,1.607 1.998,2.504 3.296,2.502c1.762,-0.002 3.522,-1.721 3.524,-3.441c0.001,-0.524 -2.762,-7.146 -7.718,-18.5c-4.245,-9.726 -9.055,-20.747 -10.687,-24.492c-1.633,-3.745 -3.025,-6.805 -3.093,-6.801c-0.069,0.004 -0.767,0.6 -1.552,1.325M334.048,307.916c-12.356,20.877 -19.967,39.832 -23.173,57.709c-0.321,1.788 -0.53,3.303 -0.465,3.368c0.42,0.421 1.942,-1.322 5.502,-6.295l4.057,-5.668l2.502,-8.202c2.771,-9.085 7.601,-24.389 11.621,-36.823c1.444,-4.466 2.586,-8.161 2.537,-8.209c-0.049,-0.049 -1.21,1.805 -2.58,4.12M710.651,308.063c19.054,27.645 39.057,39.415 59.974,35.291c1.83,-0.361 4.625,-1.076 4.625,-1.184c0,-0.025 -2.109,-0.009 -4.687,0.035c-10.413,0.178 -19.064,-1.818 -28.598,-6.599c-10.896,-5.464 -21.714,-15.159 -31.302,-28.053c-0.942,-1.267 -1.766,-2.303 -1.831,-2.303c-0.065,0 0.754,1.266 1.82,2.813M679.224,305.925c-4.387,1.863 -26.684,9.548 -39.849,13.734c-12.533,3.985 -34.586,10.501 -47.319,13.981c-0.863,0.236 -1.533,0.465 -1.489,0.509c0.254,0.254 15.238,2.785 22.683,3.832c21.436,3.013 41.08,3.249 54.607,0.655c1.091,-0.209 2.024,-0.339 2.074,-0.288c0.143,0.143 -4.038,1.844 -6.839,2.781c-8.304,2.779 -16.094,3.949 -26.342,3.953c-14.278,0.007 -28.649,-2.761 -45.5,-8.763l-3.875,-1.38l-1.875,0.501c-3.653,0.976 -23.636,6.241 -24.375,6.422c-0.668,0.163 -0.34,0.333 3,1.55c13.565,4.945 29.111,8.885 44.125,11.183c19.191,2.938 40.029,3.297 60.25,1.037c3.932,-0.44 36.27,-5.321 36.452,-5.502c0.067,-0.067 -4.08,-9.731 -9.217,-21.474l-9.339,-21.352l-1.716,-0.283c-0.944,-0.156 -2.366,-0.548 -3.162,-0.871c-1.332,-0.541 -1.512,-0.559 -2.294,-0.227M915.375,310.762c-7.091,0.698 -12.338,3.814 -16.307,9.682c-2.439,3.608 -4.55,9.404 -5.527,15.178c-0.279,1.648 -0.472,3.031 -0.429,3.074c0.043,0.043 0.513,-0.518 1.045,-1.246c7.135,-9.765 17.705,-19.353 27.916,-25.323c1.488,-0.87 1.627,-1.012 1.125,-1.145c-1.072,-0.284 -5.816,-0.417 -7.823,-0.22M426.75,313.826c-8.146,11.915 -17.346,20.818 -26.024,25.183c-6.284,3.161 -11.385,4.268 -24.129,5.238c-3.591,0.273 -7.866,0.671 -9.5,0.884c-15.816,2.06 -29.571,9.605 -44.846,24.598c-2.131,2.092 -3.706,3.72 -3.5,3.619c0.206,-0.101 1.387,-0.882 2.625,-1.736c10.568,-7.285 22.137,-13.021 34,-16.858c7.362,-2.381 13.254,-3.718 29.75,-6.751c10.247,-1.884 15.563,-3.439 20.704,-6.057c8.514,-4.336 14.48,-11.28 19.323,-22.493c1.025,-2.373 2.648,-6.739 2.543,-6.841c-0.039,-0.038 -0.464,0.508 -0.945,1.212M969.191,317.619c-4.077,0.579 -7.387,1.296 -17.941,3.883c-16.398,4.019 -22.92,5.149 -31.5,5.457l-4.625,0.166l3.25,0.971c7.315,2.185 13.266,3.027 21.125,2.989c7.95,-0.038 13.872,-0.88 27,-3.838c11.553,-2.603 15.278,-3.129 20.739,-2.928c2.543,0.094 4.2,0.288 5.511,0.648c1.031,0.283 2.156,0.59 2.5,0.683c0.591,0.161 0.578,0.119 -0.25,-0.772c-2.78,-2.993 -7.388,-5.731 -11.447,-6.802c-2.114,-0.558 -3.042,-0.651 -7.178,-0.722c-3.131,-0.053 -5.58,0.037 -7.184,0.265M789,322.424c-5.421,0.581 -10.908,2.252 -16.35,4.983c-2.499,1.253 -7.517,4.312 -7.347,4.478c0.04,0.039 5.36,-0.375 11.822,-0.92l11.75,-0.99l4.625,0.508c17.741,1.949 33.582,2.264 49.875,0.993c3.581,-0.279 5.668,-0.701 3.554,-0.718c-2.879,-0.023 -12.947,-1.873 -26.429,-4.856c-13.768,-3.047 -18.227,-3.672 -25.75,-3.611c-2.681,0.022 -5.269,0.082 -5.75,0.133M990.875,328.443c0.138,0.12 1.578,1.038 3.201,2.039c13.618,8.398 23.769,19.141 27.303,28.894c0.249,0.688 0.744,1.567 1.099,1.954c1.627,1.774 5.792,3.86 10.011,5.016l2.333,0.639l-1.099,-0.905c-1.794,-1.478 -4.753,-4.625 -9.716,-10.333c-12.619,-14.512 -19.619,-20.712 -28.456,-25.206c-3.047,-1.55 -5.105,-2.473 -4.676,-2.097M353.875,332.657c-7.845,1.175 -15.416,4.545 -21.832,9.718c-1.724,1.389 -1.691,1.316 -2.672,6.048c-0.578,2.787 -1.267,9.255 -1.086,10.193c0.161,0.831 4.733,-3.159 12.303,-10.733c7.622,-7.626 9.507,-9.144 14.01,-11.277c2.618,-1.24 6.743,-2.652 9.107,-3.117c2.772,-0.545 1.481,-0.832 -4.015,-0.89c-2.785,-0.03 -5.401,-0.003 -5.814,0.058M190.875,333.419c-17.527,2.19 -30.615,7.927 -44.194,19.372l-0.694,0.585l20.968,20.961l20.968,20.961l1.373,-0.775c1.405,-0.793 4.642,-2.022 5.324,-2.022c0.338,0 0.38,-3.296 0.38,-29.625v-29.625l-1.687,0.038c-0.928,0.02 -2.025,0.079 -2.437,0.131M203,362.837c0,26.363 0.042,29.663 0.38,29.663c0.682,0 3.919,1.23 5.324,2.022l1.373,0.775l20.957,-20.956l20.957,-20.956l-0.683,-0.58c-6.874,-5.841 -13.106,-9.806 -20.758,-13.204c-7.623,-3.385 -17.283,-5.8 -25.112,-6.278l-2.437,-0.149v29.663M843.25,334.482c0.206,0.119 3.075,1.396 6.375,2.837c12.706,5.549 27.266,12.32 41.816,19.445c4.437,2.173 8.008,3.855 7.936,3.739c-0.072,-0.116 -1.395,-1.276 -2.941,-2.577c-13.538,-11.397 -29.478,-18.978 -47.694,-22.683c-4.944,-1.006 -6.221,-1.183 -5.492,-0.761M550.125,344.621c-0.138,0.056 -0.714,0.221 -1.28,0.367c-0.95,0.244 -1.264,0.581 -4.037,4.326c-17.388,23.489 -36.375,36.256 -65.689,44.172c-2.066,0.558 -3.962,1.014 -4.214,1.014c-0.591,0 -3.937,3.243 -4.909,4.757c-0.412,0.642 -2.216,4.813 -4.01,9.268c-3.527,8.763 -6.33,14.778 -8.567,18.387c-3.77,6.082 -9.343,11.967 -19.114,20.183c-1.708,1.436 -2.49,2.291 -2.965,3.24c-1.851,3.698 -4.456,6.806 -6.913,8.246c-1.394,0.817 -3.719,1.238 -5.251,0.952c-0.647,-0.121 -1.175,-0.179 -1.175,-0.129c0,0.05 1.362,3.495 3.026,7.655c1.664,4.16 3.238,8.099 3.496,8.752l0.47,1.187l-3.001,1.505l-3.001,1.504l-0.259,-0.692c-3.083,-8.238 -7.372,-19.067 -7.55,-19.067c-0.362,0 -3.222,2.341 -4.337,3.551c-4.463,4.843 -6.703,12.016 -6.238,19.98c0.281,4.811 -1.064,4.722 10.458,0.698l9.939,-3.471l9.468,-7.478c9.467,-7.478 9.467,-7.478 11.539,-8.002c3.699,-0.935 6.026,-2.264 8.769,-5.008c2.192,-2.192 2.522,-2.651 3.7,-5.151c1.996,-4.235 2.355,-4.896 5.557,-10.244c5.831,-9.74 11.082,-16.726 17.214,-22.901c4.309,-4.339 7.588,-7.048 12.25,-10.118c4.728,-3.113 8.521,-5.151 21.5,-11.556c13.163,-6.495 19.483,-9.836 25.963,-13.724c13.665,-8.198 23.672,-16.124 33.943,-26.883c4.055,-4.248 5.227,-5.663 4.803,-5.801c-0.184,-0.06 -2.267,-0.681 -4.629,-1.379c-5.718,-1.691 -12.89,-4.148 -18.431,-6.316c-4.143,-1.621 -5.855,-2.101 -6.525,-1.826M532.204,349.082l-6.17,1.543l-3.83,3.754c-5.242,5.139 -9.869,8.969 -14.954,12.38c-13.9,9.323 -28.955,14.708 -46.427,16.606c-6.055,0.658 -6.561,0.49 -1.823,-0.604c22.589,-5.217 42.354,-14.462 60.809,-28.444c3.154,-2.39 3.945,-3.066 3.588,-3.066c-0.073,0 -4.158,0.95 -9.077,2.111c-17.784,4.199 -42.163,9.685 -62.733,14.118c-9.043,1.949 -9.332,2.029 -10.875,3.037c-2.583,1.686 -9.336,4.854 -12.961,6.079c-2.97,1.004 -4.439,1.308 -12.236,2.529c-4.873,0.763 -8.879,1.413 -8.902,1.444c-0.023,0.031 -1.311,1.969 -2.863,4.306c-7.798,11.748 -17.11,23.963 -24.905,32.67c-0.945,1.056 -3.173,3.587 -4.951,5.625c-8.165,9.36 -15.344,15.587 -23.518,20.397c-1.65,0.971 -3.022,1.779 -3.05,1.795c-0.027,0.016 0.125,1.039 0.34,2.272c0.455,2.61 0.335,5.642 -0.293,7.427c-0.534,1.518 -2.309,3.493 -3.776,4.203c-0.629,0.304 -2.021,0.679 -3.094,0.832l-1.951,0.279l2.985,7.864c1.642,4.325 3.022,7.901 3.067,7.947c0.134,0.134 3.304,-3.23 4.796,-5.091c0.759,-0.946 2.38,-3.195 3.602,-4.997c2.382,-3.513 2.396,-3.524 5.249,-4.232c5.34,-1.325 9.285,-4.796 12.222,-10.755c1.198,-2.431 2.102,-3.783 4.677,-7c16.115,-20.129 29.815,-32.198 41.976,-36.978c4.372,-1.718 10.326,-5.364 14.331,-8.774c3.546,-3.02 3.549,-3.022 5.594,-3.216c4.053,-0.384 15.64,-1.934 20.575,-2.752c38.071,-6.316 60.049,-17.897 79.269,-41.767c2.469,-3.066 2.509,-3.13 1.933,-3.106c-0.249,0.01 -3.229,0.714 -6.623,1.563M681.75,359.285c-15.449,2.369 -22.157,2.954 -36,3.142c-15.388,0.209 -26.807,-0.558 -39.943,-2.681c-1.687,-0.273 -3.122,-0.496 -3.187,-0.496c-0.066,0 -0.12,0.44 -0.12,0.978c0,2.691 -1.249,6.808 -2.987,9.846c-3.237,5.659 -8.79,10.181 -18.253,14.867c-7.151,3.541 -7.924,4.401 -11.512,12.808c-1.816,4.255 -3.856,7.903 -6.363,11.375c-0.992,1.375 -2.405,3.4 -3.139,4.5c-6.752,10.117 -16.551,20.226 -27.416,28.284c-3.206,2.378 -2.808,1.449 -3.467,8.091c-0.343,3.452 -0.445,3.921 -0.936,4.301c-0.551,0.425 -0.551,0.425 2.282,6.105l2.833,5.679l1.891,-3.23c1.04,-1.776 2.496,-4.264 3.236,-5.528c1.168,-1.997 1.499,-2.373 2.525,-2.875c1.515,-0.74 5.131,-4.354 7.582,-7.578c1.045,-1.374 4.184,-5.761 6.976,-9.749c8.648,-12.35 13.034,-17.797 18.046,-22.412c1.546,-1.424 4.108,-3.895 5.694,-5.492c3.115,-3.136 3.779,-3.669 6.259,-5.029c3.572,-1.957 7.198,-2.771 14.25,-3.197c29.826,-1.8 53.848,-10.942 75.087,-28.577c5.106,-4.24 15.047,-13.923 14.639,-14.258c-0.056,-0.046 -3.645,0.46 -7.976,1.125M551.75,360.035c-7.58,7.049 -19.66,15.983 -29.75,22.002c-11.029,6.579 -23.947,12.649 -35.827,16.835l-3.047,1.074l-0.068,4.546c-0.064,4.253 -0.04,4.537 0.375,4.411c0.244,-0.074 1.782,-0.538 3.419,-1.031c23.115,-6.962 43.896,-21.768 63.21,-45.037c2.647,-3.189 3.556,-4.348 3.39,-4.322c-0.042,0.007 -0.808,0.692 -1.702,1.523M858.398,359.298c-0.065,0.317 -0.186,1.589 -0.269,2.827c-0.214,3.214 -1.35,10.342 -1.779,11.173c-0.248,0.48 -1.004,1.025 -2.378,1.716c-1.475,0.741 -1.976,1.114 -1.87,1.389c0.227,0.591 8.674,12.598 8.859,12.591c0.249,-0.009 5.671,-8.503 7.337,-11.494c1.535,-2.757 2.702,-5.529 3.34,-7.938c0.451,-1.701 0.932,-6.604 0.67,-6.827c-0.101,-0.086 -0.97,-0.358 -1.933,-0.605c-1.366,-0.351 -8.989,-2.537 -11.429,-3.278c-0.302,-0.091 -0.464,0.041 -0.548,0.447M138.851,360.809c-10.901,13.061 -17.578,29.19 -18.527,44.754l-0.149,2.438h29.663c26.363,0 29.663,-0.042 29.663,-0.38c0,-0.682 1.23,-3.919 2.023,-5.324l0.775,-1.373l-20.966,-20.966l-20.966,-20.965l-1.516,1.816M236.676,379.949l-20.938,20.939l0.962,1.868c0.529,1.027 1.177,2.627 1.44,3.556l0.479,1.688h29.566h29.565v-1.32c0,-1.794 -0.659,-7.008 -1.271,-10.055c-2.757,-13.728 -8.608,-25.546 -18.285,-36.933l-0.58,-0.683l-20.938,20.939M666.25,368.165c-11.852,3.916 -24.179,6.714 -30.883,7.011c-6.828,0.302 -10.03,-1.122 -10.318,-4.589l-0.114,-1.377l-0.669,1.583c-1.67,3.952 -4.502,7.908 -8.302,11.595c-4.153,4.03 -8.134,6.793 -14.089,9.778c-3.48,1.744 -3.674,1.856 -2.962,1.7c0.254,-0.056 2.262,-0.393 4.462,-0.75c24.259,-3.935 44.968,-11.169 59.25,-20.695c3.366,-2.246 7.812,-5.634 7.077,-5.394c-0.043,0.014 -1.596,0.527 -3.452,1.14M463.375,367.802c-11.526,3.934 -21.109,7.971 -32.199,13.565c-7.362,3.714 -20.195,10.811 -20.926,11.573c-0.355,0.37 3.057,-0.299 5.344,-1.048c7.548,-2.473 20.405,-8.694 42.031,-20.338c8.512,-4.583 8.872,-4.817 5.75,-3.752M845.625,379.193c-1.25,0.682 -1.25,0.682 -1.784,2.809c-1.218,4.85 -1.457,6.886 -1.45,12.373c0.006,4.884 0.053,5.42 0.667,7.681c0.656,2.414 2.164,5.665 3.264,7.033l0.573,0.714l4.99,-6.161c2.745,-3.389 4.99,-6.312 4.99,-6.497c0,-0.533 -9.472,-18.637 -9.75,-18.635c-0.138,0.001 -0.812,0.309 -1.5,0.684M1030.5,398.766c0,0.421 -0.123,2.418 -0.274,4.438l-0.274,3.672l1.337,1.208c3.376,3.051 9.091,6.289 13.712,7.768c4.88,1.563 8.607,2.149 13.66,2.149c3.093,0 3.363,-0.036 3.251,-0.437c-0.068,-0.241 -0.993,-4.488 -2.057,-9.437c-1.064,-4.95 -1.967,-9.041 -2.006,-9.091c-0.052,-0.065 -19.995,-0.821 -27.035,-1.024c-0.184,-0.005 -0.312,0.306 -0.312,0.757M922.317,400.381l-2.307,1.631l-0.942,-0.586c-5.623,-3.498 -9.335,-0.974 -11.052,7.515c-0.575,2.843 -1.01,7.461 -1.013,10.758l-0.003,2.324l0.938,-0.159c2.199,-0.373 7.035,-1.692 9.037,-2.466c4.676,-1.806 8.941,-4.425 12.178,-7.478l1.916,-1.808l-1.294,-1.926c-0.712,-1.059 -2.135,-3.616 -3.164,-5.681c-1.029,-2.065 -1.897,-3.755 -1.929,-3.755c-0.033,0 -1.097,0.734 -2.366,1.631M196.527,400.271c-3.28,0.644 -6.648,3.263 -8.179,6.359c-5.032,10.181 5.505,20.964 15.786,16.152c4.656,-2.179 7.47,-7.454 6.684,-12.532c-1.05,-6.783 -7.529,-11.308 -14.291,-9.979M400.983,405.313c-15.448,16.813 -30.769,30.633 -43.961,39.657c-1.432,0.98 -2.468,1.781 -2.301,1.781c0.64,0 5.286,-1.869 8.03,-3.23c11.028,-5.471 22.184,-15.589 33.099,-30.02c2.16,-2.855 3.604,-4.871 7.208,-10.062c0.832,-1.198 0.346,-0.759 -2.074,1.875M196.504,407.177c-4.93,2.591 -3.367,9.879 2.203,10.269c1.195,0.084 1.634,-0.014 2.79,-0.621c4.93,-2.591 3.367,-9.879 -2.203,-10.269c-1.195,-0.084 -1.634,0.014 -2.79,0.621M468.875,419.958c-11.704,19.663 -21.585,31.8 -28.017,34.414c-0.744,0.302 -1.279,0.624 -1.189,0.714c0.091,0.09 0.905,0.162 1.81,0.159c7.577,-0.024 15.821,-9.173 24.89,-27.62c2.49,-5.065 6.235,-13.373 6.081,-13.49c-0.041,-0.031 -1.65,2.589 -3.575,5.823M120.323,418.438c0.479,7.85 2.882,17.45 6.307,25.187c3.314,7.489 7.357,13.836 13.176,20.683l0.58,0.683l20.956,-20.957l20.956,-20.957l-0.775,-1.373c-0.793,-1.405 -2.023,-4.642 -2.023,-5.324c0,-0.337 -3.299,-0.38 -29.663,-0.38h-29.663l0.149,2.438M218.14,417.688c-0.263,0.928 -0.912,2.528 -1.44,3.556l-0.962,1.868l20.938,20.939l20.938,20.939l0.58,-0.683c9.568,-11.26 15.411,-22.966 18.168,-36.408c0.708,-3.45 1.387,-8.632 1.387,-10.579v-1.32h-29.565h-29.566l-0.479,1.688M956.125,427.812c-5.362,1.238 -9.767,2.266 -9.788,2.282c-0.101,0.082 0.963,4.55 1.114,4.677c0.313,0.265 24.812,7.048 24.952,6.909c0.075,-0.075 -0.956,-3.268 -2.29,-7.096c-1.335,-3.828 -2.592,-7.437 -2.793,-8.022c-0.286,-0.829 -0.486,-1.056 -0.906,-1.033c-0.297,0.017 -4.927,1.043 -10.289,2.282M166.93,449.696c-20.944,20.946 -20.944,20.946 -20.339,21.438c0.333,0.271 1.771,1.44 3.195,2.598c11.767,9.569 28.133,16.053 42.777,16.946l2.438,0.149v-29.603v-29.603l-1.687,-0.479c-0.928,-0.263 -2.523,-0.909 -3.544,-1.435c-1.021,-0.525 -1.865,-0.955 -1.875,-0.955c-0.011,0 -9.444,9.426 -20.964,20.945M208.417,429.611c-0.802,0.456 -2.348,1.095 -3.436,1.421l-1.978,0.593l-0.001,29.563l-0.001,29.563h1.32c1.948,0 7.129,-0.68 10.579,-1.387c13.442,-2.758 25.149,-8.6 36.408,-18.168l0.683,-0.58l-20.933,-20.932c-11.513,-11.512 -20.989,-20.925 -21.057,-20.916c-0.069,0.009 -0.781,0.389 -1.582,0.845M516.431,453.043c-5.478,3.745 -9.108,9.711 -10.466,17.207c-0.381,2.101 -0.423,11.914 -0.057,13.043l0.217,0.668l3,-1.105c3.888,-1.431 10.361,-4.633 13.375,-6.616c2.279,-1.499 5.815,-4.24 6.132,-4.752c0.242,-0.391 -1.953,-15.991 -2.247,-15.974c-0.143,0.008 -1.61,0.782 -3.26,1.72c-1.952,1.109 -3.056,1.606 -3.16,1.423c-0.088,-0.155 -0.522,-1.576 -0.965,-3.157c-0.443,-1.581 -0.878,-3.003 -0.965,-3.16c-0.105,-0.187 -0.654,0.053 -1.604,0.702M331.271,460.603c-1.334,0.739 -3.296,3.044 -4.384,5.151c-2.305,4.463 -3.224,8.531 -3.247,14.372c-0.015,3.961 0.576,8.67 1.131,9.013c0.754,0.466 9.972,-4.613 14.075,-7.757c0.453,-0.347 0.33,-0.773 -3.096,-10.746c-1.962,-5.712 -3.637,-10.381 -3.722,-10.376c-0.084,0.005 -0.426,0.16 -0.758,0.344","M-500,66.0279c4.5824,-0.4166 8.2275,-1.1803 10.9352,-2.2912c2.7078,-1.1109 4.7907,-2.3953 6.2487,-3.8534c1.458,-1.458 2.3953,-3.0202 2.8119,-4.6865c0.4166,-1.6663 0.6249,-3.3326 0.6249,-4.999v-96.23c0,-3.0549 -0.1736,-5.728 -0.5207,-8.0192c-0.3471,-2.2912 -1.215,-4.2699 -2.6036,-5.9363c-1.3886,-1.6663 -3.4715,-2.9855 -6.2487,-3.9575c-2.7772,-0.972 -6.5264,-1.6663 -11.2477,-2.0829v-2.4995c3.6104,0.2777 7.2207,0.486 10.8311,0.6249c3.6104,0.1389 7.2207,0.2083 10.8311,0.2083c9.7202,0 18.7461,-0.486 27.0777,-1.458c8.3316,-0.972 16.8715,-1.458 25.6197,-1.458c11.2477,0 21.801,1.7357 31.6601,5.2072c9.8591,3.4715 18.5031,8.4357 25.9321,14.8927c7.429,6.457 13.2958,14.2679 17.6005,23.4326c4.3047,9.1648 6.457,19.4404 6.457,30.8269c0,11.5254 -2.0829,21.3497 -6.2487,29.473c-4.1658,8.1233 -9.7202,14.7886 -16.6632,19.9958c-6.943,5.2072 -14.8927,8.9912 -23.8492,11.3518c-8.9565,2.3606 -18.2948,3.5409 -28.015,3.5409c-7.4984,0 -13.9207,-0.0347 -19.2668,-0.1041c-5.3461,-0.0694 -10.0326,-0.1041 -14.0596,-0.1041c-4.0269,0 -7.6373,-0.0347 -10.8311,-0.1041c-3.1938,-0.0694 -6.2487,-0.1041 -9.1648,-0.1041c-4.7212,0 -9.373,0.0694 -13.9554,0.2083c-4.5824,0.1389 -9.2342,0.3471 -13.9554,0.6249zM-460.6332,51.8642c4.4435,4.1658 9.5466,7.0819 15.3093,8.7482c5.7627,1.6663 11.5601,2.4995 17.3922,2.4995c21.3844,0 36.9715,-5.485 46.7611,-16.4549c9.7896,-10.9699 14.6844,-26.8694 14.6844,-47.6984c0,-9.0259 -1.6316,-17.4616 -4.8948,-25.3072c-3.2632,-7.8456 -7.7762,-14.6844 -13.5388,-20.5166c-5.7627,-5.8321 -12.6363,-10.4145 -20.6207,-13.7471c-7.9844,-3.3326 -16.6979,-4.999 -26.1404,-4.999c-9.7202,0 -18.9544,1.944 -27.7026,5.8321c-0.5554,7.2207 -0.9026,14.4067 -1.0414,21.558c-0.1389,7.1513 -0.2083,14.4762 -0.2083,21.9746zM-261.7163,59.5709c1.2497,0.2777 2.7772,0.5554 4.5824,0.8332c1.8052,0.2777 3.7492,0.5554 5.8321,0.8332c2.0829,0.2777 4.2352,0.5207 6.457,0.729c2.2218,0.2083 4.3047,0.3124 6.2487,0.3124c8.3316,0 15.7953,-0.6943 22.3912,-2.0829c6.5958,-1.3886 12.6363,-3.6104 18.1212,-6.6653c5.485,-3.0549 10.6575,-6.943 15.5176,-11.6642c4.8601,-4.7212 9.7896,-10.4145 14.7886,-17.0798l2.2912,1.8746l-18.9544,41.8663c-2.3606,-0.2777 -4.7907,-0.486 -7.2901,-0.6249c-2.4995,-0.1389 -4.9295,-0.2083 -7.2901,-0.2083h-78.317c-4.0269,0 -8.0539,0.0694 -12.0808,0.2083c-4.0269,0.1389 -8.0539,0.3471 -12.0808,0.6249v-2.4995c4.999,-0.4166 8.887,-1.1803 11.6642,-2.2912c2.7772,-1.1109 4.8601,-2.8466 6.2487,-5.2072c1.3886,-2.3606 2.2565,-5.4503 2.6036,-9.2689c0.3471,-3.8186 0.5207,-8.644 0.5207,-14.4762v-69.5688c0,-5.8321 -0.1736,-10.6575 -0.5207,-14.4762c-0.3471,-3.8186 -1.215,-6.9083 -2.6036,-9.2689c-1.3886,-2.3606 -3.5409,-4.0964 -6.457,-5.2072c-2.9161,-1.1109 -6.8736,-1.8746 -11.8725,-2.2912v-2.4995c4.7212,0.1389 9.1995,0.2777 13.4347,0.4166c4.2352,0.1389 8.6093,0.243 13.1223,0.3124c4.5129,0.0694 9.3036,0.1041 14.372,0.1041c5.0684,0 10.7964,0 17.1839,0c9.7202,0 19.4404,-0.0694 29.1606,-0.2083c9.7202,-0.1389 19.5793,-0.3471 29.5772,-0.6249c-0.1389,1.5275 -0.243,3.0549 -0.3124,4.5824c-0.0694,1.5275 -0.1041,2.9855 -0.1041,4.3741v8.3316c0,3.0549 0.1389,6.1446 0.4166,9.2689c0.2777,3.1243 0.5554,6.5611 0.8332,10.3104l-2.7078,0.8332c-1.8052,-6.6653 -4.2005,-12.1155 -7.186,-16.3508c-2.9855,-4.2352 -6.457,-7.5332 -10.4145,-9.8938c-3.9575,-2.3606 -8.2969,-3.9575 -13.0181,-4.7907c-4.7212,-0.8332 -9.7202,-1.2497 -14.9969,-1.2497c-9.7202,0 -19.4404,0.4166 -29.1606,1.2497v52.0725c2.7772,0 5.4503,-0.0694 8.0192,-0.2083c2.5689,-0.1389 5.242,-0.2083 8.0192,-0.2083c9.5813,0 17.1839,-1.9093 22.8077,-5.728c5.6238,-3.8186 9.0606,-10.7964 10.3104,-20.9331h2.4995c0,4.999 -0.0694,9.9979 -0.2083,14.9969c-0.1389,4.999 -0.2083,9.9285 -0.2083,14.7886c0,4.999 0.0694,9.9979 0.2083,14.9969c0.1389,4.999 0.2083,9.9979 0.2083,14.9969h-2.4995c-1.2497,-5.8321 -2.7772,-10.5881 -4.5824,-14.2679c-1.8052,-3.6798 -4.0617,-6.4917 -6.7694,-8.4357c-2.7078,-1.944 -6.0751,-3.2632 -10.1021,-3.9575c-4.0269,-0.6943 -8.8176,-1.0414 -14.372,-1.0414h-13.3306zM-132.16,66.0279c4.999,-0.4166 8.887,-1.1803 11.6642,-2.2912c2.7772,-1.1109 4.8948,-2.8466 6.3528,-5.2072c1.458,-2.3606 2.3606,-5.4503 2.7078,-9.2689c0.3471,-3.8186 0.5207,-8.644 0.5207,-14.4762v-69.5688c0,-5.8321 -0.1736,-10.6575 -0.5207,-14.4762c-0.3471,-3.8186 -1.2497,-6.9083 -2.7078,-9.2689c-1.458,-2.3606 -3.6451,-4.0964 -6.5611,-5.2072c-2.9161,-1.1109 -6.8736,-1.8746 -11.8725,-2.2912v-2.4995c5.8321,0.2777 11.4907,0.486 16.9756,0.6249c5.485,0.1389 11.1435,0.2083 16.9756,0.2083c4.5824,0 9.1648,-0.0694 13.7471,-0.2083c4.5824,-0.1389 9.0953,-0.3471 13.5388,-0.6249v2.4995c-4.8601,0.4166 -8.6787,1.1803 -11.4559,2.2912c-2.7772,1.1109 -4.8601,2.8466 -6.2487,5.2072c-1.3886,2.3606 -2.2565,5.4503 -2.6036,9.2689c-0.3471,3.8186 -0.5207,8.644 -0.5207,14.4762v69.5688c0,5.8321 0.1736,10.6575 0.5207,14.4762c0.3471,3.8186 1.2497,6.9083 2.7078,9.2689c1.458,2.3606 3.6451,4.0964 6.5611,5.2072c2.9161,1.1109 6.943,1.8746 12.0808,2.2912v2.4995c-5.2767,-0.2777 -10.5534,-0.486 -15.83,-0.6249c-5.2767,-0.1389 -10.5534,-0.2083 -15.83,-0.2083c-5.1378,0 -10.2062,0.0694 -15.2052,0.2083c-4.999,0.1389 -9.9979,0.3471 -14.9969,0.6249zM90.9186,-68.5274c4.999,0.2777 9.9979,0.486 14.9969,0.6249c4.999,0.1389 9.9979,0.2083 14.9969,0.2083c4.4435,0 8.8523,-0.0694 13.2264,-0.2083c4.3741,-0.1389 8.7829,-0.3471 13.2264,-0.6249v2.4995c-5.8321,0.8332 -10.6228,2.4995 -14.372,4.999c-3.7492,2.4995 -5.6238,7.0124 -5.6238,13.5388c0,3.4715 0.5207,9.13 1.5622,16.9756c1.0414,7.8456 2.3606,16.4202 3.9575,25.7238c1.5969,9.3036 3.2632,18.6072 4.999,27.9109c1.7357,9.3036 3.3674,17.2186 4.8948,23.7451c0.6943,2.7772 1.458,5.2072 2.2912,7.2901c0.8332,2.0829 2.0135,3.9228 3.5409,5.5197c1.5275,1.5969 3.6798,2.9161 6.457,3.9575c2.7772,1.0414 6.457,1.8399 11.0394,2.3953v2.4995c-5.5544,-0.2777 -11.0741,-0.486 -16.5591,-0.6249c-5.485,-0.1389 -11.0047,-0.2083 -16.5591,-0.2083c-5.2767,0 -10.4492,0.0694 -15.5176,0.2083c-5.0684,0.1389 -10.2409,0.3471 -15.5176,0.6249v-2.4995c2.9161,-0.4166 5.6933,-0.9373 8.3316,-1.5622c2.6383,-0.6249 4.9642,-1.5622 6.9777,-2.8119c2.0135,-1.2497 3.5756,-2.9508 4.6865,-5.1031c1.1109,-2.1523 1.6663,-5.0337 1.6663,-8.644c0,-1.6663 -0.0694,-3.8881 -0.2083,-6.6653c-0.1389,-2.7772 -0.5554,-5.971 -1.2497,-9.5813l-14.372,-83.9408h-0.4166c-3.8881,9.9979 -7.9844,19.8917 -12.2891,29.6813c-4.3047,9.7896 -8.5399,19.614 -12.7057,29.473c-4.1658,9.8591 -8.2275,19.8223 -12.185,29.8896c-3.9575,10.0673 -7.5332,20.3777 -10.7269,30.9311h-0.4166c-6.6653,-21.5233 -14.1984,-42.2481 -22.5995,-62.1745c-8.401,-19.9264 -17.3922,-39.8875 -26.9735,-59.8834h-0.4166c-1.1109,7.6373 -2.2218,16.1078 -3.3326,25.4114c-1.1109,9.3036 -2.1176,18.3642 -3.0202,27.1818c-0.9026,8.8176 -1.6316,16.8715 -2.187,24.1616c-0.5554,7.2901 -0.8332,12.7404 -0.8332,16.3508c0,4.5824 0.3124,8.5399 0.9373,11.8725c0.6249,3.3326 1.8399,6.1098 3.6451,8.3316c1.8052,2.2218 4.2699,3.8881 7.3943,4.999c3.1243,1.1109 7.186,1.8052 12.185,2.0829v2.4995c-5.8321,-0.2777 -11.5254,-0.486 -17.0798,-0.6249c-5.5544,-0.1389 -11.2477,-0.2083 -17.0798,-0.2083c-4.3047,0 -8.5746,0.0694 -12.8098,0.2083c-4.2352,0.1389 -8.5052,0.3471 -12.8098,0.6249v-2.4995c2.9161,-0.2777 5.7974,-0.8332 8.644,-1.6663c2.8466,-0.8332 5.4503,-1.9788 7.8109,-3.4368c2.3606,-1.458 4.3394,-3.1938 5.9363,-5.2072c1.5969,-2.0135 2.6036,-4.4088 3.0202,-7.186c0.8332,-4.8601 1.5969,-9.9632 2.2912,-15.3093c0.6943,-5.3461 1.3886,-10.6575 2.0829,-15.9342l9.9979,-74.1512c-2.9161,-2.3606 -6.3876,-4.3047 -10.4145,-5.8321c-4.0269,-1.5275 -8.0539,-2.6383 -12.0808,-3.3326v-2.4995c5.971,0.2777 11.9072,0.486 17.8088,0.6249c5.9015,0.1389 11.8378,0.2083 17.8088,0.2083c4.3047,0 8.5746,-0.0694 12.8098,-0.2083c4.2352,-0.1389 8.5052,-0.3471 12.8098,-0.6249v2.4995c-2.6383,0.6943 -5.0684,1.8399 -7.2901,3.4368c-2.2218,1.5969 -3.3326,4.1311 -3.3326,7.6026c0,2.3606 0.3819,4.6518 1.1456,6.8736c0.7637,2.2218 1.6316,4.5129 2.6036,6.8736l29.3689,72.0683c7.0819,-14.7192 13.8166,-29.473 20.2041,-44.2616c6.3876,-14.7886 12.2197,-29.959 17.4964,-45.5114c-1.5275,-1.8052 -3.3326,-3.2632 -5.4155,-4.3741c-2.0829,-1.1109 -4.2352,-2.0135 -6.457,-2.7078zM199.4376,0c0,-11.2477 2.0482,-21.315 6.1446,-30.202c4.0964,-8.887 9.6161,-16.4202 16.5591,-22.5995c6.943,-6.1793 15.101,-10.9005 24.4741,-14.1637c9.373,-3.2632 19.3362,-4.8948 29.8896,-4.8948c10.5534,0 20.5166,1.6316 29.8896,4.8948c9.373,3.2632 17.5311,7.9844 24.4741,14.1637c6.943,6.1793 12.4627,13.7124 16.5591,22.5995c4.0964,8.887 6.1446,18.9544 6.1446,30.202c0,11.2477 -2.0482,21.315 -6.1446,30.202c-4.0964,8.887 -9.6161,16.4202 -16.5591,22.5995c-6.943,6.1793 -15.101,10.9005 -24.4741,14.1637c-9.373,3.2632 -19.3362,4.8948 -29.8896,4.8948c-10.5534,0 -20.5166,-1.6316 -29.8896,-4.8948c-9.373,-3.2632 -17.5311,-7.9844 -24.4741,-14.1637c-6.943,-6.1793 -12.4627,-13.7124 -16.5591,-22.5995c-4.0964,-8.887 -6.1446,-18.9544 -6.1446,-30.202zM221.5164,0c0,8.4705 1.2497,16.5938 3.7492,24.3699c2.4995,7.7762 6.1098,14.615 10.8311,20.5166c4.7212,5.9015 10.4839,10.6228 17.2881,14.1637c6.8041,3.5409 14.5109,5.3114 23.1202,5.3114c8.6093,0 16.316,-1.7705 23.1202,-5.3114c6.8041,-3.5409 12.5668,-8.2622 17.2881,-14.1637c4.7212,-5.9015 8.3316,-12.7404 10.8311,-20.5166c2.4995,-7.7762 3.7492,-15.8995 3.7492,-24.3699c0,-8.4705 -1.2497,-16.5938 -3.7492,-24.3699c-2.4995,-7.7762 -6.1098,-14.615 -10.8311,-20.5166c-4.7212,-5.9015 -10.4839,-10.6228 -17.2881,-14.1637c-6.8041,-3.5409 -14.5109,-5.3114 -23.1202,-5.3114c-8.6093,0 -16.316,1.7705 -23.1202,5.3114c-6.8041,3.5409 -12.5668,8.2622 -17.2881,14.1637c-4.7212,5.9015 -8.3316,12.7404 -10.8311,20.5166c-2.4995,7.7762 -3.7492,15.8995 -3.7492,24.3699zM490.4187,-28.9523c-1.8052,-4.4435 -4.1311,-8.8523 -6.9777,-13.2264c-2.8466,-4.3741 -6.1446,-8.2622 -9.8938,-11.6642c-3.7492,-3.4021 -7.915,-6.1446 -12.4974,-8.2275c-4.5824,-2.0829 -9.5813,-3.1243 -14.9969,-3.1243c-7.915,0 -14.4067,1.458 -19.4751,4.3741c-5.0684,2.9161 -7.6026,8.1233 -7.6026,15.6217c0,4.4435 1.1456,8.2969 3.4368,11.5601c2.2912,3.2632 5.3461,6.1446 9.1648,8.644c3.8186,2.4995 8.158,4.7907 13.0181,6.8736c4.8601,2.0829 9.8243,4.2005 14.8927,6.3528c5.0684,2.1523 10.0326,4.4782 14.8927,6.9777c4.8601,2.4995 9.1995,5.485 13.0181,8.9565c3.8186,3.4715 6.8736,7.4984 9.1648,12.0808c2.2912,4.5824 3.4368,10.0673 3.4368,16.4549c0,6.8041 -1.2497,12.671 -3.7492,17.6005c-2.4995,4.9295 -5.8668,8.9912 -10.1021,12.185c-4.2352,3.1938 -9.1648,5.5544 -14.7886,7.0819c-5.6238,1.5275 -11.6295,2.2912 -18.0171,2.2912c-3.4715,0 -7.0819,-0.3124 -10.8311,-0.9373c-3.7492,-0.6249 -7.3596,-1.3192 -10.8311,-2.0829c-3.4715,-0.7637 -6.6306,-1.458 -9.4772,-2.0829c-2.8466,-0.6249 -5.1031,-0.9373 -6.7694,-0.9373c-1.5275,0 -2.9855,0.243 -4.3741,0.729c-1.3886,0.486 -2.8466,1.0067 -4.3741,1.5622c-1.2497,-7.915 -2.7078,-15.6565 -4.3741,-23.2243c-1.6663,-7.5679 -3.4021,-15.3093 -5.2072,-23.2243l2.7078,-1.458c2.4995,4.8601 5.5197,9.9285 9.0606,15.2052c3.5409,5.2767 7.5332,10.1021 11.9767,14.4762c4.4435,4.3741 9.3383,8.0192 14.6844,10.9352c5.3461,2.9161 11.1435,4.3741 17.3922,4.3741c4.0269,0 7.915,-0.4513 11.6642,-1.3539c3.7492,-0.9026 7.0471,-2.3259 9.8938,-4.2699c2.8466,-1.944 5.1031,-4.4782 6.7694,-7.6026c1.6663,-3.1243 2.4995,-6.9777 2.4995,-11.5601c0,-6.5264 -2.0135,-11.9767 -6.0404,-16.3508c-4.0269,-4.3741 -9.0259,-8.1927 -14.9969,-11.4559c-5.971,-3.2632 -12.4627,-6.2834 -19.4751,-9.0606c-7.0124,-2.7772 -13.5041,-5.9015 -19.4751,-9.373c-5.971,-3.4715 -10.9699,-7.5679 -14.9969,-12.2891c-4.0269,-4.7212 -6.0404,-10.6922 -6.0404,-17.9129c0,-5.4155 1.0414,-10.3451 3.1243,-14.7886c2.0829,-4.4435 4.8948,-8.2275 8.4357,-11.3518c3.5409,-3.1243 7.6373,-5.5197 12.2891,-7.186c4.6518,-1.6663 9.6161,-2.4995 14.8927,-2.4995c5.1378,0 9.7549,0.3471 13.8513,1.0414c4.0964,0.6943 8.0886,1.458 11.9767,2.2912c4.0269,0.8332 7.9844,1.6316 11.8725,2.3953c3.8881,0.7637 8.0539,1.1456 12.4974,1.1456c0,6.2487 0.1041,12.3238 0.3124,18.2254c0.2083,5.9015 0.6596,11.8378 1.3539,17.8088z"];var Kp=oa.map(i=>new Path2D(i)),ce=Math.PI*2,{sin:Ve,cos:we,abs:hr,max:Wh,min:aa,PI:ne}=Math,qh=i=>["DG2813","9075","9015"].includes(i),Te=(i,t=.25,e=.88,n={})=>new Ke({color:i,roughness:t,metalness:e,...n}),on=(i,t,e=0,n=0,s=0)=>{let r=new Se;return r.position.set(e,n,s),r.name=t,i?.add(r),r};function ai(i,t,e,n=0,s=0,r=0,o=0){let a=new xe(t,e);return a.position.set(n,s,r),a.rotation.z=o,i.add(a),a}var ke=(i,t,e,n,s,r,o,a,l=.05,c=0)=>ai(i,new Di(r,o,a,1,l),t,e,n,s,c),ze=(i,t,e,n,s,r,o,a=80)=>ai(i,new zn(r,r,o,a).rotateX(ne/2),t,e,n,s),mn=(i,t=0,e=0)=>new re().absarc(t,e,i,0,ce,!1);function Le(i,t=128){let e=[];for(let n=0;n<t;n++){let s=i(ce*(n/t)),r=ce*n/t;e.push(new yt(s*Ve(r),s*we(r)))}return new re(e)}function Qp(i){let t=new re,e=ce/6,n=Math.asin(.88/i);for(let s=0;s<6;s++){let r=(s+1)*e;t.absarc(0,0,i,r-e+n,r-n,!1);for(let o of[r-n,r+n])t.lineTo((i-.89)*we(o),(i-.89)*Ve(o));t.lineTo(i*we(r+n),i*Ve(r+n))}return t.closePath()}function cr(i,t,e){let n=i-t/2,s=i+t/2,r=-e/2,o=e/2,a=.1;return new re().moveTo(n+a,r).lineTo(s-a,r).quadraticCurveTo(s,r,s,r+a).lineTo(s,o-a).quadraticCurveTo(s,o,s-a,o).lineTo(n+a,o).quadraticCurveTo(n,o,n,o-a).lineTo(n,r+a).quadraticCurveTo(n,r,n+a,r).closePath()}function oi(i,t,e,n,s,r=.04,o=0,a=0){r=aa(r,n*.42);let l=new bn(e,{depth:n-r*2,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:2,curveSegments:46});return l.translate(0,0,-n*.5+r),ai(i,l,t,o,a,s)}function De(i,t,e,n,s,r,o=.04,a=0,l=0){let c=typeof e=="number"?mn(e):e;return c.holes.push(typeof n=="number"?mn(n):n),oi(i,t,c,s,r,o,a,l)}function Ui(i,t,e,n,s=48,r=0,o=0){let a=new Ti(e,64),l=a.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,.5+l.getX(c)/s,.5+l.getY(c)/s);return ai(i,a,t,r,o,n)}function Xh(i){let t=new Map;for(let e of[...i.children]){if(!e.isMesh||e.material.transparent||e.material.map||e.material.bumpMap)continue;e.updateMatrix(),t.has(e.material)||t.set(e.material,[]);let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();n.applyMatrix4(e.matrix),t.get(e.material).push(n),e.geometry.dispose(),i.remove(e)}for(let[e,n]of t){let s=ra(n);ai(i,s,e),n.forEach(r=>r.dispose())}}function _s(i,t=1536,e=48){let n=document.createElement("canvas");n.width=n.height=t;let s=n.getContext("2d");s.translate(t*.5,t*.5),s.scale(t/e,t/e),s.textAlign="center",s.textBaseline="middle",i(s);let r=new $e(n);return r.colorSpace=ue,r.anisotropy=4,r}function ca(i,t,e,n,s,r){i.save(),i.translate(t,e),i.scale(n/(s===1?1e3:1030),n/(s===1?1e3:1030)),s!==1&&i.translate(-546,-274),i.fillStyle=r,i.fill(Kp[s],s===1?"nonzero":"evenodd"),i.restore()}function lr(i,t,e,n,s,r,o){i.font=o+"px Georgia,serif",i.fillStyle=r;for(let a=0;a<t.length;a++){let l=n+(s-n)*a/(t.length-1);i.save(),i.rotate(l),i.translate(0,-e),s<n&&i.rotate(ne),i.fillText(t[a],0,0),i.restore()}}var Yh=(i,t,e)=>{ca(i,0,-e*1.15,e*.78,0,t),ca(i,0,-e*.8,e,1,t)};function jp(i,t,e){return _s(n=>{let s=i.dial,r=i.ink,o=5427,a=()=>(o=Math.imul(o,16807)>>>0)%65536/65536;if(n.fillStyle=s,n.fillRect(-24,-24,48,48),i.k==="onyx"){let h=n.createLinearGradient(-15,-12,12,15);for(let[u,d]of[[0,"#131417"],[.26,"#050506"],[.54,s],[.73,"#1d1e20"],[1,"#09090b"]])h.addColorStop(u,d);n.fillStyle=h,n.fillRect(-24,-24,48,48)}else if(i.finish==="Sol radial"){let h=n.createConicGradient(.4,0,0);for(let u=0;u<9;u++)h.addColorStop(u/8,["#00000075","#ffffff11","#00000018","#ffffff18"][u%4]);n.fillStyle=h,n.fillRect(-24,-24,48,48);for(let u=0;u<3150;u++)n.rotate(.002),n.fillStyle=a()<.4?"#ffffff0c":"#00000017",n.fillRect(.12,0,22,.01+a()*.013)}else if(i.finish==="Guilloché")for(let h=0;h<150;h++)n.rotate(ce/150),n.strokeStyle="#bbdccf39",n.lineWidth=.026,n.beginPath(),n.ellipse(9,0,11,3,0,0,ce),n.stroke();else if(i.finish!=="Mate"&&i.finish!=="Granulado")for(let h of i.finish==="Lino"?[0,ne/2]:[i.finish.includes("horizontal")?0:ne/2]){n.save(),n.rotate(h);for(let u=-24;u<24;u+=i.finish==="Estriado"?.65:.036)n.fillStyle=a()<.4?"#ffffff16":"#0000000e",n.fillRect(-24,u,48,i.finish==="Estriado"?.22:.019);n.restore()}if(i.k!=="onyx")for(let h=0;h<9e3;h++)n.fillStyle=a()<.55?"#ffffff0e":"#00000012",n.fillRect(44*a()-22,44*a()-22,.035,.035);let l=n.createRadialGradient(0,0,t*.55,0,0,t*1.09);if(l.addColorStop(0,"#00000000"),l.addColorStop(.7,"#00000008"),l.addColorStop(1,"#0000008d"),n.fillStyle=l,n.fillRect(-24,-24,48,48),i.k==="sector"&&(n.lineWidth=t*.32,n.strokeStyle="#c7bdb1",n.beginPath(),n.arc(0,0,t*.84,0,ce),n.stroke(),n.lineWidth=.05,n.strokeStyle="#221e1b",n.beginPath(),n.arc(0,0,t-.26,0,ce),n.stroke()),n.fillStyle=i.k==="sector"?"#262523":r,n.strokeStyle=r,i.k==="onyx")for(let h of[t-.38,t-1.04])n.lineWidth=.052,n.beginPath(),n.arc(0,0,h,0,ce),n.stroke();for(let h=0;h<60;h++){let u=ce*h/60,d=e(u)-.32;if(n.save(),n.rotate(u),i.k==="onyx"?n.fillRect(h%5?-.032:-.076,-d+.06,h%5?.064:.152,.66):n.fillRect(h%5?-.04:-.08,-d,h%5?.08:.16,h%5?.45:.62),i.k==="wire"&&(n.lineWidth=.034,n.beginPath(),n.arc(0,0,d-.54,0,ce),n.stroke()),n.restore(),h%5===0){let f=h/5||12;if(f===3&&qh(i.id))continue;if((i.ix==="Romanos"||i.ix==="Mixtos")&&f%3===0||i.ix==="Arábigos"||i.ix==="Piloto"&&f!==12){if(i.id==="82S5"&&f===6)continue;let g=i.ix==="Romanos"?["","III","VI","IX","XII"][f/3]:f;n.font=i.ix==="Romanos"?"2.35px Georgia,serif":"600 2px Arial",n.fillText(g,Ve(u)*(d-2.14),-we(u)*(d-2.14))}}}let c=i.k==="onyx"||i.k==="glacier"?t*.426:aa(7.85,t*.5);if(i.id!=="8N24"&&Yh(n,r,c),["DG2813","9075"].includes(i.id)){let h=i.id==="9075"?10.2:10.35;n.fillStyle=r,n.fillRect(h-1.58,-1.23,3.16,2.46),n.fillStyle="#1a1816",n.fillRect(h-1.45,-1.12,2.9,2.24),n.fillStyle="#f9f5eb",n.fillRect(h-1.27,-.94,2.56,1.94),n.font="1.65px Georgia",n.fillStyle="#171918",n.fillText("18",h,.07)}if(i.id==="82S5"){n.save(),n.translate(3.748,4.621),n.strokeStyle=r,n.fillStyle=r,n.lineWidth=.06,n.beginPath(),n.arc(0,0,3.12,0,ce),n.stroke();for(let h=0;h<60;h++)n.rotate(ce/60),n.fillRect(-.025,-3,.05,h%5?.15:.38);n.restore()}})}function Hn(i,t=0,e=!1){let n=i.mm*.5-t,s=i.sy*.5-t,r=i.k;if(!e&&["oct","cushion"].includes(r))return()=>n;if(r==="oct")return a=>n/we((a+ne/8)%(ne/4)-ne/8);if(!["rect","tv","barrel","tech","cushion"].includes(r))return()=>n;let o={rect:12,tv:4.3,barrel:3.9,tech:2.75,cushion:2.63}[r];return a=>Math.pow(Math.pow(hr(Ve(a))/n,o)+Math.pow(hr(we(a))/s,o),-1/o)}function Bc(i,t,e,n,s,r,o){let a=on(i,s,0,0,r),l=new re;if(s==="Hoja")l.moveTo(0,-1.7),l.quadraticCurveTo(-n*1.08,e*.5,0,e),l.quadraticCurveTo(n*1.08,e*.5,0,-1.7);else{let c={Dauphine:[[-.18,-1.5],[-.55,.19],[-.5,.29],[0,1],[.5,.29],[.55,.19],[.18,-1.5]],Alfa:[[-.15,-1],[-.17,.35],[-.52,.53],[0,1],[.52,.53],[.17,.35],[.15,-1]],Flecha:[[-.25,-1],[-.25,.7],[-.84,.7],[0,1],[.84,.7],[.25,.7],[.25,-1]],Espada:[[-.27,-1],[-.5,.77],[0,1],[.5,.77],[.27,-1]],Jeringa:[[-.28,-1],[-.44,.74],[-.1,.81],[0,1],[.1,.81],[.44,.74],[.28,-1]],Catedral:[[-.22,-1],[-.27,.32],[-.63,.56],[-.28,.77],[0,1],[.28,.77],[.63,.56],[.27,.32],[.22,-1]]}[s]||[[-.32,-1],[-.32,.95],[0,1],[.32,.95],[.32,-1]];l.setFromPoints(c.map(([h,u])=>new yt(h*n,u<0?u:u*e)))}if(oi(a,t,l,.155,0,.042),["Espada","Flecha","Jeringa","Catedral","Bastón"].includes(s)&&o)ke(a,o,0,e*.435,.093,n*.25,e*.43,.032);else{let c=new re().setFromPoints([new yt(0,e*.96),new yt(-n*(s==="Alfa"?.48:.38),e*(s==="Alfa"?.53:.27)),new yt(0,0)]);Ui(a,Te(t.color.clone().multiplyScalar(.62),.23,.74),c,.084)}return a}function Zh(i,t,e=!1){let n=i.k==="onyx",s=i.k==="glacier",r=on(null,i.ref),o=i.mm/2,a=n?1.6:s?2.41:i.k==="sport"?1.35:i.f==="B"||i.k==="tech"?3.65:i.f==="D"?2.7:2.22,l=Hn(i,a),c=o-a,h=i.box.includes("Titanio"),u=Te(h?8751244:12895943,.34),d=Te(h?11908536:15263977,.15),f=Te(16766343,.3),g=Te(1777702,.38,.64),_=Te(16051414,.49,.12),m=Te(i.k==="sector"?"#292526":i.ink,.23,.72),p=Te(i.i===0?"#174977":i.ink,.25,.72),M=on(r,"Caja"),S=on(r,"Bisel"),x=on(r,"Esfera"),A=on(r,"Cristal"),E=on(r,"Fondo"),C=on(r,"Agujas"),I=on(r,"Corona"),b=on(r,"Aro de encaje"),y=e&&i.back!=="Visto"&&!["9015","82S5"].includes(i.id)?{group:new Se,update(){}}:kh(i.id),P=y.group;r.add(P);let V=L=>Hh(L,i.len*.5-1.8,s&&L==="D"?o:0),Z=V(t);r.add(Z);let U=3.42,W=n?2.35:i.k==="pilot"?3.65:2.75,k=Math.min(14,o-1.85);De(M,u,Le(Hn(i,n||s?.18:.32,!0)),Le(L=>l(L)+.24),U*2,0,.18),De(M,u,Le(L=>l(L)+.5),k,5.5,-.47,.04),De(M,d,Le(L=>l(L)+.28),Le(L=>l(L)-.08),.51,3.22,.035),De(M,d,Le(Hn(i,.26,!0)),k+.05,.38,-3.4,.13),De(M,g,Le(Hn(i,.4,!0)),Le(L=>l(L)+.14),.16,3.4,.035),De(b,u,k-.06,13.07,4.95,-.03,.035);for(let L of[-1,1])for(let B of[-1,1]){let F=i.len/2;if(i.k==="wire"){let ft=new Mn([[9,15.65,0],[11,18.3,-.15],[11.5,21.6,0],[9.9,F-1.45,0]].map(([St,It,vt])=>new z(L*St,B*It,vt)));ai(M,new Tn(ft,32,.88,12,!1),d);continue}let $=n?2.11:s?3.56:i.k==="field"||i.k==="tech"?4.3:i.k==="lens"?1.98:i.k==="coin"?2.5:i.k==="sport"?3.5:3.14,gt=i.sy/2-(i.k==="rect"||i.k==="tv"?3:7.7),ct=new re;ct.moveTo(L*10.17,B*gt),ct.lineTo(L*10.17,B*F),ct.lineTo(L*(10.17+$),B*(F-.8)),ct.quadraticCurveTo(L*(11+$),B*(F-6),L*(13+$),B*(gt-.73)),ct.lineTo(L*10.17,B*gt);let _t=oi(M,n?d:u,ct,n?3.55:4.12,-.06,s?.265:.145),Rt=_t.geometry.attributes.position;if(n||s){let ft=F;for(let It=0;It<Rt.count;It++)ft=Wh(ft,hr(Rt.getY(It)));let St=F-1.8;for(let It=0;It<Rt.count;It++)hr(Rt.getY(It))>St&&Rt.setY(It,B*(St+(hr(Rt.getY(It))-St)*1.8/(ft-St)))}for(let ft=0;ft<Rt.count;ft++){let St=Math.abs(Rt.getY(ft));Rt.setZ(ft,Rt.getZ(ft)+(n?.42-1.11*Math.max(0,1-(F-St)/6.5)**2:Math.min(.44,.12*(F-St)-.35)))}_t.geometry.computeVertexNormals();let O=_t.geometry.attributes.normal;for(let ft=0;ft<O.count;ft++){let St=O.getZ(ft),It=Math.abs(Rt.getY(ft));if(Math.abs(St)>.935){let vt=B*(.07+.21*Math.max(0,1-(F-It)/5)),dt=L*(Math.abs(Rt.getX(ft))-(10.17+$/2))*.085,Ut=Math.hypot(dt,vt,1)*Math.sign(St);O.setXYZ(ft,dt/Ut,vt/Ut,1/Ut)}}}ze(I,d,o+.18,0,0,1.44,2.04).rotation.y=ne/2;let st=o+1.8;ze(I,u,st,0,0,W,2.45,56).rotation.y=ne/2;for(let L=0;L<36;L++){let B=L*ce/36,F=ke(I,d,st,W*Ve(B),W*we(B),2,.23,.24,.075);F.rotation.x=-B}if(ze(I,d,st+1.26,0,0,W*.87,.22).rotation.y=ne/2,ze(I,g,st+1.39,0,0,W*.56,.06).rotation.y=ne/2,ze(I,u,st+1.44,0,0,W*.45,.05).rotation.y=ne/2,i.k==="double"){let L=I.clone();L.rotation.z=ne/6,I.rotation.z=-ne/6,M.add(L)}if(ze(I,u,o-3.95,0,0,.43,8.35).rotation.y=ne/2,["dive","gmt"].includes(i.k))for(let L of[-1,1])ke(M,u,o-.23,L*3.97,0,3.63,1.85,5,.6,-L*.22);let G=i.th/2-.58,at=i.k==="cushion"?mn(o-.4):Le(Hn(i,.47,!0)),ut=G-3.49;if(n||s){let L=F=>F.map(([$,gt])=>new yt($,gt)),B=n?[[c,3.5],[o-.26,3.5],[o-.19,3.65],[o-.23,3.79],[o-.36,3.82],[o-.42,3.98],[o-.59,4.19],[o-.85,4.36],[c+.26,G],[c,G],[c,3.5]]:[[c,3.5],[o-.28,3.5],[o-.28,G-.48],[o-.75,G-.02],[c,G-.02],[c,3.5]];if(ai(S,new Mi(L(B),192).rotateX(ne/2),d),s){let F=_s(gt=>{gt.fillStyle="#979ba1",gt.fillRect(-24,-24,48,48);for(let ct=0;ct<120;ct++)gt.lineWidth=.017,gt.strokeStyle=ct%3===0?"#ffffff48":"#252d3632",gt.beginPath(),gt.arc(0,0,c+ct*.019,0,ce),gt.stroke()}),$=mn(o-.75);$.holes.push(mn(c+.16)),Ui(S,Te(16777215,.43,.88,{map:F}),$,G)}}else De(S,d,at,Le(l),ut,3.5+ut*.5,.13);if(["wire","coin"].includes(i.k))for(let L=0;L<112;L++){let B=L*ce/112;ke(S,d,(o-.67)*Ve(B),(o-.67)*we(B),G-.34,.28,.91,.92,.11,-B)}if(i.f==="B"&&i.k!=="sport"){let L=_s(F=>{F.fillStyle={dive:"#141416",gmt:"#152944",double:"#0b3530",oct:"#201f22",cushion:"#0b3735"}[i.k],F.fillRect(-25,-25,50,50);let $=i.k==="gmt";$&&(F.fillStyle="#c4cbd2",F.fillRect(-25,0,50,25)),F.font="bold 1.25px Arial";let gt=$?48:60;for(let ct=0;ct<gt;ct++)F.save(),F.rotate(ct*ce/gt),F.fillStyle=$&&ct>12&&ct<36?"#142434":"#ede9dc",ct===0&&!$?(F.beginPath(),F.moveTo(-.65,-18.48),F.lineTo(0,-17),F.lineTo(.65,-18.48),F.fill()):ct%($?4:10)===0?F.fillText($?ct/2||24:ct,0,-17.82):F.fillRect(-.055,-18.4,.11,ct%5===0?1:.45),F.restore()},1024),B=i.k==="oct"?Le(Hn(i,1,!0)):mn(o-1);B.holes.push(mn(c+.22)),Ui(S,Te(16777215,.34,.27,{map:L}),B,G+.02)}let rt=Le(l),K=[];if(i.id==="9015"){let{x:L,width:B,height:F}=Nc;rt.holes.push(cr(L,B,F)),De(x,m,cr(L,B+.42,F+.42),cr(L,B,F),.17,2.98,.033),De(x,d,cr(L,B+.18,F+.18),cr(L,B+.05,F+.05),.034,3.07,.009)}i.id==="90S5"&&K.push([1.575,-6.399,4.6]),i.id==="82S5"&&K.push([-3.461,-5.912,5]),i.id==="8N24"&&K.push([0,0,12.25]);for(let[L,B,F]of K)rt.holes.push(mn(F,L,B)),De(x,m,F+.22,F,.15,2.97,.03,L,B);oi(x,g,rt,.34,2.74,.018);let lt=jp(i,c,l),bt=n?new ss({map:lt,roughness:.16,metalness:.09,clearcoat:.5,clearcoatRoughness:.14,envMapIntensity:.29}):Te(16777215,.54,.16,{map:lt});if(Ui(x,bt,rt,2.92),i.id==="8N24"){ke(x,g,0,7.15,3,10,5.02,.23,.12);let L=_s($=>{$.fillStyle="#161b1f",$.fillRect(-24,-24,48,48),Yh($,i.ink,7.5)}),B=new Si(9.8,4.92),F=B.attributes.uv;for(let $=0;$<F.count;$++)F.setXY($,.5+(F.getX($)-.5)*9.8/48,.5+((F.getY($)-.5)*4.92+7.15)/48);ai(x,B,Te(16777215,.39,.12,{map:L}),0,7.15,3.13)}for(let L=0;L<12;L++){if(L===3&&qh(i.id)||i.ix==="Arábigos"||i.ix==="Piloto"&&L!==0||(i.ix==="Romanos"||i.ix==="Mixtos")&&L%3===0)continue;let B=L*ce/12,F=l(B)-(n?2.76:s?2.55:2.35);if(n){let gt=on(x,"Cuña",Ve(B)*F,we(B)*F,3.07);gt.rotation.z=-B;for(let ct of L===0?[-.39,.39]:[0]){let _t=L===0?.254:.431,Rt=new re().moveTo(ct-.086,-1.41).lineTo(ct+.086,-1.41).lineTo(ct+_t,1.41).lineTo(ct-_t,1.41).closePath();oi(gt,m,Rt,.232,0,.028);let O=new re().moveTo(ct,-1.41).lineTo(ct-.086,-1.41).lineTo(ct-_t,1.41).lineTo(ct,1.41).closePath();Ui(gt,Te(13008470,.23,.72),O,.121)}Xh(gt);continue}if(i.ix==="Puntos"&&L){ze(x,d,Ve(B)*F,we(B)*F,3.06,.82,.22,32),ze(x,_,Ve(B)*F,we(B)*F,3.19,.64,.04,32);continue}if((i.ix==="Piloto"||i.ix==="Puntos")&&L===0){let gt=new re().setFromPoints([new yt(-1.05,F+1),new yt(1.05,F+1),new yt(0,F-1.5)]);oi(x,_,gt,.2,3.07,.02);continue}let $=i.ix==="Bloques";for(let gt of L===0?[-.42,.42]:[0]){let ct=Ve(B)*F+we(B)*gt,_t=we(B)*F-Ve(B)*gt,Rt=L===0?.54:s?.84:$?1.2:.66;s&&ke(x,d,ct,_t,3.075,Rt+.18,2.97,.29,.052,-B),ke(x,m,ct,_t,3.09,Rt,2.82,.32,.076,-B),$&&!s&&ke(x,_,ct,_t,3.26,Rt*.63,2.3,.042,.02,-B)}}let Tt=aa(c,i.sy/2-a),J=Bc(C,p,Tt*.63,n?1.11:s?1.36:1.61,i.h,3.7,i.f==="D"||i.f==="B"?_:null),j=Bc(C,p,Tt*.92,n?.82:s?1.04:1.15,i.h==="Flecha"?"Espada":i.h,4.035,i.f==="D"||i.f==="B"?_:null),xt=on(C,"Segundero",0,0,4.29),At=Te(12134681,.34,.34),Ct=i.id==="82S5";Ct&&xt.position.set(3.748,-4.621,3.39);let Bt=Ct?2.75:Tt*.95,Xt=s?Te(805248,.26,.53):p;ke(xt,i.i===8||i.i===1?At:Xt,0,Bt*.39,0,Ct?.092:n?.095:.125,Bt*1.22,.083),s&&ke(xt,Te(9571882,.26,.32),0,Bt-1,0,.163,2,.11,.026),ke(xt,Xt,0,-Bt*.156,0,Ct?.22:n?.26:.37,Bt*.135,.116),ze(xt,Xt,0,0,.05,Ct?.22:.52,.17,40),ze(C,p,0,0,3.64,.8,1.15,56);let R=i.id==="9075"?Bc(C,At,Tt*.96,1.25,"Flecha",3.445,_):null;R&&(R.rotation.z=ne*.82),Ct&&ze(C,m,0,0,4.26,.41,.14);let pt=new ss({color:14216949,roughness:.18,metalness:.22,clearcoat:.7,opacity:.047,transparent:!0,depthWrite:!1}),ht=oi(A,pt,Le(L=>l(L)-.14),.44,Wh(4.98,G+.08),.127),tt=n?15.78:s?17.2:aa(o-1.6,i.sy/2-1.45),ot=n||s?ht.position.z+.22+(s?.135:.021)-i.th:-i.th/2+.56;E.rotation.y=ne;let Mt=["Visto","Semivisto"].includes(i.back),mt=i.back==="Semivisto",wt=s?12.5:mt?8.65:Mt?12.34:0,Ot=0;(n||s)&&De(E,n?d:u,o-.34,tt+.17,.48,3.59,.135),["barrel","tech","cushion"].includes(i.k)?De(E,d,Le(Hn(i,1.6,!0)),Le(Hn(i,2.6,!0)),.91,3.945,.16):De(E,d,tt+.38,tt-1.25,.95,3.97,.18),De(E,g,tt+.14,tt-.54,.19,3.53,.035);let Nt=["barrel","tech","cushion"].includes(i.k),w=Hn(i,2.07,!0),v=s?Qp(tt-.2):Nt?Le(w):mn(tt-.2);Mt&&(v.holes.push(mn(wt,Ot,0)),De(E,d,wt+.38,wt,.27,-ot,.041,Ot),ze(E,pt,Ot,0,-ot-.24,wt,.34)),oi(E,u,v,-ot-3.48,(-ot+3.48)/2,.09);let X=_s(L=>{L.fillStyle="#c3c3c3",L.fillRect(-24,-24,48,48);for(let F=0;F<630;F++)L.strokeStyle=F%3===0?"#34302b1f":"#fffbeb28",L.lineWidth=.014,L.beginPath(),L.arc(0,0,18*F/630,0,ce),L.stroke();let B=s?14.73:n?13.7:Mt?tt-1.94:tt-3.05;lr(L,"DEIMOS",B,-.45,.45,"#242020",n||s?1.24:1.48),s?lr(L,i.ref+" · 9015 · TITANIUM",B,ne+.88,ne-.88,"#252527",.91):lr(L,i.ref,B,ne+.26,ne-.26,"#37322c",1.04),!n&&!s&&(lr(L,i.box.includes("Titanio")?"TITANIUM":"316L",B,ne*.5-.22,ne*.5+.22,"#37322c",.72),lr(L,i.l?"MIYOTA "+i.id:"AUTOMATIC",B,-ne*.5-.29,-ne*.5+.29,"#37322c",.72)),i.back==="Ciego"&&ca(L,0,.18,n?9.53:(tt-4.6)*1.36,0,n?"#696969":"#494747")},1536);if(Ui(E,Te(s?14212318:15329512,n?.21:.34,.74,{map:X}),v,-ot+.012),i.cierre==="rosca"&&!s)for(let L=0;L<6;L++){let B=(L+.5)*ce/6;ke(E,g,Ve(B)*(tt-.74),we(B)*(tt-.74),-ot+.03,1.51,.86,.05,.023,-B)}if(i.cierre==="tornillos")for(let L=0;L<4;L++){let B=(L+.5)*ce/4,F=Nt?w(B)-1.55:tt-1.69,$=Ve(B)*F,gt=we(B)*F;ze(E,g,$,gt,-ot+.01,.9,.03),ze(E,d,$,gt,-ot+.03,.76,.05),ke(E,g,$,gt,-ot+.06,.14,1.33,.02,.005,1.35*L)}if(n?ke(E,g,(tt-.21)*.5,-(tt-.21)*we(ne/6),-ot+.007,2.1,.15,.028,.01,ne/6):i.cierre==="presión"&&ke(E,g,0,-tt+.16,-ot+.007,2.75,.28,.028,.01),i.back==="Medallón"){let B=_s(F=>{F.fillStyle="#a87b41",F.fillRect(-24,-24,48,48),ca(F,0,0,16.45,0,"#ffdb94")},2048);ze(E,f,0,0,-ot+.2,9.2,.45),Ui(E,Te(16777215,.42,.69,{map:B,bumpMap:B,bumpScale:.19}),mn(9.2-.19),-ot+.445),De(E,f,9.2+.09,9.2-.25,.23,-ot+.42)}for(let L of[M,S,I,b,x,E])Xh(L);let nt=[A,S,C,x,M,I,b,P,E,Z],N=[29,21,14.1,7.4,0,0,-6.4,-16.8,-31,0],D=Z.children.map(L=>Math.sign(new yn().setFromObject(L).getCenter(new z).y));function Q(L,B,F){let $=36540+(n||s?34:32)+L;J.rotation.z=-$*ce/43200,j.rotation.z=-$*ce/3600;let gt=["9039","9015","9075","90S5"].includes(i.id)?8:6;xt.rotation.z=-Math.floor($*gt)/gt*ce/60,y.update(L,B),pt.opacity=.05+.2*B,nt.forEach((ct,_t)=>{ct.visible=F==="motor"?ct===P:F==="entero"||F==="pulso"||ct!==Z||F!=="despiece",ct.position.z=N[_t]*B}),I.position.x=8*B*we(I.rotation.z),I.position.y=8*B*Ve(I.rotation.z),Z.children.forEach((ct,_t)=>ct.position.y=D[_t]*(F==="pulso"?12:0))}function q(L){let B=Z;return Z=V(L),nt[9]=Z,r.remove(B),r.add(Z),B}return{root:r,update:Q,layers:nt,swapBand:q,engine:y}}function Jh(i){for(let I of[...i.children])I.geometry?.dispose(),i.remove(I);let t=(I,b=.19)=>new Ke({color:I,metalness:.97,roughness:b}),e=t(12567239,.121),n=t(9935259,.245),s=t(1052693,.38),r=(I,b)=>i.add(new xe(I,b)),o=(I,b,y=128)=>{let P=b.map(([Z,U])=>new yt(U,Z)),V=new Mi(P,y).rotateZ(-Math.PI/2);r(V,I)};o(n,[[10.87,0],[10.87,.41],[18.79,.41],[18.89,1.32],[18.98,1.4],[19.65,1.4],[19.68,.41],[19.68,0]],64),o(s,[[19.08,1.4],[19.12,1.45],[19.22,1.45],[19.26,1.4]]),o(e,[[19.36,1.38],[19.36,1.93],[19.39,2.04],[19.45,2.11],[19.6,2.17],[21.96,2.17],[22.02,2.13],[22.065,2.065],[22.11,2.05],[22.14,2.02],[22.155,1.916],[22.113,1.868],[22.073,1.858]]),o(s,[[22.08,1.88],[22.079,1.76]]);let a=40,l=12,c=a*l,h=[[19.55,2.155,0],[19.566,2.203,.04],[19.605,2.251,.34],[19.685,2.274,.83],[19.758,2.282,1],[21.707,2.282,1],[21.786,2.274,.89],[21.885,2.251,.38],[21.938,2.209,.08],[21.953,2.155,0]],u=[0,.002,.016,.068,.119,.135,.137,.135,.119,.068,.016,.002],d=[0,.142,.192,.254,.315,.397,.5,.603,.685,.746,.808,.858],f=[],g=[];h.forEach(([I,b,y],P)=>{for(let V=0;V<c;V++){let Z=2*Math.PI*(Math.floor(V/l)+d[V%l])/a,U=b+y*u[V%l];if(f.push(I,U*Math.cos(Z),U*Math.sin(Z)),P>0){let W=(P-1)*c+V,k=(P-1)*c+(V+1)%c;g.push(W,k,W+c,k,k+c,W+c)}}});let _=new pe;_.setAttribute("position",new $t(f,3)),_.setIndex(g),_.computeVertexNormals(),r(_,e),o(e,[[22.069,1.68],[22.095,1.788],[22.12,1.825],[22.148,1.817],[22.17,1.788],[22.182,1.705],[22.13,1.69]]);let m=document.createElement("canvas"),p=1024;m.width=m.height=p;let M=m.getContext("2d");M.fillStyle="#303034",M.fillRect(0,0,p,p),M.translate(512,512);for(let I=0;I<728;I++)M.beginPath(),M.arc(0,0,I*.71,0,Math.PI*2),M.strokeStyle=I%5===0?"#080c1240":"#f8fafc0c",M.lineWidth=.52,M.stroke();M.scale(3.76,3.76),M.translate(430,0);let S=new Path2D(oa[1].split("M").slice(0,3).join("M"));M.fillStyle="#e8e6e3",M.fill(S,"evenodd"),M.lineWidth=.32,M.strokeStyle="#fffcf8",M.stroke(S);let x=new $e(m);x.colorSpace=ue,x.anisotropy=8;let A=t(11316141,.311);A.emissive.setHex(7829369),A.emissiveMap=x,A.metalness=.89,A.envMapIntensity=1.17,A.map=x,A.bumpMap=x,A.bumpScale=.025;let E=new bi(.001,1.736,160,16),C=E.attributes.position;for(let I=0;I<C.count;I++)C.setZ(I,22.165+.107*(1-(C.getX(I)**2+C.getY(I)**2)/3.014));E.computeVertexNormals(),E.rotateZ(Math.PI/2).rotateY(Math.PI/2),r(E,A)}function $h(i,t){let s=new Float32Array(1179648),r=h=>h<=0?0:h>=1?1:h*h*(3-2*h),o=[[.06,.033,.011,3.8],[.175,.048,.012,1.7],[.219,.005,.002,6],[.281,.032,.011,2.5],[.346,.005,.003,4.1],[.415,.062,.018,.7],[.513,.023,.011,5],[.595,.017,.009,4.2],[.654,.029,.007,1.42],[.709,.008,.003,3.1],[.776,.026,.024,.82],[.822,.004,.003,3.6],[.877,.045,.015,3.9],[.949,.018,.006,1.9]];for(let h=0;h<768;h++){let u=(h+.5)/768,d=0;for(let[f,g,_,m]of o)d+=m*r((g-Math.abs(u-f))/_);for(let f=0;f<384;f++){let g=(f+.5)/384,_=(f*768+h)*4,p=.004+.022*(1-Math.abs(g-.5)*1.9)+.036*r((.43-g)*4)+d**1.32*r((g-.21)*6)*r((.79-g)*7)*(.04+.96*r(Math.abs(g-.565)*16))+3.4*r((g-.82)*13)+.13*r((.14-g)*7)+4.6*r((.021-Math.abs(g-.306))*93);s[_]=p*(1.046-.074*g),s[_+1]=p,s[_+2]=p*(.924+.146*g),s[_+3]=1}}let a=new vi(s,768,384,Ie,sn);a.mapping=rs,a.needsUpdate=!0;let l=new ps(i),c=l.fromEquirectangular(a);l.dispose(),a.dispose(),t.environment=c.texture,t.environmentIntensity=.59;for(let[h,u,d,f,g]of[[-.88,.89,.97,1.26,16773599],[.58,.64,-1,1.65,16251903],[.7,-.46,1,.19,15069439],[-.68,-.7,-.95,.39,16772059]]){let _=new js(g,f);_.position.set(h,u,d),t.add(_)}return t.add(new Ks(16774636,12565945,.06)),c}function Kh(i){Jh(i.layers[5]);let t=new Set;for(let r of[1,4,6,8])i.layers[r].traverse(o=>{let a=o.material;!a||a.map||t.has(a)||(t.add(a),a.color.getHex()===12895943&&(a.color.setHex(7830402),a.metalness=.968,a.roughness=.238),a.color.getHex()===15263977&&(a.color.setHex(12172482),a.metalness=.983,a.roughness=.128))});for(let r of[4,8])i.layers[r].traverse(o=>{if(!o.isMesh||o.material.map)return;let{position:a,normal:l}=o.geometry.attributes;for(let c=0;c<a.count;c++){let h=a.getX(c),u=a.getY(c),d=Math.hypot(h,u),f=l.getZ(c);if((Math.abs(a.getZ(c))>3||r===8||d>18.72&&d<19.25)&&Math.abs(f)<.998&&h*l.getX(c)+u*l.getY(c)>1){let g=Math.sqrt(1-f*f)/d;l.setXYZ(c,h*g,u*g,f)}}});let e=i.layers[8].children.find(r=>r.material?.map);if(e){let r=e.material.map,o=document.createElement("canvas");o.width=o.height=2048;let a=o.getContext("2d");a.drawImage(r.image,0,0,o.width,o.height),a.translate(1024,1024);for(let f=0;f<910;f++)a.lineWidth=.44,a.strokeStyle=f%4===0?"#37271b16":"#fffcef38",a.beginPath(),a.arc(0,0,f*.745,0,Math.PI*2),a.stroke();let l=new $e(o);l.colorSpace=ue,l.anisotropy=8;let c=e.geometry,h=new bi(1e-4,15.58,192,40),{position:u,uv:d}=h.attributes;for(let f=0;f<u.count;f++){let g=u.getX(f),_=u.getY(f);d.setXY(f,.5+g/48,.5+_/48),u.setZ(f,.53*(1-(g*g+_*_)/(15.58*15.58)))}h.computeVertexNormals(),e.geometry=h,c.dispose(),e.material.map=l,e.material.bumpMap=r,e.material.bumpScale=.052,e.material.roughness=.32,e.material.metalness=.82}i.layers[3].traverse(r=>{r.material?.isMeshPhysicalMaterial&&r.material.map&&(r.material.clearcoat=.22,r.material.envMapIntensity=.19)});let n=new Map([[13552330,[4408650,.268,.94]],[16052455,[11184811,.185,.95]],[7566458,[2566448,.25,.89]],[3554371,[1513243,.365,.88]],[1525639,[5460825,.165,.95]],[15316581,[13867624,.277,.82]],[12585808,[11339574,.15,.3]],[10052401,[9722420,.29,.88]]]),s=new Set;i.layers[7].traverse(r=>{let o=r.material;if(!o||s.has(o))return;s.add(o);let a=n.get(o.color.getHex());a&&(o.color.setHex(a[0]),o.roughness=a[1],o.metalness=a[2]),o.map&&o.bumpMap&&(o.bumpScale=.033)})}function Qh(i){let t=new Set;i.traverse(e=>{if(e.isMesh){t.add(e.geometry);for(let n of[].concat(e.material)){t.add(n);for(let s of Object.values(n))s?.isTexture&&t.add(s)}}}),t.forEach(e=>e.dispose())}var kc=i=>Math.min(1,Math.max(0,i)),jh=i=>(i=kc(i),i*i*(3-2*i)),Ue=(i,t,e)=>jh((i-t)/(e-t)),ci=(i,t,e,n,s)=>Ue(i,t,e)*(1-Ue(i,n,s)),zc=new WeakMap,t2="relojes/onix-dm-c13/index.html",tu=i=>ci(i,.659,.748,.892,.96);function e2(i,t){let e=t<=1.25,n=Ue(t,.56,1.19),s=[[0,.05,-.02,.015,57,49,185],[.111,.055,-.04,.04,57,49,185],[.184,0,0,0,56.5,50,182],[.217,-.12,-.061,.06,58,51,182],[.31,-1.065,-.44,.24,82,92,163],[.341,-1.226,-.488,.185,84,100,153],[.383,-1.665,-.395,.075,64,74,138],[.437,-2.58,-.28,.135,29,32+13*n,95],[.477,-2.89,-.16,.05,20.3,24+16.6*n,78],[.526,-2.928,-.125,.025,20.1,23.9+16.6*n,78],[.571,-3.39,.135,-.27,14,16,65],[.609,-2.755,.35,-.265,38,43,104],[.642,-1.94,.42,-.18,79,96,154],[.681,-2.51,.222,-.225,64,65,127],[.708,-2.66,.135,-.183,47,51,109],[.753,-2.007,-.047,-.02,21,23,74],[.792,-1.962,-.032,0,12.91,9.1,46],[.814,-1.855,-.011,0,11.53,8.45,42],[.86,-1.425,.012,0,11.19,9.3,42],[.908,-.85,-.06,e?.135:-.12,19,24,66],[.964,-.266,-.135,e?.3:-.25,e?54.2:37,e?47:52,112],[1,-.22,-.074,e?.31:-.235,e?53:35,e?46:51,119]],r=0;for(;r<s.length-2&&i>s[r+1][0];)r++;let o=s[r],a=s[r+1],l=s[r-1]||o,c=s[r+2]||a,h=a[0]-o[0],u=kc((i-o[0])/h);return o.map((d,f)=>{let g=a[f],_=(M,S,x,A)=>(S-M)*(x-S)>0?(x-M)*h/A:0,m=_(l[f],d,g,a[0]-l[0]),p=_(d,g,c[f],c[0]-o[0]);return d+(g-d)*jh(u)+u*(1-u)*((1-u)*m-u*p)})}function n2(i){let t=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!t)throw Error("WebGL 2");let e=new ia({canvas:i,context:t,alpha:!0,antialias:!0});e.outputColorSpace=ue,e.toneMapping=_o,e.toneMappingExposure=.89;let n=new Bs,s=new Ce(28,1,1,720),r=$h(e,n),o=Zh(an,"negro");Kh(o);let a=new Se,l=new Se;n.add(a),a.add(l),l.add(o.root);let c=o.layers,h=1,u=1,d=1,f=!0,g=70;function _(p,M,S){h=Math.max(1,p),u=Math.max(1,M),d=h/u,f=d<=1.25,g=S;let x=Math.min(window.devicePixelRatio||1,1.85,Math.sqrt(215e4/(h*u)));e.setPixelRatio(x),e.setSize(h,u,!1)}function m(p,M){let S=ci(p,.219,.329,.643,.697),x=ci(p,.31,.43,.593,.648),A=ci(p,.346,.417,.596,.643),E=ci(p,.218,.303,.651,.698),C=ci(p,.694,.789,.86,.964),I=Ue(p,.893,.974),b=A>.995,[,y,P,V,Z,U,W]=e2(p,d),k=Math.max(Z,U/d);s.aspect=d,s.position.z=W,s.fov=Math.atan(k/(2*W))*360/Math.PI,s.updateProjectionMatrix(),l.rotation.set(P,y,V,"YXZ"),a.rotation.z=ci(p,.681,.802,.848,.966)*(-1.274-.317*Ue(p,.764,.874)),a.position.x=k*d*I*(f?.025+.105*Ue(d,.54,.98):.208),a.position.y=k*(-g/u*.43+(f?-.035+.124*I:0)),o.update(M,S,b?"motor":"frente"),c[7].visible=S>.018,o.root.position.set(-20.85*C,0,16.8*S*x);let st=A*Math.max(104,k*d*.69);for(let ut=0;ut<c.length;ut++){let rt=c[ut];ut!==7&&(ut===9?(rt.visible=E<.995,rt.children.forEach((K,lt)=>{K.position.y=(lt===0?1:-1)*E*108})):(ut!==5&&(rt.position.x=st*(ut===8?-.98:.98)*Ue(-y,1.92,2.86)),ut===5&&(rt.position.x+=st*1.6,rt.position.y+=st*.85),rt.position.z+=st*(ut===8?-1.24:1.4-ut*.053)))}let G=o.engine;G.update(M,S*(1-x)*.66);let at=.42*Ue(p,.375,.478)+.58*Ue(p,.528,.614);G.group.rotation.z=x*(-.34+1.46*at),G.rotor.rotation.z+=x*(.56+2.38*at),n.environmentRotation.set(.11*C,.17*Math.sin(p*Math.PI*2)-.19*I+.49*C*Ue(p,.76,.906),-.06*C),e.toneMappingExposure=.91-.43*tu(p),e.render(n,s)}return{draw:m,size:_,close(){Qh(l),r.dispose(),e.dispose(),t.isContextLost()||e.forceContextLoss()}}}window.deimosCine=function(t){if(!t)return()=>{};zc.get(t)?.();let e=t.querySelector(".portada"),n=t.querySelector(".cine-scene");if(!e||!n)return()=>{};let s=matchMedia("(prefers-reduced-motion: reduce)"),r=new AbortController,o=(lt,bt,Tt)=>lt.addEventListener(bt,Tt,{passive:!0,signal:r.signal});n.innerHTML=`<div class="cine-wipe"><p>El movimiento</p></div><canvas class="cine-frame" role="img" aria-label="Ónix en tres dimensiones. La caja se abre para mostrar el calibre automático. Al cerrarse se aprecian el relieve de la corona y la esfera."></canvas><p class="cine-txt cine-left"></p><p class="cine-txt cine-right"></p><div class="cine-stop" inert><h2>Ónix</h2><a href="${t2}">Ver el reloj <svg viewBox="0 0 30 20" aria-hidden="true"><path d="M1 10h27m-8-8 8 8-8 8"/></svg></a></div>`;let a=n.querySelector(".cine-wipe"),l=n.querySelector("canvas"),c=n.querySelector(".cine-left"),h=n.querySelector(".cine-right"),u=n.querySelector(".cine-stop"),d,f=0,g=!0,_=!1,m=!0,p=!0,M=!1,S=!1,x=0,A=0,E=0,C=0,I=0,b=1,y=-1,P,V,Z=[[.147,.177,.216,.245,"Ónix<br>38 mm","Acero pulido<br>Cuero negro"],[.278,.306,.335,.357,"Cristal<br>de zafiro","Agujas<br>de hoja"],[.438,.472,.523,.541,"Calibre<br>automático","Miyota<br>9039"]];function U(lt){let bt=Z.findIndex(([Tt,J,j,xt])=>lt>Tt&&lt<xt);if(bt!==y&&(y=bt,c.innerHTML=bt>=0?Z[bt][4]:"",h.innerHTML=bt>=0?Z[bt][5]:"",c.style.opacity=h.style.opacity="0"),bt>=0){let[Tt,J,j,xt]=Z[bt],At=ci(lt,Tt,J,j,xt);c.style.opacity=h.style.opacity=String(At),c.style.translate="0 "+(1-At)*12+"px",h.style.translate="0 "+(1-At)*-12+"px"}}function W(lt){let bt=1-Ue(lt,.061,.085);t.style.setProperty("--cine-alpha",bt),t.style.setProperty("--cine-factor",1+.072*Ue(lt,0,.093)),e.inert!==(bt===0)&&(e.inert=bt===0);let Tt=Ue(lt,.009,.087),J=Ue(lt,.097,.178);n.style.opacity=lt>.001?"1":"0",a.style.transform="translate3d(0,"+100*(1-Tt-J)+"%,0)";let j=Math.round(239-234*tu(lt));n.style.backgroundColor=lt<.091?"transparent":"rgb("+j+","+j+","+j+")",n.style.setProperty("--cine-halo",Ue(lt,.934,.964)),l.style.visibility=lt<.091?"hidden":"visible",U(lt);let xt=Ue(lt,.924,.962);u.style.opacity=String(xt),u.style.translate="0 "+(1-xt)*14+"px",u.inert=xt<.48,u.classList.toggle("cine-active",!u.inert)}function k(){if(!p||_)return;_=!0,cancelAnimationFrame(f),P?.disconnect(),V?.disconnect(),t.classList.remove("cine-live"),t.classList.add("cine-fallback"),e.inert=!1,n.removeAttribute("style");let lt=new Image;lt.alt="Reverso de Ónix con el grabado de la casa",lt.loading="lazy",lt.src="media/relojes/DM-C13-reverso.webp",lt.className="cine-static",u.classList.add("cine-active"),u.inert=!1,u.removeAttribute("style"),n.replaceChildren(lt,u),d?.close(),d=null}function st(){!f&&p&&!_&&g&&(f=requestAnimationFrame(G))}function G(lt){if(f=0,!p||!g||_)return;let bt=C?Math.min(.115,(lt-C)*.001):.016;C=lt;let Tt=A-x,J=Math.abs(Tt)>12e-5;x=J?x+Tt*(1-Math.exp(-bt*15)):A;let j=x>.103&&x<.694||x>.888,xt=x>.307&&x<.69?1e3/32:116;if(j&&(E+=bt),m||J||j&&lt-I>=xt){if((J||m)&&W(x),d&&x>.091)try{d.draw(x,E)}catch(At){console.warn("Visor 3D",At),k();return}I=lt,m=!1}(J||j)&&st()}function at(){_||!p||(A=kc(-t.getBoundingClientRect().top/b),S||(x=A,S=!0),m=!0,st())}function ut(){if(_||!p)return;let lt=n.clientWidth,bt=n.clientHeight;if(!lt||!bt)return;b=Math.max(1,t.offsetHeight-bt);let Tt=parseFloat(getComputedStyle(n).getPropertyValue("--nav-h"))||70;d?.size(lt,bt,Tt),at()}function rt(){if(!(M||!p||_)){M=!0;try{d=n2(l),ut(),g&&x<=.091&&d.draw(.17,0)}catch(lt){lt.message!=="WebGL 2"&&console.warn("Visor 3D",lt),k()}}}function K(){p&&(p=!1,r.abort(),P?.disconnect(),V?.disconnect(),cancelAnimationFrame(f),d?.close(),d=null,t.style.removeProperty("--cine-alpha"),t.style.removeProperty("--cine-factor"),t.classList.remove("cine-live","cine-fallback"),n.replaceChildren(),n.removeAttribute("style"),e.inert=!1,zc.delete(t))}return zc.set(t,K),o(s,"change",()=>window.deimosCine(t)),s.matches||!window.WebGL2RenderingContext?(k(),K):(t.classList.add("cine-live"),o(l,"webglcontextlost",k),o(window,"scroll",at),o(window,"resize",ut),"IntersectionObserver"in window&&(P=new IntersectionObserver(([lt])=>{g=lt.isIntersecting,g?(at(),st()):(cancelAnimationFrame(f),f=0,C=0)}),P.observe(t)),"ResizeObserver"in window&&(V=new ResizeObserver(ut),V.observe(n)),ut(),A>0?rt():"requestIdleCallback"in window?requestIdleCallback(rt,{timeout:500}):setTimeout(rt,40),K)};})();
