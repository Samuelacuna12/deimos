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
(()=>{var gn={i:12,ref:"DM-C13",f:"C",mm:38,len:45,n:"Ónix",id:"9039",l:!0,col:"Negro laca",dial:"#111113",ink:"#edb68d",h:"Hoja",ix:"Cuñas",s:"negro",back:"Ciego",finish:"Laca brillante",box:"Acero 316L",th:10.2,k:"onyx",sy:38,cierre:"presión",glass:"Zafiro con antirreflejo interior",nota:"El carro de DEIMOS queda grabado en el centro del fondo macizo de acero. Las asas delgadas se curvan hacia la muñeca y se unen al cuero negro.",story:"Las agujas de hoja y los índices en tono oro rosa destacan sobre la laca negra. El bisel pulido se prolonga en cuatro asas curvas."};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ml=0,Za=1,gl=2;var Ja=1,_l=2,wn=3,Fn=0,Oe=1,En=2,kn=0,mi=1,$a=2,Ka=3,Qa=4,xl=5,Qn=100,vl=101,yl=102,Ml=103,Sl=104,bl=200,Tl=201,wl=202,El=203,Nr=204,Fr=205,Al=206,Cl=207,Rl=208,Il=209,Pl=210,Ll=211,Dl=212,Ul=213,Nl=214,lo=0,ho=1,uo=2,gi=3,fo=4,po=5,mo=6,go=7,ja=0,Fl=1,Ol=2,Vn=0,Bl=1,zl=2,kl=3,_o=4,Vl=5,Gl=6,Hl=7;var tc=300,bi=301,Ti=302,ns=303,xo=304,Qs=306,jn=1e3,Kn=1001,Or=1002,He=1003,Wl=1004;var js=1005;var Ze=1006,vo=1007;var ii=1008,ec=1008,dn=1009,nc=1010,ic=1011,is=1012,yo=1013,si=1014,tn=1015,ss=1016,Mo=1017,So=1018,rs=1020,sc=35902,rc=35899,oc=1021,ac=1022,Ie=1023,qi=1026,os=1027,cc=1028,bo=1029,lc=1030,To=1031;var wo=1033,tr=33776,er=33777,nr=33778,ir=33779,Eo=35840,Ao=35841,Co=35842,Ro=35843,Io=36196,Po=37492,Lo=37496,Do=37808,Uo=37809,No=37810,Fo=37811,Oo=37812,Bo=37813,zo=37814,ko=37815,Vo=37816,Go=37817,Ho=37818,Wo=37819,Xo=37820,qo=37821,Yo=36492,Zo=36494,Jo=36495,$o=36283,Ko=36284,Qo=36285,jo=36286;var bs=2300,Br=2301,Ur=2302,Oa=2400,Ba=2401,za=2402;var Xl=3200,ql=3201;var hc=0,Yl=1,Gn="",me="srgb",_i="srgb-linear",Ts="linear",te="srgb";var pi=7680;var ka=519,Zl=512,Jl=513,$l=514,uc=515,Kl=516,Ql=517,jl=518,th=519,Va=35044;var fc="300 es",cn=2e3,ws=2001;var On=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ha=Math.PI/180,zr=180/Math.PI;function as(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function ou(i,t){return(i%t+t)%t}function ua(i,t,e){return(1-e)*i+e*t}function ms(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*_,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let A=Math.sqrt(M),E=Math.atan2(A,p*S);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}let x=a*S;if(c=c*m+d*x,l=l*m+f*x,h=h*m+g*x,u=u*m+_*x,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fa.copy(this).projectOnVector(t),this.sub(fa)}reflect(t){return this.sub(fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fa=new z,qc=new Bn,Wt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],S=s[1],M=s[4],x=s[7],A=s[2],E=s[5],R=s[8];return r[0]=o*_+a*S+c*A,r[3]=o*m+a*M+c*E,r[6]=o*p+a*x+c*R,r[1]=l*_+h*S+u*A,r[4]=l*m+h*M+u*E,r[7]=l*p+h*x+u*R,r[2]=d*_+f*S+g*A,r[5]=d*m+f*M+g*E,r[8]=d*p+f*x+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(da.makeScale(t,e)),this}rotate(t){return this.premultiply(da.makeRotation(-t)),this}translate(t,e){return this.premultiply(da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},da=new Wt;function dc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function eh(){let i=Es("canvas");return i.style.display="block",i}var Yc={};function Yi(i){i in Yc||(Yc[i]=!0,console.warn(i))}function nh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zc=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jc=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function au(){let i={enabled:!0,workingColorSpace:_i,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===te&&(s.r=Nn(s.r),s.g=Nn(s.g),s.b=Nn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===te&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gn?Ts:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Yi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Yi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_i]:{primaries:t,whitePoint:n,transfer:Ts,toXYZ:Zc,fromXYZ:Jc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:me},outputColorSpaceConfig:{drawingBufferColorSpace:me}},[me]:{primaries:t,whitePoint:n,transfer:te,toXYZ:Zc,fromXYZ:Jc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:me}}}),i}var $t=au();function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Di,kr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Di===void 0&&(Di=Es("canvas")),Di.width=t.width,Di.height=t.height;let s=Di.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Di}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Es("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Nn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cu=0,Zi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=as(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pa(s[o].image)):r.push(pa(s[o]))}else r=pa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lu=0,ma=new z,Ne=class i extends On{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=Ze,o=ii,a=Ie,c=dn,l=i.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=as(),this.name="",this.source=new Zi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ma).x}get height(){return this.source.getSize(ma).y}get depth(){return this.source.getSize(ma).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jn:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case Or:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jn:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case Or:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=tc;Ne.DEFAULT_ANISOTROPY=1;var fe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,x=(f+1)/2,A=(p+1)/2,E=(h+d)/4,R=(u+_)/4,N=(g+m)/4;return M>x&&M>A?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=R/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=N/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=N/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vr=class extends On{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ne(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zi(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Vr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},As=class extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gr=class extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,rn):rn.fromBufferAttribute(r,o),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(t.matrixWorld),this.union(dr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gs),pr.subVectors(this.max,gs),Ui.subVectors(t.a,gs),Ni.subVectors(t.b,gs),Fi.subVectors(t.c,gs),Wn.subVectors(Ni,Ui),Xn.subVectors(Fi,Ni),hi.subVectors(Ui,Fi);let e=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-hi.z,hi.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,hi.z,0,-hi.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-hi.y,hi.x,0];return!ga(e,Ui,Ni,Fi,pr)||(e=[1,0,0,0,1,0,0,0,1],!ga(e,Ui,Ni,Fi,pr))?!1:(mr.crossVectors(Wn,Xn),e=[mr.x,mr.y,mr.z],ga(e,Ui,Ni,Fi,pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},In=[new z,new z,new z,new z,new z,new z,new z,new z],rn=new z,dr=new yn,Ui=new z,Ni=new z,Fi=new z,Wn=new z,Xn=new z,hi=new z,gs=new z,pr=new z,mr=new z,ui=new z;function ga(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ui.fromArray(i,r);let a=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),c=t.dot(ui),l=e.dot(ui),h=n.dot(ui);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var hu=new yn,_s=new z,_a=new z,Ji=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_s.subVectors(t,this.center);let e=_s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_s.copy(t.center).add(_a)),this.expandByPoint(_s.copy(t.center).sub(_a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pn=new z,xa=new z,gr=new z,qn=new z,va=new z,_r=new z,ya=new z,Hr=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xa.copy(t).add(e).multiplyScalar(.5),gr.copy(e).sub(t).normalize(),qn.copy(this.origin).sub(xa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(gr),a=qn.dot(this.direction),c=-qn.dot(gr),l=qn.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xa).addScaledVector(gr,d),f}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);let n=Pn.dot(this.direction),s=Pn.dot(Pn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,s,r){va.subVectors(e,t),_r.subVectors(n,t),ya.crossVectors(va,_r);let o=this.direction.dot(ya),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qn.subVectors(this.origin,t);let c=a*this.direction.dot(_r.crossVectors(qn,_r));if(c<0)return null;let l=a*this.direction.dot(va.cross(qn));if(l<0||c+l>o)return null;let h=-a*qn.dot(ya);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Oi.setFromMatrixColumn(t,0).length(),r=1/Oi.setFromMatrixColumn(t,1).length(),o=1/Oi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uu,t,fu)}lookAt(t,e,n){let s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Yn.crossVectors(n,qe),Yn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Yn.crossVectors(n,qe)),Yn.normalize(),xr.crossVectors(qe,Yn),s[0]=Yn.x,s[4]=xr.x,s[8]=qe.x,s[1]=Yn.y,s[5]=xr.y,s[9]=qe.y,s[2]=Yn.z,s[6]=xr.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],M=n[7],x=n[11],A=n[15],E=s[0],R=s[4],N=s[8],T=s[12],y=s[1],I=s[5],Z=s[9],J=s[13],F=s[2],H=s[6],k=s[10],nt=s[14],V=s[3],ot=s[7],gt=s[11],at=s[15];return r[0]=o*E+a*y+c*F+l*V,r[4]=o*R+a*I+c*H+l*ot,r[8]=o*N+a*Z+c*k+l*gt,r[12]=o*T+a*J+c*nt+l*at,r[1]=h*E+u*y+d*F+f*V,r[5]=h*R+u*I+d*H+f*ot,r[9]=h*N+u*Z+d*k+f*gt,r[13]=h*T+u*J+d*nt+f*at,r[2]=g*E+_*y+m*F+p*V,r[6]=g*R+_*I+m*H+p*ot,r[10]=g*N+_*Z+m*k+p*gt,r[14]=g*T+_*J+m*nt+p*at,r[3]=S*E+M*y+x*F+A*V,r[7]=S*R+M*I+x*H+A*ot,r[11]=S*N+M*Z+x*k+A*gt,r[15]=S*T+M*J+x*nt+A*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],S=u*m*l-_*d*l+_*c*f-a*m*f-u*c*p+a*d*p,M=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,x=h*_*l-g*u*l+g*a*f-o*_*f-h*a*p+o*u*p,A=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,E=e*S+n*M+s*x+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return t[0]=S*R,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*R,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*R,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*R,t[4]=M*R,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*R,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*R,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*R,t[8]=x*R,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*R,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*R,t[12]=A*R,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*R,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,S=c*l,M=c*h,x=c*u,A=n.x,E=n.y,R=n.z;return s[0]=(1-(_+p))*A,s[1]=(f+x)*A,s[2]=(g-M)*A,s[3]=0,s[4]=(f-x)*E,s[5]=(1-(d+p))*E,s[6]=(m+S)*E,s[7]=0,s[8]=(g+M)*R,s[9]=(m-S)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Oi.set(s[0],s[1],s[2]).length(),o=Oi.set(s[4],s[5],s[6]).length(),a=Oi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],on.copy(this);let l=1/r,h=1/o,u=1/a;return on.elements[0]*=l,on.elements[1]*=l,on.elements[2]*=l,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,e.setFromRotationMatrix(on),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=cn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===cn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ws)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=cn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===cn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===ws)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Oi=new z,on=new pe,uu=new z(0,0,0),fu=new z(1,1,1),Yn=new z,xr=new z,qe=new z,$c=new pe,Kc=new Bn,ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $c.makeRotationFromQuaternion(t),this.setFromRotationMatrix($c,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kc.setFromEuler(this),this.setFromQuaternion(Kc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},du=0,Qc=new z,Bi=new Bn,Ln=new pe,vr=new z,xs=new z,pu=new z,mu=new Bn,jc=new z(1,0,0),tl=new z(0,1,0),el=new z(0,0,1),nl={type:"added"},gu={type:"removed"},zi={type:"childadded",child:null},Ma={type:"childremoved",child:null},Re=class i extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new ln,n=new Bn,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Wt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.premultiply(Bi),this}rotateX(t){return this.rotateOnAxis(jc,t)}rotateY(t){return this.rotateOnAxis(tl,t)}rotateZ(t){return this.rotateOnAxis(el,t)}translateOnAxis(t,e){return Qc.copy(t).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jc,t)}translateY(t){return this.translateOnAxis(tl,t)}translateZ(t){return this.translateOnAxis(el,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vr.copy(t):vr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(xs,vr,this.up):Ln.lookAt(vr,xs,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Bi.setFromRotationMatrix(Ln),this.quaternion.premultiply(Bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nl),zi.child=t,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gu),Ma.child=t,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nl),zi.child=t,this.dispatchEvent(zi),zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,t,pu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,mu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Re.DEFAULT_UP=new z(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=new z,Dn=new z,Sa=new z,Un=new z,ki=new z,Vi=new z,il=new z,ba=new z,Ta=new z,wa=new z,Ea=new fe,Aa=new fe,Ca=new fe,$n=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),Dn.subVectors(n,e),Sa.subVectors(t,e);let o=an.dot(an),a=an.dot(Dn),c=an.dot(Sa),l=Dn.dot(Dn),h=Dn.dot(Sa),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Un.x),c.addScaledVector(o,Un.y),c.addScaledVector(a,Un.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ea.setScalar(0),Aa.setScalar(0),Ca.setScalar(0),Ea.fromBufferAttribute(t,e),Aa.fromBufferAttribute(t,n),Ca.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ea,r.x),o.addScaledVector(Aa,r.y),o.addScaledVector(Ca,r.z),o}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),Dn.subVectors(t,e),an.cross(Dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),an.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ki.subVectors(s,n),Vi.subVectors(r,n),ba.subVectors(t,n);let c=ki.dot(ba),l=Vi.dot(ba);if(c<=0&&l<=0)return e.copy(n);Ta.subVectors(t,s);let h=ki.dot(Ta),u=Vi.dot(Ta);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ki,o);wa.subVectors(t,r);let f=ki.dot(wa),g=Vi.dot(wa);if(g>=0&&f<=g)return e.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Vi,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return il.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(il,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(ki,o).addScaledVector(Vi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},yr={h:0,s:0,l:0};function Ra(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=ou(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ra(o,r,t+1/3),this.g=Ra(o,r,t),this.b=Ra(o,r,t-1/3)}return $t.colorSpaceToWorking(this,s),this}setStyle(t,e=me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){let n=ih[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return $t.workingToColorSpace(Ae.copy(this),t),Math.round(Yt(Ae.r*255,0,255))*65536+Math.round(Yt(Ae.g*255,0,255))*256+Math.round(Yt(Ae.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Ae.copy(this),e);let n=Ae.r,s=Ae.g,r=Ae.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=me){$t.workingToColorSpace(Ae.copy(this),t);let e=Ae.r,n=Ae.g,s=Ae.b;return t!==me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(yr);let n=ua(Zn.h,yr.h,e),s=ua(Zn.s,yr.s,e),r=ua(Zn.l,yr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ae=new Zt;Zt.NAMES=ih;var _u=0,ti=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=as(),this.name="",this.type="Material",this.blending=mi,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nr,this.blendDst=Fr,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ka,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pi,this.stencilZFail=pi,this.stencilZPass=pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mi&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nr&&(n.blendSrc=this.blendSrc),this.blendDst!==Fr&&(n.blendDst=this.blendDst),this.blendEquation!==Qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ka&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Rs=class extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var _e=new z,Mr=new Mt,xu=0,Me=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Va,this.updateRanges=[],this.gpuType=tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mr.fromBufferAttribute(this,e),Mr.applyMatrix3(t),this.setXY(e,Mr.x,Mr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ms(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ms(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ms(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ms(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ms(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Va&&(t.usage=this.usage),t}};var Is=class extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ps=class extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}},vu=0,Qe=new pe,Ia=new Re,Gi=new z,Ye=new yn,vs=new yn,ye=new z,ge=class i extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dc(t)?Ps:Is)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return Ia.lookAt(t),Ia.updateMatrix(),this.applyMatrix4(Ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vs.setFromBufferAttribute(a),this.morphTargetsRelative?(ye.addVectors(Ye.min,vs.min),Ye.expandByPoint(ye),ye.addVectors(Ye.max,vs.max),Ye.expandByPoint(ye)):(Ye.expandByPoint(vs.min),Ye.expandByPoint(vs.max))}Ye.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ye));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ye.fromBufferAttribute(a,l),c&&(Gi.fromBufferAttribute(t,l),ye.add(Gi)),s=Math.max(s,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<n.count;N++)a[N]=new z,c[N]=new z;let l=new z,h=new z,u=new z,d=new Mt,f=new Mt,g=new Mt,_=new z,m=new z;function p(N,T,y){l.fromBufferAttribute(n,N),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,N),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[N].add(_),a[T].add(_),a[y].add(_),c[N].add(m),c[T].add(m),c[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let N=0,T=S.length;N<T;++N){let y=S[N],I=y.start,Z=y.count;for(let J=I,F=I+Z;J<F;J+=3)p(t.getX(J+0),t.getX(J+1),t.getX(J+2))}let M=new z,x=new z,A=new z,E=new z;function R(N){A.fromBufferAttribute(s,N),E.copy(A);let T=a[N];M.copy(T),M.sub(A.multiplyScalar(A.dot(T))).normalize(),x.crossVectors(E,T);let I=x.dot(c[N])<0?-1:1;o.setXYZW(N,M.x,M.y,M.z,I)}for(let N=0,T=S.length;N<T;++N){let y=S[N],I=y.start,Z=y.count;for(let J=I,F=I+Z;J<F;J+=3)R(t.getX(J+0)),R(t.getX(J+1)),R(t.getX(J+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Me(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sl=new pe,fi=new Hr,Sr=new Ji,rl=new z,br=new z,Tr=new z,wr=new z,Pa=new z,Er=new z,ol=new z,Ar=new z,Se=class extends Re{constructor(t=new ge,e=new Rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Er.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Pa.fromBufferAttribute(u,t),o?Er.addScaledVector(Pa,h):Er.addScaledVector(Pa.sub(e),h))}e.add(Er)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(r),fi.copy(t.ray).recast(t.near),!(Sr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(Sr,rl)===null||fi.origin.distanceToSquared(rl)>(t.far-t.near)**2))&&(sl.copy(r).invert(),fi.copy(t.ray).applyMatrix4(sl),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,A=M;x<A;x+=3){let E=a.getX(x),R=a.getX(x+1),N=a.getX(x+2);s=Cr(this,p,t,n,l,h,u,E,R,N),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let S=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);s=Cr(this,o,t,n,l,h,u,S,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,A=M;x<A;x+=3){let E=x,R=x+1,N=x+2;s=Cr(this,p,t,n,l,h,u,E,R,N),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let S=m,M=m+1,x=m+2;s=Cr(this,o,t,n,l,h,u,S,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function yu(i,t,e,n,s,r,o,a){let c;if(t.side===Oe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Fn,a),c===null)return null;Ar.copy(a),Ar.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ar);return l<e.near||l>e.far?null:{distance:l,point:Ar.clone(),object:i}}function Cr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,br),i.getVertexPosition(c,Tr),i.getVertexPosition(l,wr);let h=yu(i,t,e,n,br,Tr,wr,ol);if(h){let u=new z;$n.getBarycoord(ol,br,Tr,wr,u),s&&(h.uv=$n.getInterpolatedAttribute(s,a,c,l,u,new Mt)),r&&(h.uv1=$n.getInterpolatedAttribute(r,a,c,l,u,new Mt)),o&&(h.normal=$n.getInterpolatedAttribute(o,a,c,l,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new z,materialIndex:0};$n.getNormal(br,Tr,wr,d.normal),h.face=d,h.barycoord=u}return h}var je=class i extends ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function g(_,m,p,S,M,x,A,E,R,N,T){let y=x/R,I=A/N,Z=x/2,J=A/2,F=E/2,H=R+1,k=N+1,nt=0,V=0,ot=new z;for(let gt=0;gt<k;gt++){let at=gt*I-J;for(let W=0;W<H;W++){let mt=W*y-Z;ot[_]=mt*S,ot[m]=at*M,ot[p]=F,l.push(ot.x,ot.y,ot.z),ot[_]=0,ot[m]=0,ot[p]=E>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(W/R),u.push(1-gt/N),nt+=1}}for(let gt=0;gt<N;gt++)for(let at=0;at<R;at++){let W=d+at+H*gt,mt=d+at+H*(gt+1),Et=d+(at+1)+H*(gt+1),Tt=d+(at+1)+H*gt;c.push(W,mt,Tt),c.push(mt,Et,Tt),V+=6}a.addGroup(f,V,T),f+=V,d+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function wi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Pe(i){let t={};for(let e=0;e<i.length;e++){let n=wi(i[e]);for(let s in n)t[s]=n[s]}return t}function Mu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function pc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var sh={clone:wi,merge:Pe},Su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Su,this.fragmentShader=bu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wi(t.uniforms),this.uniformsGroups=Mu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ls=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Jn=new z,al=new Mt,cl=new Mt,Ce=class extends Ls{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,al,cl),e.subVectors(cl,al)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ha*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hi=-90,Wi=1,Wr=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ce(Hi,Wi,t,e);s.layers=this.layers,this.add(s);let r=new Ce(Hi,Wi,t,e);r.layers=this.layers,this.add(r);let o=new Ce(Hi,Wi,t,e);o.layers=this.layers,this.add(o);let a=new Ce(Hi,Wi,t,e);a.layers=this.layers,this.add(a);let c=new Ce(Hi,Wi,t,e);c.layers=this.layers,this.add(c);let l=new Ce(Hi,Wi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ds=class extends Ne{constructor(t=[],e=bi,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xr=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ds(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new je(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:kn});r.uniforms.tEquirect.value=e;let o=new Se(s,r),a=e.minFilter;return e.minFilter===ii&&(e.minFilter=Ze),new Wr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Te=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tu={type:"move"},$i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tu)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Us=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var xi=class extends Ne{constructor(t=null,e=1,n=1,s,r,o,a,c,l=He,h=He,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var La=new z,wu=new z,Eu=new Wt,_n=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=La.subVectors(n,e).cross(wu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(La),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Eu.getNormalMatrix(t),s=this.coplanarPoint(La).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},di=new Ji,Au=new Mt(.5,.5),Rr=new z,Ki=class{constructor(t=new _n,e=new _n,n=new _n,s=new _n,r=new _n,o=new _n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=cn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],S=r[12],M=r[13],x=r[14],A=r[15];if(s[0].setComponents(l-o,f-h,p-g,A-S).normalize(),s[1].setComponents(l+o,f+h,p+g,A+S).normalize(),s[2].setComponents(l+a,f+u,p+_,A+M).normalize(),s[3].setComponents(l-a,f-u,p-_,A-M).normalize(),n)s[4].setComponents(c,d,m,x).normalize(),s[5].setComponents(l-c,f-d,p-m,A-x).normalize();else if(s[4].setComponents(l-c,f-d,p-m,A-x).normalize(),e===cn)s[5].setComponents(l+c,f+d,p+m,A+x).normalize();else if(e===ws)s[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){di.center.set(0,0,0);let e=Au.distanceTo(t.center);return di.radius=.7071067811865476+e,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Rr.x=s.normal.x>0?t.max.x:t.min.x,Rr.y=s.normal.y>0?t.max.y:t.min.y,Rr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var un=class extends Ne{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ns=class extends Ne{constructor(t,e,n=si,s,r,o,a=He,c=He,l,h=qi,u=1){if(h!==qi&&h!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Fs=class extends Ne{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var zn=class i extends ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;S(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(f,2));function S(){let x=new z,A=new z,E=0,R=(e-t)/n;for(let N=0;N<=r;N++){let T=[],y=N/r,I=y*(e-t)+t;for(let Z=0;Z<=s;Z++){let J=Z/s,F=J*c+a,H=Math.sin(F),k=Math.cos(F);A.x=I*H,A.y=-y*n+m,A.z=I*k,u.push(A.x,A.y,A.z),x.set(H,R,k).normalize(),d.push(x.x,x.y,x.z),f.push(J,1-y),T.push(g++)}_.push(T)}for(let N=0;N<s;N++)for(let T=0;T<r;T++){let y=_[T][N],I=_[T+1][N],Z=_[T+1][N+1],J=_[T][N+1];(t>0||T!==0)&&(h.push(y,I,J),E+=3),(e>0||T!==r-1)&&(h.push(I,Z,J),E+=3)}l.addGroup(p,E,0),p+=E}function M(x){let A=g,E=new Mt,R=new z,N=0,T=x===!0?t:e,y=x===!0?1:-1;for(let Z=1;Z<=s;Z++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let I=g;for(let Z=0;Z<=s;Z++){let F=Z/s*c+a,H=Math.cos(F),k=Math.sin(F);R.x=T*k,R.y=m*y,R.z=T*H,u.push(R.x,R.y,R.z),d.push(0,y,0),E.x=H*.5+.5,E.y=k*.5*y+.5,f.push(E.x,E.y),g++}for(let Z=0;Z<s;Z++){let J=A+Z,F=I+Z;x===!0?h.push(F,F+1,J):h.push(F+1,F,J),N+=3}l.addGroup(p,N,x===!0?1:2),p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Mt:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],o=[],a=new z,c=new pe;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Yt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qi=class extends Fe{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qr=class extends Qi{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ir=new z,Da=new mc,Ua=new mc,Na=new mc,Mn=class extends Fe{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ir.subVectors(s[0],s[1]).add(s[0]),l=Ir);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ir.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ir),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Da.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),Ua.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),Na.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Da.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ua.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Na.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Da.calc(c),Ua.calc(c),Na.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ll(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Cu(i,t){let e=1-i;return e*e*t}function Ru(i,t){return 2*(1-i)*i*t}function Iu(i,t){return i*i*t}function Ms(i,t,e,n){return Cu(i,t)+Ru(i,e)+Iu(i,n)}function Pu(i,t){let e=1-i;return e*e*e*t}function Lu(i,t){let e=1-i;return 3*e*e*i*t}function Du(i,t){return 3*(1-i)*i*i*t}function Uu(i,t){return i*i*i*t}function Ss(i,t,e,n,s){return Pu(i,t)+Lu(i,e)+Du(i,n)+Uu(i,s)}var Os=class extends Fe{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ss(t,s.x,r.x,o.x,a.x),Ss(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yr=class extends Fe{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ss(t,s.x,r.x,o.x,a.x),Ss(t,s.y,r.y,o.y,a.y),Ss(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bs=class extends Fe{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends Fe{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zs=class extends Fe{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ms(t,s.x,r.x,o.x),Ms(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ks=class extends Fe{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ms(t,s.x,r.x,o.x),Ms(t,s.y,r.y,o.y),Ms(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vs=class extends Fe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ll(a,c.x,l.x,h.x,u.x),ll(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},Jr=Object.freeze({__proto__:null,ArcCurve:qr,CatmullRomCurve3:Mn,CubicBezierCurve:Os,CubicBezierCurve3:Yr,EllipseCurve:Qi,LineCurve:Bs,LineCurve3:Zr,QuadraticBezierCurve:zs,QuadraticBezierCurve3:ks,SplineCurve:Vs}),$r=class extends Fe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jr[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Jr[s.type]().fromJSON(s))}return this}},Sn=class extends $r{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Bs(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new zs(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Os(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Vs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Qi(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},re=class extends Sn{constructor(t){super(t),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Sn().fromJSON(s))}return this}};function Nu(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=rh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=ku(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Gs(r,o,e,a,c,l,0),o}function rh(i,t,e,n,s){let r;if(s===Ku(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=hl(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=hl(o/n|0,i[o],i[o+1],r);return r&&ji(r,r.next)&&(Ws(r),r=r.next),r}function vi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ji(e,e.next)||ue(e.prev,e,e.next)===0)){if(Ws(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Gs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Xu(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Ou(i,n,s,r):Fu(i)){t.push(c.i,i.i,l.i),Ws(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Bu(vi(i),t),Gs(i,t,e,n,s,r,2)):o===2&&zu(i,t,e,n,s,r):Gs(vi(i),t,e,n,s,r,1);break}}}function Fu(i){let t=i.prev,e=i,n=i.next;if(ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ys(s,a,r,c,o,l,g.x,g.y)&&ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ou(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ue(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(h,u,d),_=Math.max(a,c,l),m=Math.max(h,u,d),p=Ga(f,g,t,e,n),S=Ga(_,m,t,e,n),M=i.prevZ,x=i.nextZ;for(;M&&M.z>=p&&x&&x.z<=S;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&ys(a,h,c,u,l,d,M.x,M.y)&&ue(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ys(a,h,c,u,l,d,x.x,x.y)&&ue(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&ys(a,h,c,u,l,d,M.x,M.y)&&ue(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=S;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ys(a,h,c,u,l,d,x.x,x.y)&&ue(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Bu(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ji(n,s)&&ah(n,e,e.next,s)&&Hs(n,s)&&Hs(s,n)&&(t.push(n.i,e.i,s.i),Ws(e),Ws(e.next),e=i=s),e=e.next}while(e!==i);return vi(e)}function zu(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zu(o,a)){let c=ch(o,a);o=vi(o,o.next),c=vi(c,c.next),Gs(o,t,e,n,s,r,0),Gs(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ku(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=rh(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Yu(l))}s.sort(Vu);for(let r=0;r<s.length;r++)e=Gu(s[r],e);return e}function Vu(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Gu(i,t){let e=Hu(i,t);if(!e)return t;let n=ch(e,i);return vi(n,n.next),vi(e,e.next)}function Hu(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ji(i,e))return e;do{if(ji(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&oh(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Hs(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Wu(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Wu(i,t){return ue(i.prev,i,t.prev)<0&&ue(t.next,i,i.next)<0}function Xu(i,t,e,n){let s=i;do s.z===0&&(s.z=Ga(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qu(s)}function qu(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ga(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Yu(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function oh(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ys(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&oh(i,t,e,n,s,r,o,a)}function Zu(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ju(i,t)&&(Hs(i,t)&&Hs(t,i)&&$u(i,t)&&(ue(i.prev,i,t.prev)||ue(i,t.prev,t))||ji(i,t)&&ue(i.prev,i,i.next)>0&&ue(t.prev,t,t.next)>0)}function ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ji(i,t){return i.x===t.x&&i.y===t.y}function ah(i,t,e,n){let s=Lr(ue(i,t,e)),r=Lr(ue(i,t,n)),o=Lr(ue(e,n,i)),a=Lr(ue(e,n,t));return!!(s!==r&&o!==a||s===0&&Pr(i,e,t)||r===0&&Pr(i,n,t)||o===0&&Pr(e,i,n)||a===0&&Pr(e,t,n))}function Pr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Lr(i){return i>0?1:i<0?-1:0}function Ju(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ah(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Hs(i,t){return ue(i.prev,i,i.next)<0?ue(i,t,i.next)>=0&&ue(i,i.prev,t)>=0:ue(i,t,i.prev)<0||ue(i,i.next,t)<0}function $u(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ch(i,t){let e=Ha(i.i,i.x,i.y),n=Ha(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hl(i,t,e,n){let s=Ha(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ws(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ha(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ku(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Wa=class{static triangulate(t,e,n=2){return Nu(t,e,n)}},xn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ul(t),fl(n,t);let o=t.length;e.forEach(ul);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,fl(n,e[c]);let a=Wa.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ul(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var bn=class i extends ge{constructor(t=new re([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Qu,M,x=!1,A,E,R,N;p&&(M=p.getSpacedPoints(h),x=!0,d=!1,A=p.computeFrenetFrames(h,!1),E=new z,R=new z,N=new z),d||(m=0,f=0,g=0,_=0);let T=a.extractPoints(l),y=T.shape,I=T.holes;if(!xn.isClockWise(y)){y=y.reverse();for(let ft=0,lt=I.length;ft<lt;ft++){let j=I[ft];xn.isClockWise(j)&&(I[ft]=j.reverse())}}function J(ft){let j=10000000000000001e-36,rt=ft[0];for(let yt=1;yt<=ft.length;yt++){let dt=yt%ft.length,bt=ft[dt],Ot=bt.x-rt.x,Nt=bt.y-rt.y,w=Ot*Ot+Nt*Nt,v=Math.max(Math.abs(bt.x),Math.abs(bt.y),Math.abs(rt.x),Math.abs(rt.y)),X=j*v*v;if(w<=X){ft.splice(dt,1),yt--;continue}rt=bt}}J(y),I.forEach(J);let F=I.length,H=y;for(let ft=0;ft<F;ft++){let lt=I[ft];y=y.concat(lt)}function k(ft,lt,j){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(lt,j)}let nt=y.length;function V(ft,lt,j){let rt,yt,dt,bt=ft.x-lt.x,Ot=ft.y-lt.y,Nt=j.x-ft.x,w=j.y-ft.y,v=bt*bt+Ot*Ot,X=bt*w-Ot*Nt;if(Math.abs(X)>Number.EPSILON){let et=Math.sqrt(v),D=Math.sqrt(Nt*Nt+w*w),L=lt.x-Ot/et,Q=lt.y+bt/et,q=j.x-w/D,P=j.y+Nt/D,B=((q-L)*w-(P-Q)*Nt)/(bt*w-Ot*Nt);rt=L+bt*B-ft.x,yt=Q+Ot*B-ft.y;let U=rt*rt+yt*yt;if(U<=2)return new Mt(rt,yt);dt=Math.sqrt(U/2)}else{let et=!1;bt>Number.EPSILON?Nt>Number.EPSILON&&(et=!0):bt<-Number.EPSILON?Nt<-Number.EPSILON&&(et=!0):Math.sign(Ot)===Math.sign(w)&&(et=!0),et?(rt=-Ot,yt=bt,dt=Math.sqrt(v)):(rt=bt,yt=Ot,dt=Math.sqrt(v/2))}return new Mt(rt/dt,yt/dt)}let ot=[];for(let ft=0,lt=H.length,j=lt-1,rt=ft+1;ft<lt;ft++,j++,rt++)j===lt&&(j=0),rt===lt&&(rt=0),ot[ft]=V(H[ft],H[j],H[rt]);let gt=[],at,W=ot.concat();for(let ft=0,lt=F;ft<lt;ft++){let j=I[ft];at=[];for(let rt=0,yt=j.length,dt=yt-1,bt=rt+1;rt<yt;rt++,dt++,bt++)dt===yt&&(dt=0),bt===yt&&(bt=0),at[rt]=V(j[rt],j[dt],j[bt]);gt.push(at),W=W.concat(at)}let mt;if(m===0)mt=xn.triangulateShape(H,I);else{let ft=[],lt=[];for(let j=0;j<m;j++){let rt=j/m,yt=f*Math.cos(rt*Math.PI/2),dt=g*Math.sin(rt*Math.PI/2)+_;for(let bt=0,Ot=H.length;bt<Ot;bt++){let Nt=k(H[bt],ot[bt],dt);Ct(Nt.x,Nt.y,-yt),rt===0&&ft.push(Nt)}for(let bt=0,Ot=F;bt<Ot;bt++){let Nt=I[bt];at=gt[bt];let w=[];for(let v=0,X=Nt.length;v<X;v++){let et=k(Nt[v],at[v],dt);Ct(et.x,et.y,-yt),rt===0&&w.push(et)}rt===0&&lt.push(w)}}mt=xn.triangulateShape(ft,lt)}let Et=mt.length,Tt=g+_;for(let ft=0;ft<nt;ft++){let lt=d?k(y[ft],W[ft],Tt):y[ft];x?(R.copy(A.normals[0]).multiplyScalar(lt.x),E.copy(A.binormals[0]).multiplyScalar(lt.y),N.copy(M[0]).add(R).add(E),Ct(N.x,N.y,N.z)):Ct(lt.x,lt.y,0)}for(let ft=1;ft<=h;ft++)for(let lt=0;lt<nt;lt++){let j=d?k(y[lt],W[lt],Tt):y[lt];x?(R.copy(A.normals[ft]).multiplyScalar(j.x),E.copy(A.binormals[ft]).multiplyScalar(j.y),N.copy(M[ft]).add(R).add(E),Ct(N.x,N.y,N.z)):Ct(j.x,j.y,u/h*ft)}for(let ft=m-1;ft>=0;ft--){let lt=ft/m,j=f*Math.cos(lt*Math.PI/2),rt=g*Math.sin(lt*Math.PI/2)+_;for(let yt=0,dt=H.length;yt<dt;yt++){let bt=k(H[yt],ot[yt],rt);Ct(bt.x,bt.y,u+j)}for(let yt=0,dt=I.length;yt<dt;yt++){let bt=I[yt];at=gt[yt];for(let Ot=0,Nt=bt.length;Ot<Nt;Ot++){let w=k(bt[Ot],at[Ot],rt);x?Ct(w.x,w.y+M[h-1].y,M[h-1].x+j):Ct(w.x,w.y,u+j)}}}$(),st();function $(){let ft=s.length/3;if(d){let lt=0,j=nt*lt;for(let rt=0;rt<Et;rt++){let yt=mt[rt];At(yt[2]+j,yt[1]+j,yt[0]+j)}lt=h+m*2,j=nt*lt;for(let rt=0;rt<Et;rt++){let yt=mt[rt];At(yt[0]+j,yt[1]+j,yt[2]+j)}}else{for(let lt=0;lt<Et;lt++){let j=mt[lt];At(j[2],j[1],j[0])}for(let lt=0;lt<Et;lt++){let j=mt[lt];At(j[0]+nt*h,j[1]+nt*h,j[2]+nt*h)}}n.addGroup(ft,s.length/3-ft,0)}function st(){let ft=s.length/3,lt=0;xt(H,lt),lt+=H.length;for(let j=0,rt=I.length;j<rt;j++){let yt=I[j];xt(yt,lt),lt+=yt.length}n.addGroup(ft,s.length/3-ft,1)}function xt(ft,lt){let j=ft.length;for(;--j>=0;){let rt=j,yt=j-1;yt<0&&(yt=ft.length-1);for(let dt=0,bt=h+m*2;dt<bt;dt++){let Ot=nt*dt,Nt=nt*(dt+1),w=lt+rt+Ot,v=lt+yt+Ot,X=lt+yt+Nt,et=lt+rt+Nt;Bt(w,v,X,et)}}}function Ct(ft,lt,j){c.push(ft),c.push(lt),c.push(j)}function At(ft,lt,j){Xt(ft),Xt(lt),Xt(j);let rt=s.length/3,yt=S.generateTopUV(n,s,rt-3,rt-2,rt-1);C(yt[0]),C(yt[1]),C(yt[2])}function Bt(ft,lt,j,rt){Xt(ft),Xt(lt),Xt(rt),Xt(lt),Xt(j),Xt(rt);let yt=s.length/3,dt=S.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);C(dt[0]),C(dt[1]),C(dt[3]),C(dt[1]),C(dt[2]),C(dt[3])}function Xt(ft){s.push(c[ft*3+0]),s.push(c[ft*3+1]),s.push(c[ft*3+2])}function C(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ju(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Jr[s.type]().fromJSON(s)),new i(n,t.options)}},Qu={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Mt(r,o),new Mt(a,c),new Mt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Mt(o,1-c),new Mt(l,1-u),new Mt(d,1-g),new Mt(_,1-p)]:[new Mt(a,1-c),new Mt(h,1-u),new Mt(f,1-g),new Mt(m,1-p)]}};function ju(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Xs=class i extends ge{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Yt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new z,d=new Mt,f=new z,g=new z,_=new z,m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let S=0;S<=e;S++){let M=n+S*h*s,x=Math.sin(M),A=Math.cos(M);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*x,u.y=t[E].y,u.z=t[E].x*A,o.push(u.x,u.y,u.z),d.x=S/e,d.y=E/(t.length-1),a.push(d.x,d.y);let R=c[3*E+0]*x,N=c[3*E+1],T=c[3*E+0]*A;l.push(R,N,T)}}for(let S=0;S<e;S++)for(let M=0;M<t.length-1;M++){let x=M+S*t.length,A=x,E=x+t.length,R=x+t.length+1,N=x+1;r.push(A,E,N),r.push(R,N,E)}this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("uv",new Kt(a,2)),this.setAttribute("normal",new Kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var yi=class i extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let S=p*d-o;for(let M=0;M<l;M++){let x=M*u-r;g.push(x,-S,0),_.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let M=S+l*p,x=S+l*(p+1),A=S+1+l*(p+1),E=S+1+l*p;f.push(M,x,E),f.push(x,A,E)}this.setIndex(f),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},qs=class i extends ge{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new z,g=new Mt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let p=0;p<n;p++){let S=p+m,M=S,x=S+n+1,A=S+n+2,E=S+1;a.push(M,x,E),a.push(x,A,E)}}this.setIndex(a),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Mi=class i extends ge{constructor(t=new re([new Mt(0,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(r,3)),this.setAttribute("uv",new Kt(o,2));function l(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;xn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let S=g[m];xn.isClockWise(S)===!0&&(g[m]=S.reverse())}let _=xn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let S=g[m];f=f.concat(S)}for(let m=0,p=f.length;m<p;m++){let S=f[m];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let m=0,p=_.length;m<p;m++){let S=_[m],M=S[0]+u,x=S[1]+u,A=S[2]+u;n.push(M,x,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return tf(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function tf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ts=class i extends ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new z,d=new z,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let S=[],M=p/n,x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let E=A/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(E+x,1-M),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let M=h[p][S+1],x=h[p][S],A=h[p+1][S],E=h[p+1][S+1];(p!==0||o>0)&&f.push(M,x,E),(p!==n-1||c<Math.PI)&&f.push(x,A,E)}this.setIndex(f),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Tn=class i extends ge{constructor(t=new ks(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,c=new z,l=new Mt,h=new z,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(f,2));function _(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),S(),p()}function m(M){h=t.getPointAt(M/e,h);let x=o.normals[M],A=o.binormals[M];for(let E=0;E<=s;E++){let R=E/s*Math.PI*2,N=Math.sin(R),T=-Math.cos(R);c.x=T*x.x+N*A.x,c.y=T*x.y+N*A.y,c.z=T*x.z+N*A.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let x=1;x<=s;x++){let A=(s+1)*(M-1)+(x-1),E=(s+1)*M+(x-1),R=(s+1)*M+x,N=(s+1)*(M-1)+x;g.push(A,E,N),g.push(E,R,N)}}function S(){for(let M=0;M<=e;M++)for(let x=0;x<=s;x++)l.x=M/e,l.y=x/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Jr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var fn=class extends ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},es=class extends fn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Kr=class extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qr=class extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Dr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ef(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Si=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jr=class extends Si{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oa,endingEnd:Oa}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ba:r=t,a=2*e-n;break;case za:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ba:o=t,c=2*n-e;break;case za:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,S=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*_+.5*g,x=f*m-f*_;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+S*o[l+A]+M*o[c+A]+x*o[u+A];return r}},to=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},eo=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Je=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Dr(e,this.TimeBufferType),this.values=Dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Dr(t.times,Array),values:Dr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case bs:e=this.InterpolantFactoryMethodDiscrete;break;case Br:e=this.InterpolantFactoryMethodLinear;break;case Ur:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bs;case this.InterpolantFactoryMethodLinear:return Br;case this.InterpolantFactoryMethodSmooth:return Ur}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&ef(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ur,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Je.prototype.ValueTypeName="";Je.prototype.TimeBufferType=Float32Array;Je.prototype.ValueBufferType=Float32Array;Je.prototype.DefaultInterpolation=Br;var ei=class extends Je{constructor(t,e,n){super(t,e,n)}};ei.prototype.ValueTypeName="bool";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=bs;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};no.prototype.ValueTypeName="color";var io=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};io.prototype.ValueTypeName="number";var so=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Bn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ys=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new so(this.times,this.values,this.getValueSize(),t)}};Ys.prototype.ValueTypeName="quaternion";Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends Je{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="string";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=bs;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};ro.prototype.ValueTypeName="vector";var oo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},lh=new oo,ao=class{constructor(t){this.manager=t!==void 0?t:lh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Js=class extends Zs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Fa=new pe,dl=new z,pl=new z,Xa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;dl.setFromMatrixPosition(t.matrixWorld),e.position.copy(dl),pl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pl),e.updateMatrixWorld(),Fa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $s=class extends Ls{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qa=class extends Xa{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ks=class extends Zs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new qa}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var co=class extends Ce{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var gc="\\[\\]\\.:\\/",nf=new RegExp("["+gc+"]","g"),_c="[^"+gc+"]",sf="[^"+gc.replace("\\.","")+"]",rf=/((?:WC+[\/:])*)/.source.replace("WC",_c),of=/(WCOD+)?/.source.replace("WCOD",sf),af=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_c),cf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_c),lf=new RegExp("^"+rf+of+af+cf+"$"),hf=["material","materials","bones","map"],Ya=class{constructor(t,e,n){let s=n||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nf,"")}static parseTrackName(t){let e=lf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=Ya;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nm=new Float32Array(1);function xc(i,t,e,n){let s=uf(n);switch(e){case oc:return i*t;case cc:return i*t/s.components*s.byteLength;case bo:return i*t/s.components*s.byteLength;case lc:return i*t*2/s.components*s.byteLength;case To:return i*t*2/s.components*s.byteLength;case ac:return i*t*3/s.components*s.byteLength;case Ie:return i*t*4/s.components*s.byteLength;case wo:return i*t*4/s.components*s.byteLength;case tr:case er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ao:case Ro:return Math.max(i,16)*Math.max(t,8)/4;case Eo:case Co:return Math.max(i,8)*Math.max(t,8)/2;case Io:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case No:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yo:case Zo:case Jo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $o:case Ko:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qo:case jo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function uf(i){switch(i){case dn:case nc:return{byteLength:1,components:1};case is:case ic:case ss:return{byteLength:2,components:1};case Mo:case So:return{byteLength:2,components:4};case si:case yo:case tn:return{byteLength:4,components:1};case sc:case rc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Dh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vf(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mf=`#ifdef USE_ALPHAHASH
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
#endif`,Sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ef=`#ifdef USE_AOMAP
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
#endif`,Af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cf=`#ifdef USE_BATCHING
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
#endif`,Rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,If=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Df=`#ifdef USE_IRIDESCENCE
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
#endif`,Uf=`#ifdef USE_BUMPMAP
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hf=`#define PI 3.141592653589793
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
} // validated`,Wf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xf=`vec3 transformedNormal = objectNormal;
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
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$f="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,td=`#ifdef USE_ENVMAP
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
#endif`,ed=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,od=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ad=`#ifdef USE_GRADIENTMAP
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
}`,cd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ld=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ud=`uniform bool receiveShadow;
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
#endif`,fd=`#ifdef USE_ENVMAP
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
#endif`,dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,md=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_d=`PhysicalMaterial material;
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
#endif`,xd=`struct PhysicalMaterial {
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
}`,vd=`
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
#endif`,yd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Md=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Td=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ed=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ad=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rd=`#if defined( USE_POINTS_UV )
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
#endif`,Id=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ld=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ud=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nd=`#ifdef USE_MORPHTARGETS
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
#endif`,Fd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Od=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gd=`#ifdef USE_NORMALMAP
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
#endif`,Hd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$d=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s0=`float getShadowMask() {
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
}`,r0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,a0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,l0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#ifdef USE_TRANSMISSION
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y0=`uniform sampler2D t2D;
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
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
}`,E0=`#if DEPTH_PACKING == 3200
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
}`,A0=`#define DISTANCE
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
}`,C0=`#define DISTANCE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`uniform float scale;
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
}`,L0=`uniform vec3 diffuse;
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
}`,D0=`#include <common>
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
}`,U0=`uniform vec3 diffuse;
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
}`,N0=`#define LAMBERT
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
}`,F0=`#define LAMBERT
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
}`,O0=`#define MATCAP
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
}`,B0=`#define MATCAP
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
}`,z0=`#define NORMAL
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
}`,k0=`#define NORMAL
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
}`,V0=`#define PHONG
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
}`,G0=`#define PHONG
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
}`,H0=`#define STANDARD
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
}`,W0=`#define STANDARD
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
}`,X0=`#define TOON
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
}`,q0=`#define TOON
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
}`,Y0=`uniform float size;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,$0=`uniform vec3 color;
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
}`,K0=`uniform float rotation;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:yf,alphahash_pars_fragment:Mf,alphamap_fragment:Sf,alphamap_pars_fragment:bf,alphatest_fragment:Tf,alphatest_pars_fragment:wf,aomap_fragment:Ef,aomap_pars_fragment:Af,batching_pars_vertex:Cf,batching_vertex:Rf,begin_vertex:If,beginnormal_vertex:Pf,bsdfs:Lf,iridescence_fragment:Df,bumpmap_pars_fragment:Uf,clipping_planes_fragment:Nf,clipping_planes_pars_fragment:Ff,clipping_planes_pars_vertex:Of,clipping_planes_vertex:Bf,color_fragment:zf,color_pars_fragment:kf,color_pars_vertex:Vf,color_vertex:Gf,common:Hf,cube_uv_reflection_fragment:Wf,defaultnormal_vertex:Xf,displacementmap_pars_vertex:qf,displacementmap_vertex:Yf,emissivemap_fragment:Zf,emissivemap_pars_fragment:Jf,colorspace_fragment:$f,colorspace_pars_fragment:Kf,envmap_fragment:Qf,envmap_common_pars_fragment:jf,envmap_pars_fragment:td,envmap_pars_vertex:ed,envmap_physical_pars_fragment:fd,envmap_vertex:nd,fog_vertex:id,fog_pars_vertex:sd,fog_fragment:rd,fog_pars_fragment:od,gradientmap_pars_fragment:ad,lightmap_pars_fragment:cd,lights_lambert_fragment:ld,lights_lambert_pars_fragment:hd,lights_pars_begin:ud,lights_toon_fragment:dd,lights_toon_pars_fragment:pd,lights_phong_fragment:md,lights_phong_pars_fragment:gd,lights_physical_fragment:_d,lights_physical_pars_fragment:xd,lights_fragment_begin:vd,lights_fragment_maps:yd,lights_fragment_end:Md,logdepthbuf_fragment:Sd,logdepthbuf_pars_fragment:bd,logdepthbuf_pars_vertex:Td,logdepthbuf_vertex:wd,map_fragment:Ed,map_pars_fragment:Ad,map_particle_fragment:Cd,map_particle_pars_fragment:Rd,metalnessmap_fragment:Id,metalnessmap_pars_fragment:Pd,morphinstance_vertex:Ld,morphcolor_vertex:Dd,morphnormal_vertex:Ud,morphtarget_pars_vertex:Nd,morphtarget_vertex:Fd,normal_fragment_begin:Od,normal_fragment_maps:Bd,normal_pars_fragment:zd,normal_pars_vertex:kd,normal_vertex:Vd,normalmap_pars_fragment:Gd,clearcoat_normal_fragment_begin:Hd,clearcoat_normal_fragment_maps:Wd,clearcoat_pars_fragment:Xd,iridescence_pars_fragment:qd,opaque_fragment:Yd,packing:Zd,premultiplied_alpha_fragment:Jd,project_vertex:$d,dithering_fragment:Kd,dithering_pars_fragment:Qd,roughnessmap_fragment:jd,roughnessmap_pars_fragment:t0,shadowmap_pars_fragment:e0,shadowmap_pars_vertex:n0,shadowmap_vertex:i0,shadowmask_pars_fragment:s0,skinbase_vertex:r0,skinning_pars_vertex:o0,skinning_vertex:a0,skinnormal_vertex:c0,specularmap_fragment:l0,specularmap_pars_fragment:h0,tonemapping_fragment:u0,tonemapping_pars_fragment:f0,transmission_fragment:d0,transmission_pars_fragment:p0,uv_pars_fragment:m0,uv_pars_vertex:g0,uv_vertex:_0,worldpos_vertex:x0,background_vert:v0,background_frag:y0,backgroundCube_vert:M0,backgroundCube_frag:S0,cube_vert:b0,cube_frag:T0,depth_vert:w0,depth_frag:E0,distanceRGBA_vert:A0,distanceRGBA_frag:C0,equirect_vert:R0,equirect_frag:I0,linedashed_vert:P0,linedashed_frag:L0,meshbasic_vert:D0,meshbasic_frag:U0,meshlambert_vert:N0,meshlambert_frag:F0,meshmatcap_vert:O0,meshmatcap_frag:B0,meshnormal_vert:z0,meshnormal_frag:k0,meshphong_vert:V0,meshphong_frag:G0,meshphysical_vert:H0,meshphysical_frag:W0,meshtoon_vert:X0,meshtoon_frag:q0,points_vert:Y0,points_frag:Z0,shadow_vert:J0,shadow_frag:$0,sprite_vert:K0,sprite_frag:Q0},Pt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},An={basic:{uniforms:Pe([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Pe([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Pe([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Pe([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Pe([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Pe([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Pe([Pt.points,Pt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Pe([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Pe([Pt.common,Pt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Pe([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Pe([Pt.sprite,Pt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Pe([Pt.common,Pt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Pe([Pt.lights,Pt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};An.physical={uniforms:Pe([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var ta={r:0,b:0,g:0},Ei=new ln,j0=new pe;function tp(i,t,e,n,s,r,o){let a=new Zt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function _(M){let x=!1,A=g(M);A===null?p(a,c):A&&A.isColor&&(p(A,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,x){let A=g(x);A&&(A.isCubeTexture||A.mapping===Qs)?(h===void 0&&(h=new Se(new je(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:wi(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ei.copy(x.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(j0.makeRotationFromEuler(Ei)),h.material.toneMapped=$t.getTransfer(A.colorSpace)!==te,(u!==A||d!==A.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Se(new yi(2,2),new hn({name:"BackgroundMaterial",uniforms:wi(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=$t.getTransfer(A.colorSpace)!==te,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,x){M.getRGB(ta,pc(i)),n.buffers.color.setClear(ta.r,ta.g,ta.b,x,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:m,dispose:S}}function ep(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,I,Z,J,F){let H=!1,k=u(J,Z,I);r!==k&&(r=k,l(r.object)),H=f(y,J,Z,F),H&&g(y,J,Z,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,x(y,I,Z,J),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,I,Z){let J=Z.wireframe===!0,F=n[y.id];F===void 0&&(F={},n[y.id]=F);let H=F[I.id];H===void 0&&(H={},F[I.id]=H);let k=H[J];return k===void 0&&(k=d(c()),H[J]=k),k}function d(y){let I=[],Z=[],J=[];for(let F=0;F<e;F++)I[F]=0,Z[F]=0,J[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:Z,attributeDivisors:J,object:y,attributes:{},index:null}}function f(y,I,Z,J){let F=r.attributes,H=I.attributes,k=0,nt=Z.getAttributes();for(let V in nt)if(nt[V].location>=0){let gt=F[V],at=H[V];if(at===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(at=y.instanceColor)),gt===void 0||gt.attribute!==at||at&&gt.data!==at.data)return!0;k++}return r.attributesNum!==k||r.index!==J}function g(y,I,Z,J){let F={},H=I.attributes,k=0,nt=Z.getAttributes();for(let V in nt)if(nt[V].location>=0){let gt=H[V];gt===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(gt=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(gt=y.instanceColor));let at={};at.attribute=gt,gt&&gt.data&&(at.data=gt.data),F[V]=at,k++}r.attributes=F,r.attributesNum=k,r.index=J}function _(){let y=r.newAttributes;for(let I=0,Z=y.length;I<Z;I++)y[I]=0}function m(y){p(y,0)}function p(y,I){let Z=r.newAttributes,J=r.enabledAttributes,F=r.attributeDivisors;Z[y]=1,J[y]===0&&(i.enableVertexAttribArray(y),J[y]=1),F[y]!==I&&(i.vertexAttribDivisor(y,I),F[y]=I)}function S(){let y=r.newAttributes,I=r.enabledAttributes;for(let Z=0,J=I.length;Z<J;Z++)I[Z]!==y[Z]&&(i.disableVertexAttribArray(Z),I[Z]=0)}function M(y,I,Z,J,F,H,k){k===!0?i.vertexAttribIPointer(y,I,Z,F,H):i.vertexAttribPointer(y,I,Z,J,F,H)}function x(y,I,Z,J){_();let F=J.attributes,H=Z.getAttributes(),k=I.defaultAttributeValues;for(let nt in H){let V=H[nt];if(V.location>=0){let ot=F[nt];if(ot===void 0&&(nt==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),nt==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor)),ot!==void 0){let gt=ot.normalized,at=ot.itemSize,W=t.get(ot);if(W===void 0)continue;let mt=W.buffer,Et=W.type,Tt=W.bytesPerElement,$=Et===i.INT||Et===i.UNSIGNED_INT||ot.gpuType===yo;if(ot.isInterleavedBufferAttribute){let st=ot.data,xt=st.stride,Ct=ot.offset;if(st.isInstancedInterleavedBuffer){for(let At=0;At<V.locationSize;At++)p(V.location+At,st.meshPerAttribute);y.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let At=0;At<V.locationSize;At++)m(V.location+At);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let At=0;At<V.locationSize;At++)M(V.location+At,at/V.locationSize,Et,gt,xt*Tt,(Ct+at/V.locationSize*At)*Tt,$)}else{if(ot.isInstancedBufferAttribute){for(let st=0;st<V.locationSize;st++)p(V.location+st,ot.meshPerAttribute);y.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let st=0;st<V.locationSize;st++)m(V.location+st);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let st=0;st<V.locationSize;st++)M(V.location+st,at/V.locationSize,Et,gt,at*Tt,at/V.locationSize*st*Tt,$)}}else if(k!==void 0){let gt=k[nt];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(V.location,gt);break;case 3:i.vertexAttrib3fv(V.location,gt);break;case 4:i.vertexAttrib4fv(V.location,gt);break;default:i.vertexAttrib1fv(V.location,gt)}}}}S()}function A(){N();for(let y in n){let I=n[y];for(let Z in I){let J=I[Z];for(let F in J)h(J[F].object),delete J[F];delete I[Z]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let Z in I){let J=I[Z];for(let F in J)h(J[F].object),delete J[F];delete I[Z]}delete n[y.id]}function R(y){for(let I in n){let Z=n[I];if(Z[y.id]===void 0)continue;let J=Z[y.id];for(let F in J)h(J[F].object),delete J[F];delete Z[y.id]}}function N(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function np(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ip(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Ie&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let N=R===ss&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==dn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==tn&&!N)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:A,maxSamples:E}}function sp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new _n,a=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let S=r?0:n,M=S*4,x=p.clippingState||null;c.value=x,x=h(g,d,M,f);for(let A=0;A!==M;++A)x[A]=e[A];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=f;M!==_;++M,x+=4)o.copy(u[M]).applyMatrix4(S,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function rp(i){let t=new WeakMap;function e(o,a){return a===ns?o.mapping=bi:a===xo&&(o.mapping=Ti),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ns||a===xo)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Xr(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ls=4,hh=[.125,.215,.35,.446,.526,.582],Ri=20,vc=new $s,uh=new Zt,yc=null,Mc=0,Sc=0,bc=!1,Ci=(1+Math.sqrt(5))/2,cs=1/Ci,fh=[new z(-Ci,cs,0),new z(Ci,cs,0),new z(-cs,0,Ci),new z(cs,0,Ci),new z(0,Ci,-cs),new z(0,Ci,cs),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],op=new z,us=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=op}=r;yc=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yc,Mc,Sc),this._renderer.xr.enabled=bc,t.scissorTest=!1,ea(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bi||t.mapping===Ti?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yc=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:ss,format:Ie,colorSpace:_i,depthBuffer:!1},s=dh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ap(r)),this._blurMaterial=cp(r,t,e)}return s}_compileMaterial(t){let e=new Se(this._lodPlanes[0],t);this._renderer.compile(e,vc)}_sceneToCubeUV(t,e,n,s,r){let c=new Ce(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(uh),u.toneMapping=Vn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Rs({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),m=new Se(new je,_),p=!1,S=t.background;S?S.isColor&&(_.color.copy(S),t.background=null,p=!0):(_.color.copy(uh),p=!0);for(let M=0;M<6;M++){let x=M%3;x===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):x===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let A=this._cubeSize;ea(s,x*A,M>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===bi||t.mapping===Ti;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ph());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ea(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,vc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=fh[(s-r-1)%fh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Se(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ri-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ri;m>Ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);let p=[],S=0;for(let R=0;R<Ri;++R){let N=R/_,T=Math.exp(-N*N/2);p.push(T),R===0?S+=T:R<m&&(S+=2*T)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;let x=this._sizeLods[s],A=3*x*(s>M-ls?s-M+ls:0),E=4*(this._cubeSize-x);ea(e,A,E,3*x,2*x),c.setRenderTarget(e),c.render(u,vc)}};function ap(i){let t=[],e=[],n=[],s=i,r=i-ls+1+hh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ls?c=hh[o-i+ls-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*f),M=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let E=0;E<f;E++){let R=E%3*2/3-1,N=E>2?0:-1,T=[R,N,0,R+2/3,N,0,R+2/3,N+1,0,R,N,0,R+2/3,N+1,0,R,N+1,0];S.set(T,_*g*E),M.set(d,m*g*E);let y=[E,E,E,E,E,E];x.set(y,p*g*E)}let A=new ge;A.setAttribute("position",new Me(S,_)),A.setAttribute("uv",new Me(M,m)),A.setAttribute("faceIndex",new Me(x,p)),t.push(A),s>ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function dh(i,t,e){let n=new vn(i,t,e);return n.texture.mapping=Qs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ea(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function cp(i,t,e){let n=new Float32Array(Ri),s=new z(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function ph(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function mh(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Dc(){return`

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
	`}function lp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ns||c===xo,h=c===bi||c===Ti;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new us(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new us(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function hp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Yi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function up(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let S=f.array;_=f.version;for(let M=0,x=S.length;M<x;M+=3){let A=S[M+0],E=S[M+1],R=S[M+2];d.push(A,E,E,R,R,A)}}else if(g!==void 0){let S=g.array;_=g.version;for(let M=0,x=S.length/3-1;M<x;M+=3){let A=M+0,E=M+1,R=M+2;d.push(A,E,E,R,R,A)}}else return;let m=new(dc(d)?Ps:Is)(d,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function fp(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*_[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pp(i,t,e){let n=new WeakMap,s=new fe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let T=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let x=a.attributes.position.count*M,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*A*4*u),R=new As(E,x,A,u);R.type=tn,R.needsUpdate=!0;let N=M*4;for(let y=0;y<u;y++){let I=m[y],Z=p[y],J=S[y],F=x*A*4*y;for(let H=0;H<I.count;H++){let k=H*N;f===!0&&(s.fromBufferAttribute(I,H),E[F+k+0]=s.x,E[F+k+1]=s.y,E[F+k+2]=s.z,E[F+k+3]=0),g===!0&&(s.fromBufferAttribute(Z,H),E[F+k+4]=s.x,E[F+k+5]=s.y,E[F+k+6]=s.z,E[F+k+7]=0),_===!0&&(s.fromBufferAttribute(J,H),E[F+k+8]=s.x,E[F+k+9]=s.y,E[F+k+10]=s.z,E[F+k+11]=J.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Mt(x,A)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function mp(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Uh=new Ne,gh=new Ns(1,1),Nh=new As,Fh=new Gr,Oh=new Ds,_h=[],xh=[],vh=new Float32Array(16),yh=new Float32Array(9),Mh=new Float32Array(4);function fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_h[s];if(r===void 0&&(r=new Float32Array(s),_h[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sa(i,t){let e=xh[t];e===void 0&&(e=new Int32Array(t),xh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _p(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2fv(this.addr,t),ve(e,t)}}function xp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;i.uniform3fv(this.addr,t),ve(e,t)}}function vp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4fv(this.addr,t),ve(e,t)}}function yp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Mh.set(n),i.uniformMatrix2fv(this.addr,!1,Mh),ve(e,n)}}function Mp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;yh.set(n),i.uniformMatrix3fv(this.addr,!1,yh),ve(e,n)}}function Sp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;vh.set(n),i.uniformMatrix4fv(this.addr,!1,vh),ve(e,n)}}function bp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2iv(this.addr,t),ve(e,t)}}function wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3iv(this.addr,t),ve(e,t)}}function Ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4iv(this.addr,t),ve(e,t)}}function Ap(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Cp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2uiv(this.addr,t),ve(e,t)}}function Rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3uiv(this.addr,t),ve(e,t)}}function Ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4uiv(this.addr,t),ve(e,t)}}function Pp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(gh.compareFunction=uc,r=gh):r=Uh,e.setTexture2D(t||r,s)}function Lp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Fh,s)}function Dp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Oh,s)}function Up(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nh,s)}function Np(i){switch(i){case 5126:return gp;case 35664:return _p;case 35665:return xp;case 35666:return vp;case 35674:return yp;case 35675:return Mp;case 35676:return Sp;case 5124:case 35670:return bp;case 35667:case 35671:return Tp;case 35668:case 35672:return wp;case 35669:case 35673:return Ep;case 5125:return Ap;case 36294:return Cp;case 36295:return Rp;case 36296:return Ip;case 35678:case 36198:case 36298:case 36306:case 35682:return Pp;case 35679:case 36299:case 36307:return Lp;case 35680:case 36300:case 36308:case 36293:return Dp;case 36289:case 36303:case 36311:case 36292:return Up}}function Fp(i,t){i.uniform1fv(this.addr,t)}function Op(i,t){let e=fs(t,this.size,2);i.uniform2fv(this.addr,e)}function Bp(i,t){let e=fs(t,this.size,3);i.uniform3fv(this.addr,e)}function zp(i,t){let e=fs(t,this.size,4);i.uniform4fv(this.addr,e)}function kp(i,t){let e=fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vp(i,t){let e=fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gp(i,t){let e=fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hp(i,t){i.uniform1iv(this.addr,t)}function Wp(i,t){i.uniform2iv(this.addr,t)}function Xp(i,t){i.uniform3iv(this.addr,t)}function qp(i,t){i.uniform4iv(this.addr,t)}function Yp(i,t){i.uniform1uiv(this.addr,t)}function Zp(i,t){i.uniform2uiv(this.addr,t)}function Jp(i,t){i.uniform3uiv(this.addr,t)}function $p(i,t){i.uniform4uiv(this.addr,t)}function Kp(i,t,e){let n=this.cache,s=t.length,r=sa(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Uh,r[o])}function Qp(i,t,e){let n=this.cache,s=t.length,r=sa(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Fh,r[o])}function jp(i,t,e){let n=this.cache,s=t.length,r=sa(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Oh,r[o])}function t1(i,t,e){let n=this.cache,s=t.length,r=sa(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Nh,r[o])}function e1(i){switch(i){case 5126:return Fp;case 35664:return Op;case 35665:return Bp;case 35666:return zp;case 35674:return kp;case 35675:return Vp;case 35676:return Gp;case 5124:case 35670:return Hp;case 35667:case 35671:return Wp;case 35668:case 35672:return Xp;case 35669:case 35673:return qp;case 5125:return Yp;case 36294:return Zp;case 36295:return Jp;case 36296:return $p;case 35678:case 36198:case 36298:case 36306:case 35682:return Kp;case 35679:case 36299:case 36307:return Qp;case 35680:case 36300:case 36308:case 36293:return jp;case 36289:case 36303:case 36311:case 36292:return t1}}var wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Np(e.type)}},Ec=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e1(e.type)}},Ac=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Tc=/(\w+)(\])?(\[|\.)?/g;function Sh(i,t){i.seq.push(t),i.map[t.id]=t}function n1(i,t,e){let n=i.name,s=n.length;for(Tc.lastIndex=0;;){let r=Tc.exec(n),o=Tc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Sh(e,l===void 0?new wc(a,i,t):new Ec(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ac(a),Sh(e,u)),e=u}}}var hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);n1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function bh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var i1=37297,s1=0;function r1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Th=new Wt;function o1(i){$t._getMatrix(Th,$t.workingColorSpace,i);let t=`mat3( ${Th.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case Ts:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+r1(i.getShaderSource(t),a)}else return r}function a1(i,t){let e=o1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function c1(i,t){let e;switch(t){case Bl:e="Linear";break;case zl:e="Reinhard";break;case kl:e="Cineon";break;case _o:e="ACESFilmic";break;case Gl:e="AgX";break;case Hl:e="Neutral";break;case Vl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var na=new z;function l1(){$t.getLuminanceCoefficients(na);let i=na.x.toFixed(4),t=na.y.toFixed(4),e=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function u1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function f1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function sr(i){return i!==""}function Eh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ah(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cc(i){return i.replace(d1,m1)}var p1=new Map;function m1(i,t){let e=qt[t];if(e===void 0){let n=p1.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Cc(e)}var g1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(i){return i.replace(g1,_1)}function _1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function x1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ja?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_l?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(t="SHADOWMAP_TYPE_VSM"),t}function v1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case bi:case Ti:t="ENVMAP_TYPE_CUBE";break;case Qs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function y1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ti:t="ENVMAP_MODE_REFRACTION";break}return t}function M1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ja:t="ENVMAP_BLENDING_MULTIPLY";break;case Fl:t="ENVMAP_BLENDING_MIX";break;case Ol:t="ENVMAP_BLENDING_ADD";break}return t}function S1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function b1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=x1(e),l=v1(e),h=y1(e),u=M1(e),d=S1(e),f=h1(e),g=u1(r),_=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sr).join(`
`),p.length>0&&(p+=`
`)):(m=[Rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),p=[Rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?c1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,a1("linearToOutputTexel",e.outputColorSpace),l1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sr).join(`
`)),o=Cc(o),o=Eh(o,e),o=Ah(o,e),a=Cc(a),a=Eh(a,e),a=Ah(a,e),o=Ch(o),a=Ch(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=S+m+o,x=S+p+a,A=bh(s,s.VERTEX_SHADER,M),E=bh(s,s.FRAGMENT_SHADER,x);s.attachShader(_,A),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(I){if(i.debug.checkShaderErrors){let Z=s.getProgramInfoLog(_)||"",J=s.getShaderInfoLog(A)||"",F=s.getShaderInfoLog(E)||"",H=Z.trim(),k=J.trim(),nt=F.trim(),V=!0,ot=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,E);else{let gt=wh(s,A,"vertex"),at=wh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+gt+`
`+at)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(k===""||nt==="")&&(ot=!1);ot&&(I.diagnostics={runnable:V,programLog:H,vertexShader:{log:k,prefix:m},fragmentShader:{log:nt,prefix:p}})}s.deleteShader(A),s.deleteShader(E),N=new hs(s,_),T=f1(s,_)}let N;this.getUniforms=function(){return N===void 0&&R(this),N};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,i1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=E,this}var T1=0,Rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ic(t),e.set(t,n)),n}},Ic=class{constructor(t){this.id=T1++,this.code=t,this.usedTimes=0}};function w1(i,t,e,n,s,r,o){let a=new Cs,c=new Rc,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,y,I,Z,J){let F=Z.fog,H=J.geometry,k=T.isMeshStandardMaterial?Z.environment:null,nt=(T.isMeshStandardMaterial?e:t).get(T.envMap||k),V=nt&&nt.mapping===Qs?nt.image.height:null,ot=g[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let gt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,at=gt!==void 0?gt.length:0,W=0;H.morphAttributes.position!==void 0&&(W=1),H.morphAttributes.normal!==void 0&&(W=2),H.morphAttributes.color!==void 0&&(W=3);let mt,Et,Tt,$;if(ot){let jt=An[ot];mt=jt.vertexShader,Et=jt.fragmentShader}else mt=T.vertexShader,Et=T.fragmentShader,c.update(T),Tt=c.getVertexShaderID(T),$=c.getFragmentShaderID(T);let st=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Ct=J.isInstancedMesh===!0,At=J.isBatchedMesh===!0,Bt=!!T.map,Xt=!!T.matcap,C=!!nt,ft=!!T.aoMap,lt=!!T.lightMap,j=!!T.bumpMap,rt=!!T.normalMap,yt=!!T.displacementMap,dt=!!T.emissiveMap,bt=!!T.metalnessMap,Ot=!!T.roughnessMap,Nt=T.anisotropy>0,w=T.clearcoat>0,v=T.dispersion>0,X=T.iridescence>0,et=T.sheen>0,D=T.transmission>0,L=Nt&&!!T.anisotropyMap,Q=w&&!!T.clearcoatMap,q=w&&!!T.clearcoatNormalMap,P=w&&!!T.clearcoatRoughnessMap,B=X&&!!T.iridescenceMap,U=X&&!!T.iridescenceThicknessMap,K=et&&!!T.sheenColorMap,pt=et&&!!T.sheenRoughnessMap,ct=!!T.specularMap,_t=!!T.specularColorMap,Rt=!!T.specularIntensityMap,O=D&&!!T.transmissionMap,ht=D&&!!T.thicknessMap,St=!!T.gradientMap,It=!!T.alphaMap,vt=T.alphaTest>0,ut=!!T.alphaHash,Ut=!!T.extensions,Ht=Vn;T.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Ht=i.toneMapping);let se={shaderID:ot,shaderType:T.type,shaderName:T.name,vertexShader:mt,fragmentShader:Et,defines:T.defines,customVertexShaderID:Tt,customFragmentShaderID:$,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:At,batchingColor:At&&J._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&J.instanceColor!==null,instancingMorph:Ct&&J.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:_i,alphaToCoverage:!!T.alphaToCoverage,map:Bt,matcap:Xt,envMap:C,envMapMode:C&&nt.mapping,envMapCubeUVHeight:V,aoMap:ft,lightMap:lt,bumpMap:j,normalMap:rt,displacementMap:d&&yt,emissiveMap:dt,normalMapObjectSpace:rt&&T.normalMapType===Yl,normalMapTangentSpace:rt&&T.normalMapType===hc,metalnessMap:bt,roughnessMap:Ot,anisotropy:Nt,anisotropyMap:L,clearcoat:w,clearcoatMap:Q,clearcoatNormalMap:q,clearcoatRoughnessMap:P,dispersion:v,iridescence:X,iridescenceMap:B,iridescenceThicknessMap:U,sheen:et,sheenColorMap:K,sheenRoughnessMap:pt,specularMap:ct,specularColorMap:_t,specularIntensityMap:Rt,transmission:D,transmissionMap:O,thicknessMap:ht,gradientMap:St,opaque:T.transparent===!1&&T.blending===mi&&T.alphaToCoverage===!1,alphaMap:It,alphaTest:vt,alphaHash:ut,combine:T.combine,mapUv:Bt&&_(T.map.channel),aoMapUv:ft&&_(T.aoMap.channel),lightMapUv:lt&&_(T.lightMap.channel),bumpMapUv:j&&_(T.bumpMap.channel),normalMapUv:rt&&_(T.normalMap.channel),displacementMapUv:yt&&_(T.displacementMap.channel),emissiveMapUv:dt&&_(T.emissiveMap.channel),metalnessMapUv:bt&&_(T.metalnessMap.channel),roughnessMapUv:Ot&&_(T.roughnessMap.channel),anisotropyMapUv:L&&_(T.anisotropyMap.channel),clearcoatMapUv:Q&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:q&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:B&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:U&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:K&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:pt&&_(T.sheenRoughnessMap.channel),specularMapUv:ct&&_(T.specularMap.channel),specularColorMapUv:_t&&_(T.specularColorMap.channel),specularIntensityMapUv:Rt&&_(T.specularIntensityMap.channel),transmissionMapUv:O&&_(T.transmissionMap.channel),thicknessMapUv:ht&&_(T.thicknessMap.channel),alphaMapUv:It&&_(T.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(rt||Nt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!H.attributes.uv&&(Bt||It),fog:!!F,useFog:T.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:J.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:W,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Bt&&T.map.isVideoTexture===!0&&$t.getTransfer(T.map.colorSpace)===te,decodeVideoTextureEmissive:dt&&T.emissiveMap.isVideoTexture===!0&&$t.getTransfer(T.emissiveMap.colorSpace)===te,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===En,flipSided:T.side===Oe,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ut&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&T.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function p(T){let y=[];if(T.shaderID?y.push(T.shaderID):(y.push(T.customVertexShaderID),y.push(T.customFragmentShaderID)),T.defines!==void 0)for(let I in T.defines)y.push(I),y.push(T.defines[I]);return T.isRawShaderMaterial===!1&&(S(y,T),M(y,T),y.push(i.outputColorSpace)),y.push(T.customProgramCacheKey),y.join()}function S(T,y){T.push(y.precision),T.push(y.outputColorSpace),T.push(y.envMapMode),T.push(y.envMapCubeUVHeight),T.push(y.mapUv),T.push(y.alphaMapUv),T.push(y.lightMapUv),T.push(y.aoMapUv),T.push(y.bumpMapUv),T.push(y.normalMapUv),T.push(y.displacementMapUv),T.push(y.emissiveMapUv),T.push(y.metalnessMapUv),T.push(y.roughnessMapUv),T.push(y.anisotropyMapUv),T.push(y.clearcoatMapUv),T.push(y.clearcoatNormalMapUv),T.push(y.clearcoatRoughnessMapUv),T.push(y.iridescenceMapUv),T.push(y.iridescenceThicknessMapUv),T.push(y.sheenColorMapUv),T.push(y.sheenRoughnessMapUv),T.push(y.specularMapUv),T.push(y.specularColorMapUv),T.push(y.specularIntensityMapUv),T.push(y.transmissionMapUv),T.push(y.thicknessMapUv),T.push(y.combine),T.push(y.fogExp2),T.push(y.sizeAttenuation),T.push(y.morphTargetsCount),T.push(y.morphAttributeCount),T.push(y.numDirLights),T.push(y.numPointLights),T.push(y.numSpotLights),T.push(y.numSpotLightMaps),T.push(y.numHemiLights),T.push(y.numRectAreaLights),T.push(y.numDirLightShadows),T.push(y.numPointLightShadows),T.push(y.numSpotLightShadows),T.push(y.numSpotLightShadowsWithMaps),T.push(y.numLightProbes),T.push(y.shadowMapType),T.push(y.toneMapping),T.push(y.numClippingPlanes),T.push(y.numClipIntersection),T.push(y.depthPacking)}function M(T,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),T.push(a.mask)}function x(T){let y=g[T.type],I;if(y){let Z=An[y];I=sh.clone(Z.uniforms)}else I=T.uniforms;return I}function A(T,y){let I;for(let Z=0,J=h.length;Z<J;Z++){let F=h[Z];if(F.cacheKey===y){I=F,++I.usedTimes;break}}return I===void 0&&(I=new b1(i,y,T,r),h.push(I)),I}function E(T){if(--T.usedTimes===0){let y=h.indexOf(T);h[y]=h[h.length-1],h.pop(),T.destroy()}}function R(T){c.remove(T)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:N}}function E1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function A1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ih(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ph(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||A1),n.length>1&&n.sort(d||Ih),s.length>1&&s.sort(d||Ih)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function C1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ph,i.set(n,[o])):s>=r.length?(o=new Ph,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function R1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Zt};break;case"SpotLight":e={position:new z,direction:new z,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function I1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var P1=0;function L1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function D1(i){let t=new R1,e=I1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new pe,o=new pe;function a(l){let h=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,S=0,M=0,x=0,A=0,E=0,R=0;l.sort(L1);for(let T=0,y=l.length;T<y;T++){let I=l[T],Z=I.color,J=I.intensity,F=I.distance,H=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=Z.r*J,u+=Z.g*J,d+=Z.b*J;else if(I.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(I.sh.coefficients[k],J);R++}else if(I.isDirectionalLight){let k=t.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let nt=I.shadow,V=e.get(I);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=I.shadow.matrix,S++}n.directional[f]=k,f++}else if(I.isSpotLight){let k=t.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(Z).multiplyScalar(J),k.distance=F,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,n.spot[_]=k;let nt=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,nt.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[_]=nt.matrix,I.castShadow){let V=e.get(I);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=H,x++}_++}else if(I.isRectAreaLight){let k=t.get(I);k.color.copy(Z).multiplyScalar(J),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=k,m++}else if(I.isPointLight){let k=t.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){let nt=I.shadow,V=e.get(I);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,V.shadowCameraNear=nt.camera.near,V.shadowCameraFar=nt.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=k,g++}else if(I.isHemisphereLight){let k=t.get(I);k.skyColor.copy(I.color).multiplyScalar(J),k.groundColor.copy(I.groundColor).multiplyScalar(J),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let N=n.hash;(N.directionalLength!==f||N.pointLength!==g||N.spotLength!==_||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==S||N.numPointShadows!==M||N.numSpotShadows!==x||N.numSpotMaps!==A||N.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,N.directionalLength=f,N.pointLength=g,N.spotLength=_,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=S,N.numPointShadows=M,N.numSpotShadows=x,N.numSpotMaps=A,N.numLightProbes=R,n.version=P1++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let M=l[p];if(M.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(M.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Lh(i){let t=new D1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function U1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Lh(i),t.set(s,[a])):r>=o.length?(a=new Lh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F1=`uniform sampler2D shadow_pass;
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
}`;function O1(i,t,e){let n=new Ki,s=new Mt,r=new Mt,o=new fe,a=new Kr({depthPacking:ql}),c=new Qr,l={},h=e.maxTextureSize,u={[Fn]:Oe,[Oe]:Fn,[En]:En},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:N1,fragmentShader:F1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ge;g.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Se(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ja;let p=this.type;this.render=function(E,R,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let T=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(kn),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let J=p!==wn&&this.type===wn,F=p===wn&&this.type!==wn;for(let H=0,k=E.length;H<k;H++){let nt=E[H],V=nt.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ot=V.getFrameExtents();if(s.multiply(ot),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,V.mapSize.y=r.y)),V.map===null||J===!0||F===!0){let at=this.type!==wn?{minFilter:He,magFilter:He}:{};V.map!==null&&V.map.dispose(),V.map=new vn(s.x,s.y,at),V.map.texture.name=nt.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let gt=V.getViewportCount();for(let at=0;at<gt;at++){let W=V.getViewport(at);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),Z.viewport(o),V.updateMatrices(nt,at),n=V.getFrustum(),x(R,N,V.camera,nt,this.type)}V.isPointLightShadow!==!0&&this.type===wn&&S(V,N),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,y,I)};function S(E,R){let N=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new vn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,N,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,N,f,_,null)}function M(E,R,N,T){let y=null,I=N.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)y=I;else if(y=N.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let Z=y.uuid,J=R.uuid,F=l[Z];F===void 0&&(F={},l[Z]=F);let H=F[J];H===void 0&&(H=y.clone(),F[J]=H,R.addEventListener("dispose",A)),y=H}if(y.visible=R.visible,y.wireframe=R.wireframe,T===wn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,N.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let Z=i.properties.get(y);Z.light=N}return y}function x(E,R,N,T,y){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===wn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,E.matrixWorld);let J=t.update(E),F=E.material;if(Array.isArray(F)){let H=J.groups;for(let k=0,nt=H.length;k<nt;k++){let V=H[k],ot=F[V.materialIndex];if(ot&&ot.visible){let gt=M(E,ot,T,y);E.onBeforeShadow(i,E,R,N,J,gt,V),i.renderBufferDirect(N,null,J,gt,E,V),E.onAfterShadow(i,E,R,N,J,gt,V)}}}else if(F.visible){let H=M(E,F,T,y);E.onBeforeShadow(i,E,R,N,J,H,null),i.renderBufferDirect(N,null,J,H,E,null),E.onAfterShadow(i,E,R,N,J,H,null)}}let Z=E.children;for(let J=0,F=Z.length;J<F;J++)x(Z[J],R,N,T,y)}function A(E){E.target.removeEventListener("dispose",A);for(let N in l){let T=l[N],y=E.target.uuid;y in T&&(T[y].dispose(),delete T[y])}}}var B1={[lo]:ho,[uo]:mo,[fo]:go,[gi]:po,[ho]:lo,[mo]:uo,[go]:fo,[po]:gi};function z1(i,t){function e(){let O=!1,ht=new fe,St=null,It=new fe(0,0,0,0);return{setMask:function(vt){St!==vt&&!O&&(i.colorMask(vt,vt,vt,vt),St=vt)},setLocked:function(vt){O=vt},setClear:function(vt,ut,Ut,Ht,se){se===!0&&(vt*=Ht,ut*=Ht,Ut*=Ht),ht.set(vt,ut,Ut,Ht),It.equals(ht)===!1&&(i.clearColor(vt,ut,Ut,Ht),It.copy(ht))},reset:function(){O=!1,St=null,It.set(-1,0,0,0)}}}function n(){let O=!1,ht=!1,St=null,It=null,vt=null;return{setReversed:function(ut){if(ht!==ut){let Ut=t.get("EXT_clip_control");ut?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),ht=ut;let Ht=vt;vt=null,this.setClear(Ht)}},getReversed:function(){return ht},setTest:function(ut){ut?st(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(ut){St!==ut&&!O&&(i.depthMask(ut),St=ut)},setFunc:function(ut){if(ht&&(ut=B1[ut]),It!==ut){switch(ut){case lo:i.depthFunc(i.NEVER);break;case ho:i.depthFunc(i.ALWAYS);break;case uo:i.depthFunc(i.LESS);break;case gi:i.depthFunc(i.LEQUAL);break;case fo:i.depthFunc(i.EQUAL);break;case po:i.depthFunc(i.GEQUAL);break;case mo:i.depthFunc(i.GREATER);break;case go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=ut}},setLocked:function(ut){O=ut},setClear:function(ut){vt!==ut&&(ht&&(ut=1-ut),i.clearDepth(ut),vt=ut)},reset:function(){O=!1,St=null,It=null,vt=null,ht=!1}}}function s(){let O=!1,ht=null,St=null,It=null,vt=null,ut=null,Ut=null,Ht=null,se=null;return{setTest:function(jt){O||(jt?st(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(jt){ht!==jt&&!O&&(i.stencilMask(jt),ht=jt)},setFunc:function(jt,Rn,mn){(St!==jt||It!==Rn||vt!==mn)&&(i.stencilFunc(jt,Rn,mn),St=jt,It=Rn,vt=mn)},setOp:function(jt,Rn,mn){(ut!==jt||Ut!==Rn||Ht!==mn)&&(i.stencilOp(jt,Rn,mn),ut=jt,Ut=Rn,Ht=mn)},setLocked:function(jt){O=jt},setClear:function(jt){se!==jt&&(i.clearStencil(jt),se=jt)},reset:function(){O=!1,ht=null,St=null,It=null,vt=null,ut=null,Ut=null,Ht=null,se=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,M=null,x=null,A=null,E=null,R=new Zt(0,0,0),N=0,T=!1,y=null,I=null,Z=null,J=null,F=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,nt=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=nt>=1):V.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=nt>=2);let ot=null,gt={},at=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),mt=new fe().fromArray(at),Et=new fe().fromArray(W);function Tt(O,ht,St,It){let vt=new Uint8Array(4),ut=i.createTexture();i.bindTexture(O,ut),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<St;Ut++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(ht+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return ut}let $={};$[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(gi),j(!1),rt(Za),st(i.CULL_FACE),ft(kn);function st(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function xt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Ct(O,ht){return u[O]!==ht?(i.bindFramebuffer(O,ht),u[O]=ht,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ht),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function At(O,ht){let St=f,It=!1;if(O){St=d.get(ht),St===void 0&&(St=[],d.set(ht,St));let vt=O.textures;if(St.length!==vt.length||St[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Ut=vt.length;ut<Ut;ut++)St[ut]=i.COLOR_ATTACHMENT0+ut;St.length=vt.length,It=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,It=!0);It&&i.drawBuffers(St)}function Bt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let Xt={[Qn]:i.FUNC_ADD,[vl]:i.FUNC_SUBTRACT,[yl]:i.FUNC_REVERSE_SUBTRACT};Xt[Ml]=i.MIN,Xt[Sl]=i.MAX;let C={[bl]:i.ZERO,[Tl]:i.ONE,[wl]:i.SRC_COLOR,[Nr]:i.SRC_ALPHA,[Pl]:i.SRC_ALPHA_SATURATE,[Rl]:i.DST_COLOR,[Al]:i.DST_ALPHA,[El]:i.ONE_MINUS_SRC_COLOR,[Fr]:i.ONE_MINUS_SRC_ALPHA,[Il]:i.ONE_MINUS_DST_COLOR,[Cl]:i.ONE_MINUS_DST_ALPHA,[Ll]:i.CONSTANT_COLOR,[Dl]:i.ONE_MINUS_CONSTANT_COLOR,[Ul]:i.CONSTANT_ALPHA,[Nl]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(O,ht,St,It,vt,ut,Ut,Ht,se,jt){if(O===kn){_===!0&&(xt(i.BLEND),_=!1);return}if(_===!1&&(st(i.BLEND),_=!0),O!==xl){if(O!==m||jt!==T){if((p!==Qn||x!==Qn)&&(i.blendEquation(i.FUNC_ADD),p=Qn,x=Qn),jt)switch(O){case mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $a:i.blendFunc(i.ONE,i.ONE);break;case Ka:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qa:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $a:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ka:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qa:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,M=null,A=null,E=null,R.set(0,0,0),N=0,m=O,T=jt}return}vt=vt||ht,ut=ut||St,Ut=Ut||It,(ht!==p||vt!==x)&&(i.blendEquationSeparate(Xt[ht],Xt[vt]),p=ht,x=vt),(St!==S||It!==M||ut!==A||Ut!==E)&&(i.blendFuncSeparate(C[St],C[It],C[ut],C[Ut]),S=St,M=It,A=ut,E=Ut),(Ht.equals(R)===!1||se!==N)&&(i.blendColor(Ht.r,Ht.g,Ht.b,se),R.copy(Ht),N=se),m=O,T=!1}function lt(O,ht){O.side===En?xt(i.CULL_FACE):st(i.CULL_FACE);let St=O.side===Oe;ht&&(St=!St),j(St),O.blending===mi&&O.transparent===!1?ft(kn):ft(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let It=O.stencilWrite;a.setTest(It),It&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),dt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(O){y!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),y=O)}function rt(O){O!==ml?(st(i.CULL_FACE),O!==I&&(O===Za?i.cullFace(i.BACK):O===gl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),I=O}function yt(O){O!==Z&&(k&&i.lineWidth(O),Z=O)}function dt(O,ht,St){O?(st(i.POLYGON_OFFSET_FILL),(J!==ht||F!==St)&&(i.polygonOffset(ht,St),J=ht,F=St)):xt(i.POLYGON_OFFSET_FILL)}function bt(O){O?st(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function Ot(O){O===void 0&&(O=i.TEXTURE0+H-1),ot!==O&&(i.activeTexture(O),ot=O)}function Nt(O,ht,St){St===void 0&&(ot===null?St=i.TEXTURE0+H-1:St=ot);let It=gt[St];It===void 0&&(It={type:void 0,texture:void 0},gt[St]=It),(It.type!==O||It.texture!==ht)&&(ot!==St&&(i.activeTexture(St),ot=St),i.bindTexture(O,ht||$[O]),It.type=O,It.texture=ht)}function w(){let O=gt[ot];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function D(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function L(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function P(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function B(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function U(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(O){mt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),mt.copy(O))}function pt(O){Et.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Et.copy(O))}function ct(O,ht){let St=l.get(ht);St===void 0&&(St=new WeakMap,l.set(ht,St));let It=St.get(O);It===void 0&&(It=i.getUniformBlockIndex(ht,O.name),St.set(O,It))}function _t(O,ht){let It=l.get(ht).get(O);c.get(ht)!==It&&(i.uniformBlockBinding(ht,It,O.__bindingPointIndex),c.set(ht,It))}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ot=null,gt={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,M=null,x=null,A=null,E=null,R=new Zt(0,0,0),N=0,T=!1,y=null,I=null,Z=null,J=null,F=null,mt.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:xt,bindFramebuffer:Ct,drawBuffers:At,useProgram:Bt,setBlending:ft,setMaterial:lt,setFlipSided:j,setCullFace:rt,setLineWidth:yt,setPolygonOffset:dt,setScissorTest:bt,activeTexture:Ot,bindTexture:Nt,unbindTexture:w,compressedTexImage2D:v,compressedTexImage3D:X,texImage2D:B,texImage3D:U,updateUBOMapping:ct,uniformBlockBinding:_t,texStorage2D:q,texStorage3D:P,texSubImage2D:et,texSubImage3D:D,compressedTexSubImage2D:L,compressedTexSubImage3D:Q,scissor:K,viewport:pt,reset:Rt}}function k1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Mt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return f?new OffscreenCanvas(w,v):Es("canvas")}function _(w,v,X){let et=1,D=Nt(w);if((D.width>X||D.height>X)&&(et=X/Math.max(D.width,D.height)),et<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let L=Math.floor(et*D.width),Q=Math.floor(et*D.height);u===void 0&&(u=g(L,Q));let q=v?g(L,Q):u;return q.width=L,q.height=Q,q.getContext("2d").drawImage(w,0,0,L,Q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+L+"x"+Q+")."),q}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(w,v,X,et,D=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let L=v;if(v===i.RED&&(X===i.FLOAT&&(L=i.R32F),X===i.HALF_FLOAT&&(L=i.R16F),X===i.UNSIGNED_BYTE&&(L=i.R8)),v===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(L=i.R8UI),X===i.UNSIGNED_SHORT&&(L=i.R16UI),X===i.UNSIGNED_INT&&(L=i.R32UI),X===i.BYTE&&(L=i.R8I),X===i.SHORT&&(L=i.R16I),X===i.INT&&(L=i.R32I)),v===i.RG&&(X===i.FLOAT&&(L=i.RG32F),X===i.HALF_FLOAT&&(L=i.RG16F),X===i.UNSIGNED_BYTE&&(L=i.RG8)),v===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(L=i.RG8UI),X===i.UNSIGNED_SHORT&&(L=i.RG16UI),X===i.UNSIGNED_INT&&(L=i.RG32UI),X===i.BYTE&&(L=i.RG8I),X===i.SHORT&&(L=i.RG16I),X===i.INT&&(L=i.RG32I)),v===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(L=i.RGB8UI),X===i.UNSIGNED_SHORT&&(L=i.RGB16UI),X===i.UNSIGNED_INT&&(L=i.RGB32UI),X===i.BYTE&&(L=i.RGB8I),X===i.SHORT&&(L=i.RGB16I),X===i.INT&&(L=i.RGB32I)),v===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(L=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(L=i.RGBA16UI),X===i.UNSIGNED_INT&&(L=i.RGBA32UI),X===i.BYTE&&(L=i.RGBA8I),X===i.SHORT&&(L=i.RGBA16I),X===i.INT&&(L=i.RGBA32I)),v===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(L=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(L=i.R11F_G11F_B10F)),v===i.RGBA){let Q=D?Ts:$t.getTransfer(et);X===i.FLOAT&&(L=i.RGBA32F),X===i.HALF_FLOAT&&(L=i.RGBA16F),X===i.UNSIGNED_BYTE&&(L=Q===te?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(L=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(L=i.RGB5_A1)}return(L===i.R16F||L===i.R32F||L===i.RG16F||L===i.RG32F||L===i.RGBA16F||L===i.RGBA32F)&&t.get("EXT_color_buffer_float"),L}function x(w,v){let X;return w?v===null||v===si||v===rs?X=i.DEPTH24_STENCIL8:v===tn?X=i.DEPTH32F_STENCIL8:v===is&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===si||v===rs?X=i.DEPTH_COMPONENT24:v===tn?X=i.DEPTH_COMPONENT32F:v===is&&(X=i.DEPTH_COMPONENT16),X}function A(w,v){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==He&&w.minFilter!==Ze?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function E(w){let v=w.target;v.removeEventListener("dispose",E),N(v),v.isVideoTexture&&h.delete(v)}function R(w){let v=w.target;v.removeEventListener("dispose",R),y(v)}function N(w){let v=n.get(w);if(v.__webglInit===void 0)return;let X=w.source,et=d.get(X);if(et){let D=et[v.__cacheKey];D.usedTimes--,D.usedTimes===0&&T(w),Object.keys(et).length===0&&d.delete(X)}n.remove(w)}function T(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let X=w.source,et=d.get(X);delete et[v.__cacheKey],o.memory.textures--}function y(w){let v=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(v.__webglFramebuffer[et]))for(let D=0;D<v.__webglFramebuffer[et].length;D++)i.deleteFramebuffer(v.__webglFramebuffer[et][D]);else i.deleteFramebuffer(v.__webglFramebuffer[et]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[et])}else{if(Array.isArray(v.__webglFramebuffer))for(let et=0;et<v.__webglFramebuffer.length;et++)i.deleteFramebuffer(v.__webglFramebuffer[et]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let et=0;et<v.__webglColorRenderbuffer.length;et++)v.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[et]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let X=w.textures;for(let et=0,D=X.length;et<D;et++){let L=n.get(X[et]);L.__webglTexture&&(i.deleteTexture(L.__webglTexture),o.memory.textures--),n.remove(X[et])}n.remove(w)}let I=0;function Z(){I=0}function J(){let w=I;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),I+=1,w}function F(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function H(w,v){let X=n.get(w);if(w.isVideoTexture&&bt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&X.__version!==w.version){let et=w.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(X,w,v);return}}else w.isExternalTexture&&(X.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+v)}function k(w,v){let X=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){$(X,w,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+v)}function nt(w,v){let X=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){$(X,w,v);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+v)}function V(w,v){let X=n.get(w);if(w.version>0&&X.__version!==w.version){st(X,w,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+v)}let ot={[jn]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[Or]:i.MIRRORED_REPEAT},gt={[He]:i.NEAREST,[Wl]:i.NEAREST_MIPMAP_NEAREST,[js]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[vo]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},at={[Zl]:i.NEVER,[th]:i.ALWAYS,[Jl]:i.LESS,[uc]:i.LEQUAL,[$l]:i.EQUAL,[jl]:i.GEQUAL,[Kl]:i.GREATER,[Ql]:i.NOTEQUAL};function W(w,v){if(v.type===tn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Ze||v.magFilter===vo||v.magFilter===js||v.magFilter===ii||v.minFilter===Ze||v.minFilter===vo||v.minFilter===js||v.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ot[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ot[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ot[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,gt[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,gt[v.minFilter]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,at[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===He||v.minFilter!==js&&v.minFilter!==ii||v.type===tn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function mt(w,v){let X=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",E));let et=v.source,D=d.get(et);D===void 0&&(D={},d.set(et,D));let L=F(v);if(L!==w.__cacheKey){D[L]===void 0&&(D[L]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),D[L].usedTimes++;let Q=D[w.__cacheKey];Q!==void 0&&(D[w.__cacheKey].usedTimes--,Q.usedTimes===0&&T(v)),w.__cacheKey=L,w.__webglTexture=D[L].texture}return X}function Et(w,v,X){return Math.floor(Math.floor(w/X)/v)}function Tt(w,v,X,et){let L=w.updateRanges;if(L.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,X,et,v.data);else{L.sort((U,K)=>U.start-K.start);let Q=0;for(let U=1;U<L.length;U++){let K=L[Q],pt=L[U],ct=K.start+K.count,_t=Et(pt.start,v.width,4),Rt=Et(K.start,v.width,4);pt.start<=ct+1&&_t===Rt&&Et(pt.start+pt.count-1,v.width,4)===_t?K.count=Math.max(K.count,pt.start+pt.count-K.start):(++Q,L[Q]=pt)}L.length=Q+1;let q=i.getParameter(i.UNPACK_ROW_LENGTH),P=i.getParameter(i.UNPACK_SKIP_PIXELS),B=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let U=0,K=L.length;U<K;U++){let pt=L[U],ct=Math.floor(pt.start/4),_t=Math.ceil(pt.count/4),Rt=ct%v.width,O=Math.floor(ct/v.width),ht=_t,St=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Rt,O,ht,St,X,et,v.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,q),i.pixelStorei(i.UNPACK_SKIP_PIXELS,P),i.pixelStorei(i.UNPACK_SKIP_ROWS,B)}}function $(w,v,X){let et=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(et=i.TEXTURE_3D);let D=mt(w,v),L=v.source;e.bindTexture(et,w.__webglTexture,i.TEXTURE0+X);let Q=n.get(L);if(L.version!==Q.__version||D===!0){e.activeTexture(i.TEXTURE0+X);let q=$t.getPrimaries($t.workingColorSpace),P=v.colorSpace===Gn?null:$t.getPrimaries(v.colorSpace),B=v.colorSpace===Gn||q===P?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let U=_(v.image,!1,s.maxTextureSize);U=Ot(v,U);let K=r.convert(v.format,v.colorSpace),pt=r.convert(v.type),ct=M(v.internalFormat,K,pt,v.colorSpace,v.isVideoTexture);W(et,v);let _t,Rt=v.mipmaps,O=v.isVideoTexture!==!0,ht=Q.__version===void 0||D===!0,St=L.dataReady,It=A(v,U);if(v.isDepthTexture)ct=x(v.format===os,v.type),ht&&(O?e.texStorage2D(i.TEXTURE_2D,1,ct,U.width,U.height):e.texImage2D(i.TEXTURE_2D,0,ct,U.width,U.height,0,K,pt,null));else if(v.isDataTexture)if(Rt.length>0){O&&ht&&e.texStorage2D(i.TEXTURE_2D,It,ct,Rt[0].width,Rt[0].height);for(let vt=0,ut=Rt.length;vt<ut;vt++)_t=Rt[vt],O?St&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,_t.width,_t.height,K,pt,_t.data):e.texImage2D(i.TEXTURE_2D,vt,ct,_t.width,_t.height,0,K,pt,_t.data);v.generateMipmaps=!1}else O?(ht&&e.texStorage2D(i.TEXTURE_2D,It,ct,U.width,U.height),St&&Tt(v,U,K,pt)):e.texImage2D(i.TEXTURE_2D,0,ct,U.width,U.height,0,K,pt,U.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){O&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,ct,Rt[0].width,Rt[0].height,U.depth);for(let vt=0,ut=Rt.length;vt<ut;vt++)if(_t=Rt[vt],v.format!==Ie)if(K!==null)if(O){if(St)if(v.layerUpdates.size>0){let Ut=xc(_t.width,_t.height,v.format,v.type);for(let Ht of v.layerUpdates){let se=_t.data.subarray(Ht*Ut/_t.data.BYTES_PER_ELEMENT,(Ht+1)*Ut/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,Ht,_t.width,_t.height,1,K,se)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,_t.width,_t.height,U.depth,K,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,ct,_t.width,_t.height,U.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,_t.width,_t.height,U.depth,K,pt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,ct,_t.width,_t.height,U.depth,0,K,pt,_t.data)}else{O&&ht&&e.texStorage2D(i.TEXTURE_2D,It,ct,Rt[0].width,Rt[0].height);for(let vt=0,ut=Rt.length;vt<ut;vt++)_t=Rt[vt],v.format!==Ie?K!==null?O?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,_t.width,_t.height,K,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,ct,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?St&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,_t.width,_t.height,K,pt,_t.data):e.texImage2D(i.TEXTURE_2D,vt,ct,_t.width,_t.height,0,K,pt,_t.data)}else if(v.isDataArrayTexture)if(O){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,ct,U.width,U.height,U.depth),St)if(v.layerUpdates.size>0){let vt=xc(U.width,U.height,v.format,v.type);for(let ut of v.layerUpdates){let Ut=U.data.subarray(ut*vt/U.data.BYTES_PER_ELEMENT,(ut+1)*vt/U.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,U.width,U.height,1,K,pt,Ut)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,K,pt,U.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,U.width,U.height,U.depth,0,K,pt,U.data);else if(v.isData3DTexture)O?(ht&&e.texStorage3D(i.TEXTURE_3D,It,ct,U.width,U.height,U.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,K,pt,U.data)):e.texImage3D(i.TEXTURE_3D,0,ct,U.width,U.height,U.depth,0,K,pt,U.data);else if(v.isFramebufferTexture){if(ht)if(O)e.texStorage2D(i.TEXTURE_2D,It,ct,U.width,U.height);else{let vt=U.width,ut=U.height;for(let Ut=0;Ut<It;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,ct,vt,ut,0,K,pt,null),vt>>=1,ut>>=1}}else if(Rt.length>0){if(O&&ht){let vt=Nt(Rt[0]);e.texStorage2D(i.TEXTURE_2D,It,ct,vt.width,vt.height)}for(let vt=0,ut=Rt.length;vt<ut;vt++)_t=Rt[vt],O?St&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,K,pt,_t):e.texImage2D(i.TEXTURE_2D,vt,ct,K,pt,_t);v.generateMipmaps=!1}else if(O){if(ht){let vt=Nt(U);e.texStorage2D(i.TEXTURE_2D,It,ct,vt.width,vt.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,K,pt,U)}else e.texImage2D(i.TEXTURE_2D,0,ct,K,pt,U);m(v)&&p(et),Q.__version=L.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function st(w,v,X){if(v.image.length!==6)return;let et=mt(w,v),D=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+X);let L=n.get(D);if(D.version!==L.__version||et===!0){e.activeTexture(i.TEXTURE0+X);let Q=$t.getPrimaries($t.workingColorSpace),q=v.colorSpace===Gn?null:$t.getPrimaries(v.colorSpace),P=v.colorSpace===Gn||Q===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,P);let B=v.isCompressedTexture||v.image[0].isCompressedTexture,U=v.image[0]&&v.image[0].isDataTexture,K=[];for(let ut=0;ut<6;ut++)!B&&!U?K[ut]=_(v.image[ut],!0,s.maxCubemapSize):K[ut]=U?v.image[ut].image:v.image[ut],K[ut]=Ot(v,K[ut]);let pt=K[0],ct=r.convert(v.format,v.colorSpace),_t=r.convert(v.type),Rt=M(v.internalFormat,ct,_t,v.colorSpace),O=v.isVideoTexture!==!0,ht=L.__version===void 0||et===!0,St=D.dataReady,It=A(v,pt);W(i.TEXTURE_CUBE_MAP,v);let vt;if(B){O&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Rt,pt.width,pt.height);for(let ut=0;ut<6;ut++){vt=K[ut].mipmaps;for(let Ut=0;Ut<vt.length;Ut++){let Ht=vt[Ut];v.format!==Ie?ct!==null?O?St&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ut,0,0,Ht.width,Ht.height,ct,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ut,Rt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ut,0,0,Ht.width,Ht.height,ct,_t,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ut,Rt,Ht.width,Ht.height,0,ct,_t,Ht.data)}}}else{if(vt=v.mipmaps,O&&ht){vt.length>0&&It++;let ut=Nt(K[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Rt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(U){O?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,K[ut].width,K[ut].height,ct,_t,K[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Rt,K[ut].width,K[ut].height,0,ct,_t,K[ut].data);for(let Ut=0;Ut<vt.length;Ut++){let se=vt[Ut].image[ut].image;O?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ut+1,0,0,se.width,se.height,ct,_t,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ut+1,Rt,se.width,se.height,0,ct,_t,se.data)}}else{O?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,ct,_t,K[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Rt,ct,_t,K[ut]);for(let Ut=0;Ut<vt.length;Ut++){let Ht=vt[Ut];O?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ut+1,0,0,ct,_t,Ht.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ut+1,Rt,ct,_t,Ht.image[ut])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),L.__version=D.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function xt(w,v,X,et,D,L){let Q=r.convert(X.format,X.colorSpace),q=r.convert(X.type),P=M(X.internalFormat,Q,q,X.colorSpace),B=n.get(v),U=n.get(X);if(U.__renderTarget=v,!B.__hasExternalTextures){let K=Math.max(1,v.width>>L),pt=Math.max(1,v.height>>L);D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?e.texImage3D(D,L,P,K,pt,v.depth,0,Q,q,null):e.texImage2D(D,L,P,K,pt,0,Q,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),dt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,D,U.__webglTexture,0,yt(v)):(D===i.TEXTURE_2D||D>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,D,U.__webglTexture,L),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(w,v,X){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let et=v.depthTexture,D=et&&et.isDepthTexture?et.type:null,L=x(v.stencilBuffer,D),Q=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=yt(v);dt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q,L,v.width,v.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,q,L,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,L,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,w)}else{let et=v.textures;for(let D=0;D<et.length;D++){let L=et[D],Q=r.convert(L.format,L.colorSpace),q=r.convert(L.type),P=M(L.internalFormat,Q,q,L.colorSpace),B=yt(v);X&&dt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,B,P,v.width,v.height):dt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,B,P,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,P,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=n.get(v.depthTexture);et.__renderTarget=v,(!et.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),H(v.depthTexture,0);let D=et.__webglTexture,L=yt(v);if(v.depthTexture.format===qi)dt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,D,0,L):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,D,0);else if(v.depthTexture.format===os)dt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,D,0,L):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,D,0);else throw new Error("Unknown depthTexture format")}function Bt(w){let v=n.get(w),X=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let et=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),et){let D=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,et.removeEventListener("dispose",D)};et.addEventListener("dispose",D),v.__depthDisposeCallback=D}v.__boundDepthTexture=et}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let et=w.texture.mipmaps;et&&et.length>0?At(v.__webglFramebuffer[0],w):At(v.__webglFramebuffer,w)}else if(X){v.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[et]),v.__webglDepthbuffer[et]===void 0)v.__webglDepthbuffer[et]=i.createRenderbuffer(),Ct(v.__webglDepthbuffer[et],w,!1);else{let D=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=v.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,L)}}else{let et=w.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ct(v.__webglDepthbuffer,w,!1);else{let D=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,L)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(w,v,X){let et=n.get(w);v!==void 0&&xt(et.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Bt(w)}function C(w){let v=w.texture,X=n.get(w),et=n.get(v);w.addEventListener("dispose",R);let D=w.textures,L=w.isWebGLCubeRenderTarget===!0,Q=D.length>1;if(Q||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=v.version,o.memory.textures++),L){X.__webglFramebuffer=[];for(let q=0;q<6;q++)if(v.mipmaps&&v.mipmaps.length>0){X.__webglFramebuffer[q]=[];for(let P=0;P<v.mipmaps.length;P++)X.__webglFramebuffer[q][P]=i.createFramebuffer()}else X.__webglFramebuffer[q]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){X.__webglFramebuffer=[];for(let q=0;q<v.mipmaps.length;q++)X.__webglFramebuffer[q]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Q)for(let q=0,P=D.length;q<P;q++){let B=n.get(D[q]);B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&dt(w)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let q=0;q<D.length;q++){let P=D[q];X.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[q]);let B=r.convert(P.format,P.colorSpace),U=r.convert(P.type),K=M(P.internalFormat,B,U,P.colorSpace,w.isXRRenderTarget===!0),pt=yt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,K,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,X.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(X.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(L){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),W(i.TEXTURE_CUBE_MAP,v);for(let q=0;q<6;q++)if(v.mipmaps&&v.mipmaps.length>0)for(let P=0;P<v.mipmaps.length;P++)xt(X.__webglFramebuffer[q][P],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,P);else xt(X.__webglFramebuffer[q],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);m(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Q){for(let q=0,P=D.length;q<P;q++){let B=D[q],U=n.get(B),K=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(K=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,U.__webglTexture),W(K,B),xt(X.__webglFramebuffer,w,B,i.COLOR_ATTACHMENT0+q,K,0),m(B)&&p(K)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(q=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,et.__webglTexture),W(q,v),v.mipmaps&&v.mipmaps.length>0)for(let P=0;P<v.mipmaps.length;P++)xt(X.__webglFramebuffer[P],w,v,i.COLOR_ATTACHMENT0,q,P);else xt(X.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,q,0);m(v)&&p(q),e.unbindTexture()}w.depthBuffer&&Bt(w)}function ft(w){let v=w.textures;for(let X=0,et=v.length;X<et;X++){let D=v[X];if(m(D)){let L=S(w),Q=n.get(D).__webglTexture;e.bindTexture(L,Q),p(L),e.unbindTexture()}}}let lt=[],j=[];function rt(w){if(w.samples>0){if(dt(w)===!1){let v=w.textures,X=w.width,et=w.height,D=i.COLOR_BUFFER_BIT,L=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=n.get(w),q=v.length>1;if(q)for(let B=0;B<v.length;B++)e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer);let P=w.texture.mipmaps;P&&P.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let B=0;B<v.length;B++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(D|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(D|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Q.__webglColorRenderbuffer[B]);let U=n.get(v[B]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,X,et,0,0,X,et,D,i.NEAREST),c===!0&&(lt.length=0,j.length=0,lt.push(i.COLOR_ATTACHMENT0+B),w.depthBuffer&&w.resolveDepthBuffer===!1&&(lt.push(L),j.push(L),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let B=0;B<v.length;B++){e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.RENDERBUFFER,Q.__webglColorRenderbuffer[B]);let U=n.get(v[B]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function yt(w){return Math.min(s.maxSamples,w.samples)}function dt(w){let v=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function bt(w){let v=o.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function Ot(w,v){let X=w.colorSpace,et=w.format,D=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||X!==_i&&X!==Gn&&($t.getTransfer(X)===te?(et!==Ie||D!==dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),v}function Nt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=J,this.resetTextureUnits=Z,this.setTexture2D=H,this.setTexture2DArray=k,this.setTexture3D=nt,this.setTextureCube=V,this.rebindTextures=Xt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=dt}function V1(i,t){function e(n,s=Gn){let r,o=$t.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===Mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===So)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nc)return i.BYTE;if(n===ic)return i.SHORT;if(n===is)return i.UNSIGNED_SHORT;if(n===yo)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===ss)return i.HALF_FLOAT;if(n===oc)return i.ALPHA;if(n===ac)return i.RGB;if(n===Ie)return i.RGBA;if(n===qi)return i.DEPTH_COMPONENT;if(n===os)return i.DEPTH_STENCIL;if(n===cc)return i.RED;if(n===bo)return i.RED_INTEGER;if(n===lc)return i.RG;if(n===To)return i.RG_INTEGER;if(n===wo)return i.RGBA_INTEGER;if(n===tr||n===er||n===nr||n===ir)if(o===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eo||n===Ao||n===Co||n===Ro)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Io||n===Po||n===Lo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Io||n===Po)return o===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Do||n===Uo||n===No||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Go||n===Ho||n===Wo||n===Xo||n===qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Do)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===No)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ko)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Go)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ho)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yo||n===Zo||n===Jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yo)return o===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$o||n===Ko||n===Qo||n===jo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var G1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H1=`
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

}`,Pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hn({vertexShader:G1,fragmentShader:H1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lc=class extends On{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Pc,p={},S=e.getContextAttributes(),M=null,x=null,A=[],E=[],R=new Mt,N=null,T=new Ce;T.viewport=new fe;let y=new Ce;y.viewport=new fe;let I=[T,y],Z=new co,J=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let st=A[$];return st===void 0&&(st=new $i,A[$]=st),st.getTargetRaySpace()},this.getControllerGrip=function($){let st=A[$];return st===void 0&&(st=new $i,A[$]=st),st.getGripSpace()},this.getHand=function($){let st=A[$];return st===void 0&&(st=new $i,A[$]=st),st.getHandSpace()};function H($){let st=E.indexOf($.inputSource);if(st===-1)return;let xt=A[st];xt!==void 0&&(xt.update($.inputSource,$.frame,l||o),xt.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",nt);for(let $=0;$<A.length;$++){let st=E[$];st!==null&&(E[$]=null,A[$].disconnect(st))}J=null,F=null,m.reset();for(let $ in p)delete p[$];t.setRenderTarget(M),f=null,d=null,u=null,s=null,x=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(N),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",nt),S.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Ct=null,At=null;S.depth&&(At=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=S.stencil?os:qi,Ct=S.stencil?rs:si);let Bt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new vn(d.textureWidth,d.textureHeight,{format:Ie,type:dn,depthTexture:new Ns(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let xt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new vn(f.framebufferWidth,f.framebufferHeight,{format:Ie,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt($){for(let st=0;st<$.removed.length;st++){let xt=$.removed[st],Ct=E.indexOf(xt);Ct>=0&&(E[Ct]=null,A[Ct].disconnect(xt))}for(let st=0;st<$.added.length;st++){let xt=$.added[st],Ct=E.indexOf(xt);if(Ct===-1){for(let Bt=0;Bt<A.length;Bt++)if(Bt>=E.length){E.push(xt),Ct=Bt;break}else if(E[Bt]===null){E[Bt]=xt,Ct=Bt;break}if(Ct===-1)break}let At=A[Ct];At&&At.connect(xt)}}let V=new z,ot=new z;function gt($,st,xt){V.setFromMatrixPosition(st.matrixWorld),ot.setFromMatrixPosition(xt.matrixWorld);let Ct=V.distanceTo(ot),At=st.projectionMatrix.elements,Bt=xt.projectionMatrix.elements,Xt=At[14]/(At[10]-1),C=At[14]/(At[10]+1),ft=(At[9]+1)/At[5],lt=(At[9]-1)/At[5],j=(At[8]-1)/At[0],rt=(Bt[8]+1)/Bt[0],yt=Xt*j,dt=Xt*rt,bt=Ct/(-j+rt),Ot=bt*-j;if(st.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ot),$.translateZ(bt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),At[10]===-1)$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let Nt=Xt+bt,w=C+bt,v=yt-Ot,X=dt+(Ct-Ot),et=ft*C/w*Nt,D=lt*C/w*Nt;$.projectionMatrix.makePerspective(v,X,et,D,Nt,w),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function at($,st){st===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(st.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let st=$.near,xt=$.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),Z.near=y.near=T.near=st,Z.far=y.far=T.far=xt,(J!==Z.near||F!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),J=Z.near,F=Z.far),Z.layers.mask=$.layers.mask|6,T.layers.mask=Z.layers.mask&3,y.layers.mask=Z.layers.mask&5;let Ct=$.parent,At=Z.cameras;at(Z,Ct);for(let Bt=0;Bt<At.length;Bt++)at(At[Bt],Ct);At.length===2?gt(Z,T,y):Z.projectionMatrix.copy(T.projectionMatrix),W($,Z,Ct)};function W($,st,xt){xt===null?$.matrix.copy(st.matrixWorld):($.matrix.copy(xt.matrixWorld),$.matrix.invert(),$.matrix.multiply(st.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=zr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Z)},this.getCameraTexture=function($){return p[$]};let mt=null;function Et($,st){if(h=st.getViewerPose(l||o),g=st,h!==null){let xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Ct=!1;xt.length!==Z.cameras.length&&(Z.cameras.length=0,Ct=!0);for(let C=0;C<xt.length;C++){let ft=xt[C],lt=null;if(f!==null)lt=f.getViewport(ft);else{let rt=u.getViewSubImage(d,ft);lt=rt.viewport,C===0&&(t.setRenderTargetTextures(x,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(x))}let j=I[C];j===void 0&&(j=new Ce,j.layers.enable(C),j.viewport=new fe,I[C]=j),j.matrix.fromArray(ft.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(ft.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(lt.x,lt.y,lt.width,lt.height),C===0&&(Z.matrix.copy(j.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Ct===!0&&Z.cameras.push(j)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let C=u.getDepthInformation(xt[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(At&&At.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let C=0;C<xt.length;C++){let ft=xt[C].camera;if(ft){let lt=p[ft];lt||(lt=new Fs,p[ft]=lt);let j=u.getCameraImage(ft);lt.sourceTexture=j}}}}for(let xt=0;xt<A.length;xt++){let Ct=E[xt],At=A[xt];Ct!==null&&At!==void 0&&At.update(Ct,st,l||o)}mt&&mt($,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let Tt=new Dh;Tt.setAnimationLoop(Et),this.setAnimationLoop=function($){mt=$},this.dispose=function(){}}},Ai=new ln,W1=new pe;function X1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,pc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,S,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Oe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Oe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),M=S.envMap,x=S.envMapRotation;M&&(m.envMap.value=M,Ai.copy(x),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),m.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(Ai)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Oe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function q1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){let x=M.program;n.uniformBlockBinding(S,x)}function l(S,M){let x=s[S.id];x===void 0&&(g(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",m));let A=M.program;n.updateUBOMapping(S,A);let E=t.render.frame;r[S.id]!==E&&(d(S),r[S.id]=E)}function h(S){let M=u();S.__bindingPointIndex=M;let x=i.createBuffer(),A=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let M=s[S.id],x=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,R=x.length;E<R;E++){let N=Array.isArray(x[E])?x[E]:[x[E]];for(let T=0,y=N.length;T<y;T++){let I=N[T];if(f(I,E,T,A)===!0){let Z=I.__offset,J=Array.isArray(I.value)?I.value:[I.value],F=0;for(let H=0;H<J.length;H++){let k=J[H],nt=_(k);typeof k=="number"||typeof k=="boolean"?(I.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,Z+F,I.__data)):k.isMatrix3?(I.__data[0]=k.elements[0],I.__data[1]=k.elements[1],I.__data[2]=k.elements[2],I.__data[3]=0,I.__data[4]=k.elements[3],I.__data[5]=k.elements[4],I.__data[6]=k.elements[5],I.__data[7]=0,I.__data[8]=k.elements[6],I.__data[9]=k.elements[7],I.__data[10]=k.elements[8],I.__data[11]=0):(k.toArray(I.__data,F),F+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,M,x,A){let E=S.value,R=M+"_"+x;if(A[R]===void 0)return typeof E=="number"||typeof E=="boolean"?A[R]=E:A[R]=E.clone(),!0;{let N=A[R];if(typeof E=="number"||typeof E=="boolean"){if(N!==E)return A[R]=E,!0}else if(N.equals(E)===!1)return N.copy(E),!0}return!1}function g(S){let M=S.uniforms,x=0,A=16;for(let R=0,N=M.length;R<N;R++){let T=Array.isArray(M[R])?M[R]:[M[R]];for(let y=0,I=T.length;y<I;y++){let Z=T[y],J=Array.isArray(Z.value)?Z.value:[Z.value];for(let F=0,H=J.length;F<H;F++){let k=J[F],nt=_(k),V=x%A,ot=V%nt.boundary,gt=V+ot;x+=ot,gt!==0&&A-gt<nt.storage&&(x+=A-gt),Z.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=x,x+=nt.storage}}}let E=x%A;return E>0&&(x+=A-E),S.__size=x,S.__cache={},this}function _(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){let M=S.target;M.removeEventListener("dispose",m);let x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ia=class{constructor(t={}){let{canvas:e=eh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1;this._outputColorSpace=me;let E=0,R=0,N=null,T=-1,y=null,I=new fe,Z=new fe,J=null,F=new Zt(0),H=0,k=e.width,nt=e.height,V=1,ot=null,gt=null,at=new fe(0,0,k,nt),W=new fe(0,0,k,nt),mt=!1,Et=new Ki,Tt=!1,$=!1,st=new pe,xt=new z,Ct=new fe,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function Xt(){return N===null?V:1}let C=n;function ft(b,G){return e.getContext(b,G)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",vt,!1),C===null){let G="webgl2";if(C=ft(G,b),C===null)throw ft(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let lt,j,rt,yt,dt,bt,Ot,Nt,w,v,X,et,D,L,Q,q,P,B,U,K,pt,ct,_t,Rt;function O(){lt=new hp(C),lt.init(),ct=new V1(C,lt),j=new ip(C,lt,t,ct),rt=new z1(C,lt),j.reversedDepthBuffer&&d&&rt.buffers.depth.setReversed(!0),yt=new dp(C),dt=new E1,bt=new k1(C,lt,rt,dt,j,ct,yt),Ot=new rp(x),Nt=new lp(x),w=new vf(C),_t=new ep(C,w),v=new up(C,w,yt,_t),X=new mp(C,v,w,yt),U=new pp(C,j,bt),q=new sp(dt),et=new w1(x,Ot,Nt,lt,j,_t,q),D=new X1(x,dt),L=new C1,Q=new U1(lt),B=new tp(x,Ot,Nt,rt,X,f,c),P=new O1(x,X,j),Rt=new q1(C,yt,j,rt),K=new np(C,lt,yt),pt=new fp(C,lt,yt),yt.programs=et.programs,x.capabilities=j,x.extensions=lt,x.properties=dt,x.renderLists=L,x.shadowMap=P,x.state=rt,x.info=yt}O();let ht=new Lc(x,C);this.xr=ht,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let b=lt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=lt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(k,nt,!1))},this.getSize=function(b){return b.set(k,nt)},this.setSize=function(b,G,tt=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=b,nt=G,e.width=Math.floor(b*V),e.height=Math.floor(G*V),tt===!0&&(e.style.width=b+"px",e.style.height=G+"px"),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(k*V,nt*V).floor()},this.setDrawingBufferSize=function(b,G,tt){k=b,nt=G,V=tt,e.width=Math.floor(b*tt),e.height=Math.floor(G*tt),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(at)},this.setViewport=function(b,G,tt,it){b.isVector4?at.set(b.x,b.y,b.z,b.w):at.set(b,G,tt,it),rt.viewport(I.copy(at).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(W)},this.setScissor=function(b,G,tt,it){b.isVector4?W.set(b.x,b.y,b.z,b.w):W.set(b,G,tt,it),rt.scissor(Z.copy(W).multiplyScalar(V).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(b){rt.setScissorTest(mt=b)},this.setOpaqueSort=function(b){ot=b},this.setTransparentSort=function(b){gt=b},this.getClearColor=function(b){return b.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(b=!0,G=!0,tt=!0){let it=0;if(b){let Y=!1;if(N!==null){let wt=N.texture.format;Y=wt===wo||wt===To||wt===bo}if(Y){let wt=N.texture.type,Lt=wt===dn||wt===si||wt===is||wt===rs||wt===Mo||wt===So,Ft=B.getClearColor(),Dt=B.getClearAlpha(),Vt=Ft.r,Gt=Ft.g,zt=Ft.b;Lt?(g[0]=Vt,g[1]=Gt,g[2]=zt,g[3]=Dt,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Vt,_[1]=Gt,_[2]=zt,_[3]=Dt,C.clearBufferiv(C.COLOR,0,_))}else it|=C.COLOR_BUFFER_BIT}G&&(it|=C.DEPTH_BUFFER_BIT),tt&&(it|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),B.dispose(),L.dispose(),Q.dispose(),dt.dispose(),Ot.dispose(),Nt.dispose(),X.dispose(),_t.dispose(),Rt.dispose(),et.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",mn),ht.removeEventListener("sessionend",kc),ci.stop()};function St(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let b=yt.autoReset,G=P.enabled,tt=P.autoUpdate,it=P.needsUpdate,Y=P.type;O(),yt.autoReset=b,P.enabled=G,P.autoUpdate=tt,P.needsUpdate=it,P.type=Y}function vt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ut(b){let G=b.target;G.removeEventListener("dispose",ut),Ut(G)}function Ut(b){Ht(b),dt.remove(b)}function Ht(b){let G=dt.get(b).programs;G!==void 0&&(G.forEach(function(tt){et.releaseProgram(tt)}),b.isShaderMaterial&&et.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,tt,it,Y,wt){G===null&&(G=At);let Lt=Y.isMesh&&Y.matrixWorld.determinant()<0,Ft=jh(b,G,tt,it,Y);rt.setMaterial(it,Lt);let Dt=tt.index,Vt=1;if(it.wireframe===!0){if(Dt=v.getWireframeAttribute(tt),Dt===void 0)return;Vt=2}let Gt=tt.drawRange,zt=tt.attributes.position,Jt=Gt.start*Vt,ee=(Gt.start+Gt.count)*Vt;wt!==null&&(Jt=Math.max(Jt,wt.start*Vt),ee=Math.min(ee,(wt.start+wt.count)*Vt)),Dt!==null?(Jt=Math.max(Jt,0),ee=Math.min(ee,Dt.count)):zt!=null&&(Jt=Math.max(Jt,0),ee=Math.min(ee,zt.count));let de=ee-Jt;if(de<0||de===1/0)return;_t.setup(Y,it,Ft,tt,Dt);let oe,ie=K;if(Dt!==null&&(oe=w.get(Dt),ie=pt,ie.setIndex(oe)),Y.isMesh)it.wireframe===!0?(rt.setLineWidth(it.wireframeLinewidth*Xt()),ie.setMode(C.LINES)):ie.setMode(C.TRIANGLES);else if(Y.isLine){let kt=it.linewidth;kt===void 0&&(kt=1),rt.setLineWidth(kt*Xt()),Y.isLineSegments?ie.setMode(C.LINES):Y.isLineLoop?ie.setMode(C.LINE_LOOP):ie.setMode(C.LINE_STRIP)}else Y.isPoints?ie.setMode(C.POINTS):Y.isSprite&&ie.setMode(C.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Yi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ie.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))ie.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let kt=Y._multiDrawStarts,le=Y._multiDrawCounts,Qt=Y._multiDrawCount,We=Dt?w.get(Dt).bytesPerElement:1,Li=dt.get(it).currentProgram.getUniforms();for(let Xe=0;Xe<Qt;Xe++)Li.setValue(C,"_gl_DrawID",Xe),ie.render(kt[Xe]/We,le[Xe])}else if(Y.isInstancedMesh)ie.renderInstances(Jt,de,Y.count);else if(tt.isInstancedBufferGeometry){let kt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,le=Math.min(tt.instanceCount,kt);ie.renderInstances(Jt,de,le)}else ie.render(Jt,de)};function se(b,G,tt){b.transparent===!0&&b.side===En&&b.forceSinglePass===!1?(b.side=Oe,b.needsUpdate=!0,fr(b,G,tt),b.side=Fn,b.needsUpdate=!0,fr(b,G,tt),b.side=En):fr(b,G,tt)}this.compile=function(b,G,tt=null){tt===null&&(tt=b),p=Q.get(tt),p.init(G),M.push(p),tt.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),b!==tt&&b.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let it=new Set;return b.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let wt=Y.material;if(wt)if(Array.isArray(wt))for(let Lt=0;Lt<wt.length;Lt++){let Ft=wt[Lt];se(Ft,tt,Y),it.add(Ft)}else se(wt,tt,Y),it.add(wt)}),p=M.pop(),it},this.compileAsync=function(b,G,tt=null){let it=this.compile(b,G,tt);return new Promise(Y=>{function wt(){if(it.forEach(function(Lt){dt.get(Lt).currentProgram.isReady()&&it.delete(Lt)}),it.size===0){Y(b);return}setTimeout(wt,10)}lt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let jt=null;function Rn(b){jt&&jt(b)}function mn(){ci.stop()}function kc(){ci.start()}let ci=new Dh;ci.setAnimationLoop(Rn),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(b){jt=b,ht.setAnimationLoop(b),b===null?ci.stop():ci.start()},ht.addEventListener("sessionstart",mn),ht.addEventListener("sessionend",kc),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(G),G=ht.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,G,N),p=Q.get(b,M.length),p.init(G),M.push(p),st.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Et.setFromProjectionMatrix(st,cn,G.reversedDepth),$=this.localClippingEnabled,Tt=q.init(this.clippingPlanes,$),m=L.get(b,S.length),m.init(),S.push(m),ht.enabled===!0&&ht.isPresenting===!0){let wt=x.xr.getDepthSensingMesh();wt!==null&&ca(wt,G,-1/0,x.sortObjects)}ca(b,G,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ot,gt),Bt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Bt&&B.addToRenderList(m,b),this.info.render.frame++,Tt===!0&&q.beginShadows();let tt=p.state.shadowsArray;P.render(tt,b,G),Tt===!0&&q.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=m.opaque,Y=m.transmissive;if(p.setupLights(),G.isArrayCamera){let wt=G.cameras;if(Y.length>0)for(let Lt=0,Ft=wt.length;Lt<Ft;Lt++){let Dt=wt[Lt];Gc(it,Y,b,Dt)}Bt&&B.render(b);for(let Lt=0,Ft=wt.length;Lt<Ft;Lt++){let Dt=wt[Lt];Vc(m,b,Dt,Dt.viewport)}}else Y.length>0&&Gc(it,Y,b,G),Bt&&B.render(b),Vc(m,b,G);N!==null&&R===0&&(bt.updateMultisampleRenderTarget(N),bt.updateRenderTargetMipmap(N)),b.isScene===!0&&b.onAfterRender(x,b,G),_t.resetDefaultState(),T=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],Tt===!0&&q.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function ca(b,G,tt,it){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)tt=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Et.intersectsSprite(b)){it&&Ct.setFromMatrixPosition(b.matrixWorld).applyMatrix4(st);let Lt=X.update(b),Ft=b.material;Ft.visible&&m.push(b,Lt,Ft,tt,Ct.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Et.intersectsObject(b))){let Lt=X.update(b),Ft=b.material;if(it&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ct.copy(b.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Ct.copy(Lt.boundingSphere.center)),Ct.applyMatrix4(b.matrixWorld).applyMatrix4(st)),Array.isArray(Ft)){let Dt=Lt.groups;for(let Vt=0,Gt=Dt.length;Vt<Gt;Vt++){let zt=Dt[Vt],Jt=Ft[zt.materialIndex];Jt&&Jt.visible&&m.push(b,Lt,Jt,tt,Ct.z,zt)}}else Ft.visible&&m.push(b,Lt,Ft,tt,Ct.z,null)}}let wt=b.children;for(let Lt=0,Ft=wt.length;Lt<Ft;Lt++)ca(wt[Lt],G,tt,it)}function Vc(b,G,tt,it){let Y=b.opaque,wt=b.transmissive,Lt=b.transparent;p.setupLightsView(tt),Tt===!0&&q.setGlobalState(x.clippingPlanes,tt),it&&rt.viewport(I.copy(it)),Y.length>0&&ur(Y,G,tt),wt.length>0&&ur(wt,G,tt),Lt.length>0&&ur(Lt,G,tt),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Gc(b,G,tt,it){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[it.id]===void 0&&(p.state.transmissionRenderTarget[it.id]=new vn(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?ss:dn,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));let wt=p.state.transmissionRenderTarget[it.id],Lt=it.viewport||I;wt.setSize(Lt.z*x.transmissionResolutionScale,Lt.w*x.transmissionResolutionScale);let Ft=x.getRenderTarget(),Dt=x.getActiveCubeFace(),Vt=x.getActiveMipmapLevel();x.setRenderTarget(wt),x.getClearColor(F),H=x.getClearAlpha(),H<1&&x.setClearColor(16777215,.5),x.clear(),Bt&&B.render(tt);let Gt=x.toneMapping;x.toneMapping=Vn;let zt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),p.setupLightsView(it),Tt===!0&&q.setGlobalState(x.clippingPlanes,it),ur(b,tt,it),bt.updateMultisampleRenderTarget(wt),bt.updateRenderTargetMipmap(wt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let ee=0,de=G.length;ee<de;ee++){let oe=G[ee],ie=oe.object,kt=oe.geometry,le=oe.material,Qt=oe.group;if(le.side===En&&ie.layers.test(it.layers)){let We=le.side;le.side=Oe,le.needsUpdate=!0,Hc(ie,tt,it,kt,le,Qt),le.side=We,le.needsUpdate=!0,Jt=!0}}Jt===!0&&(bt.updateMultisampleRenderTarget(wt),bt.updateRenderTargetMipmap(wt))}x.setRenderTarget(Ft,Dt,Vt),x.setClearColor(F,H),zt!==void 0&&(it.viewport=zt),x.toneMapping=Gt}function ur(b,G,tt){let it=G.isScene===!0?G.overrideMaterial:null;for(let Y=0,wt=b.length;Y<wt;Y++){let Lt=b[Y],Ft=Lt.object,Dt=Lt.geometry,Vt=Lt.group,Gt=Lt.material;Gt.allowOverride===!0&&it!==null&&(Gt=it),Ft.layers.test(tt.layers)&&Hc(Ft,G,tt,Dt,Gt,Vt)}}function Hc(b,G,tt,it,Y,wt){b.onBeforeRender(x,G,tt,it,Y,wt),b.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Y.onBeforeRender(x,G,tt,it,b,wt),Y.transparent===!0&&Y.side===En&&Y.forceSinglePass===!1?(Y.side=Oe,Y.needsUpdate=!0,x.renderBufferDirect(tt,G,it,Y,b,wt),Y.side=Fn,Y.needsUpdate=!0,x.renderBufferDirect(tt,G,it,Y,b,wt),Y.side=En):x.renderBufferDirect(tt,G,it,Y,b,wt),b.onAfterRender(x,G,tt,it,Y,wt)}function fr(b,G,tt){G.isScene!==!0&&(G=At);let it=dt.get(b),Y=p.state.lights,wt=p.state.shadowsArray,Lt=Y.state.version,Ft=et.getParameters(b,Y.state,wt,G,tt),Dt=et.getProgramCacheKey(Ft),Vt=it.programs;it.environment=b.isMeshStandardMaterial?G.environment:null,it.fog=G.fog,it.envMap=(b.isMeshStandardMaterial?Nt:Ot).get(b.envMap||it.environment),it.envMapRotation=it.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,Vt===void 0&&(b.addEventListener("dispose",ut),Vt=new Map,it.programs=Vt);let Gt=Vt.get(Dt);if(Gt!==void 0){if(it.currentProgram===Gt&&it.lightsStateVersion===Lt)return Xc(b,Ft),Gt}else Ft.uniforms=et.getUniforms(b),b.onBeforeCompile(Ft,x),Gt=et.acquireProgram(Ft,Dt),Vt.set(Dt,Gt),it.uniforms=Ft.uniforms;let zt=it.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(zt.clippingPlanes=q.uniform),Xc(b,Ft),it.needsLights=eu(b),it.lightsStateVersion=Lt,it.needsLights&&(zt.ambientLightColor.value=Y.state.ambient,zt.lightProbe.value=Y.state.probe,zt.directionalLights.value=Y.state.directional,zt.directionalLightShadows.value=Y.state.directionalShadow,zt.spotLights.value=Y.state.spot,zt.spotLightShadows.value=Y.state.spotShadow,zt.rectAreaLights.value=Y.state.rectArea,zt.ltc_1.value=Y.state.rectAreaLTC1,zt.ltc_2.value=Y.state.rectAreaLTC2,zt.pointLights.value=Y.state.point,zt.pointLightShadows.value=Y.state.pointShadow,zt.hemisphereLights.value=Y.state.hemi,zt.directionalShadowMap.value=Y.state.directionalShadowMap,zt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,zt.spotShadowMap.value=Y.state.spotShadowMap,zt.spotLightMatrix.value=Y.state.spotLightMatrix,zt.spotLightMap.value=Y.state.spotLightMap,zt.pointShadowMap.value=Y.state.pointShadowMap,zt.pointShadowMatrix.value=Y.state.pointShadowMatrix),it.currentProgram=Gt,it.uniformsList=null,Gt}function Wc(b){if(b.uniformsList===null){let G=b.currentProgram.getUniforms();b.uniformsList=hs.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function Xc(b,G){let tt=dt.get(b);tt.outputColorSpace=G.outputColorSpace,tt.batching=G.batching,tt.batchingColor=G.batchingColor,tt.instancing=G.instancing,tt.instancingColor=G.instancingColor,tt.instancingMorph=G.instancingMorph,tt.skinning=G.skinning,tt.morphTargets=G.morphTargets,tt.morphNormals=G.morphNormals,tt.morphColors=G.morphColors,tt.morphTargetsCount=G.morphTargetsCount,tt.numClippingPlanes=G.numClippingPlanes,tt.numIntersection=G.numClipIntersection,tt.vertexAlphas=G.vertexAlphas,tt.vertexTangents=G.vertexTangents,tt.toneMapping=G.toneMapping}function jh(b,G,tt,it,Y){G.isScene!==!0&&(G=At),bt.resetTextureUnits();let wt=G.fog,Lt=it.isMeshStandardMaterial?G.environment:null,Ft=N===null?x.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:_i,Dt=(it.isMeshStandardMaterial?Nt:Ot).get(it.envMap||Lt),Vt=it.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Gt=!!tt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),zt=!!tt.morphAttributes.position,Jt=!!tt.morphAttributes.normal,ee=!!tt.morphAttributes.color,de=Vn;it.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(de=x.toneMapping);let oe=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,ie=oe!==void 0?oe.length:0,kt=dt.get(it),le=p.state.lights;if(Tt===!0&&($===!0||b!==y)){let Ue=b===y&&it.id===T;q.setState(it,b,Ue)}let Qt=!1;it.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==le.state.version||kt.outputColorSpace!==Ft||Y.isBatchedMesh&&kt.batching===!1||!Y.isBatchedMesh&&kt.batching===!0||Y.isBatchedMesh&&kt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&kt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&kt.instancing===!1||!Y.isInstancedMesh&&kt.instancing===!0||Y.isSkinnedMesh&&kt.skinning===!1||!Y.isSkinnedMesh&&kt.skinning===!0||Y.isInstancedMesh&&kt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&kt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&kt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&kt.instancingMorph===!1&&Y.morphTexture!==null||kt.envMap!==Dt||it.fog===!0&&kt.fog!==wt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==q.numPlanes||kt.numIntersection!==q.numIntersection)||kt.vertexAlphas!==Vt||kt.vertexTangents!==Gt||kt.morphTargets!==zt||kt.morphNormals!==Jt||kt.morphColors!==ee||kt.toneMapping!==de||kt.morphTargetsCount!==ie)&&(Qt=!0):(Qt=!0,kt.__version=it.version);let We=kt.currentProgram;Qt===!0&&(We=fr(it,G,Y));let Li=!1,Xe=!1,ps=!1,he=We.getUniforms(),$e=kt.uniforms;if(rt.useProgram(We.program)&&(Li=!0,Xe=!0,ps=!0),it.id!==T&&(T=it.id,Xe=!0),Li||y!==b){rt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),he.setValue(C,"projectionMatrix",b.projectionMatrix),he.setValue(C,"viewMatrix",b.matrixWorldInverse);let Ve=he.map.cameraPosition;Ve!==void 0&&Ve.setValue(C,xt.setFromMatrixPosition(b.matrixWorld)),j.logarithmicDepthBuffer&&he.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&he.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,Xe=!0,ps=!0)}if(Y.isSkinnedMesh){he.setOptional(C,Y,"bindMatrix"),he.setOptional(C,Y,"bindMatrixInverse");let Ue=Y.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),he.setValue(C,"boneTexture",Ue.boneTexture,bt))}Y.isBatchedMesh&&(he.setOptional(C,Y,"batchingTexture"),he.setValue(C,"batchingTexture",Y._matricesTexture,bt),he.setOptional(C,Y,"batchingIdTexture"),he.setValue(C,"batchingIdTexture",Y._indirectTexture,bt),he.setOptional(C,Y,"batchingColorTexture"),Y._colorsTexture!==null&&he.setValue(C,"batchingColorTexture",Y._colorsTexture,bt));let Ke=tt.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&U.update(Y,tt,We),(Xe||kt.receiveShadow!==Y.receiveShadow)&&(kt.receiveShadow=Y.receiveShadow,he.setValue(C,"receiveShadow",Y.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&($e.envMap.value=Dt,$e.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&G.environment!==null&&($e.envMapIntensity.value=G.environmentIntensity),Xe&&(he.setValue(C,"toneMappingExposure",x.toneMappingExposure),kt.needsLights&&tu($e,ps),wt&&it.fog===!0&&D.refreshFogUniforms($e,wt),D.refreshMaterialUniforms($e,it,V,nt,p.state.transmissionRenderTarget[b.id]),hs.upload(C,Wc(kt),$e,bt)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(hs.upload(C,Wc(kt),$e,bt),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&he.setValue(C,"center",Y.center),he.setValue(C,"modelViewMatrix",Y.modelViewMatrix),he.setValue(C,"normalMatrix",Y.normalMatrix),he.setValue(C,"modelMatrix",Y.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let Ue=it.uniformsGroups;for(let Ve=0,la=Ue.length;Ve<la;Ve++){let li=Ue[Ve];Rt.update(li,We),Rt.bind(li,We)}}return We}function tu(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function eu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(b,G,tt){let it=dt.get(b);it.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),dt.get(b.texture).__webglTexture=G,dt.get(b.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:tt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,G){let tt=dt.get(b);tt.__webglFramebuffer=G,tt.__useDefaultFramebuffer=G===void 0};let nu=C.createFramebuffer();this.setRenderTarget=function(b,G=0,tt=0){N=b,E=G,R=tt;let it=!0,Y=null,wt=!1,Lt=!1;if(b){let Dt=dt.get(b);if(Dt.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(C.FRAMEBUFFER,null),it=!1;else if(Dt.__webglFramebuffer===void 0)bt.setupRenderTarget(b);else if(Dt.__hasExternalTextures)bt.rebindTextures(b,dt.get(b.texture).__webglTexture,dt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let zt=b.depthTexture;if(Dt.__boundDepthTexture!==zt){if(zt!==null&&dt.has(zt)&&(b.width!==zt.image.width||b.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(b)}}let Vt=b.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Lt=!0);let Gt=dt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Gt[G])?Y=Gt[G][tt]:Y=Gt[G],wt=!0):b.samples>0&&bt.useMultisampledRTT(b)===!1?Y=dt.get(b).__webglMultisampledFramebuffer:Array.isArray(Gt)?Y=Gt[tt]:Y=Gt,I.copy(b.viewport),Z.copy(b.scissor),J=b.scissorTest}else I.copy(at).multiplyScalar(V).floor(),Z.copy(W).multiplyScalar(V).floor(),J=mt;if(tt!==0&&(Y=nu),rt.bindFramebuffer(C.FRAMEBUFFER,Y)&&it&&rt.drawBuffers(b,Y),rt.viewport(I),rt.scissor(Z),rt.setScissorTest(J),wt){let Dt=dt.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+G,Dt.__webglTexture,tt)}else if(Lt){let Dt=G;for(let Vt=0;Vt<b.textures.length;Vt++){let Gt=dt.get(b.textures[Vt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Vt,Gt.__webglTexture,tt,Dt)}}else if(b!==null&&tt!==0){let Dt=dt.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Dt.__webglTexture,tt)}T=-1},this.readRenderTargetPixels=function(b,G,tt,it,Y,wt,Lt,Ft=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=dt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Lt!==void 0&&(Dt=Dt[Lt]),Dt){rt.bindFramebuffer(C.FRAMEBUFFER,Dt);try{let Vt=b.textures[Ft],Gt=Vt.format,zt=Vt.type;if(!j.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-it&&tt>=0&&tt<=b.height-Y&&(b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ft),C.readPixels(G,tt,it,Y,ct.convert(Gt),ct.convert(zt),wt))}finally{let Vt=N!==null?dt.get(N).__webglFramebuffer:null;rt.bindFramebuffer(C.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(b,G,tt,it,Y,wt,Lt,Ft=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=dt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Lt!==void 0&&(Dt=Dt[Lt]),Dt)if(G>=0&&G<=b.width-it&&tt>=0&&tt<=b.height-Y){rt.bindFramebuffer(C.FRAMEBUFFER,Dt);let Vt=b.textures[Ft],Gt=Vt.format,zt=Vt.type;if(!j.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Jt),C.bufferData(C.PIXEL_PACK_BUFFER,wt.byteLength,C.STREAM_READ),b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ft),C.readPixels(G,tt,it,Y,ct.convert(Gt),ct.convert(zt),0);let ee=N!==null?dt.get(N).__webglFramebuffer:null;rt.bindFramebuffer(C.FRAMEBUFFER,ee);let de=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await nh(C,de,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Jt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,wt),C.deleteBuffer(Jt),C.deleteSync(de),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,G=null,tt=0){let it=Math.pow(2,-tt),Y=Math.floor(b.image.width*it),wt=Math.floor(b.image.height*it),Lt=G!==null?G.x:0,Ft=G!==null?G.y:0;bt.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,tt,0,0,Lt,Ft,Y,wt),rt.unbindTexture()};let iu=C.createFramebuffer(),su=C.createFramebuffer();this.copyTextureToTexture=function(b,G,tt=null,it=null,Y=0,wt=null){wt===null&&(Y!==0?(Yi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),wt=Y,Y=0):wt=0);let Lt,Ft,Dt,Vt,Gt,zt,Jt,ee,de,oe=b.isCompressedTexture?b.mipmaps[wt]:b.image;if(tt!==null)Lt=tt.max.x-tt.min.x,Ft=tt.max.y-tt.min.y,Dt=tt.isBox3?tt.max.z-tt.min.z:1,Vt=tt.min.x,Gt=tt.min.y,zt=tt.isBox3?tt.min.z:0;else{let Ke=Math.pow(2,-Y);Lt=Math.floor(oe.width*Ke),Ft=Math.floor(oe.height*Ke),b.isDataArrayTexture?Dt=oe.depth:b.isData3DTexture?Dt=Math.floor(oe.depth*Ke):Dt=1,Vt=0,Gt=0,zt=0}it!==null?(Jt=it.x,ee=it.y,de=it.z):(Jt=0,ee=0,de=0);let ie=ct.convert(G.format),kt=ct.convert(G.type),le;G.isData3DTexture?(bt.setTexture3D(G,0),le=C.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(bt.setTexture2DArray(G,0),le=C.TEXTURE_2D_ARRAY):(bt.setTexture2D(G,0),le=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,G.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,G.unpackAlignment);let Qt=C.getParameter(C.UNPACK_ROW_LENGTH),We=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Li=C.getParameter(C.UNPACK_SKIP_PIXELS),Xe=C.getParameter(C.UNPACK_SKIP_ROWS),ps=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,oe.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,oe.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Vt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Gt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,zt);let he=b.isDataArrayTexture||b.isData3DTexture,$e=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){let Ke=dt.get(b),Ue=dt.get(G),Ve=dt.get(Ke.__renderTarget),la=dt.get(Ue.__renderTarget);rt.bindFramebuffer(C.READ_FRAMEBUFFER,Ve.__webglFramebuffer),rt.bindFramebuffer(C.DRAW_FRAMEBUFFER,la.__webglFramebuffer);for(let li=0;li<Dt;li++)he&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,dt.get(b).__webglTexture,Y,zt+li),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,dt.get(G).__webglTexture,wt,de+li)),C.blitFramebuffer(Vt,Gt,Lt,Ft,Jt,ee,Lt,Ft,C.DEPTH_BUFFER_BIT,C.NEAREST);rt.bindFramebuffer(C.READ_FRAMEBUFFER,null),rt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(Y!==0||b.isRenderTargetTexture||dt.has(b)){let Ke=dt.get(b),Ue=dt.get(G);rt.bindFramebuffer(C.READ_FRAMEBUFFER,iu),rt.bindFramebuffer(C.DRAW_FRAMEBUFFER,su);for(let Ve=0;Ve<Dt;Ve++)he?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ke.__webglTexture,Y,zt+Ve):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ke.__webglTexture,Y),$e?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ue.__webglTexture,wt,de+Ve):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ue.__webglTexture,wt),Y!==0?C.blitFramebuffer(Vt,Gt,Lt,Ft,Jt,ee,Lt,Ft,C.COLOR_BUFFER_BIT,C.NEAREST):$e?C.copyTexSubImage3D(le,wt,Jt,ee,de+Ve,Vt,Gt,Lt,Ft):C.copyTexSubImage2D(le,wt,Jt,ee,Vt,Gt,Lt,Ft);rt.bindFramebuffer(C.READ_FRAMEBUFFER,null),rt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else $e?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(le,wt,Jt,ee,de,Lt,Ft,Dt,ie,kt,oe.data):G.isCompressedArrayTexture?C.compressedTexSubImage3D(le,wt,Jt,ee,de,Lt,Ft,Dt,ie,oe.data):C.texSubImage3D(le,wt,Jt,ee,de,Lt,Ft,Dt,ie,kt,oe):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,wt,Jt,ee,Lt,Ft,ie,kt,oe.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,wt,Jt,ee,oe.width,oe.height,ie,oe.data):C.texSubImage2D(C.TEXTURE_2D,wt,Jt,ee,Lt,Ft,ie,kt,oe);C.pixelStorei(C.UNPACK_ROW_LENGTH,Qt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,We),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Li),C.pixelStorei(C.UNPACK_SKIP_ROWS,Xe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ps),wt===0&&G.generateMipmaps&&C.generateMipmap(le),rt.unbindTexture()},this.initRenderTarget=function(b){dt.get(b).__webglFramebuffer===void 0&&bt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?bt.setTextureCube(b,0):b.isData3DTexture?bt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?bt.setTexture2DArray(b,0):bt.setTexture2D(b,0),rt.unbindTexture()},this.resetState=function(){E=0,R=0,N=null,rt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var or=new z;function en(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;or.copy(t),or[n]=0,or.normalize();let l=.5*o/(o+a),h=1-or.angleTo(i)/c;return Math.sign(or[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Ii=class i extends je{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,h=new z(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new z,m=.5/o;for(let p=0,S=0;p<u.length;p+=3,S+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[S+0]=en(_,l,"z","y",r,n),f[S+1]=1-en(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),f[S+0]=1-en(_,l,"z","y",r,n),f[S+1]=1-en(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),f[S+0]=1-en(_,l,"x","z",r,t),f[S+1]=en(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),f[S+0]=1-en(_,l,"x","z",r,t),f[S+1]=1-en(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),f[S+0]=1-en(_,l,"x","y",r,t),f[S+1]=1-en(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),f[S+0]=en(_,l,"x","y",r,t),f[S+1]=1-en(_,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function ra(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ge,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Bh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=Bh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Bh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Me(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Uc={x:10.2,width:2.58,height:1.88};function zh(i){let t=i==="8N24",e=String(i).startsWith("9"),[n,s]=i==="90S5"?[1.575,-6.399]:[-3.461,-5.912],r=e?4.05:4.38,o=Math.hypot(n,s),a=Math.PI,c=a*2,l=Math.cos,h=Math.sin;function u(D,L=0,Q=0,q=0){let P=new Te;return P.position.set(L,Q,q),D&&D.add(P),P}let d=u(),f=u(d),g=u(f),_=u(f),m=u(d);d.name="Automático "+i,f.rotation.z=Math.atan2(n,-s),g.name="Platina y puentes del lado de la esfera",_.name="Rodaje y órgano regulador",m.name="Masa oscilante";let p=(D,L=.29,Q=.76)=>new fn({color:D,metalness:Q,roughness:L}),S=p(13552330,.32),M=p(16052455,.19,.83),x=p(7566458,.4),A=p(3554371,.35),E=p(1316122,.52,.32),R=p(15316581,.29),N=p(10052401,.33),T=p(16768146,.2),y=p(1525639,.26,.58),I=p(12585808,.18,.33),Z=p(7078953,.23,.41),J=t?A:S,F=e?S:R,H=512,k=new Uint8Array(H*H*4),nt=7919,V=()=>(nt=Math.imul(nt,16807)>>>0)%65536/65536;for(let D=0;D<H;D++){let L=170+40*V()+21*Math.cos(D*.11);for(let Q=0;Q<H;Q++){let q=(Q+D*H)*4;k[q]=k[q+1]=k[q+2]=L-12+20*V(),k[q+3]=255}}let ot=new xi(k,H,H,Ie);ot.wrapS=ot.wrapT=jn,ot.magFilter=Ze,ot.minFilter=ec,ot.generateMipmaps=!0,ot.anisotropy=4,ot.needsUpdate=!0;for(let D of[R,S,x])D.map=ot,D.bumpMap=ot,D.bumpScale=.018;function gt(D,L,Q,q,P,B,U=0){let K=new Se(L,Q);return K.position.set(q,P,B),K.rotation.z=U,D.add(K),K}let at=(D,L,Q,q,P,B,U,K=36)=>gt(D,new zn(B,B,U,K).rotateX(a/2),L,Q,q,P);function W(D,L,Q,q,P,B,U,K=0,pt=14){let ct=new bn(B,{depth:U-2*K,steps:1,curveSegments:pt,bevelEnabled:K>0,bevelSize:K,bevelThickness:K,bevelSegments:1});return gt(D,ct.translate(0,0,-U/2+K),L,Q,q,P)}function mt(D,L=0,Q=0){return new re().absarc(L,Q,D,0,c,!1)}function Et(D,L,Q=0,q=0){return D.holes.push(new Sn().absarc(Q,q,L,0,c,!0)),D}let Tt=(D,L,Q,q,P,B,U,K,pt=0,ct=20)=>W(D,L,Q,q,P,Et(mt(B),U),K,pt,ct);function $(D,L,Q,q,P=0){let B=new re().absarc(0,0,L,Q,q,!1);return B.absarc(0,0,D,q-P,Q+P,!0),B.closePath(),B}function st(D,L,Q,q,P,B,U,K,pt=0){return gt(D,new je(B,U,K),L,Q,q,P,pt)}function xt(D,L,Q,q,P,B=.25){at(D,x,L,Q,(q+P)/2,B,P-q,18)}function Ct(D,L,Q,q,P=-1,B=.45,U=y){at(D,E,L,Q,q+P*.012,B*1.21,.055,22),at(D,M,L,Q,q+P*.056,B*1.09,.05,22),at(D,U,L,Q,q+P*.092,B,.055,22),st(D,E,L,Q,q+P*.124,B*1.64,B*.32,.019,L*3+Q*1.3)}function At(D,L,Q,q,P=-1,B=.53){at(D,N,L,Q,q+P*.02,B*1.42,.055,32),at(D,T,L,Q,q+P*.06,B*1.25,.052,32),at(D,Z,L,Q,q+P*.093,B,.03,22),gt(D,new ts(B*.8,16,6).scale(1,1,.22),I,L,Q,q+P*.1),at(D,M,L,Q,q+P*.175,B*.28,.035,12)}function Bt(D,L,Q,q,P,B,U,K,pt,ct=.4){let _t=Math.atan2(B-q,P-Q),Rt=Math.hypot(P-Q,B-q),O=new re().absarc(0,0,K,a*.5,a*1.5,!1);O.absarc(Rt,0,pt,-a*.5,a*.5,!1),O.closePath(),W(D,L,Q,q,U,O,ct,.045,10).rotation.z=_t}Tt(_,x,0,0,.39,12.91,11.54,1.75,.06,56),Tt(_,M,0,0,-.52,12.87,12.61,.09,.022,54),Tt(_,A,0,0,-.52,12.55,11.96,.1,.018,54),Tt(_,S,0,0,-.7,11.96,11.57,.49,.047,54);let Xt=mt(12.8);if(t?Et(Xt,11.29):(i==="82S5"||i==="90S5")&&Et(Xt,e?4.69:5.06,0,-o),W(g,J,0,0,1.58,Xt,.64,.075,56),Tt(g,M,0,0,1.92,12.68,12.46,.1,.02,50),i==="9015"){let D=u(g,0,0,2.185);D.name="Disco de fecha del 9015",D.rotation.z=-f.rotation.z;let L=11.61,Q=8.8,q=26,P=1024,B=document.createElement("canvas");B.width=B.height=P;let U=B.getContext("2d");U.translate(P/2,P/2),U.scale(P/q,P/q),U.fillStyle="#12161a",U.font="600 1.72px Arial",U.textAlign="center",U.textBaseline="middle";for(let Rt=0;Rt<31;Rt++)U.save(),U.rotate(c*Rt/31),U.fillText(String((Rt+17)%31+1),Uc.x,.066),U.restore();Tt(D,M,0,0,-.095,L,Q,.18,.012,72);let K=new Mi(Et(mt(L),Q),72),{uv:pt,position:ct}=K.attributes;for(let Rt=0;Rt<pt.count;Rt++)pt.setXY(Rt,.5+ct.getX(Rt)/q,.5+ct.getY(Rt)/q);U.globalCompositeOperation="destination-over",U.fillStyle="#ffffff",U.fillRect(-q/2,-q/2,q,q);let _t=new un(B);_t.colorSpace=me,_t.anisotropy=4,gt(D,K,new fn({map:_t,roughness:.74,metalness:.02}),0,0,0)}if(t){Tt(g,T,0,0,1.94,11.58,11.35,.1,.02,54);for(let[D,L,Q,q,P,B]of[[-10.12,5.3,-4.9,4.5,1.42,1.03],[-4.9,4.5,0,0,1.03,1.26],[0,0,4.88,1.1,1.26,.95],[4.88,1.1,10.55,4,.95,1.5],[4.88,1.1,6.54,-2.59,.95,.7],[6.54,-2.59,6,-5.52,.7,.75],[6,-5.52,8.6,-7.6,.75,1.19],[-4.9,4.5,-2.35,11.28,.93,1.37],[0,0,-10.9,-3.9,.95,1.31]])Bt(g,x,D,L,Q,q,1.53,P,B,.48);for(let[D,L]of[[-4.9,4.5],[4.88,1.1],[6.54,-2.59],[6,-5.52]])At(g,D,L,1.78,1,.44)}for(let D of[0,1.1,2.7,4.23,5.25])Ct(g,11.99*l(D),11.99*h(D),1.9,1,i==="9015"?.28:.4);at(g,x,0,0,1.89,1.21,.3),at(g,R,0,0,2.11,.92,.23),at(g,S,0,0,2.34,.48,.32,26),at(_,A,0,0,.01,1.03,2.67);let C=[];function ft(D,L,Q,q=0){let P=new re;for(let B=0;B<L;B++)for(let[U,K]of[[-Q,0],[0,.23+q],[0,.55+q],[-Q,.79]]){let pt=(B+K)*c/L,ct=(D+U)*l(pt),_t=(D+U)*h(pt);!B&&!K?P.moveTo(ct,_t):P.lineTo(ct,_t)}return P.closePath(),P}function lt(D,L,Q,q,P,B,U,K=R,pt=!1){let ct=u(_,D,L,Q),_t=ft(q,P,pt?.315:.18,pt?.2:0);for(let Rt=0;Rt<B;Rt++){let O=c*Rt/B,ht=new Sn().absarc(0,0,q-.39,O+.065,O+c/B-.065,!1);ht.absarc(0,0,q*.245,O+c/B-.172,O+.172,!0),ht.closePath(),_t.holes.push(ht)}return W(ct,K,0,0,0,_t,.19,0,18),Tt(ct,T,0,0,-.099,q-.219,q-.28,.025,0,24),at(ct,N,0,0,.014,q*.256,.33,22),W(ct,M,0,0,-.265,ft(q*.229,11,.12),.24),xt(_,D,L,-.96,1.32,.158),C.push({w:ct,speed:U,esc:pt}),ct}let j=lt(-4.9,4.5,.23,4.45,72,0,.033,S);at(j,N,0,0,.428,4.15,.43,64),at(j,R,0,0,.689,4.18,.11,64),at(j,x,0,0,-.024,4.02,.411,64),at(j,S,0,0,-.239,3.79,.04,60);for(let D of[3.53,3.4,1.71,1.56])Tt(j,M,0,0,-.259,D,D-.053,.026,0,34);Ct(j,0,0,-.394,-1,.68),lt(0,0,.23,2.46,39,6,-.061),lt(4.88,1.1,.23,2.69,42,5,.0575),lt(6.54,-2.59,.23,1.565,24,5,-.101),lt(6,-5.52,.23,1.56,15,4,0,T,!0),lt(1.87,6.05,.23,2.66,42,5,.0575),lt(-7.98,-1.21,.23,2.24,36,5,-.066);let rt=new re().moveTo(-10.81,3.86).bezierCurveTo(-10.83,6.5,-5.58,11.73,-.56,11.66).quadraticCurveTo(2.62,11.8,2.81,10.72).lineTo(2.74,6.02).quadraticCurveTo(2.57,4.68,1.11,5.39).bezierCurveTo(-1.92,6.82,-3.16,9.49,-6.86,8.02).bezierCurveTo(-9.83,6.85,-8.25,4.1,-9.64,3.65).quadraticCurveTo(-10.34,3.37,-10.81,3.86);W(_,J,0,0,-.92,rt,.6,.08);for(let[D,L,Q,q,P,B]of[[10.54,4.33,4.88,1.1,1.45,.93],[4.88,1.1,6.54,-2.59,.93,.74],[6.54,-2.59,6,-5.52,.74,.77],[6,-5.52,8.95,-7.39,.77,1.19],[-11.49,-.63,-7.98,-1.21,1.2,1.04],[0,0,4.88,1.1,1.92,.83],[-4.9,4.5,-3.26,9.16,1.07,1.4]])Bt(_,J,D,L,Q,q,-.951,P,B,.5);for(let[D,L]of[[4.88,1.1],[6.54,-2.59],[6,-5.52],[1.87,6.05],[-7.98,-1.21]])At(_,D,L,-1.222,-1,.415);for(let[D,L]of[[.95,10.24],[-5.72,8.97],[-10,5.26],[8.74,-7.17],[-10.66,-.71],[10.41,4.1],[-4.9,4.5]])Ct(_,D,L,-1.222,-1,.49);let yt=u(_,0,-o,.021),dt=r;Tt(yt,R,0,0,0,dt,dt-.452,.52,.045,54);for(let D of[-1,1])Tt(yt,T,0,0,D*.274,dt-.04,dt-.138,.053,0,42);let bt=[];for(let D=0;D<3;D++){let L=c*D/3;st(yt,R,l(L)*dt*.47,h(L)*dt*.47,0,dt*.945,.396,.238,L)}for(let D=0;D<12;D++){let L=c*D/12;bt.push(mt(.105,(dt-.245)*l(L),(dt-.245)*h(L)))}for(let D of[-1,1])W(yt,M,0,0,D*.289,bt,.06,0,6);at(yt,T,0,0,0,.79,.511),xt(_,0,-o,-1.35,1.23,.195);class Ot extends Fe{getPoint(L,Q=new z){let q=L*c*7.5,P=.54+L*(dt-1.26);return Q.set(l(q)*P,h(q)*P,0)}}let Nt=gt(_,new Tn(new Ot,293,.068,5,!1),y,0,-o,.54),w=u(_,4.48,-5.78,-.347);st(w,S,-1.93,-.28,0,4.31,.262,.176,.144);for(let D of[-1,1])st(w,S,.34,D*.665,.055,1.57,.285,.259,D*1.064),st(w,I,.773,D*1.165,.179,.39,.25,.385,D*.3);if(xt(_,4.48,-5.78,-1.21,.45,.15),Bt(_,x,7.65,-8.56,4.48,-5.78,-.93,1.22,.5,.46),At(_,4.48,-5.78,-1.16,-1,.3),Bt(_,J,-6.32,-9.76,0,-o,-.947,1.3,.982,.54),Bt(_,S,0,-o,-2.11,-8.33,-1.243,.712,.289,.13),Ct(_,-6.23,-9.82,-1.224,-1,.56),At(_,0,-o,-1.312,-1,.626),Bt(_,S,0,-11.69,0,-o,1.009,1.21,.84,.294),At(_,0,-o,1.17,1,.473),Ct(_,0,-11.61,1.17,1,.469),i==="9015"){let D=new re().absarc(0,0,12.54,.035,a-.035,!1);D.bezierCurveTo(-8.52,1.1,-5.03,1.59,-1.51,-.5).lineTo(1.51,-.5).bezierCurveTo(5.03,1.59,8.52,1.1,12.54*l(.035),12.54*h(.035)).closePath(),W(m,S,0,0,-1.984,D,.48,.052,80),W(m,p(11317173,.39),0,0,-2.241,$(10.02,12.51,.057,a-.057),.121,.037,72),W(m,M,0,0,-2.315,$(12.32,12.41,.07,a-.07),.032,.011,64),at(m,x,0,0,-1.995,2.05,.54,64),at(m,A,0,0,-2.236,1.95,.15,64),at(m,S,0,0,-2.341,1.82,.155,64);for(let L=0;L<3;L++){let Q=a/2+L*c/3;Ct(m,1.04*l(Q),1.04*h(Q),-2.419,-1,.308,S)}}else{W(m,F,0,0,-1.988,$(8.84,12.56,.029,a-.029,.023),.624,.073,56);for(let[L,Q,q]of[[12.18,12.32,M],[11.93,11.99,x],[9.48,9.54,x],[9.19,9.33,M]])W(m,q,0,0,-2.314,$(L,Q,.055,a-.055),.043,.012,48);let D=[];for(let[L,Q]of[[.036,.266],[1.257,1.885],[a-.266,a-.036]])D.push($(1.36,9.01,L,Q,-.213));W(m,F,0,0,-1.984,D,.389,.041,24),at(m,x,0,0,-1.899,2.252,.54,58),Tt(m,M,0,0,-2.193,2.198,1.71,.193,.039,34),at(m,E,0,0,-2.203,1.71,.093);for(let L=0;L<11;L++){let Q=L*c/11;gt(m,new ts(.227,11,6).scale(1,1,.68),S,1.395*l(Q),1.395*h(Q),-2.291)}at(m,F,0,0,-2.271,1.095,.246),Ct(m,0,0,-2.362,-1,.71,y)}function v(D){let L=new Map;for(let Q of[...D.children]){if(!Q.isMesh||Q===Nt)continue;Q.updateMatrix();let q=Q.geometry;q.index&&(q=q.toNonIndexed(),Q.geometry.dispose()),q.applyMatrix4(Q.matrix),L.has(Q.material)||L.set(Q.material,[]),L.get(Q.material).push(q),D.remove(Q)}for(let[Q,q]of L){let P=new ge;for(let B of["position","normal"]){let U=new Float32Array(q.reduce((pt,ct)=>pt+ct.attributes[B].array.length,0)),K=0;for(let pt of q){let ct=pt.attributes[B].array;U.set(ct,K),K+=ct.length}P.setAttribute(B,new Me(U,3))}if(Q.map){let B=P.attributes.position,U=new Float32Array(B.count*2);for(let K=0;K<B.count;K++){let pt=B.getX(K),ct=B.getY(K);U[K*2]=pt/18,U[K*2+1]=(pt*.32+ct)/17}P.setAttribute("uv",new Me(U,2))}gt(D,P,Q,0,0,0);for(let B of q)B.dispose()}}[g,_,m,yt,w,...C.map(D=>D.w)].forEach(v);let X=e?4:3;function et(D=0,L=0){let Q=D*X*c,q=h(Q);m.position.z=-6*L,g.position.z=4*L,m.rotation.z=.09+.66*h(D*.69)+.19*h(D*1.47),yt.rotation.z=3.63*q,Nt.scale.setScalar(1+.048*q),w.rotation.z=.087*Math.tanh(6*q);let P=D*2*X;for(let{w:B,speed:U,esc:K}of C)B.rotation.z=K?(Math.floor(P)+Math.min(1,P%1*5))*a/15:U*D}return et(),{group:d,update:et,rotor:m,balance:yt,drum:j,core:_}}var Cn=Math.PI,kh=z,Vh=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),ri=(i,t=.5,e=0,n={})=>new fn({color:i,roughness:t,metalness:e,...n}),Nc=new Map;function Fc(i){if(Nc.has(i))return Nc.get(i);if(typeof document>"u"&&typeof OffscreenCanvas>"u")return null;let t=512,e=typeof document>"u"?new OffscreenCanvas(t,t):document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=n.createImageData(t,t),r=17;function o(){return r=1664525*r+1013904223>>>0,r/4294967296}let a=15,c=Array.from({length:a*a},()=>[.12+.76*o(),.12+.76*o()]);for(let u=0;u<t;u++)for(let d=0;d<t;d++){let f=160+48*(o()-.5);if(i==="textil"){let _=d/16,m=u/12.8,p=Math.sin(Cn*_),S=Math.sin(Cn*m);f=98+98*(p*S>0?Math.abs(p):Math.abs(S))+20*Math.cos((p*S>0?_:m)*Cn*8)+27*o()}else if(i==="grano"){let _=d*a/t+.036*Math.sin(8*Cn*u/t),m=u*a/t+.09*Math.cos(14*Cn*d/t),p=10,S=10;for(let M=Math.floor(m)-1;M<=Math.floor(m)+1;M++)for(let x=Math.floor(_)-1;x<=Math.floor(_)+1;x++){let[A,E]=c[(M+a)%a*a+(x+a)%a],R=(_-x-A)**2+(m-M-E)**2;R<p?(S=p,p=R):R<S&&(S=R)}f+=32-70*Math.exp(-12*(S-p))-20*p}else i==="liso"?f+=13*Math.sin((d+u)*Cn/32)*Math.cos((2*u-d)*Cn/16):i==="rayado"&&(f=155+60*Math.sin(d*71.2)+29*o());let g=(d+t*u)*4;s.data[g]=s.data[g+1]=s.data[g+2]=f,s.data[g+3]=255}n.putImageData(s,0,0);let l=new un(e);l.wrapS=l.wrapT=jn,l.anisotropy=4;let h=i==="textil"?11:i==="grano"?16:10;return l.repeat.set(1/h,1/h),Nc.set(i,l),l}function Y1(i){let{position:t,normal:e,uv:n}=i.attributes,s=[],r=c=>[t.getX(c),t.getY(c),t.getZ(c),e.getX(c),e.getY(c),e.getZ(c),n.getX(c),n.getY(c)];function o(c,l,h){let u=[];for(let d=0;d<c.length;d++){let f=c[d],g=c[(d+1)%c.length];if(h*(f[1]-l)>=0&&u.push(f),(f[1]-l)*(g[1]-l)<0){let _=(l-f[1])/(g[1]-f[1]);u.push(f.map((m,p)=>m+(g[p]-m)*_))}}return u}for(let c=0;c<t.count;c+=3){let l=[r(c),r(c+1),r(c+2)],h=l.map(f=>f[1]),u=Math.floor(Math.min(...h)/3),d=Math.ceil(Math.max(...h)/3);for(let f=u;f<Math.max(u+1,d);f++){let g=o(o(l,f*3,1),f*3+3,-1);for(let _=1;_+1<g.length;_++)s.push(g[0],g[_],g[_+1])}}let a=new ge;for(let[c,l,h]of[["position",0,3],["normal",3,3],["uv",6,2]])a.setAttribute(c,new Kt(s.flatMap(u=>u.slice(l,l+h)),h));return a}function Gh(i,t=21.5,e=0){let n=new Te,s=["A","B","C","D"].includes(i),r=i==="B"||i==="D",o=i==="negro",a=i==="liso"||i==="grano"||o,c=i==="caucho",l=a||i==="A"||i==="C"?16:18,h=ri(r?10000785:13159376,i==="D"?.52:r?.39:.3,.94,{bumpMap:Fc("rayado"),bumpScale:.013}),u=ri(r?12172472:14804199,r?.26:.17,.98),d=ri(r?5395537:7567230,.38,.87),f=ri(2171688,.42,.65),_=s?null:ri({liso:6824244,negro:1381655,grano:6502433,caucho:2238252,textil:1394004}[i]||3744800,c?.64:.51,0,{bumpMap:Fc(o?"liso":i),bumpScale:c?.024:i==="textil"?.27:a&&i==="grano"?.21:.085}),m=a?ri(o?1513241:i==="liso"?4787478:3612698,.68,0,{bumpMap:Fc("liso"),bumpScale:.07}):_,p=ri(o?3289652:i==="liso"?7745857:i==="grano"?7624265:4223098,.69),S=ri(o?526346:i==="liso"?4264477:i==="grano"?4072214:c?1382685:1192509,.5);for(let M of[1,-1]){let T=function(F,H,k=0,nt=0,V=0,ot=0,gt=0,at=0){F.index&&(F=F.toNonIndexed()),ot&&F.rotateX(ot),gt&&F.rotateY(gt),at&&F.rotateZ(at),F.translate(k,nt,V);let{position:W,normal:mt,uv:Et}=F.attributes;for(let Tt=0;Tt<W.count;Tt++){let $=W.getX(Tt),st=W.getY(Tt),xt=W.getZ(Tt);Et.setXY(Tt,$+.12*xt,st+.13*xt),W.setXYZ(Tt,M*$,M*(t+st),xt+N(st));let Ct=mt.getX(Tt),At=mt.getY(Tt)-R(st)*mt.getZ(Tt),Bt=mt.getZ(Tt),Xt=Math.hypot(Ct,At,Bt)||1;mt.setXYZ(Tt,M*Ct/Xt,M*At/Xt,Bt/Xt)}A.has(H)||A.set(H,[]),A.get(H).push(F)},Z=function(F,H,k,nt=10,V=6){let ot=new Mn(F.map(gt=>new kh(...gt)));T(new Tn(ot,nt,H,V,!1),k)},x=M===1,A=new Map,E=s?x?94:97:x?84:108,R=F=>-16*1.38*Math.pow(Math.max(0,F-4)/(E-4),.38)/(E-4),N=F=>-16*Math.pow(Math.max(0,F-4)/(E-4),1.38),y=(F,H,k,nt,V,ot,gt,at,W=1,mt=0)=>T(new Ii(nt,V,ot,W,gt),at,F,H,k,0,0,mt),I=(F,H,k,nt,V,ot,gt="x",at=14)=>T(new zn(nt,nt,V,at),ot,F,H,k,gt==="z"?Cn/2:0,0,gt==="x"?Cn/2:0);if(I(0,0,0,.4,21.5,u),I(0,0,0,.75,19.93,h),s){let F=i==="A"||i==="C",H=i==="A"?4.9:i==="C"?4.55:i==="B"?6.05:6.65,k=i==="C"?17:i==="A"?16:i==="B"?13:12,nt={A:[.255,.16,.17,.16,.255],B:[.235,.53,.235],C:[.205,.114,.119,.124,.119,.114,.205],D:[.28,.44,.28]}[i],V=3.1,ot=V+k*H,gt=W=>19.9-(19.9-l)*Vh(W/53);if(e>0){let W=new re,mt=9.71,Et=e+.27;W.moveTo(-mt,2.79);for(let $=0;$<=44;$++){let st=($/22-1)*mt;W.lineTo(st,Math.sqrt(Et*Et-st*st)-t)}W.lineTo(mt,2.79).closePath();let Tt=new bn(W,{depth:3.03,bevelSize:.18,bevelThickness:.21,bevelSegments:3});T(Tt,h,0,0,-1.515)}else y(0,.93,0,19.86,4.1,3.46,.55,h,2);y(0,1.18,-1.69,7.4,1.66,.31,.13,d);for(let W of[-1,1])y(W*2.5,1.17,-1.92,1.73,1.15,.56,.19,u);for(let W=0;W<k;W++){let mt=V+(W+.5)*H,Et=gt(mt),Tt=-Et/2;for(let $=0;$<nt.length;$++){let st=nt[$]*Et,xt=Tt+st/2;Tt+=st;let Ct=$>0&&$<nt.length-1,At=$%2===1,Bt=i==="A"&&Ct||i==="C"&&At,Xt=Ct?F?3.48:3.36:3.1,C=At?H*.45:0,ft=W===0?0:C,lt=W===k-1?0:C,j=mt+(ft+lt)*.5,rt=H+lt-ft-.14,yt=i==="C"&&Ct?.88:F?.52:i==="D"?.46:.61,dt=Bt?u:h,bt=new Ii(st-.08,rt,Xt,2,yt),Ot=bt.attributes.position;for(let Nt=0;Nt<Ot.count;Nt++){let w=Ot.getX(Nt),v=Ot.getY(Nt),X=Ot.getZ(Nt);Ot.setX(Nt,(xt+w)*gt(j+v)/Et-xt),Ot.setZ(Nt,X-.19*((xt+w)/(Et/2))**2)}if(T(bt,dt,xt,j,0),i==="B"&&Ct)for(let Nt of[-1,1])y(Nt*(st/2-.53),j,1.68,.23,rt-1.04,.08,.034,u)}if(I(0,mt+H/2,-.26,.93,Et-.66,d),W>=k-5)for(let $ of[-1,1])I($*(Et*.5-.043),mt,-.13,.63,.096,u),T(new je(.109,.87,.135),f,$*(Et*.5-.039),mt,-.13,.63)}let at=E-ot;if(F){y(0,ot+at/2,0,l-.07,at-.14,3.15,.63,h,2),y(0,ot+at/2,1.51,4.84,at-.73,.35,.16,u,2);for(let W of[-1,1])y(W*(l/2),ot+at*.62,-.21,1.33,4.7,1.63,.41,u,2),y(W*4.4,ot+at*.53,-1.72,2.2,at-.78,1.24,.37,h);I(0,E-.83,-2.18,.72,10.45,u),y(0,E-6.96,-2.77,5.17,11.9,1.13,.44,h)}else if(x){y(0,ot+at/2,.12,l+.79,at-.07,3.75,.72,h,2),y(0,ot+at/2,1.92,13.65,at-1.47,.37,.17,h,2);for(let W of[-1,1])y(W*9.44,E-4.7,-.06,1.43,4.68,2.08,.48,u,2),y(W*7.98,ot+at/2,-1.92,1.87,at-1.11,1.36,.41,d);for(let W=0;W<4;W++)y(0,ot+3+W*1.3,-1.81,10.5,.64,.46,.22,u)}else{y(0,ot+2.4,0,l,4.71,3.28,.54,h,2),I(0,ot+4.55,-.7,1.08,15.46,u);for(let W of[-1,1])y(W*5.45,ot+at/2,-1.08,2.38,at-.6,1.32,.49,h,2);y(0,E-1.65,-1,13.32,3.25,1.58,.54,u,2),y(0,ot+at/2,-2.05,7.56,at-1.11,1.07,.39,h)}}else{let gt=function(){let W=new re;W.moveTo(-k(0)+.6,-.78),W.quadraticCurveTo(-k(0),-.78,-k(0),.09);for(let mt=2;mt<(x?F-1:nt);mt+=2)W.lineTo(-k(mt),mt);if(x)W.lineTo(-k(F),F-.85),W.quadraticCurveTo(-k(F),F,-k(F)+.9,F),W.lineTo(-1.42,F),W.lineTo(-1.42,F-2.72),W.quadraticCurveTo(0,F-4.01,1.42,F-2.72),W.lineTo(1.42,F),W.lineTo(k(F)-.9,F),W.quadraticCurveTo(k(F),F,k(F),F-.85);else{W.lineTo(-k(F),nt),W.bezierCurveTo(-k(F),F-6.18,-2.24,F,0,F),W.bezierCurveTo(2.24,F,k(F),F-6.18,k(F),nt);for(let mt=0;mt<8;mt++){let Et=new Sn;Et.absellipse(0,43+7*mt,c?1.32:1.04,1.28,0,Cn*2,!1),W.holes.push(Et)}}for(let mt=x?70:96;mt>=0;mt-=2)W.lineTo(k(mt),mt);return W.quadraticCurveTo(k(0),-.78,k(0)-.6,-.78),W.closePath(),W},at=function(W,mt,Et,Tt){let $=new bn(gt(),{depth:mt-W-2*Et,curveSegments:10,bevelSegments:2,bevelThickness:Et,bevelSize:Et,bevelEnabled:!0});T(Y1($),Tt,0,0,W+Et)},F=x?71.9:107.65,H=l/2,k=W=>9.71-(9.71-H+.21)*Vh((W-3)/52),nt=F-10,V=a?1.28:c?1.4:1.02,ot=a?-1.22:-V;a?(at(-.66,V,.22,_),at(ot,-.49,.155,m)):at(ot,V,.19,_),I(0,0,0,1.51,19.81,_,"x",24),y(5.15,.37,-1.45,5.5,1.25,.19,.08,S),I(6.66,.31,-1.65,.46,.68,u,"z"),y(6.65,.31,-2.05,1.67,1.21,.43,.2,u,2);for(let W of[-1,1]){let mt=Array.from({length:19},(Et,Tt)=>{let $=2+Tt*((x?68:nt-2)/18);return[W*(k($)-(c?1.22:.48)),$,V-.015]});if(x||mt.push([W*(H-1.45),F-6.8,V-.015],[W*3.2,F-2.89,V-.015],[0,F-.71,V-.015]),Z(mt,c?.24:.082,S,41),!c){let Et=Array.from({length:21},(st,xt)=>{let Ct=3.5+xt*((x?63:nt-3.5)/20);return[W*(k(Ct)-1.24),Ct,V]});x||Et.push([W*(H-2.53),F-6.9,V],[W*2.71,F-4.17,V],[0,F-1.82,V]);let Tt=new Mn(Et.map(st=>new kh(...st))),$=Math.round(Tt.getLength()/2.75);for(let st=0;st<$;st++){let xt=Tt.getPointAt((st+.04)/$),Ct=Tt.getPointAt((st+.9)/$),At=Tt.getPointAt((st+.47)/$);xt.z-=.065,Ct.z-=.06,At.z+=.052,xt.x-=.08,Ct.x+=.08,T(new Tn(new Mn([xt,At,Ct]),4,.117,6,!1),p),y(At.x,At.y,ot,.18,2.17,.17,.075,p,1,-.071)}}if(c)for(let Et=0;Et<13;Et++)y(W*4.36,7+Et*3.76,ot,3.87,1.64,.27,.13,S,1,W*.14)}if(x){for(let W of[48,61]){let mt=a?4.62:5.48;for(let Et of[-1,1])y(0,W,Et*(V+.54),l+1.95,mt,1.08,.38,_,2),y(Et*(H+.43),W,0,1.13,mt,2*V+1.83,.42,_,2),y(0,W+Et*(mt/2-.58),V+1.08,l+.48,.16,.065,.029,S)}I(0,F-.7,0,.81,l+2.27,u);for(let W of[-1,1])y(W*(H+1.02),F+4.99,0,2.19,13.65,2.06,.75,h,3,-W*.041),I(W*(H+2.22),F-.7,0,.64,.27,u);y(0,F+11.03,.12,l+3.52,3.18,2.42,.82,h,3),y(0,F+11.96,1.27,l+1.3,.51,.19,.079,u,2),I(0,F-.69,0,1.19,1.95,u),Z([[0,F-.69,.58],[0,F+3,.83],[0,F+7,.87],[0,F+10.4,1.91],[0,F+11.42,1.78]],.68,u,18,12)}}let J=new Te;for(let[F,H]of A){let k=ra(H,!1);k.computeBoundingSphere();let nt=new Se(k,F);nt.castShadow=nt.receiveShadow=!0,J.add(nt)}n.add(J)}return n}var Hh=["M318.75,45.523c-5.434,0.554 -11.844,2.275 -16.559,4.445c-10.289,4.736 -20.368,14.402 -25.308,24.272c-2.469,4.932 -3.7,8.781 -5.886,18.406c-1.778,7.825 -2.296,9.528 -3.903,12.828c-1.187,2.438 -1.664,3.125 -3.303,4.757c-2.827,2.815 -6.471,4.575 -10.961,5.293c-1.075,0.172 -2.045,0.389 -2.155,0.483c-0.26,0.22 2.103,0.873 4.921,1.36c7.732,1.335 14.586,-0.97 20.16,-6.782c3.793,-3.955 6.214,-8.074 9.354,-15.912c2.08,-5.192 3.806,-8.71 5.704,-11.626c5.557,-8.537 12.951,-14.442 21.641,-17.281c6.621,-2.164 14.848,-2.567 22.616,-1.108l1.946,0.365l1.929,-1.775c4.169,-3.836 10.496,-7.542 15.804,-9.257c1.306,-0.422 2.544,-0.827 2.75,-0.898c1.149,-0.401 -11.75,-4.685 -18.25,-6.061c-6.971,-1.476 -15.01,-2.067 -20.5,-1.508M323.831,69.774c-6.709,0.782 -13.56,3.164 -18.706,6.506c-8.187,5.315 -14.983,14.295 -19.228,25.407l-0.836,2.189l0.942,1.027c0.518,0.565 1.022,1.391 1.12,1.835c0.386,1.757 -0.5,4.416 -2.382,7.151l-0.721,1.047l2.276,-0.714c4.139,-1.297 10.205,-2.445 16.265,-3.077l1.436,-0.15l-0.595,1.581c-0.813,2.16 -1.477,3.431 -3.09,5.918c-1.458,2.247 -4.907,6.461 -5.462,6.674c-0.182,0.07 -1.319,-0.105 -2.527,-0.388c-13.114,-3.072 -29.296,-1.813 -46.072,3.583c-4.257,1.369 -5.931,1.649 -12.125,2.029c-3.122,0.191 -9.845,-0.269 -13.489,-0.923c-7.625,-1.368 -12.967,-3.345 -21.386,-7.914c-15.535,-8.432 -28.038,-12.313 -41,-12.728c-14.167,-0.453 -26.299,3.648 -37.125,12.549c-2.783,2.288 -7.153,6.711 -9.611,9.726c-1.509,1.851 -1.565,1.965 -0.892,1.796c9.326,-2.341 24.011,-4.174 37.253,-4.651c3.85,-0.139 8.406,-0.364 10.125,-0.501c8.508,-0.676 15.204,0.018 32.75,3.396c10.996,2.117 16.202,2.966 21.444,3.496c3.678,0.372 12.486,0.513 14.575,0.234c0.608,-0.082 1.5,-0.195 1.981,-0.253c0.481,-0.057 -0.756,0.463 -2.75,1.157c-4.548,1.582 -6.854,1.82 -14.171,1.465c-5.81,-0.282 -10.53,-0.869 -17.079,-2.123c-14.464,-2.769 -23.002,-2.828 -38.06,-0.261c-8.031,1.369 -11.378,1.682 -19.473,1.822c-9.382,0.161 -14.413,-0.2 -27.091,-1.946c-5.458,-0.752 -15.043,-0.931 -19.875,-0.373c-16.734,1.935 -28.453,8.963 -34.205,20.515c-3.817,7.664 -4.784,17.385 -2.76,27.749c0.268,1.375 0.544,2.689 0.613,2.921c0.097,0.325 -0.446,0.714 -2.39,1.713c-1.383,0.71 -3.835,2.172 -5.449,3.248c-14.224,9.484 -18.076,21.482 -10.258,31.951c0.547,0.732 1.031,1.295 1.076,1.25c0.045,-0.045 -0.027,-1.432 -0.161,-3.082c-0.432,-5.341 0.37,-9.661 2.096,-11.296c1.159,-1.097 2.136,-1.318 5.815,-1.316c8.403,0.006 14.523,-2.062 23.248,-7.853c7.188,-4.771 10.105,-7.868 16.923,-17.973c1.369,-2.028 2.521,-3.687 2.56,-3.687c0.039,0 -0.469,1.628 -1.131,3.618c-3.49,10.502 -9.017,17.5 -16.431,20.804c-1.82,0.811 -1.862,0.847 -0.796,0.689c2.09,-0.311 6.86,-1.89 9.391,-3.109c5.012,-2.414 9.127,-5.644 11.918,-9.354c0.837,-1.113 1.644,-2.186 1.794,-2.385c0.291,-0.387 -0.855,0.377 -3.853,2.568c-1.031,0.754 -1.906,1.341 -1.945,1.304c-0.123,-0.118 1.976,-3.696 3.453,-5.886c1.965,-2.914 2.669,-3.77 5.275,-6.411c4.926,-4.993 10.35,-7.901 16.727,-8.966c1.301,-0.217 2.928,-0.612 3.615,-0.877c7.755,-2.99 17.127,-3.255 25.875,-0.732c2.786,0.804 5.403,1.738 7.25,2.591l1.126,0.519l-4.626,0.016c-7.738,0.025 -14.373,1.422 -22.533,4.744c-5.089,2.071 -11.794,5.73 -16.487,8.998c-1.042,0.726 -2.841,1.795 -3.998,2.377c-1.156,0.582 -3.51,1.845 -5.23,2.808c-22.437,12.561 -30.228,24.685 -24.625,38.316c1.213,2.95 1.799,3.82 2.967,4.406c3.829,1.921 5.851,4.916 6.429,9.524c0.315,2.511 -0.078,6.327 -0.916,8.893c-0.915,2.803 -1.162,4.753 -0.853,6.732c0.496,3.173 2.773,6.973 5.663,9.453c1.8,1.544 3.583,2.937 3.583,2.798c0,-0.132 -1.7,-8.633 -1.872,-9.358c-0.118,-0.498 -0.006,-0.558 1.309,-0.71c4.29,-0.494 9.261,-1.841 12.188,-3.304c7.62,-3.808 11.653,-10.361 15.504,-25.191c1.639,-6.311 4.62,-11.423 9.478,-16.252c7.34,-7.296 16.913,-11.252 31.268,-12.923c5.797,-0.674 22.561,-0.208 27.337,0.761l0.837,0.17l-1.587,1.351c-0.873,0.743 -1.756,1.512 -1.962,1.708c-0.206,0.196 1.256,-0.456 3.25,-1.448c9.655,-4.806 16.056,-9.145 30.625,-20.76c11.375,-9.068 16.302,-12.76 23.476,-17.588c5.297,-3.565 5.216,-3.533 3.78,-1.491c-7.023,9.988 -18.006,20.717 -28.256,27.605c-10.373,6.97 -25.23,13.728 -37.125,16.891c-0.894,0.238 -3.313,1.13 -5.377,1.983c-4.608,1.906 -8.873,3.306 -14.472,4.752c-4.444,1.148 -12.353,2.848 -15.721,3.379c-1.07,0.169 -1.994,0.387 -2.055,0.485c-0.115,0.186 2.985,1.059 5.375,1.514c5.384,1.025 12.688,1.273 18.251,0.62c15.588,-1.831 29.609,-7.955 45.63,-19.93c8.739,-6.532 16.239,-13.177 32.239,-28.563c10.506,-10.102 21.07,-19.772 21.329,-19.522c0.041,0.04 -0.71,1.351 -1.668,2.915c-1.176,1.918 -2.109,3.858 -2.871,5.968c-4.685,12.974 -10.68,21.286 -18.155,25.168c-2.119,1.101 -3.422,2.563 -4.257,4.779c-0.911,2.416 -0.548,3.651 1.604,5.45c0.831,0.695 1.148,1.141 1.148,1.619c0,1.346 -1.792,3.179 -6.5,6.648c-11.951,8.805 -14.558,10.928 -19.032,15.498c-2.139,2.186 -2.962,3.25 -4.223,5.464c-2.791,4.902 -5.292,8.4 -8.107,11.34c-2.945,3.075 -5.786,5.035 -7.3,5.035c-2.685,0 -8.499,1.729 -13.024,3.873c-4.791,2.269 -11.834,6.708 -12.409,7.82c-0.729,1.411 -1.466,4.334 -1.32,5.236c0.421,2.593 3.337,3.196 8.382,1.735c1.118,-0.324 2.033,-0.557 2.033,-0.518c0,0.039 -0.336,0.613 -0.747,1.275c-2.48,3.998 -0.631,8.119 5.497,12.247c3.998,2.693 7.013,3.803 10.875,4.006c2.825,0.148 5.504,-0.263 8.133,-1.248c0.889,-0.333 1.841,-0.69 2.117,-0.794c0.275,-0.103 -1.581,1.019 -4.125,2.494c-2.544,1.476 -4.772,2.821 -4.952,2.989c-0.26,0.243 0.332,0.34 2.875,0.47c5.415,0.276 5.349,0.284 6.547,-0.743l1.06,-0.907l3.422,0.294c4.371,0.375 7.579,1.037 11.754,2.425c3.037,1.01 3.841,1.163 9.086,1.737c3.839,0.42 6.183,0.795 7.043,1.126c4.177,1.607 8.981,2.354 13.893,2.159c4.935,-0.196 8.764,-0.931 13.876,-2.666c1.227,-0.416 2.263,-0.724 2.302,-0.685c0.039,0.039 -1.588,1.316 -3.617,2.837c-4.318,3.237 -3.102,2.961 -14.666,3.333c-8.569,0.275 -21.393,-0.017 -37.875,-0.865c-19.402,-0.998 -29.162,-1.239 -36.921,-0.912c-12.899,0.544 -15.624,1.062 -23.204,4.41c-15.178,6.704 -27.611,17.676 -36.155,31.908c-7.168,11.939 -11.325,25.346 -12.855,41.465c-0.276,2.901 -2.447,11.49 -4.013,15.875c-1.188,3.327 -2.82,6.353 -4.181,7.754c-1.503,1.547 -2.339,1.845 -3.78,1.347c-1.262,-0.436 -1.997,-1.817 -2.565,-4.821c-1.154,-6.101 1.894,-11.468 9.799,-17.257c0.284,-0.208 -2.081,0.28 -5.486,1.132c-5.125,1.282 -6.15,1.618 -7.127,2.336c-2.416,1.774 -4.374,5.111 -5.268,8.979c-0.481,2.081 -0.54,2.87 -0.421,5.601c0.163,3.728 0.563,5.368 2.053,8.429c2.463,5.06 6.403,8.392 11.929,10.089c2.114,0.649 5.369,1.089 7.309,0.989l1.49,-0.077l-5.853,-4.875l-5.853,-4.875l4.417,-0.068l4.416,-0.068l0.759,-2.494c0.418,-1.372 1.091,-3.591 1.497,-4.932c0.406,-1.341 1.028,-3.675 1.383,-5.187c6.857,-29.23 26.775,-54.192 53.754,-67.361c11.929,-5.824 23.456,-8.973 36.709,-10.031c4.74,-0.378 15.393,-0.173 19.916,0.383c33.557,4.129 62.805,24.659 78.014,54.759c0.903,1.788 1.993,4.094 2.423,5.125c0.429,1.031 0.957,2.293 1.172,2.805l0.391,0.93l-3.635,3.04c-1.999,1.672 -3.664,2.997 -3.7,2.945c-0.036,-0.052 -0.5,-1.22 -1.031,-2.595c-8.218,-21.271 -25.218,-39.523 -46.006,-49.393c-7.781,-3.694 -16.303,-6.388 -24.379,-7.704c-6.012,-0.981 -8.295,-1.153 -15.25,-1.153c-8.504,0 -14.139,0.635 -21.494,2.42c-22.794,5.533 -42.517,19.408 -55.371,38.955c-8.131,12.365 -12.764,25.297 -14.689,41c-0.424,3.463 -0.424,15.537 0,19c0.526,4.296 1.293,8.677 2.098,11.994c8.172,33.668 34.293,59.789 67.962,67.962c7.355,1.785 12.99,2.42 21.494,2.42c6.955,0 9.238,-0.173 15.25,-1.153c9.979,-1.627 21.067,-5.532 29.822,-10.503c22.367,-12.699 38.342,-33.836 44.383,-58.726c1.799,-7.41 2.421,-12.986 2.413,-21.619c-0.007,-7.236 -0.288,-10.604 -1.389,-16.605c-0.263,-1.433 -0.45,-2.632 -0.416,-2.665c0.239,-0.233 7.12,-0.855 9.454,-0.855c2.529,0 8.043,-0.504 9.692,-0.885c0.461,-0.107 0.524,-0.208 0.302,-0.476c-0.228,-0.275 -0.1,-0.369 0.666,-0.487c0.521,-0.08 2.861,-0.435 5.198,-0.788c10.32,-1.558 21.558,-3.544 31.648,-5.593c76.064,-15.446 115.068,-23.734 154.227,-32.774c54.806,-12.651 103.184,-25.549 138.5,-36.925c3.231,-1.041 6.438,-2.062 7.125,-2.269c3.334,-1.002 24.881,-8.529 28.682,-10.019l0.682,-0.267l-0.875,-1.721c-0.481,-0.947 -1.007,-2.385 -1.169,-3.196c-0.162,-0.811 -0.31,-1.503 -0.329,-1.538c-0.019,-0.035 -3.006,1.014 -6.638,2.33c-40.648,14.739 -97.447,30.587 -167.864,46.837c-35.15,8.111 -71.895,15.983 -126.739,27.149c-7.7,1.568 -18.163,3.704 -23.25,4.747c-10.8,2.214 -19.932,3.888 -29.875,5.477c-7.105,1.135 -21.396,3.149 -22.348,3.149c-1.23,0 0.392,-0.643 5.958,-2.363c4.781,-1.477 6.006,-1.946 6.329,-2.422c0.815,-1.203 2.667,-2.687 3.982,-3.19c0.745,-0.285 4.246,-0.972 7.779,-1.526c9.207,-1.444 19.35,-3.257 29.507,-5.274l8.832,-1.754l2.168,-1.882c9.449,-8.203 23.046,-13.372 40.668,-15.459c4.926,-0.584 5.202,-0.606 4.968,-0.397c-0.496,0.44 -24.63,10.966 -32.152,14.024c-0.789,0.32 -1.396,0.621 -1.35,0.668c0.176,0.176 3.964,-0.745 9.013,-2.192c6.082,-1.743 13.463,-3.604 22.272,-5.617c7.041,-1.608 10.291,-2.647 13.359,-4.269c8.161,-4.316 14.222,-11.016 20.778,-22.971c1.131,-2.062 4.112,-7.913 6.624,-13c5.109,-10.348 6.971,-13.773 10.052,-18.491c4.996,-7.653 9.731,-12.78 15.723,-17.027c1.74,-1.234 2.622,-2.069 3.5,-3.315c3.164,-4.491 8.478,-10.079 11.931,-12.547l1.216,-0.869l-8.591,-0.211c-4.725,-0.116 -13.373,-0.226 -19.216,-0.245c-11.602,-0.037 -14.942,0.228 -21.743,1.727c-16.547,3.647 -30.259,13.499 -43.334,31.134c-4.572,6.167 -10.664,10.76 -17.298,13.041c-2.991,1.029 -4.607,1.387 -11.516,2.552c-9.841,1.66 -14.002,3.195 -19.401,7.157c-3.101,2.276 -7.929,7.299 -10.952,11.394c-1.44,1.951 -2.647,3.519 -2.682,3.484c-0.098,-0.098 2.745,-10.823 4.58,-17.283c1.719,-6.051 6.305,-20.085 8.088,-24.75c5.336,-13.967 10.114,-24.029 16.077,-33.856c3.033,-4.999 3.386,-5.446 5.409,-6.867c3.865,-2.715 5.293,-4.828 5.472,-8.1l0.114,-2.072l9.405,-7.163c16.45,-12.528 35.569,-27.547 44.281,-34.785c1.959,-1.627 3.013,-2.119 3.356,-1.564c0.178,0.288 -7.357,15.698 -13.584,27.782c-14.618,28.363 -27.502,50.483 -40.594,69.687c-3.332,4.888 -3.537,5.258 -3.545,6.397c-0.007,1.032 0.099,1.301 0.725,1.84c0.609,0.524 0.916,0.61 1.812,0.509c0.594,-0.067 1.253,-0.266 1.466,-0.442c0.57,-0.473 10.252,-15.042 14.032,-21.115c9.108,-14.633 18.04,-30.348 27.564,-48.5c3.483,-6.638 15.884,-31.473 16.509,-33.062c0.391,-0.994 0.531,-0.998 2.548,-0.083c1.515,0.687 8.482,2.833 8.65,2.665c0.058,-0.058 1.05,-5.514 1.059,-5.827c0.001,-0.031 1.023,0.562 2.271,1.319c1.248,0.757 2.386,1.401 2.529,1.432c0.142,0.031 0.573,-0.672 0.956,-1.561c0.383,-0.889 0.818,-1.657 0.966,-1.707c0.148,-0.049 5.924,1.376 12.837,3.167c71.456,18.517 106.253,26.054 146.068,31.641c19.276,2.704 30.487,3.694 42.25,3.728c7.644,0.022 8.976,-0.139 10.05,-1.213c1.175,-1.175 1.169,-2.58 -0.016,-3.766l-0.841,-0.841l-5.846,0.147c-5.94,0.149 -11.439,-0.067 -21.187,-0.834c-4.21,-0.331 -5.506,-0.357 -6.125,-0.123c-0.674,0.254 -1.293,0.175 -4.41,-0.569c-2.099,-0.501 -6.835,-1.295 -11.25,-1.885c-26.048,-3.483 -53.34,-8.715 -88.25,-16.917c-16.465,-3.869 -58.085,-14.402 -57.433,-14.536c0.439,-0.089 12.762,0.829 61.433,4.579c57.614,4.439 73.47,5.619 78.875,5.872c2.75,0.129 8.375,0.513 12.5,0.855c19.015,1.576 54.89,3.976 73,4.882c57.327,2.869 104.959,0.571 143.125,-6.905c2.544,-0.498 4.702,-0.974 4.797,-1.057c0.094,-0.083 -0.043,-0.77 -0.305,-1.526c-0.262,-0.756 -0.48,-1.978 -0.484,-2.714c-0.006,-1.064 -0.083,-1.311 -0.37,-1.201c-0.199,0.077 -2.421,0.535 -4.937,1.018c-20.503,3.939 -40.531,6.114 -68.576,7.448c-9.018,0.429 -46.741,0.429 -57.5,0c-29.36,-1.17 -70.973,-3.973 -110.951,-7.473c-9.849,-0.862 -13.632,-1.11 -14.125,-0.926c-0.496,0.185 -12.841,-0.686 -46.799,-3.303c-25.369,-1.955 -53.715,-4.12 -62.991,-4.81c-16.866,-1.256 -16.866,-1.256 -17.337,-1.902c-1.259,-1.728 -7.288,-4.962 -11.922,-6.395c-4.856,-1.502 -9.077,-1.94 -24,-2.491c-10.514,-0.388 -13.4,-0.812 -20.7,-3.038c-11.904,-3.63 -21.066,-5.662 -29.175,-6.471c-3.094,-0.308 -10.161,-0.38 -11.895,-0.12c-1.139,0.171 -1.139,0.171 -10.622,-5.815c-9.465,-5.974 -9.485,-5.988 -10.733,-7.743c-3.752,-5.277 -8.631,-9.215 -13.875,-11.201c-1.031,-0.39 -1.897,-0.719 -1.924,-0.731c-0.038,-0.017 2.268,-10.583 2.793,-12.795c0.126,-0.53 0.173,-0.523 3.484,0.562c4.12,1.349 6.436,1.851 8.546,1.851c3.991,0 5.233,-2.096 3.743,-6.318l-0.598,-1.693l1.478,-1.004c0.813,-0.552 1.473,-1.084 1.468,-1.182c-0.005,-0.098 -0.221,-1.19 -0.48,-2.428c-0.258,-1.237 -0.449,-2.27 -0.423,-2.297c0.026,-0.026 1.451,-0.223 3.167,-0.438c1.716,-0.215 3.484,-0.452 3.928,-0.526l0.808,-0.135l-2.978,-5.953l-2.979,-5.953l-0.518,-4.548l-0.518,-4.548l2.563,-3.124c5.064,-6.172 5.172,-6.357 4.18,-7.16c-0.781,-0.633 -3.961,-0.534 -6.282,0.196c-0.299,0.094 -1.404,-0.991 -3.94,-3.867l-3.525,-3.998l0.988,-4.444c0.543,-2.444 0.952,-4.48 0.907,-4.525c-0.49,-0.49 -11.502,-0.697 -15.058,-0.282M321.5,75.671c-1.74,0.179 -5.873,1.135 -7.605,1.757c-8.345,2.998 -14.718,8.918 -18.567,17.248c-0.804,1.74 -2.397,6.075 -2.232,6.075c0.036,0 1.125,-1.199 2.422,-2.665c9.511,-10.749 21.555,-17.633 35.408,-20.236c5.163,-0.97 4.948,-0.867 2.856,-1.373c-3.481,-0.843 -8.646,-1.182 -12.282,-0.806M800.25,86.933c0,0.238 -0.127,2.291 -0.283,4.563c-0.306,4.471 -0.538,5.27 -1.709,5.876c-1.456,0.753 -1.71,0.645 -5.787,-2.457c-5.072,-3.86 -9.724,-5.497 -15.596,-5.489c-3.689,0.005 -5.295,0.254 -14.103,2.192c-7.357,1.618 -10.405,2.101 -14.397,2.281c-2.921,0.132 -4.279,0.286 -4.092,0.466c0.05,0.049 1.273,0.283 2.717,0.52c3.037,0.499 3.846,0.844 4.371,1.858c0.479,0.927 0.479,1.59 0,2.517c-0.508,0.982 -1.202,1.301 -4.798,2.204c-4.845,1.218 -8.158,1.632 -13.072,1.633c-6.516,0.003 -9.507,-0.698 -18.625,-4.362c-6.414,-2.578 -8.907,-3.222 -12.5,-3.226c-5.942,-0.008 -15.189,3.424 -22.639,8.4c-4.191,2.8 -8.923,4.842 -11.219,4.842c-2.039,0 2.833,1.636 6.05,2.031c2.911,0.358 5.366,0.118 11.691,-1.141c2.41,-0.48 5.481,-1.008 6.825,-1.173l2.442,-0.3l-2.95,-1.437c-1.622,-0.79 -2.853,-1.447 -2.736,-1.458c0.117,-0.012 0.898,0.156 1.734,0.372c0.881,0.228 1.877,0.327 2.367,0.235c1.573,-0.295 6.979,-0.156 9.465,0.244c1.358,0.218 4.663,0.893 7.345,1.5c9.505,2.15 10.202,2.243 16.875,2.243c5.156,0 6.409,-0.078 8.904,-0.554c3.792,-0.724 8.212,-2.007 11.889,-3.45c9.672,-3.798 14.703,-4.808 22.618,-4.538c4.673,0.16 7.735,0.71 11.464,2.061c2.107,0.763 6.865,3.084 6.687,3.262c-0.063,0.064 -1.172,-0.082 -2.464,-0.324c-3.329,-0.623 -13.279,-0.619 -16.848,0.006c-4.412,0.773 -8.082,1.676 -15.601,3.836c-15.604,4.482 -20.404,5.281 -29.998,4.989c-2.971,-0.09 -5.885,-0.23 -6.476,-0.311l-1.075,-0.147l0.512,0.84c0.636,1.044 0.649,1.866 0.043,2.86c-0.821,1.346 -1.711,1.526 -4.497,0.908c-4.755,-1.055 -5.871,-1.178 -10.531,-1.162c-4.308,0.015 -4.779,0.064 -6.875,0.704c-3.363,1.028 -6.146,2.629 -10.803,6.215c-8.25,6.353 -11.61,8.133 -17.889,9.48c-2.122,0.455 -3.369,0.549 -7.308,0.552c-5.197,0.003 -7.861,-0.266 -12.919,-1.308l-3.331,-0.686l-2.426,2.309c-2.526,2.404 -4.309,3.725 -7.408,5.492c-1.089,0.621 -1.717,1.117 -1.547,1.222c0.654,0.404 6.279,0.421 10.332,0.032c2.311,-0.222 5.686,-0.409 7.5,-0.415c2.802,-0.01 3.193,-0.057 2.596,-0.312c-0.591,-0.254 -0.115,-0.303 3,-0.31c8.447,-0.018 14.233,-2.379 24.577,-10.028c9.306,-6.881 13.747,-8.739 20.75,-8.683c3.863,0.031 5.636,0.361 10.25,1.909c3.125,1.048 3.125,1.048 8,1.04c4.487,-0.008 5.174,-0.071 8.625,-0.794c4.736,-0.993 10.202,-2.622 15.804,-4.71c2.406,-0.897 4.421,-1.584 4.477,-1.528c0.179,0.18 -3.71,3.422 -5.657,4.715c-4.983,3.312 -11.172,5.369 -19.024,6.323c-1.706,0.208 -6.251,0.55 -10.101,0.762c-11.909,0.654 -14.811,1.173 -18.125,3.246c-11.165,6.98 -22.019,10.432 -31.713,10.087l-3.036,-0.108l1.937,0.786c2.375,0.963 4.137,1.854 6.478,3.275c1.969,1.195 4.151,2.045 7.209,2.809c9.447,2.359 18.447,0.603 27.211,-5.307c2.57,-1.734 3.196,-1.915 4.423,-1.28c1.402,0.725 1.853,2.4 1.016,3.772c-1.182,1.939 -7.743,5.956 -12.399,7.592c-6.468,2.273 -8.924,2.529 -26.5,2.757c-16,0.209 -16.788,0.273 -20.822,1.701c-3.347,1.185 -5.45,2.685 -8.178,5.836c-0.915,1.057 -1.238,1.232 -3.794,2.054c-3.264,1.05 -5.956,1.557 -9.586,1.808l-2.614,0.18l1.122,0.478c2.185,0.93 5.048,1.473 8.534,1.618c5.507,0.229 10.68,-0.625 17.869,-2.952c2.08,-0.673 3.97,-1.224 4.2,-1.224c1.218,0 2.644,1.476 2.644,2.738c0,0.61 0.057,0.615 1.642,0.153c2.327,-0.679 6.743,-1.411 14.483,-2.4c8.307,-1.061 13.315,-1.9 17.146,-2.871c9.361,-2.372 17.112,-6.29 23.91,-12.084c2.073,-1.767 2.049,-1.601 -0.271,1.84c-2.076,3.079 -7.092,8.072 -10.148,10.101c-8.028,5.329 -15.361,7.284 -33.388,8.899c-11.095,0.994 -14.493,1.532 -19.25,3.051c-3.122,0.996 -6.37,2.589 -8.343,4.091c-1.344,1.022 -1.344,1.022 -0.766,0.19c0.318,-0.457 0.901,-1.209 1.297,-1.671c0.395,-0.461 0.684,-0.87 0.641,-0.908c-0.043,-0.038 -1.413,0.37 -3.045,0.908c-7.131,2.348 -17.18,3.941 -25.033,3.971c-2.946,0.011 -3.014,-0.113 1.375,2.482c7.617,4.503 12.335,6.159 18.335,6.436c8.188,0.379 17.577,-2.609 29.152,-9.276c3.01,-1.734 3.58,-1.886 4.771,-1.269c1.315,0.68 1.819,2.263 1.138,3.579c-0.777,1.503 -9.39,8.643 -14.594,12.097c-1.322,0.878 -1.322,0.878 -0.531,1.036c0.435,0.087 1.457,0.158 2.271,0.158c1.408,0 1.552,-0.06 2.979,-1.247c5.367,-4.467 13.229,-8.234 22.473,-10.769c4.147,-1.137 9.612,-2.324 10.041,-2.18c0.608,0.203 -14.827,9.034 -23.535,13.466c-1.687,0.859 -2.447,1.361 -2.125,1.406c1.028,0.144 20.711,1.33 24.677,1.487l4.124,0.162l3.627,-6.1c1.995,-3.355 5.686,-9.644 8.202,-13.975c9.385,-16.155 15.41,-25.29 22.099,-33.5c14.329,-17.589 31.299,-28.629 51.647,-33.598c3.859,-0.942 9.818,-2.023 12.5,-2.266l1.625,-0.147l-2.408,0.749c-16.558,5.15 -30.74,15.251 -45.055,32.091c-6.179,7.268 -11.278,14.27 -22.157,30.422c-8.857,13.151 -11.421,16.839 -15.554,22.371c-2.061,2.758 -3.069,4.304 -2.875,4.407c0.164,0.088 3.505,0.235 7.424,0.328l7.125,0.169l1.471,-3.7c12.444,-31.3 30.063,-52.483 56.408,-67.818c3.842,-2.236 11.509,-6.217 10.996,-5.71c-0.206,0.204 -1.72,1.486 -3.364,2.849c-17.029,14.117 -30.569,30.042 -38.663,45.471c-1.674,3.191 -4.019,8.376 -3.918,8.663c0.038,0.108 3.726,-2.602 8.194,-6.022c4.469,-3.42 8.155,-6.188 8.191,-6.152c0.303,0.303 -4.739,7.947 -7.598,11.517c-4.157,5.191 -13.534,14.233 -19.981,19.268c-1.161,0.907 -2.111,1.713 -2.111,1.791c0,0.312 33.749,-0.404 38.908,-0.825l1.783,-0.145l0.165,-1.294c0.846,-6.626 3.851,-17.356 7.667,-27.378c1.661,-4.362 2.202,-5.283 0.967,-1.646c-3.074,9.052 -4.986,19.654 -4.989,27.668l-0.001,2.438l1.063,-0.005c0.585,-0.003 3.2,-0.17 5.813,-0.371c2.612,-0.201 5.003,-0.368 5.313,-0.37c0.562,-0.004 0.563,-0.007 0.563,-4.441c0.001,-9.228 1.124,-18.207 3.274,-26.187c0.991,-3.679 1.182,-4.106 2.081,-4.654c0.933,-0.569 1.68,-0.595 2.65,-0.094c0.876,0.453 1.029,0.721 2.027,3.55c2.375,6.733 6.026,10.916 11.572,13.257c4.178,1.764 8.956,2.395 15.287,2.02c3.372,-0.2 3.462,-0.192 4.463,0.402c1.396,0.828 5.295,3.987 8.049,6.519c2.618,2.408 2.57,2.401 5.003,0.736c1.882,-1.288 3.528,-1.71 6.093,-1.561c3.376,0.196 6.271,2.157 7.876,5.338c0.692,1.371 0.75,1.69 0.75,4.121c0,2.368 -0.068,2.766 -0.668,3.923c-0.789,1.521 -0.896,1.387 2.223,2.78c5.132,2.292 10.512,3.801 15.05,4.221l2.052,0.19l-0.892,1.041c-1.295,1.511 -2.853,2.189 -5.013,2.181c-1.752,-0.006 -1.752,-0.006 2.623,1.064c2.406,0.589 4.56,1.075 4.785,1.08c0.69,0.017 4.354,-4.077 5.194,-5.803c1.891,-3.886 1.995,-8.159 0.314,-12.96c-0.33,-0.942 -5.298,-8.611 -15.235,-23.515c-8.111,-12.164 -14.914,-22.448 -15.119,-22.852c-0.205,-0.405 -0.511,-1.354 -0.681,-2.11c-1.187,-5.29 -3.389,-11.612 -5.4,-15.505c-1.284,-2.486 -3.485,-5.745 -3.88,-5.745c-0.142,0 -0.199,-0.096 -0.126,-0.214c0.191,-0.309 -3.461,-3.769 -5.254,-4.977c-1.848,-1.245 -2.024,-1.653 -2.185,-5.059c-0.186,-3.924 -1.239,-6.452 -3.869,-9.293c-1.555,-1.68 -3.427,-3.169 -5.693,-4.531c-1.224,-0.735 -2.13,-1.657 -4.6,-4.675c-1.692,-2.068 -3.118,-3.717 -3.171,-3.665c-0.052,0.052 0.38,2.005 0.96,4.339c0.964,3.885 1.025,4.315 0.714,5.064c-0.615,1.485 -2.317,2.132 -3.704,1.408c-0.371,-0.194 -4.656,-4.525 -9.523,-9.625c-4.866,-5.1 -8.888,-9.273 -8.937,-9.273c-0.049,0 -0.09,0.195 -0.09,0.433M343.5,91.166c-7.124,1.118 -15.63,4.018 -26.635,9.082c-5.663,2.606 -7.375,3.475 -6.865,3.486c0.206,0.005 2.505,-0.384 5.108,-0.863c2.603,-0.48 4.769,-0.872 4.813,-0.872c0.044,0 0.079,2.019 0.079,4.487v4.487l3,2.526c1.65,1.389 3.002,2.379 3.003,2.201c0.002,-0.179 0.223,-3.299 0.492,-6.934c0.334,-4.503 0.591,-6.702 0.81,-6.902c0.176,-0.161 3.976,-2.519 8.445,-5.238c4.469,-2.719 8.347,-5.098 8.618,-5.285c0.509,-0.352 0.399,-0.374 -0.868,-0.175M335.565,102.951c-2.921,1.058 -5.31,1.98 -5.31,2.049c0,0.115 6.712,2.644 7.444,2.804c0.191,0.042 0.633,-0.645 1.081,-1.679c1.51,-3.487 2.197,-5.125 2.147,-5.112c-0.028,0.007 -2.441,0.879 -5.361,1.938M805.738,103.341c2.117,6.264 5.57,10.689 10.049,12.882c1.789,0.876 4.908,1.915 5.117,1.706c0.037,-0.037 -0.742,-1.272 -1.731,-2.745c-2.054,-3.06 -4.952,-6.431 -7.502,-8.729c-2.153,-1.939 -6.202,-5.204 -6.454,-5.204c-0.102,0 0.133,0.941 0.521,2.091M315.75,109.563c0,0.172 -0.322,0.987 -0.714,1.813c-1.619,3.401 -5.562,5.761 -10.842,6.49l-1.181,0.163l3.011,6.017c3.01,6.017 3.01,6.017 6.404,9.875c1.867,2.122 3.477,3.767 3.58,3.656c0.103,-0.111 1.266,-4.106 2.586,-8.876l2.4,-8.674l-2.434,-5.386c-2.215,-4.903 -2.808,-5.975 -2.809,-5.078M328.128,113.313c0.515,5.901 2.738,10.211 6.739,13.066c1.577,1.125 4.253,2.457 4.664,2.32c0.614,-0.205 -10.705,-17.448 -11.454,-17.448c-0.071,0 -0.048,0.928 0.051,2.063M927.625,118.404c2.511,2.367 6.82,4.727 10.881,5.962l2.119,0.644l-6.75,-0.106c-10.672,-0.168 -19.46,-1.717 -27.006,-4.76c-1.213,-0.489 -2.249,-0.846 -2.302,-0.794c-0.053,0.053 0.698,0.75 1.67,1.549c5.835,4.801 11.612,7.862 17.825,9.448c2.747,0.701 2.596,0.763 -2.811,1.157c-13.068,0.951 -25.21,-0.638 -33.826,-4.427c-1.083,-0.476 -2.019,-0.815 -2.081,-0.753c-0.175,0.175 4.268,4.293 6.926,6.421c5.264,4.213 11.262,7.591 17.356,9.772l1.25,0.448l-2.25,0.054c-6.321,0.153 -11.607,-0.142 -18.551,-1.037c-3.901,-0.502 -12.457,-1.963 -15.172,-2.59c-0.838,-0.194 -1.556,-0.32 -1.594,-0.281c-0.039,0.039 0.639,0.733 1.505,1.543c3.306,3.089 8.045,6.28 13.088,8.813l2.975,1.494l10.75,1.763c14.88,2.44 14.551,2.402 20.75,2.389l5.5,-0.012l4,-1.524c2.2,-0.838 5.237,-1.886 6.75,-2.328c1.513,-0.442 3.241,-1.072 3.842,-1.4c0.639,-0.349 0.963,-0.441 0.782,-0.222c-0.384,0.463 -0.223,0.463 1.501,-0.004c2.044,-0.553 8.211,-1.559 11.612,-1.895c3.294,-0.325 13.371,-0.186 14.352,0.198c0.484,0.189 0.217,0.286 -1.5,0.545c-3.1,0.467 -9.847,1.869 -13.964,2.901c-20.146,5.052 -38.825,12.961 -58.516,24.778c-2.828,1.697 -5.33,3.294 -5.561,3.548c-0.231,0.255 -1.354,1.982 -2.497,3.838l-2.078,3.375l1.591,2.358c2.113,3.131 2.66,4.234 3.411,6.881c2.115,7.459 1.035,14.21 -3.087,19.296c-0.828,1.022 -1.161,1.61 -0.955,1.686c2.144,0.792 31.394,6.661 41.692,8.364c1.719,0.284 3.425,0.578 3.792,0.652c0.638,0.129 0.679,0.073 0.953,-1.318c1.584,-8.049 5.002,-17.557 8.7,-24.203c4.949,-8.893 12.388,-16.882 19.782,-21.245c0.433,-0.255 0.428,-0.248 -1.731,2.995c-5.987,8.994 -12.082,20.358 -16.845,31.408c-2.3,5.335 -5.23,12.972 -5.047,13.155c0.143,0.143 8.983,1.435 11.646,1.702l1.625,0.163l0.471,-1.838c1.723,-6.723 5.933,-17.872 9.291,-24.601l2.115,-4.238l-0.106,1.75c-0.165,2.716 0.287,8.287 0.851,10.5c1.5,5.875 4.522,9.047 10.003,10.499c3.523,0.933 10.791,0.772 17.587,-0.39l2.712,-0.463l4.846,4.382l4.846,4.382l2.185,-0.667c1.813,-0.553 2.415,-0.877 3.538,-1.903c1.712,-1.565 2.791,-2.112 4.875,-2.476c1.825,-0.318 4.382,-0.025 5.69,0.651c1.044,0.54 1.066,0.463 0.222,-0.764c-0.426,-0.619 -0.68,-1.125 -0.566,-1.125c0.115,0 2.108,0.734 4.429,1.632c2.322,0.897 4.311,1.6 4.42,1.563c0.11,-0.038 -1.989,-3.05 -4.664,-6.694c-2.674,-3.644 -4.864,-6.709 -4.866,-6.812c-0.002,-0.103 0.137,-0.19 0.308,-0.192c0.172,-0.003 3.069,-0.45 6.438,-0.993l6.125,-0.988l0.57,0.681c1.127,1.347 6.523,9.491 8.154,12.306c2.373,4.096 3.117,6.806 1.938,7.063c-0.698,0.153 -2.082,-0.317 -3.942,-1.337c-0.98,-0.537 -2.125,-0.976 -2.545,-0.976c-1.001,0 -1.706,0.899 -1.912,2.442c-0.167,1.241 0.465,6.814 0.854,7.541c0.124,0.233 2.306,1.877 4.849,3.655c2.543,1.778 4.586,3.269 4.541,3.314c-0.096,0.096 -11.573,-3.409 -12.134,-3.706c-0.208,-0.11 -1.783,-2.287 -3.5,-4.838c-1.717,-2.551 -3.204,-4.643 -3.304,-4.648c-0.1,-0.006 -0.116,0.317 -0.036,0.716c0.249,1.247 -0.382,4.134 -1.177,5.389c-0.402,0.633 -0.73,1.255 -0.73,1.382c0,0.32 3.141,2.991 5.011,4.26c3.259,2.213 8.06,4.016 12.361,4.642l0.997,0.145l-0.747,0.313c-3.51,1.472 -7.777,1.243 -10.952,-0.589c-2.356,-1.358 -5.526,-4.593 -7.034,-7.175l-0.455,-0.78l-1.385,0.97c-1.342,0.94 -2.121,1.239 -4.124,1.581l-0.953,0.163l0.799,1.423c2.316,4.125 5.803,8.003 8.118,9.027c2.281,1.009 4.921,0.554 6.908,-1.19c0.885,-0.777 0.885,-0.777 2.733,-0.386c1.232,0.26 2.641,0.355 4.224,0.283c3.302,-0.149 4.918,-0.804 6.879,-2.789c1.831,-1.853 2.726,-3.636 3.593,-7.158c0.593,-2.406 0.763,-2.774 1.827,-3.958c3.282,-3.648 2.867,-8.088 -1.308,-14.005c-0.717,-1.017 -2.117,-2.704 -3.111,-3.75c-1.472,-1.549 -3.572,-4.691 -11.322,-16.937c-9.313,-14.716 -9.529,-15.087 -10.167,-17.43c-2.637,-9.681 -5.759,-15.333 -11.784,-21.336c-2.712,-2.702 -3.535,-3.668 -3.439,-4.036c0.099,-0.378 -0.057,-0.54 -0.708,-0.74c-2.12,-0.651 -6.946,-0.798 -9.718,-0.296c-3.943,0.715 -8.904,2.802 -12.651,5.321l-2.034,1.368l-2.453,-2.462c-1.349,-1.354 -2.403,-2.51 -2.341,-2.568c0.062,-0.058 2.025,-0.726 4.362,-1.483c11.444,-3.708 20.322,-4.378 25.178,-1.901c1.221,0.623 1.297,0.457 1.144,-2.473c-0.202,-3.871 -1.803,-7.319 -5.248,-11.304c-1.01,-1.169 -2.378,-2.463 -3.04,-2.875c-4.029,-2.512 -5.183,-3.369 -7.308,-5.425c-2.822,-2.73 -4.566,-4.956 -6.713,-8.564l-1.595,-2.682l-0.145,1.336c-0.133,1.222 -0.896,11.63 -0.896,12.221c0,0.14 -4.5,-3.802 -10,-8.76c-5.5,-4.958 -10,-8.974 -10,-8.924c0,0.124 1.712,8.671 1.874,9.354c0.114,0.48 -0.161,0.369 -2.059,-0.833c-7.107,-4.5 -13.737,-6.655 -24.94,-8.104c-4.662,-0.603 -9.078,-1.456 -12.25,-2.367c-1.237,-0.355 -2.475,-0.703 -2.75,-0.773c-0.318,-0.081 -0.044,0.302 0.75,1.051M828.218,120.867c-4.08,1.038 -7.922,3.997 -11.376,8.758c-1.584,2.184 -2.812,4.29 -2.329,3.996c0.2,-0.121 1.095,-0.714 1.988,-1.316c3.506,-2.362 8.654,-4.537 13.228,-5.589c3.197,-0.735 9.357,-0.905 12.857,-0.355c1.49,0.234 2.762,0.374 2.825,0.311c0.2,-0.2 -3.457,-2.728 -5.535,-3.826c-1.1,-0.581 -2.731,-1.299 -3.625,-1.596c-2.109,-0.7 -6.052,-0.889 -8.033,-0.385M273,128.155c-2.541,0.232 -8.327,1.179 -11.327,1.854c-8.67,1.952 -18.106,5.312 -38.923,13.86c-16.589,6.812 -28.418,9.812 -43,10.906c-5.242,0.393 -17.963,0.14 -25.75,-0.513c-3.369,-0.282 -8.375,-0.703 -11.125,-0.934c-7.024,-0.59 -19.235,-0.588 -24.125,0.005c-5.276,0.64 -12.616,2.205 -15.69,3.345c-0.317,0.118 2.352,0.167 6.091,0.111c9.718,-0.144 17.201,0.387 25.85,1.834c5.571,0.932 20.963,3.059 27.113,3.747c17.284,1.932 28.253,1.349 42.285,-2.248c10.825,-2.775 21.864,-7.063 42.477,-16.501c13.842,-6.338 25.448,-9.834 36.192,-10.903c2.941,-0.293 2.941,-0.293 4.972,-1.808c2.354,-1.756 2.468,-1.611 -1.788,-2.3c-2.296,-0.372 -10.914,-0.668 -13.25,-0.456M833.5,130.987c-3.989,0.847 -9.37,3.192 -13.93,6.068l-1.555,0.981l2.992,3.973l2.992,3.974l5.001,-1.741c2.75,-0.958 7.251,-2.525 10.001,-3.483l5,-1.741l0.395,0.929c0.217,0.511 0.731,1.766 1.141,2.789c2.672,6.662 7.967,15.59 12.539,21.14c1.905,2.312 8.025,8.505 7.536,7.625c-0.115,-0.206 -1.442,-2.344 -2.95,-4.75c-7.216,-11.516 -13.384,-23.409 -16.66,-32.125c-0.822,-2.187 -1.045,-2.553 -1.783,-2.922c-2.431,-1.217 -6.942,-1.519 -10.718,-0.716M910.75,135.26c1.33,1.072 5.484,3.718 7.75,4.937c9.972,5.362 20.156,6.334 29.125,2.778c2.806,-1.112 4.682,-2.084 3.625,-1.877c-0.344,0.067 -2.706,0.256 -5.25,0.418c-12.66,0.81 -24.335,-1.097 -33.123,-5.41c-1.513,-0.743 -2.471,-1.124 -2.127,-0.847M974.75,138.78c0,0.073 0.269,0.8 0.599,1.614c0.329,0.814 0.724,2.293 0.876,3.287c1.051,6.836 5.087,10.341 11.871,10.31l1.779,-0.008l-1.634,-0.818c-4.658,-2.332 -9.021,-6.721 -12.208,-12.28c-0.706,-1.232 -1.284,-2.179 -1.284,-2.106M98.375,141.025c-12.666,1.321 -21.481,7.447 -27.74,19.277c-2.401,4.539 -3.951,8.744 -8.64,23.448c-1.98,6.208 -3.55,10.363 -5.032,13.319c-1.123,2.238 -1.271,2.172 2.287,1.012c3.351,-1.093 6.297,-3.031 8.543,-5.621c2.054,-2.368 2.651,-3.351 5.525,-9.095c11.716,-23.417 21.606,-31.913 40.127,-34.474c7.864,-1.087 17.421,-1.009 41.679,0.34c7.012,0.39 12.786,0.677 12.83,0.639c0.358,-0.315 -19.434,-4.038 -28.455,-5.352c-20.481,-2.985 -34.538,-4.179 -41.125,-3.491M294.125,142.587c-4.231,1.405 -7.364,4.863 -9.358,10.326l-0.736,2.016l3.047,-1.564c9.275,-4.761 17.813,-6.102 26.146,-4.107c1.155,0.276 2.132,0.47 2.171,0.43c0.163,-0.163 -4.214,-2.895 -6.77,-4.226c-4.391,-2.284 -6.894,-3.03 -10.5,-3.127c-2.027,-0.055 -3.324,0.027 -4,0.251M835.125,143.835c-1.17,0.387 -2.472,1.037 -3.435,1.714l-0.685,0.482l3.395,3.86c1.867,2.123 3.415,3.86 3.44,3.86c0.024,0 0.003,-0.831 -0.049,-1.845c-0.125,-2.466 0.36,-3.529 1.925,-4.221c0.928,-0.41 1.447,-0.472 2.924,-0.347c0.988,0.083 2.091,0.264 2.452,0.401c1.088,0.413 0.764,-0.131 -0.906,-1.521c-2.196,-1.829 -3.861,-2.538 -6.183,-2.635c-1.106,-0.046 -2.292,0.058 -2.88,0.253M809.14,148.375c0.832,17.56 7.319,27.93 20,31.969c3.339,1.064 8.127,1.79 7.747,1.175c-0.078,-0.127 -1.407,-1.064 -2.952,-2.082c-12.57,-8.281 -20.62,-18.838 -24.322,-31.896l-0.614,-2.167l0.142,3M879.5,151.632c-3.851,0.436 -7.324,1.001 -10.5,1.711c-2.884,0.644 -2.911,0.611 1.067,1.271c4.689,0.778 9.635,2.477 14.963,5.142c1.873,0.937 3.955,2.046 4.625,2.465l1.22,0.762l-2.5,-0.147c-1.375,-0.081 -4.131,-0.019 -6.125,0.137c-3.716,0.291 -9.977,1.206 -10.312,1.507c-0.103,0.093 0.572,1.287 1.5,2.655l1.687,2.486l2.875,1.02c4.263,1.513 9.304,4.039 12.286,6.156c0.342,0.243 0.784,0.017 2.625,-1.339c7.05,-5.194 14.561,-10.001 22.277,-14.259l1.564,-0.863l-3.629,-0.295c-7.828,-0.636 -14.531,-2.65 -23.515,-7.064c-3.437,-1.689 -3.56,-1.727 -5.375,-1.7c-1.022,0.015 -3.152,0.174 -4.733,0.353M831.795,155.25c3.138,5.147 16.858,27.207 17.065,27.436c0.217,0.24 0.724,-0.135 2.24,-1.661l1.96,-1.971l-10.187,-11.589c-5.603,-6.375 -10.473,-11.871 -10.823,-12.215l-0.636,-0.625l0.381,0.625M969,156.87c-10.34,3.316 -17.27,6.036 -24.875,9.764c-19.288,9.456 -35.315,23.082 -51.153,43.491c-1.174,1.512 -2.226,2.906 -2.339,3.097c-0.113,0.191 1.811,-1.392 4.275,-3.518c23.401,-20.185 43.584,-31.784 60.151,-34.568c0.836,-0.141 1.922,-1.195 10.342,-10.033c5.174,-5.432 9.367,-9.912 9.316,-9.956c-0.051,-0.044 -2.624,0.732 -5.717,1.724M230.875,156.539c-0.55,0.426 -2.912,2.039 -5.25,3.584c-13.404,8.857 -27.238,14.625 -41,17.094c-10.639,1.908 -22.096,1.872 -33.05,-0.104c-5.012,-0.904 -5.107,-0.915 -3.325,-0.375c2.335,0.708 8.079,1.896 12,2.483c10.039,1.504 20.775,1.34 29.999,-0.456c14.216,-2.768 28.796,-10.463 39.801,-21.006c2.205,-2.112 2.456,-2.482 0.826,-1.219M265.787,159.966c-4.46,14.154 -12.861,26.655 -24.099,35.858c-1.34,1.098 -2.437,2.083 -2.437,2.189c0,0.328 1.512,1.485 2.784,2.129c3.088,1.565 8.576,1.775 13.466,0.516c1.306,-0.336 4.005,-0.908 5.996,-1.271c18.578,-3.384 31.764,-10.28 39.624,-20.723l1.422,-1.889l1.417,0.644c2.561,1.165 6.616,2.508 9.666,3.202c9.22,2.097 12.743,3.207 23.25,7.318c3.163,1.237 6.953,2.654 8.423,3.148c12.836,4.313 25.026,5.131 41.077,2.757c4.168,-0.617 12.622,-2.258 12.861,-2.497c0.067,-0.067 -1.394,-0.032 -3.245,0.078c-5.147,0.305 -16.992,0.224 -20.241,-0.138c-10.505,-1.171 -16.475,-2.849 -25.5,-7.163c-9.498,-4.541 -14.069,-6.071 -32.034,-10.72c-16.406,-4.246 -23.57,-6.554 -29.267,-9.429c-0.789,-0.399 -1.502,-0.725 -1.584,-0.725c-0.368,0 2.218,3.316 4.242,5.44c2.399,2.518 5.647,5.083 8.612,6.801l1.845,1.069l-2.095,1.225c-3.415,1.996 -13.578,7.01 -17.324,8.547c-9.025,3.703 -17.63,5.959 -25.396,6.658c-3.228,0.29 -6.655,0.333 -8.066,0.099c-0.941,-0.156 -0.941,-0.156 1.375,-1.65c7.056,-4.554 12.097,-13.064 14.687,-24.795c0.81,-3.667 1.587,-8.443 1.462,-8.982c-0.046,-0.195 -0.459,0.842 -0.921,2.304M271.074,173.397c-2.051,11.478 -2.051,11.478 -1.5,11.952c1.827,1.572 5.637,2.307 8.64,1.668c2.013,-0.428 6.041,-2.487 8.628,-4.409c2.136,-1.587 8.908,-7.965 8.908,-8.389c0,-0.114 -0.293,-0.095 -0.652,0.041c-1.175,0.447 -6.678,1.461 -8.848,1.631c-3.871,0.303 -7.613,-0.69 -9.785,-2.596c-0.992,-0.871 -2.258,-3.092 -2.734,-4.796c-0.173,-0.619 -0.38,-2.352 -0.46,-3.853l-0.146,-2.728l-2.051,11.478M1001.109,165.93c-3.077,1.062 -7.561,3.932 -10.694,6.843l-1.29,1.198l4,3.992l4,3.991l5.375,-2.452c2.956,-1.349 5.443,-2.41 5.525,-2.36c0.083,0.051 3.623,4.871 7.868,10.712c4.245,5.841 7.745,10.593 7.778,10.559c0.075,-0.075 -12.467,-30.915 -12.751,-31.354c-0.113,-0.174 -0.788,-0.618 -1.5,-0.986c-1.098,-0.567 -1.675,-0.681 -3.795,-0.754c-2.216,-0.075 -2.729,-0.006 -4.516,0.611M345.125,168.005c0.275,0.307 1.288,1.201 2.25,1.987c14.03,11.455 36.123,16.677 67.875,16.043l3.625,-0.072l-2.875,-0.987c-7.006,-2.406 -14.683,-3.85 -29.125,-5.478c-4.95,-0.558 -10.462,-1.236 -12.25,-1.506c-11.901,-1.8 -20.514,-4.66 -27.982,-9.291c-1.202,-0.745 -1.816,-1.026 -1.518,-0.694M857.919,178.617l-2.918,4.379l2.287,3.189c3.387,4.722 13.303,17.564 13.564,17.564c0.035,0 -0.095,-0.76 -0.289,-1.687c-0.483,-2.311 -0.314,-4.136 0.459,-4.964c1.012,-1.084 2.565,-0.784 6.624,1.281c3.896,1.982 4.281,1.963 3.296,-0.171c-0.799,-1.731 -2.916,-4.573 -7.321,-9.834c-4.243,-5.067 -12.135,-13.928 -12.514,-14.051c-0.148,-0.048 -1.582,1.884 -3.187,4.293M200.75,178.049c-8.177,5.079 -16.891,8.578 -26.065,10.465c-4.739,0.975 -10.032,1.61 -19.672,2.361c-14.157,1.102 -19.668,1.939 -27.488,4.175c-3.447,0.986 -11.718,4.078 -15.693,5.869c-16.868,7.599 -29.923,21.137 -30.757,31.894c-0.082,1.066 -0.094,1.938 -0.025,1.938c0.069,0 1.068,-1.097 2.219,-2.437c3.009,-3.504 8.682,-9.257 11.709,-11.875c15.805,-13.671 33.131,-20.298 63.896,-24.44c19.757,-2.66 32.643,-7.546 41.019,-15.554c2.025,-1.936 4.095,-4.208 3.814,-4.186c-0.046,0.004 -1.377,0.81 -2.958,1.792M978.914,180.123l-1.913,2.873l14.166,19.565c7.791,10.761 14.375,19.8 14.63,20.087c0.405,0.456 2.203,1.233 2.203,0.952c0,-0.057 -5.408,-9.565 -12.017,-21.13c-11.157,-19.521 -14.542,-25.22 -14.982,-25.22c-0.096,0 -1.035,1.293 -2.087,2.873M1004.5,182.924c-0.206,0.074 -0.86,0.343 -1.452,0.597l-1.077,0.463l2.8,3.258c1.54,1.792 2.842,3.258 2.893,3.258c0.051,0 -0.305,-0.787 -0.789,-1.75c-0.485,-0.963 -0.791,-1.75 -0.68,-1.75c0.306,0 6.064,0.732 7.02,0.892l0.84,0.141l-0.839,-1.168c-1.933,-2.691 -4.324,-4.122 -6.841,-4.093c-0.825,0.009 -1.669,0.078 -1.875,0.152M437.258,186.039c3.886,3.791 12.493,11.742 12.493,11.543c0.001,-0.4 -3.576,-9.21 -3.849,-9.48c-0.218,-0.215 -8.533,-3.32 -10.151,-3.79c-0.206,-0.06 0.472,0.717 1.507,1.727M970.12,186.25c1.005,13.47 3.887,20.823 9.69,24.724c3.087,2.075 8.114,2.87 12.906,2.042c0.05,-0.009 -0.598,-0.476 -1.44,-1.038c-1.823,-1.218 -5.46,-5.045 -8.41,-8.852c-2.211,-2.853 -8.437,-11.986 -10.994,-16.125c-0.807,-1.306 -1.567,-2.488 -1.688,-2.625c-0.13,-0.146 -0.156,0.632 -0.063,1.875M318.841,188.42c-1.269,3.676 -2.495,5.729 -4.841,8.101c-2.862,2.895 -6.32,4.554 -10.945,5.254l-2.07,0.313l-1.422,2.879c-3.993,8.088 -9.35,13.91 -15.767,17.136l-1.829,0.919l0.15,1.301c0.121,1.052 1.883,20.267 1.883,20.537c0,0.042 1.603,1.37 3.563,2.951c3.583,2.891 8.958,7.731 11.35,10.222c1.175,1.224 1.584,2.022 4.712,9.19l3.424,7.849l-7.462,7.488l-7.462,7.488l2.75,-1.678c6.451,-3.936 8.748,-5.841 22.75,-18.865c17.774,-16.532 23.578,-21.485 31.087,-26.533c8.239,-5.538 14.522,-7.453 18.857,-5.749l1.445,0.568l4.555,-3.448c14.426,-10.919 26.736,-20.473 38.748,-30.072l8.942,-7.146l-2.317,-0.203c-2.785,-0.245 -14.827,-0.042 -19.192,0.323c-7.864,0.657 -14.063,1.475 -19.875,2.62c-2.382,0.469 -4.452,0.682 -7.75,0.797c-8.361,0.291 -15.723,-0.901 -24.375,-3.948c-12.115,-4.266 -17.03,-5.798 -24.75,-7.712c-1.719,-0.426 -3.322,-0.834 -3.564,-0.906c-0.279,-0.083 -0.496,0.034 -0.595,0.324M996.299,190.5c3.174,5.684 5.751,9.591 12.762,19.351l8.064,11.226l1.572,0.579l1.572,0.579l-3.129,-4.591c-3.548,-5.206 -3.546,-4.63 -0.015,-5.145c2.792,-0.407 2.785,-0.404 2.221,-1.04c-0.259,-0.292 -5.028,-4.751 -10.596,-9.907c-5.569,-5.156 -10.789,-10.005 -11.602,-10.775l-1.477,-1.4l0.628,1.125M298.875,191.647c-9.333,7.391 -21.058,12.66 -33.089,14.87c-1.439,0.264 -2.658,0.522 -2.708,0.573c-0.143,0.143 2.797,2.8 4.058,3.668c5.938,4.085 13.155,3.924 21.795,-0.487c1.07,-0.546 2.395,-1.28 2.945,-1.631l1,-0.638l-1,0.133c-2.084,0.277 -14.433,1.616 -14.832,1.608c-0.23,-0.005 0.707,-0.38 2.082,-0.835c5.699,-1.884 9.568,-4.32 14.128,-8.894c1.721,-1.726 3.858,-4.181 4.75,-5.456c1.615,-2.309 2.877,-4.312 2.71,-4.301c-0.049,0.003 -0.876,0.629 -1.838,1.391M849.125,194.791c-0.797,0.44 -1.889,1.526 -2.272,2.259c-0.422,0.808 -0.465,3.015 -0.072,3.779c0.874,1.7 2.407,2.671 4.22,2.671c1.44,0 2.326,-0.382 3.282,-1.415c0.977,-1.056 1.218,-1.666 1.218,-3.085c0,-1.793 -0.926,-3.299 -2.55,-4.147c-0.798,-0.417 -3.114,-0.454 -3.825,-0.062M241.5,204.352c0,0.124 5.259,4.113 7.5,5.689c3.175,2.233 7.176,4.571 10.875,6.356c6.269,3.024 10.671,4.26 16,4.492l3,0.131l-6.5,-3.297c-9.837,-4.988 -17.746,-8.543 -26.361,-11.85c-4.198,-1.611 -4.514,-1.717 -4.514,-1.521M857.191,206.294c-0.493,0.396 -1.517,1.033 -2.276,1.415c-0.938,0.473 -1.317,0.794 -1.187,1.005c0.17,0.275 14.347,4.019 15.266,4.031c0.202,0.003 -0.451,-0.388 -1.452,-0.867c-2.218,-1.063 -4.75,-2.68 -7.435,-4.749l-2.019,-1.555l-0.897,0.72M123.75,211.999c-5.874,1.983 -11.818,5.449 -16.271,9.49c-4.995,4.532 -9.929,11.867 -13.631,20.262c-1.248,2.831 -5.828,14.104 -5.757,14.174c0.03,0.03 0.95,-0.167 2.045,-0.438c2.283,-0.566 5.438,-2.005 7.541,-3.441c3.714,-2.535 7.696,-7.875 9.075,-12.17c2.847,-8.866 8.231,-17.08 16.76,-25.562c1.831,-1.822 3.281,-3.306 3.222,-3.298c-0.059,0.008 -1.402,0.451 -2.983,0.984M846.1,214.1c-1.129,1.129 -1.187,2.514 -0.155,3.67c0.65,0.728 1.226,0.913 8.938,2.877c42.765,10.89 79.12,17.776 106.743,20.217c13.851,1.224 27.886,1.225 37.5,0.002c3.074,-0.391 8.725,-1.475 9.78,-1.876c0.59,-0.224 0.59,-0.224 -0.029,-1.136c-0.594,-0.875 -1.117,-2.314 -1.129,-3.102c-0.014,-1.027 -0.316,-1.065 -3.275,-0.415c-9.896,2.177 -25.209,2.548 -42.347,1.025c-26.599,-2.363 -59.547,-8.578 -102.698,-19.372c-6.022,-1.506 -11.292,-2.739 -11.712,-2.739c-0.536,0 -1.018,0.254 -1.614,0.85M653.332,215.334c-0.78,1.508 -9.548,4.833 -16.001,6.067c-2.917,0.558 -4.196,0.666 -8.206,0.692c-2.612,0.017 -5.369,-0.049 -6.125,-0.148l-1.375,-0.179l1.599,0.627c3.698,1.449 8.846,2.458 14.608,2.864c4.88,0.344 13.235,-0.062 18.317,-0.89c0.655,-0.107 0.823,-0.288 1.091,-1.185c1.026,-3.426 4.301,-5.996 8.094,-6.35c2.226,-0.208 4.077,0.379 6.604,2.094l2.063,1.4l1.853,-0.538c1.019,-0.296 2.037,-0.538 2.262,-0.538c0.742,0 1.869,0.746 2.255,1.492c0.534,1.033 0.473,1.8 -0.225,2.829c-0.456,0.672 -0.524,0.922 -0.274,1.018c0.383,0.147 2.405,-1.909 5.25,-5.339l1.971,-2.375l-2.734,-0.207c-1.504,-0.113 -9.016,-0.622 -16.695,-1.13l-13.961,-0.923l-0.371,0.719M786.429,216.753c-3.133,0.237 -5.744,0.479 -5.803,0.538c-0.156,0.155 1.69,6.429 2.709,9.209c1.663,4.537 4.567,10.698 6.637,14.079c0.536,0.876 1.165,1.96 1.397,2.41l0.423,0.817l-1.017,-0.571c-2.016,-1.133 -5.268,-3.775 -7.237,-5.879c-4.451,-4.757 -7.246,-10.346 -8.599,-17.195l-0.537,-2.716l-1.889,0.15c-8.871,0.707 -50.233,0.82 -64.639,0.177c-3.025,-0.135 -7.3,-0.318 -9.5,-0.407l-4,-0.161l-2.311,1.817c-1.271,1 -2.284,1.843 -2.25,1.874c0.034,0.031 1.917,0.186 4.186,0.344c9.598,0.668 16.294,1.715 25.125,3.927c16.278,4.078 33.07,11.542 50.918,22.634l3.418,2.124l3.582,0.156c6.123,0.268 11.871,1.345 18.322,3.436c2.058,0.667 3.774,1.18 3.813,1.141c0.039,-0.04 -0.265,-1.661 -0.677,-3.603c-1.917,-9.046 -3.788,-20.348 -4.746,-28.677c-0.681,-5.918 -0.724,-6.133 -1.221,-6.089c-0.226,0.02 -2.973,0.23 -6.106,0.467M231.783,220.938c-6.101,3.703 -12.783,8.795 -24.534,18.697c-13.901,11.714 -20.851,16.385 -29.249,19.655l-1.875,0.73l3.125,-0.122c7.223,-0.282 13.578,-2.437 20.809,-7.056c4.801,-3.067 8.156,-6.022 14.155,-12.466c2.56,-2.75 8.246,-8.628 12.637,-13.062c4.39,-4.434 7.922,-8.062 7.847,-8.062c-0.074,0 -1.386,0.76 -2.915,1.688M238.854,224.688c-13.695,15.378 -25.603,26.436 -32.324,30.016c-1.114,0.593 -3.067,1.415 -4.34,1.827c-5.939,1.919 -11.267,6.047 -17.789,13.782c-0.667,0.791 -1.145,1.438 -1.063,1.438c0.739,0 37.325,-22.558 40.912,-25.225c5.778,-4.297 11.086,-10.788 15.013,-18.36c1.748,-3.37 3.569,-7.417 3.409,-7.576c-0.049,-0.049 -1.767,1.795 -3.818,4.098M685,223.896c-1.444,0.881 -2.784,1.692 -2.979,1.804c-0.252,0.145 6.764,5.338 24.247,17.948l24.601,17.745l4.51,-2.043c11.168,-5.059 20.717,-7.907 30.121,-8.983c1.994,-0.228 3.649,-0.437 3.678,-0.465c0.135,-0.128 -31.933,-11.299 -47.082,-16.402c-12.282,-4.137 -34.063,-11.264 -34.313,-11.228c-0.087,0.012 -1.338,0.743 -2.782,1.623M664.342,222.98c-0.431,0.263 -0.964,0.736 -1.186,1.052c-0.4,0.571 -0.394,0.577 1.23,1.124c3.302,1.112 5.377,3.619 5.771,6.973l0.154,1.308l26.462,19.085l26.462,19.085l-3.43,1.815c-1.887,0.998 -7.494,3.855 -12.46,6.35l-9.03,4.535l0.829,1.259c0.456,0.692 1.086,2.086 1.4,3.097c0.314,1.011 0.685,1.838 0.826,1.837c0.264,-0.002 6.669,-3.199 26.63,-13.292c14.173,-7.167 19.16,-9.329 27.015,-11.712c6.987,-2.12 12.635,-2.874 20.058,-2.678c8.812,0.232 15.849,1.992 25.123,6.284c3.293,1.524 4.223,1.676 5.494,0.901c1.749,-1.066 2.302,-3.185 1.248,-4.777c-1.013,-1.53 -8.869,-5.03 -15.687,-6.99c-6.251,-1.797 -11.354,-2.521 -17.875,-2.538c-12.111,-0.031 -23.629,3.089 -39.668,10.748l-3.653,1.744l-0.715,-0.688c-0.673,-0.649 -57.41,-41.648 -60.796,-43.933c-1.799,-1.214 -2.918,-1.37 -4.201,-0.588M248.851,228.563c-13.295,14.487 -30.654,30.868 -45.226,42.678c-4.494,3.642 -4.494,3.642 -3.05,3.028c2.165,-0.922 8.532,-4.471 14.999,-8.36c4.525,-2.721 7.28,-4.572 9.565,-6.428c12.974,-10.53 21.037,-19.711 25.452,-28.981c1.139,-2.391 2.552,-6.25 2.289,-6.25c-0.039,0 -1.852,1.941 -4.029,4.313M841.951,227.451c-2.846,1.746 -5.18,3.253 -5.187,3.349c-0.007,0.096 8.452,7.059 18.799,15.472c10.347,8.414 19.263,15.725 19.813,16.247l1,0.949l4,-0.989c17.639,-4.363 32.419,-4.18 46.121,0.572c5.318,1.844 12.351,5.503 17.553,9.131l1.925,1.342l-0.486,-1.752c-0.463,-1.672 -0.468,-1.917 -0.112,-5.324c0.608,-5.82 1.368,-11.511 2.221,-16.633l0.801,-4.811l-0.762,-0.116c-4.188,-0.636 -13.939,-1.92 -14.014,-1.845c-0.053,0.053 -0.662,2.23 -1.354,4.839l-1.259,4.743l0.12,-2.562c0.066,-1.41 0.183,-3.663 0.261,-5.008l0.141,-2.446l-7.689,-1.332c-4.229,-0.732 -12.308,-2.259 -17.954,-3.393c-5.645,-1.134 -10.29,-2.043 -10.322,-2.02c-0.031,0.023 1.206,0.526 2.75,1.117c9.291,3.56 17.563,8.744 24.153,15.14c3.598,3.491 8.781,9.642 8.109,9.623c-0.113,-0.003 -1.498,-0.686 -3.08,-1.518c-10.024,-5.271 -23.159,-10.177 -33.75,-12.606c-4.924,-1.129 -14.146,-2.587 -16.562,-2.618c-0.103,-0.001 -0.187,-3.015 -0.187,-6.696v-6.694l-3.062,-0.698c-2.911,-0.664 -25.868,-6.325 -26.509,-6.536c-0.167,-0.055 -2.632,1.328 -5.478,3.074M258.741,228.053c-7.881,18.902 -17.21,37.915 -26.882,54.783l-1.6,2.79l2.897,-3c3.45,-3.572 8.188,-9.401 11.064,-13.611c7.951,-11.638 12.695,-23.058 14.754,-35.514c0.504,-3.051 1.048,-7.803 0.91,-7.947c-0.038,-0.04 -0.552,1.085 -1.142,2.5M821.552,228.998c-1.426,0.648 -2.26,2.339 -1.839,3.73c0.149,0.494 3.678,9.644 7.842,20.335l7.571,19.438l1.625,0.004c1.782,0.004 4.359,0.531 5.511,1.127l0.736,0.381l-0.498,-1.318c-0.273,-0.725 -3.13,-8.068 -6.347,-16.318c-3.217,-8.25 -5.815,-15.038 -5.771,-15.084c0.099,-0.106 37.119,30.017 37.119,30.204c0,0.076 -0.591,0.344 -1.312,0.596c-2.338,0.816 -15.855,5.892 -17.03,6.395l-1.14,0.489l0.509,1.15c0.28,0.633 0.638,2.101 0.797,3.262c0.159,1.162 0.348,2.112 0.422,2.112c0.073,0 2.495,-0.911 5.382,-2.024c24.945,-9.621 37.284,-12.575 50.749,-12.151c12.495,0.394 23.13,4.274 33.611,12.264c2.452,1.869 3.422,2.135 4.974,1.365c0.947,-0.471 1.253,-0.797 1.642,-1.75c0.457,-1.12 0.459,-1.221 0.052,-2.288c-0.35,-0.917 -0.836,-1.428 -2.727,-2.865c-10.022,-7.618 -20.692,-11.998 -32.426,-13.31c-3.323,-0.371 -11.037,-0.375 -14.625,-0.007c-5.784,0.594 -15.159,2.544 -20.937,4.355c-1.937,0.607 -1.937,0.607 -1.937,0.062c0,-1.712 -0.411,-2.077 -22.948,-20.398c-21.568,-17.532 -23.12,-18.704 -24.038,-18.137c-0.124,0.077 -0.457,-0.187 -0.741,-0.585c-0.473,-0.664 -2.101,-1.539 -2.84,-1.526c-0.169,0.003 -0.79,0.225 -1.381,0.492M1014.993,229.063c-1.798,0.908 -2.756,2.828 -2.389,4.785c0.365,1.945 2.421,3.653 4.397,3.653c1.976,0 4.032,-1.708 4.397,-3.653c0.5,-2.663 -1.707,-5.347 -4.397,-5.347c-0.492,0 -1.395,0.253 -2.008,0.563M274.641,232.938c-5.167,11.25 -16.162,32.219 -26.415,50.375c-1.611,2.853 -2.844,5.188 -2.739,5.188c0.212,0 5.493,-5.588 8.034,-8.5c12.347,-14.152 20.098,-30.135 21.944,-45.25c0.415,-3.393 0.53,-4.5 0.468,-4.5c-0.032,0 -0.613,1.209 -1.292,2.688M667.837,238.655c-1.25,1.302 -3.089,2.345 -4.134,2.345c-0.309,0 -0.454,0.122 -0.374,0.313c0.073,0.172 0.995,2.225 2.05,4.563c1.054,2.338 4.899,10.944 8.544,19.125c3.645,8.181 6.668,14.918 6.719,14.971c0.051,0.053 0.855,-0.146 1.788,-0.443c0.932,-0.297 2.493,-0.622 3.467,-0.721l1.772,-0.182l-3.22,-7.25c-9.312,-20.966 -15.041,-33.767 -15.174,-33.906c-0.082,-0.086 -0.729,0.448 -1.438,1.186M646.375,243.187c-10.032,4.089 -21.07,6.657 -33.625,7.822c-5.591,0.519 -21.638,0.576 -34.125,0.121c-28.705,-1.045 -41.58,-0.266 -55.813,3.382c-11.948,3.061 -24.96,9.039 -33.298,15.298c-16.123,12.102 -26.096,36.928 -29.533,73.51c-0.165,1.757 -0.243,3.252 -0.173,3.322c0.07,0.07 5.739,-1.123 12.597,-2.65c82.976,-18.48 147.449,-36.084 193.345,-52.792c3.781,-1.377 7.082,-2.612 7.334,-2.746c0.252,-0.134 0.631,-0.656 0.841,-1.161c0.211,-0.505 0.769,-1.5 1.241,-2.212l0.858,-1.294l-7.614,-17.081c-4.187,-9.394 -8.399,-18.825 -9.358,-20.956l-1.745,-3.875l-3.841,-0.006l-3.841,-0.007l-3.25,1.325M814.521,244.517c-1.707,1.109 -4.726,3.146 -6.708,4.526c-3.054,2.127 -3.585,2.591 -3.481,3.046c0.067,0.295 0.368,1.636 0.667,2.981l0.545,2.445l1.788,0.884c3.201,1.582 4.421,2.901 5.428,5.872c1.265,3.73 -0.351,8.274 -3.73,10.485c-0.582,0.381 -0.582,0.381 -0.307,3.889c0.152,1.929 0.276,4.536 0.276,5.792c0,1.256 0.085,2.334 0.188,2.396c0.446,0.267 14.938,-4.107 15.459,-4.666c0.15,-0.16 0.401,-0.75 0.56,-1.311c0.431,-1.524 2.043,-3.854 3.63,-5.246c0.774,-0.679 1.409,-1.317 1.411,-1.417c0.002,-0.145 -10.207,-26.483 -11.874,-30.631c-0.235,-0.584 -0.499,-1.062 -0.587,-1.062c-0.088,0 -1.558,0.907 -3.265,2.017M357.875,247.26c-3.439,1.15 -9.296,3.93 -13.125,6.231c-5.735,3.446 -11.199,7.384 -22.875,16.485c-18.741,14.608 -28.197,20.674 -38.553,24.728c-3.1,1.214 -4.435,1.648 -11.572,3.763c-13.68,4.055 -21.62,4.865 -51.75,5.28c-22.683,0.313 -29.903,0.7 -39.984,2.146c-28.565,4.096 -47.667,16.188 -60.74,38.449c-1.418,2.415 -4.194,7.864 -5.155,10.118c-0.717,1.683 -0.695,1.65 1.988,-2.889c14.029,-23.736 31.391,-37.317 54.267,-42.445c8.157,-1.829 16.576,-2.517 28.125,-2.298c7.767,0.147 10.474,0.306 26,1.531c12.828,1.012 17.558,1.207 25.986,1.075c11.761,-0.185 14.948,-0.694 29.336,-4.685c10.991,-3.049 22.586,-9.812 35.803,-20.884c4.442,-3.721 7.269,-6.238 16,-14.241c15.248,-13.978 20.698,-18.37 27.375,-22.062c1.306,-0.722 2.262,-1.311 2.125,-1.309c-0.137,0.002 -1.6,0.455 -3.25,1.007M680.276,247.909c0.055,0.141 3.244,7.313 7.087,15.938c6.88,15.443 6.997,15.68 7.625,15.53c0.351,-0.084 4.384,-2.022 8.962,-4.307c6.698,-3.343 8.26,-4.215 8,-4.465c-0.268,-0.257 -24.252,-17.596 -30.048,-21.723c-0.948,-0.675 -1.679,-1.113 -1.625,-0.972M654.758,251.92c-4.387,6.672 -12.825,11.641 -23.637,13.918c-10.319,2.173 -21.858,2.334 -39.371,0.547c-1.914,-0.195 6.919,1.542 11.264,2.216c18.402,2.852 32.085,2.282 40.824,-1.701c5.524,-2.517 9.266,-6.51 11.045,-11.783c0.51,-1.512 1.169,-4.628 1.015,-4.797c-0.028,-0.031 -0.541,0.69 -1.14,1.601M842.056,257.5c1.528,4.084 6.029,15.431 6.183,15.586c0.115,0.116 2.255,-0.572 4.755,-1.529l4.547,-1.74l-7.333,-5.95c-4.033,-3.272 -7.548,-6.128 -7.812,-6.346c-0.408,-0.337 -0.459,-0.34 -0.339,-0.021M537.717,257.757c-29.787,2.499 -51.412,18.704 -62.048,46.493c-3.434,8.972 -5.412,18.365 -6.529,31l-0.144,1.625l1.775,-3.125c7.522,-13.238 17.695,-25.086 30.508,-35.533c1.702,-1.387 3.207,-2.639 3.344,-2.781c0.244,-0.253 -3.988,2.6 -11.485,7.742c-2.054,1.409 -3.772,2.524 -3.818,2.478c-0.16,-0.16 1.897,-4.381 3.322,-6.817c11.784,-20.143 31.158,-31.109 60.23,-34.091c7.651,-0.785 20.873,-0.789 29.25,-0.009c1.237,0.115 2.29,0.172 2.338,0.126c0.126,-0.119 -6.475,-2.187 -10.338,-3.24c-5.706,-1.555 -13.198,-2.947 -19.5,-3.622c-3.435,-0.368 -13.674,-0.517 -16.908,-0.245M286.058,258.756c-4.275,0.88 -10.049,6.87 -15.537,16.119c-2.282,3.846 -4.247,7.554 -3.456,6.519c8.612,-11.248 14.96,-16.038 22.338,-16.851c1.83,-0.202 4.955,-0.031 6.106,0.335c0.475,0.151 0.473,0.12 -0.06,-0.782c-0.305,-0.517 -1.215,-1.646 -2.023,-2.51c-2.25,-2.406 -4.755,-3.368 -7.368,-2.83M345.336,269.44c-18.746,18.668 -37.022,43.993 -55.922,77.49l-3.416,6.054l2.438,4.383c1.341,2.41 2.494,4.382 2.563,4.382c0.069,0 0.656,-1.041 1.305,-2.312c11.679,-22.88 32.029,-56.356 52.537,-86.423c6.087,-8.924 5.981,-8.764 5.819,-8.764c-0.062,0 -2.459,2.335 -5.325,5.19M769.375,268.516c-6.748,0.525 -14.003,2.485 -23.125,6.247c-2.131,0.879 -8.544,3.953 -14.25,6.831c-17.28,8.715 -29.606,14.901 -29.858,14.985c-0.131,0.044 4.358,10.591 9.975,23.438c5.617,12.847 10.63,24.315 11.139,25.484l0.926,2.125l6.096,0.168c5.718,0.158 7.723,0.313 17.846,1.378c7.543,0.794 16.934,0.57 24.437,-0.582c2.36,-0.362 2.562,-0.354 6.375,0.265c9.461,1.536 17.648,2.231 26.063,2.213c11.7,-0.026 19.871,-1.453 27.027,-4.721c1.321,-0.603 2.614,-1.096 2.875,-1.095c0.26,0.001 3.961,1.189 8.223,2.64c14.699,5.005 25.674,8.302 36.894,11.082c6.253,1.55 8.375,2.285 13.292,4.606c17.071,8.057 30.726,21.065 38.072,36.268c2.865,5.929 5.384,9.113 8.816,11.144c1.011,0.598 1.973,1.37 2.156,1.731c0.183,0.359 0.817,2.93 1.41,5.714c0.593,2.784 1.155,5.185 1.248,5.337c0.164,0.265 16.067,-3.85 16.573,-4.288c0.117,-0.101 -0.344,-0.899 -1.024,-1.772c-1.67,-2.147 -3.266,-4.555 -7.461,-11.259c-1.952,-3.119 -4.18,-6.51 -4.952,-7.536c-1.684,-2.238 -4.196,-4.638 -5.831,-5.573c-0.656,-0.375 -2.431,-1.525 -3.943,-2.556c-11.635,-7.928 -22.849,-19.02 -30.527,-30.194c-6.405,-9.322 -13.759,-14.744 -25.029,-18.455c-1.587,-0.522 -2.642,-1.107 -4.625,-2.56c-14.416,-10.568 -24.94,-15.545 -31.686,-14.983c-1.857,0.155 -1.985,0.123 -24,-5.876c-12.173,-3.317 -22.441,-6.188 -22.817,-6.38c-0.763,-0.39 -1.442,-1.517 -1.441,-2.391c0,-0.316 0.45,-1.306 1.001,-2.2c2.709,-4.397 4.022,-9.663 4.393,-17.625c0.145,-3.12 -0.223,-12.361 -0.534,-13.4c-0.069,-0.23 -0.891,-0.668 -1.928,-1.027c-0.994,-0.345 -3.097,-1.218 -4.673,-1.941c-3.815,-1.75 -9.418,-3.592 -13.26,-4.36c-2.775,-0.555 -9.06,-1.204 -10.75,-1.111c-0.344,0.019 -1.75,0.122 -3.125,0.229M458.5,274.166c-6.24,0.611 -9.202,1.13 -13.476,2.357c-6.625,1.902 -13.332,5.404 -18.649,9.738c-2.354,1.919 -7.733,7.497 -9.125,9.464c-7.99,11.286 -13.883,16.917 -21.875,20.9c-7.653,3.814 -14.077,4.864 -27.25,4.453c-11.322,-0.353 -15.07,0.078 -19.156,2.204c-2.289,1.191 -4.036,2.607 -3.469,2.811c0.836,0.301 8.607,1.923 12,2.505c14.859,2.548 25.775,2.469 34.49,-0.251c5.505,-1.718 10.044,-4.432 14.314,-8.557c3.406,-3.29 5.039,-5.228 10.571,-12.539c5.891,-7.786 8.357,-10.685 12.661,-14.878c7.975,-7.771 16.919,-13.224 28.34,-17.28c2.813,-0.999 2.916,-1.151 0.625,-0.926M554.956,278.614c-9.448,14.279 -21.237,27.096 -33.956,36.917c-7.658,5.913 -18.608,12.304 -27.383,15.982c-1.72,0.721 -3.096,1.341 -3.06,1.378c0.037,0.037 1.474,-0.081 3.192,-0.263c13.978,-1.478 25.83,-6.251 36.125,-14.549c3.132,-2.524 8.614,-8.158 11.279,-11.591c5.053,-6.508 9.347,-13.961 13.065,-22.671c1.509,-3.536 3.612,-9.084 3.481,-9.182c-0.041,-0.03 -1.275,1.76 -2.743,3.978M565.898,276.75c-0.087,0.344 -1.442,7.038 -3.01,14.875c-2.852,14.25 -2.852,14.25 -2.31,14.671c0.836,0.65 5.077,2.695 7.219,3.482c8.233,3.023 19.031,3.622 30.578,1.698c13.317,-2.219 28.492,-7.675 46.375,-16.671c6.101,-3.07 8.584,-4.461 6.125,-3.433c-14.987,6.265 -27.83,9.856 -38.975,10.897c-4.014,0.375 -13.294,0.161 -16.731,-0.385c-6.567,-1.044 -14.956,-3.455 -19.271,-5.538c-1.048,-0.506 -0.49,0.637 -9.562,-19.596l-0.28,-0.625l-0.159,0.625M909.25,276.593c0,0.068 0.935,0.688 2.078,1.378c4.73,2.857 10.388,7.655 13.211,11.202c0.7,0.879 1.23,1.636 1.179,1.681c-0.111,0.098 -8.342,-2.549 -14.468,-4.652c-5.124,-1.759 -14.014,-5.122 -18.604,-7.037l-3.23,-1.348l-2.145,0.466c-3.385,0.735 -9.226,2.374 -13.356,3.748c-3.427,1.141 -19.15,6.916 -19.388,7.122c-0.054,0.047 0.058,0.488 0.25,0.98c0.323,0.828 0.511,0.949 2.542,1.629c3.393,1.136 5.399,2.279 8.807,5.02c1.939,1.56 5.381,5.234 6.722,7.175c1.474,2.133 4.274,15.809 5.394,26.346c0.142,1.335 0.258,2.487 0.258,2.56c0,0.073 1.077,0.929 2.394,1.901c2.028,1.498 2.84,1.921 5.313,2.767c7.221,2.471 14.04,6.58 19.25,11.599l3.205,3.088l3.356,-0.236c15.306,-1.076 37.469,-6.56 60.462,-14.96c1.158,-0.423 2.161,-0.714 2.227,-0.648c0.203,0.203 -0.94,4.093 -2.013,6.849c-1.264,3.249 -3.38,7.398 -5.426,10.643c-3.083,4.89 -8.415,11.582 -9.84,12.351c-2.158,1.165 -4.578,2.984 -5.467,4.109c-1.294,1.637 -1.9,2.876 -3.202,6.547c-1.43,4.032 -2.231,5.38 -4.644,7.809l-2.045,2.059l1.152,0.716c0.634,0.394 1.555,0.956 2.048,1.248l0.896,0.531l1.854,-1.298c1.019,-0.714 2.994,-2.427 4.388,-3.808c4.813,-4.765 7.354,-9.833 8.366,-16.685c0.341,-2.305 0.35,-2.295 1.129,1.176c0.528,2.35 0.524,6.788 -0.006,8.86c-0.894,3.489 -3.012,6.541 -6.148,8.857c-1.442,1.066 -5.449,3.133 -7.082,3.654l-0.956,0.305l1.941,2.037c1.068,1.12 2.178,2.292 2.467,2.605c0.526,0.568 0.526,0.568 4.515,-1.583c5.148,-2.776 5.429,-2.948 7.391,-4.509c3.038,-2.418 3.868,-4.243 4.971,-10.923c0.415,-2.514 0.986,-5.411 1.268,-6.437c0.282,-1.026 3.221,-9.094 6.529,-17.93l6.016,-16.064l0.907,0.539c8.054,4.784 16.186,11.193 24.064,18.964l3.674,3.625l9.772,15.687c5.375,8.627 9.772,15.912 9.772,16.188c0,0.494 0.16,0.501 12.245,0.501h12.245l-1.501,-2.286c-3.219,-4.902 -5.244,-9.263 -8.226,-17.714c-3.219,-9.121 -5.682,-13.395 -9.325,-16.18c-0.86,-0.657 -7.39,-6.989 -14.511,-14.07c-11.555,-11.49 -13.086,-13.103 -14.227,-15c-7.62,-12.661 -17.104,-18.169 -28.199,-16.379c-3.539,0.571 -13.984,0.79 -18.913,0.396c-5.497,-0.44 -14.101,-1.633 -18.375,-2.548l-1.163,-0.249l1.246,-2.641c2.167,-4.594 3.96,-10.663 4.583,-15.513l0.168,-1.309l-0.961,0.419c-0.638,0.278 -1.675,0.424 -3.086,0.434c-2.625,0.018 -3.404,-0.313 -6.912,-2.944c-7.052,-5.288 -14.081,-8.573 -21.458,-10.028c-3.504,-0.691 -5.38,-0.968 -5.38,-0.794M834.304,278.034c-2.708,1.041 -4.803,4.08 -4.803,6.966c0,3.948 3.552,7.5 7.5,7.5c2.932,0 5.941,-2.102 6.979,-4.875c2.242,-5.993 -3.703,-11.887 -9.675,-9.591M784.185,279.25c0.105,0.619 0.186,3.825 0.181,7.125c-0.01,7.022 -0.309,9.148 -2.015,14.352c-1.638,4.996 -3.745,8.57 -7.195,12.21c-0.946,0.997 -1.658,1.813 -1.582,1.813c0.431,0 4.597,-1.927 6.302,-2.915c5.508,-3.192 8.785,-7.066 10.003,-11.827c0.801,-3.13 0.452,-7.77 -0.889,-11.815c-0.629,-1.898 -3.103,-7.093 -4.2,-8.819l-0.795,-1.25l0.19,1.125M323.875,284.916c-8.299,7.645 -19.413,15.886 -28.623,21.223c-14.049,8.142 -29.304,12.79 -42.252,12.875l-2.875,0.019l2.375,0.884c9.868,3.672 20.113,4.048 29.375,1.077c15.522,-4.979 27.969,-14.283 38.125,-28.496c2.01,-2.812 5.86,-8.978 5.7,-9.125c-0.041,-0.038 -0.862,0.657 -1.825,1.544M684.325,284.7c-2.498,0.893 -4.267,2.522 -5.39,4.967c-0.843,1.834 -0.794,4.958 0.108,6.881c0.851,1.817 2.592,3.557 4.409,4.409c1.193,0.559 1.769,0.668 3.549,0.668c2.596,0 4.352,-0.714 6.131,-2.493c1.779,-1.78 2.494,-3.535 2.494,-6.132c0,-1.781 -0.108,-2.356 -0.668,-3.549c-1.879,-4.009 -6.69,-6.159 -10.632,-4.751M741.125,287.514c-3.575,0.246 -6.837,0.459 -7.25,0.474c-0.561,0.02 -0.056,0.301 2.011,1.116c6.667,2.631 12.558,6.091 17.67,10.379c2.7,2.264 6.201,6.002 8.036,8.579c0.661,0.928 1.232,1.688 1.268,1.688c0.036,0 -0.089,-0.899 -0.279,-1.999c-0.726,-4.203 -2.826,-9.278 -5.239,-12.659c-2.664,-3.733 -7.58,-8.127 -9.015,-8.059c-0.386,0.019 -3.627,0.235 -7.202,0.481M821.625,288.646c-2.152,0.743 -8.16,2.486 -11.548,3.349c-0.991,0.252 -1.055,0.324 -1.174,1.323c-0.069,0.581 -0.244,2.013 -0.39,3.182c-0.408,3.28 -0.65,3.033 2.299,2.338c3.512,-0.828 8.818,-2.363 13.361,-3.865l3.798,-1.255l-0.872,-1.142c-1.056,-1.383 -1.588,-2.376 -1.982,-3.7c-0.164,-0.55 -0.454,-1.021 -0.645,-1.046c-0.191,-0.026 -1.473,0.342 -2.848,0.818M848.125,296.162c-2.967,0.344 -5.172,0.85 -10.347,2.375c-7.69,2.265 -17.36,4.649 -25.114,6.192c-3.416,0.68 -6.274,1.299 -6.351,1.376c-0.077,0.077 -0.345,0.596 -0.594,1.154c-0.337,0.753 -0.375,1.042 -0.149,1.123c0.82,0.294 28.845,7.869 29.113,7.869c0.17,0 2.664,-1.125 5.543,-2.5c2.879,-1.375 5.508,-2.5 5.842,-2.5c1.421,0 3.782,2.585 6.048,6.621c1.123,2.002 1.166,2.042 2.451,2.365c3.298,0.827 10.134,4.005 15.246,7.089c3.143,1.896 2.94,2.161 2.178,-2.851c-0.719,-4.731 -1.645,-9.512 -2.658,-13.715c-0.871,-3.616 -0.871,-3.616 -2.643,-5.704c-5.551,-6.539 -12.044,-9.649 -18.565,-8.893M696.448,303.59c-0.785,0.725 -2.057,1.636 -2.826,2.025c-0.769,0.389 -1.347,0.832 -1.285,0.983c0.976,2.382 19.841,45.414 20.341,46.398c0.816,1.607 1.998,2.504 3.296,2.502c1.762,-0.002 3.522,-1.721 3.524,-3.441c0.001,-0.524 -2.762,-7.146 -7.718,-18.5c-4.245,-9.726 -9.055,-20.747 -10.687,-24.492c-1.633,-3.745 -3.025,-6.805 -3.093,-6.801c-0.069,0.004 -0.767,0.6 -1.552,1.325M334.048,307.916c-12.356,20.877 -19.967,39.832 -23.173,57.709c-0.321,1.788 -0.53,3.303 -0.465,3.368c0.42,0.421 1.942,-1.322 5.502,-6.295l4.057,-5.668l2.502,-8.202c2.771,-9.085 7.601,-24.389 11.621,-36.823c1.444,-4.466 2.586,-8.161 2.537,-8.209c-0.049,-0.049 -1.21,1.805 -2.58,4.12M710.651,308.063c19.054,27.645 39.057,39.415 59.974,35.291c1.83,-0.361 4.625,-1.076 4.625,-1.184c0,-0.025 -2.109,-0.009 -4.687,0.035c-10.413,0.178 -19.064,-1.818 -28.598,-6.599c-10.896,-5.464 -21.714,-15.159 -31.302,-28.053c-0.942,-1.267 -1.766,-2.303 -1.831,-2.303c-0.065,0 0.754,1.266 1.82,2.813M679.224,305.925c-4.387,1.863 -26.684,9.548 -39.849,13.734c-12.533,3.985 -34.586,10.501 -47.319,13.981c-0.863,0.236 -1.533,0.465 -1.489,0.509c0.254,0.254 15.238,2.785 22.683,3.832c21.436,3.013 41.08,3.249 54.607,0.655c1.091,-0.209 2.024,-0.339 2.074,-0.288c0.143,0.143 -4.038,1.844 -6.839,2.781c-8.304,2.779 -16.094,3.949 -26.342,3.953c-14.278,0.007 -28.649,-2.761 -45.5,-8.763l-3.875,-1.38l-1.875,0.501c-3.653,0.976 -23.636,6.241 -24.375,6.422c-0.668,0.163 -0.34,0.333 3,1.55c13.565,4.945 29.111,8.885 44.125,11.183c19.191,2.938 40.029,3.297 60.25,1.037c3.932,-0.44 36.27,-5.321 36.452,-5.502c0.067,-0.067 -4.08,-9.731 -9.217,-21.474l-9.339,-21.352l-1.716,-0.283c-0.944,-0.156 -2.366,-0.548 -3.162,-0.871c-1.332,-0.541 -1.512,-0.559 -2.294,-0.227M915.375,310.762c-7.091,0.698 -12.338,3.814 -16.307,9.682c-2.439,3.608 -4.55,9.404 -5.527,15.178c-0.279,1.648 -0.472,3.031 -0.429,3.074c0.043,0.043 0.513,-0.518 1.045,-1.246c7.135,-9.765 17.705,-19.353 27.916,-25.323c1.488,-0.87 1.627,-1.012 1.125,-1.145c-1.072,-0.284 -5.816,-0.417 -7.823,-0.22M426.75,313.826c-8.146,11.915 -17.346,20.818 -26.024,25.183c-6.284,3.161 -11.385,4.268 -24.129,5.238c-3.591,0.273 -7.866,0.671 -9.5,0.884c-15.816,2.06 -29.571,9.605 -44.846,24.598c-2.131,2.092 -3.706,3.72 -3.5,3.619c0.206,-0.101 1.387,-0.882 2.625,-1.736c10.568,-7.285 22.137,-13.021 34,-16.858c7.362,-2.381 13.254,-3.718 29.75,-6.751c10.247,-1.884 15.563,-3.439 20.704,-6.057c8.514,-4.336 14.48,-11.28 19.323,-22.493c1.025,-2.373 2.648,-6.739 2.543,-6.841c-0.039,-0.038 -0.464,0.508 -0.945,1.212M969.191,317.619c-4.077,0.579 -7.387,1.296 -17.941,3.883c-16.398,4.019 -22.92,5.149 -31.5,5.457l-4.625,0.166l3.25,0.971c7.315,2.185 13.266,3.027 21.125,2.989c7.95,-0.038 13.872,-0.88 27,-3.838c11.553,-2.603 15.278,-3.129 20.739,-2.928c2.543,0.094 4.2,0.288 5.511,0.648c1.031,0.283 2.156,0.59 2.5,0.683c0.591,0.161 0.578,0.119 -0.25,-0.772c-2.78,-2.993 -7.388,-5.731 -11.447,-6.802c-2.114,-0.558 -3.042,-0.651 -7.178,-0.722c-3.131,-0.053 -5.58,0.037 -7.184,0.265M789,322.424c-5.421,0.581 -10.908,2.252 -16.35,4.983c-2.499,1.253 -7.517,4.312 -7.347,4.478c0.04,0.039 5.36,-0.375 11.822,-0.92l11.75,-0.99l4.625,0.508c17.741,1.949 33.582,2.264 49.875,0.993c3.581,-0.279 5.668,-0.701 3.554,-0.718c-2.879,-0.023 -12.947,-1.873 -26.429,-4.856c-13.768,-3.047 -18.227,-3.672 -25.75,-3.611c-2.681,0.022 -5.269,0.082 -5.75,0.133M990.875,328.443c0.138,0.12 1.578,1.038 3.201,2.039c13.618,8.398 23.769,19.141 27.303,28.894c0.249,0.688 0.744,1.567 1.099,1.954c1.627,1.774 5.792,3.86 10.011,5.016l2.333,0.639l-1.099,-0.905c-1.794,-1.478 -4.753,-4.625 -9.716,-10.333c-12.619,-14.512 -19.619,-20.712 -28.456,-25.206c-3.047,-1.55 -5.105,-2.473 -4.676,-2.097M353.875,332.657c-7.845,1.175 -15.416,4.545 -21.832,9.718c-1.724,1.389 -1.691,1.316 -2.672,6.048c-0.578,2.787 -1.267,9.255 -1.086,10.193c0.161,0.831 4.733,-3.159 12.303,-10.733c7.622,-7.626 9.507,-9.144 14.01,-11.277c2.618,-1.24 6.743,-2.652 9.107,-3.117c2.772,-0.545 1.481,-0.832 -4.015,-0.89c-2.785,-0.03 -5.401,-0.003 -5.814,0.058M190.875,333.419c-17.527,2.19 -30.615,7.927 -44.194,19.372l-0.694,0.585l20.968,20.961l20.968,20.961l1.373,-0.775c1.405,-0.793 4.642,-2.022 5.324,-2.022c0.338,0 0.38,-3.296 0.38,-29.625v-29.625l-1.687,0.038c-0.928,0.02 -2.025,0.079 -2.437,0.131M203,362.837c0,26.363 0.042,29.663 0.38,29.663c0.682,0 3.919,1.23 5.324,2.022l1.373,0.775l20.957,-20.956l20.957,-20.956l-0.683,-0.58c-6.874,-5.841 -13.106,-9.806 -20.758,-13.204c-7.623,-3.385 -17.283,-5.8 -25.112,-6.278l-2.437,-0.149v29.663M843.25,334.482c0.206,0.119 3.075,1.396 6.375,2.837c12.706,5.549 27.266,12.32 41.816,19.445c4.437,2.173 8.008,3.855 7.936,3.739c-0.072,-0.116 -1.395,-1.276 -2.941,-2.577c-13.538,-11.397 -29.478,-18.978 -47.694,-22.683c-4.944,-1.006 -6.221,-1.183 -5.492,-0.761M550.125,344.621c-0.138,0.056 -0.714,0.221 -1.28,0.367c-0.95,0.244 -1.264,0.581 -4.037,4.326c-17.388,23.489 -36.375,36.256 -65.689,44.172c-2.066,0.558 -3.962,1.014 -4.214,1.014c-0.591,0 -3.937,3.243 -4.909,4.757c-0.412,0.642 -2.216,4.813 -4.01,9.268c-3.527,8.763 -6.33,14.778 -8.567,18.387c-3.77,6.082 -9.343,11.967 -19.114,20.183c-1.708,1.436 -2.49,2.291 -2.965,3.24c-1.851,3.698 -4.456,6.806 -6.913,8.246c-1.394,0.817 -3.719,1.238 -5.251,0.952c-0.647,-0.121 -1.175,-0.179 -1.175,-0.129c0,0.05 1.362,3.495 3.026,7.655c1.664,4.16 3.238,8.099 3.496,8.752l0.47,1.187l-3.001,1.505l-3.001,1.504l-0.259,-0.692c-3.083,-8.238 -7.372,-19.067 -7.55,-19.067c-0.362,0 -3.222,2.341 -4.337,3.551c-4.463,4.843 -6.703,12.016 -6.238,19.98c0.281,4.811 -1.064,4.722 10.458,0.698l9.939,-3.471l9.468,-7.478c9.467,-7.478 9.467,-7.478 11.539,-8.002c3.699,-0.935 6.026,-2.264 8.769,-5.008c2.192,-2.192 2.522,-2.651 3.7,-5.151c1.996,-4.235 2.355,-4.896 5.557,-10.244c5.831,-9.74 11.082,-16.726 17.214,-22.901c4.309,-4.339 7.588,-7.048 12.25,-10.118c4.728,-3.113 8.521,-5.151 21.5,-11.556c13.163,-6.495 19.483,-9.836 25.963,-13.724c13.665,-8.198 23.672,-16.124 33.943,-26.883c4.055,-4.248 5.227,-5.663 4.803,-5.801c-0.184,-0.06 -2.267,-0.681 -4.629,-1.379c-5.718,-1.691 -12.89,-4.148 -18.431,-6.316c-4.143,-1.621 -5.855,-2.101 -6.525,-1.826M532.204,349.082l-6.17,1.543l-3.83,3.754c-5.242,5.139 -9.869,8.969 -14.954,12.38c-13.9,9.323 -28.955,14.708 -46.427,16.606c-6.055,0.658 -6.561,0.49 -1.823,-0.604c22.589,-5.217 42.354,-14.462 60.809,-28.444c3.154,-2.39 3.945,-3.066 3.588,-3.066c-0.073,0 -4.158,0.95 -9.077,2.111c-17.784,4.199 -42.163,9.685 -62.733,14.118c-9.043,1.949 -9.332,2.029 -10.875,3.037c-2.583,1.686 -9.336,4.854 -12.961,6.079c-2.97,1.004 -4.439,1.308 -12.236,2.529c-4.873,0.763 -8.879,1.413 -8.902,1.444c-0.023,0.031 -1.311,1.969 -2.863,4.306c-7.798,11.748 -17.11,23.963 -24.905,32.67c-0.945,1.056 -3.173,3.587 -4.951,5.625c-8.165,9.36 -15.344,15.587 -23.518,20.397c-1.65,0.971 -3.022,1.779 -3.05,1.795c-0.027,0.016 0.125,1.039 0.34,2.272c0.455,2.61 0.335,5.642 -0.293,7.427c-0.534,1.518 -2.309,3.493 -3.776,4.203c-0.629,0.304 -2.021,0.679 -3.094,0.832l-1.951,0.279l2.985,7.864c1.642,4.325 3.022,7.901 3.067,7.947c0.134,0.134 3.304,-3.23 4.796,-5.091c0.759,-0.946 2.38,-3.195 3.602,-4.997c2.382,-3.513 2.396,-3.524 5.249,-4.232c5.34,-1.325 9.285,-4.796 12.222,-10.755c1.198,-2.431 2.102,-3.783 4.677,-7c16.115,-20.129 29.815,-32.198 41.976,-36.978c4.372,-1.718 10.326,-5.364 14.331,-8.774c3.546,-3.02 3.549,-3.022 5.594,-3.216c4.053,-0.384 15.64,-1.934 20.575,-2.752c38.071,-6.316 60.049,-17.897 79.269,-41.767c2.469,-3.066 2.509,-3.13 1.933,-3.106c-0.249,0.01 -3.229,0.714 -6.623,1.563M681.75,359.285c-15.449,2.369 -22.157,2.954 -36,3.142c-15.388,0.209 -26.807,-0.558 -39.943,-2.681c-1.687,-0.273 -3.122,-0.496 -3.187,-0.496c-0.066,0 -0.12,0.44 -0.12,0.978c0,2.691 -1.249,6.808 -2.987,9.846c-3.237,5.659 -8.79,10.181 -18.253,14.867c-7.151,3.541 -7.924,4.401 -11.512,12.808c-1.816,4.255 -3.856,7.903 -6.363,11.375c-0.992,1.375 -2.405,3.4 -3.139,4.5c-6.752,10.117 -16.551,20.226 -27.416,28.284c-3.206,2.378 -2.808,1.449 -3.467,8.091c-0.343,3.452 -0.445,3.921 -0.936,4.301c-0.551,0.425 -0.551,0.425 2.282,6.105l2.833,5.679l1.891,-3.23c1.04,-1.776 2.496,-4.264 3.236,-5.528c1.168,-1.997 1.499,-2.373 2.525,-2.875c1.515,-0.74 5.131,-4.354 7.582,-7.578c1.045,-1.374 4.184,-5.761 6.976,-9.749c8.648,-12.35 13.034,-17.797 18.046,-22.412c1.546,-1.424 4.108,-3.895 5.694,-5.492c3.115,-3.136 3.779,-3.669 6.259,-5.029c3.572,-1.957 7.198,-2.771 14.25,-3.197c29.826,-1.8 53.848,-10.942 75.087,-28.577c5.106,-4.24 15.047,-13.923 14.639,-14.258c-0.056,-0.046 -3.645,0.46 -7.976,1.125M551.75,360.035c-7.58,7.049 -19.66,15.983 -29.75,22.002c-11.029,6.579 -23.947,12.649 -35.827,16.835l-3.047,1.074l-0.068,4.546c-0.064,4.253 -0.04,4.537 0.375,4.411c0.244,-0.074 1.782,-0.538 3.419,-1.031c23.115,-6.962 43.896,-21.768 63.21,-45.037c2.647,-3.189 3.556,-4.348 3.39,-4.322c-0.042,0.007 -0.808,0.692 -1.702,1.523M858.398,359.298c-0.065,0.317 -0.186,1.589 -0.269,2.827c-0.214,3.214 -1.35,10.342 -1.779,11.173c-0.248,0.48 -1.004,1.025 -2.378,1.716c-1.475,0.741 -1.976,1.114 -1.87,1.389c0.227,0.591 8.674,12.598 8.859,12.591c0.249,-0.009 5.671,-8.503 7.337,-11.494c1.535,-2.757 2.702,-5.529 3.34,-7.938c0.451,-1.701 0.932,-6.604 0.67,-6.827c-0.101,-0.086 -0.97,-0.358 -1.933,-0.605c-1.366,-0.351 -8.989,-2.537 -11.429,-3.278c-0.302,-0.091 -0.464,0.041 -0.548,0.447M138.851,360.809c-10.901,13.061 -17.578,29.19 -18.527,44.754l-0.149,2.438h29.663c26.363,0 29.663,-0.042 29.663,-0.38c0,-0.682 1.23,-3.919 2.023,-5.324l0.775,-1.373l-20.966,-20.966l-20.966,-20.965l-1.516,1.816M236.676,379.949l-20.938,20.939l0.962,1.868c0.529,1.027 1.177,2.627 1.44,3.556l0.479,1.688h29.566h29.565v-1.32c0,-1.794 -0.659,-7.008 -1.271,-10.055c-2.757,-13.728 -8.608,-25.546 -18.285,-36.933l-0.58,-0.683l-20.938,20.939M666.25,368.165c-11.852,3.916 -24.179,6.714 -30.883,7.011c-6.828,0.302 -10.03,-1.122 -10.318,-4.589l-0.114,-1.377l-0.669,1.583c-1.67,3.952 -4.502,7.908 -8.302,11.595c-4.153,4.03 -8.134,6.793 -14.089,9.778c-3.48,1.744 -3.674,1.856 -2.962,1.7c0.254,-0.056 2.262,-0.393 4.462,-0.75c24.259,-3.935 44.968,-11.169 59.25,-20.695c3.366,-2.246 7.812,-5.634 7.077,-5.394c-0.043,0.014 -1.596,0.527 -3.452,1.14M463.375,367.802c-11.526,3.934 -21.109,7.971 -32.199,13.565c-7.362,3.714 -20.195,10.811 -20.926,11.573c-0.355,0.37 3.057,-0.299 5.344,-1.048c7.548,-2.473 20.405,-8.694 42.031,-20.338c8.512,-4.583 8.872,-4.817 5.75,-3.752M845.625,379.193c-1.25,0.682 -1.25,0.682 -1.784,2.809c-1.218,4.85 -1.457,6.886 -1.45,12.373c0.006,4.884 0.053,5.42 0.667,7.681c0.656,2.414 2.164,5.665 3.264,7.033l0.573,0.714l4.99,-6.161c2.745,-3.389 4.99,-6.312 4.99,-6.497c0,-0.533 -9.472,-18.637 -9.75,-18.635c-0.138,0.001 -0.812,0.309 -1.5,0.684M1030.5,398.766c0,0.421 -0.123,2.418 -0.274,4.438l-0.274,3.672l1.337,1.208c3.376,3.051 9.091,6.289 13.712,7.768c4.88,1.563 8.607,2.149 13.66,2.149c3.093,0 3.363,-0.036 3.251,-0.437c-0.068,-0.241 -0.993,-4.488 -2.057,-9.437c-1.064,-4.95 -1.967,-9.041 -2.006,-9.091c-0.052,-0.065 -19.995,-0.821 -27.035,-1.024c-0.184,-0.005 -0.312,0.306 -0.312,0.757M922.317,400.381l-2.307,1.631l-0.942,-0.586c-5.623,-3.498 -9.335,-0.974 -11.052,7.515c-0.575,2.843 -1.01,7.461 -1.013,10.758l-0.003,2.324l0.938,-0.159c2.199,-0.373 7.035,-1.692 9.037,-2.466c4.676,-1.806 8.941,-4.425 12.178,-7.478l1.916,-1.808l-1.294,-1.926c-0.712,-1.059 -2.135,-3.616 -3.164,-5.681c-1.029,-2.065 -1.897,-3.755 -1.929,-3.755c-0.033,0 -1.097,0.734 -2.366,1.631M196.527,400.271c-3.28,0.644 -6.648,3.263 -8.179,6.359c-5.032,10.181 5.505,20.964 15.786,16.152c4.656,-2.179 7.47,-7.454 6.684,-12.532c-1.05,-6.783 -7.529,-11.308 -14.291,-9.979M400.983,405.313c-15.448,16.813 -30.769,30.633 -43.961,39.657c-1.432,0.98 -2.468,1.781 -2.301,1.781c0.64,0 5.286,-1.869 8.03,-3.23c11.028,-5.471 22.184,-15.589 33.099,-30.02c2.16,-2.855 3.604,-4.871 7.208,-10.062c0.832,-1.198 0.346,-0.759 -2.074,1.875M196.504,407.177c-4.93,2.591 -3.367,9.879 2.203,10.269c1.195,0.084 1.634,-0.014 2.79,-0.621c4.93,-2.591 3.367,-9.879 -2.203,-10.269c-1.195,-0.084 -1.634,0.014 -2.79,0.621M468.875,419.958c-11.704,19.663 -21.585,31.8 -28.017,34.414c-0.744,0.302 -1.279,0.624 -1.189,0.714c0.091,0.09 0.905,0.162 1.81,0.159c7.577,-0.024 15.821,-9.173 24.89,-27.62c2.49,-5.065 6.235,-13.373 6.081,-13.49c-0.041,-0.031 -1.65,2.589 -3.575,5.823M120.323,418.438c0.479,7.85 2.882,17.45 6.307,25.187c3.314,7.489 7.357,13.836 13.176,20.683l0.58,0.683l20.956,-20.957l20.956,-20.957l-0.775,-1.373c-0.793,-1.405 -2.023,-4.642 -2.023,-5.324c0,-0.337 -3.299,-0.38 -29.663,-0.38h-29.663l0.149,2.438M218.14,417.688c-0.263,0.928 -0.912,2.528 -1.44,3.556l-0.962,1.868l20.938,20.939l20.938,20.939l0.58,-0.683c9.568,-11.26 15.411,-22.966 18.168,-36.408c0.708,-3.45 1.387,-8.632 1.387,-10.579v-1.32h-29.565h-29.566l-0.479,1.688M956.125,427.812c-5.362,1.238 -9.767,2.266 -9.788,2.282c-0.101,0.082 0.963,4.55 1.114,4.677c0.313,0.265 24.812,7.048 24.952,6.909c0.075,-0.075 -0.956,-3.268 -2.29,-7.096c-1.335,-3.828 -2.592,-7.437 -2.793,-8.022c-0.286,-0.829 -0.486,-1.056 -0.906,-1.033c-0.297,0.017 -4.927,1.043 -10.289,2.282M166.93,449.696c-20.944,20.946 -20.944,20.946 -20.339,21.438c0.333,0.271 1.771,1.44 3.195,2.598c11.767,9.569 28.133,16.053 42.777,16.946l2.438,0.149v-29.603v-29.603l-1.687,-0.479c-0.928,-0.263 -2.523,-0.909 -3.544,-1.435c-1.021,-0.525 -1.865,-0.955 -1.875,-0.955c-0.011,0 -9.444,9.426 -20.964,20.945M208.417,429.611c-0.802,0.456 -2.348,1.095 -3.436,1.421l-1.978,0.593l-0.001,29.563l-0.001,29.563h1.32c1.948,0 7.129,-0.68 10.579,-1.387c13.442,-2.758 25.149,-8.6 36.408,-18.168l0.683,-0.58l-20.933,-20.932c-11.513,-11.512 -20.989,-20.925 -21.057,-20.916c-0.069,0.009 -0.781,0.389 -1.582,0.845M516.431,453.043c-5.478,3.745 -9.108,9.711 -10.466,17.207c-0.381,2.101 -0.423,11.914 -0.057,13.043l0.217,0.668l3,-1.105c3.888,-1.431 10.361,-4.633 13.375,-6.616c2.279,-1.499 5.815,-4.24 6.132,-4.752c0.242,-0.391 -1.953,-15.991 -2.247,-15.974c-0.143,0.008 -1.61,0.782 -3.26,1.72c-1.952,1.109 -3.056,1.606 -3.16,1.423c-0.088,-0.155 -0.522,-1.576 -0.965,-3.157c-0.443,-1.581 -0.878,-3.003 -0.965,-3.16c-0.105,-0.187 -0.654,0.053 -1.604,0.702M331.271,460.603c-1.334,0.739 -3.296,3.044 -4.384,5.151c-2.305,4.463 -3.224,8.531 -3.247,14.372c-0.015,3.961 0.576,8.67 1.131,9.013c0.754,0.466 9.972,-4.613 14.075,-7.757c0.453,-0.347 0.33,-0.773 -3.096,-10.746c-1.962,-5.712 -3.637,-10.381 -3.722,-10.376c-0.084,0.005 -0.426,0.16 -0.758,0.344","M-500,66.0279c4.5824,-0.4166 8.2275,-1.1803 10.9352,-2.2912c2.7078,-1.1109 4.7907,-2.3953 6.2487,-3.8534c1.458,-1.458 2.3953,-3.0202 2.8119,-4.6865c0.4166,-1.6663 0.6249,-3.3326 0.6249,-4.999v-96.23c0,-3.0549 -0.1736,-5.728 -0.5207,-8.0192c-0.3471,-2.2912 -1.215,-4.2699 -2.6036,-5.9363c-1.3886,-1.6663 -3.4715,-2.9855 -6.2487,-3.9575c-2.7772,-0.972 -6.5264,-1.6663 -11.2477,-2.0829v-2.4995c3.6104,0.2777 7.2207,0.486 10.8311,0.6249c3.6104,0.1389 7.2207,0.2083 10.8311,0.2083c9.7202,0 18.7461,-0.486 27.0777,-1.458c8.3316,-0.972 16.8715,-1.458 25.6197,-1.458c11.2477,0 21.801,1.7357 31.6601,5.2072c9.8591,3.4715 18.5031,8.4357 25.9321,14.8927c7.429,6.457 13.2958,14.2679 17.6005,23.4326c4.3047,9.1648 6.457,19.4404 6.457,30.8269c0,11.5254 -2.0829,21.3497 -6.2487,29.473c-4.1658,8.1233 -9.7202,14.7886 -16.6632,19.9958c-6.943,5.2072 -14.8927,8.9912 -23.8492,11.3518c-8.9565,2.3606 -18.2948,3.5409 -28.015,3.5409c-7.4984,0 -13.9207,-0.0347 -19.2668,-0.1041c-5.3461,-0.0694 -10.0326,-0.1041 -14.0596,-0.1041c-4.0269,0 -7.6373,-0.0347 -10.8311,-0.1041c-3.1938,-0.0694 -6.2487,-0.1041 -9.1648,-0.1041c-4.7212,0 -9.373,0.0694 -13.9554,0.2083c-4.5824,0.1389 -9.2342,0.3471 -13.9554,0.6249zM-460.6332,51.8642c4.4435,4.1658 9.5466,7.0819 15.3093,8.7482c5.7627,1.6663 11.5601,2.4995 17.3922,2.4995c21.3844,0 36.9715,-5.485 46.7611,-16.4549c9.7896,-10.9699 14.6844,-26.8694 14.6844,-47.6984c0,-9.0259 -1.6316,-17.4616 -4.8948,-25.3072c-3.2632,-7.8456 -7.7762,-14.6844 -13.5388,-20.5166c-5.7627,-5.8321 -12.6363,-10.4145 -20.6207,-13.7471c-7.9844,-3.3326 -16.6979,-4.999 -26.1404,-4.999c-9.7202,0 -18.9544,1.944 -27.7026,5.8321c-0.5554,7.2207 -0.9026,14.4067 -1.0414,21.558c-0.1389,7.1513 -0.2083,14.4762 -0.2083,21.9746zM-261.7163,59.5709c1.2497,0.2777 2.7772,0.5554 4.5824,0.8332c1.8052,0.2777 3.7492,0.5554 5.8321,0.8332c2.0829,0.2777 4.2352,0.5207 6.457,0.729c2.2218,0.2083 4.3047,0.3124 6.2487,0.3124c8.3316,0 15.7953,-0.6943 22.3912,-2.0829c6.5958,-1.3886 12.6363,-3.6104 18.1212,-6.6653c5.485,-3.0549 10.6575,-6.943 15.5176,-11.6642c4.8601,-4.7212 9.7896,-10.4145 14.7886,-17.0798l2.2912,1.8746l-18.9544,41.8663c-2.3606,-0.2777 -4.7907,-0.486 -7.2901,-0.6249c-2.4995,-0.1389 -4.9295,-0.2083 -7.2901,-0.2083h-78.317c-4.0269,0 -8.0539,0.0694 -12.0808,0.2083c-4.0269,0.1389 -8.0539,0.3471 -12.0808,0.6249v-2.4995c4.999,-0.4166 8.887,-1.1803 11.6642,-2.2912c2.7772,-1.1109 4.8601,-2.8466 6.2487,-5.2072c1.3886,-2.3606 2.2565,-5.4503 2.6036,-9.2689c0.3471,-3.8186 0.5207,-8.644 0.5207,-14.4762v-69.5688c0,-5.8321 -0.1736,-10.6575 -0.5207,-14.4762c-0.3471,-3.8186 -1.215,-6.9083 -2.6036,-9.2689c-1.3886,-2.3606 -3.5409,-4.0964 -6.457,-5.2072c-2.9161,-1.1109 -6.8736,-1.8746 -11.8725,-2.2912v-2.4995c4.7212,0.1389 9.1995,0.2777 13.4347,0.4166c4.2352,0.1389 8.6093,0.243 13.1223,0.3124c4.5129,0.0694 9.3036,0.1041 14.372,0.1041c5.0684,0 10.7964,0 17.1839,0c9.7202,0 19.4404,-0.0694 29.1606,-0.2083c9.7202,-0.1389 19.5793,-0.3471 29.5772,-0.6249c-0.1389,1.5275 -0.243,3.0549 -0.3124,4.5824c-0.0694,1.5275 -0.1041,2.9855 -0.1041,4.3741v8.3316c0,3.0549 0.1389,6.1446 0.4166,9.2689c0.2777,3.1243 0.5554,6.5611 0.8332,10.3104l-2.7078,0.8332c-1.8052,-6.6653 -4.2005,-12.1155 -7.186,-16.3508c-2.9855,-4.2352 -6.457,-7.5332 -10.4145,-9.8938c-3.9575,-2.3606 -8.2969,-3.9575 -13.0181,-4.7907c-4.7212,-0.8332 -9.7202,-1.2497 -14.9969,-1.2497c-9.7202,0 -19.4404,0.4166 -29.1606,1.2497v52.0725c2.7772,0 5.4503,-0.0694 8.0192,-0.2083c2.5689,-0.1389 5.242,-0.2083 8.0192,-0.2083c9.5813,0 17.1839,-1.9093 22.8077,-5.728c5.6238,-3.8186 9.0606,-10.7964 10.3104,-20.9331h2.4995c0,4.999 -0.0694,9.9979 -0.2083,14.9969c-0.1389,4.999 -0.2083,9.9285 -0.2083,14.7886c0,4.999 0.0694,9.9979 0.2083,14.9969c0.1389,4.999 0.2083,9.9979 0.2083,14.9969h-2.4995c-1.2497,-5.8321 -2.7772,-10.5881 -4.5824,-14.2679c-1.8052,-3.6798 -4.0617,-6.4917 -6.7694,-8.4357c-2.7078,-1.944 -6.0751,-3.2632 -10.1021,-3.9575c-4.0269,-0.6943 -8.8176,-1.0414 -14.372,-1.0414h-13.3306zM-132.16,66.0279c4.999,-0.4166 8.887,-1.1803 11.6642,-2.2912c2.7772,-1.1109 4.8948,-2.8466 6.3528,-5.2072c1.458,-2.3606 2.3606,-5.4503 2.7078,-9.2689c0.3471,-3.8186 0.5207,-8.644 0.5207,-14.4762v-69.5688c0,-5.8321 -0.1736,-10.6575 -0.5207,-14.4762c-0.3471,-3.8186 -1.2497,-6.9083 -2.7078,-9.2689c-1.458,-2.3606 -3.6451,-4.0964 -6.5611,-5.2072c-2.9161,-1.1109 -6.8736,-1.8746 -11.8725,-2.2912v-2.4995c5.8321,0.2777 11.4907,0.486 16.9756,0.6249c5.485,0.1389 11.1435,0.2083 16.9756,0.2083c4.5824,0 9.1648,-0.0694 13.7471,-0.2083c4.5824,-0.1389 9.0953,-0.3471 13.5388,-0.6249v2.4995c-4.8601,0.4166 -8.6787,1.1803 -11.4559,2.2912c-2.7772,1.1109 -4.8601,2.8466 -6.2487,5.2072c-1.3886,2.3606 -2.2565,5.4503 -2.6036,9.2689c-0.3471,3.8186 -0.5207,8.644 -0.5207,14.4762v69.5688c0,5.8321 0.1736,10.6575 0.5207,14.4762c0.3471,3.8186 1.2497,6.9083 2.7078,9.2689c1.458,2.3606 3.6451,4.0964 6.5611,5.2072c2.9161,1.1109 6.943,1.8746 12.0808,2.2912v2.4995c-5.2767,-0.2777 -10.5534,-0.486 -15.83,-0.6249c-5.2767,-0.1389 -10.5534,-0.2083 -15.83,-0.2083c-5.1378,0 -10.2062,0.0694 -15.2052,0.2083c-4.999,0.1389 -9.9979,0.3471 -14.9969,0.6249zM90.9186,-68.5274c4.999,0.2777 9.9979,0.486 14.9969,0.6249c4.999,0.1389 9.9979,0.2083 14.9969,0.2083c4.4435,0 8.8523,-0.0694 13.2264,-0.2083c4.3741,-0.1389 8.7829,-0.3471 13.2264,-0.6249v2.4995c-5.8321,0.8332 -10.6228,2.4995 -14.372,4.999c-3.7492,2.4995 -5.6238,7.0124 -5.6238,13.5388c0,3.4715 0.5207,9.13 1.5622,16.9756c1.0414,7.8456 2.3606,16.4202 3.9575,25.7238c1.5969,9.3036 3.2632,18.6072 4.999,27.9109c1.7357,9.3036 3.3674,17.2186 4.8948,23.7451c0.6943,2.7772 1.458,5.2072 2.2912,7.2901c0.8332,2.0829 2.0135,3.9228 3.5409,5.5197c1.5275,1.5969 3.6798,2.9161 6.457,3.9575c2.7772,1.0414 6.457,1.8399 11.0394,2.3953v2.4995c-5.5544,-0.2777 -11.0741,-0.486 -16.5591,-0.6249c-5.485,-0.1389 -11.0047,-0.2083 -16.5591,-0.2083c-5.2767,0 -10.4492,0.0694 -15.5176,0.2083c-5.0684,0.1389 -10.2409,0.3471 -15.5176,0.6249v-2.4995c2.9161,-0.4166 5.6933,-0.9373 8.3316,-1.5622c2.6383,-0.6249 4.9642,-1.5622 6.9777,-2.8119c2.0135,-1.2497 3.5756,-2.9508 4.6865,-5.1031c1.1109,-2.1523 1.6663,-5.0337 1.6663,-8.644c0,-1.6663 -0.0694,-3.8881 -0.2083,-6.6653c-0.1389,-2.7772 -0.5554,-5.971 -1.2497,-9.5813l-14.372,-83.9408h-0.4166c-3.8881,9.9979 -7.9844,19.8917 -12.2891,29.6813c-4.3047,9.7896 -8.5399,19.614 -12.7057,29.473c-4.1658,9.8591 -8.2275,19.8223 -12.185,29.8896c-3.9575,10.0673 -7.5332,20.3777 -10.7269,30.9311h-0.4166c-6.6653,-21.5233 -14.1984,-42.2481 -22.5995,-62.1745c-8.401,-19.9264 -17.3922,-39.8875 -26.9735,-59.8834h-0.4166c-1.1109,7.6373 -2.2218,16.1078 -3.3326,25.4114c-1.1109,9.3036 -2.1176,18.3642 -3.0202,27.1818c-0.9026,8.8176 -1.6316,16.8715 -2.187,24.1616c-0.5554,7.2901 -0.8332,12.7404 -0.8332,16.3508c0,4.5824 0.3124,8.5399 0.9373,11.8725c0.6249,3.3326 1.8399,6.1098 3.6451,8.3316c1.8052,2.2218 4.2699,3.8881 7.3943,4.999c3.1243,1.1109 7.186,1.8052 12.185,2.0829v2.4995c-5.8321,-0.2777 -11.5254,-0.486 -17.0798,-0.6249c-5.5544,-0.1389 -11.2477,-0.2083 -17.0798,-0.2083c-4.3047,0 -8.5746,0.0694 -12.8098,0.2083c-4.2352,0.1389 -8.5052,0.3471 -12.8098,0.6249v-2.4995c2.9161,-0.2777 5.7974,-0.8332 8.644,-1.6663c2.8466,-0.8332 5.4503,-1.9788 7.8109,-3.4368c2.3606,-1.458 4.3394,-3.1938 5.9363,-5.2072c1.5969,-2.0135 2.6036,-4.4088 3.0202,-7.186c0.8332,-4.8601 1.5969,-9.9632 2.2912,-15.3093c0.6943,-5.3461 1.3886,-10.6575 2.0829,-15.9342l9.9979,-74.1512c-2.9161,-2.3606 -6.3876,-4.3047 -10.4145,-5.8321c-4.0269,-1.5275 -8.0539,-2.6383 -12.0808,-3.3326v-2.4995c5.971,0.2777 11.9072,0.486 17.8088,0.6249c5.9015,0.1389 11.8378,0.2083 17.8088,0.2083c4.3047,0 8.5746,-0.0694 12.8098,-0.2083c4.2352,-0.1389 8.5052,-0.3471 12.8098,-0.6249v2.4995c-2.6383,0.6943 -5.0684,1.8399 -7.2901,3.4368c-2.2218,1.5969 -3.3326,4.1311 -3.3326,7.6026c0,2.3606 0.3819,4.6518 1.1456,6.8736c0.7637,2.2218 1.6316,4.5129 2.6036,6.8736l29.3689,72.0683c7.0819,-14.7192 13.8166,-29.473 20.2041,-44.2616c6.3876,-14.7886 12.2197,-29.959 17.4964,-45.5114c-1.5275,-1.8052 -3.3326,-3.2632 -5.4155,-4.3741c-2.0829,-1.1109 -4.2352,-2.0135 -6.457,-2.7078zM199.4376,0c0,-11.2477 2.0482,-21.315 6.1446,-30.202c4.0964,-8.887 9.6161,-16.4202 16.5591,-22.5995c6.943,-6.1793 15.101,-10.9005 24.4741,-14.1637c9.373,-3.2632 19.3362,-4.8948 29.8896,-4.8948c10.5534,0 20.5166,1.6316 29.8896,4.8948c9.373,3.2632 17.5311,7.9844 24.4741,14.1637c6.943,6.1793 12.4627,13.7124 16.5591,22.5995c4.0964,8.887 6.1446,18.9544 6.1446,30.202c0,11.2477 -2.0482,21.315 -6.1446,30.202c-4.0964,8.887 -9.6161,16.4202 -16.5591,22.5995c-6.943,6.1793 -15.101,10.9005 -24.4741,14.1637c-9.373,3.2632 -19.3362,4.8948 -29.8896,4.8948c-10.5534,0 -20.5166,-1.6316 -29.8896,-4.8948c-9.373,-3.2632 -17.5311,-7.9844 -24.4741,-14.1637c-6.943,-6.1793 -12.4627,-13.7124 -16.5591,-22.5995c-4.0964,-8.887 -6.1446,-18.9544 -6.1446,-30.202zM221.5164,0c0,8.4705 1.2497,16.5938 3.7492,24.3699c2.4995,7.7762 6.1098,14.615 10.8311,20.5166c4.7212,5.9015 10.4839,10.6228 17.2881,14.1637c6.8041,3.5409 14.5109,5.3114 23.1202,5.3114c8.6093,0 16.316,-1.7705 23.1202,-5.3114c6.8041,-3.5409 12.5668,-8.2622 17.2881,-14.1637c4.7212,-5.9015 8.3316,-12.7404 10.8311,-20.5166c2.4995,-7.7762 3.7492,-15.8995 3.7492,-24.3699c0,-8.4705 -1.2497,-16.5938 -3.7492,-24.3699c-2.4995,-7.7762 -6.1098,-14.615 -10.8311,-20.5166c-4.7212,-5.9015 -10.4839,-10.6228 -17.2881,-14.1637c-6.8041,-3.5409 -14.5109,-5.3114 -23.1202,-5.3114c-8.6093,0 -16.316,1.7705 -23.1202,5.3114c-6.8041,3.5409 -12.5668,8.2622 -17.2881,14.1637c-4.7212,5.9015 -8.3316,12.7404 -10.8311,20.5166c-2.4995,7.7762 -3.7492,15.8995 -3.7492,24.3699zM490.4187,-28.9523c-1.8052,-4.4435 -4.1311,-8.8523 -6.9777,-13.2264c-2.8466,-4.3741 -6.1446,-8.2622 -9.8938,-11.6642c-3.7492,-3.4021 -7.915,-6.1446 -12.4974,-8.2275c-4.5824,-2.0829 -9.5813,-3.1243 -14.9969,-3.1243c-7.915,0 -14.4067,1.458 -19.4751,4.3741c-5.0684,2.9161 -7.6026,8.1233 -7.6026,15.6217c0,4.4435 1.1456,8.2969 3.4368,11.5601c2.2912,3.2632 5.3461,6.1446 9.1648,8.644c3.8186,2.4995 8.158,4.7907 13.0181,6.8736c4.8601,2.0829 9.8243,4.2005 14.8927,6.3528c5.0684,2.1523 10.0326,4.4782 14.8927,6.9777c4.8601,2.4995 9.1995,5.485 13.0181,8.9565c3.8186,3.4715 6.8736,7.4984 9.1648,12.0808c2.2912,4.5824 3.4368,10.0673 3.4368,16.4549c0,6.8041 -1.2497,12.671 -3.7492,17.6005c-2.4995,4.9295 -5.8668,8.9912 -10.1021,12.185c-4.2352,3.1938 -9.1648,5.5544 -14.7886,7.0819c-5.6238,1.5275 -11.6295,2.2912 -18.0171,2.2912c-3.4715,0 -7.0819,-0.3124 -10.8311,-0.9373c-3.7492,-0.6249 -7.3596,-1.3192 -10.8311,-2.0829c-3.4715,-0.7637 -6.6306,-1.458 -9.4772,-2.0829c-2.8466,-0.6249 -5.1031,-0.9373 -6.7694,-0.9373c-1.5275,0 -2.9855,0.243 -4.3741,0.729c-1.3886,0.486 -2.8466,1.0067 -4.3741,1.5622c-1.2497,-7.915 -2.7078,-15.6565 -4.3741,-23.2243c-1.6663,-7.5679 -3.4021,-15.3093 -5.2072,-23.2243l2.7078,-1.458c2.4995,4.8601 5.5197,9.9285 9.0606,15.2052c3.5409,5.2767 7.5332,10.1021 11.9767,14.4762c4.4435,4.3741 9.3383,8.0192 14.6844,10.9352c5.3461,2.9161 11.1435,4.3741 17.3922,4.3741c4.0269,0 7.915,-0.4513 11.6642,-1.3539c3.7492,-0.9026 7.0471,-2.3259 9.8938,-4.2699c2.8466,-1.944 5.1031,-4.4782 6.7694,-7.6026c1.6663,-3.1243 2.4995,-6.9777 2.4995,-11.5601c0,-6.5264 -2.0135,-11.9767 -6.0404,-16.3508c-4.0269,-4.3741 -9.0259,-8.1927 -14.9969,-11.4559c-5.971,-3.2632 -12.4627,-6.2834 -19.4751,-9.0606c-7.0124,-2.7772 -13.5041,-5.9015 -19.4751,-9.373c-5.971,-3.4715 -10.9699,-7.5679 -14.9969,-12.2891c-4.0269,-4.7212 -6.0404,-10.6922 -6.0404,-17.9129c0,-5.4155 1.0414,-10.3451 3.1243,-14.7886c2.0829,-4.4435 4.8948,-8.2275 8.4357,-11.3518c3.5409,-3.1243 7.6373,-5.5197 12.2891,-7.186c4.6518,-1.6663 9.6161,-2.4995 14.8927,-2.4995c5.1378,0 9.7549,0.3471 13.8513,1.0414c4.0964,0.6943 8.0886,1.458 11.9767,2.2912c4.0269,0.8332 7.9844,1.6316 11.8725,2.3953c3.8881,0.7637 8.0539,1.1456 12.4974,1.1456c0,6.2487 0.1041,12.3238 0.3124,18.2254c0.2083,5.9015 0.6596,11.8378 1.3539,17.8088z"];var J1=Hh.map(i=>new Path2D(i)),ce=Math.PI*2,{sin:ke,cos:we,abs:lr,max:Wh,min:oa,PI:ne}=Math,qh=i=>["DG2813","9075","9015"].includes(i),be=(i,t=.25,e=.88,n={})=>new fn({color:i,roughness:t,metalness:e,...n}),nn=(i,t,e=0,n=0,s=0)=>{let r=new Te;return r.position.set(e,n,s),r.name=t,i?.add(r),r};function ai(i,t,e,n=0,s=0,r=0,o=0){let a=new Se(t,e);return a.position.set(n,s,r),a.rotation.z=o,i.add(a),a}var ze=(i,t,e,n,s,r,o,a,c=.05,l=0)=>ai(i,new Ii(r,o,a,1,c),t,e,n,s,l),Be=(i,t,e,n,s,r,o,a=80)=>ai(i,new zn(r,r,o,a).rotateX(ne/2),t,e,n,s),pn=(i,t=0,e=0)=>new re().absarc(t,e,i,0,ce,!1);function Le(i,t=128){let e=[];for(let n=0;n<t;n++){let s=i(ce*(n/t)),r=ce*n/t;e.push(new Mt(s*ke(r),s*we(r)))}return new re(e)}function $1(i){let t=new re,e=ce/6,n=Math.asin(.88/i);for(let s=0;s<6;s++){let r=(s+1)*e;t.absarc(0,0,i,r-e+n,r-n,!1);for(let o of[r-n,r+n])t.lineTo((i-.89)*we(o),(i-.89)*ke(o));t.lineTo(i*we(r+n),i*ke(r+n))}return t.closePath()}function ar(i,t,e){let n=i-t/2,s=i+t/2,r=-e/2,o=e/2,a=.1;return new re().moveTo(n+a,r).lineTo(s-a,r).quadraticCurveTo(s,r,s,r+a).lineTo(s,o-a).quadraticCurveTo(s,o,s-a,o).lineTo(n+a,o).quadraticCurveTo(n,o,n,o-a).lineTo(n,r+a).quadraticCurveTo(n,r,n+a,r).closePath()}function oi(i,t,e,n,s,r=.04,o=0,a=0){r=oa(r,n*.42);let c=new bn(e,{depth:n-r*2,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:2,curveSegments:46});return c.translate(0,0,-n*.5+r),ai(i,c,t,o,a,s)}function De(i,t,e,n,s,r,o=.04,a=0,c=0){let l=typeof e=="number"?pn(e):e;return l.holes.push(typeof n=="number"?pn(n):n),oi(i,t,l,s,r,o,a,c)}function Pi(i,t,e,n,s=48,r=0,o=0){let a=new Mi(e,64),c=a.attributes.uv;for(let l=0;l<c.count;l++)c.setXY(l,.5+c.getX(l)/s,.5+c.getY(l)/s);return ai(i,a,t,r,o,n)}function Xh(i){let t=new Map;for(let e of[...i.children]){if(!e.isMesh||e.material.transparent||e.material.map||e.material.bumpMap)continue;e.updateMatrix(),t.has(e.material)||t.set(e.material,[]);let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();n.applyMatrix4(e.matrix),t.get(e.material).push(n),e.geometry.dispose(),i.remove(e)}for(let[e,n]of t){let s=ra(n);ai(i,s,e),n.forEach(r=>r.dispose())}}function ds(i,t=1536,e=48){let n=document.createElement("canvas");n.width=n.height=t;let s=n.getContext("2d");s.translate(t*.5,t*.5),s.scale(t/e,t/e),s.textAlign="center",s.textBaseline="middle",i(s);let r=new un(n);return r.colorSpace=me,r.anisotropy=4,r}function aa(i,t,e,n,s,r){i.save(),i.translate(t,e),i.scale(n/(s===1?1e3:1030),n/(s===1?1e3:1030)),s!==1&&i.translate(-546,-274),i.fillStyle=r,i.fill(J1[s],s===1?"nonzero":"evenodd"),i.restore()}function cr(i,t,e,n,s,r,o){i.font=o+"px Georgia,serif",i.fillStyle=r;for(let a=0;a<t.length;a++){let c=n+(s-n)*a/(t.length-1);i.save(),i.rotate(c),i.translate(0,-e),s<n&&i.rotate(ne),i.fillText(t[a],0,0),i.restore()}}var Yh=(i,t,e)=>{aa(i,0,-e*1.15,e*.78,0,t),aa(i,0,-e*.8,e,1,t)};function K1(i,t,e){return ds(n=>{let s=i.dial,r=i.ink,o=5427,a=()=>(o=Math.imul(o,16807)>>>0)%65536/65536;if(n.fillStyle=s,n.fillRect(-24,-24,48,48),i.k==="onyx"){let h=n.createLinearGradient(-15,-12,12,15);for(let[u,d]of[[0,"#131417"],[.26,"#050506"],[.54,s],[.73,"#1d1e20"],[1,"#09090b"]])h.addColorStop(u,d);n.fillStyle=h,n.fillRect(-24,-24,48,48)}else if(i.finish==="Sol radial"){let h=n.createConicGradient(.4,0,0);for(let u=0;u<9;u++)h.addColorStop(u/8,["#00000075","#ffffff11","#00000018","#ffffff18"][u%4]);n.fillStyle=h,n.fillRect(-24,-24,48,48);for(let u=0;u<3150;u++)n.rotate(.002),n.fillStyle=a()<.4?"#ffffff0c":"#00000017",n.fillRect(.12,0,22,.01+a()*.013)}else if(i.finish==="Guilloché")for(let h=0;h<150;h++)n.rotate(ce/150),n.strokeStyle="#bbdccf39",n.lineWidth=.026,n.beginPath(),n.ellipse(9,0,11,3,0,0,ce),n.stroke();else if(i.finish!=="Mate"&&i.finish!=="Granulado")for(let h of i.finish==="Lino"?[0,ne/2]:[i.finish.includes("horizontal")?0:ne/2]){n.save(),n.rotate(h);for(let u=-24;u<24;u+=i.finish==="Estriado"?.65:.036)n.fillStyle=a()<.4?"#ffffff16":"#0000000e",n.fillRect(-24,u,48,i.finish==="Estriado"?.22:.019);n.restore()}if(i.k!=="onyx")for(let h=0;h<9e3;h++)n.fillStyle=a()<.55?"#ffffff0e":"#00000012",n.fillRect(44*a()-22,44*a()-22,.035,.035);let c=n.createRadialGradient(0,0,t*.55,0,0,t*1.09);if(c.addColorStop(0,"#00000000"),c.addColorStop(.7,"#00000008"),c.addColorStop(1,"#0000008d"),n.fillStyle=c,n.fillRect(-24,-24,48,48),i.k==="sector"&&(n.lineWidth=t*.32,n.strokeStyle="#c7bdb1",n.beginPath(),n.arc(0,0,t*.84,0,ce),n.stroke(),n.lineWidth=.05,n.strokeStyle="#221e1b",n.beginPath(),n.arc(0,0,t-.26,0,ce),n.stroke()),n.fillStyle=i.k==="sector"?"#262523":r,n.strokeStyle=r,i.k==="onyx")for(let h of[t-.38,t-1.04])n.lineWidth=.052,n.beginPath(),n.arc(0,0,h,0,ce),n.stroke();for(let h=0;h<60;h++){let u=ce*h/60,d=e(u)-.32;if(n.save(),n.rotate(u),i.k==="onyx"?n.fillRect(h%5?-.032:-.076,-d+.06,h%5?.064:.152,.66):n.fillRect(h%5?-.04:-.08,-d,h%5?.08:.16,h%5?.45:.62),i.k==="wire"&&(n.lineWidth=.034,n.beginPath(),n.arc(0,0,d-.54,0,ce),n.stroke()),n.restore(),h%5===0){let f=h/5||12;if(f===3&&qh(i.id))continue;if((i.ix==="Romanos"||i.ix==="Mixtos")&&f%3===0||i.ix==="Arábigos"||i.ix==="Piloto"&&f!==12){if(i.id==="82S5"&&f===6)continue;let g=i.ix==="Romanos"?["","III","VI","IX","XII"][f/3]:f;n.font=i.ix==="Romanos"?"2.35px Georgia,serif":"600 2px Arial",n.fillText(g,ke(u)*(d-2.14),-we(u)*(d-2.14))}}}let l=i.k==="onyx"||i.k==="glacier"?t*.426:oa(7.85,t*.5);if(i.id!=="8N24"&&Yh(n,r,l),["DG2813","9075"].includes(i.id)){let h=i.id==="9075"?10.2:10.35;n.fillStyle=r,n.fillRect(h-1.58,-1.23,3.16,2.46),n.fillStyle="#1a1816",n.fillRect(h-1.45,-1.12,2.9,2.24),n.fillStyle="#f9f5eb",n.fillRect(h-1.27,-.94,2.56,1.94),n.font="1.65px Georgia",n.fillStyle="#171918",n.fillText("18",h,.07)}if(i.id==="82S5"){n.save(),n.translate(3.748,4.621),n.strokeStyle=r,n.fillStyle=r,n.lineWidth=.06,n.beginPath(),n.arc(0,0,3.12,0,ce),n.stroke();for(let h=0;h<60;h++)n.rotate(ce/60),n.fillRect(-.025,-3,.05,h%5?.15:.38);n.restore()}})}function Hn(i,t=0,e=!1){let n=i.mm*.5-t,s=i.sy*.5-t,r=i.k;if(!e&&["oct","cushion"].includes(r))return()=>n;if(r==="oct")return a=>n/we((a+ne/8)%(ne/4)-ne/8);if(!["rect","tv","barrel","tech","cushion"].includes(r))return()=>n;let o={rect:12,tv:4.3,barrel:3.9,tech:2.75,cushion:2.63}[r];return a=>Math.pow(Math.pow(lr(ke(a))/n,o)+Math.pow(lr(we(a))/s,o),-1/o)}function Oc(i,t,e,n,s,r,o){let a=nn(i,s,0,0,r),c=new re;if(s==="Hoja")c.moveTo(0,-1.7),c.quadraticCurveTo(-n*1.08,e*.5,0,e),c.quadraticCurveTo(n*1.08,e*.5,0,-1.7);else{let l={Dauphine:[[-.18,-1.5],[-.55,.19],[-.5,.29],[0,1],[.5,.29],[.55,.19],[.18,-1.5]],Alfa:[[-.15,-1],[-.17,.35],[-.52,.53],[0,1],[.52,.53],[.17,.35],[.15,-1]],Flecha:[[-.25,-1],[-.25,.7],[-.84,.7],[0,1],[.84,.7],[.25,.7],[.25,-1]],Espada:[[-.27,-1],[-.5,.77],[0,1],[.5,.77],[.27,-1]],Jeringa:[[-.28,-1],[-.44,.74],[-.1,.81],[0,1],[.1,.81],[.44,.74],[.28,-1]],Catedral:[[-.22,-1],[-.27,.32],[-.63,.56],[-.28,.77],[0,1],[.28,.77],[.63,.56],[.27,.32],[.22,-1]]}[s]||[[-.32,-1],[-.32,.95],[0,1],[.32,.95],[.32,-1]];c.setFromPoints(l.map(([h,u])=>new Mt(h*n,u<0?u:u*e)))}if(oi(a,t,c,.155,0,.042),["Espada","Flecha","Jeringa","Catedral","Bastón"].includes(s)&&o)ze(a,o,0,e*.435,.093,n*.25,e*.43,.032);else{let l=new re().setFromPoints([new Mt(0,e*.96),new Mt(-n*(s==="Alfa"?.48:.38),e*(s==="Alfa"?.53:.27)),new Mt(0,0)]);Pi(a,be(t.color.clone().multiplyScalar(.62),.23,.74),l,.084)}return a}function Zh(i,t,e=!1){let n=i.k==="onyx",s=i.k==="glacier",r=nn(null,i.ref),o=i.mm/2,a=n?1.6:s?2.41:i.k==="sport"?1.35:i.f==="B"||i.k==="tech"?3.65:i.f==="D"?2.7:2.22,c=Hn(i,a),l=o-a,h=i.box.includes("Titanio"),u=be(h?8751244:12895943,.34),d=be(h?11908536:15263977,.15),f=be(16766343,.3),g=be(1777702,.38,.64),_=be(16051414,.49,.12),m=be(i.k==="sector"?"#292526":i.ink,.23,.72),p=be(i.i===0?"#174977":i.ink,.25,.72),S=nn(r,"Caja"),M=nn(r,"Bisel"),x=nn(r,"Esfera"),A=nn(r,"Cristal"),E=nn(r,"Fondo"),R=nn(r,"Agujas"),N=nn(r,"Corona"),T=nn(r,"Aro de encaje"),y=e&&i.back!=="Visto"&&!["9015","82S5"].includes(i.id)?{group:new Te,update(){}}:zh(i.id),I=y.group;r.add(I);let Z=P=>Gh(P,i.len*.5-1.8,s&&P==="D"?o:0),J=Z(t);r.add(J);let F=3.42,H=n?2.35:i.k==="pilot"?3.65:2.75,k=Math.min(14,o-1.85);De(S,u,Le(Hn(i,n||s?.18:.32,!0)),Le(P=>c(P)+.24),F*2,0,.18),De(S,u,Le(P=>c(P)+.5),k,5.5,-.47,.04),De(S,d,Le(P=>c(P)+.28),Le(P=>c(P)-.08),.51,3.22,.035),De(S,d,Le(Hn(i,.26,!0)),k+.05,.38,-3.4,.13),De(S,g,Le(Hn(i,.4,!0)),Le(P=>c(P)+.14),.16,3.4,.035),De(T,u,k-.06,13.07,4.95,-.03,.035);for(let P of[-1,1])for(let B of[-1,1]){let U=i.len/2;if(i.k==="wire"){let ht=new Mn([[9,15.65,0],[11,18.3,-.15],[11.5,21.6,0],[9.9,U-1.45,0]].map(([St,It,vt])=>new z(P*St,B*It,vt)));ai(S,new Tn(ht,32,.88,12,!1),d);continue}let K=n?2.11:s?3.56:i.k==="field"||i.k==="tech"?4.3:i.k==="lens"?1.98:i.k==="coin"?2.5:i.k==="sport"?3.5:3.14,pt=i.sy/2-(i.k==="rect"||i.k==="tv"?3:7.7),ct=new re;ct.moveTo(P*10.17,B*pt),ct.lineTo(P*10.17,B*U),ct.lineTo(P*(10.17+K),B*(U-.8)),ct.quadraticCurveTo(P*(11+K),B*(U-6),P*(13+K),B*(pt-.73)),ct.lineTo(P*10.17,B*pt);let _t=oi(S,n?d:u,ct,n?3.55:4.12,-.06,s?.265:.145),Rt=_t.geometry.attributes.position;if(n||s){let ht=U;for(let It=0;It<Rt.count;It++)ht=Wh(ht,lr(Rt.getY(It)));let St=U-1.8;for(let It=0;It<Rt.count;It++)lr(Rt.getY(It))>St&&Rt.setY(It,B*(St+(lr(Rt.getY(It))-St)*1.8/(ht-St)))}for(let ht=0;ht<Rt.count;ht++){let St=Math.abs(Rt.getY(ht));Rt.setZ(ht,Rt.getZ(ht)+(n?.42-1.11*Math.max(0,1-(U-St)/6.5)**2:Math.min(.44,.12*(U-St)-.35)))}_t.geometry.computeVertexNormals();let O=_t.geometry.attributes.normal;for(let ht=0;ht<O.count;ht++){let St=O.getZ(ht),It=Math.abs(Rt.getY(ht));if(Math.abs(St)>.935){let vt=B*(.07+.21*Math.max(0,1-(U-It)/5)),ut=P*(Math.abs(Rt.getX(ht))-(10.17+K/2))*.085,Ut=Math.hypot(ut,vt,1)*Math.sign(St);O.setXYZ(ht,ut/Ut,vt/Ut,1/Ut)}}}Be(N,d,o+.18,0,0,1.44,2.04).rotation.y=ne/2;let nt=o+1.8;Be(N,u,nt,0,0,H,2.45,56).rotation.y=ne/2;for(let P=0;P<36;P++){let B=P*ce/36,U=ze(N,d,nt,H*ke(B),H*we(B),2,.23,.24,.075);U.rotation.x=-B}if(Be(N,d,nt+1.26,0,0,H*.87,.22).rotation.y=ne/2,Be(N,g,nt+1.39,0,0,H*.56,.06).rotation.y=ne/2,Be(N,u,nt+1.44,0,0,H*.45,.05).rotation.y=ne/2,i.k==="double"){let P=N.clone();P.rotation.z=ne/6,N.rotation.z=-ne/6,S.add(P)}if(Be(N,u,o-3.95,0,0,.43,8.35).rotation.y=ne/2,["dive","gmt"].includes(i.k))for(let P of[-1,1])ze(S,u,o-.23,P*3.97,0,3.63,1.85,5,.6,-P*.22);let V=i.th/2-.58,ot=i.k==="cushion"?pn(o-.4):Le(Hn(i,.47,!0)),gt=V-3.49;if(n||s){let P=U=>U.map(([K,pt])=>new Mt(K,pt)),B=n?[[l,3.5],[o-.26,3.5],[o-.19,3.65],[o-.23,3.79],[o-.36,3.82],[o-.42,3.98],[o-.59,4.19],[o-.85,4.36],[l+.26,V],[l,V],[l,3.5]]:[[l,3.5],[o-.28,3.5],[o-.28,V-.48],[o-.75,V-.02],[l,V-.02],[l,3.5]];if(ai(M,new Xs(P(B),192).rotateX(ne/2),d),s){let U=ds(pt=>{pt.fillStyle="#979ba1",pt.fillRect(-24,-24,48,48);for(let ct=0;ct<120;ct++)pt.lineWidth=.017,pt.strokeStyle=ct%3===0?"#ffffff48":"#252d3632",pt.beginPath(),pt.arc(0,0,l+ct*.019,0,ce),pt.stroke()}),K=pn(o-.75);K.holes.push(pn(l+.16)),Pi(M,be(16777215,.43,.88,{map:U}),K,V)}}else De(M,d,ot,Le(c),gt,3.5+gt*.5,.13);if(["wire","coin"].includes(i.k))for(let P=0;P<112;P++){let B=P*ce/112;ze(M,d,(o-.67)*ke(B),(o-.67)*we(B),V-.34,.28,.91,.92,.11,-B)}if(i.f==="B"&&i.k!=="sport"){let P=ds(U=>{U.fillStyle={dive:"#141416",gmt:"#152944",double:"#0b3530",oct:"#201f22",cushion:"#0b3735"}[i.k],U.fillRect(-25,-25,50,50);let K=i.k==="gmt";K&&(U.fillStyle="#c4cbd2",U.fillRect(-25,0,50,25)),U.font="bold 1.25px Arial";let pt=K?48:60;for(let ct=0;ct<pt;ct++)U.save(),U.rotate(ct*ce/pt),U.fillStyle=K&&ct>12&&ct<36?"#142434":"#ede9dc",ct===0&&!K?(U.beginPath(),U.moveTo(-.65,-18.48),U.lineTo(0,-17),U.lineTo(.65,-18.48),U.fill()):ct%(K?4:10)===0?U.fillText(K?ct/2||24:ct,0,-17.82):U.fillRect(-.055,-18.4,.11,ct%5===0?1:.45),U.restore()},1024),B=i.k==="oct"?Le(Hn(i,1,!0)):pn(o-1);B.holes.push(pn(l+.22)),Pi(M,be(16777215,.34,.27,{map:P}),B,V+.02)}let at=Le(c),W=[];if(i.id==="9015"){let{x:P,width:B,height:U}=Uc;at.holes.push(ar(P,B,U)),De(x,m,ar(P,B+.42,U+.42),ar(P,B,U),.17,2.98,.033),De(x,d,ar(P,B+.18,U+.18),ar(P,B+.05,U+.05),.034,3.07,.009)}i.id==="90S5"&&W.push([1.575,-6.399,4.6]),i.id==="82S5"&&W.push([-3.461,-5.912,5]),i.id==="8N24"&&W.push([0,0,12.25]);for(let[P,B,U]of W)at.holes.push(pn(U,P,B)),De(x,m,U+.22,U,.15,2.97,.03,P,B);oi(x,g,at,.34,2.74,.018);let mt=K1(i,l,c),Et=n?new es({map:mt,roughness:.16,metalness:.09,clearcoat:.5,clearcoatRoughness:.14,envMapIntensity:.29}):be(16777215,.54,.16,{map:mt});if(Pi(x,Et,at,2.92),i.id==="8N24"){ze(x,g,0,7.15,3,10,5.02,.23,.12);let P=ds(K=>{K.fillStyle="#161b1f",K.fillRect(-24,-24,48,48),Yh(K,i.ink,7.5)}),B=new yi(9.8,4.92),U=B.attributes.uv;for(let K=0;K<U.count;K++)U.setXY(K,.5+(U.getX(K)-.5)*9.8/48,.5+((U.getY(K)-.5)*4.92+7.15)/48);ai(x,B,be(16777215,.39,.12,{map:P}),0,7.15,3.13)}for(let P=0;P<12;P++){if(P===3&&qh(i.id)||i.ix==="Arábigos"||i.ix==="Piloto"&&P!==0||(i.ix==="Romanos"||i.ix==="Mixtos")&&P%3===0)continue;let B=P*ce/12,U=c(B)-(n?2.76:s?2.55:2.35);if(n){let pt=nn(x,"Cuña",ke(B)*U,we(B)*U,3.07);pt.rotation.z=-B;for(let ct of P===0?[-.39,.39]:[0]){let _t=P===0?.254:.431,Rt=new re().moveTo(ct-.086,-1.41).lineTo(ct+.086,-1.41).lineTo(ct+_t,1.41).lineTo(ct-_t,1.41).closePath();oi(pt,m,Rt,.232,0,.028);let O=new re().moveTo(ct,-1.41).lineTo(ct-.086,-1.41).lineTo(ct-_t,1.41).lineTo(ct,1.41).closePath();Pi(pt,be(13008470,.23,.72),O,.121)}Xh(pt);continue}if(i.ix==="Puntos"&&P){Be(x,d,ke(B)*U,we(B)*U,3.06,.82,.22,32),Be(x,_,ke(B)*U,we(B)*U,3.19,.64,.04,32);continue}if((i.ix==="Piloto"||i.ix==="Puntos")&&P===0){let pt=new re().setFromPoints([new Mt(-1.05,U+1),new Mt(1.05,U+1),new Mt(0,U-1.5)]);oi(x,_,pt,.2,3.07,.02);continue}let K=i.ix==="Bloques";for(let pt of P===0?[-.42,.42]:[0]){let ct=ke(B)*U+we(B)*pt,_t=we(B)*U-ke(B)*pt,Rt=P===0?.54:s?.84:K?1.2:.66;s&&ze(x,d,ct,_t,3.075,Rt+.18,2.97,.29,.052,-B),ze(x,m,ct,_t,3.09,Rt,2.82,.32,.076,-B),K&&!s&&ze(x,_,ct,_t,3.26,Rt*.63,2.3,.042,.02,-B)}}let Tt=oa(l,i.sy/2-a),$=Oc(R,p,Tt*.63,n?1.11:s?1.36:1.61,i.h,3.7,i.f==="D"||i.f==="B"?_:null),st=Oc(R,p,Tt*.92,n?.82:s?1.04:1.15,i.h==="Flecha"?"Espada":i.h,4.035,i.f==="D"||i.f==="B"?_:null),xt=nn(R,"Segundero",0,0,4.29),Ct=be(12134681,.34,.34),At=i.id==="82S5";At&&xt.position.set(3.748,-4.621,3.39);let Bt=At?2.75:Tt*.95,Xt=s?be(805248,.26,.53):p;ze(xt,i.i===8||i.i===1?Ct:Xt,0,Bt*.39,0,At?.092:n?.095:.125,Bt*1.22,.083),s&&ze(xt,be(9571882,.26,.32),0,Bt-1,0,.163,2,.11,.026),ze(xt,Xt,0,-Bt*.156,0,At?.22:n?.26:.37,Bt*.135,.116),Be(xt,Xt,0,0,.05,At?.22:.52,.17,40),Be(R,p,0,0,3.64,.8,1.15,56);let C=i.id==="9075"?Oc(R,Ct,Tt*.96,1.25,"Flecha",3.445,_):null;C&&(C.rotation.z=ne*.82),At&&Be(R,m,0,0,4.26,.41,.14);let ft=new es({color:14216949,roughness:.18,metalness:.22,clearcoat:.7,opacity:.047,transparent:!0,depthWrite:!1}),lt=oi(A,ft,Le(P=>c(P)-.14),.44,Wh(4.98,V+.08),.127),j=n?15.78:s?17.2:oa(o-1.6,i.sy/2-1.45),rt=n||s?lt.position.z+.22+(s?.135:.021)-i.th:-i.th/2+.56;E.rotation.y=ne;let yt=["Visto","Semivisto"].includes(i.back),dt=i.back==="Semivisto",bt=s?12.5:dt?8.65:yt?12.34:0,Ot=0;(n||s)&&De(E,n?d:u,o-.34,j+.17,.48,3.59,.135),["barrel","tech","cushion"].includes(i.k)?De(E,d,Le(Hn(i,1.6,!0)),Le(Hn(i,2.6,!0)),.91,3.945,.16):De(E,d,j+.38,j-1.25,.95,3.97,.18),De(E,g,j+.14,j-.54,.19,3.53,.035);let Nt=["barrel","tech","cushion"].includes(i.k),w=Hn(i,2.07,!0),v=s?$1(j-.2):Nt?Le(w):pn(j-.2);yt&&(v.holes.push(pn(bt,Ot,0)),De(E,d,bt+.38,bt,.27,-rt,.041,Ot),Be(E,ft,Ot,0,-rt-.24,bt,.34)),oi(E,u,v,-rt-3.48,(-rt+3.48)/2,.09);let X=ds(P=>{P.fillStyle="#c3c3c3",P.fillRect(-24,-24,48,48);for(let U=0;U<630;U++)P.strokeStyle=U%3===0?"#34302b1f":"#fffbeb28",P.lineWidth=.014,P.beginPath(),P.arc(0,0,18*U/630,0,ce),P.stroke();let B=s?14.73:n?13.7:yt?j-1.94:j-3.05;cr(P,"DEIMOS",B,-.45,.45,"#242020",n||s?1.24:1.48),s?cr(P,i.ref+" · 9015 · TITANIUM",B,ne+.88,ne-.88,"#252527",.91):cr(P,i.ref,B,ne+.26,ne-.26,"#37322c",1.04),!n&&!s&&(cr(P,i.box.includes("Titanio")?"TITANIUM":"316L",B,ne*.5-.22,ne*.5+.22,"#37322c",.72),cr(P,i.l?"MIYOTA "+i.id:"AUTOMATIC",B,-ne*.5-.29,-ne*.5+.29,"#37322c",.72)),i.back==="Ciego"&&aa(P,0,.18,n?9.53:(j-4.6)*1.36,0,n?"#696969":"#494747")},1536);if(Pi(E,be(s?14212318:15329512,n?.21:.34,.74,{map:X}),v,-rt+.012),i.cierre==="rosca"&&!s)for(let P=0;P<6;P++){let B=(P+.5)*ce/6;ze(E,g,ke(B)*(j-.74),we(B)*(j-.74),-rt+.03,1.51,.86,.05,.023,-B)}if(i.cierre==="tornillos")for(let P=0;P<4;P++){let B=(P+.5)*ce/4,U=Nt?w(B)-1.55:j-1.69,K=ke(B)*U,pt=we(B)*U;Be(E,g,K,pt,-rt+.01,.9,.03),Be(E,d,K,pt,-rt+.03,.76,.05),ze(E,g,K,pt,-rt+.06,.14,1.33,.02,.005,1.35*P)}if(n?ze(E,g,(j-.21)*.5,-(j-.21)*we(ne/6),-rt+.007,2.1,.15,.028,.01,ne/6):i.cierre==="presión"&&ze(E,g,0,-j+.16,-rt+.007,2.75,.28,.028,.01),i.back==="Medallón"){let B=ds(U=>{U.fillStyle="#a87b41",U.fillRect(-24,-24,48,48),aa(U,0,0,16.45,0,"#ffdb94")},2048);Be(E,f,0,0,-rt+.2,9.2,.45),Pi(E,be(16777215,.42,.69,{map:B,bumpMap:B,bumpScale:.19}),pn(9.2-.19),-rt+.445),De(E,f,9.2+.09,9.2-.25,.23,-rt+.42)}for(let P of[S,M,N,T,x,E])Xh(P);let et=[A,M,R,x,S,N,T,I,E,J],D=[29,21,14.1,7.4,0,0,-6.4,-16.8,-31,0],L=J.children.map(P=>Math.sign(new yn().setFromObject(P).getCenter(new z).y));function Q(P,B,U){let K=36540+(n||s?34:32)+P;$.rotation.z=-K*ce/43200,st.rotation.z=-K*ce/3600;let pt=["9039","9015","9075","90S5"].includes(i.id)?8:6;xt.rotation.z=-Math.floor(K*pt)/pt*ce/60,y.update(P,B),ft.opacity=.05+.2*B,et.forEach((ct,_t)=>{ct.visible=U==="motor"?ct===I:U==="entero"||U==="pulso"||ct!==J||U!=="despiece",ct.position.z=D[_t]*B}),N.position.x=8*B*we(N.rotation.z),N.position.y=8*B*ke(N.rotation.z),J.children.forEach((ct,_t)=>ct.position.y=L[_t]*(U==="pulso"?12:0))}function q(P){let B=J;return J=Z(P),et[9]=J,r.remove(B),r.add(J),B}return{root:r,update:Q,layers:et,swapBand:q,engine:y}}function Jh(i,t){let s=new Float32Array(1179648),r=h=>h<=0?0:h>=1?1:h*h*(3-2*h),o=[[.06,.033,.011,3.8],[.175,.048,.012,1.7],[.219,.005,.002,6],[.281,.032,.011,2.5],[.346,.005,.003,4.1],[.415,.062,.018,.7],[.513,.023,.011,5],[.595,.017,.009,4.2],[.654,.029,.007,1.42],[.709,.008,.003,3.1],[.776,.026,.024,.82],[.822,.004,.003,3.6],[.877,.045,.015,3.9],[.949,.018,.006,1.9]];for(let h=0;h<768;h++){let u=(h+.5)/768,d=0;for(let[f,g,_,m]of o)d+=m*r((g-Math.abs(u-f))/_);for(let f=0;f<384;f++){let g=(f+.5)/384,_=(f*768+h)*4,p=.012+.12*(1-Math.abs(g-.5)*1.9)+.3*r((.43-g)*4)+d*r((g-.21)*6)*r((.79-g)*7)+2.2*r((g-.74)*7)+.5*r((.18-g)*7);s[_]=p*(1.046-.074*g),s[_+1]=p,s[_+2]=p*(.924+.146*g),s[_+3]=1}}let a=new xi(s,768,384,Ie,tn);a.mapping=ns,a.needsUpdate=!0;let c=new us(i),l=c.fromEquirectangular(a);c.dispose(),a.dispose(),t.environment=l.texture,t.environmentIntensity=.78;for(let[h,u,d,f,g]of[[-.88,.89,.97,1.12,16773599],[.58,.64,-1,1.25,16251903],[.7,-.46,1,.42,15069439],[-.68,-.7,-.95,.75,16772059]]){let _=new Ks(g,f);_.position.set(h,u,d),t.add(_)}return t.add(new Js(16774636,12565945,.19)),l}function $h(i){let t=i.layers[8].children.find(e=>e.material?.map);if(t){let e=t.material.map,n=document.createElement("canvas");n.width=n.height=2048;let s=n.getContext("2d");s.drawImage(e.image,0,0,n.width,n.height),s.translate(1024,1024);for(let h=0;h<910;h++)s.lineWidth=.44,s.strokeStyle=h%4===0?"#37271b16":"#fffcef38",s.beginPath(),s.arc(0,0,h*.745,0,Math.PI*2),s.stroke();let r=new un(n);r.colorSpace=me,r.anisotropy=8;let o=t.geometry,a=new qs(1e-4,15.58,192,40),{position:c,uv:l}=a.attributes;for(let h=0;h<c.count;h++){let u=c.getX(h),d=c.getY(h);l.setXY(h,.5+u/48,.5+d/48),c.setZ(h,.53*(1-(u*u+d*d)/(15.58*15.58)))}a.computeVertexNormals(),t.geometry=a,o.dispose(),t.material.map=r,t.material.bumpMap=e,t.material.bumpScale=.052,t.material.roughness=.32,t.material.metalness=.82}i.layers[3].traverse(e=>{e.material?.isMeshPhysicalMaterial&&e.material.map&&(e.material.clearcoat=.22,e.material.envMapIntensity=.19)}),i.layers[7].traverse(e=>{e.material?.map&&e.material.bumpMap&&(e.material.bumpScale=.032)})}function Kh(i){let t=new Set;i.traverse(e=>{if(e.isMesh){t.add(e.geometry);for(let n of[].concat(e.material)){t.add(n);for(let s of Object.values(n))s?.isTexture&&t.add(s)}}}),t.forEach(e=>e.dispose())}var zc=i=>Math.min(1,Math.max(0,i)),Qh=i=>(i=zc(i),i*i*(3-2*i)),sn=(i,t,e)=>Qh((i-t)/(e-t)),hr=(i,t,e,n,s)=>sn(i,t,e)*(1-sn(i,n,s)),Bc=new WeakMap,Q1="relojes/onix-dm-c13/index.html";function j1(i,t){let e=t<=1.25,n=sn(t,.56,1.19),s=[[0,.045,-.04,.035,30,31,154],[.123,0,0,0,58,50,182],[.163,-.08,-.041,.06,59,51,182],[.307,-1.05,-.44,.24,82,92,163],[.367,-1.22,-.49,.19,84,100,153],[.42,-1.6,-.38,.075,64,74,138],[.493,-2.67,-.19,.042,29,33+13*n,95],[.564,-3.07,.082,-.14,20.3,24+16.6*n,78],[.622,-3.36,.23,-.275,22.4,27+15*n,84],[.672,-2.81,.38,-.21,38,43,104],[.739,-1.995,.45,-.18,84,98,156],[.781,-2.144,.405,-.22,79,93,166],[.865,-3.11,.026,-.02,59,50,182],[.893,-Math.PI,0,0,58,50,181],[1,-3.41,.13,e?-.395:-.23,e?53:31.5,e?45:49,119]],r=0;for(;r<s.length-2&&i>s[r+1][0];)r++;let o=s[r],a=s[r+1],c=s[r-1]||o,l=s[r+2]||a,h=a[0]-o[0],u=zc((i-o[0])/h);return o.map((d,f)=>{let g=a[f],_=(S,M,x,A)=>(M-S)*(x-M)>0?(x-S)*h/A:0,m=_(c[f],d,g,a[0]-c[0]),p=_(d,g,l[f],l[0]-o[0]);return d+(g-d)*Qh(u)+u*(1-u)*((1-u)*m-u*p)})}function tm(i){let t=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!t)throw Error("WebGL 2");let e=new ia({canvas:i,context:t,alpha:!0,antialias:!0});e.outputColorSpace=me,e.toneMapping=_o,e.toneMappingExposure=.89;let n=new Us,s=new Ce(28,1,1,720),r=Jh(e,n),o=Zh(gn,"negro");$h(o);let a=new Te;n.add(a),a.add(o.root);let c=o.layers,l=1,h=1,u=1,d=!0,f=70;function g(m,p,S){l=Math.max(1,m),h=Math.max(1,p),u=l/h,d=u<=1.25,f=S;let M=Math.min(window.devicePixelRatio||1,1.85,Math.sqrt(215e4/(l*h)));e.setPixelRatio(M),e.setSize(l,h,!1)}function _(m,p){let S=hr(m,.174,.352,.746,.867),M=hr(m,.349,.471,.656,.751),x=hr(m,.378,.463,.665,.735),A=hr(m,.174,.287,.768,.865),E=sn(m,.892,1),R=x>.995,[,N,T,y,I,Z,J]=j1(m,u),F=Math.max(I,Z/u);s.aspect=u,s.position.z=J,s.fov=Math.atan(F/(2*J))*360/Math.PI,s.updateProjectionMatrix(),a.rotation.set(T,N,y,"YXZ"),a.position.x=F*u*E*(d?.025+.105*sn(u,.54,.98):.204),a.position.y=F*(-f/h*.43+(d?-.035+.124*E:0)),o.update(p,S,R?"motor":"frente"),c[7].visible=S>.018,o.root.position.z=16.8*S*M;let H=x*Math.max(104,F*u*.69);for(let nt=0;nt<c.length;nt++){let V=c[nt];nt!==7&&(nt===9?(V.visible=A<.995,V.children.forEach((ot,gt)=>{ot.position.y=(gt===0?1:-1)*A*108})):(nt!==5&&(V.position.x=0),nt===5&&(V.position.x+=H*1.6,V.position.y+=H*.85),V.position.z+=H*(nt===8?-1.24:1.4-nt*.053)))}let k=o.engine;k.update(p,S*(1-M)*.66),k.group.rotation.z=M*(-.34+1.38*sn(m,.42,.65)),k.rotor.rotation.z+=M*(.56+2.16*sn(m,.4,.664)),n.environmentRotation.y=.17*Math.sin(m*Math.PI*2)-.13*E,e.render(n,s)}return{draw:_,size:g,close(){Kh(a),r.dispose(),e.dispose(),t.isContextLost()||e.forceContextLoss()}}}window.deimosCine=function(t){if(!t)return()=>{};Bc.get(t)?.();let e=t.querySelector(".portada"),n=t.querySelector(".cine-scene");if(!e||!n)return()=>{};let s=matchMedia("(prefers-reduced-motion: reduce)"),r=new AbortController,o=(W,mt,Et)=>W.addEventListener(mt,Et,{passive:!0,signal:r.signal});n.innerHTML=`<canvas class="cine-frame" role="img" aria-label="Ónix en tres dimensiones. La caja se abre para mostrar el calibre automático y vuelve a cerrarse por el reverso."></canvas><p class="cine-txt cine-left"></p><p class="cine-txt cine-right"></p><div class="cine-stop" inert><h2>Ónix</h2><a href="${Q1}">Descubrir el reloj <svg viewBox="0 0 30 20" aria-hidden="true"><path d="M1 10h27m-8-8 8 8-8 8"/></svg></a></div>`;let a=n.querySelector("canvas"),c=n.querySelector(".cine-left"),l=n.querySelector(".cine-right"),h=n.querySelector(".cine-stop"),u,d=0,f=!0,g=!1,_=!0,m=!0,p=!1,S=!1,M=0,x=0,A=0,E=0,R=0,N=1,T=-1,y,I,Z=[[.092,.126,.175,.222,"Ónix<br>38 mm","Acero pulido<br>Cuero negro"],[.267,.306,.365,.398,"Cristal<br>de zafiro","Agujas<br>de hoja"],[.474,.508,.614,.65,"Calibre<br>automático","Miyota<br>9039"],[.823,.865,.898,.928,"Fondo<br>a presión","Acero<br>316L"]];function J(W){let mt=Z.findIndex(([Et,Tt,$,st])=>W>Et&&W<st);if(mt!==T&&(T=mt,c.innerHTML=mt>=0?Z[mt][4]:"",l.innerHTML=mt>=0?Z[mt][5]:"",c.style.opacity=l.style.opacity="0"),mt>=0){let[Et,Tt,$,st]=Z[mt],xt=hr(W,Et,Tt,$,st);c.style.opacity=l.style.opacity=String(xt),c.style.translate="0 "+(1-xt)*12+"px",l.style.translate="0 "+(1-xt)*-12+"px"}}function F(W){let mt=1-sn(W,.004,.086);t.style.setProperty("--cine-alpha",mt),t.style.setProperty("--cine-factor",1+.24*sn(W,0,.11)),e.inert!==(mt===0)&&(e.inert=mt===0),n.style.opacity=String(sn(W,.018,.102));let Et=Math.round(239*sn(W,.04,.121));n.style.backgroundColor="rgb("+Et+","+Et+","+Et+")",J(W);let Tt=sn(W,.914,.971);h.style.opacity=String(Tt),h.style.translate="0 "+(1-Tt)*14+"px",h.inert=Tt<.48,h.classList.toggle("cine-active",!h.inert)}function H(){if(!m||g)return;g=!0,cancelAnimationFrame(d),y?.disconnect(),I?.disconnect(),t.classList.remove("cine-live"),t.classList.add("cine-fallback"),e.inert=!1,n.removeAttribute("style");let W=new Image;W.alt="Reverso de Ónix con el grabado de la casa",W.loading="lazy",W.src="media/relojes/DM-C13-reverso.webp",W.className="cine-static",h.classList.add("cine-active"),h.inert=!1,h.removeAttribute("style"),n.replaceChildren(W,h),u?.close(),u=null}function k(){!d&&m&&!g&&f&&(d=requestAnimationFrame(nt))}function nt(W){if(d=0,!m||!f||g)return;let mt=E?Math.min(.115,(W-E)*.001):.016;E=W;let Et=x-M,Tt=Math.abs(Et)>12e-5;M=Tt?M+Et*(1-Math.exp(-mt*15)):x;let $=M>.045&&M<.858,st=M>.311&&M<.788?1e3/32:116;if($&&(A+=mt),_||Tt||$&&W-R>=st){if((Tt||_)&&F(M),u&&M>.016)try{u.draw(M,A)}catch(xt){console.warn("Visor 3D",xt),H();return}R=W,_=!1}(Tt||$)&&k()}function V(){g||!m||(x=zc(-t.getBoundingClientRect().top/N),S||(M=x,S=!0),_=!0,k())}function ot(){if(g||!m)return;let W=n.clientWidth,mt=n.clientHeight;if(!W||!mt)return;N=Math.max(1,t.offsetHeight-mt);let Et=parseFloat(getComputedStyle(n).getPropertyValue("--nav-h"))||70;u?.size(W,mt,Et),V()}function gt(){if(!(p||!m||g)){p=!0;try{u=tm(a),ot(),f&&M<=.016&&u.draw(0,0)}catch(W){W.message!=="WebGL 2"&&console.warn("Visor 3D",W),H()}}}function at(){m&&(m=!1,r.abort(),y?.disconnect(),I?.disconnect(),cancelAnimationFrame(d),u?.close(),u=null,t.style.removeProperty("--cine-alpha"),t.style.removeProperty("--cine-factor"),t.classList.remove("cine-live","cine-fallback"),n.replaceChildren(),n.removeAttribute("style"),e.inert=!1,Bc.delete(t))}return Bc.set(t,at),o(s,"change",()=>window.deimosCine(t)),s.matches||!window.WebGL2RenderingContext?(H(),at):(t.classList.add("cine-live"),o(a,"webglcontextlost",H),o(window,"scroll",V),o(window,"resize",ot),"IntersectionObserver"in window&&(y=new IntersectionObserver(([W])=>{f=W.isIntersecting,f?(V(),k()):(cancelAnimationFrame(d),d=0,E=0)}),y.observe(t)),"ResizeObserver"in window&&(I=new ResizeObserver(ot),I.observe(n)),ot(),x>0?gt():"requestIdleCallback"in window?requestIdleCallback(gt,{timeout:500}):setTimeout(gt,40),at)};})();
