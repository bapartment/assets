"use strict";(()=>{var fn={white:"#FCFBF9",ivory:"#F2EEE2",lightIvory:"#FAF7F1",sand:"#E7E1D1",beige:"#C9C2B0",lightGrey:"#E8E6E1",grey:"#B6B3AC",midGrey:"#928F88",taupe:"#8B8469",deepGrey:"#6D6A63",black:"#1F1E1A",lightSage:"#9DA07E",sage:"#868A6F",deepSage:"#5D6756",burgundy:"#33070B"},hv={pageBg:fn.white,selection:fn.ivory,text:fn.black,textMuted:`${fn.black}b3`,accent:fn.sand,headerMenu:fn.black,headerMenuInverse:fn.white,filterInactive:fn.grey,navGray:fn.deepGrey,sectionNavActive:fn.deepSage,tooltipBg:fn.ivory,tooltipText:fn.deepGrey,reviewStar:fn.taupe,cartBtnBg:fn.ivory,btnBorderHover:fn.midGrey,mobileMenuBg:fn.lightIvory},Ye={...hv};function uv(){return window.innerWidth<=768}function um(){if(!uv())return;let e=window.scrollY,t=document.documentElement.scrollHeight-window.innerHeight,n=e+1<=t?e+1:e-1;n<0||(window.scrollTo(0,n),requestAnimationFrame(()=>window.scrollTo(0,e)))}var Hm=0,ud=1,Wm=2;var Do=1,Xm=2,ha=3,ks=0,vn=1,Yn=2,cr=0,ua=1,dd=2,fd=3,pd=4,qm=5;var hr=100,$m=101,Ym=102,Zm=103,Km=104,jm=200,Jm=201,Qm=202,t0=203,md=204,gd=205,e0=206,n0=207,i0=208,s0=209,r0=210,a0=211,o0=212,l0=213,c0=214,$l=0,Yl=1,Zl=2,Kr=3,Kl=4,jl=5,Jl=6,Ql=7,_d=0,h0=1,u0=2,Ui=0,xd=1,vd=2,yd=3,bd=4,Md=5,Sd=6,Uo=7;var wd=300,ur=301,da=302,Cc=303,Rc=304,jr=1e3,si=1001,Jr=1002,mn=1003,d0=1004;var Fo=1005;var _n=1006,Ic=1007;var os=1008;var Zn=1009,Ad=1010,Td=1011,fa=1012,Pc=1013,Mi=1014,li=1015,Kn=1016,Lc=1017,Nc=1018,dr=1020,Ed=35902,Cd=35899,Rd=1021,Id=1022,Si=1023,is=1026,ls=1027,Dc=1028,Uc=1029,zs=1030,Fc=1031;var Oc=1033,Oo=33776,Bo=33777,ko=33778,zo=33779,Bc=35840,kc=35841,zc=35842,Gc=35843,Vc=36196,Hc=37492,Wc=37496,Xc=37488,qc=37489,Go=37490,$c=37491,Yc=37808,Zc=37809,Kc=37810,jc=37811,Jc=37812,Qc=37813,th=37814,eh=37815,nh=37816,ih=37817,sh=37818,rh=37819,ah=37820,oh=37821,lh=36492,ch=36494,hh=36495,uh=36283,dh=36284,Vo=36285,fh=36286;var so=2300,tc=2301,Xl=2302,ed=2303,nd=2400,id=2401,sd=2402;var f0=3200;var ph=0,p0=1,cs="",Qe="srgb",Ps="srgb-linear",ro="linear",Ie="srgb";var ql=7680;var m0=519,g0=512,_0=513,x0=514,Pd=515,v0=516,y0=517,Ld=518,Nd=519,b0=35044;var Dd="300 es",ri=2e3,ao=2001;function dv(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function fv(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Qr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function M0(){let e=Qr("canvas");return e.style.display="block",e}var dm={},ta=null;function Ud(...e){let t="THREE."+e.shift();ta?ta("log",t,...e):console.log(t,...e)}function S0(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ne(...e){e=S0(e);let t="THREE."+e.shift();if(ta)ta("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function re(...e){e=S0(e);let t="THREE."+e.shift();if(ta)ta("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function eo(...e){let t=e.join(" ");t in dm||(dm[t]=!0,ne(...e))}function w0(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var A0={[$l]:$l,[Zl]:Jl,[Kl]:Kl,[Kr]:jl,[Yl]:Yl,[Jl]:Zl,[Ql]:Ql,[jl]:Kr},Li=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pu=Math.PI/180,ec=180/Math.PI;function pa(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[e&255]+wn[e>>8&255]+wn[e>>16&255]+wn[e>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[n&63|128]+wn[n>>8&255]+"-"+wn[n>>16&255]+wn[n>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function pe(e,t,n){return Math.max(t,Math.min(n,e))}function pv(e,t){return(e%t+t)%t}function Lu(e,t,n){return(1-n)*e+n*t}function T0(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Fd(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mv(e,t){if(t.constructor===Float32Array)return e;let n=Fd(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function gv(e,t){if(t.constructor===Float32Array)return e;let n=Fd(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var Vd=class Vd{constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=pe(this.x,t.x,n.x),this.y=pe(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=pe(this.x,t,n),this.y=pe(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vd.prototype.isVector2=!0;var ct=Vd,ai=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*x;g<0&&(u=-u,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let S=Math.acos(g),w=Math.sin(S);m=Math.sin(m*S)/w,o=Math.sin(o*S)/w,l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+x*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+x*o;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[n]=o*p+h*d+l*f-c*u,t[n+1]=l*p+h*u+c*d-o*f,t[n+2]=c*p+h*f+o*u-l*d,t[n+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],d=n[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hd=class Hd{constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(fm.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(fm.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*n-r*s),d=2*(r*i-a*n);return this.x=n+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=pe(this.x,t.x,n.x),this.y=pe(this.y,t.y,n.y),this.z=pe(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=pe(this.x,t,n),this.y=pe(this.y,t,n),this.z=pe(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Nu.copy(this).projectOnVector(t),this.sub(Nu)}reflect(t){return this.sub(Nu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hd.prototype.isVector3=!0;var O=Hd,Nu=new O,fm=new ai,Wd=class Wd{constructor(t,n,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,l,c)}set(t,n,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],S=s[1],w=s[4],v=s[7],E=s[2],A=s[5],_=s[8];return r[0]=a*x+o*S+l*E,r[3]=a*g+o*w+l*A,r[6]=a*m+o*v+l*_,r[1]=c*x+h*S+d*E,r[4]=c*g+h*w+d*A,r[7]=c*m+h*v+d*_,r[2]=u*x+f*S+p*E,r[5]=u*g+f*w+p*A,r[8]=u*m+f*v+p*_,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return n*a*h-n*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=n*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=u*x,t[4]=(h*n-s*l)*x,t[5]=(s*r-o*n)*x,t[6]=f*x,t[7]=(i*l-c*n)*x,t[8]=(a*n-i*r)*x,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(t,n){return eo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Du.makeScale(t,n)),this}rotate(t){return eo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Du.makeRotation(-t)),this}translate(t,n){return eo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Du.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wd.prototype.isMatrix3=!0;var Zt=Wd,Du=new Zt,pm=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mm=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _v(){let e={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Ps]:{primaries:t,whitePoint:i,transfer:ro,toXYZ:pm,fromXYZ:mm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:pm,fromXYZ:mm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),e}var _e=_v();function ns(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Yr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Nr,nc=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Nr===void 0&&(Nr=Qr("canvas")),Nr.width=t.width,Nr.height=t.height;let s=Nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Nr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Qr("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ns(n[i]/255)*255):n[i]=ns(n[i]);return{data:n,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xv=0,ea=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=pa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uu(s[a].image)):r.push(Uu(s[a]))}else r=Uu(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function Uu(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?nc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var vv=0,Fu=new O,xn=class e extends Li{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=si,s=si,r=_n,a=os,o=Si,l=Zn,c=e.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=pa(),this.name="",this.source=new ea(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fu).x}get height(){return this.source.getSize(Fu).y}get depth(){return this.source.getSize(Fu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){ne(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){ne(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jr:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case Jr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jr:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case Jr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=wd;xn.DEFAULT_ANISOTROPY=1;var Xd=class Xd{constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let w=(c+1)/2,v=(f+1)/2,E=(m+1)/2,A=(h+u)/4,_=(d+x)/4,b=(p+g)/4;return w>v&&w>E?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=A/i,r=_/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=A/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=_/r,s=b/r),this.set(i,s,r,n),this}let S=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(d-x)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=pe(this.x,t.x,n.x),this.y=pe(this.y,t.y,n.y),this.z=pe(this.z,t.z,n.z),this.w=pe(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=pe(this.x,t,n),this.y=pe(this.y,t,n),this.z=pe(this.z,t,n),this.w=pe(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xd.prototype.isVector4=!0;var He=Xd,ic=class extends Li{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new He(0,0,t,n),this.scissorTest=!1,this.viewport=new He(0,0,t,n),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:t,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new ea(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends ic{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},oo=class extends xn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sc=class extends xn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ec=class Ec{constructor(t,n,i,s,r,a,o,l,c,h,d,u,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,l,c,h,d,u,f,p,x,g)}set(t,n,i,s,r,a,o,l,c,h,d,u,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ec().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Dr.setFromMatrixColumn(t,0).length(),r=1/Dr.setFromMatrixColumn(t,1).length(),a=1/Dr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;n[0]=l*h,n[4]=-l*d,n[8]=c,n[1]=f+p*c,n[5]=u-x*c,n[9]=-o*l,n[2]=x-u*c,n[6]=p+f*c,n[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;n[0]=u+x*o,n[4]=p*o-f,n[8]=a*c,n[1]=a*d,n[5]=a*h,n[9]=-o,n[2]=f*o-p,n[6]=x+u*o,n[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;n[0]=u-x*o,n[4]=-a*d,n[8]=p+f*o,n[1]=f+p*o,n[5]=a*h,n[9]=x-u*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;n[0]=l*h,n[4]=p*c-f,n[8]=u*c+x,n[1]=l*d,n[5]=x*c+u,n[9]=f*c-p,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;n[0]=l*h,n[4]=x-u*d,n[8]=p*d+f,n[1]=d,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=f*d+p,n[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;n[0]=l*h,n[4]=-d,n[8]=c*h,n[1]=u*d+x,n[5]=a*h,n[9]=f*d-p,n[2]=p*d-f,n[6]=o*h,n[10]=x*d+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yv,t,bv)}lookAt(t,n,i){let s=this.elements;return Gn.subVectors(t,n),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),As.crossVectors(i,Gn),As.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),As.crossVectors(i,Gn)),As.normalize(),Ml.crossVectors(Gn,As),s[0]=As.x,s[4]=Ml.x,s[8]=Gn.x,s[1]=As.y,s[5]=Ml.y,s[9]=Gn.y,s[2]=As.z,s[6]=Ml.z,s[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],S=i[3],w=i[7],v=i[11],E=i[15],A=s[0],_=s[4],b=s[8],B=s[12],L=s[1],H=s[5],z=s[9],st=s[13],I=s[2],Y=s[6],j=s[10],X=s[14],$=s[3],tt=s[7],Z=s[11],lt=s[15];return r[0]=a*A+o*L+l*I+c*$,r[4]=a*_+o*H+l*Y+c*tt,r[8]=a*b+o*z+l*j+c*Z,r[12]=a*B+o*st+l*X+c*lt,r[1]=h*A+d*L+u*I+f*$,r[5]=h*_+d*H+u*Y+f*tt,r[9]=h*b+d*z+u*j+f*Z,r[13]=h*B+d*st+u*X+f*lt,r[2]=p*A+x*L+g*I+m*$,r[6]=p*_+x*H+g*Y+m*tt,r[10]=p*b+x*z+g*j+m*Z,r[14]=p*B+x*st+g*X+m*lt,r[3]=S*A+w*L+v*I+E*$,r[7]=S*_+w*H+v*Y+E*tt,r[11]=S*b+w*z+v*j+E*Z,r[15]=S*B+w*st+v*X+E*lt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],S=l*f-c*u,w=o*f-c*d,v=o*u-l*d,E=a*f-c*h,A=a*u-l*h,_=a*d-o*h;return n*(x*S-g*w+m*v)-i*(p*S-g*E+m*A)+s*(p*w-x*E+m*_)-r*(p*v-x*A+g*_)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return n*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],S=n*o-i*a,w=n*l-s*a,v=n*c-r*a,E=i*l-s*o,A=i*c-r*o,_=s*c-r*l,b=h*x-d*p,B=h*g-u*p,L=h*m-f*p,H=d*g-u*x,z=d*m-f*x,st=u*m-f*g,I=S*st-w*z+v*H+E*L-A*B+_*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/I;return t[0]=(o*st-l*z+c*H)*Y,t[1]=(s*z-i*st-r*H)*Y,t[2]=(x*_-g*A+m*E)*Y,t[3]=(u*A-d*_-f*E)*Y,t[4]=(l*L-a*st-c*B)*Y,t[5]=(n*st-s*L+r*B)*Y,t[6]=(g*v-p*_-m*w)*Y,t[7]=(h*_-u*v+f*w)*Y,t[8]=(a*z-o*L+c*b)*Y,t[9]=(i*L-n*z-r*b)*Y,t[10]=(p*A-x*v+m*S)*Y,t[11]=(d*v-h*A-f*S)*Y,t[12]=(o*B-a*H-l*b)*Y,t[13]=(n*H-i*B+s*b)*Y,t[14]=(x*w-p*E-g*S)*Y,t[15]=(h*E-d*w+u*S)*Y,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,x=a*h,g=a*d,m=o*d,S=l*c,w=l*h,v=l*d,E=i.x,A=i.y,_=i.z;return s[0]=(1-(x+m))*E,s[1]=(f+v)*E,s[2]=(p-w)*E,s[3]=0,s[4]=(f-v)*A,s[5]=(1-(u+m))*A,s[6]=(g+S)*A,s[7]=0,s[8]=(p+w)*_,s[9]=(g-S)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=Dr.set(s[0],s[1],s[2]).length(),o=Dr.set(s[4],s[5],s[6]).length(),l=Dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gi.copy(this);let c=1/a,h=1/o,d=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=d,gi.elements[9]*=d,gi.elements[10]*=d,n.setFromRotationMatrix(gi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,n,i,s,r,a,o=ri,l=!1){let c=this.elements,h=2*r/(n-t),d=2*r/(i-s),u=(n+t)/(n-t),f=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ri)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ao)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,r,a,o=ri,l=!1){let c=this.elements,h=2/(n-t),d=2/(i-s),u=-(n+t)/(n-t),f=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ri)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===ao)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}};Ec.prototype.isMatrix4=!0;var Se=Ec,Dr=new O,gi=new Se,yv=new O(0,0,0),bv=new O(1,1,1),As=new O,Ml=new O,Gn=new O,gm=new Se,_m=new ai,ss=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return gm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gm,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return _m.setFromEuler(this),this.setFromQuaternion(_m,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ss.DEFAULT_ORDER="XYZ";var lo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mv=0,xm=new O,Ur=new ai,Ki=new Se,Sl=new O,Ya=new O,Sv=new O,wv=new ai,vm=new O(1,0,0),ym=new O(0,1,0),bm=new O(0,0,1),Mm={type:"added"},Av={type:"removed"},Fr={type:"childadded",child:null},Ou={type:"childremoved",child:null},oi=class e extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=pa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new O,n=new ss,i=new ai,s=new O(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new Zt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Ur.setFromAxisAngle(t,n),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(t,n){return Ur.setFromAxisAngle(t,n),this.quaternion.premultiply(Ur),this}rotateX(t){return this.rotateOnAxis(vm,t)}rotateY(t){return this.rotateOnAxis(ym,t)}rotateZ(t){return this.rotateOnAxis(bm,t)}translateOnAxis(t,n){return xm.copy(t).applyQuaternion(this.quaternion),this.position.add(xm.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(vm,t)}translateY(t){return this.translateOnAxis(ym,t)}translateZ(t){return this.translateOnAxis(bm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Sl.copy(t):Sl.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Ya,Sl,this.up):Ki.lookAt(Sl,Ya,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(Ki),this.quaternion.premultiply(Ur.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mm),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(Av),Ou.child=t,this.dispatchEvent(Ou),Ou.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mm),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,t,Sv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,wv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(n){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};oi.DEFAULT_UP=new O(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tv={type:"move"},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=n.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Hn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},E0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},wl={h:0,s:0,l:0};function Bu(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var le=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=_e.workingColorSpace){return this.r=t,this.g=n,this.b=i,_e.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=_e.workingColorSpace){if(t=pv(t,1),n=pe(n,0,1),i=pe(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=Bu(a,r,t+1/3),this.g=Bu(a,r,t),this.b=Bu(a,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,n=Qe){function i(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Qe){let i=E0[t.toLowerCase()];return i!==void 0?this.setHex(i,n):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=Yr(t.r),this.g=Yr(t.g),this.b=Yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return _e.workingToColorSpace(An.copy(this),t),Math.round(pe(An.r*255,0,255))*65536+Math.round(pe(An.g*255,0,255))*256+Math.round(pe(An.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=_e.workingColorSpace){_e.workingToColorSpace(An.copy(this),n);let i=An.r,s=An.g,r=An.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=_e.workingColorSpace){return _e.workingToColorSpace(An.copy(this),n),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Qe){_e.workingToColorSpace(An.copy(this),t);let n=An.r,i=An.g,s=An.b;return t!==Qe?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Ts),this.setHSL(Ts.h+t,Ts.s+n,Ts.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Ts),t.getHSL(wl);let i=Lu(Ts.h,wl.h,n),s=Lu(Ts.s,wl.s,n),r=Lu(Ts.l,wl.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new le;le.NAMES=E0;var ia=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},_i=new O,ji=new O,ku=new O,Ji=new O,Or=new O,Br=new O,Sm=new O,zu=new O,Gu=new O,Vu=new O,Hu=new He,Wu=new He,Xu=new He,Is=class e{constructor(t=new O,n=new O,i=new O){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),_i.subVectors(t,n),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){_i.subVectors(s,n),ji.subVectors(i,n),ku.subVectors(t,n);let a=_i.dot(_i),o=_i.dot(ji),l=_i.dot(ku),c=ji.dot(ji),h=ji.dot(ku),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(t,n,i,s,r,a,o,l){return this.getBarycoord(t,n,i,s,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(a,Ji.y),l.addScaledVector(o,Ji.z),l)}static getInterpolatedAttribute(t,n,i,s,r,a){return Hu.setScalar(0),Wu.setScalar(0),Xu.setScalar(0),Hu.fromBufferAttribute(t,n),Wu.fromBufferAttribute(t,i),Xu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hu,r.x),a.addScaledVector(Wu,r.y),a.addScaledVector(Xu,r.z),a}static isFrontFacing(t,n,i,s){return _i.subVectors(i,n),ji.subVectors(t,n),_i.cross(ji).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),_i.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,a,o;Or.subVectors(s,i),Br.subVectors(r,i),zu.subVectors(t,i);let l=Or.dot(zu),c=Br.dot(zu);if(l<=0&&c<=0)return n.copy(i);Gu.subVectors(t,s);let h=Or.dot(Gu),d=Br.dot(Gu);if(h>=0&&d<=h)return n.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),n.copy(i).addScaledVector(Or,a);Vu.subVectors(t,r);let f=Or.dot(Vu),p=Br.dot(Vu);if(p>=0&&f<=p)return n.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),n.copy(i).addScaledVector(Br,o);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Sm.subVectors(r,s),o=(d-h)/(d-h+(f-p)),n.copy(s).addScaledVector(Sm,o);let m=1/(g+x+u);return a=x*m,o=u*m,n.copy(i).addScaledVector(Or,a).addScaledVector(Br,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ni=class{constructor(t=new O(1/0,1/0,1/0),n=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(xi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(xi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=xi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Al.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Al.copy(i.boundingBox)),Al.applyMatrix4(t.matrixWorld),this.union(Al)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Za),Tl.subVectors(this.max,Za),kr.subVectors(t.a,Za),zr.subVectors(t.b,Za),Gr.subVectors(t.c,Za),Es.subVectors(zr,kr),Cs.subVectors(Gr,zr),Qs.subVectors(kr,Gr);let n=[0,-Es.z,Es.y,0,-Cs.z,Cs.y,0,-Qs.z,Qs.y,Es.z,0,-Es.x,Cs.z,0,-Cs.x,Qs.z,0,-Qs.x,-Es.y,Es.x,0,-Cs.y,Cs.x,0,-Qs.y,Qs.x,0];return!qu(n,kr,zr,Gr,Tl)||(n=[1,0,0,0,1,0,0,0,1],!qu(n,kr,zr,Gr,Tl))?!1:(El.crossVectors(Es,Cs),n=[El.x,El.y,El.z],qu(n,kr,zr,Gr,Tl))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new O,new O,new O,new O,new O,new O,new O,new O],xi=new O,Al=new Ni,kr=new O,zr=new O,Gr=new O,Es=new O,Cs=new O,Qs=new O,Za=new O,Tl=new O,El=new O,tr=new O;function qu(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){tr.fromArray(e,r);let o=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=t.dot(tr),c=n.dot(tr),h=i.dot(tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Je=new O,Cl=new ct,Ev=0,Wn=class extends Li{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ev++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=b0,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?Fd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Cl.fromBufferAttribute(this,n),Cl.applyMatrix3(t),this.setXY(n,Cl.x,Cl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Je.fromBufferAttribute(this,n),Je.applyMatrix3(t),this.setXYZ(n,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Je.fromBufferAttribute(this,n),Je.applyMatrix4(t),this.setXYZ(n,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Je.fromBufferAttribute(this,n),Je.applyNormalMatrix(t),this.setXYZ(n,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Je.fromBufferAttribute(this,n),Je.transformDirection(t),this.setXYZ(n,Je.x,Je.y,Je.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):mv(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):gv(t,this.array)}};var co=class extends Wn{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var ho=class extends Wn{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var xe=class extends Wn{constructor(t,n,i){super(new Float32Array(t),n,i)}},Cv=new Ni,Ka=new O,$u=new O,Ls=class{constructor(t=new O,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):Cv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ka.subVectors(t,this.center);let n=Ka.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Ka,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($u.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ka.copy(t.center).add($u)),this.expandByPoint(Ka.copy(t.center).sub($u))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rv=0,ii=new Se,Yu=new oi,Vr=new O,Vn=new Ni,ja=new Ni,pn=new O,sn=class e extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=pa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dv(t)?ho:co)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,n,i){return ii.makeTranslation(t,n,i),this.applyMatrix4(ii),this}scale(t,n,i){return ii.makeScale(t,n,i),this.applyMatrix4(ii),this}lookAt(t){return Yu.lookAt(t),Yu.updateMatrix(),this.applyMatrix4(Yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];ja.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(Vn.min,ja.min),Vn.expandByPoint(pn),pn.addVectors(Vn.max,ja.max),Vn.expandByPoint(pn)):(Vn.expandByPoint(ja.min),Vn.expandByPoint(ja.max))}Vn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(pn));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pn.fromBufferAttribute(o,c),l&&(Vr.fromBufferAttribute(t,c),pn.add(Vr)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Wn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new O,l[B]=new O;let h=new O,d=new O,u=new O,f=new ct,p=new ct,x=new ct,g=new O,m=new O;function S(B,L,H){c[B]=c[L]=c[H]=1,h.fromBufferAttribute(i,B),d.fromBufferAttribute(i,L),u.fromBufferAttribute(i,H),f.fromBufferAttribute(r,B),p.fromBufferAttribute(r,L),x.fromBufferAttribute(r,H),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let z=1/(p.x*x.y-x.x*p.y);isFinite(z)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(z),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(z),o[B].add(g),o[L].add(g),o[H].add(g),l[B].add(m),l[L].add(m),l[H].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let B=0,L=w.length;B<L;++B){let H=w[B],z=H.start,st=H.count;for(let I=z,Y=z+st;I<Y;I+=3)S(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new O,E=new O,A=new O,_=new O;function b(B){A.fromBufferAttribute(s,B),_.copy(A);let L=o[B];v.copy(L),v.sub(A.multiplyScalar(A.dot(L))).normalize(),E.crossVectors(_,L);let z=E.dot(l[B])<0?-1:1;a.setXYZW(B,v.x,v.y,v.z,z)}for(let B=0,L=i.count;B<L;++B)c[B]&&b(B);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Wn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,x),a.fromBufferAttribute(n,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=n.count;u<f;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)pn.fromBufferAttribute(t,n),pn.normalize(),t.setXYZ(n,pn.x,pn.y,pn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new Wn(u,h,d)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zu=new O,Iv=new O,Pv=new Zt,vi=class{constructor(t=new O(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Zu.subVectors(i,n).cross(Iv.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(Zu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||Pv.getNormalMatrix(t),s=this.coplanarPoint(Zu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Lv=0,Ns=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=pa(),this.name="",this.type="Material",this.blending=ua,this.side=ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=md,this.blendDst=gd,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=m0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ql,this.stencilZFail=ql,this.stencilZPass=ql,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){ne(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){ne(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new vi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ct().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ts=new O,Ku=new O,Rl=new O,Il=new O,rc=class{constructor(t=new O,n=new O(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=ts.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,n),ts.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Ku.copy(t).add(n).multiplyScalar(.5),Rl.copy(n).sub(t).normalize(),Il.copy(this.origin).sub(Ku);let r=t.distanceTo(n)*.5,a=-this.direction.dot(Rl),o=Il.dot(this.direction),l=-Il.dot(Rl),c=Il.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ku).addScaledVector(Rl,u),f}intersectSphere(t,n){if(t.radius<0)return null;ts.subVectors(t.center,this.origin);let i=ts.dot(this.direction),s=ts.dot(ts)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,n,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=n.x-a.x,x=n.y-a.y,g=n.z-a.z,m=i.x-a.x,S=i.y-a.y,w=i.z-a.z,v=Math.abs(l),E=Math.abs(c),A=Math.abs(h),_,b,B,L,H,z,st,I,Y,j,X,$;if(v>=E&&v>=A?(B=l,z=d,Y=p,$=m,l>=0?(_=c,b=h,L=u,H=f,st=x,I=g,j=S,X=w):(_=h,b=c,L=f,H=u,st=g,I=x,j=w,X=S)):E>=A?(B=c,z=u,Y=x,$=S,c>=0?(_=h,b=l,L=f,H=d,st=g,I=p,j=w,X=m):(_=l,b=h,L=d,H=f,st=p,I=g,j=m,X=w)):(B=h,z=f,Y=g,$=w,h>=0?(_=l,b=c,L=d,H=u,st=p,I=x,j=m,X=S):(_=c,b=l,L=u,H=d,st=x,I=p,j=S,X=m)),B===0)return null;let tt=_/B,Z=b/B,lt=1/B,Tt=L-tt*z,Bt=H-Z*z,at=st-tt*Y,bt=I-Z*Y,Nt=j-tt*$,nt=X-Z*$,k=Nt*bt-nt*at,D=Tt*nt-Bt*Nt,N=at*Bt-bt*Tt;if(s){if(k<0||D<0||N<0)return null}else if((k<0||D<0||N<0)&&(k>0||D>0||N>0))return null;let G=k+D+N;if(G===0)return null;let ht=lt*(k*z+D*Y+N*$);return(G>0?ht<0:ht>0)?null:this.at(ht/G,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yi=class extends Ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=_d,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wm=new Se,er=new rc,Pl=new Ls,Am=new O,Ll=new O,Nl=new O,Dl=new O,ju=new O,Ul=new O,Tm=new O,Fl=new O,We=class extends oi{constructor(t=new sn,n=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ul.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(ju.fromBufferAttribute(d,t),a?Ul.addScaledVector(ju,h):Ul.addScaledVector(ju.sub(n),h))}n.add(Ul)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(r),er.copy(t.ray).recast(t.near),!(Pl.containsPoint(er.origin)===!1&&(er.intersectSphere(Pl,Am)===null||er.origin.distanceToSquared(Am)>(t.far-t.near)**2))&&(wm.copy(r).invert(),er.copy(t.ray).applyMatrix4(wm),!(i.boundingBox!==null&&er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,er)))}_computeIntersections(t,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),w=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=S,E=w;v<E;v+=3){let A=o.getX(v),_=o.getX(v+1),b=o.getX(v+2);s=Ol(this,m,t,i,c,h,d,A,_,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let S=o.getX(g),w=o.getX(g+1),v=o.getX(g+2);s=Ol(this,a,t,i,c,h,d,S,w,v),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=S,E=w;v<E;v+=3){let A=v,_=v+1,b=v+2;s=Ol(this,m,t,i,c,h,d,A,_,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let S=g,w=g+1,v=g+2;s=Ol(this,a,t,i,c,h,d,S,w,v),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function Nv(e,t,n,i,s,r,a,o){let l;if(t.side===vn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ks,o),l===null)return null;Fl.copy(o),Fl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Fl);return c<n.near||c>n.far?null:{distance:c,point:Fl.clone(),object:e}}function Ol(e,t,n,i,s,r,a,o,l,c){e.getVertexPosition(o,Ll),e.getVertexPosition(l,Nl),e.getVertexPosition(c,Dl);let h=Nv(e,t,n,i,Ll,Nl,Dl,Tm);if(h){let d=new O;Is.getBarycoord(Tm,Ll,Nl,Dl,d),s&&(h.uv=Is.getInterpolatedAttribute(s,o,l,c,d,new ct)),r&&(h.uv1=Is.getInterpolatedAttribute(r,o,l,c,d,new ct)),a&&(h.normal=Is.getInterpolatedAttribute(a,o,l,c,d,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};Is.getNormal(Ll,Nl,Dl,u.normal),h.face=u,h.barycoord=d}return h}var uo=class extends xn{constructor(t=null,n=1,i=1,s,r,a,o,l,c=mn,h=mn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sa=class extends Wn{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hr=new Se,Em=new Se,Bl=[],Cm=new Ni,Dv=new Se,Ja=new We,Qa=new Ls,fo=class extends We{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new sa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Dv)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Hr),Cm.copy(t.boundingBox).applyMatrix4(Hr),this.boundingBox.union(Cm)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Hr),Qa.copy(t.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Qa)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,n){let i=this.matrixWorld,s=this.count;if(Ja.geometry=this.geometry,Ja.material=this.material,Ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qa.copy(this.boundingSphere),Qa.applyMatrix4(i),t.ray.intersectsSphere(Qa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hr),Em.multiplyMatrices(i,Hr),Ja.matrixWorld=Em,Ja.raycast(t,Bl);for(let a=0,o=Bl.length;a<o;a++){let l=Bl[a];l.instanceId=r,l.object=this,n.push(l)}Bl.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new sa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new uo(new Float32Array(s*this.count),s,this.count,Dc,li));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nr=new Ls,Uv=new ct(.5,.5),kl=new O,ir=class{constructor(t=new vi,n=new vi,i=new vi,s=new vi,r=new vi,a=new vi){this.planes=[t,n,i,s,r,a]}set(t,n,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=ri,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],S=r[12],w=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,m-p,E-S).normalize(),s[1].setComponents(c+a,f+h,m+p,E+S).normalize(),s[2].setComponents(c+o,f+d,m+x,E+w).normalize(),s[3].setComponents(c-o,f-d,m-x,E-w).normalize(),i)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,f-u,m-g,E-v).normalize();else if(s[4].setComponents(c-l,f-u,m-g,E-v).normalize(),n===ri)s[5].setComponents(c+l,f+u,m+g,E+v).normalize();else if(n===ao)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(t){nr.center.set(0,0,0);let n=Uv.distanceTo(t.center);return nr.radius=.7071067811865476+n,nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(kl.x=s.normal.x>0?t.max.x:t.min.x,kl.y=s.normal.y>0?t.max.y:t.min.y,kl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(kl)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rm=new Se,ac=class e{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let r=n[s];Rm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ir),i[s].setFromProjectionMatrix(Rm,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new ir),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}};var po=class extends xn{constructor(t,n,i,s,r=_n,a=_n,o,l,c){super(t,n,i,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function d(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var mo=class extends xn{constructor(t=[],n=ur,i,s,r,a,o,l,c,h){super(t,n,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},go=class extends xn{constructor(t,n,i,s,r,a,o,l,c){super(t,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rs=class extends xn{constructor(t,n,i=Mi,s,r,a,o=mn,l=mn,c,h=is,d=1){if(h!==is&&h!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:n,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ea(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},_o=class extends rs{constructor(t,n=Mi,i=ur,s,r,a=mn,o=mn,l,c=is){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,n,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},xo=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ds=class e extends sn{constructor(t=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,n,t,a,r,0),p("z","y","x",1,-1,i,n,-t,a,r,1),p("x","z","y",1,1,t,i,n,s,a,2),p("x","z","y",1,-1,t,i,-n,s,a,3),p("x","y","z",1,-1,t,n,i,s,r,4),p("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(d,2));function p(x,g,m,S,w,v,E,A,_,b,B){let L=v/_,H=E/b,z=v/2,st=E/2,I=A/2,Y=_+1,j=b+1,X=0,$=0,tt=new O;for(let Z=0;Z<j;Z++){let lt=Z*H-st;for(let Tt=0;Tt<Y;Tt++){let Bt=Tt*L-z;tt[x]=Bt*S,tt[g]=lt*w,tt[m]=I,c.push(tt.x,tt.y,tt.z),tt[x]=0,tt[g]=0,tt[m]=A>0?1:-1,h.push(tt.x,tt.y,tt.z),d.push(Tt/_),d.push(1-Z/b),X+=1}}for(let Z=0;Z<b;Z++)for(let lt=0;lt<_;lt++){let Tt=u+lt+Y*Z,Bt=u+lt+Y*(Z+1),at=u+(lt+1)+Y*(Z+1),bt=u+(lt+1)+Y*Z;l.push(Tt,Bt,bt),l.push(Bt,at,bt),$+=6}o.addGroup(f,$,B),f+=$,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var sr=class e extends sn{constructor(t=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],g=i/2,m=0;S(),a===!1&&(t>0&&w(!0),n>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(f,2));function S(){let v=new O,E=new O,A=0,_=(n-t)/i;for(let b=0;b<=r;b++){let B=[],L=b/r,H=L*(n-t)+t;for(let z=0;z<=s;z++){let st=z/s,I=st*l+o,Y=Math.sin(I),j=Math.cos(I);E.x=H*Y,E.y=-L*i+g,E.z=H*j,d.push(E.x,E.y,E.z),v.set(Y,_,j).normalize(),u.push(v.x,v.y,v.z),f.push(st,1-L),B.push(p++)}x.push(B)}for(let b=0;b<s;b++)for(let B=0;B<r;B++){let L=x[B][b],H=x[B+1][b],z=x[B+1][b+1],st=x[B][b+1];(t>0||B!==0)&&(h.push(L,H,st),A+=3),(n>0||B!==r-1)&&(h.push(H,z,st),A+=3)}c.addGroup(m,A,0),m+=A}function w(v){let E=p,A=new ct,_=new O,b=0,B=v===!0?t:n,L=v===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,g*L,0),u.push(0,L,0),f.push(.5,.5),p++;let H=p;for(let z=0;z<=s;z++){let I=z/s*l+o,Y=Math.cos(I),j=Math.sin(I);_.x=B*j,_.y=g*L,_.z=B*Y,d.push(_.x,_.y,_.z),u.push(0,L,0),A.x=Y*.5+.5,A.y=j*.5*L+.5,f.push(A.x,A.y),p++}for(let z=0;z<s;z++){let st=E+z,I=H+z;v===!0?h.push(I,I+1,st):h.push(I+1,I,st),b+=3}c.addGroup(m,b,v===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,n){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=n||(a.isVector2?new ct:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new O,s=[],r=[],a=[],o=new O,l=new Se;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(pe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(n===!0){let f=Math.acos(pe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ra=class extends qn{constructor(t=0,n=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,n=new ct){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},oc=class extends ra{constructor(t,n,i,s,r,a){super(t,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Od(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var Im=new O,Pm=new O,Ju=new Od,Qu=new Od,td=new Od,rr=class extends qn{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new O){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Pm.subVectors(s[0],s[1]).add(s[0]),c=Pm);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Im.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Im),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Ju.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,g),Qu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,g),td.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Ju.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Qu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),td.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Ju.calc(l),Qu.calc(l),td.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lm(e,t,n,i,s){let r=(i-t)*.5,a=(s-n)*.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function Fv(e,t){let n=1-e;return n*n*t}function Ov(e,t){return 2*(1-e)*e*t}function Bv(e,t){return e*e*t}function no(e,t,n,i){return Fv(e,t)+Ov(e,n)+Bv(e,i)}function kv(e,t){let n=1-e;return n*n*n*t}function zv(e,t){let n=1-e;return 3*n*n*e*t}function Gv(e,t){return 3*(1-e)*e*e*t}function Vv(e,t){return e*e*e*t}function io(e,t,n,i,s){return kv(e,t)+zv(e,n)+Gv(e,i)+Vv(e,s)}var vo=class extends qn{constructor(t=new ct,n=new ct,i=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new ct){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(io(t,s.x,r.x,a.x,o.x),io(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lc=class extends qn{constructor(t=new O,n=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new O){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(io(t,s.x,r.x,a.x,o.x),io(t,s.y,r.y,a.y,o.y),io(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yo=class extends qn{constructor(t=new ct,n=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new ct){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new ct){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends qn{constructor(t=new O,n=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new O){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new O){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bo=class extends qn{constructor(t=new ct,n=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new ct){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(no(t,s.x,r.x,a.x),no(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends qn{constructor(t=new O,n=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new O){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(no(t,s.x,r.x,a.x),no(t,s.y,r.y,a.y),no(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new ct){let i=n,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Lm(o,l.x,c.x,h.x,d.x),Lm(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new ct().fromArray(s))}return this}},hc=Object.freeze({__proto__:null,ArcCurve:oc,CatmullRomCurve3:rr,CubicBezierCurve:vo,CubicBezierCurve3:lc,EllipseCurve:ra,LineCurve:yo,LineCurve3:cc,QuadraticBezierCurve:bo,QuadraticBezierCurve3:Mo,SplineCurve:So}),uc=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hc[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new hc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Di=class extends uc{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new yo(this.currentPoint.clone(),new ct(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let r=new bo(this.currentPoint.clone(),new ct(t,n),new ct(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,r,a){let o=new vo(this.currentPoint.clone(),new ct(t,n),new ct(i,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new So(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,n+l,i,s,r,a),this}absarc(t,n,i,s,r,a){return this.absellipse(t,n,i,i,s,r,a),this}ellipse(t,n,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,n+h,i,s,r,a,o,l),this}absellipse(t,n,i,s,r,a,o,l){let c=new ra(t,n,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wo=class extends Di{constructor(t){super(t),this.uuid=pa(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new Di().fromJSON(s))}return this}};function Hv(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=C0(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Yv(e,t,r,n)),e.length>80*n){o=e[0],l=e[1];let h=o,d=l;for(let u=n;u<s;u+=n){let f=e[u],p=e[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ao(r,a,n,o,l,c,0),a}function C0(e,t,n,i,s){let r;if(s===ry(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=Nm(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=Nm(a/i|0,e[a],e[a+1],r);return r&&aa(r,r.next)&&(Eo(r),r=r.next),r}function ar(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(aa(n,n.next)||Ve(n.prev,n,n.next)===0)){if(Eo(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Ao(e,t,n,i,s,r,a){if(!e)return;!a&&r&&Qv(e,i,s,r);let o=e;for(;e.prev!==e.next;){let l=e.prev,c=e.next;if(r?Xv(e,i,s,r):Wv(e)){t.push(l.i,e.i,c.i),Eo(e),e=c.next,o=c.next;continue}if(e=c,e===o){a?a===1?(e=qv(ar(e),t),Ao(e,t,n,i,s,r,2)):a===2&&$v(e,t,n,i,s,r):Ao(ar(e),t,n,i,s,r,1);break}}}function Wv(e){let t=e.prev,n=e,i=e.next;if(Ve(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&to(s,o,r,l,a,c,p.x,p.y)&&Ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Xv(e,t,n,i){let s=e.prev,r=e,a=e.next;if(Ve(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),x=Math.max(o,l,c),g=Math.max(h,d,u),m=rd(f,p,t,n,i),S=rd(x,g,t,n,i),w=e.prevZ,v=e.nextZ;for(;w&&w.z>=m&&v&&v.z<=S;){if(w.x>=f&&w.x<=x&&w.y>=p&&w.y<=g&&w!==s&&w!==a&&to(o,h,l,d,c,u,w.x,w.y)&&Ve(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&to(o,h,l,d,c,u,v.x,v.y)&&Ve(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=m;){if(w.x>=f&&w.x<=x&&w.y>=p&&w.y<=g&&w!==s&&w!==a&&to(o,h,l,d,c,u,w.x,w.y)&&Ve(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&to(o,h,l,d,c,u,v.x,v.y)&&Ve(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function qv(e,t){let n=e;do{let i=n.prev,s=n.next.next;!aa(i,s)&&I0(i,n,n.next,s)&&To(i,s)&&To(s,i)&&(t.push(i.i,n.i,s.i),Eo(n),Eo(n.next),n=e=s),n=n.next}while(n!==e);return ar(n)}function $v(e,t,n,i,s,r){let a=e;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ny(a,o)){let l=P0(a,o);a=ar(a,a.next),l=ar(l,l.next),Ao(a,t,n,i,s,r,0),Ao(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function Yv(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=C0(e,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(ey(c))}s.sort(Zv);for(let r=0;r<s.length;r++)n=Kv(s[r],n);return n}function Zv(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function Kv(e,t){let n=jv(e,t);if(!n)return t;let i=P0(n,e);return ar(i,i.next),ar(n,n.next)}function jv(e,t){let n=t,i=e.x,s=e.y,r=-1/0,a;if(aa(e,n))return n;do{if(aa(e,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r&&(r=d,a=n.x<n.next.x?n:n.next,d===i))return a}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&R0(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);To(n,e)&&(d<h||d===h&&(n.x>a.x||n.x===a.x&&Jv(a,n)))&&(a=n,h=d)}n=n.next}while(n!==o);return a}function Jv(e,t){return Ve(e.prev,e,t.prev)<0&&Ve(t.next,e,e.next)<0}function Qv(e,t,n,i){let s=e;do s.z===0&&(s.z=rd(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,ty(s)}function ty(e){let t,n=1;do{let i=e,s;e=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:e=s,s.prevZ=r,r=s;i=a}r.nextZ=null,n*=2}while(t>1);return e}function rd(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function ey(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function R0(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function to(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&R0(e,t,n,i,s,r,a,o)}function ny(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!iy(e,t)&&(To(e,t)&&To(t,e)&&sy(e,t)&&(Ve(e.prev,e,t.prev)||Ve(e,t.prev,t))||aa(e,t)&&Ve(e.prev,e,e.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function aa(e,t){return e.x===t.x&&e.y===t.y}function I0(e,t,n,i){let s=Gl(Ve(e,t,n)),r=Gl(Ve(e,t,i)),a=Gl(Ve(n,i,e)),o=Gl(Ve(n,i,t));return!!(s!==r&&a!==o||s===0&&zl(e,n,t)||r===0&&zl(e,i,t)||a===0&&zl(n,e,i)||o===0&&zl(n,t,i))}function zl(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Gl(e){return e>0?1:e<0?-1:0}function iy(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&I0(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function To(e,t){return Ve(e.prev,e,e.next)<0?Ve(e,t,e.next)>=0&&Ve(e,e.prev,t)>=0:Ve(e,t,e.prev)<0||Ve(e,e.next,t)<0}function sy(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function P0(e,t){let n=ad(e.i,e.x,e.y),i=ad(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Nm(e,t,n,i){let s=ad(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Eo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ad(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ry(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}var od=class{static triangulate(t,n,i=2){return Hv(t,n,i)}},Pi=class e{static area(t){let n=t.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],r=[];Dm(t),Um(i,t);let a=t.length;n.forEach(Dm);for(let l=0;l<n.length;l++)s.push(a),a+=n[l].length,Um(i,n[l]);let o=od.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Dm(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Um(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Co=class e extends sn{constructor(t=new wo([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new xe(s,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,d=n.depth!==void 0?n.depth:1,u=n.bevelEnabled!==void 0?n.bevelEnabled:!0,f=n.bevelThickness!==void 0?n.bevelThickness:.2,p=n.bevelSize!==void 0?n.bevelSize:f-.1,x=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,m=n.extrudePath,S=n.UVGenerator!==void 0?n.UVGenerator:ay,w,v=!1,E,A,_,b;if(m){w=m.getSpacedPoints(h),v=!0,u=!1;let T=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,T),A=new O,_=new O,b=new O}u||(g=0,f=0,p=0,x=0);let B=o.extractPoints(c),L=B.shape,H=B.holes;if(!Pi.isClockWise(L)){L=L.reverse();for(let T=0,q=H.length;T<q;T++){let U=H[T];Pi.isClockWise(U)&&(H[T]=U.reverse())}}function st(T){let U=10000000000000001e-36,Q=T[0];for(let K=1;K<=T.length;K++){let dt=K%T.length,ft=T[dt],V=ft.x-Q.x,R=ft.y-Q.y,rt=V*V+R*R,P=Math.max(Math.abs(ft.x),Math.abs(ft.y),Math.abs(Q.x),Math.abs(Q.y)),Gt=U*P*P;if(rt<=Gt){T.splice(dt,1),K--;continue}Q=ft}}st(L),H.forEach(st);let I=H.length,Y=L;for(let T=0;T<I;T++){let q=H[T];L=L.concat(q)}function j(T,q,U){return q||re("ExtrudeGeometry: vec does not exist"),T.clone().addScaledVector(q,U)}let X=L.length;function $(T,q,U){let Q,K,dt,ft=T.x-q.x,V=T.y-q.y,R=U.x-T.x,rt=U.y-T.y,P=ft*ft+V*V,Gt=ft*rt-V*R;if(Math.abs(Gt)>Number.EPSILON){let Jt=Math.sqrt(P),se=Math.sqrt(R*R+rt*rt),vt=q.x-V/Jt,oe=q.y+ft/Jt,Vt=U.x-rt/se,ee=U.y+R/se,C=((Vt-vt)*rt-(ee-oe)*R)/(ft*rt-V*R);Q=vt+ft*C-T.x,K=oe+V*C-T.y;let y=Q*Q+K*K;if(y<=2)return new ct(Q,K);dt=Math.sqrt(y/2)}else{let Jt=!1;ft>Number.EPSILON?R>Number.EPSILON&&(Jt=!0):ft<-Number.EPSILON?R<-Number.EPSILON&&(Jt=!0):Math.sign(V)===Math.sign(rt)&&(Jt=!0),Jt?(Q=-V,K=ft,dt=Math.sqrt(P)):(Q=ft,K=V,dt=Math.sqrt(P/2))}return new ct(Q/dt,K/dt)}let tt=[];for(let T=0,q=Y.length,U=q-1,Q=T+1;T<q;T++,U++,Q++)U===q&&(U=0),Q===q&&(Q=0),tt[T]=$(Y[T],Y[U],Y[Q]);let Z=[],lt,Tt=tt.concat();for(let T=0,q=I;T<q;T++){let U=H[T];lt=[];for(let Q=0,K=U.length,dt=K-1,ft=Q+1;Q<K;Q++,dt++,ft++)dt===K&&(dt=0),ft===K&&(ft=0),lt[Q]=$(U[Q],U[dt],U[ft]);Z.push(lt),Tt=Tt.concat(lt)}let Bt;if(g===0)Bt=Pi.triangulateShape(Y,H);else{let T=[],q=[];for(let U=0;U<g;U++){let Q=U/g,K=f*Math.cos(Q*Math.PI/2),dt=p*Math.sin(Q*Math.PI/2)+x;for(let ft=0,V=Y.length;ft<V;ft++){let R=j(Y[ft],tt[ft],dt);D(R.x,R.y,-K),Q===0&&T.push(R)}for(let ft=0,V=I;ft<V;ft++){let R=H[ft];lt=Z[ft];let rt=[];for(let P=0,Gt=R.length;P<Gt;P++){let Jt=j(R[P],lt[P],dt);D(Jt.x,Jt.y,-K),Q===0&&rt.push(Jt)}Q===0&&q.push(rt)}}Bt=Pi.triangulateShape(T,q)}let at=Bt.length,bt=p+x;for(let T=0;T<X;T++){let q=u?j(L[T],Tt[T],bt):L[T];v?(_.copy(E.normals[0]).multiplyScalar(q.x),A.copy(E.binormals[0]).multiplyScalar(q.y),b.copy(w[0]).add(_).add(A),D(b.x,b.y,b.z)):D(q.x,q.y,0)}for(let T=1;T<=h;T++)for(let q=0;q<X;q++){let U=u?j(L[q],Tt[q],bt):L[q];v?(_.copy(E.normals[T]).multiplyScalar(U.x),A.copy(E.binormals[T]).multiplyScalar(U.y),b.copy(w[T]).add(_).add(A),D(b.x,b.y,b.z)):D(U.x,U.y,d/h*T)}for(let T=g-1;T>=0;T--){let q=T/g,U=f*Math.cos(q*Math.PI/2),Q=p*Math.sin(q*Math.PI/2)+x;for(let K=0,dt=Y.length;K<dt;K++){let ft=j(Y[K],tt[K],Q);D(ft.x,ft.y,d+U)}for(let K=0,dt=H.length;K<dt;K++){let ft=H[K];lt=Z[K];for(let V=0,R=ft.length;V<R;V++){let rt=j(ft[V],lt[V],Q);v?D(rt.x,rt.y+w[h-1].y,w[h-1].x+U):D(rt.x,rt.y,d+U)}}}Nt(),nt();function Nt(){let T=s.length/3;if(u){let q=0,U=X*q;for(let Q=0;Q<at;Q++){let K=Bt[Q];N(K[2]+U,K[1]+U,K[0]+U)}q=h+g*2,U=X*q;for(let Q=0;Q<at;Q++){let K=Bt[Q];N(K[0]+U,K[1]+U,K[2]+U)}}else{for(let q=0;q<at;q++){let U=Bt[q];N(U[2],U[1],U[0])}for(let q=0;q<at;q++){let U=Bt[q];N(U[0]+X*h,U[1]+X*h,U[2]+X*h)}}i.addGroup(T,s.length/3-T,0)}function nt(){let T=s.length/3,q=0;k(Y,q),q+=Y.length;for(let U=0,Q=H.length;U<Q;U++){let K=H[U];k(K,q),q+=K.length}i.addGroup(T,s.length/3-T,1)}function k(T,q){let U=T.length;for(;--U>=0;){let Q=U,K=U-1;K<0&&(K=T.length-1);for(let dt=0,ft=h+g*2;dt<ft;dt++){let V=X*dt,R=X*(dt+1),rt=q+Q+V,P=q+K+V,Gt=q+K+R,Jt=q+Q+R;G(rt,P,Gt,Jt)}}}function D(T,q,U){l.push(T),l.push(q),l.push(U)}function N(T,q,U){ht(T),ht(q),ht(U);let Q=s.length/3,K=S.generateTopUV(i,s,Q-3,Q-2,Q-1);gt(K[0]),gt(K[1]),gt(K[2])}function G(T,q,U,Q){ht(T),ht(q),ht(Q),ht(q),ht(U),ht(Q);let K=s.length/3,dt=S.generateSideWallUV(i,s,K-6,K-3,K-2,K-1);gt(dt[0]),gt(dt[1]),gt(dt[3]),gt(dt[1]),gt(dt[2]),gt(dt[3])}function ht(T){s.push(l[T*3+0]),s.push(l[T*3+1]),s.push(l[T*3+2])}function gt(T){r.push(T.x),r.push(T.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return oy(n,i,t)}static fromJSON(t,n){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=n[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new hc[s.type]().fromJSON(s)),new e(i,t.options)}},ay={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,a),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-d),new ct(u,1-p),new ct(x,1-m)]:[new ct(o,1-l),new ct(h,1-d),new ct(f,1-p),new ct(g,1-m)]}};function oy(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var or=class e extends sn{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=n/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let S=m*u-a;for(let w=0;w<c;w++){let v=w*d-r;p.push(v,-S,0),x.push(0,0,1),g.push(w/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let w=S+c*m,v=S+c*(m+1),E=S+1+c*(m+1),A=S+1+c*m;f.push(w,v,A),f.push(v,E,A)}this.setIndex(f),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var lr=class e extends sn{constructor(t=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new O,u=new O,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let S=[],w=m/i,v=a+w*o,E=t*Math.cos(v),A=Math.sqrt(t*t-E*E),_=0;m===0&&a===0?_=.5/n:m===i&&l===Math.PI&&(_=-.5/n);for(let b=0;b<=n;b++){let B=b/n,L=s+B*r;d.x=-A*Math.cos(L),d.y=E,d.z=A*Math.sin(L),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(B+_,1-w),S.push(c++)}h.push(S)}for(let m=0;m<i;m++)for(let S=0;S<n;S++){let w=h[m][S+1],v=h[m][S],E=h[m+1][S],A=h[m+1][S+1];(m!==0||a>0)&&f.push(w,v,A),(m!==i-1||l<Math.PI)&&f.push(v,E,A)}this.setIndex(f),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var oa=class e extends sn{constructor(t=1,n=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new O,f=new O,p=new O;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let m=0;m<=s;m++){let S=m/s*r;f.x=(t+n*Math.cos(g))*Math.cos(S),f.y=(t+n*Math.cos(g))*Math.sin(S),f.z=n*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(S),u.y=t*Math.sin(S),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,S=(s+1)*(x-1)+g-1,w=(s+1)*(x-1)+g,v=(s+1)*x+g;l.push(m,S,v),l.push(S,w,v)}this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var la=class e extends sn{constructor(t=new Mo(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),n=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(n,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new ct,h=new O,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(f,2));function x(){for(let w=0;w<n;w++)g(w);g(r===!1?n:0),S(),m()}function g(w){h=t.getPointAt(w/n,h);let v=a.normals[w],E=a.binormals[w];for(let A=0;A<=s;A++){let _=A/s*Math.PI*2,b=Math.sin(_),B=-Math.cos(_);l.x=B*v.x+b*E.x,l.y=B*v.y+b*E.y,l.z=B*v.z+b*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let w=1;w<=n;w++)for(let v=1;v<=s;v++){let E=(s+1)*(w-1)+(v-1),A=(s+1)*w+(v-1),_=(s+1)*w+v,b=(s+1)*(w-1)+v;p.push(E,A,b),p.push(A,_,b)}}function S(){for(let w=0;w<=n;w++)for(let v=0;v<=s;v++)c.x=w/n,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new e(new hc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function fr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Fm(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(Fm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Tn(e){let t={};for(let n=0;n<e.length;n++){let i=fr(e[n]);for(let s in i)t[s]=i[s]}return t}function Fm(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ly(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Bd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var L0={clone:fr,merge:Tn},cy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cy,this.fragmentShader=hy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=ly(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new le().setHex(s.value);break;case"v2":this.uniforms[i].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new He().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Se().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},dc=class extends Dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ro=class extends Ns{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ph,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fc=class extends Ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=f0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pc=class extends Ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Wr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Vl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Us=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],t<s)break e}a=n.length;break n}if(!(t>=r)){let o=n[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],t>=r)break e}a=i,i=0;break n}break t}for(;i<a;){let o=i+a>>>1;t<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mc=class extends Us{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nd,endingEnd:nd}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case id:r=t,o=2*n-i;break;case sd:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case id:a=t,l=2*i-n;break;case sd:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-n)/(s-n),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,S=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,w=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+S*a[c+E]+w*a[l+E]+v*a[d+E];return r}},gc=class extends Us{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-n)/(s-n),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},_c=class extends Us{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xc=class extends Us{interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-n)/(s-n),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*u+p*2,S=d[m],w=d[m+1],v=t*u+p*2,E=h[v],A=h[v+1],_=dy(i,n,S,E,s);r[p]=N0(_,x,w,A,g)}return r}};function N0(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function uy(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function dy(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=N0(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=uy(r,t,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $n=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wr(n,this.TimeBufferType),this.values=Wr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Wr(t.times,Array),values:Wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Vl(t.settings)&&(i.settings={inTangents:Wr(t.settings.inTangents,Array),outTangents:Wr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new xc(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case so:n=this.InterpolantFactoryMethodDiscrete;break;case tc:n=this.InterpolantFactoryMethodLinear;break;case Xl:n=this.InterpolantFactoryMethodSmooth;break;case ed:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ne("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return tc;case this.InterpolantFactoryMethodSmooth:return Xl;case this.InterpolantFactoryMethodBezier:return ed}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;Vl(this.settings)&&(Om(this.settings.inTangents,t),Om(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;Vl(this.settings)&&(Bm(this.settings.inTangents,t),Bm(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){re("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&fv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let x=n[d+p];if(x!==n[u+p]||x!==n[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)n[u+f]=n[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,Vl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Om(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Bm(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=tc;var Fs=class extends $n{constructor(t,n,i){super(t,n,i)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=so;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends $n{constructor(t,n,i,s){super(t,n,i,s)}};vc.prototype.ValueTypeName="color";var yc=class extends $n{constructor(t,n,i,s){super(t,n,i,s)}};yc.prototype.ValueTypeName="number";var bc=class extends Us{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let h=c+o;c!==h;c+=4)ai.slerpFlat(r,0,a,c-o,a,c,l);return r}},Io=class extends $n{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new bc(this.times,this.values,this.getValueSize(),t)}};Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends $n{constructor(t,n,i){super(t,n,i)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=so;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends $n{constructor(t,n,i,s){super(t,n,i,s)}};Mc.prototype.ValueTypeName="vector";var Zr={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(km(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!km(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function km(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Sc=class{constructor(t,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},D0=new Sc,as=class{constructor(t){this.manager=t!==void 0?t:D0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};as.DEFAULT_MATERIAL_NAME="__DEFAULT";var es={},ld=class extends Error{constructor(t,n){super(t),this.response=n}},Po=class extends as{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,n,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Zr.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{n&&n(r),this.manager.itemEnd(t)},0);return}if(es[t]!==void 0){es[t].push({onLoad:n,onProgress:i,onError:s});return}es[t]=[],es[t].push({onLoad:n,onProgress:i,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=es[t],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,x=0,g=new ReadableStream({start(m){S();function S(){d.read().then(({done:w,value:v})=>{if(w)m.close();else{x+=v.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let A=0,_=h.length;A<_;A++){let b=h[A];b.onProgress&&b.onProgress(E)}m.enqueue(v),S()}},w=>{m.error(w)})}}});return new Response(g)}else throw new ld(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Zr.add(`file:${t}`,c);let h=es[t];delete es[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=es[t];if(h===void 0)throw this.manager.itemError(t),c;delete es[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xr=new WeakMap,wc=class extends as{constructor(t){super(t)}load(t,n,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Zr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){n&&n(a),r.manager.itemEnd(t)},0);else{let d=Xr.get(a);d===void 0&&(d=[],Xr.set(a,d)),d.push({onLoad:n,onError:s})}return a}let o=Qr("img");function l(){h(),n&&n(this);let d=Xr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Xr.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Zr.remove(`image:${t}`);let u=Xr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}Xr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Zr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Lo=class extends as{constructor(t){super(t)}load(t,n,i,s){let r=new xn,a=new wc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,n!==void 0&&n(r)},i,s),r}};var Hl=new O,Wl=new ai,Ii=new O,No=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hl,Wl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Wl,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(Hl,Wl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Wl,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Rs=new O,zm=new ct,Gm=new ct,Rn=class extends No{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=ec*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ec*2*Math.atan(Math.tan(Pu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,n){return this.getViewBounds(t,zm,Gm),n.subVectors(Gm,zm)}setViewOffset(t,n,i,s,r,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Pu*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var Ac=class extends No{constructor(t=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var qr=-90,$r=1,Bs=class extends oi{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(qr,$r,t,n);s.layers=this.layers,this.add(s);let r=new Rn(qr,$r,t,n);r.layers=this.layers,this.add(r);let a=new Rn(qr,$r,t,n);a.layers=this.layers,this.add(a);let o=new Rn(qr,$r,t,n);o.layers=this.layers,this.add(o);let l=new Rn(qr,$r,t,n);l.layers=this.layers,this.add(l);let c=new Rn(qr,$r,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(t===ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ao)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Tc=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var kd="\\[\\]\\.:\\/",fy=new RegExp("["+kd+"]","g"),zd="[^"+kd+"]",py="[^"+kd.replace("\\.","")+"]",my=/((?:WC+[\/:])*)/.source.replace("WC",zd),gy=/(WCOD+)?/.source.replace("WCOD",py),_y=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zd),xy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zd),vy=new RegExp("^"+my+gy+_y+xy+"$"),yy=["material","materials","bones","map"],cd=class{constructor(t,n,i){let s=i||Fe.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Fe=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fy,"")}static parseTrackName(t){let n=vy.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);yy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=n.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=cd;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nT=new Float32Array(1);var qd=class qd{constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let r=this.elements;return r[0]=t,r[2]=n,r[1]=i,r[3]=s,this}};qd.prototype.isMatrix2=!0;var hd=qd,Vm=new ct,ca=class{constructor(t=new ct(1/0,1/0),n=new ct(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Vm.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vm).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var bi=class{constructor(){this.type="ShapePath",this.color=new le,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,n){return this.currentPath=new Di,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,n),this}lineTo(t,n){return this.currentPath.lineTo(t,n),this}quadraticCurveTo(t,n,i,s){return this.currentPath.quadraticCurveTo(t,n,i,s),this}bezierCurveTo(t,n,i,s,r,a){return this.currentPath.bezierCurveTo(t,n,i,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,d=c.length;for(let u=0,f=d-1;u<d;f=u++){let p=c[u],x=c[f];p.y>l.y!=x.y>l.y&&l.x<(x.x-p.x)*(l.y-p.y)/(x.y-p.y)+p.x&&(h=!h)}return h}function n(l,c){let h=c.getCenter(new ct);if(t(h,l))return h;let d=h.y,u=[],f=l.length;for(let p=0;p<f;p++){let x=l[p],g=l[(p+1)%f];if(x.y>d!=g.y>d){let m=x.x+(d-x.y)*(g.x-x.x)/(g.y-x.y);u.push(m)}}return u.length>1&&(u.sort((p,x)=>p-x),h.x=(u[0]+u[1])/2),h}let i=this.userData.style&&this.userData.style.fillRule||"nonzero";i!=="nonzero"&&i!=="evenodd"&&(ne('Fill-rule "'+i+'" is not supported, falling back to "nonzero".'),i="nonzero");let s=i==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Pi.area(c);if(h===0)continue;let d=new ca;for(let u=0;u<c.length;u++)d.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:n(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new wo;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new Di;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function Gd(e,t,n,i){let s=by(i);switch(n){case Rd:return e*t;case Dc:return e*t/s.components*s.byteLength;case Uc:return e*t/s.components*s.byteLength;case zs:return e*t*2/s.components*s.byteLength;case Fc:return e*t*2/s.components*s.byteLength;case Id:return e*t*3/s.components*s.byteLength;case Si:return e*t*4/s.components*s.byteLength;case Oc:return e*t*4/s.components*s.byteLength;case Oo:case Bo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ko:case zo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case kc:case Gc:return Math.max(e,16)*Math.max(t,8)/4;case Bc:case zc:return Math.max(e,8)*Math.max(t,8)/2;case Vc:case Hc:case Xc:case qc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Wc:case Go:case $c:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case jc:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case th:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case eh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case nh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ih:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case sh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case rh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ah:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case oh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case lh:case ch:case hh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case uh:case dh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Vo:case fh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function by(e){switch(e){case Zn:case Ad:return{byteLength:1,components:1};case fa:case Td:case Kn:return{byteLength:2,components:1};case Lc:case Nc:return{byteLength:2,components:4};case Mi:case Pc:case li:return{byteLength:4,components:1};case Ed:case Cd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ng(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Ry(e){let t=new WeakMap;function n(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=e.SHORT;else if(c instanceof Uint32Array)f=e.UNSIGNED_INT;else if(c instanceof Int32Array)f=e.INT;else if(c instanceof Int8Array)f=e.BYTE;else if(c instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];e.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Iy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Py=`#ifdef USE_ALPHAHASH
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
#endif`,Ly=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ny=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fy=`#ifdef USE_AOMAP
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
#endif`,Oy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,By=`#ifdef USE_BATCHING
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
#endif`,ky=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hy=`#ifdef USE_IRIDESCENCE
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
#endif`,Wy=`#ifdef USE_BUMPMAP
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
#endif`,Xy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$y=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ky=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qy=`#define PI 3.141592653589793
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
} // validated`,t2=`vec3 transformedNormal = objectNormal;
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
#endif`,e2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r2="gl_FragColor = linearToOutputTexel( gl_FragColor );",a2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o2=`#ifdef USE_ENVMAP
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
#endif`,l2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,c2=`#ifdef USE_ENVMAP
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
#endif`,h2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u2=`#ifdef USE_ENVMAP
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
#endif`,d2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g2=`#ifdef USE_GRADIENTMAP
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
}`,_2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y2=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,b2=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,M2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T2=`PhysicalMaterial material;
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
#endif`,E2=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,C2=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,R2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,I2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P2=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,L2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k2=`#if defined( USE_POINTS_UV )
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
#endif`,z2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H2=`#if defined( USE_MORPHCOLORS )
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
#endif`,W2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X2=`#ifdef USE_MORPHTARGETS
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
#endif`,q2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J2=`#ifdef USE_NORMALMAP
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
#endif`,Q2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,d3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p3=`float getShadowMask() {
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
}`,m3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g3=`#ifdef USE_SKINNING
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
#endif`,_3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x3=`#ifdef USE_SKINNING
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
#endif`,v3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S3=`#ifdef USE_TRANSMISSION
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
#endif`,w3=`#ifdef USE_TRANSMISSION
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
#endif`,A3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I3=`uniform sampler2D t2D;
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
}`,P3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L3=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U3=`#include <common>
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
}`,F3=`#if DEPTH_PACKING == 3200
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
}`,O3=`#define DISTANCE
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
}`,B3=`#define DISTANCE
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
}`,k3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G3=`uniform float scale;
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
}`,V3=`uniform vec3 diffuse;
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
}`,H3=`#include <common>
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
}`,W3=`uniform vec3 diffuse;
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
}`,X3=`#define LAMBERT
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
}`,q3=`#define LAMBERT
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
}`,$3=`#define MATCAP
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
}`,Y3=`#define MATCAP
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
}`,Z3=`#define NORMAL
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
}`,K3=`#define NORMAL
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
}`,j3=`#define PHONG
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
}`,J3=`#define PHONG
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
}`,Q3=`#define STANDARD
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
}`,tb=`#define STANDARD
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
}`,eb=`#define TOON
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
}`,nb=`#define TOON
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
}`,ib=`uniform float size;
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
}`,sb=`uniform vec3 diffuse;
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
}`,rb=`#include <common>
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
}`,ab=`uniform vec3 color;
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
}`,ob=`uniform float rotation;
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
}`,lb=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Iy,alphahash_pars_fragment:Py,alphamap_fragment:Ly,alphamap_pars_fragment:Ny,alphatest_fragment:Dy,alphatest_pars_fragment:Uy,aomap_fragment:Fy,aomap_pars_fragment:Oy,batching_pars_vertex:By,batching_vertex:ky,begin_vertex:zy,beginnormal_vertex:Gy,bsdfs:Vy,iridescence_fragment:Hy,bumpmap_pars_fragment:Wy,clipping_planes_fragment:Xy,clipping_planes_pars_fragment:qy,clipping_planes_pars_vertex:$y,clipping_planes_vertex:Yy,color_fragment:Zy,color_pars_fragment:Ky,color_pars_vertex:jy,color_vertex:Jy,common:Qy,defaultnormal_vertex:t2,displacementmap_pars_vertex:e2,displacementmap_vertex:n2,emissivemap_fragment:i2,emissivemap_pars_fragment:s2,colorspace_fragment:r2,colorspace_pars_fragment:a2,envmap_fragment:o2,envmap_common_pars_fragment:l2,envmap_pars_fragment:c2,envmap_pars_vertex:h2,envmap_physical_pars_fragment:b2,envmap_vertex:u2,fog_vertex:d2,fog_pars_vertex:f2,fog_fragment:p2,fog_pars_fragment:m2,gradientmap_pars_fragment:g2,lightmap_pars_fragment:_2,lights_lambert_fragment:x2,lights_lambert_pars_fragment:v2,lights_pars_begin:y2,lights_toon_fragment:M2,lights_toon_pars_fragment:S2,lights_phong_fragment:w2,lights_phong_pars_fragment:A2,lights_physical_fragment:T2,lights_physical_pars_fragment:E2,lights_fragment_begin:C2,lights_fragment_maps:R2,lights_fragment_end:I2,lightprobes_pars_fragment:P2,logdepthbuf_fragment:L2,logdepthbuf_pars_fragment:N2,logdepthbuf_pars_vertex:D2,logdepthbuf_vertex:U2,map_fragment:F2,map_pars_fragment:O2,map_particle_fragment:B2,map_particle_pars_fragment:k2,metalnessmap_fragment:z2,metalnessmap_pars_fragment:G2,morphinstance_vertex:V2,morphcolor_vertex:H2,morphnormal_vertex:W2,morphtarget_pars_vertex:X2,morphtarget_vertex:q2,normal_fragment_begin:$2,normal_fragment_maps:Y2,normal_pars_fragment:Z2,normal_pars_vertex:K2,normal_vertex:j2,normalmap_pars_fragment:J2,clearcoat_normal_fragment_begin:Q2,clearcoat_normal_fragment_maps:t3,clearcoat_pars_fragment:e3,iridescence_pars_fragment:n3,opaque_fragment:i3,packing:s3,premultiplied_alpha_fragment:r3,project_vertex:a3,dithering_fragment:o3,dithering_pars_fragment:l3,roughnessmap_fragment:c3,roughnessmap_pars_fragment:h3,shadowmap_pars_fragment:u3,shadowmap_pars_vertex:d3,shadowmap_vertex:f3,shadowmask_pars_fragment:p3,skinbase_vertex:m3,skinning_pars_vertex:g3,skinning_vertex:_3,skinnormal_vertex:x3,specularmap_fragment:v3,specularmap_pars_fragment:y3,tonemapping_fragment:b3,tonemapping_pars_fragment:M3,transmission_fragment:S3,transmission_pars_fragment:w3,uv_pars_fragment:A3,uv_pars_vertex:T3,uv_vertex:E3,worldpos_vertex:C3,background_vert:R3,background_frag:I3,backgroundCube_vert:P3,backgroundCube_frag:L3,cube_vert:N3,cube_frag:D3,depth_vert:U3,depth_frag:F3,distance_vert:O3,distance_frag:B3,equirect_vert:k3,equirect_frag:z3,linedashed_vert:G3,linedashed_frag:V3,meshbasic_vert:H3,meshbasic_frag:W3,meshlambert_vert:X3,meshlambert_frag:q3,meshmatcap_vert:$3,meshmatcap_frag:Y3,meshnormal_vert:Z3,meshnormal_frag:K3,meshphong_vert:j3,meshphong_frag:J3,meshphysical_vert:Q3,meshphysical_frag:tb,meshtoon_vert:eb,meshtoon_frag:nb,points_vert:ib,points_frag:sb,shadow_vert:rb,shadow_frag:ab,sprite_vert:ob,sprite_frag:lb},Ut={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Oi={basic:{uniforms:Tn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Tn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Tn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Tn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Tn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new le(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Tn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Tn([Ut.points,Ut.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Tn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Tn([Ut.common,Ut.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Tn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Tn([Ut.sprite,Ut.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:Tn([Ut.common,Ut.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:Tn([Ut.lights,Ut.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Oi.physical={uniforms:Tn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var mh={r:0,b:0,g:0},cb=new Se,ig=new Zt;ig.set(-1,0,0,0,1,0,0,0,1);function hb(e,t,n,i,s,r){let a=new le(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let v=S.backgroundBlurriness>0;w=t.get(w,v)}return w}function p(S){let w=!1,v=f(S);v===null?g(a,o):v&&v.isColor&&(g(v,1),w=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(e.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function x(S,w){let v=f(w);v&&v.isCubeTexture?(c===void 0&&(c=new We(new Ds(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:fr(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cb.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ig),c.material.toneMapped=_e.getTransfer(v.colorSpace)!==Ie,(h!==v||d!==v.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=e.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new We(new or(2,2),new Dn({name:"BackgroundMaterial",uniforms:fr(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=_e.getTransfer(v.colorSpace)!==Ie,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=e.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function g(S,w){S.getRGB(mh,Bd(e)),n.buffers.color.setClear(mh.r,mh.g,mh.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),o=w,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,g(a,o)},render:p,addToRenderList:x,dispose:m}}function ub(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(H,z,st,I,Y){let j=!1,X=d(H,I,st,z);r!==X&&(r=X,c(r.object)),j=f(H,I,st,Y),j&&p(H,I,st,Y),Y!==null&&t.update(Y,e.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,v(H,z,st,I),Y!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return e.createVertexArray()}function c(H){return e.bindVertexArray(H)}function h(H){return e.deleteVertexArray(H)}function d(H,z,st,I){let Y=I.wireframe===!0,j=i[z.id];j===void 0&&(j={},i[z.id]=j);let X=H.isInstancedMesh===!0?H.id:0,$=j[X];$===void 0&&($={},j[X]=$);let tt=$[st.id];tt===void 0&&(tt={},$[st.id]=tt);let Z=tt[Y];return Z===void 0&&(Z=u(l()),tt[Y]=Z),Z}function u(H){let z=[],st=[],I=[];for(let Y=0;Y<n;Y++)z[Y]=0,st[Y]=0,I[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:st,attributeDivisors:I,object:H,attributes:{},index:null}}function f(H,z,st,I){let Y=r.attributes,j=z.attributes,X=0,$=st.getAttributes();for(let tt in $)if($[tt].location>=0){let lt=Y[tt],Tt=j[tt];if(Tt===void 0&&(tt==="instanceMatrix"&&H.instanceMatrix&&(Tt=H.instanceMatrix),tt==="instanceColor"&&H.instanceColor&&(Tt=H.instanceColor)),lt===void 0||lt.attribute!==Tt||Tt&&lt.data!==Tt.data)return!0;X++}return r.attributesNum!==X||r.index!==I}function p(H,z,st,I){let Y={},j=z.attributes,X=0,$=st.getAttributes();for(let tt in $)if($[tt].location>=0){let lt=j[tt];lt===void 0&&(tt==="instanceMatrix"&&H.instanceMatrix&&(lt=H.instanceMatrix),tt==="instanceColor"&&H.instanceColor&&(lt=H.instanceColor));let Tt={};Tt.attribute=lt,lt&&lt.data&&(Tt.data=lt.data),Y[tt]=Tt,X++}r.attributes=Y,r.attributesNum=X,r.index=I}function x(){let H=r.newAttributes;for(let z=0,st=H.length;z<st;z++)H[z]=0}function g(H){m(H,0)}function m(H,z){let st=r.newAttributes,I=r.enabledAttributes,Y=r.attributeDivisors;st[H]=1,I[H]===0&&(e.enableVertexAttribArray(H),I[H]=1),Y[H]!==z&&(e.vertexAttribDivisor(H,z),Y[H]=z)}function S(){let H=r.newAttributes,z=r.enabledAttributes;for(let st=0,I=z.length;st<I;st++)z[st]!==H[st]&&(e.disableVertexAttribArray(st),z[st]=0)}function w(H,z,st,I,Y,j,X){X===!0?e.vertexAttribIPointer(H,z,st,Y,j):e.vertexAttribPointer(H,z,st,I,Y,j)}function v(H,z,st,I){x();let Y=I.attributes,j=st.getAttributes(),X=z.defaultAttributeValues;for(let $ in j){let tt=j[$];if(tt.location>=0){let Z=Y[$];if(Z===void 0&&($==="instanceMatrix"&&H.instanceMatrix&&(Z=H.instanceMatrix),$==="instanceColor"&&H.instanceColor&&(Z=H.instanceColor)),Z!==void 0){let lt=Z.normalized,Tt=Z.itemSize,Bt=t.get(Z);if(Bt===void 0)continue;let at=Bt.buffer,bt=Bt.type,Nt=Bt.bytesPerElement,nt=bt===e.INT||bt===e.UNSIGNED_INT||Z.gpuType===Pc;if(Z.isInterleavedBufferAttribute){let k=Z.data,D=k.isInterleavedBuffer===!0?k.stride:k.itemSize,N=Z.offset;if(k.isInstancedInterleavedBuffer||k.isInstancedBufferAttribute){for(let G=0;G<tt.locationSize;G++)m(tt.location+G,k.meshPerAttribute);H.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let G=0;G<tt.locationSize;G++)g(tt.location+G);e.bindBuffer(e.ARRAY_BUFFER,at);for(let G=0;G<tt.locationSize;G++)w(tt.location+G,Tt/tt.locationSize,bt,lt,D*Nt,(N+Tt/tt.locationSize*G)*Nt,nt)}else{if(Z.isInstancedBufferAttribute){for(let k=0;k<tt.locationSize;k++)m(tt.location+k,Z.meshPerAttribute);H.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let k=0;k<tt.locationSize;k++)g(tt.location+k);e.bindBuffer(e.ARRAY_BUFFER,at);for(let k=0;k<tt.locationSize;k++)w(tt.location+k,Tt/tt.locationSize,bt,lt,Tt*Nt,Tt/tt.locationSize*k*Nt,nt)}}else if(X!==void 0){let lt=X[$];if(lt!==void 0)switch(lt.length){case 2:e.vertexAttrib2fv(tt.location,lt);break;case 3:e.vertexAttrib3fv(tt.location,lt);break;case 4:e.vertexAttrib4fv(tt.location,lt);break;default:e.vertexAttrib1fv(tt.location,lt)}}}}S()}function E(){B();for(let H in i){let z=i[H];for(let st in z){let I=z[st];for(let Y in I){let j=I[Y];for(let X in j)h(j[X].object),delete j[X];delete I[Y]}}delete i[H]}}function A(H){if(i[H.id]===void 0)return;let z=i[H.id];for(let st in z){let I=z[st];for(let Y in I){let j=I[Y];for(let X in j)h(j[X].object),delete j[X];delete I[Y]}}delete i[H.id]}function _(H){for(let z in i){let st=i[z];for(let I in st){let Y=st[I];if(Y[H.id]===void 0)continue;let j=Y[H.id];for(let X in j)h(j[X].object),delete j[X];delete Y[H.id]}}}function b(H){for(let z in i){let st=i[z],I=H.isInstancedMesh===!0?H.id:0,Y=st[I];if(Y!==void 0){for(let j in Y){let X=Y[j];for(let $ in X)h(X[$].object),delete X[$];delete Y[j]}delete st[I],Object.keys(st).length===0&&delete i[z]}}}function B(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:L,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function db(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){h!==0&&(e.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function fb(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Si&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Zn&&_!==li&&!b&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:v,maxSamples:E,samples:A}}function pb(e){let t=this,n=null,i=0,s=!1,r=!1,a=new vi,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=e.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let S=r?0:i,w=S*4,v=m.clippingState||null;l.value=v,v=h(p,u,w,f);for(let E=0;E!==w;++E)v[E]=n[E];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,v=f;w!==x;++w,v+=4)a.copy(d[w]).applyMatrix4(S,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var pr=class extends Xn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new mo(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ds(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:cr});r.uniforms.tEquirect.value=n;let a=new We(s,r),o=n.minFilter;return n.minFilter===os&&(n.minFilter=_n),new Bs(1,10,this).update(t,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,s);t.setRenderTarget(r)}},U0=256,mb=3,gb=20,sg=256,rg=16,_b=3,xb=new O,vb=new le,ga=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new We(new Ds(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=xb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(vb));let g=new Bs(i,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=B0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=O0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(U0,T0(t))}_fromTexture(t,n){t.mapping===ur||t.mapping===da?this._setSize(t.image.length===0?U0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=F0(t,!1,!1),i=Math.log2(t)-mb;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=F0(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=n;let a=t.width>>n;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===ur||t.mapping===da?(this._cubemapMaterial===null&&(this._cubemapMaterial=B0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=O0()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yb(),this._integrationMaterial=bb());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/rg);for(let a=0;a<=i;a++){let o=e.lodToRoughness(a,i);if(a>i-_b)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(sg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=Mb());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function F0(e,t,n){return new pr(e,{minFilter:os,generateMipmaps:t,type:Kn,colorSpace:Ps,depthBuffer:n})}function Xo(e,t,n){return new Dn({name:e,uniforms:t,vertexShader:de.cube_vert,fragmentShader:n,side:vn,blending:cr,depthTest:!1,depthWrite:!1})}function yb(){return Xo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function bb(){return Xo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Mb(){return Xo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function O0(){return Xo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function B0(){return Xo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sb(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Cc||f===Rc)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new pr(p.height);return x.fromEquirectangularTexture(e,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Cc||f===Rc,x=f===ur||f===da;if(p||x){let g=n.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new ga(e)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{let S=u.image;return p&&S&&S.height>0||x&&S&&l(S)?(i===null&&(i=new ga(e)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Cc?u.mapping=ur:f===Rc&&(u.mapping=da),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=n.get(f);p!==void 0&&(n.delete(f),p.dispose())}function d(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function wb(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&eo("WebGLRenderer: "+i+" extension not supported."),s}}}function Ab(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],e.ARRAY_BUFFER)}function d(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let S=x!==null?x.array.length:g.array.length/3-1,w=g.count>=65535?ho:co,v=new w(Math.ceil(S/3)*6,1),E=v.array;if(x!==null){let _=x.array;m=x.version;for(let b=0,B=0;b<S;b+=3){let L=_[b+0],H=_[b+1],z=_[b+2];E[B++]=L,E[B++]=H,E[B++]=H,E[B++]=z,E[B++]=z,E[B++]=L}}else{m=g.version;for(let _=0,b=0;_<S;_+=3){let B=_+0,L=_+1,H=_+2;E[b++]=B,E[b++]=L,E[b++]=L,E[b++]=H,E[b++]=H,E[b++]=B}}v.version=m;let A=r.get(p);A&&t.remove(A),r.set(p,v)}function u(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Tb(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){e.drawElements(i,u,r,d*a),n.update(u,i,1)}function c(d,u,f){f!==0&&(e.drawElementsInstanced(i,u,r,d*a,f),n.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Eb(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:re("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Cb(e,t,n){let i=new WeakMap,s=new He;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let B=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let v=o.attributes.position.count*w,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let A=new Float32Array(v*E*4*d),_=new oo(A,v,E,d);_.type=li,_.needsUpdate=!0;let b=w*4;for(let L=0;L<d;L++){let H=g[L],z=m[L],st=S[L],I=v*E*4*L;for(let Y=0;Y<H.count;Y++){let j=Y*b;f===!0&&(s.fromBufferAttribute(H,Y),A[I+j+0]=s.x,A[I+j+1]=s.y,A[I+j+2]=s.z,A[I+j+3]=0),p===!0&&(s.fromBufferAttribute(z,Y),A[I+j+4]=s.x,A[I+j+5]=s.y,A[I+j+6]=s.z,A[I+j+7]=0),x===!0&&(s.fromBufferAttribute(st,Y),A[I+j+8]=s.x,A[I+j+9]=s.y,A[I+j+10]=s.z,A[I+j+11]=st.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new ct(v,E)},i.set(o,u),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",p),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function Rb(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:o}}var Ib={[xd]:"LINEAR_TONE_MAPPING",[vd]:"REINHARD_TONE_MAPPING",[yd]:"CINEON_TONE_MAPPING",[bd]:"ACES_FILMIC_TONE_MAPPING",[Sd]:"AGX_TONE_MAPPING",[Uo]:"NEUTRAL_TONE_MAPPING",[Md]:"CUSTOM_TONE_MAPPING"};function Pb(e,t,n,i,s,r){let a=new Xn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new sn;h.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xe([0,2,0,0,2,0],2));let d=new dc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new We(h,d),f=new Ac(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,S=null,w=[],v=!1;this.setSize=function(E,A){a.setSize(E,A),o!==null&&o.setSize(E,A),l!==null&&l.setSize(E,A);for(let _=0;_<w.length;_++){let b=w[_];b.setSize&&b.setSize(E,A)}},this.setEffects=function(E){w=E,v=w.length>0&&w[0].isRenderPass===!0;let A=a.width,_=a.height;w.length>0&&o===null&&(o=new Xn(A,_,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(A,_,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&w.some(B=>B.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new rs(A,_),r===!0&&(c.format=ls,c.type=dr)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let B=0;B<w.length;B++){let L=w[B];L.setSize&&L.setSize(A,_),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(E,A){if(g||E.toneMapping===Ui&&w.length===0)return!1;if(S=A,A!==null){let _=A.width,b=A.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return v===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=Ui,!0},this.hasRenderPass=function(){return v},this.end=function(E,A){E.toneMapping=m,g=!0;let _=a,b=o;for(let B=0;B<w.length;B++){let L=w[B];L.enabled!==!1&&(L.render(E,b,_,A),L.needsSwap!==!1&&(_=b,b=b===o?l:o))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,d.defines={},_e.getTransfer(p)===Ie&&(d.defines.SRGB_TRANSFER="");let B=Ib[x];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(S),E.render(u,f),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var ag=new xn,og=new rs(1,1),lg=new _o(1),cg=new oo,hg=new sc,ug=new mo,k0=[],z0=[],G0=new Float32Array(16),V0=new Float32Array(9),H0=new Float32Array(4);function _a(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=k0[s];if(r===void 0&&(r=new Float32Array(s),k0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function rn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function an(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function xh(e,t){let n=z0[t];n===void 0&&(n=new Int32Array(t),z0[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Lb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Nb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rn(n,t))return;e.uniform2fv(this.addr,t),an(n,t)}}function Db(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(rn(n,t))return;e.uniform3fv(this.addr,t),an(n,t)}}function Ub(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rn(n,t))return;e.uniform4fv(this.addr,t),an(n,t)}}function Fb(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(rn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),an(n,t)}else{if(rn(n,i))return;H0.set(i),e.uniformMatrix2fv(this.addr,!1,H0),an(n,i)}}function Ob(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(rn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),an(n,t)}else{if(rn(n,i))return;V0.set(i),e.uniformMatrix3fv(this.addr,!1,V0),an(n,i)}}function Bb(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(rn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),an(n,t)}else{if(rn(n,i))return;G0.set(i),e.uniformMatrix4fv(this.addr,!1,G0),an(n,i)}}function kb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function zb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rn(n,t))return;e.uniform2iv(this.addr,t),an(n,t)}}function Gb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rn(n,t))return;e.uniform3iv(this.addr,t),an(n,t)}}function Vb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rn(n,t))return;e.uniform4iv(this.addr,t),an(n,t)}}function Hb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Wb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rn(n,t))return;e.uniform2uiv(this.addr,t),an(n,t)}}function Xb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rn(n,t))return;e.uniform3uiv(this.addr,t),an(n,t)}}function qb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rn(n,t))return;e.uniform4uiv(this.addr,t),an(n,t)}}function vh(e){return e.version===0&&(e.compareFunction=Nd,e.needsUpdate=!0),e}function $b(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?r=vh(og):r=ag,n.setTexture2D(t||r,s)}function Yb(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||hg,s)}function Zb(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=vh(lg):r=ug,n.setTextureCube(t||r,s)}function Kb(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||cg,s)}function jb(e){switch(e){case 5126:return Lb;case 35664:return Nb;case 35665:return Db;case 35666:return Ub;case 35674:return Fb;case 35675:return Ob;case 35676:return Bb;case 5124:case 35670:return kb;case 35667:case 35671:return zb;case 35668:case 35672:return Gb;case 35669:case 35673:return Vb;case 5125:return Hb;case 36294:return Wb;case 36295:return Xb;case 36296:return qb;case 35678:case 36198:case 36298:case 36306:case 35682:return $b;case 35679:case 36299:case 36307:return Yb;case 35680:case 36300:case 36308:case 36293:return Zb;case 36289:case 36303:case 36311:case 36292:return Kb}}function Jb(e,t){e.uniform1fv(this.addr,t)}function Qb(e,t){let n=_a(t,this.size,2);e.uniform2fv(this.addr,n)}function tM(e,t){let n=_a(t,this.size,3);e.uniform3fv(this.addr,n)}function eM(e,t){let n=_a(t,this.size,4);e.uniform4fv(this.addr,n)}function nM(e,t){let n=_a(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function iM(e,t){let n=_a(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function sM(e,t){let n=_a(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function rM(e,t){e.uniform1iv(this.addr,t)}function aM(e,t){e.uniform2iv(this.addr,t)}function oM(e,t){e.uniform3iv(this.addr,t)}function lM(e,t){e.uniform4iv(this.addr,t)}function cM(e,t){e.uniform1uiv(this.addr,t)}function hM(e,t){e.uniform2uiv(this.addr,t)}function uM(e,t){e.uniform3uiv(this.addr,t)}function dM(e,t){e.uniform4uiv(this.addr,t)}function fM(e,t,n){let i=this.cache,s=t.length,r=xh(n,s);rn(i,r)||(e.uniform1iv(this.addr,r),an(i,r));let a;this.type===e.SAMPLER_2D_SHADOW?a=vh(og):a=ag;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function pM(e,t,n){let i=this.cache,s=t.length,r=xh(n,s);rn(i,r)||(e.uniform1iv(this.addr,r),an(i,r));for(let a=0;a!==s;++a)n.setTexture3D(t[a]||hg,r[a])}function mM(e,t,n){let i=this.cache,s=t.length,r=xh(n,s);rn(i,r)||(e.uniform1iv(this.addr,r),an(i,r));let a;this.type===e.SAMPLER_CUBE_SHADOW?a=vh(lg):a=ug;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function gM(e,t,n){let i=this.cache,s=t.length,r=xh(n,s);rn(i,r)||(e.uniform1iv(this.addr,r),an(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||cg,r[a])}function _M(e){switch(e){case 5126:return Jb;case 35664:return Qb;case 35665:return tM;case 35666:return eM;case 35674:return nM;case 35675:return iM;case 35676:return sM;case 5124:case 35670:return rM;case 35667:case 35671:return aM;case 35668:case 35672:return oM;case 35669:case 35673:return lM;case 5125:return cM;case 36294:return hM;case 36295:return uM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return fM;case 35679:case 36299:case 36307:return pM;case 35680:case 36300:case 36308:case 36293:return mM;case 36289:case 36303:case 36311:case 36292:return gM}}var Zd=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=jb(n.type)}},Kd=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=_M(n.type)}},jd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,n[o.id],i)}}},$d=/(\w+)(\])?(\[|\.)?/g;function W0(e,t){e.seq.push(t),e.map[t.id]=t}function xM(e,t,n){let i=e.name,s=i.length;for($d.lastIndex=0;;){let r=$d.exec(i),a=$d.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){W0(n,c===void 0?new Zd(o,e,t):new Kd(o,e,t));break}else{let d=n.map[o];d===void 0&&(d=new jd(o),W0(n,d)),n=d}}}var ma=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(n,a),l=t.getUniformLocation(n,o.name);xM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in n&&i.push(a)}return i}};function X0(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var vM=37297,yM=0;function bM(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var q0=new Zt;function MM(e){_e._getMatrix(q0,_e.workingColorSpace,e);let t=`mat3( ${q0.elements.map(n=>n.toFixed(4))} )`;switch(_e.getTransfer(e)){case ro:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function $0(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+bM(e.getShaderSource(t),o)}else return r}function SM(e,t){let n=MM(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wM={[xd]:"Linear",[vd]:"Reinhard",[yd]:"Cineon",[bd]:"ACESFilmic",[Sd]:"AgX",[Uo]:"Neutral",[Md]:"Custom"};function AM(e,t){let n=wM[t];return n===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var gh=new O;function TM(){_e.getLuminanceCoefficients(gh);let e=gh.x.toFixed(4),t=gh.y.toFixed(4),n=gh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function EM(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function CM(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function RM(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Wo(e){return e!==""}function Y0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Z0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var IM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jd(e){return e.replace(IM,PM)}function PM(e,t){let n=de[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jd(n)}var LM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function K0(e){return e.replace(LM,NM)}function NM(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function j0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var DM={[Do]:"SHADOWMAP_TYPE_PCF",[ha]:"SHADOWMAP_TYPE_VSM"};function UM(e){return DM[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var FM={[da]:"ENVMAP_MODE_REFRACTION"};function OM(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":FM[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var BM={[_d]:"ENVMAP_BLENDING_MULTIPLY",[h0]:"ENVMAP_BLENDING_MIX",[u0]:"ENVMAP_BLENDING_ADD"};function kM(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":BM[e.combine]||"ENVMAP_BLENDING_NONE"}function zM(e,t,n,i){let s=e.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=UM(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=OM(n),d=kM(n),u=EM(n),f=CM(r),p=s.createProgram(),x,g,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Wo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Wo).join(`
`),g.length>0&&(g+=`
`)):(x=[j0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),g=[j0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ui?"#define TONE_MAPPING":"",n.toneMapping!==Ui?de.tonemapping_pars_fragment:"",n.toneMapping!==Ui?AM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,SM("linearToOutputTexel",n.outputColorSpace),TM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Wo).join(`
`)),a=Jd(a),a=Y0(a,n),a=Z0(a,n),o=Jd(o),o=Y0(o,n),o=Z0(o,n),a=K0(a),o=K0(o),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",n.glslVersion===Dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=m+x+a,w=m+g+o,v=X0(s,s.VERTEX_SHADER,S),E=X0(s,s.FRAGMENT_SHADER,w);s.attachShader(p,v),s.attachShader(p,E),n.index0AttributeName!==void 0?s.bindAttribLocation(p,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(L){if(e.debug.checkShaderErrors){let H=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(v)||"",st=s.getShaderInfoLog(E)||"",I=H.trim(),Y=z.trim(),j=st.trim(),X=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,p,v,E);else{let tt=$0(s,v,"vertex"),Z=$0(s,E,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+I+`
`+tt+`
`+Z)}else I!==""?ne("WebGLProgram: Program Info Log:",I):(Y===""||j==="")&&($=!1);$&&(L.diagnostics={runnable:X,programLog:I,vertexShader:{log:Y,prefix:x},fragmentShader:{log:j,prefix:g}})}s.deleteShader(v),s.deleteShader(E),_=new ma(s,p),b=RM(s,p)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let B=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(p,vM)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=yM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=E,this}var GM=0,Qd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new tf(t),n.set(t,i)),i}},tf=class{constructor(t){this.id=GM++,this.code=t,this.usedTimes=0}};function VM(e){return e===zs||e===Go||e===Vo}function HM(e,t,n,i,s,r){let a=new lo,o=new Qd,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,B,L,H,z){let st=L.fog,I=H.geometry,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,j=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=t.get(_.envMap||Y,j),$=u[_.type],tt=i.precision;_.precision!==null&&(tt=i.getMaxPrecision(_.precision),tt!==_.precision&&ne("WebGLProgram.getParameters:",_.precision,"not supported, using",tt,"instead."));let Z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,lt=Z!==void 0?Z.length:0,Tt=0;I.morphAttributes.position!==void 0&&(Tt=1),I.morphAttributes.normal!==void 0&&(Tt=2),I.morphAttributes.color!==void 0&&(Tt=3);let Bt,at,bt,Nt;if($){let Dt=Oi[$];Bt=Dt.vertexShader,at=Dt.fragmentShader}else{Bt=_.vertexShader,at=_.fragmentShader;let Dt=o.getVertexShaderStage(_),Pe=o.getFragmentShaderStage(_);o.update(_,Dt,Pe),bt=Dt.id,Nt=Pe.id}let nt=e.getRenderTarget(),k=e.state.buffers.depth.getReversed(),D=H.isInstancedMesh===!0,N=H.isBatchedMesh===!0,G=!!_.map,ht=!!_.matcap,gt=!!X,T=gt&&X.isPMREMTexture===!0,q=!!_.aoMap,U=!!_.lightMap,Q=!!_.bumpMap&&_.wireframe===!1,K=!!_.normalMap,dt=!!_.displacementMap,ft=!!_.emissiveMap,V=!!_.metalnessMap,R=!!_.roughnessMap,rt=_.anisotropy>0,P=_.clearcoat>0,Gt=_.diffuseRoughness>0,Jt=_.dispersion>0,se=_.retroreflectivity>0,vt=_.iridescence>0,oe=_.sheen>0,Vt=_.transmission>0,ee=rt&&!!_.anisotropyMap,C=P&&!!_.clearcoatMap,y=P&&!!_.clearcoatNormalMap,J=P&&!!_.clearcoatRoughnessMap,yt=Gt&&!!_.diffuseRoughnessMap,xt=vt&&!!_.iridescenceMap,wt=vt&&!!_.iridescenceThicknessMap,Ct=oe&&!!_.sheenColorMap,pt=oe&&!!_.sheenRoughnessMap,mt=!!_.specularMap,Rt=!!_.specularColorMap,F=!!_.specularIntensityMap,_t=Vt&&!!_.transmissionMap,ut=Vt&&!!_.thicknessMap,It=!!_.gradientMap,St=!!_.alphaMap,Et=_.alphaTest>0,Yt=!!_.alphaHash,ue=!!_.extensions,Mt=Ui;_.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Mt=e.toneMapping);let te=T?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,he={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:Bt,fragmentShader:at,defines:_.defines,customVertexShaderID:bt,customFragmentShaderID:Nt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:tt,batching:N,batchingColor:N&&H._colorsTexture!==null,instancing:D,instancingColor:D&&H.instanceColor!==null,instancingMorph:D&&H.morphTexture!==null,outputColorSpace:nt===null?e.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:G,matcap:ht,envMap:gt,envMapMode:gt&&X.mapping,envMapPMREM:T,envMapMaxLod:T?te.length-1:null,envMapSize:T?te[0].width:null,aoMap:q,lightMap:U,bumpMap:Q,normalMap:K,displacementMap:dt,emissiveMap:ft,normalMapObjectSpace:K&&_.normalMapType===p0,normalMapTangentSpace:K&&_.normalMapType===ph,packedNormalMap:K&&_.normalMapType===ph&&VM(_.normalMap.format),metalnessMap:V,roughnessMap:R,anisotropy:rt,anisotropyMap:ee,clearcoat:P,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:J,diffuseRoughness:Gt,diffuseRoughnessMap:yt,dispersion:Jt,retroreflection:se,iridescence:vt,iridescenceMap:xt,iridescenceThicknessMap:wt,sheen:oe,sheenColorMap:Ct,sheenRoughnessMap:pt,specularMap:mt,specularColorMap:Rt,specularIntensityMap:F,transmission:Vt,transmissionMap:_t,thicknessMap:ut,gradientMap:It,opaque:_.transparent===!1&&_.blending===ua&&_.alphaToCoverage===!1,alphaMap:St,alphaTest:Et,alphaHash:Yt,combine:_.combine,mapUv:G&&f(_.map.channel),aoMapUv:q&&f(_.aoMap.channel),lightMapUv:U&&f(_.lightMap.channel),bumpMapUv:Q&&f(_.bumpMap.channel),normalMapUv:K&&f(_.normalMap.channel),displacementMapUv:dt&&f(_.displacementMap.channel),emissiveMapUv:ft&&f(_.emissiveMap.channel),metalnessMapUv:V&&f(_.metalnessMap.channel),roughnessMapUv:R&&f(_.roughnessMap.channel),anisotropyMapUv:ee&&f(_.anisotropyMap.channel),clearcoatMapUv:C&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:pt&&f(_.sheenRoughnessMap.channel),specularMapUv:mt&&f(_.specularMap.channel),specularColorMapUv:Rt&&f(_.specularColorMap.channel),specularIntensityMapUv:F&&f(_.specularIntensityMap.channel),transmissionMapUv:_t&&f(_.transmissionMap.channel),thicknessMapUv:ut&&f(_.thicknessMap.channel),alphaMapUv:St&&f(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(K||rt),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!I.attributes.uv&&(G||St),fog:!!st,useFog:_.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&K===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:k,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:Tt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:z.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&B.length>0,shadowMapType:e.shadowMap.type,toneMapping:Mt,decodeVideoTexture:G&&_.map.isVideoTexture===!0&&_e.getTransfer(_.map.colorSpace)===Ie,decodeVideoTextureEmissive:ft&&_.emissiveMap.isVideoTexture===!0&&_e.getTransfer(_.emissiveMap.colorSpace)===Ie,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Yn,flipSided:_.side===vn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ue&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&_.extensions.multiDraw===!0||N)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let B in _.defines)b.push(B),b.push(_.defines[B]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_),b.push(e.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){let b=u[_.type],B;if(b){let L=Oi[b];B=L0.clone(L.uniforms)}else B=_.uniforms;return B}function w(_,b){let B=h.get(b);return B!==void 0?++B.usedTimes:(B=new zM(e,b,_,s),c.push(B),h.set(b,B)),B}function v(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:S,acquireProgram:w,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:A}}function WM(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);return o===void 0&&(o={},e.set(a,o)),o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function XM(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function J0(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Q0(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,g,m){let S=e[t];return S===void 0?(S={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},e[t]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=p,S.materialVariant=a(u),S.groupOrder=x,S.renderOrder=u.renderOrder,S.z=g,S.group=m),t++,S}function l(u,f,p,x,g,m,S){S.reversedDepth===!0&&(g=-g);let w=o(u,f,p,x,g,m);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):n.push(w)}function c(u,f,p,x,g,m){let S=o(u,f,p,x,g,m);p.transmission>0?i.unshift(S):p.transparent===!0?s.unshift(S):n.unshift(S)}function h(u,f){n.length>1&&n.sort(u||XM),i.length>1&&i.sort(f||J0),s.length>1&&s.sort(f||J0)}function d(){for(let u=t,f=e.length;u<f;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function qM(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;return r===void 0?(a=new Q0,e.set(i,[a])):s>=r.length?(a=new Q0,r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function $M(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new O,color:new le};break;case"SpotLight":n={position:new O,direction:new O,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new le,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new le,groundColor:new le};break;case"RectAreaLight":n={color:new le,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=n,n}}}function YM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var ZM=0;function KM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function jM(e){let t=new $M,n=YM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new Se,a=new Se;function o(c){let h=0,d=0,u=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,S=0,w=0,v=0,E=0,A=0,_=0,b=0,B=0,L=0;c.sort(KM);for(let z=0,st=c.length;z<st;z++){let I=c[z],Y=I.color,j=I.intensity,X=I.distance,$=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===zs?$=I.shadow.map.texture:$=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=Y.r*j,d+=Y.g*j,u+=Y.b*j;else if(I.isLightProbe){for(let tt=0;tt<9;tt++)i.probe[tt].addScaledVector(I.sh.coefficients[tt],j);L++}else if(I.isSunLight){let tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,lt=n.get(I);lt.shadowIntensity=Z.intensity,lt.shadowBias=Z.bias,lt.shadowNormalBias=Z.normalBias,lt.shadowRadius=Z.radius,lt.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[p]=lt,i.sunShadowMap[p]=$;let Tt=Z.getViewportCount();for(let Bt=0;Bt<Tt;Bt++)i.sunShadowMatrix[x+Bt]=Z.getMatrix(Bt),i.sunShadowCascade[x+Bt]=Z._cascadeData[Bt];x+=Tt,p++}i.sun[f]=tt,f++}else if(I.isDirectionalLight){let tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,lt=n.get(I);lt.shadowIntensity=Z.intensity,lt.shadowBias=Z.bias,lt.shadowNormalBias=Z.normalBias,lt.shadowRadius=Z.radius,lt.shadowMapSize=Z.mapSize,i.directionalShadow[g]=lt,i.directionalShadowMap[g]=$,i.directionalShadowMatrix[g]=I.shadow.matrix,E++}i.directional[g]=tt,g++}else if(I.isSpotLight){let tt=t.get(I);tt.position.setFromMatrixPosition(I.matrixWorld),tt.color.copy(Y).multiplyScalar(j),tt.distance=X,tt.coneCos=Math.cos(I.angle),tt.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),tt.decay=I.decay,i.spot[S]=tt;let Z=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,Z.updateMatrices(I),I.castShadow&&B++),i.spotLightMatrix[S]=Z.matrix,I.castShadow){let lt=n.get(I);lt.shadowIntensity=Z.intensity,lt.shadowBias=Z.bias,lt.shadowNormalBias=Z.normalBias,lt.shadowRadius=Z.radius,lt.shadowMapSize=Z.mapSize,i.spotShadow[S]=lt,i.spotShadowMap[S]=$,_++}S++}else if(I.isRectAreaLight){let tt=t.get(I);tt.color.copy(Y).multiplyScalar(j),tt.halfWidth.set(I.width*.5,0,0),tt.halfHeight.set(0,I.height*.5,0),i.rectArea[w]=tt,w++}else if(I.isPointLight){let tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),tt.distance=I.distance,tt.decay=I.decay,I.castShadow){let Z=I.shadow,lt=n.get(I);lt.shadowIntensity=Z.intensity,lt.shadowBias=Z.bias,lt.shadowNormalBias=Z.normalBias,lt.shadowRadius=Z.radius,lt.shadowMapSize=Z.mapSize,lt.shadowCameraNear=Z.camera.near,lt.shadowCameraFar=Z.camera.far,i.pointShadow[m]=lt,i.pointShadowMap[m]=$,i.pointShadowMatrix[m]=I.shadow.matrix,A++}i.point[m]=tt,m++}else if(I.isHemisphereLight){let tt=t.get(I);tt.skyColor.copy(I.color).multiplyScalar(j),tt.groundColor.copy(I.groundColor).multiplyScalar(j),i.hemi[v]=tt,v++}}w>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let H=i.hash;(H.sunLength!==f||H.directionalLength!==g||H.pointLength!==m||H.spotLength!==S||H.rectAreaLength!==w||H.hemiLength!==v||H.numSunShadows!==p||H.numDirectionalShadows!==E||H.numPointShadows!==A||H.numSpotShadows!==_||H.numSpotMaps!==b||H.numLightProbes!==L)&&(i.sun.length=f,i.directional.length=g,i.spot.length=S,i.rectArea.length=w,i.point.length=m,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-B,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=B,i.numLightProbes=L,H.sunLength=f,H.directionalLength=g,H.pointLength=m,H.spotLength=S,H.rectAreaLength=w,H.hemiLength=v,H.numSunShadows=p,H.numDirectionalShadows=E,H.numPointShadows=A,H.numSpotShadows=_,H.numSpotMaps=b,H.numLightProbes=L,i.version=ZM++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let S=0,w=c.length;S<w;S++){let v=c[S];if(v.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(m),d++}else if(v.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(v.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function tg(e){let t=new jM(e),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):n.push(d)}function o(d){i.push(d)}function l(){t.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function JM(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;return a===void 0?(o=new tg(e),t.set(s,[o])):r>=a.length?(o=new tg(e),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var QM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,eS=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],nS=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],eg=new Se,Ho=new O,Yd=new O;function iS(e,t,n){let i=new ir,s=new ct,r=new ct,a=new He,o=new fc,l=new pc,c={},h=n.maxTextureSize,d={[ks]:vn,[vn]:ks,[Yn]:Yn},u=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:QM,fragmentShader:tS}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new sn;p.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new We(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Do;let m=this.type;this.render=function(A,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Xm&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Do);let B=e.getRenderTarget(),L=e.getActiveCubeFace(),H=e.getActiveMipmapLevel(),z=e.state;z.setBlending(cr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let st=m!==this.type;st&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(Y=>Y.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,Y=A.length;I<Y;I++){let j=A[I],X=j.shadow;if(X===void 0){ne("WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let $=X.getFrameExtents();s.multiply($),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,X.mapSize.y=r.y));let tt=e.state.buffers.depth.getReversed();if(X.camera._reversedDepth=tt,X.map===null||st===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ha){if(j.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Xn(s.x,s.y,{format:zs,type:Kn,minFilter:_n,magFilter:_n,generateMipmaps:!1}),X.map.texture.name=j.name+".shadowMap",X.map.depthTexture=new rs(s.x,s.y,li),X.map.depthTexture.name=j.name+".shadowMapDepth",X.map.depthTexture.format=is,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=mn,X.map.depthTexture.magFilter=mn}else j.isPointLight?(X.map=new pr(s.x),X.map.depthTexture=new _o(s.x,Mi)):(X.map=new Xn(s.x,s.y),X.map.depthTexture=new rs(s.x,s.y,Mi)),X.map.depthTexture.name=j.name+".shadowMap",X.map.depthTexture.format=is,this.type===Do?(X.map.depthTexture.compareFunction=tt?Ld:Pd,X.map.depthTexture.minFilter=_n,X.map.depthTexture.magFilter=_n):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=mn,X.map.depthTexture.magFilter=mn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let Z=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();j.isPointLight!==!0&&X.updateMatrices(j,b);let lt=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let Tt=0;Tt<Z;Tt++){let Bt=X.getCamera(Tt);if(j.isPointLight){let at=X.camera,bt=X.matrix,Nt=j.distance||at.far;Nt!==at.far&&(at.far=Nt,at.updateProjectionMatrix()),Ho.setFromMatrixPosition(j.matrixWorld),at.position.copy(Ho),Yd.copy(at.position),Yd.add(eS[Tt]),at.up.copy(nS[Tt]),at.lookAt(Yd),at.updateMatrixWorld(),bt.makeTranslation(-Ho.x,-Ho.y,-Ho.z),eg.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),X._frustum.setFromProjectionMatrix(eg,at.coordinateSystem,at.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)e.setRenderTarget(X.map,Tt),e.clear();else{Tt===0&&(e.setRenderTarget(X.map),e.clear());let at=X.getViewport(Tt);a.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),z.viewport(a)}i=X.getFrustum(Tt),v(_,b,Bt,j,lt,this.type)}X.isPointLightShadow!==!0&&this.type===ha&&S(X,b),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,e.setRenderTarget(B,L,H)};function S(A,_){let b=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new Xn(s.x,s.y,{format:zs,type:Kn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(_,null,b,u,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(_,null,b,f,x,null)}function w(A,_,b,B){let L=null,H=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(H!==void 0)L=H;else if(L=b.isPointLight===!0?l:o,e.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=L.uuid,st=_.uuid,I=c[z];I===void 0&&(I={},c[z]=I);let Y=I[st];Y===void 0&&(Y=L.clone(),I[st]=Y,_.addEventListener("dispose",E)),L=Y}if(L.visible=_.visible,L.wireframe=_.wireframe,B===ha?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:d[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let z=e.properties.get(L);z.light=b}return L}function v(A,_,b,B,L,H){if(A.visible===!1)return;if(A.layers.test(L)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&H===ha)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let I=t.update(A),Y=A.material;if(Array.isArray(Y)){let j=I.groups;for(let X=0,$=j.length;X<$;X++){let tt=j[X],Z=Y[tt.materialIndex];if(Z&&Z.visible){let lt=w(A,Z,B,H);A.onBeforeShadow(e,A,_,b,I,lt,tt),e.renderBufferDirect(b,null,I,lt,A,tt),A.onAfterShadow(e,A,_,b,I,lt,tt)}}}else if(Y.visible){let j=w(A,Y,B,H);A.onBeforeShadow(e,A,_,b,I,j,null),e.renderBufferDirect(b,null,I,j,A,null),A.onAfterShadow(e,A,_,b,I,j,null)}}let st=A.children;for(let I=0,Y=st.length;I<Y;I++)v(st[I],_,b,B,L,H)}function E(A){A.target.removeEventListener("dispose",E);for(let b in c){let B=c[b],L=A.target.uuid;L in B&&(B[L].dispose(),delete B[L])}}}function sS(e,t){function n(){let F=!1,_t=new He,ut=null,It=new He(0,0,0,0);return{setMask:function(St){ut!==St&&!F&&(e.colorMask(St,St,St,St),ut=St)},setLocked:function(St){F=St},setClear:function(St,Et,Yt,ue,Mt){Mt===!0&&(St*=ue,Et*=ue,Yt*=ue),_t.set(St,Et,Yt,ue),It.equals(_t)===!1&&(e.clearColor(St,Et,Yt,ue),It.copy(_t))},reset:function(){F=!1,ut=null,It.set(-1,0,0,0)}}}function i(){let F=!1,_t=!1,ut=null,It=null,St=null;return{setReversed:function(Et){if(_t!==Et){let Yt=t.get("EXT_clip_control");Et?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),_t=Et;let ue=St;St=null,this.setClear(ue)}},getReversed:function(){return _t},setTest:function(Et){Et?k(e.DEPTH_TEST):D(e.DEPTH_TEST)},setMask:function(Et){ut!==Et&&!F&&(e.depthMask(Et),ut=Et)},setFunc:function(Et){if(_t&&(Et=A0[Et]),It!==Et){switch(Et){case $l:e.depthFunc(e.NEVER);break;case Yl:e.depthFunc(e.ALWAYS);break;case Zl:e.depthFunc(e.LESS);break;case Kr:e.depthFunc(e.LEQUAL);break;case Kl:e.depthFunc(e.EQUAL);break;case jl:e.depthFunc(e.GEQUAL);break;case Jl:e.depthFunc(e.GREATER);break;case Ql:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}It=Et}},setLocked:function(Et){F=Et},setClear:function(Et){St!==Et&&(St=Et,_t&&(Et=1-Et),e.clearDepth(Et))},reset:function(){F=!1,ut=null,It=null,St=null,_t=!1}}}function s(){let F=!1,_t=null,ut=null,It=null,St=null,Et=null,Yt=null,ue=null,Mt=null;return{setTest:function(te){F||(te?k(e.STENCIL_TEST):D(e.STENCIL_TEST))},setMask:function(te){_t!==te&&!F&&(e.stencilMask(te),_t=te)},setFunc:function(te,he,Dt){(ut!==te||It!==he||St!==Dt)&&(e.stencilFunc(te,he,Dt),ut=te,It=he,St=Dt)},setOp:function(te,he,Dt){(Et!==te||Yt!==he||ue!==Dt)&&(e.stencilOp(te,he,Dt),Et=te,Yt=he,ue=Dt)},setLocked:function(te){F=te},setClear:function(te){Mt!==te&&(e.clearStencil(te),Mt=te)},reset:function(){F=!1,_t=null,ut=null,It=null,St=null,Et=null,Yt=null,ue=null,Mt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,S=null,w=null,v=null,E=null,A=null,_=null,b=new le(0,0,0),B=0,L=!1,H=null,z=null,st=null,I=null,Y=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,$=0,tt=e.getParameter(e.VERSION);tt.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(tt)[1]),X=$>=1):tt.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),X=$>=2);let Z=null,lt={},Tt=e.getParameter(e.SCISSOR_BOX),Bt=e.getParameter(e.VIEWPORT),at=new He().fromArray(Tt),bt=new He().fromArray(Bt);function Nt(F,_t,ut,It){let St=new Uint8Array(4),Et=e.createTexture();e.bindTexture(F,Et),e.texParameteri(F,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(F,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Yt=0;Yt<ut;Yt++)F===e.TEXTURE_3D||F===e.TEXTURE_2D_ARRAY?e.texImage3D(_t,0,e.RGBA,1,1,It,0,e.RGBA,e.UNSIGNED_BYTE,St):e.texImage2D(_t+Yt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,St);return Et}let nt={};nt[e.TEXTURE_2D]=Nt(e.TEXTURE_2D,e.TEXTURE_2D,1),nt[e.TEXTURE_CUBE_MAP]=Nt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[e.TEXTURE_2D_ARRAY]=Nt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),nt[e.TEXTURE_3D]=Nt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),k(e.DEPTH_TEST),a.setFunc(Kr),Q(!1),K(ud),k(e.CULL_FACE),q(cr);function k(F){h[F]!==!0&&(e.enable(F),h[F]=!0)}function D(F){h[F]!==!1&&(e.disable(F),h[F]=!1)}function N(F,_t){return u[F]!==_t?(e.bindFramebuffer(F,_t),u[F]=_t,F===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=_t),F===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=_t),!0):!1}function G(F,_t){let ut=p,It=!1;if(F){ut=f.get(_t),ut===void 0&&(ut=[],f.set(_t,ut));let St=F.textures;if(ut.length!==St.length||ut[0]!==e.COLOR_ATTACHMENT0){for(let Et=0,Yt=St.length;Et<Yt;Et++)ut[Et]=e.COLOR_ATTACHMENT0+Et;ut.length=St.length,It=!0}}else ut[0]!==e.BACK&&(ut[0]=e.BACK,It=!0);It&&e.drawBuffers(ut)}function ht(F){return x!==F?(e.useProgram(F),x=F,!0):!1}let gt={[hr]:e.FUNC_ADD,[$m]:e.FUNC_SUBTRACT,[Ym]:e.FUNC_REVERSE_SUBTRACT};gt[Zm]=e.MIN,gt[Km]=e.MAX;let T={[jm]:e.ZERO,[Jm]:e.ONE,[Qm]:e.SRC_COLOR,[md]:e.SRC_ALPHA,[r0]:e.SRC_ALPHA_SATURATE,[i0]:e.DST_COLOR,[e0]:e.DST_ALPHA,[t0]:e.ONE_MINUS_SRC_COLOR,[gd]:e.ONE_MINUS_SRC_ALPHA,[s0]:e.ONE_MINUS_DST_COLOR,[n0]:e.ONE_MINUS_DST_ALPHA,[a0]:e.CONSTANT_COLOR,[o0]:e.ONE_MINUS_CONSTANT_COLOR,[l0]:e.CONSTANT_ALPHA,[c0]:e.ONE_MINUS_CONSTANT_ALPHA};function q(F,_t,ut,It,St,Et,Yt,ue,Mt,te){if(F===cr){g===!0&&(D(e.BLEND),g=!1);return}if(g===!1&&(k(e.BLEND),g=!0),F!==qm){if(F!==m||te!==L){if((S!==hr||E!==hr)&&(e.blendEquation(e.FUNC_ADD),S=hr,E=hr),te)switch(F){case ua:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case dd:e.blendFunc(e.ONE,e.ONE);break;case fd:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case pd:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:re("WebGLState: Invalid blending: ",F);break}else switch(F){case ua:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case dd:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case fd:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pd:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",F);break}w=null,v=null,A=null,_=null,b.set(0,0,0),B=0,m=F,L=te}return}St=St||_t,Et=Et||ut,Yt=Yt||It,(_t!==S||St!==E)&&(e.blendEquationSeparate(gt[_t],gt[St]),S=_t,E=St),(ut!==w||It!==v||Et!==A||Yt!==_)&&(e.blendFuncSeparate(T[ut],T[It],T[Et],T[Yt]),w=ut,v=It,A=Et,_=Yt),(ue.equals(b)===!1||Mt!==B)&&(e.blendColor(ue.r,ue.g,ue.b,Mt),b.copy(ue),B=Mt),m=F,L=!1}function U(F,_t){F.side===Yn?D(e.CULL_FACE):k(e.CULL_FACE);let ut=F.side===vn;_t&&(ut=!ut),Q(ut),F.blending===ua&&F.transparent===!1?q(cr):q(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let It=F.stencilWrite;o.setTest(It),It&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ft(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?k(e.SAMPLE_ALPHA_TO_COVERAGE):D(e.SAMPLE_ALPHA_TO_COVERAGE)}function Q(F){H!==F&&(F?e.frontFace(e.CW):e.frontFace(e.CCW),H=F)}function K(F){F!==Hm?(k(e.CULL_FACE),F!==z&&(F===ud?e.cullFace(e.BACK):F===Wm?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):D(e.CULL_FACE),z=F}function dt(F){F!==st&&(X&&e.lineWidth(F),st=F)}function ft(F,_t,ut){F?(k(e.POLYGON_OFFSET_FILL),(I!==_t||Y!==ut)&&(I=_t,Y=ut,a.getReversed()&&(_t=-_t,ut=-ut),e.polygonOffset(_t,ut))):D(e.POLYGON_OFFSET_FILL)}function V(F){F?k(e.SCISSOR_TEST):D(e.SCISSOR_TEST)}function R(F){F===void 0&&(F=e.TEXTURE0+j-1),Z!==F&&(e.activeTexture(F),Z=F)}function rt(F,_t,ut){ut===void 0&&(Z===null?ut=e.TEXTURE0+j-1:ut=Z);let It=lt[ut];It===void 0&&(It={type:void 0,texture:void 0},lt[ut]=It),(It.type!==F||It.texture!==_t)&&(Z!==ut&&(e.activeTexture(ut),Z=ut),e.bindTexture(F,_t||nt[F]),It.type=F,It.texture=_t)}function P(){let F=lt[Z];F!==void 0&&F.type!==void 0&&(e.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Gt(){try{e.compressedTexImage2D(...arguments)}catch(F){re("WebGLState:",F)}}function Jt(){try{e.compressedTexImage3D(...arguments)}catch(F){re("WebGLState:",F)}}function se(){try{e.texSubImage2D(...arguments)}catch(F){re("WebGLState:",F)}}function vt(){try{e.texSubImage3D(...arguments)}catch(F){re("WebGLState:",F)}}function oe(){try{e.compressedTexSubImage2D(...arguments)}catch(F){re("WebGLState:",F)}}function Vt(){try{e.compressedTexSubImage3D(...arguments)}catch(F){re("WebGLState:",F)}}function ee(){try{e.texStorage2D(...arguments)}catch(F){re("WebGLState:",F)}}function C(){try{e.texStorage3D(...arguments)}catch(F){re("WebGLState:",F)}}function y(){try{e.texImage2D(...arguments)}catch(F){re("WebGLState:",F)}}function J(){try{e.texImage3D(...arguments)}catch(F){re("WebGLState:",F)}}function yt(F){return d[F]!==void 0?d[F]:e.getParameter(F)}function xt(F,_t){d[F]!==_t&&(e.pixelStorei(F,_t),d[F]=_t)}function wt(F){at.equals(F)===!1&&(e.scissor(F.x,F.y,F.z,F.w),at.copy(F))}function Ct(F){bt.equals(F)===!1&&(e.viewport(F.x,F.y,F.z,F.w),bt.copy(F))}function pt(F,_t){let ut=c.get(_t);ut===void 0&&(ut=new WeakMap,c.set(_t,ut));let It=ut.get(F);It===void 0&&(It=e.getUniformBlockIndex(_t,F.name),e.uniformBlockBinding(_t,It,It),ut.set(F,It))}function mt(F,_t,ut){let St=c.get(_t).get(F);l[St]!==ut&&(e.bindBufferBase(e.UNIFORM_BUFFER,St,ut),l[St]=ut)}function Rt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},Z=null,lt={},u={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,S=null,w=null,v=null,E=null,A=null,_=null,b=new le(0,0,0),B=0,L=!1,H=null,z=null,st=null,I=null,Y=null,at.set(0,0,e.canvas.width,e.canvas.height),bt.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:k,disable:D,bindFramebuffer:N,drawBuffers:G,useProgram:ht,setBlending:q,setMaterial:U,setFlipSided:Q,setCullFace:K,setLineWidth:dt,setPolygonOffset:ft,setScissorTest:V,activeTexture:R,bindTexture:rt,unbindTexture:P,compressedTexImage2D:Gt,compressedTexImage3D:Jt,texImage2D:y,texImage3D:J,pixelStorei:xt,getParameter:yt,updateUBOMapping:pt,uniformBlockBinding:mt,texStorage2D:ee,texStorage3D:C,texSubImage2D:se,texSubImage3D:vt,compressedTexSubImage2D:oe,compressedTexSubImage3D:Vt,scissor:wt,viewport:Ct,reset:Rt}}function rS(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,y){return g?new OffscreenCanvas(C,y):Qr("canvas")}function S(C,y,J){let yt=1,xt=ee(C);if((xt.width>J||xt.height>J)&&(yt=J/Math.max(xt.width,xt.height)),yt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let wt=Math.floor(yt*xt.width),Ct=Math.floor(yt*xt.height);u===void 0&&(u=m(wt,Ct));let pt=y?m(wt,Ct):u;return pt.width=wt,pt.height=Ct,pt.getContext("2d").drawImage(C,0,0,wt,Ct),ne("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+wt+"x"+Ct+")."),pt}else return"data"in C&&ne("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),C;return C}function w(C){return C.generateMipmaps}function v(C){e.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(C,y,J,yt,xt,wt=!1){if(C!==null){if(e[C]!==void 0)return e[C];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ct;yt&&(Ct=t.get("EXT_texture_norm16"),Ct||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=y;if(y===e.RED&&(J===e.FLOAT&&(pt=e.R32F),J===e.HALF_FLOAT&&(pt=e.R16F),J===e.UNSIGNED_BYTE&&(pt=e.R8),J===e.UNSIGNED_SHORT&&Ct&&(pt=Ct.R16_EXT),J===e.SHORT&&Ct&&(pt=Ct.R16_SNORM_EXT)),y===e.RED_INTEGER&&(J===e.UNSIGNED_BYTE&&(pt=e.R8UI),J===e.UNSIGNED_SHORT&&(pt=e.R16UI),J===e.UNSIGNED_INT&&(pt=e.R32UI),J===e.BYTE&&(pt=e.R8I),J===e.SHORT&&(pt=e.R16I),J===e.INT&&(pt=e.R32I)),y===e.RG&&(J===e.FLOAT&&(pt=e.RG32F),J===e.HALF_FLOAT&&(pt=e.RG16F),J===e.UNSIGNED_BYTE&&(pt=e.RG8),J===e.UNSIGNED_SHORT&&Ct&&(pt=Ct.RG16_EXT),J===e.SHORT&&Ct&&(pt=Ct.RG16_SNORM_EXT)),y===e.RG_INTEGER&&(J===e.UNSIGNED_BYTE&&(pt=e.RG8UI),J===e.UNSIGNED_SHORT&&(pt=e.RG16UI),J===e.UNSIGNED_INT&&(pt=e.RG32UI),J===e.BYTE&&(pt=e.RG8I),J===e.SHORT&&(pt=e.RG16I),J===e.INT&&(pt=e.RG32I)),y===e.RGB_INTEGER&&(J===e.UNSIGNED_BYTE&&(pt=e.RGB8UI),J===e.UNSIGNED_SHORT&&(pt=e.RGB16UI),J===e.UNSIGNED_INT&&(pt=e.RGB32UI),J===e.BYTE&&(pt=e.RGB8I),J===e.SHORT&&(pt=e.RGB16I),J===e.INT&&(pt=e.RGB32I)),y===e.RGBA_INTEGER&&(J===e.UNSIGNED_BYTE&&(pt=e.RGBA8UI),J===e.UNSIGNED_SHORT&&(pt=e.RGBA16UI),J===e.UNSIGNED_INT&&(pt=e.RGBA32UI),J===e.BYTE&&(pt=e.RGBA8I),J===e.SHORT&&(pt=e.RGBA16I),J===e.INT&&(pt=e.RGBA32I)),y===e.RGB&&(J===e.UNSIGNED_SHORT&&Ct&&(pt=Ct.RGB16_EXT),J===e.SHORT&&Ct&&(pt=Ct.RGB16_SNORM_EXT),J===e.UNSIGNED_INT_5_9_9_9_REV&&(pt=e.RGB9_E5),J===e.UNSIGNED_INT_10F_11F_11F_REV&&(pt=e.R11F_G11F_B10F)),y===e.RGBA){let mt=wt?ro:_e.getTransfer(xt);J===e.FLOAT&&(pt=e.RGBA32F),J===e.HALF_FLOAT&&(pt=e.RGBA16F),J===e.UNSIGNED_BYTE&&(pt=mt===Ie?e.SRGB8_ALPHA8:e.RGBA8),J===e.UNSIGNED_SHORT&&Ct&&(pt=Ct.RGBA16_EXT),J===e.SHORT&&Ct&&(pt=Ct.RGBA16_SNORM_EXT),J===e.UNSIGNED_SHORT_4_4_4_4&&(pt=e.RGBA4),J===e.UNSIGNED_SHORT_5_5_5_1&&(pt=e.RGB5_A1)}return(pt===e.R16F||pt===e.R32F||pt===e.RG16F||pt===e.RG32F||pt===e.RGBA16F||pt===e.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function _(C,y){let J;return C?y===null||y===Mi||y===dr?J=e.DEPTH24_STENCIL8:y===li?J=e.DEPTH32F_STENCIL8:y===fa&&(J=e.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Mi||y===dr?J=e.DEPTH_COMPONENT24:y===li?J=e.DEPTH_COMPONENT32F:y===fa&&(J=e.DEPTH_COMPONENT16),J}function b(C,y){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==mn&&C.minFilter!==_n?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function B(C){let y=new WeakRef(C);i.get(C).__ref=y,p.add(y),x.register(C,y,y)}function L(C){let y=i.get(C).__ref;y!==void 0&&(p.delete(y),x.unregister(y))}function H(C){st(C.target)}function z(C){I(C.target)}function st(C){C.removeEventListener("dispose",H),L(C),j(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function I(C){C.removeEventListener("dispose",z),L(C),$(C)}function Y(){for(let C of p){let y=C.deref();y!==void 0&&(y.isRenderTarget===!0?I(y):st(y))}p.clear(),d.clear()}function j(C){let y=i.get(C);if(y.__webglInit===void 0)return;let J=C.source,yt=f.get(J);if(yt){let xt=yt[y.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&X(C),Object.keys(yt).length===0&&f.delete(J)}i.remove(C)}function X(C){let y=i.get(C);e.deleteTexture(y.__webglTexture);let J=C.source,yt=f.get(J);delete yt[y.__cacheKey],a.memory.textures--}function $(C){let y=i.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();let J=C.depthTexture;if(J&&J.renderTarget===C&&st(J),C.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(y.__webglFramebuffer[xt]))for(let wt=0;wt<y.__webglFramebuffer[xt].length;wt++)e.deleteFramebuffer(y.__webglFramebuffer[xt][wt]);else e.deleteFramebuffer(y.__webglFramebuffer[xt]);y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer[xt])}else{if(Array.isArray(y.__webglFramebuffer))for(let xt=0;xt<y.__webglFramebuffer.length;xt++)e.deleteFramebuffer(y.__webglFramebuffer[xt]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&e.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let xt=0;xt<y.__webglColorRenderbuffer.length;xt++)y.__webglColorRenderbuffer[xt]&&e.deleteRenderbuffer(y.__webglColorRenderbuffer[xt]);y.__webglDepthRenderbuffer&&e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let yt=C.textures;for(let xt=0,wt=yt.length;xt<wt;xt++){let Ct=i.get(yt[xt]);Ct.__webglTexture&&(e.deleteTexture(Ct.__webglTexture),a.memory.textures--),i.remove(yt[xt])}i.remove(C)}let tt=0;function Z(){tt=0}function lt(){return tt}function Tt(C){tt=C}function Bt(){let C=tt;return C>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),tt+=1,C}function at(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function bt(C,y){let J=i.get(C);if(C.isVideoTexture&&oe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&J.__version!==C.version){let yt=C.image;if(yt===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{U(J,C,y);return}}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,J.__webglTexture,e.TEXTURE0+y)}function Nt(C,y){let J=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){U(J,C,y);return}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,J.__webglTexture,e.TEXTURE0+y)}function nt(C,y){let J=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){U(J,C,y);return}n.bindTexture(e.TEXTURE_3D,J.__webglTexture,e.TEXTURE0+y)}function k(C,y){let J=i.get(C);if(C.version>0&&J.__version!==C.version){Q(J,C,y);return}n.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture,e.TEXTURE0+y)}let D={[jr]:e.REPEAT,[si]:e.CLAMP_TO_EDGE,[Jr]:e.MIRRORED_REPEAT},N={[mn]:e.NEAREST,[d0]:e.NEAREST_MIPMAP_NEAREST,[Fo]:e.NEAREST_MIPMAP_LINEAR,[_n]:e.LINEAR,[Ic]:e.LINEAR_MIPMAP_NEAREST,[os]:e.LINEAR_MIPMAP_LINEAR},G={[g0]:e.NEVER,[Nd]:e.ALWAYS,[_0]:e.LESS,[Pd]:e.LEQUAL,[x0]:e.EQUAL,[Ld]:e.GEQUAL,[v0]:e.GREATER,[y0]:e.NOTEQUAL};function ht(C,y){if(y.type===li&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===_n||y.magFilter===Ic||y.magFilter===Fo||y.magFilter===os||y.minFilter===_n||y.minFilter===Ic||y.minFilter===Fo||y.minFilter===os)&&ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,D[y.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,D[y.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,D[y.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,N[y.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,N[y.minFilter]),y.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,G[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===mn||y.minFilter!==Fo&&y.minFilter!==os||y.type===li&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function gt(C,y){let J=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",H),B(y));let yt=y.source,xt=f.get(yt);xt===void 0&&(xt={},f.set(yt,xt));let wt=at(y);if(wt!==C.__cacheKey){xt[wt]===void 0&&(xt[wt]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,J=!0),xt[wt].usedTimes++;let Ct=xt[C.__cacheKey];Ct!==void 0&&(xt[C.__cacheKey].usedTimes--,Ct.usedTimes===0&&X(y)),C.__cacheKey=wt,C.__webglTexture=xt[wt].texture}return J}function T(C,y,J){return Math.floor(Math.floor(C/J)/y)}function q(C,y,J,yt){let wt=C.updateRanges;if(wt.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,J,yt,y.data);else{wt.sort((F,_t)=>F.start-_t.start);let Ct=0;for(let F=1;F<wt.length;F++){let _t=wt[Ct],ut=wt[F],It=_t.start+_t.count,St=T(ut.start,y.width,4),Et=T(_t.start,y.width,4);ut.start<=It+1&&St===Et&&T(ut.start+ut.count-1,y.width,4)===St?_t.count=Math.max(_t.count,ut.start+ut.count-_t.start):(++Ct,wt[Ct]=ut)}wt.length=Ct+1;let pt=n.getParameter(e.UNPACK_ROW_LENGTH),mt=n.getParameter(e.UNPACK_SKIP_PIXELS),Rt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let F=0,_t=wt.length;F<_t;F++){let ut=wt[F],It=Math.floor(ut.start/4),St=Math.ceil(ut.count/4),Et=It%y.width,Yt=Math.floor(It/y.width),ue=St,Mt=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Et),n.pixelStorei(e.UNPACK_SKIP_ROWS,Yt),n.texSubImage2D(e.TEXTURE_2D,0,Et,Yt,ue,Mt,J,yt,y.data)}C.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,pt),n.pixelStorei(e.UNPACK_SKIP_PIXELS,mt),n.pixelStorei(e.UNPACK_SKIP_ROWS,Rt)}}function U(C,y,J){let yt=e.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(yt=e.TEXTURE_2D_ARRAY),y.isData3DTexture&&(yt=e.TEXTURE_3D);let xt=gt(C,y),wt=y.source;n.bindTexture(yt,C.__webglTexture,e.TEXTURE0+J);let Ct=i.get(wt);if(wt.version!==Ct.__version||xt===!0){if(n.activeTexture(e.TEXTURE0+J),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let Mt=_e.getPrimaries(_e.workingColorSpace),te=y.colorSpace===cs?null:_e.getPrimaries(y.colorSpace),he=y.colorSpace===cs||Mt===te?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment);let mt=S(y.image,!1,s.maxTextureSize);mt=Vt(y,mt);let Rt=r.convert(y.format,y.colorSpace),F=r.convert(y.type),_t=A(y.internalFormat,Rt,F,y.normalized,y.colorSpace,y.isVideoTexture);ht(yt,y);let ut,It=y.mipmaps,St=y.isVideoTexture!==!0,Et=Ct.__version===void 0||xt===!0,Yt=wt.dataReady,ue=b(y,mt);if(y.isDepthTexture)_t=_(y.format===ls,y.type),Et&&(St?n.texStorage2D(e.TEXTURE_2D,1,_t,mt.width,mt.height):n.texImage2D(e.TEXTURE_2D,0,_t,mt.width,mt.height,0,Rt,F,null));else if(y.isDataTexture)if(It.length>0){St&&Et&&n.texStorage2D(e.TEXTURE_2D,ue,_t,It[0].width,It[0].height);for(let Mt=0,te=It.length;Mt<te;Mt++)ut=It[Mt],St?Yt&&n.texSubImage2D(e.TEXTURE_2D,Mt,0,0,ut.width,ut.height,Rt,F,ut.data):n.texImage2D(e.TEXTURE_2D,Mt,_t,ut.width,ut.height,0,Rt,F,ut.data);y.generateMipmaps=!1}else St?(Et&&n.texStorage2D(e.TEXTURE_2D,ue,_t,mt.width,mt.height),Yt&&q(y,mt,Rt,F)):n.texImage2D(e.TEXTURE_2D,0,_t,mt.width,mt.height,0,Rt,F,mt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){St&&Et&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ue,_t,It[0].width,It[0].height,mt.depth);for(let Mt=0,te=It.length;Mt<te;Mt++)if(ut=It[Mt],y.format!==Si)if(Rt!==null)if(St){if(Yt)if(y.layerUpdates.size>0){let he=Gd(ut.width,ut.height,y.format,y.type);for(let Dt of y.layerUpdates){let Pe=ut.data.subarray(Dt*he/ut.data.BYTES_PER_ELEMENT,(Dt+1)*he/ut.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Mt,0,0,Dt,ut.width,ut.height,1,Rt,Pe)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Mt,0,0,0,ut.width,ut.height,mt.depth,Rt,ut.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Mt,_t,ut.width,ut.height,mt.depth,0,ut.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Yt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,Mt,0,0,0,ut.width,ut.height,mt.depth,Rt,F,ut.data):n.texImage3D(e.TEXTURE_2D_ARRAY,Mt,_t,ut.width,ut.height,mt.depth,0,Rt,F,ut.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{St&&Et&&n.texStorage2D(e.TEXTURE_2D,ue,_t,It[0].width,It[0].height);for(let Mt=0,te=It.length;Mt<te;Mt++)ut=It[Mt],y.format!==Si?Rt!==null?St?Yt&&n.compressedTexSubImage2D(e.TEXTURE_2D,Mt,0,0,ut.width,ut.height,Rt,ut.data):n.compressedTexImage2D(e.TEXTURE_2D,Mt,_t,ut.width,ut.height,0,ut.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Yt&&n.texSubImage2D(e.TEXTURE_2D,Mt,0,0,ut.width,ut.height,Rt,F,ut.data):n.texImage2D(e.TEXTURE_2D,Mt,_t,ut.width,ut.height,0,Rt,F,ut.data)}else if(y.isDataArrayTexture)if(St){if(Et&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ue,_t,mt.width,mt.height,mt.depth),Yt)if(y.layerUpdates.size>0){let Mt=Gd(mt.width,mt.height,y.format,y.type);for(let te of y.layerUpdates){let he=mt.data.subarray(te*Mt/mt.data.BYTES_PER_ELEMENT,(te+1)*Mt/mt.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,te,mt.width,mt.height,1,Rt,F,he)}y.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Rt,F,mt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,_t,mt.width,mt.height,mt.depth,0,Rt,F,mt.data);else if(y.isData3DTexture)St?(Et&&n.texStorage3D(e.TEXTURE_3D,ue,_t,mt.width,mt.height,mt.depth),Yt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Rt,F,mt.data)):n.texImage3D(e.TEXTURE_3D,0,_t,mt.width,mt.height,mt.depth,0,Rt,F,mt.data);else if(y.isFramebufferTexture){if(Et)if(St)n.texStorage2D(e.TEXTURE_2D,ue,_t,mt.width,mt.height);else{let Mt=mt.width,te=mt.height;for(let he=0;he<ue;he++)n.texImage2D(e.TEXTURE_2D,he,_t,Mt,te,0,Rt,F,null),Mt>>=1,te>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in e){let Mt=e.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),mt.parentNode!==Mt){Mt.appendChild(mt),d.add(y),Mt.onpaint=te=>{let he=te.changedElements;for(let Dt of d)he.includes(Dt.image)&&(Dt.needsUpdate=!0)},Mt.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,mt);else{let he=e.RGBA,Dt=e.RGBA,Pe=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,he,Dt,Pe,mt)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(It.length>0){if(St&&Et){let Mt=ee(It[0]);n.texStorage2D(e.TEXTURE_2D,ue,_t,Mt.width,Mt.height)}for(let Mt=0,te=It.length;Mt<te;Mt++)ut=It[Mt],St?Yt&&n.texSubImage2D(e.TEXTURE_2D,Mt,0,0,Rt,F,ut):n.texImage2D(e.TEXTURE_2D,Mt,_t,Rt,F,ut);y.generateMipmaps=!1}else if(St){if(Et){let Mt=ee(mt);n.texStorage2D(e.TEXTURE_2D,ue,_t,Mt.width,Mt.height)}Yt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Rt,F,mt)}else n.texImage2D(e.TEXTURE_2D,0,_t,Rt,F,mt);w(y)&&y.mipmapsAutoUpdate===!0&&v(yt),Ct.__version=wt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Q(C,y,J){if(y.image.length!==6)return;let yt=gt(C,y),xt=y.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+J);let wt=i.get(xt);if(xt.version!==wt.__version||yt===!0){n.activeTexture(e.TEXTURE0+J);let Ct=_e.getPrimaries(_e.workingColorSpace),pt=y.colorSpace===cs?null:_e.getPrimaries(y.colorSpace),mt=y.colorSpace===cs||Ct===pt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Rt=y.isCompressedTexture||y.image[0].isCompressedTexture,F=y.image[0]&&y.image[0].isDataTexture,_t=[];for(let Dt=0;Dt<6;Dt++)!Rt&&!F?_t[Dt]=S(y.image[Dt],!0,s.maxCubemapSize):_t[Dt]=F?y.image[Dt].image:y.image[Dt],_t[Dt]=Vt(y,_t[Dt]);let ut=_t[0],It=r.convert(y.format,y.colorSpace),St=r.convert(y.type),Et=A(y.internalFormat,It,St,y.normalized,y.colorSpace),Yt=y.isVideoTexture!==!0,ue=wt.__version===void 0||yt===!0,Mt=xt.dataReady,te=b(y,ut);ht(e.TEXTURE_CUBE_MAP,y);let he;if(y.isDepthTexture){if(Et=_(y.format===ls,y.type),ue)if(Yt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Et,ut.width,ut.height);else for(let Dt=0;Dt<6;Dt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Et,ut.width,ut.height,0,It,St,null)}else if(Rt){Yt&&ue&&n.texStorage2D(e.TEXTURE_CUBE_MAP,te,Et,ut.width,ut.height);for(let Dt=0;Dt<6;Dt++){he=_t[Dt].mipmaps;for(let Pe=0;Pe<he.length;Pe++){let un=he[Pe];y.format!==Si?It!==null?Yt?Mt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Pe,0,0,un.width,un.height,It,un.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Pe,Et,un.width,un.height,0,un.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?Mt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Pe,0,0,un.width,un.height,It,St,un.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Pe,Et,un.width,un.height,0,It,St,un.data)}}}else{if(he=y.mipmaps,Yt&&ue){he.length>0&&te++;let Dt=ee(_t[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,te,Et,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(F){Yt?Mt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,_t[Dt].width,_t[Dt].height,It,St,_t[Dt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Et,_t[Dt].width,_t[Dt].height,0,It,St,_t[Dt].data);for(let Pe=0;Pe<he.length;Pe++){let Ss=he[Pe].image[Dt].image;Yt?Mt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Pe+1,0,0,Ss.width,Ss.height,It,St,Ss.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Pe+1,Et,Ss.width,Ss.height,0,It,St,Ss.data)}}else{Yt?Mt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,It,St,_t[Dt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Et,It,St,_t[Dt]);for(let Pe=0;Pe<he.length;Pe++){let un=he[Pe];Yt?Mt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Pe+1,0,0,It,St,un.image[Dt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Pe+1,Et,It,St,un.image[Dt])}}}w(y)&&y.mipmapsAutoUpdate===!0&&v(e.TEXTURE_CUBE_MAP),wt.__version=xt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function K(C,y,J,yt,xt,wt){let Ct=r.convert(J.format,J.colorSpace),pt=r.convert(J.type),mt=A(J.internalFormat,Ct,pt,J.normalized,J.colorSpace),Rt=i.get(y),F=i.get(J);if(F.__renderTarget=y,!Rt.__hasExternalTextures){let _t=Math.max(1,y.width>>wt),ut=Math.max(1,y.height>>wt);xt===e.TEXTURE_3D||xt===e.TEXTURE_2D_ARRAY?n.texImage3D(xt,wt,mt,_t,ut,y.depth,0,Ct,pt,null):n.texImage2D(xt,wt,mt,_t,ut,0,Ct,pt,null)}n.bindFramebuffer(e.FRAMEBUFFER,C),vt(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,yt,xt,F.__webglTexture,0,se(y)):(xt===e.TEXTURE_2D||xt>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,yt,xt,F.__webglTexture,wt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function dt(C,y,J){if(e.bindRenderbuffer(e.RENDERBUFFER,C),y.depthBuffer){let yt=y.depthTexture,xt=yt&&yt.isDepthTexture?yt.type:null,wt=_(y.stencilBuffer,xt),Ct=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;vt(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,se(y),wt,y.width,y.height):J?e.renderbufferStorageMultisample(e.RENDERBUFFER,se(y),wt,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,wt,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ct,e.RENDERBUFFER,C)}else{let yt=y.textures;for(let xt=0;xt<yt.length;xt++){let wt=yt[xt],Ct=r.convert(wt.format,wt.colorSpace),pt=r.convert(wt.type),mt=A(wt.internalFormat,Ct,pt,wt.normalized,wt.colorSpace);vt(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,se(y),mt,y.width,y.height):J?e.renderbufferStorageMultisample(e.RENDERBUFFER,se(y),mt,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,mt,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ft(C,y,J){let yt=y.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=i.get(y.depthTexture);xt.__renderTarget=y;let wt=yt?y.depthTexture.image[0]:y.depthTexture.image;(!xt.__webglTexture||wt.width!==y.width||wt.height!==y.height)&&(wt.width=y.width,wt.height=y.height,y.depthTexture.needsUpdate=!0),yt?k(y.depthTexture,0):bt(y.depthTexture,0);let Ct=xt.__webglTexture,pt=se(y),mt=yt?e.TEXTURE_CUBE_MAP_POSITIVE_X+J:e.TEXTURE_2D,Rt=y.depthTexture.format===ls?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(y.depthTexture.format===is)vt(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Rt,mt,Ct,0,pt):e.framebufferTexture2D(e.FRAMEBUFFER,Rt,mt,Ct,0);else if(y.depthTexture.format===ls)vt(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Rt,mt,Ct,0,pt):e.framebufferTexture2D(e.FRAMEBUFFER,Rt,mt,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function V(C){let y=i.get(C),J=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let yt=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),yt){let xt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,yt.removeEventListener("dispose",xt)};yt.addEventListener("dispose",xt),y.__depthDisposeCallback=xt}y.__boundDepthTexture=yt}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(J)for(let yt=0;yt<6;yt++)ft(y.__webglFramebuffer[yt],C,yt);else C.texture.mipmaps.length>0?ft(y.__webglFramebuffer[0],C,0):ft(y.__webglFramebuffer,C,0);else if(J){y.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[yt]),y.__webglDepthbuffer[yt]===void 0)y.__webglDepthbuffer[yt]=e.createRenderbuffer(),dt(y.__webglDepthbuffer[yt],C,!1);else{let xt=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,wt=y.__webglDepthbuffer[yt];e.bindRenderbuffer(e.RENDERBUFFER,wt),e.framebufferRenderbuffer(e.FRAMEBUFFER,xt,e.RENDERBUFFER,wt)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),dt(y.__webglDepthbuffer,C,!1);else{let xt=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,wt=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,wt),e.framebufferRenderbuffer(e.FRAMEBUFFER,xt,e.RENDERBUFFER,wt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function R(C,y,J){let yt=i.get(C);y!==void 0&&K(yt.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),J!==void 0&&V(C)}function rt(C){let y=C.texture,J=i.get(C),yt=i.get(y);C.addEventListener("dispose",z),B(C);let xt=C.textures,wt=C.isWebGLCubeRenderTarget===!0,Ct=xt.length>1;if(Ct||(yt.__webglTexture===void 0&&(yt.__webglTexture=e.createTexture()),yt.__version=y.version,a.memory.textures++),wt){J.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(y.mipmaps.length>0){J.__webglFramebuffer[pt]=[];for(let mt=0;mt<y.mipmaps.length;mt++)J.__webglFramebuffer[pt][mt]=e.createFramebuffer()}else J.__webglFramebuffer[pt]=e.createFramebuffer()}else{if(y.mipmaps.length>0){J.__webglFramebuffer=[];for(let pt=0;pt<y.mipmaps.length;pt++)J.__webglFramebuffer[pt]=e.createFramebuffer()}else J.__webglFramebuffer=e.createFramebuffer();if(Ct)for(let pt=0,mt=xt.length;pt<mt;pt++){let Rt=i.get(xt[pt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=e.createTexture(),a.memory.textures++)}if(C.samples>0&&vt(C)===!1){J.__webglMultisampledFramebuffer=e.createFramebuffer(),J.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let pt=0;pt<xt.length;pt++){let mt=xt[pt];J.__webglColorRenderbuffer[pt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,J.__webglColorRenderbuffer[pt]);let Rt=r.convert(mt.format,mt.colorSpace),F=r.convert(mt.type),_t=A(mt.internalFormat,Rt,F,mt.normalized,mt.colorSpace,C.isXRRenderTarget===!0),ut=se(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,ut,_t,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+pt,e.RENDERBUFFER,J.__webglColorRenderbuffer[pt])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(J.__webglDepthRenderbuffer=e.createRenderbuffer(),dt(J.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(wt){n.bindTexture(e.TEXTURE_CUBE_MAP,yt.__webglTexture),ht(e.TEXTURE_CUBE_MAP,y);for(let pt=0;pt<6;pt++)if(y.mipmaps.length>0)for(let mt=0;mt<y.mipmaps.length;mt++)K(J.__webglFramebuffer[pt][mt],C,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,mt);else K(J.__webglFramebuffer[pt],C,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);w(y)?v(e.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),n.unbindTexture()}else if(Ct){for(let pt=0,mt=xt.length;pt<mt;pt++){let Rt=xt[pt],F=i.get(Rt),_t=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_t=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(_t,F.__webglTexture),ht(_t,Rt),K(J.__webglFramebuffer,C,Rt,e.COLOR_ATTACHMENT0+pt,_t,0),w(Rt)&&v(_t)}n.unbindTexture()}else{let pt=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pt=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(pt,yt.__webglTexture),ht(pt,y),y.mipmaps.length>0)for(let mt=0;mt<y.mipmaps.length;mt++)K(J.__webglFramebuffer[mt],C,y,e.COLOR_ATTACHMENT0,pt,mt);else K(J.__webglFramebuffer,C,y,e.COLOR_ATTACHMENT0,pt,0);w(y)?v(pt):y.mipmaps.length>0&&e.texParameteri(pt,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&V(C)}function P(C){let y=C.textures;for(let J=0,yt=y.length;J<yt;J++){let xt=y[J];if(w(xt)&&xt.mipmapsAutoUpdate===!0){let wt=E(C),Ct=i.get(xt).__webglTexture;n.bindTexture(wt,Ct),v(wt),n.unbindTexture()}}}let Gt=[];function Jt(C){if(C.samples>0){if(vt(C)===!1){let y=C.textures,J=C.width,yt=C.height,xt=e.COLOR_BUFFER_BIT,wt=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ct=i.get(C),pt=y.length>1;if(pt)for(let Rt=0;Rt<y.length;Rt++)n.bindFramebuffer(e.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Rt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Ct.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Rt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Rt=0;Rt<y.length;Rt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(xt|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(xt|=e.STENCIL_BUFFER_BIT)),pt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ct.__webglColorRenderbuffer[Rt]);let F=i.get(y[Rt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,F,0)}e.blitFramebuffer(0,0,J,yt,0,0,J,yt,xt,e.NEAREST),l===!0&&(Gt.length=0,Gt.push(e.COLOR_ATTACHMENT0+Rt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Gt.push(wt),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Gt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),pt)for(let Rt=0;Rt<y.length;Rt++){n.bindFramebuffer(e.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Rt,e.RENDERBUFFER,Ct.__webglColorRenderbuffer[Rt]);let F=i.get(y[Rt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Ct.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Rt,e.TEXTURE_2D,F,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let y=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function se(C){return Math.min(s.maxSamples,C.samples)}function vt(C){let y=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function oe(C){let y=a.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function Vt(C,y){let J=C.colorSpace,yt=C.format,xt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||J!==Ps&&J!==cs&&(_e.getTransfer(J)===Ie?(yt!==Si||xt!==Zn)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",J)),y}function ee(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=Z,this.getTextureUnits=lt,this.setTextureUnits=Tt,this.setTexture2D=bt,this.setTexture2DArray=Nt,this.setTexture3D=nt,this.setTextureCube=k,this.rebindTextures=R,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=K,this.useMultisampledRTT=vt,this.dispose=Y}function aS(e,t){function n(i,s=cs){let r,a=_e.getTransfer(s);if(i===Zn)return e.UNSIGNED_BYTE;if(i===Lc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Nc)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ed)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Cd)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ad)return e.BYTE;if(i===Td)return e.SHORT;if(i===fa)return e.UNSIGNED_SHORT;if(i===Pc)return e.INT;if(i===Mi)return e.UNSIGNED_INT;if(i===li)return e.FLOAT;if(i===Kn)return e.HALF_FLOAT;if(i===Rd)return e.ALPHA;if(i===Id)return e.RGB;if(i===Si)return e.RGBA;if(i===is)return e.DEPTH_COMPONENT;if(i===ls)return e.DEPTH_STENCIL;if(i===Dc)return e.RED;if(i===Uc)return e.RED_INTEGER;if(i===zs)return e.RG;if(i===Fc)return e.RG_INTEGER;if(i===Oc)return e.RGBA_INTEGER;if(i===Oo||i===Bo||i===ko||i===zo)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bc||i===kc||i===zc||i===Gc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vc||i===Hc||i===Wc||i===Xc||i===qc||i===Go||i===$c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vc||i===Hc)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xc)return r.COMPRESSED_R11_EAC;if(i===qc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Go)return r.COMPRESSED_RG11_EAC;if(i===$c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yc||i===Zc||i===Kc||i===jc||i===Jc||i===Qc||i===th||i===eh||i===nh||i===ih||i===sh||i===rh||i===ah||i===oh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===th)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===eh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ih)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ah)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lh||i===ch||i===hh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===lh)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uh||i===dh||i===Vo||i===fh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===uh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var oS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lS=`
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

}`,ef=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new xo(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Dn({vertexShader:oS,fragmentShader:lS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new We(new or(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nf=class extends Li{constructor(t,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new ef,m={},S=n.getContextAttributes(),w=null,v=null,E=[],A=[],_=new ct,b=null,B=null,L=new Rn;L.viewport=new He;let H=new Rn;H.viewport=new He;let z=[L,H],st=new Tc,I=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let bt=E[at];return bt===void 0&&(bt=new na,E[at]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(at){let bt=E[at];return bt===void 0&&(bt=new na,E[at]=bt),bt.getGripSpace()},this.getHand=function(at){let bt=E[at];return bt===void 0&&(bt=new na,E[at]=bt),bt.getHandSpace()};function j(at){let bt=A.indexOf(at.inputSource);if(bt===-1)return;let Nt=E[bt];Nt!==void 0&&(Nt.update(at.inputSource,at.frame,c||a),Nt.dispatchEvent({type:at.type,data:at.inputSource}))}function X(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",$);for(let at=0;at<E.length;at++){let bt=A[at];bt!==null&&(A[at]=null,E[at].disconnect(bt))}I=null,Y=null,g.reset();for(let at in m)delete m[at];if(t.setRenderTarget(w),f=null,u=null,d=null,s=null,v=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),B!==null){let at=B.camera;at.fov=B.fov,at.zoom=B.zoom,at.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,i.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){o=at,i.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,n)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",X),s.addEventListener("inputsourceschange",$),S.xrCompatible!==!0&&await n.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Nt=null,nt=null,k=null;S.depth&&(k=S.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Nt=S.stencil?ls:is,nt=S.stencil?dr:Mi);let D={colorFormat:n.RGBA8,depthFormat:k,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(D),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Xn(u.textureWidth,u.textureHeight,{format:Si,type:Zn,depthTexture:new rs(u.textureWidth,u.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,Nt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Nt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,Nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Xn(f.framebufferWidth,f.framebufferHeight,{format:Si,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(at){for(let bt=0;bt<at.removed.length;bt++){let Nt=at.removed[bt],nt=A.indexOf(Nt);nt>=0&&(A[nt]=null,E[nt].disconnect(Nt))}for(let bt=0;bt<at.added.length;bt++){let Nt=at.added[bt],nt=A.indexOf(Nt);if(nt===-1){for(let D=0;D<E.length;D++)if(D>=A.length){A.push(Nt),nt=D;break}else if(A[D]===null){A[D]=Nt,nt=D;break}if(nt===-1)break}let k=E[nt];k&&k.connect(Nt)}}function tt(at,bt){bt===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(bt.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let bt=at.near,Nt=at.far;g.texture!==null&&(g.depthNear>0&&(bt=g.depthNear),g.depthFar>0&&(Nt=g.depthFar)),st.near=H.near=L.near=bt,st.far=H.far=L.far=Nt,(I!==st.near||Y!==st.far)&&(s.updateRenderState({depthNear:st.near,depthFar:st.far}),I=st.near,Y=st.far),st.layers.mask=at.layers.mask|6,L.layers.mask=st.layers.mask&-5,H.layers.mask=st.layers.mask&-3;let nt=at.parent,k=st.cameras;tt(st,nt);for(let D=0;D<k.length;D++)tt(k[D],nt);st.projectionMatrix.copy(L.projectionMatrix),st.projectionMatrixInverse.copy(L.projectionMatrixInverse),B===null&&at.isPerspectiveCamera&&(B={camera:at,fov:at.fov,zoom:at.zoom}),Z(at,st,nt)};function Z(at,bt,Nt){Nt===null?at.matrix.copy(bt.matrixWorld):(at.matrix.copy(Nt.matrixWorld),at.matrix.invert(),at.matrix.multiply(bt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(bt.projectionMatrix),at.projectionMatrixInverse.copy(bt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=ec*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return st},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(at){l=at,u!==null&&(u.fixedFoveation=at),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=at)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(st)},this.getCameraTexture=function(at){return m[at]};let lt=null;function Tt(at,bt){if(h=bt.getViewerPose(c||a),p=bt,h!==null){let Nt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let nt=!1;Nt.length!==st.cameras.length&&(st.cameras.length=0,nt=!0);for(let G=0;G<Nt.length;G++){let ht=Nt[G],gt=null;if(f!==null)gt=f.getViewport(ht);else{let q=d.getViewSubImage(u,ht);gt=q.viewport,G===0&&(t.setRenderTargetTextures(v,q.colorTexture,q.depthStencilTexture),t.setRenderTarget(v))}let T=z[G];T===void 0&&(T=new Rn,T.layers.enable(G),T.viewport=new He,z[G]=T),T.matrix.fromArray(ht.transform.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale),T.projectionMatrix.fromArray(ht.projectionMatrix),T.projectionMatrixInverse.copy(T.projectionMatrix).invert(),T.viewport.set(gt.x,gt.y,gt.width,gt.height),G===0&&(st.matrix.copy(T.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale)),nt===!0&&st.cameras.push(T)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let G=d.getDepthInformation(Nt[0]);G&&G.isValid&&G.texture&&g.init(G,s.renderState)}if(k&&k.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let G=0;G<Nt.length;G++){let ht=Nt[G].camera;if(ht){let gt=m[ht];gt||(gt=new xo,m[ht]=gt);let T=d.getCameraImage(ht);gt.sourceTexture=T}}}}for(let Nt=0;Nt<E.length;Nt++){let nt=A[Nt],k=E[Nt];nt!==null&&k!==void 0&&k.update(nt,bt,c||a)}lt&&lt(at,bt),bt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:bt}),p=null}let Bt=new ng;Bt.setAnimationLoop(Tt),this.setAnimationLoop=function(at){lt=at},this.dispose=function(){}}},cS=new Se,dg=new Zt;dg.set(-1,0,0,0,1,0,0,0,1);function hS(e,t){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Bd(e)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,w,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,S,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===vn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===vn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S=t.get(m),w=S.envMap,v=S.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(cS.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(dg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,S,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=w*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,S){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===vn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let S=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uS(e,t,n,i){let s={},r={};function a(S,w){let v=w.program;i.uniformBlockBinding(S,v,s[S.id])}function o(S,w){let v=s[S.id];v===void 0&&(p(S),v=l(S),s[S.id]=v,S.addEventListener("dispose",g));let E=w.program;i.updateUBOMapping(S,E);let A=t.render.frame;r[S.id]!==A&&(c(S),r[S.id]=A)}function l(S){let w=e.createBuffer(),v=S.__size,E=S.usage;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,v,E),e.bindBuffer(e.UNIFORM_BUFFER,null),w}function c(S){let w=s[S.id],v=S.uniforms,E=S.__cache;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let A=0,_=v.length;A<_;A++){let b=v[A];if(Array.isArray(b))for(let B=0,L=b.length;B<L;B++)h(b[B],A,B,E);else h(b,A,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(S,w,v,E){if(u(S,w,v,E)===!0){let A=S.__offset,_=S.value;if(Array.isArray(_)){let b=0;for(let B=0;B<_.length;B++){let L=_[B],H=x(L,!0);d(L,S.__data,b),b+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,S.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,S.__data)}}function d(S,w,v){typeof S=="number"||typeof S=="boolean"?w[v]=S:S.isMatrix3?(w[v]=S.elements[0],w[v+1]=S.elements[1],w[v+2]=S.elements[2],w[v+3]=0,w[v+4]=S.elements[3],w[v+5]=S.elements[4],w[v+6]=S.elements[5],w[v+7]=0,w[v+8]=S.elements[6],w[v+9]=S.elements[7],w[v+10]=S.elements[8],w[v+11]=0):ArrayBuffer.isView(S)?w.set(S.subarray(0,w.length-v),v):S.toArray(w,v)}function u(S,w,v,E){let A=S.value,_=w+"_"+v;if(Array.isArray(A)){E[_]===void 0&&(E[_]=[]);let b=E[_],B=!1;for(let L=0;L<A.length;L++)f(A[L],b,L)===!0&&(B=!0);return B}return f(A,E,_)}function f(S,w,v){if(w[v]===void 0)return typeof S=="number"||typeof S=="boolean"?w[v]=S:ArrayBuffer.isView(S)?w[v]=S.slice():w[v]=S.clone(),!0;{let E=w[v];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return w[v]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(E.equals(S)===!1)return E.copy(S),!0}}return!1}function p(S){let w=S.uniforms,v=0,E=16;for(let _=0,b=w.length;_<b;_++){let B=Array.isArray(w[_])?w[_]:[w[_]];for(let L=0,H=B.length;L<H;L++){let z=B[L],st=Array.isArray(z.value)?z.value:[z.value],I=Array.isArray(w[_])||Array.isArray(z.value),Y=v;for(let X=0,$=st.length;X<$;X++){let tt=st[X],Z=x(tt,I),lt=v%E,Tt=lt%Z.boundary,Bt=lt+Tt;v+=Tt,Bt!==0&&E-Bt<Z.storage&&(v+=E-Bt),X===0&&(Y=v),v+=Z.storage}let j=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new j((v-Y)/Float32Array.BYTES_PER_ELEMENT),z.__offset=Y}}let A=v%E;return A>0&&(v+=E-A),S.__size=v,S.__cache={},this}function x(S,w){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=16,v.storage=48):S.isMatrix4?(v.boundary=16,v.storage=64):S.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(v.boundary=16,v.storage=S.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",S),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(S){let w=S.target;w.removeEventListener("dispose",g),e.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let S in s)e.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}var dS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function fS(){return Fi===null&&(Fi=new uo(dS,16,16,zs,Kn),Fi.name="DFG_LUT",Fi.minFilter=_n,Fi.magFilter=_n,Fi.wrapS=si,Fi.wrapT=si,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var _h=class{constructor(t={}){let{canvas:n=M0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Zn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,g=new Set([Oc,Fc,Uc]),m=new Set([Zn,Mi,fa,dr,Lc,Nc]),S=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,A=null,_=[],b=[],B=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,H=!1,z=null,st=null,I=null,Y=null;this._outputColorSpace=Qe;let j=0,X=0,$=null,tt=-1,Z=null,lt=new He,Tt=new He,Bt=null,at=new le(0),bt=0,Nt=n.width,nt=n.height,k=1,D=null,N=null,G=new He(0,0,Nt,nt),ht=new He(0,0,Nt,nt),gt=!1,T=new ir,q=new ac,U=!1,Q=!1,K=new Se,dt=new O,ft=new He,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},R=!1;function rt(){return $===null?k:1}let P=i;function Gt(M,W){return n.getContext(M,W)}let Jt,se,vt,oe,Vt,ee,C,y,J,yt,xt,wt,Ct,pt,mt,Rt,F,_t,ut,It,St,Et,Yt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",te,!1),n.addEventListener("webglcontextrestored",he,!1),n.addEventListener("webglcontextcreationerror",Dt,!1),P===null){let W="webgl2";if(P=Gt(W,M),P===null)throw Gt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(M){throw n.removeEventListener("webglcontextlost",te,!1),n.removeEventListener("webglcontextrestored",he,!1),n.removeEventListener("webglcontextcreationerror",Dt,!1),re("WebGLRenderer: "+M.message),M}function ue(){Jt=new wb(P),Jt.init(),St=new aS(P,Jt),se=new fb(P,Jt,t,St),vt=new sS(P,Jt),se.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),st=P.createFramebuffer(),I=P.createFramebuffer(),Y=P.createFramebuffer(),oe=new Eb(P),Vt=new WM,ee=new rS(P,Jt,vt,Vt,se,St,oe),C=new Sb(L),y=new Ry(P),Et=new ub(P,y),J=new Ab(P,y,oe,Et),yt=new Rb(P,J,y,Et,oe),_t=new Cb(P,se,ee),mt=new pb(Vt),xt=new HM(L,C,Jt,se,Et,mt),wt=new hS(L,Vt),Ct=new qM,pt=new JM(Jt),F=new hb(L,C,vt,yt,p,l),Rt=new iS(L,yt,se),Yt=new uS(P,oe,se,vt),ut=new db(P,Jt,oe),It=new Tb(P,Jt,oe),oe.programs=xt.programs,L.capabilities=se,L.extensions=Jt,L.properties=Vt,L.renderLists=Ct,L.shadowMap=Rt,L.state=vt,L.info=oe}x!==Zn&&(B=new Pb(x,n.width,n.height,o,s,r));let Mt=new nf(L,P);this.xr=Mt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let M=Jt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Jt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(M){M!==void 0&&(k=M,this.setSize(Nt,nt,!1))},this.getSize=function(M){return M.set(Nt,nt)},this.setSize=function(M,W,ot=!0){if(Mt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Nt=M,nt=W,n.width=Math.floor(M*k),n.height=Math.floor(W*k),ot===!0&&(n.style.width=M+"px",n.style.height=W+"px"),B!==null&&B.setSize(n.width,n.height),this.setViewport(0,0,M,W)},this.getDrawingBufferSize=function(M){return M.set(Nt*k,nt*k).floor()},this.setDrawingBufferSize=function(M,W,ot){Nt=M,nt=W,k=ot,n.width=Math.floor(M*ot),n.height=Math.floor(W*ot),this.setViewport(0,0,M,W)},this.setEffects=function(M){if(x===Zn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let W=0;W<M.length;W++)if(M[W].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(lt)},this.getViewport=function(M){return M.copy(G)},this.setViewport=function(M,W,ot,et){M.isVector4?G.set(M.x,M.y,M.z,M.w):G.set(M,W,ot,et),vt.viewport(lt.copy(G).multiplyScalar(rt()).round())},this.getScissor=function(M){return M.copy(ht)},this.setScissor=function(M,W,ot,et){M.isVector4?ht.set(M.x,M.y,M.z,M.w):ht.set(M,W,ot,et),vt.scissor(Tt.copy(ht).multiplyScalar(rt()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(M){vt.setScissorTest(gt=M)},this.setOpaqueSort=function(M){D=M},this.setTransparentSort=function(M){N=M},this.getClearColor=function(M){return M.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(M=!0,W=!0,ot=!0){let et=0;if(M){let it=!1;if($!==null){let Lt=$.texture.format;it=g.has(Lt)}if(it){let Lt=$.texture.type,kt=m.has(Lt),Pt=F.getClearColor(),Ot=F.getClearAlpha(),$t=Pt.r,ae=Pt.g,me=Pt.b;kt?(S[0]=$t,S[1]=ae,S[2]=me,S[3]=Ot,P.clearBufferuiv(P.COLOR,0,S)):(w[0]=$t,w[1]=ae,w[2]=me,w[3]=Ot,P.clearBufferiv(P.COLOR,0,w))}else et|=P.COLOR_BUFFER_BIT}W&&(et|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(et|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&P.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),z=M},this.dispose=function(){n.removeEventListener("webglcontextlost",te,!1),n.removeEventListener("webglcontextrestored",he,!1),n.removeEventListener("webglcontextcreationerror",Dt,!1),F.dispose(),Ct.dispose(),pt.dispose(),ee.dispose(),Vt.dispose(),C.dispose(),yt.dispose(),J.dispose(),Et.dispose(),Yt.dispose(),xt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",em),Mt.removeEventListener("sessionend",nm),Ks.stop()};function te(M){M.preventDefault(),Ud("WebGLRenderer: Context Lost."),H=!0}function he(){Ud("WebGLRenderer: Context Restored."),H=!1;let M=oe.autoReset,W=Rt.enabled,ot=Rt.autoUpdate,et=Rt.needsUpdate,it=Rt.type;ue(),oe.autoReset=M,Rt.enabled=W,Rt.autoUpdate=ot,Rt.needsUpdate=et,Rt.type=it}function Dt(M){re("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Pe(M){let W=M.target;W.removeEventListener("dispose",Pe),un(W)}function un(M){Ss(M),Vt.remove(M)}function Ss(M){let W=Vt.get(M).programs;W!==void 0&&(W.forEach(function(ot){xt.releaseProgram(ot)}),M.isShaderMaterial&&xt.releaseShaderCache(M))}this.renderBufferDirect=function(M,W,ot,et,it,Lt){W===null&&(W=V);let kt=it.isMesh&&it.matrixWorld.determinantAffine()<0,Pt=ov(M,W,ot,et,it);vt.setMaterial(et,kt);let Ot=ot.index,$t=1;if(et.wireframe===!0){if(Ot=J.getWireframeAttribute(ot),Ot===void 0)return;$t=2}let ae=ot.drawRange,me=ot.attributes.position,Ht=ae.start*$t,ge=(ae.start+ae.count)*$t;Lt!==null&&(Ht=Math.max(Ht,Lt.start*$t),ge=Math.min(ge,(Lt.start+Lt.count)*$t)),Ot!==null?(Ht=Math.max(Ht,0),ge=Math.min(ge,Ot.count)):me!=null&&(Ht=Math.max(Ht,0),ge=Math.min(ge,me.count));let je=ge-Ht;if(je<0||je===1/0)return;Et.setup(it,et,Pt,ot,Ot);let De,Ne=ut;if(Ot!==null&&(De=y.get(Ot),Ne=It,Ne.setIndex(De)),it.isMesh)et.wireframe===!0?(vt.setLineWidth(et.wireframeLinewidth*rt()),Ne.setMode(P.LINES)):Ne.setMode(P.TRIANGLES);else if(it.isLine){let Mn=et.linewidth;Mn===void 0&&(Mn=1),vt.setLineWidth(Mn*rt()),it.isLineSegments?Ne.setMode(P.LINES):it.isLineLoop?Ne.setMode(P.LINE_LOOP):Ne.setMode(P.LINE_STRIP)}else it.isPoints?Ne.setMode(P.POINTS):it.isSprite&&Ne.setMode(P.TRIANGLES);if(it.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))Ne.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let Mn=it._multiDrawStarts,Wt=it._multiDrawCounts,Cn=it._multiDrawCount,Ce=Ot?y.get(Ot).bytesPerElement:1,js=Vt.get(et).currentProgram.getUniforms();for(let Sn=0;Sn<Cn;Sn++)js.setValue(P,"_gl_DrawID",Sn),Ne.render(Mn[Sn]/Ce,Wt[Sn])}else if(it.isInstancedMesh)Ne.renderInstances(Ht,je,it.count);else if(ot.isInstancedBufferGeometry){let Mn=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Wt=Math.min(ot.instanceCount,Mn);Ne.renderInstances(Ht,je,Wt)}else Ne.render(Ht,je)};function tm(M,W,ot,et){z!==null&&M.isNodeMaterial&&z.setObject(et,M),U===!0&&mt.setState(M,ot,!1),M.transparent===!0&&M.side===Yn&&M.forceSinglePass===!1?(M.side=vn,M.needsUpdate=!0,$a(M,W,et),M.side=ks,M.needsUpdate=!0,$a(M,W,et),M.side=Yn):$a(M,W,et)}this.compile=function(M,W,ot=null){ot===null&&(ot=M),z!==null&&z.renderStart(M,W,ot),A=pt.get(ot),A.init(W),b.push(A),ot.traverseVisible(function(it){it.isLight&&it.layers.test(W.layers)&&(A.pushLight(it),it.castShadow&&A.pushShadow(it))}),M!==ot&&M.traverseVisible(function(it){it.isLight&&it.layers.test(W.layers)&&(A.pushLight(it),it.castShadow&&A.pushShadow(it))}),A.setupLights(),z!==null&&z.updateLights(A.state.lightsArray),Q=this.localClippingEnabled,U=mt.init(this.clippingPlanes,Q),U===!0&&mt.setGlobalState(this.clippingPlanes,W),z!==null&&Rt.render(A.state.shadowsArray,ot,W);let et=new Set;return M.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let Lt=it.material;if(Lt)if(Array.isArray(Lt))for(let kt=0;kt<Lt.length;kt++){let Pt=Lt[kt];tm(Pt,ot,W,it),et.add(Pt)}else tm(Lt,ot,W,it),et.add(Lt)}),A=b.pop(),z!==null&&z.renderEnd(),et},this.compileAsync=function(M,W,ot=null){let et=this.compile(M,W,ot);return new Promise(it=>{function Lt(){if(et.forEach(function(kt){let Ot=Vt.get(kt).currentProgram;(Ot===void 0||Ot.isReady())&&et.delete(kt)}),et.size===0){it(M);return}setTimeout(Lt,10)}Jt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Ru=null;function rv(M){Ru&&Ru(M)}function em(){Ks.stop()}function nm(){Ks.start()}let Ks=new ng;Ks.setAnimationLoop(rv),typeof self<"u"&&Ks.setContext(self),this.setAnimationLoop=function(M){Ru=M,Mt.setAnimationLoop(M),M===null?Ks.stop():Ks.start()},Mt.addEventListener("sessionstart",em),Mt.addEventListener("sessionend",nm),this.render=function(M,W){if(W!==void 0&&W.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;z!==null&&z.renderStart(M,W);let ot=Mt.enabled===!0&&Mt.isPresenting===!0,et=B!==null&&($===null||ot)&&B.begin(L,$);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(W),W=Mt.getCamera()),M.isScene===!0&&M.onBeforeRender(L,M,W,$),A=pt.get(M,b.length),A.init(W),A.state.textureUnits=ee.getTextureUnits(),b.push(A),K.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?q.setFromArrayCamera(W):T.setFromProjectionMatrix(K,ri,W.reversedDepth),Q=this.localClippingEnabled,U=mt.init(this.clippingPlanes,Q),E=Ct.get(M,_.length),E.init(),_.push(E),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let kt=L.xr.getDepthSensingMesh();kt!==null&&Iu(kt,W,-1/0,L.sortObjects)}Iu(M,W,0,L.sortObjects),E.finish(),z!==null&&z.updateLights(A.state.lightsArray),L.sortObjects===!0&&E.sort(D,N),R=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,R&&F.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),U===!0&&mt.beginShadows();let it=A.state.shadowsArray;if(Rt.render(it,M,W),U===!0&&mt.endShadows(),(et&&B.hasRenderPass())===!1){let kt=E.opaque,Pt=E.transmissive;if(A.setupLights(),W.isArrayCamera){let Ot=W.cameras;if(Pt.length>0)for(let $t=0,ae=Ot.length;$t<ae;$t++){let me=Ot[$t];sm(kt,Pt,M,me)}R&&F.render(M);for(let $t=0,ae=Ot.length;$t<ae;$t++){let me=Ot[$t];im(E,M,me,me.viewport)}}else Pt.length>0&&sm(kt,Pt,M,W),R&&F.render(M),im(E,M,W)}$!==null&&X===0&&(ee.updateMultisampleRenderTarget($),ee.updateRenderTargetMipmap($)),et&&B.end(L),M.isScene===!0&&M.onAfterRender(L,M,W),Et.resetDefaultState(),tt=-1,Z=null,b.pop(),b.length>0?(A=b[b.length-1],ee.setTextureUnits(A.state.textureUnits),U===!0&&mt.setGlobalState(L.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,z!==null&&z.renderEnd()};function Iu(M,W,ot,et){if(M.visible===!1)return;if(M.layers.test(W.layers)){if(M.isGroup)ot=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(W);else if(M.isLight)A.pushLight(M),M.castShadow&&A.pushShadow(M);else if(M.isSprite){let kt=W.isArrayCamera?q:T;if(!M.frustumCulled||M.intersectsFrustum(kt)){et&&ft.setFromMatrixPosition(M.matrixWorld).applyMatrix4(K);let Pt=yt.update(M),Ot=M.material;Ot.visible&&E.push(M,Pt,Ot,ot,ft.z,null,W)}}else if(M.isMesh||M.isLine||M.isPoints){let kt=W.isArrayCamera?q:T;if(!M.frustumCulled||M.intersectsFrustum(kt)){let Pt=yt.update(M),Ot=M.material;if(et&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ft.copy(M.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),ft.copy(Pt.boundingSphere.center)),ft.applyMatrix4(M.matrixWorld).applyMatrix4(K)),Array.isArray(Ot)){let $t=Pt.groups;for(let ae=0,me=$t.length;ae<me;ae++){let Ht=$t[ae],ge=Ot[Ht.materialIndex];ge&&ge.visible&&E.push(M,Pt,ge,ot,ft.z,Ht,W)}}else Ot.visible&&E.push(M,Pt,Ot,ot,ft.z,null,W)}}}let Lt=M.children;for(let kt=0,Pt=Lt.length;kt<Pt;kt++)Iu(Lt[kt],W,ot,et)}function im(M,W,ot,et){let{opaque:it,transmissive:Lt,transparent:kt}=M;A.setupLightsView(ot),U===!0&&mt.setGlobalState(L.clippingPlanes,ot),et&&vt.viewport(lt.copy(et)),it.length>0&&yl(it,W,ot),Lt.length>0&&yl(Lt,W,ot),kt.length>0&&yl(kt,W,ot),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function sm(M,W,ot,et){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[et.id]===void 0){let Ht=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[et.id]=new Xn(1,1,{generateMipmaps:!0,type:Ht?Kn:Zn,minFilter:os,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let Lt=A.state.transmissionRenderTarget[et.id],kt=et.viewport||lt;Lt.setSize(kt.z*L.transmissionResolutionScale,kt.w*L.transmissionResolutionScale);let Pt=L.getRenderTarget(),Ot=L.getActiveCubeFace(),$t=L.getActiveMipmapLevel();L.setRenderTarget(Lt),L.getClearColor(at),bt=L.getClearAlpha(),bt<1&&L.setClearColor(16777215,.5),L.clear(),R&&F.render(ot);let ae=L.toneMapping;L.toneMapping=Ui;let me=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),A.setupLightsView(et),U===!0&&mt.setGlobalState(L.clippingPlanes,et),yl(M,ot,et),ee.updateMultisampleRenderTarget(Lt),ee.updateRenderTargetMipmap(Lt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let ge=0,je=W.length;ge<je;ge++){let De=W[ge],{object:Ne,geometry:Mn,material:Wt,group:Cn}=De;if(Wt.side===Yn&&Ne.layers.test(et.layers)){let Ce=Wt.side;Wt.side=vn,Wt.needsUpdate=!0,rm(Ne,ot,et,Mn,Wt,Cn),Wt.side=Ce,Wt.needsUpdate=!0,Ht=!0}}Ht===!0&&(ee.updateMultisampleRenderTarget(Lt),ee.updateRenderTargetMipmap(Lt))}L.setRenderTarget(Pt,Ot,$t),L.setClearColor(at,bt),me!==void 0&&(et.viewport=me),L.toneMapping=ae}function yl(M,W,ot){let et=W.isScene===!0?W.overrideMaterial:null;for(let it=0,Lt=M.length;it<Lt;it++){let kt=M[it],{object:Pt,geometry:Ot,group:$t}=kt,ae=kt.material;ae.allowOverride===!0&&et!==null&&(ae=et),Pt.layers.test(ot.layers)&&rm(Pt,W,ot,Ot,ae,$t)}}function rm(M,W,ot,et,it,Lt){z!==null&&it.isNodeMaterial&&z.setObject(M,it),M.onBeforeRender(L,W,ot,et,it,Lt),M.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),it.onBeforeRender(L,W,ot,et,M,Lt),it.transparent===!0&&it.side===Yn&&it.forceSinglePass===!1?(it.side=vn,it.needsUpdate=!0,L.renderBufferDirect(ot,W,et,it,M,Lt),it.side=ks,it.needsUpdate=!0,L.renderBufferDirect(ot,W,et,it,M,Lt),it.side=Yn):L.renderBufferDirect(ot,W,et,it,M,Lt),M.onAfterRender(L,W,ot,et,it,Lt)}function am(M){let W=0;for(let ot of M)ot.texture!==null&&W++;return W}function $a(M,W,ot){W.isScene!==!0&&(W=V);let et=Vt.get(M),it=A.state.lights,Lt=A.state.shadowsArray,kt=it.state.version,Pt=xt.getParameters(M,it.state,Lt,W,ot,A.state.lightProbeGridArray),Ot=xt.getProgramCacheKey(Pt),$t=et.programs;et.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?W.environment:null,et.fog=W.fog;let ae=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;et.envMap=C.get(M.envMap||et.environment,ae),et.envMapRotation=et.environment!==null&&M.envMap===null?W.environmentRotation:M.envMapRotation,$t===void 0&&(M.addEventListener("dispose",Pe),$t=new Map,et.programs=$t,et.programVariants=new Map);let me=$t.get(Ot);if(me!==void 0){if(et.currentProgram===me&&et.lightsStateVersion===kt)return lm(M,Pt),me}else Pt.uniforms=xt.getUniforms(M),z!==null&&M.isNodeMaterial&&z.build(M,ot,Pt),M.onBeforeCompile(Pt,L),me=xt.acquireProgram(Pt,Ot),$t.set(Ot,me),et.uniforms=Pt.uniforms;let Ht=et.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ht.clippingPlanes=mt.uniform),lm(M,Pt),et.needsLights=cv(M),et.lightsStateVersion=kt,et.needsLights&&(Ht.ambientLightColor.value=it.state.ambient,Ht.lightProbe.value=it.state.probe,Ht.sunLights.value=it.state.sun,Ht.sunLightShadows.value=it.state.sunShadow,Ht.directionalLights.value=it.state.directional,Ht.directionalLightShadows.value=it.state.directionalShadow,Ht.spotLights.value=it.state.spot,Ht.spotLightShadows.value=it.state.spotShadow,Ht.rectAreaLights.value=it.state.rectArea,Ht.ltc_1.value=it.state.rectAreaLTC1,Ht.ltc_2.value=it.state.rectAreaLTC2,Ht.pointLights.value=it.state.point,Ht.pointLightShadows.value=it.state.pointShadow,Ht.hemisphereLights.value=it.state.hemi,Ht.sunShadowMatrix.value=it.state.sunShadowMatrix,Ht.sunShadowCascade.value=it.state.sunShadowCascade,Ht.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Ht.spotLightMatrix.value=it.state.spotLightMatrix,Ht.spotLightMap.value=it.state.spotLightMap,Ht.pointShadowMatrix.value=it.state.pointShadowMatrix),et.numLightProbeGrids=am(A.state.lightProbeGridArray),et.currentProgram=me,et.uniformsList=null,me}function av(M,W,ot,et,it){let Lt=Vt.get(M),kt=Lt.currentProgram.id+","+et+","+it,Pt=Lt.programVariants.get(kt);return Pt===void 0?(Pt=$a(M,W,ot),Lt.programVariants.set(kt,Pt)):(Lt.currentProgram=Pt,Lt.uniformsList=null,Lt.outputColorSpace=et,Lt.toneMapping=it),Pt}function om(M){if(M.uniformsList===null){let W=M.currentProgram.getUniforms();M.uniformsList=ma.seqWithValue(W.seq,M.uniforms)}return M.uniformsList}function lm(M,W){let ot=Vt.get(M);ot.outputColorSpace=W.outputColorSpace,ot.batching=W.batching,ot.batchingColor=W.batchingColor,ot.instancing=W.instancing,ot.instancingColor=W.instancingColor,ot.instancingMorph=W.instancingMorph,ot.skinning=W.skinning,ot.morphTargets=W.morphTargets,ot.morphNormals=W.morphNormals,ot.morphColors=W.morphColors,ot.morphTargetsCount=W.morphTargetsCount,ot.numClippingPlanes=W.numClippingPlanes,ot.numIntersection=W.numClipIntersection,ot.vertexAlphas=W.vertexAlphas,ot.vertexTangents=W.vertexTangents,ot.toneMapping=W.toneMapping}function ov(M,W,ot,et,it){W.isScene!==!0&&(W=V),ee.resetTextureUnits();let Lt=W.fog,kt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?W.environment:null,Pt=$===null?L.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:_e.workingColorSpace,Ot=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,$t=C.get(et.envMap||kt,Ot),ae=et.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,me=!!ot.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Ht=!!ot.morphAttributes.position,ge=!!ot.morphAttributes.normal,je=!!ot.morphAttributes.color,De=Ui;et.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(De=L.toneMapping);let Ne=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Mn=Ne!==void 0?Ne.length:0,Wt=Vt.get(et),Cn=A.state.lights;if(U===!0&&(Q===!0||M!==Z)){let Ge=M===Z&&et.id===tt;mt.setState(et,M,Ge)}let Ce=!1,js=!1;et.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==Cn.state.version||it.isBatchedMesh&&Wt.batching===!1||!it.isBatchedMesh&&Wt.batching===!0||it.isBatchedMesh&&Wt.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&Wt.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&Wt.instancing===!1||!it.isInstancedMesh&&Wt.instancing===!0||it.isSkinnedMesh&&Wt.skinning===!1||!it.isSkinnedMesh&&Wt.skinning===!0||it.isInstancedMesh&&Wt.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Wt.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Wt.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Wt.instancingMorph===!1&&it.morphTexture!==null||Wt.envMap!==$t||et.fog===!0&&Wt.fog!==Lt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==mt.numPlanes||Wt.numIntersection!==mt.numIntersection)||Wt.vertexAlphas!==ae||Wt.vertexTangents!==me||Wt.morphTargets!==Ht||Wt.morphNormals!==ge||Wt.morphColors!==je||Wt.morphTargetsCount!==Mn||Wt.numLightProbeGrids!==am(A.state.lightProbeGridArray)?Ce=!0:(Wt.outputColorSpace!==Pt||Wt.toneMapping!==De)&&(js=!0):(Ce=!0,Wt.__version=et.version);let Sn=Wt.currentProgram;(Ce===!0||js===!0)&&(Sn=js===!0?av(et,W,it,Pt,De):$a(et,W,it),z&&et.isNodeMaterial&&z.onUpdateProgram(et,Sn,Wt));let bl=!1,ws=!1,Js=!1,Me=Sn.getUniforms(),gn=Wt.uniforms;if(vt.useProgram(Sn.program)&&(bl=!0,ws=!0,Js=!0),et.id!==tt&&(tt=et.id,ws=!0),bl||Z!==M){vt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Me.setValue(P,"projectionMatrix",M.projectionMatrix),Me.setValue(P,"viewMatrix",M.matrixWorldInverse);let dn=Me.map.cameraPosition;dn!==void 0&&dn.setValue(P,dt.setFromMatrixPosition(M.matrixWorld)),se.logarithmicDepthBuffer&&Me.setValue(P,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Me.setValue(P,"isOrthographic",M.isOrthographicCamera===!0),Z!==M&&(Z=M,ws=!0,Js=!0)}if(Wt.needsLights&&(Cn.state.sunShadowMap.length>0&&Me.setValue(P,"sunShadowMap",Cn.state.sunShadowMap,ee),Cn.state.directionalShadowMap.length>0&&Me.setValue(P,"directionalShadowMap",Cn.state.directionalShadowMap,ee),Cn.state.spotShadowMap.length>0&&Me.setValue(P,"spotShadowMap",Cn.state.spotShadowMap,ee),Cn.state.pointShadowMap.length>0&&Me.setValue(P,"pointShadowMap",Cn.state.pointShadowMap,ee)),it.isSkinnedMesh){Me.setOptional(P,it,"bindMatrix"),Me.setOptional(P,it,"bindMatrixInverse");let Ge=it.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Me.setValue(P,"boneTexture",Ge.boneTexture,ee))}it.isBatchedMesh&&(Me.setOptional(P,it,"batchingTexture"),Me.setValue(P,"batchingTexture",it._matricesTexture,ee),Me.setOptional(P,it,"batchingIdTexture"),Me.setValue(P,"batchingIdTexture",it._indirectTexture,ee),Me.setOptional(P,it,"batchingColorTexture"),it._colorsTexture!==null&&Me.setValue(P,"batchingColorTexture",it._colorsTexture,ee));let mi=ot.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&_t.update(it,ot,Sn),(ws||Wt.receiveShadow!==it.receiveShadow)&&(Wt.receiveShadow=it.receiveShadow,Me.setValue(P,"receiveShadow",it.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&W.environment!==null&&(gn.envMapIntensity.value=W.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=fS()),ws){if(Me.setValue(P,"toneMappingExposure",L.toneMappingExposure),Wt.needsLights&&lv(gn,Js),Lt&&et.fog===!0&&wt.refreshFogUniforms(gn,Lt),wt.refreshMaterialUniforms(gn,et,k,nt,A.state.transmissionRenderTarget[M.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Ge=v,dn=0;for(let Zi of A.state.lightProbeGridArray)Zi.texture!==null&&(Ge.textures[dn]=Zi.texture,Ge.min[dn]=Zi.boundingBox.min,Ge.max[dn]=Zi.boundingBox.max,Ge.resolution[dn]=Zi.resolution,dn++);for(let Zi in Ge)Ge[Zi].length=dn;gn.probesSH.value=Ge.textures,gn.probesMin.value=Ge.min,gn.probesMax.value=Ge.max,gn.probesResolution.value=Ge.resolution}ma.upload(P,om(Wt),gn,ee)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(ma.upload(P,om(Wt),gn,ee),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Me.setValue(P,"center",it.center),Me.setValue(P,"modelViewMatrix",it.modelViewMatrix),Me.setValue(P,"normalMatrix",it.normalMatrix),Me.setValue(P,"modelMatrix",it.matrixWorld),et.uniformsGroups!==void 0){let Ge=et.uniformsGroups;for(let dn=0,Zi=Ge.length;dn<Zi;dn++){let hm=Ge[dn];Yt.update(hm,Sn),Yt.bind(hm,Sn)}}return Sn}function lv(M,W){M.ambientLightColor.needsUpdate=W,M.lightProbe.needsUpdate=W,M.sunLights.needsUpdate=W,M.sunLightShadows.needsUpdate=W,M.directionalLights.needsUpdate=W,M.directionalLightShadows.needsUpdate=W,M.pointLights.needsUpdate=W,M.pointLightShadows.needsUpdate=W,M.spotLights.needsUpdate=W,M.spotLightShadows.needsUpdate=W,M.rectAreaLights.needsUpdate=W,M.hemisphereLights.needsUpdate=W}function cv(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(M,W,ot){let et=Vt.get(M);et.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),Vt.get(M.texture).__webglTexture=W,Vt.get(M.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:ot,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,W){let ot=Vt.get(M);ot.__webglFramebuffer=W,ot.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(M,W=0,ot=0){$=M,j=W,X=ot;let et=null,it=!1,Lt=!1;if(M){let Pt=Vt.get(M);if(Pt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(P.FRAMEBUFFER,Pt.__webglFramebuffer),lt.copy(M.viewport),Tt.copy(M.scissor),Bt=M.scissorTest,vt.viewport(lt),vt.scissor(Tt),vt.setScissorTest(Bt),tt=-1;return}else if(Pt.__webglFramebuffer===void 0)ee.setupRenderTarget(M);else if(Pt.__hasExternalTextures)ee.rebindTextures(M,Vt.get(M.texture).__webglTexture,Vt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ae=M.depthTexture;if(Pt.__boundDepthTexture!==ae){if(ae!==null&&Vt.has(ae)&&(M.width!==ae.image.width||M.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(M)}}let Ot=M.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Lt=!0);let $t=Vt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray($t[W])?et=$t[W][ot]:et=$t[W],it=!0):M.samples>0&&ee.useMultisampledRTT(M)===!1?et=Vt.get(M).__webglMultisampledFramebuffer:Array.isArray($t)?et=$t[ot]:et=$t,lt.copy(M.viewport),Tt.copy(M.scissor),Bt=M.scissorTest}else lt.copy(G).multiplyScalar(k).floor(),Tt.copy(ht).multiplyScalar(k).floor(),Bt=gt;if(ot!==0&&(et=st),vt.bindFramebuffer(P.FRAMEBUFFER,et)&&vt.drawBuffers(M,et),vt.viewport(lt),vt.scissor(Tt),vt.setScissorTest(Bt),it){let Pt=Vt.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+W,Pt.__webglTexture,ot)}else if(Lt){let Pt=W;for(let Ot=0;Ot<M.textures.length;Ot++){let $t=Vt.get(M.textures[Ot]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ot,$t.__webglTexture,ot,Pt)}}else if(M!==null&&ot!==0){let Pt=Vt.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Pt.__webglTexture,ot)}tt=-1};function cm(M){let W=Vt.get(M);return(W.__readFormat!==M.format||W.__readType!==M.type)&&(W.__readFormat=M.format,W.__readType=M.type,W.__formatReadable=se.textureFormatReadable(M.format),W.__typeReadable=se.textureTypeReadable(M.type)),W}this.readRenderTargetPixels=function(M,W,ot,et,it,Lt,kt,Pt=0){if(!(M&&M.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Vt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&kt!==void 0&&(Ot=Ot[kt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){vt.bindFramebuffer(P.FRAMEBUFFER,Ot);try{let $t=M.textures[Pt],ae=$t.format,me=$t.type;M.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Pt);let Ht=cm($t);if(Ht.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=M.width-et&&ot>=0&&ot<=M.height-it&&P.readPixels(W,ot,et,it,St.convert(ae),St.convert(me),Lt)}finally{let $t=$!==null?Vt.get($).__webglFramebuffer:null;vt.bindFramebuffer(P.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(M,W,ot,et,it,Lt,kt,Pt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Vt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&kt!==void 0&&(Ot=Ot[kt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(W>=0&&W<=M.width-et&&ot>=0&&ot<=M.height-it){vt.bindFramebuffer(P.FRAMEBUFFER,Ot);let $t=M.textures[Pt],ae=$t.format,me=$t.type;M.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Pt);let Ht=cm($t);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ge),P.bufferData(P.PIXEL_PACK_BUFFER,Lt.byteLength,P.STREAM_READ),P.readPixels(W,ot,et,it,St.convert(ae),St.convert(me),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let je=$!==null?Vt.get($).__webglFramebuffer:null;vt.bindFramebuffer(P.FRAMEBUFFER,je);let De=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await w0(P,De,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ge),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Lt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(ge),P.deleteSync(De),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,W=null,ot=0){let et=Math.pow(2,-ot),it=Math.floor(M.image.width*et),Lt=Math.floor(M.image.height*et),kt=W!==null?W.x:0,Pt=W!==null?W.y:0;ee.setTexture2D(M,0),P.copyTexSubImage2D(P.TEXTURE_2D,ot,0,0,kt,Pt,it,Lt),vt.unbindTexture()},this.copyTextureToTexture=function(M,W,ot=null,et=null,it=0,Lt=0){let kt,Pt,Ot,$t,ae,me,Ht,ge,je,De=M.isCompressedTexture?M.mipmaps[Lt]:M.image;if(ot!==null)kt=ot.max.x-ot.min.x,Pt=ot.max.y-ot.min.y,Ot=ot.isBox3?ot.max.z-ot.min.z:1,$t=ot.min.x,ae=ot.min.y,me=ot.isBox3?ot.min.z:0;else{let Me=Math.pow(2,-it);kt=Math.floor(De.width*Me),Pt=Math.floor(De.height*Me),M.isDataArrayTexture?Ot=De.depth:M.isData3DTexture?Ot=Math.floor(De.depth*Me):Ot=1,$t=0,ae=0,me=0}et!==null?(Ht=et.x,ge=et.y,je=et.z):(Ht=0,ge=0,je=0);let Ne=St.convert(W.format),Mn=St.convert(W.type),Wt;W.isData3DTexture?(ee.setTexture3D(W,0),Wt=P.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ee.setTexture2DArray(W,0),Wt=P.TEXTURE_2D_ARRAY):(ee.setTexture2D(W,0),Wt=P.TEXTURE_2D),vt.activeTexture(P.TEXTURE0),vt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,W.flipY),vt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),vt.pixelStorei(P.UNPACK_ALIGNMENT,W.unpackAlignment);let Cn=vt.getParameter(P.UNPACK_ROW_LENGTH),Ce=vt.getParameter(P.UNPACK_IMAGE_HEIGHT),js=vt.getParameter(P.UNPACK_SKIP_PIXELS),Sn=vt.getParameter(P.UNPACK_SKIP_ROWS),bl=vt.getParameter(P.UNPACK_SKIP_IMAGES);vt.pixelStorei(P.UNPACK_ROW_LENGTH,De.width),vt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,De.height),vt.pixelStorei(P.UNPACK_SKIP_PIXELS,$t),vt.pixelStorei(P.UNPACK_SKIP_ROWS,ae),vt.pixelStorei(P.UNPACK_SKIP_IMAGES,me);let ws=M.isDataArrayTexture||M.isData3DTexture,Js=W.isDataArrayTexture||W.isData3DTexture;if(M.isDepthTexture){let Me=Vt.get(M),gn=Vt.get(W),mi=Vt.get(Me.__renderTarget),Ge=Vt.get(gn.__renderTarget);vt.bindFramebuffer(P.READ_FRAMEBUFFER,mi.__webglFramebuffer),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let dn=0;dn<Ot;dn++)ws&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Vt.get(M).__webglTexture,it,me+dn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Vt.get(W).__webglTexture,Lt,je+dn)),P.blitFramebuffer($t,ae,$t+kt,ae+Pt,Ht,ge,Ht+kt,ge+Pt,P.DEPTH_BUFFER_BIT,P.NEAREST);vt.bindFramebuffer(P.READ_FRAMEBUFFER,null),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(it!==0||M.isRenderTargetTexture||Vt.has(M)){let Me=Vt.get(M),gn=Vt.get(W);vt.bindFramebuffer(P.READ_FRAMEBUFFER,I),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Y);for(let mi=0;mi<Ot;mi++)ws?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.__webglTexture,it,me+mi):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Me.__webglTexture,it),Js?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gn.__webglTexture,Lt,je+mi):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,gn.__webglTexture,Lt),it!==0?P.blitFramebuffer($t,ae,$t+kt,ae+Pt,Ht,ge,Ht+kt,ge+Pt,P.COLOR_BUFFER_BIT,P.NEAREST):Js?P.copyTexSubImage3D(Wt,Lt,Ht,ge,je+mi,$t,ae,kt,Pt):P.copyTexSubImage2D(Wt,Lt,Ht,ge,$t,ae,kt,Pt);vt.bindFramebuffer(P.READ_FRAMEBUFFER,null),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Js?M.isDataTexture||M.isData3DTexture?P.texSubImage3D(Wt,Lt,Ht,ge,je,kt,Pt,Ot,Ne,Mn,De.data):W.isCompressedArrayTexture?P.compressedTexSubImage3D(Wt,Lt,Ht,ge,je,kt,Pt,Ot,Ne,De.data):P.texSubImage3D(Wt,Lt,Ht,ge,je,kt,Pt,Ot,Ne,Mn,De):M.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Lt,Ht,ge,kt,Pt,Ne,Mn,De.data):M.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Lt,Ht,ge,De.width,De.height,Ne,De.data):P.texSubImage2D(P.TEXTURE_2D,Lt,Ht,ge,kt,Pt,Ne,Mn,De);vt.pixelStorei(P.UNPACK_ROW_LENGTH,Cn),vt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ce),vt.pixelStorei(P.UNPACK_SKIP_PIXELS,js),vt.pixelStorei(P.UNPACK_SKIP_ROWS,Sn),vt.pixelStorei(P.UNPACK_SKIP_IMAGES,bl),Lt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&P.generateMipmap(Wt),vt.unbindTexture()},this.initRenderTarget=function(M){Vt.get(M).__webglFramebuffer===void 0&&ee.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?ee.setTextureCube(M,0):M.isData3DTexture?ee.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?ee.setTexture2DArray(M,0):ee.setTexture2D(M,0),vt.unbindTexture()},this.resetState=function(){j=0,X=0,$=null,vt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),n.unpackColorSpace=_e._getUnpackColorSpace()}};function sf(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},o=e[0].morphTargetsRelative,l=new sn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<e.length;++h){let d=e[h],u=0,f=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==e[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(n)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(n){let h=0,d=[];for(let u=0;u<e.length;++u){let f=e[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=e[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=fg(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);let p=fg(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function fg(e){let t,n,i,s=-1,r=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=h.itemSize),n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let a=new t(r),o=new Wn(a,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let d=l/n;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<n;p++){let x=h.getComponent(u,p);o.setComponent(u+d,p,x)}}else a.set(h.array,l);l+=h.count*n}return s!==void 0&&(o.gpuType=s),o}var qo=Qe,$o=class e extends as{constructor(t){super(t),this.defaultDPI=90,this.defaultUnit="px"}load(t,n,i,s){let r=this,a=new Po(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{n(r.parse(o))}catch(l){s?s(l):console.error(l),r.manager.itemError(t)}},i,s)}parse(t){let n=this;function i(k,D){if(k.nodeType!==1)return;k.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let N=E(k),G=!1,ht=null;switch(k.nodeName){case"svg":D=x(k,D);break;case"style":r(k);break;case"g":D=x(k,D);break;case"path":D=x(k,D),k.hasAttribute("d")&&(ht=s(k));break;case"rect":D=x(k,D),ht=l(k);break;case"polygon":D=x(k,D),ht=c(k);break;case"polyline":D=x(k,D),ht=h(k);break;case"circle":D=x(k,D),ht=d(k);break;case"ellipse":D=x(k,D),ht=u(k);break;case"line":D=x(k,D),ht=f(k);break;case"defs":G=!0;break;case"use":D=x(k,D);let q=(k.getAttributeNS("http://www.w3.org/1999/xlink","href")||k.getAttribute("href")||"").substring(1),U=k.viewportElement.getElementById(q);U?i(U,D):console.warn("SVGLoader: 'use node' references non-existent node id: "+q);break;default:}if(ht){D.fill!==void 0&&D.fill!=="none"&&!D.fill.startsWith("url")&&ht.color.setStyle(D.fill,qo),b(ht,bt),Y.push(ht);let T=Object.assign({},D);T.strokeWidth=D.strokeWidth*st(bt),ht.userData={node:k,style:T,transform:bt.clone(),gradients:X}}let gt=k.childNodes;for(let T=0;T<gt.length;T++){let q=gt[T];G&&q.nodeName!=="style"&&q.nodeName!=="defs"||i(q,D)}N&&($.pop(),$.length>0?bt.copy($[$.length-1]):bt.identity())}function s(k){let D=new bi,N=new ct,G=new ct,ht=new ct,gt=!1,T=k.getAttribute("d");if(T===""||T==="none")return null;let q=T.match(/[a-df-z][^a-df-z]*/ig);for(let U=0,Q=q.length;U<Q;U++){let K=q[U],dt=K.charAt(0),ft=K.slice(1).trim();gt===!0&&(dt!=="M"&&dt!=="m"&&dt!=="Z"&&dt!=="z"&&D.moveTo(ht.x,ht.y),gt=!1);let V;switch(dt){case"M":V=m(ft);for(let R=0,rt=V.length;R<rt;R+=2)N.x=V[R+0],N.y=V[R+1],G.x=N.x,G.y=N.y,R===0?D.moveTo(N.x,N.y):D.lineTo(N.x,N.y),R===0&&ht.copy(N);break;case"H":V=m(ft);for(let R=0,rt=V.length;R<rt;R++)N.x=V[R],G.x=N.x,G.y=N.y,D.lineTo(N.x,N.y);break;case"V":V=m(ft);for(let R=0,rt=V.length;R<rt;R++)N.y=V[R],G.x=N.x,G.y=N.y,D.lineTo(N.x,N.y);break;case"L":V=m(ft);for(let R=0,rt=V.length;R<rt;R+=2)N.x=V[R+0],N.y=V[R+1],G.x=N.x,G.y=N.y,D.lineTo(N.x,N.y);break;case"C":V=m(ft);for(let R=0,rt=V.length;R<rt;R+=6)D.bezierCurveTo(V[R+0],V[R+1],V[R+2],V[R+3],V[R+4],V[R+5]),G.x=V[R+2],G.y=V[R+3],N.x=V[R+4],N.y=V[R+5];break;case"S":V=m(ft);for(let R=0,rt=V.length;R<rt;R+=4)D.bezierCurveTo(g(N.x,G.x),g(N.y,G.y),V[R+0],V[R+1],V[R+2],V[R+3]),G.x=V[R+0],G.y=V[R+1],N.x=V[R+2],N.y=V[R+3];break;case"Q":V=m(ft);for(let R=0,rt=V.length;R<rt;R+=4)D.quadraticCurveTo(V[R+0],V[R+1],V[R+2],V[R+3]),G.x=V[R+0],G.y=V[R+1],N.x=V[R+2],N.y=V[R+3];break;case"T":V=m(ft);for(let R=0,rt=V.length;R<rt;R+=2){let P=g(N.x,G.x),Gt=g(N.y,G.y);D.quadraticCurveTo(P,Gt,V[R+0],V[R+1]),G.x=P,G.y=Gt,N.x=V[R+0],N.y=V[R+1]}break;case"A":V=m(ft,[3,4],7);for(let R=0,rt=V.length;R<rt;R+=7){if(V[R+5]==N.x&&V[R+6]==N.y)continue;let P=N.clone();N.x=V[R+5],N.y=V[R+6],G.x=N.x,G.y=N.y,a(D,V[R],V[R+1],V[R+2],V[R+3],V[R+4],P,N)}break;case"m":V=m(ft);for(let R=0,rt=V.length;R<rt;R+=2)N.x+=V[R+0],N.y+=V[R+1],G.x=N.x,G.y=N.y,R===0?D.moveTo(N.x,N.y):D.lineTo(N.x,N.y),R===0&&ht.copy(N);break;case"h":V=m(ft);for(let R=0,rt=V.length;R<rt;R++)N.x+=V[R],G.x=N.x,G.y=N.y,D.lineTo(N.x,N.y);break;case"v":V=m(ft);for(let R=0,rt=V.length;R<rt;R++)N.y+=V[R],G.x=N.x,G.y=N.y,D.lineTo(N.x,N.y);break;case"l":V=m(ft);for(let R=0,rt=V.length;R<rt;R+=2)N.x+=V[R+0],N.y+=V[R+1],G.x=N.x,G.y=N.y,D.lineTo(N.x,N.y);break;case"c":V=m(ft);for(let R=0,rt=V.length;R<rt;R+=6)D.bezierCurveTo(N.x+V[R+0],N.y+V[R+1],N.x+V[R+2],N.y+V[R+3],N.x+V[R+4],N.y+V[R+5]),G.x=N.x+V[R+2],G.y=N.y+V[R+3],N.x+=V[R+4],N.y+=V[R+5];break;case"s":V=m(ft);for(let R=0,rt=V.length;R<rt;R+=4)D.bezierCurveTo(g(N.x,G.x),g(N.y,G.y),N.x+V[R+0],N.y+V[R+1],N.x+V[R+2],N.y+V[R+3]),G.x=N.x+V[R+0],G.y=N.y+V[R+1],N.x+=V[R+2],N.y+=V[R+3];break;case"q":V=m(ft);for(let R=0,rt=V.length;R<rt;R+=4)D.quadraticCurveTo(N.x+V[R+0],N.y+V[R+1],N.x+V[R+2],N.y+V[R+3]),G.x=N.x+V[R+0],G.y=N.y+V[R+1],N.x+=V[R+2],N.y+=V[R+3];break;case"t":V=m(ft);for(let R=0,rt=V.length;R<rt;R+=2){let P=g(N.x,G.x),Gt=g(N.y,G.y);D.quadraticCurveTo(P,Gt,N.x+V[R+0],N.y+V[R+1]),G.x=P,G.y=Gt,N.x=N.x+V[R+0],N.y=N.y+V[R+1]}break;case"a":V=m(ft,[3,4],7);for(let R=0,rt=V.length;R<rt;R+=7){if(V[R+5]==0&&V[R+6]==0)continue;let P=N.clone();N.x+=V[R+5],N.y+=V[R+6],G.x=N.x,G.y=N.y,a(D,V[R],V[R+1],V[R+2],V[R+3],V[R+4],P,N)}break;case"Z":case"z":D.currentPath.autoClose=!0,D.currentPath.curves.length>0&&(N.copy(ht),D.currentPath.currentPoint.copy(N),gt=!0);break;default:console.warn(K)}}return D}function r(k){if(!(!k.sheet||!k.sheet.cssRules||!k.sheet.cssRules.length))for(let D=0;D<k.sheet.cssRules.length;D++){let N=k.sheet.cssRules[D];if(N.type!==1)continue;let G=N.selectorText.split(/,/gm).filter(Boolean).map(gt=>gt.trim()),ht={};for(let gt=0;gt<N.style.length;gt++){let T=N.style[gt];ht[T]=N.style.getPropertyValue(T)}for(let gt=0;gt<G.length;gt++)j[G[gt]]=Object.assign(j[G[gt]]||{},ht)}}function a(k,D,N,G,ht,gt,T,q){if(D==0||N==0){k.lineTo(q.x,q.y);return}G=G*Math.PI/180,D=Math.abs(D),N=Math.abs(N);let U=(T.x-q.x)/2,Q=(T.y-q.y)/2,K=Math.cos(G)*U+Math.sin(G)*Q,dt=-Math.sin(G)*U+Math.cos(G)*Q,ft=D*D,V=N*N,R=K*K,rt=dt*dt,P=R/ft+rt/V;if(P>1){let J=Math.sqrt(P);D=J*D,N=J*N,ft=D*D,V=N*N}let Gt=ft*rt+V*R,Jt=(ft*V-Gt)/Gt,se=Math.sqrt(Math.max(0,Jt));ht===gt&&(se=-se);let vt=se*D*dt/N,oe=-se*N*K/D,Vt=Math.cos(G)*vt-Math.sin(G)*oe+(T.x+q.x)/2,ee=Math.sin(G)*vt+Math.cos(G)*oe+(T.y+q.y)/2,C=o(1,0,(K-vt)/D,(dt-oe)/N),y=o((K-vt)/D,(dt-oe)/N,(-K-vt)/D,(-dt-oe)/N)%(Math.PI*2);k.currentPath.absellipse(Vt,ee,D,N,C,C+y,gt===0,G)}function o(k,D,N,G){let ht=k*N+D*G,gt=Math.sqrt(k*k+D*D)*Math.sqrt(N*N+G*G),T=Math.acos(Math.max(-1,Math.min(1,ht/gt)));return k*G-D*N<0&&(T=-T),T}function l(k){let D=v(k.getAttribute("x")||0),N=v(k.getAttribute("y")||0),G=v(k.getAttribute("rx")||k.getAttribute("ry")||0),ht=v(k.getAttribute("ry")||k.getAttribute("rx")||0),gt=v(k.getAttribute("width")),T=v(k.getAttribute("height")),q=1-.551915024494,U=new bi;return U.moveTo(D+G,N),U.lineTo(D+gt-G,N),(G!==0||ht!==0)&&U.bezierCurveTo(D+gt-G*q,N,D+gt,N+ht*q,D+gt,N+ht),U.lineTo(D+gt,N+T-ht),(G!==0||ht!==0)&&U.bezierCurveTo(D+gt,N+T-ht*q,D+gt-G*q,N+T,D+gt-G,N+T),U.lineTo(D+G,N+T),(G!==0||ht!==0)&&U.bezierCurveTo(D+G*q,N+T,D,N+T-ht*q,D,N+T-ht),U.lineTo(D,N+ht),(G!==0||ht!==0)&&U.bezierCurveTo(D,N+ht*q,D+G*q,N,D+G,N),U}function c(k){function D(gt,T,q){let U=v(T),Q=v(q);ht===0?G.moveTo(U,Q):G.lineTo(U,Q),ht++}let N=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:,|\s)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,G=new bi,ht=0;return k.getAttribute("points").replace(N,D),G.currentPath.autoClose=!0,G}function h(k){function D(gt,T,q){let U=v(T),Q=v(q);ht===0?G.moveTo(U,Q):G.lineTo(U,Q),ht++}let N=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:,|\s)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,G=new bi,ht=0;return k.getAttribute("points").replace(N,D),G.currentPath.autoClose=!1,G}function d(k){let D=v(k.getAttribute("cx")||0),N=v(k.getAttribute("cy")||0),G=v(k.getAttribute("r")||0),ht=new Di;ht.absarc(D,N,G,0,Math.PI*2);let gt=new bi;return gt.subPaths.push(ht),gt}function u(k){let D=v(k.getAttribute("cx")||0),N=v(k.getAttribute("cy")||0),G=v(k.getAttribute("rx")||0),ht=v(k.getAttribute("ry")||0),gt=new Di;gt.absellipse(D,N,G,ht,0,Math.PI*2);let T=new bi;return T.subPaths.push(gt),T}function f(k){let D=v(k.getAttribute("x1")||0),N=v(k.getAttribute("y1")||0),G=v(k.getAttribute("x2")||0),ht=v(k.getAttribute("y2")||0),gt=new bi;return gt.moveTo(D,N),gt.lineTo(G,ht),gt.currentPath.autoClose=!1,gt}function p(k){let D="http://www.w3.org/1999/xlink",N=k.querySelectorAll("linearGradient, radialGradient"),G=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],ht={};for(let T of N){let q=T.getAttribute("id");if(!q)continue;let U={type:T.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},Q=T.getAttributeNS(D,"href")||T.getAttribute("href")||"";Q.startsWith("#")&&(U.href=Q.substring(1));for(let dt of G)T.hasAttribute(dt)&&(U.attrs[dt]=T.getAttribute(dt));let K=T.querySelectorAll("stop");if(K.length>0){U.stops=[];for(let dt of K){let ft=dt.getAttribute("stop-color");!ft&&dt.style&&(ft=dt.style["stop-color"]),ft||(ft="#000");let V=dt.getAttribute("stop-opacity");(V===null||V==="")&&dt.style&&(V=dt.style["stop-opacity"]),V=V===null||V===""||V===void 0?1:Math.max(0,Math.min(1,parseFloat(V)));let R=Math.max(0,Math.min(1,parseFloat(dt.getAttribute("offset")||"0")));U.stops.push({offset:R,color:ft,opacity:V})}}ht[q]=U}function gt(T,q){let U=ht[T];if(!U||q.has(T))return U;if(q.add(T),U.href&&ht[U.href]){let Q=gt(U.href,q);if(Q){U.stops||(U.stops=Q.stops);for(let K in Q.attrs)K in U.attrs||(U.attrs[K]=Q.attrs[K])}}return U}for(let T in ht)gt(T,new Set);for(let T in ht){let dt=function(ft){return typeof ft!="string"?0:ft.endsWith("%")?parseFloat(ft)/100:v(ft)},q=ht[T],U=q.attrs,Q=U.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",K={type:q.type,gradientUnits:Q,spreadMethod:U.spreadMethod==="reflect"||U.spreadMethod==="repeat"?U.spreadMethod:"pad",gradientTransform:null,stops:(q.stops||[]).slice().sort((ft,V)=>ft.offset-V.offset)};if(U.gradientTransform&&(K.gradientTransform=new Zt,_(U.gradientTransform,K.gradientTransform)),q.type==="linearGradient")K.x1=U.x1!==void 0?dt(U.x1):0,K.y1=U.y1!==void 0?dt(U.y1):0,K.x2=U.x2!==void 0?dt(U.x2):Q==="objectBoundingBox"?1:0,K.y2=U.y2!==void 0?dt(U.y2):0;else{let ft=Q==="objectBoundingBox"?.5:0,V=Q==="objectBoundingBox"?.5:0;K.cx=U.cx!==void 0?dt(U.cx):ft,K.cy=U.cy!==void 0?dt(U.cy):ft,K.r=U.r!==void 0?dt(U.r):V,K.fx=U.fx!==void 0?dt(U.fx):K.cx,K.fy=U.fy!==void 0?dt(U.fy):K.cy}X[T]=K}}function x(k,D){D=Object.assign({},D);let N={};if(k.hasAttribute("class")){let T=k.getAttribute("class").split(/\s/).filter(Boolean).map(q=>q.trim());for(let q=0;q<T.length;q++)N=Object.assign(N,j["."+T[q]])}k.hasAttribute("id")&&(N=Object.assign(N,j["#"+k.getAttribute("id")]));function G(T,q,U){U===void 0&&(U=function(K){return K}),k.hasAttribute(T)&&(D[q]=U(k.getAttribute(T))),N[T]&&(D[q]=U(N[T])),k.style&&k.style[T]!==""&&(D[q]=U(k.style[T]))}function ht(T){return Math.max(0,Math.min(1,v(T)))}function gt(T){return Math.max(0,v(T))}return G("fill","fill"),G("fill-opacity","fillOpacity",ht),G("fill-rule","fillRule"),G("opacity","opacity",ht),G("stroke","stroke"),G("stroke-opacity","strokeOpacity",ht),G("stroke-width","strokeWidth",gt),G("stroke-linejoin","strokeLineJoin"),G("stroke-linecap","strokeLineCap"),G("stroke-miterlimit","strokeMiterLimit",gt),G("visibility","visibility"),D}function g(k,D){return k-(D-k)}function m(k,D,N){if(typeof k!="string")throw new TypeError("Invalid input: "+typeof k);let G={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},ht=0,gt=1,T=2,q=3,U=ht,Q=!0,K="",dt="",ft=[];function V(Gt,Jt,se){let vt=new SyntaxError('Unexpected character "'+Gt+'" at index '+Jt+".");throw vt.partial=se,vt}function R(){K!==""&&(dt===""?ft.push(Number(K)):ft.push(Number(K)*Math.pow(10,Number(dt)))),K="",dt=""}let rt,P=k.length;for(let Gt=0;Gt<P;Gt++){if(rt=k[Gt],Array.isArray(D)&&D.includes(ft.length%N)&&G.FLAGS.test(rt)){U=gt,K=rt,R();continue}if(U===ht){if(G.WHITESPACE.test(rt))continue;if(G.DIGIT.test(rt)||G.SIGN.test(rt)){U=gt,K=rt;continue}if(G.POINT.test(rt)){U=T,K=rt;continue}G.COMMA.test(rt)&&(Q&&V(rt,Gt,ft),Q=!0)}if(U===gt){if(G.DIGIT.test(rt)){K+=rt;continue}if(G.POINT.test(rt)){K+=rt,U=T;continue}if(G.EXP.test(rt)){U=q;continue}G.SIGN.test(rt)&&K.length===1&&G.SIGN.test(K[0])&&V(rt,Gt,ft)}if(U===T){if(G.DIGIT.test(rt)){K+=rt;continue}if(G.EXP.test(rt)){U=q;continue}G.POINT.test(rt)&&K[K.length-1]==="."&&V(rt,Gt,ft)}if(U===q){if(G.DIGIT.test(rt)){dt+=rt;continue}if(G.SIGN.test(rt)){if(dt===""){dt+=rt;continue}dt.length===1&&G.SIGN.test(dt)&&V(rt,Gt,ft)}}G.WHITESPACE.test(rt)?(R(),U=ht,Q=!1):G.COMMA.test(rt)?(R(),U=ht,Q=!0):G.SIGN.test(rt)?(R(),U=gt,K=rt):G.POINT.test(rt)?(R(),U=T,K=rt):V(rt,Gt,ft)}return R(),ft}let S=["mm","cm","in","pt","pc","px"],w={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function v(k){let D="px";if(typeof k=="string"||k instanceof String)for(let G=0,ht=S.length;G<ht;G++){let gt=S[G];if(k.endsWith(gt)){D=gt,k=k.substring(0,k.length-gt.length);break}}let N;return D==="px"&&n.defaultUnit!=="px"?N=w.in[n.defaultUnit]/n.defaultDPI:(N=w[D][n.defaultUnit],N<0&&(N=w[D].in*n.defaultDPI)),N*parseFloat(k)}function E(k){if(!(k.hasAttribute("transform")||k.nodeName==="use"&&(k.hasAttribute("x")||k.hasAttribute("y"))))return null;let D=A(k);return $.length>0&&D.premultiply($[$.length-1]),bt.copy(D),$.push(D),D}function A(k){let D=new Zt;if(k.nodeName==="use"&&(k.hasAttribute("x")||k.hasAttribute("y"))){let N=v(k.getAttribute("x")||0),G=v(k.getAttribute("y")||0);D.makeTranslation(N,G)}return k.hasAttribute("transform")&&_(k.getAttribute("transform"),D),D}function _(k,D){let N=tt,G=k.split(")");for(let ht=G.length-1;ht>=0;ht--){let gt=G[ht].trim();if(gt==="")continue;let T=gt.indexOf("("),q=gt.length;if(T>0&&T<q){let U=gt.slice(0,T),Q=m(gt.slice(T+1));switch(N.identity(),U){case"translate":if(Q.length>=1){let K=Q[0],dt=0;Q.length>=2&&(dt=Q[1]),N.makeTranslation(K,dt)}break;case"rotate":if(Q.length>=1){let K=0,dt=0,ft=0;K=Q[0]*Math.PI/180,Q.length>=3&&(dt=Q[1],ft=Q[2]),Z.makeTranslation(-dt,-ft),lt.makeRotation(K),Tt.multiplyMatrices(lt,Z),Z.makeTranslation(dt,ft),N.multiplyMatrices(Z,Tt)}break;case"scale":if(Q.length>=1){let K=Q[0],dt=K;Q.length>=2&&(dt=Q[1]),N.makeScale(K,dt)}break;case"skewX":Q.length===1&&N.set(1,Math.tan(Q[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":Q.length===1&&N.set(1,0,0,Math.tan(Q[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":Q.length===6&&N.set(Q[0],Q[2],Q[4],Q[1],Q[3],Q[5],0,0,1);break}D.premultiply(N)}}return D}function b(k,D){function N(T){at.set(T.x,T.y,1).applyMatrix3(D),T.set(at.x,at.y)}function G(T){let q=T.xRadius,U=T.yRadius,Q=Math.cos(T.aRotation),K=Math.sin(T.aRotation),dt=new O(q*Q,q*K,0),ft=new O(-U*K,U*Q,0),V=dt.applyMatrix3(D),R=ft.applyMatrix3(D),rt=tt.set(V.x,R.x,0,V.y,R.y,0,0,0,1),P=Z.copy(rt).invert(),se=lt.copy(P).transpose().multiply(P).elements,vt=I(se[0],se[1],se[4]),oe=Math.sqrt(vt.rt1),Vt=Math.sqrt(vt.rt2);if(T.xRadius=1/oe,T.yRadius=1/Vt,T.aRotation=Math.atan2(vt.sn,vt.cs),!((T.aEndAngle-T.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let C=Z.set(oe,0,0,0,Vt,0,0,0,1),y=lt.set(vt.cs,vt.sn,0,-vt.sn,vt.cs,0,0,0,1),J=C.multiply(y).multiply(rt),yt=xt=>{let{x:wt,y:Ct}=new O(Math.cos(xt),Math.sin(xt),0).applyMatrix3(J);return Math.atan2(Ct,wt)};T.aStartAngle=yt(T.aStartAngle),T.aEndAngle=yt(T.aEndAngle),B(D)&&(T.aClockwise=!T.aClockwise)}}function ht(T){let q=H(D),U=z(D);T.xRadius*=q,T.yRadius*=U;let Q=q>Number.EPSILON?Math.atan2(D.elements[1],D.elements[0]):Math.atan2(-D.elements[3],D.elements[4]);T.aRotation+=Q,B(D)&&(T.aStartAngle*=-1,T.aEndAngle*=-1,T.aClockwise=!T.aClockwise)}let gt=k.subPaths;for(let T=0,q=gt.length;T<q;T++){let Q=gt[T].curves;for(let K=0;K<Q.length;K++){let dt=Q[K];dt.isLineCurve?(N(dt.v1),N(dt.v2)):dt.isCubicBezierCurve?(N(dt.v0),N(dt.v1),N(dt.v2),N(dt.v3)):dt.isQuadraticBezierCurve?(N(dt.v0),N(dt.v1),N(dt.v2)):dt.isEllipseCurve&&(Bt.set(dt.aX,dt.aY),N(Bt),dt.aX=Bt.x,dt.aY=Bt.y,L(D)?G(dt):ht(dt))}}}function B(k){let D=k.elements;return D[0]*D[4]-D[1]*D[3]<0}function L(k){let D=k.elements,N=D[0]*D[3]+D[1]*D[4];if(N===0)return!1;let G=H(k),ht=z(k);return Math.abs(N/(G*ht))>Number.EPSILON}function H(k){let D=k.elements;return Math.sqrt(D[0]*D[0]+D[1]*D[1])}function z(k){let D=k.elements;return Math.sqrt(D[3]*D[3]+D[4]*D[4])}function st(k){let D=k.elements,N=D[0]*D[4]-D[1]*D[3];return Math.sqrt(Math.abs(N))}function I(k,D,N){let G,ht,gt,T,q,U=k+N,Q=k-N,K=Math.sqrt(Q*Q+4*D*D);return U>0?(G=.5*(U+K),q=1/G,ht=k*q*N-D*q*D):U<0?ht=.5*(U-K):(G=.5*K,ht=-.5*K),Q>0?gt=Q+K:gt=Q-K,Math.abs(gt)>2*Math.abs(D)?(q=-2*D/gt,T=1/Math.sqrt(1+q*q),gt=q*T):Math.abs(D)===0?(gt=1,T=0):(q=-.5*gt/D,gt=1/Math.sqrt(1+q*q),T=q*gt),Q>0&&(q=gt,gt=-T,T=q),{rt1:G,rt2:ht,cs:gt,sn:T}}let Y=[],j={},X={},$=[],tt=new Zt,Z=new Zt,lt=new Zt,Tt=new Zt,Bt=new ct,at=new O,bt=new Zt,Nt=new DOMParser().parseFromString(t,"image/svg+xml");return p(Nt),i(Nt.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:Y,gradients:X,xml:Nt.documentElement}}static createFillMaterial(t){let n=t.userData.style;if(n.fill===void 0||n.fill==="none")return null;let i=t.color,s=null,r=pg.exec(n.fill);if(r){let o=t.userData.gradients&&t.userData.gradients[r[1]];s=pS(o,t)}let a=new yi({opacity:n.fillOpacity*(n.opacity||1),transparent:!0,side:Yn,depthWrite:!1});return s!==null?a.map=s:a.color=i,a}static createStrokeMaterial(t){let n=t.userData.style;return n.stroke===void 0||n.stroke==="none"?null:(pg.test(n.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new yi({color:new le().setStyle(n.stroke,qo),opacity:n.strokeOpacity*(n.opacity||1),transparent:!0,side:Yn,depthWrite:!1}))}static createShapes(t){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),t.toShapes()}static getStrokeStyle(t,n,i,s,r){return t=t!==void 0?t:1,n=n!==void 0?n:"#000",i=i!==void 0?i:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:n,strokeWidth:t,strokeLineJoin:i,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(t,n,i,s){let r=[],a=[],o=[];if(e.pointsToStrokeWithBuffers(t,n,i,s,r,a,o)===0)return null;let l=new sn;return l.setAttribute("position",new xe(r,3)),l.setAttribute("normal",new xe(a,3)),l.setAttribute("uv",new xe(o,2)),l}static pointsToStrokeWithBuffers(t,n,i,s,r,a,o,l){let c=new ct,h=new ct,d=new ct,u=new ct,f=new ct,p=new ct,x=new ct,g=new ct,m=new ct,S=new ct,w=new ct,v=new ct,E=new ct,A=new ct,_=new ct,b=new ct,B=new ct;i=i!==void 0?i:12,s=s!==void 0?s:.001,l=l!==void 0?l:0,t=gt(t);let L=t.length;if(L<2)return 0;let H=t[0].equals(t[L-1]),z,st=t[0],I,Y=n.strokeWidth/2,j=1/(L-1),X=0,$,tt,Z,lt,Tt=!1,Bt=0,at=l*3,bt=l*2;Nt(t[0],t[1],c).multiplyScalar(Y),g.copy(t[0]).sub(c),m.copy(t[0]).add(c),S.copy(g),w.copy(m);for(let T=1;T<L;T++){z=t[T],T===L-1?H?I=t[1]:I=void 0:I=t[T+1];let q=c;if(Nt(st,z,q),d.copy(q).multiplyScalar(Y),v.copy(z).sub(d),E.copy(z).add(d),$=X+j,tt=!1,I!==void 0){Nt(z,I,h),d.copy(h).multiplyScalar(Y),A.copy(z).sub(d),_.copy(z).add(d),Z=!0,d.subVectors(I,st),q.dot(d)<0&&(Z=!1),T===1&&(Tt=Z),d.subVectors(I,z),d.normalize();let U=Math.abs(q.dot(d));if(U>Number.EPSILON){let Q=Y/U;d.multiplyScalar(-Q),u.subVectors(z,st),f.copy(u).setLength(Q).add(d),b.copy(f).negate();let K=f.length(),dt=u.length();u.divideScalar(dt),p.subVectors(I,z);let ft=p.length();if(p.divideScalar(ft),u.dot(b)<dt&&p.dot(b)<ft&&(tt=!0),B.copy(f).add(z),b.add(z),tt){let V=Z?m:g,R=(B.x-V.x)*(b.y-V.y)-(B.y-V.y)*(b.x-V.x);(Z&&R<0||!Z&&R>0)&&b.copy(V)}switch(lt=!1,tt?Z?(_.copy(b),E.copy(b)):(A.copy(b),v.copy(b)):D(),n.strokeLineJoin){case"bevel":N(Z,tt,$);break;case"round":G(Z,tt),Z?k(z,v,A,$,0):k(z,_,E,$,1);break;default:let V=Y*n.strokeMiterLimit/K;if(V<1)if(n.strokeLineJoin!=="miter-clip"){N(Z,tt,$);break}else G(Z,tt),Z?(p.subVectors(B,v).multiplyScalar(V).add(v),x.subVectors(B,A).multiplyScalar(V).add(A),nt(v,$,0),nt(p,$,0),nt(z,$,.5),nt(z,$,.5),nt(p,$,0),nt(x,$,0),nt(z,$,.5),nt(x,$,0),nt(A,$,0)):(p.subVectors(B,E).multiplyScalar(V).add(E),x.subVectors(B,_).multiplyScalar(V).add(_),nt(E,$,1),nt(p,$,1),nt(z,$,.5),nt(z,$,.5),nt(p,$,1),nt(x,$,1),nt(z,$,.5),nt(x,$,1),nt(_,$,1));else tt?(Z?(nt(m,X,1),nt(g,X,0),nt(B,$,0),nt(m,X,1),nt(B,$,0),nt(b,$,1)):(nt(m,X,1),nt(g,X,0),nt(B,$,1),nt(g,X,0),nt(b,$,0),nt(B,$,1)),Z?A.copy(B):_.copy(B)):Z?(nt(v,$,0),nt(B,$,0),nt(z,$,.5),nt(z,$,.5),nt(B,$,0),nt(A,$,0)):(nt(E,$,1),nt(B,$,1),nt(z,$,.5),nt(z,$,.5),nt(B,$,1),nt(_,$,1)),lt=!0;break}}else D()}else D();!H&&T===L-1&&ht(t[0],S,w,Z,!0,X),X=$,st=z,g.copy(A),m.copy(_)}if(!H)ht(z,v,E,Z,!1,$);else if(tt&&r){let T=B,q=b;Tt!==Z&&(T=b,q=B),Z?(lt||Tt)&&(q.toArray(r,0),q.toArray(r,9),lt&&T.toArray(r,3)):(lt||!Tt)&&(q.toArray(r,3),q.toArray(r,9),lt&&T.toArray(r,0))}if(r){let T=[new ct,new ct,new ct],q=l*3;for(let U=q;U<at;U+=9)T[0].set(r[U],r[U+1]),T[1].set(r[U+3],r[U+4]),T[2].set(r[U+6],r[U+7]),Pi.area(T)<0&&(r[U+3]=T[0].x,r[U+4]=T[0].y)}return Bt;function Nt(T,q,U){return U.subVectors(q,T),U.set(-U.y,U.x).normalize()}function nt(T,q,U){r&&(r[at]=T.x,r[at+1]=T.y,r[at+2]=0,a&&(a[at]=0,a[at+1]=0,a[at+2]=1),at+=3,o&&(o[bt]=q,o[bt+1]=U,bt+=2)),Bt+=3}function k(T,q,U,Q,K){c.copy(q).sub(T).normalize(),h.copy(U).sub(T).normalize();let dt=Math.PI,ft=c.dot(h);Math.abs(ft)<1&&(dt=Math.abs(Math.acos(ft))),dt/=i,d.copy(q);for(let V=0,R=i-1;V<R;V++)u.copy(d).rotateAround(T,dt),nt(d,Q,K),nt(u,Q,K),nt(T,Q,.5),d.copy(u);nt(d,Q,K),nt(U,Q,K),nt(T,Q,.5)}function D(){nt(m,X,1),nt(g,X,0),nt(v,$,0),nt(m,X,1),nt(v,$,0),nt(E,$,1)}function N(T,q,U){q?T?(nt(m,X,1),nt(g,X,0),nt(v,$,0),nt(m,X,1),nt(v,$,0),nt(b,$,1),nt(v,U,0),nt(A,U,0),nt(b,U,.5)):(nt(m,X,1),nt(g,X,0),nt(E,$,1),nt(g,X,0),nt(b,$,0),nt(E,$,1),nt(E,U,1),nt(b,U,0),nt(_,U,1)):T?(nt(v,U,0),nt(A,U,0),nt(z,U,.5)):(nt(E,U,1),nt(_,U,0),nt(z,U,.5))}function G(T,q){q&&(T?(nt(m,X,1),nt(g,X,0),nt(v,$,0),nt(m,X,1),nt(v,$,0),nt(b,$,1),nt(v,X,0),nt(z,$,.5),nt(b,$,1),nt(z,$,.5),nt(A,X,0),nt(b,$,1)):(nt(m,X,1),nt(g,X,0),nt(E,$,1),nt(g,X,0),nt(b,$,0),nt(E,$,1),nt(E,X,1),nt(b,$,0),nt(z,$,.5),nt(z,$,.5),nt(b,$,0),nt(_,X,1)))}function ht(T,q,U,Q,K,dt){switch(n.strokeLineCap){case"round":K?k(T,U,q,dt,.5):k(T,q,U,dt,.5);break;case"square":if(K)c.subVectors(q,T),h.set(c.y,-c.x),d.addVectors(c,h).add(T),u.subVectors(h,c).add(T),Q?(d.toArray(r,3),u.toArray(r,0),u.toArray(r,9)):(d.toArray(r,3),o[7]===1?u.toArray(r,9):d.toArray(r,9),u.toArray(r,0));else{c.subVectors(U,T),h.set(c.y,-c.x),d.addVectors(c,h).add(T),u.subVectors(h,c).add(T);let ft=r.length;Q?(d.toArray(r,ft-3),u.toArray(r,ft-6),u.toArray(r,ft-12)):(u.toArray(r,ft-6),d.toArray(r,ft-3),u.toArray(r,ft-12))}break;default:break}}function gt(T){let q=!1;for(let Q=1,K=T.length-1;Q<K;Q++)if(T[Q].distanceTo(T[Q+1])<s){q=!0;break}if(!q)return T;let U=[];U.push(T[0]);for(let Q=1,K=T.length-1;Q<K;Q++)T[Q].distanceTo(T[Q+1])>=s&&U.push(T[Q]);return U.push(T[T.length-1]),U}}},pg=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function pS(e,t,n=256){if(!e||!Array.isArray(e.stops)||e.stops.length===0)return null;let i=t.userData.transform,s=e.gradientUnits==="objectBoundingBox",r=null;if(s&&(r=mS(t,i),r===null))return null;function a(d,u,f){f.set(d,u,1),e.gradientTransform&&f.applyMatrix3(e.gradientTransform),s&&f.set(r.minX+f.x*r.width,r.minY+f.y*r.height,1),i&&f.applyMatrix3(i)}let o=document.createElement("canvas"),l;if(e.type==="linearGradient"){o.width=n,o.height=1;let d=o.getContext("2d"),u=d.createLinearGradient(0,0,n,0);mg(u,e.stops),d.fillStyle=u,d.fillRect(0,0,n,1);let f=new O,p=new O;a(e.x1,e.y1,f),a(e.x2,e.y2,p);let x=p.x-f.x,g=p.y-f.y,m=x*x+g*g||1e-20,S=x/m,w=g/m,v=-(S*f.x+w*f.y);l=new Zt().set(S,w,v,0,0,.5,0,0,1)}else{let d=e.cx,u=e.cy,f=e.fx,p=e.fy,x=e.r;if(e.gradientTransform){let b=new O;b.set(d,u,1).applyMatrix3(e.gradientTransform),d=b.x,u=b.y,b.set(f,p,1).applyMatrix3(e.gradientTransform),f=b.x,p=b.y}if(s&&(d=r.minX+d*r.width,u=r.minY+u*r.height,f=r.minX+f*r.width,p=r.minY+p*r.height,x=x*Math.sqrt((r.width*r.width+r.height*r.height)/2)),x<=0)return null;o.width=n,o.height=n;let g=o.getContext("2d"),m=d-x,S=u-x,w=2*x,v=n/w;g.setTransform(v,0,0,v,-m*v,-S*v);let E=g.createRadialGradient(f,p,0,d,u,x);mg(E,e.stops),g.fillStyle=E,g.fillRect(m,S,w,w);let A=i?i.clone().invert():new Zt;l=new Zt().set(1/w,0,-m/w,0,1/w,-S/w,0,0,1).multiply(A)}let c=new go(o);c.colorSpace=qo,c.flipY=!1,c.matrixAutoUpdate=!1,c.matrix=l;let h=e.spreadMethod==="reflect"?Jr:e.spreadMethod==="repeat"?jr:si;return c.wrapS=h,c.wrapT=h,c}function mS(e,t){let n=t?t.clone().invert():null,i=new ct,s=new ca;for(let r of e.subPaths)for(let a of r.getPoints())i.copy(a),n&&i.applyMatrix3(n),s.expandByPoint(i);return s.isEmpty()?null:{minX:s.min.x,minY:s.min.y,width:s.max.x-s.min.x,height:s.max.y-s.min.y}}function mg(e,t){let n=new le;for(let i of t){let s=i.color;if(i.opacity<1){n.setStyle(i.color,qo);let r=/rgb\(([^)]+)\)/.exec(n.getStyle(qo));r&&(s=`rgba(${r[1]},${i.opacity})`)}e.addColorStop(Math.max(0,Math.min(1,i.offset)),s)}}var rf={A:{vb:[14.32,28.64],body:["M4.01,24.53l-1.19,3.8c-.06.18-.22.3-.41.3H.43c-.29,0-.49-.28-.41-.55L5.13,11.64c.06-.18.22-.3.41-.3h3.02c.18,0,.35.12.4.29l5.33,16.45c.09.27-.12.56-.4.56h-2.19c-.18,0-.35-.12-.4-.29l-1.23-3.81c-.06-.18-.22-.29-.4-.29h-5.25c-.19,0-.35.12-.41.3ZM8.72,21.54c.29,0,.49-.28.4-.56-1.11-3.61-1.8-5.81-2.17-7.22h-.02c-.36,1.54-1.1,4.1-2.02,7.22-.08.27.12.55.41.55h3.4Z"],bail:{top:[7.16,0],bottom:[7.16,11.34],width:1.98}},B:{vb:[15.27,28.09],body:["M3.21,11.22c0-.23.19-.43.43-.43h6.1c3.6,0,5.06,2.1,5.06,4.4,0,1.59-.63,2.73-1.45,3.37-.24.19-.23.54.03.71.93.6,1.9,1.77,1.9,3.66,0,3.07-2.16,5.15-5.33,5.15H3.63c-.23,0-.43-.19-.43-.43V11.22ZM9.35,17.75c1.82,0,2.54-.85,2.54-2.22s-.9-2.17-2.39-2.17h-3c-.23,0-.43.19-.43.43v3.55c0,.23.19.43.43.43h2.84ZM6.09,25.12c0,.23.19.43.43.43h2.88c1.87,0,2.88-.9,2.88-2.67,0-1.55-.92-2.57-3.04-2.57h-2.73c-.23,0-.43.19-.43.43v4.4Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},C:{vb:[13.62,29.13],body:["M13.16,23.74c.28,0,.49.26.42.53-.77,2.85-2.86,4.87-6.4,4.87-4.84,0-7.18-3.87-7.18-8.8s2.39-8.97,7.32-8.97c3.73,0,5.72,2.28,6.3,4.97.06.26-.16.5-.42.5h-2.1c-.19,0-.35-.12-.4-.3-.45-1.4-1.41-2.57-3.49-2.57-2.99,0-4.19,3-4.19,6.27,0,3.07,1.08,6.32,4.28,6.32,2.1,0,2.95-1.37,3.39-2.54.06-.17.22-.28.4-.28h2.08Z"],bail:{top:[6.81,0],bottom:[6.81,11.34],width:1.98}},D:{vb:[16.59,28.09],body:["M3.18,11.22c0-.23.19-.43.43-.43h5.54c4.48,0,7.45,3.32,7.45,8.45s-2.88,8.85-7.56,8.85H3.6c-.23,0-.43-.19-.43-.43V11.22ZM6.1,25.02c0,.23.19.43.43.43h2.37c3.22,0,4.68-2.62,4.68-6.17,0-3.02-1.37-5.82-4.68-5.82h-2.37c-.23,0-.43.19-.43.43v11.15Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},E:{vb:[14.36,28.09],body:["M13.24,20.42h-6.69c-.23,0-.43.19-.43.43v4.15c0,.23.19.43.43.43h7.39c.26,0,.46.23.42.48l-.25,1.82c-.03.21-.21.37-.42.37H3.69c-.23,0-.43-.19-.43-.43V11.22c0-.23.19-.43.43-.43h9.88c.23,0,.43.19.43.43v1.85c0,.23-.19.43-.43.43h-7.03c-.23,0-.43.19-.43.43v3.4c0,.23.19.43.43.43h6.69c.23,0,.43.19.43.43v1.82c0,.23-.19.43-.43.43Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},F:{vb:[14.24,28.09],body:["M4.08,10.8h9.73c.23,0,.43.19.43.43v1.85c0,.23-.19.43-.43.43h-6.87c-.23,0-.43.19-.43.43v3.85c0,.23.19.43.43.43h6.37c.23,0,.43.19.43.43v1.85c0,.23-.19.43-.43.43h-6.37c-.23,0-.43.19-.43.43v6.35c0,.23-.19.43-.43.43h-2.01c-.23,0-.43-.19-.43-.43V11.22c0-.23.19-.43.43-.43Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},G:{vb:[14.02,29.16],body:["M13.6,28.88h-1.39c-.2,0-.38-.14-.42-.34-.08-.43-.14-.96-.18-1.59-.79,1.27-2.25,2.2-4.64,2.2-4.5,0-6.98-3.8-6.98-8.72,0-5.17,2.66-9.1,7.5-9.1,3.65,0,5.92,2.14,6.51,4.89.06.26-.16.5-.42.5h-2.09c-.18,0-.34-.12-.4-.29-.45-1.31-1.44-2.51-3.64-2.51-3.33,0-4.43,3.05-4.43,6.35s1.19,6.25,4.41,6.25,3.74-2.35,3.74-4.35v-.17h-3.31c-.23,0-.43-.19-.43-.43v-1.82c0-.23.19-.43.43-.43h5.74c.23,0,.43.19.43.43v8.7c0,.23-.19.43-.43.43Z"],bail:{top:[7.01,0],bottom:[7.01,11.34],width:1.98}},H:{vb:[15.62,28.09],body:["M3.3,10.8h2.08c.23,0,.43.19.43.43v6.07c0,.23.19.43.43.43h6.06c.23,0,.43-.19.43-.43v-6.07c0-.23.19-.43.43-.43h2.05c.23,0,.43.19.43.43v16.45c0,.23-.19.43-.43.43h-2.05c-.23,0-.43-.19-.43-.43v-6.85c0-.23-.19-.43-.43-.43h-6.06c-.23,0-.43.19-.43.43v6.85c0,.23-.19.43-.43.43h-2.08c-.23,0-.43-.19-.43-.43V11.22c0-.23.19-.43.43-.43Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},I:{vb:[6.14,28.68],body:["M4.53,11.81v16.45c0,.23-.19.43-.43.43h-2.08c-.23,0-.43-.19-.43-.43V11.81c0-.23.19-.43.43-.43h2.08c.23,0,.43.19.43.43Z","M0,11.38L6.14,11.38L6.14,14.31L0,14.31Z","M0,25.75L6.14,25.75L6.14,28.68L0,28.68Z"],bail:{top:[2.92,0],bottom:[2.92,11.34],width:1.98}},J:{vb:[11.05,28.64],body:["M8.47,11.35h2.15c.24,0,.43.19.43.43v10.87c0,3.32-2.55,5.99-5.78,5.99-2.12,0-4.13-.94-5.2-2.51-.12-.18-.06-.4.05-.58l1.32-1.35c.24-.24.5-.16.76.1.78.73,1.7,1.22,2.73,1.22,1.72,0,3.13-1.39,3.13-3.08v-10.67c0-.24.19-.43.41-.43Z"],bail:{top:[9.46,0],bottom:[9.46,11.34],width:1.98}},K:{vb:[15.54,28.12],body:["M6.13,27.69v-4.56c0-.1.03-.19.09-.27l1.52-1.87c.19-.23.55-.2.7.06l3.95,6.86c.08.13.22.21.37.21h2.34c.33,0,.53-.35.37-.64l-5.26-9.12c-.09-.15-.07-.34.04-.48l5.19-6.41c.22-.28.03-.69-.33-.69h-2.61c-.13,0-.25.06-.33.16l-5.29,6.54c-.25.31-.76.13-.76-.27v-6c0-.23-.19-.43-.43-.43h-2.03c-.23,0-.43.19-.43.43v16.49c0,.23.19.43.43.43h2.03c.23,0,.43-.19.43-.43Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},L:{vb:[13.75,28.09],body:["M13.73,25.77s0-.05-.01-.07c-.01-.03-.03-.06-.05-.09-.01-.02-.02-.04-.04-.06-.03-.03-.06-.05-.09-.07-.02-.01-.03-.02-.05-.03-.05-.02-.11-.04-.17-.04h-6.97c-.23,0-.43-.19-.43-.43v-13.77c0-.23-.19-.43-.43-.43h-2.08c-.23,0-.43.19-.43.43v16.45c0,.23.19.43.43.43h9.9c.23,0,.43-.19.43-.43v-1.82s-.01-.05-.01-.07Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},M:{vb:[18.32,28.1],body:["M17.9,10.81h-1.61c-.15,0-.3.08-.37.22l-4.88,8.84c-.11.2-.39.2-.5,0l-4.88-8.84c-.07-.14-.22-.22-.37-.22h-1.61c-.23,0-.43.19-.43.43v16.44c0,.23.19.43.43.43h2.07c.23,0,.43-.19.43-.43v-9.12c0-.15.2-.2.27-.07l3.63,6.59c.07.14.22.22.37.22h.69c.15,0,.3-.08.37-.22l3.63-6.59c.07-.13.27-.08.27.07v9.12c0,.23.19.43.43.43h2.07c.23,0,.43-.19.43-.43V11.24c0-.23-.19-.43-.43-.43Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},N:{vb:[15.48,28.1],body:["M3.03,11.24v16.44c0,.23.19.43.43.43h2.16c.23,0,.43-.19.43-.43v-10.46c0-.14.19-.2.26-.07l6.35,10.74c.08.13.22.21.37.21h2.04c.23,0,.43-.19.43-.43V11.24c0-.23-.19-.43-.43-.43h-2.2c-.23,0-.43.19-.43.43v9.54c0,.14-.19.2-.26.07l-5.86-9.83c-.08-.13-.22-.21-.37-.21h-2.49c-.23,0-.43.19-.43.43Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},O:{vb:[14.88,29.13],body:["M14.88,20.16c0,4.8-2.54,8.97-7.54,8.97S0,25.19,0,20.24s2.75-8.9,7.54-8.9c4.5,0,7.34,3.6,7.34,8.82ZM3.02,20.16c0,3.5,1.46,6.3,4.43,6.3,3.2,0,4.39-2.95,4.39-6.25s-1.35-6.2-4.43-6.2-4.39,2.67-4.39,6.15Z"],bail:{top:[7.44,0],bottom:[7.44,11.34],width:1.98}},P:{vb:[14.9,28.09],body:["M3.25,11.22c0-.23.19-.43.43-.43h5.83c3.22,0,5.4,2,5.4,5.25,0,3.62-2.43,5.37-5.49,5.37h-2.82c-.23,0-.43.19-.43.43v5.82c0,.23-.19.43-.43.43h-2.08c-.23,0-.43-.19-.43-.43V11.22ZM6.17,18.37c0,.23.19.43.43.43h2.5c1.76,0,2.86-.82,2.86-2.67s-1.21-2.7-2.77-2.7h-2.59c-.23,0-.43.19-.43.43v4.52Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},Q:{vb:[15.29,29.13],body:["M15.13,26.79l-1.54-1.29c.85-1.51,1.28-3.37,1.28-5.34,0-5.22-2.84-8.82-7.34-8.82-4.79,0-7.54,3.9-7.54,8.9s2.54,8.9,7.34,8.9c1.76,0,3.21-.53,4.36-1.41l1.56,1.31c.18.15.45.13.6-.05l1.33-1.59c.15-.18.13-.45-.05-.6ZM7.45,26.46c-2.97,0-4.43-2.8-4.43-6.3s1.33-6.15,4.39-6.15,4.43,2.77,4.43,6.2c0,1.22-.16,2.38-.53,3.37l-.89-.74c-.18-.15-.45-.13-.6.05l-1.33,1.59c-.15.18-.13.45.05.6l.99.83c-.57.35-1.26.55-2.08.55Z"],bail:{top:[7.64,0],bottom:[7.64,11.34],width:1.98}},R:{vb:[15.86,28.37],body:["M3.16,11.22c0-.24.19-.43.43-.43h5.13c3.43,0,6.07,1.27,6.07,5.15s-2.64,5.43-6.07,5.43h-2.21c-.24,0-.43.19-.43.43v6.15c0,.24-.19.43-.43.43h-2.07c-.24,0-.43-.19-.43-.43V11.22ZM8.42,18.91c2.26,0,3.49-.99,3.49-2.96s-1.23-2.69-3.49-2.69h-1.9c-.24,0-.43.19-.43.43v4.8c0,.24.19.43.43.43h1.9ZM9.14,20.33l1.46-1.27c.21-.18.6.02.73.26l4.48,8.21c.15.28-.05.63-.37.63h-2.31c-.16,0-.3-.09-.38-.23l-3.7-7.08c-.09-.18-.05-.39.1-.52Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},S:{vb:[11.8,29.48],body:["M.1,26.6l1.16-1.44c.16-.2.46-.22.65-.04,1.14,1.01,2.58,1.67,3.98,1.67,1.87,0,2.9-.89,2.9-2.26,0-1.44-1.07-1.9-2.58-2.57l-2.27-1.04c-1.64-.72-3.36-2.08-3.36-4.64,0-2.79,2.34-4.93,5.58-4.93,1.81,0,3.56.73,4.84,1.95.16.16.18.42.04.6l-.99,1.29c-.15.2-.44.22-.64.07-.96-.76-1.99-1.2-3.25-1.2-1.58,0-2.6.78-2.6,2.06,0,1.38,1.27,1.88,2.64,2.48l2.24.99c1.98.87,3.36,2.18,3.36,4.72,0,2.84-2.24,5.2-5.97,5.2-2.11,0-4.15-.82-5.7-2.27-.17-.16-.18-.43-.04-.61Z"],bail:{top:[5.9,0],bottom:[5.9,11.34],width:1.98}},T:{vb:[12.56,28.88],body:["M4.39,14.29H.43c-.23,0-.43-.19-.43-.43v-1.85c0-.23.19-.43.43-.43h11.71c.23,0,.43.19.43.43v1.85c0,.23-.19.43-.43.43h-3.97c-.23,0-.43.19-.43.43v13.75c0,.23-.19.43-.43.43h-2.08c-.23,0-.43-.19-.43-.43v-13.75c0-.23-.19-.43-.43-.43Z"],bail:{top:[6.28,0],bottom:[6.28,11.34],width:1.98}},U:{vb:[15.98,28.32],body:["M5.69,10.8c.23,0,.43.19.43.43v9.92c0,3.57,1.71,4.6,3.49,4.6,2.07,0,3.44-1.17,3.44-4.6v-9.92c0-.23.19-.43.43-.43h2.08c.23,0,.43.19.43.43v9.75c0,5.82-3.02,7.35-6.41,7.35s-6.37-1.62-6.37-7.25v-9.85c0-.23.19-.43.43-.43h2.08Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},V:{vb:[16.39,28.25],body:["M11.57,27.95l4.8-16.54c.08-.27-.13-.54-.41-.54h-2.11c-.19,0-.36.12-.41.31l-3.35,11.54c-.12.41-.7.41-.82,0l-3.35-11.54c-.05-.18-.22-.31-.41-.31h-2.11c-.28,0-.49.27-.41.54l4.8,16.54c.05.18.22.31.41.31h2.96c.19,0,.36-.12.41-.31Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},W:{vb:[19.86,28.4],body:["M19.47,11.11h-1.94c-.19,0-.36.15-.39.35l-1.55,9.59c-.02.15-.22.16-.26.01l-1.73-6.97-.66-2.68c-.05-.19-.2-.32-.38-.32h-1.83c-.18,0-.34.13-.38.32l-2.39,9.64c-.04.15-.23.14-.26-.01l-1.55-9.59c-.03-.2-.2-.35-.39-.35h-1.94c-.25,0-.43.24-.39.5l2.66,16.42c.03.2.2.35.39.35l2.15.02c.18,0,.34-.13.38-.31l2.51-10.13c.03-.14.22-.14.26,0l2.51,10.12c.05.19.2.32.38.32h2.16c.19,0,.36-.15.39-.35l2.65-16.44c.04-.26-.14-.5-.39-.5Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},X:{vb:[17.03,28.04],body:["M4.29,28.04h2.43c.16,0,.3-.08.38-.21l2.93-4.89c.17-.28.59-.28.76,0l2.93,4.89c.08.13.22.21.38.21h2.43c.34,0,.55-.36.38-.64l-4.65-7.76c-.08-.13-.08-.3,0-.43l4.69-7.82c.17-.28-.04-.64-.38-.64h-2.43c-.16,0-.3.08-.38.21l-2.97,4.95c-.17.28-.59.28-.76,0l-2.97-4.95c-.08-.13-.22-.21-.38-.21h-2.43c-.34,0-.55.36-.38.64l4.69,7.82c.08.13.08.3,0,.43l-4.65,7.76c-.17.28.04.64.38.64Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},Y:{vb:[16.88,28.12],body:["M13.62,10.98l-3.33,4.71c-.17.24-.52.24-.69,0l-3.33-4.71c-.08-.11-.21-.18-.35-.18h-2.49c-.34,0-.55.39-.35.67l5.34,7.55c.05.07.08.16.08.25v8.43c0,.23.19.43.43.43h2.03c.23,0,.43-.19.43-.43v-8.43c0-.09.03-.17.08-.25l5.34-7.55c.2-.28,0-.67-.35-.67h-2.49c-.14,0-.27.07-.35.18Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},Z:{vb:[12.45,28.88],body:["M12.03,25.92h-7.35c-.36,0-.56-.41-.34-.69l8.02-10.1c.06-.08.09-.17.09-.26v-2.85c0-.23-.19-.43-.43-.43H.43c-.24,0-.43.19-.43.43v2.11c0,.23.19.43.43.43h7.71c.36,0,.56.41.34.69L.09,25.81c-.06.08-.09.17-.09.26v2.39c0,.23.19.43.43.43h1.02s10.58,0,10.58,0c.24,0,.43-.19.43-.43v-2.11c0-.23-.19-.43-.43-.43Z"],bail:{top:[6.23,0],bottom:[6.23,11.34],width:1.98}}};var _g={yellow:[.98,.74,.4],champagne:[.93,.83,.7],rose:[.97,.69,.58]};function uf(e,t=.2){let[n,i,s]=_g[e];return new Ro({color:new le().setRGB(n,i,s,Ps),metalness:1,roughness:t,envMapIntensity:1})}function df(e,t){let[n,i,s]=_g[t];e.color.setRGB(n,i,s,Ps)}var gg={"round-white":{shape:"round",w:3.8,h:3.8,color:[1,1,1],white:!0},"princess-white":{shape:"princess",w:4.4,h:4.4,color:[1,1,1],white:!0},"trillion-olive":{shape:"trillion",w:4.8,h:4.4,color:[.3,.33,.17],white:!1},"oval-olive":{shape:"oval",w:3.9,h:5,color:[.2,.27,.09],white:!1},"princess-navy":{shape:"emerald",w:4.6,h:4.6,color:[.03,.08,.2],white:!1},"baguette-navy":{shape:"baguette",w:2.4,h:5.2,color:[.03,.07,.19],white:!1}};function of(e,t,n,i,s=0){let r=t/2,a=n/2;if(e==="round"||e==="oval")return Array.from({length:i},(h,d)=>{let u=(d+s)/i*Math.PI*2+Math.PI/2;return new ct(Math.cos(u)*r,Math.sin(u)*a)});let o;if(e==="princess")o=[new ct(0,a),new ct(-r,0),new ct(0,-a),new ct(r,0)];else if(e==="emerald")o=[[0,1],[-1,0],[0,-1],[1,0]].flatMap(([d,u],f,p)=>{let x=new ct(d*r,u*a),g=new ct(p[(f+3)%4][0]*r,p[(f+3)%4][1]*a),m=new ct(p[(f+1)%4][0]*r,p[(f+1)%4][1]*a);return[x.clone().lerp(g,.14),x.clone().lerp(m,.14)]});else if(e==="baguette")o=[new ct(-r,a),new ct(-r,-a),new ct(r,-a),new ct(r,a)];else{let h=[new ct(0,-a),new ct(r,a*.78),new ct(-r,a*.78)];o=[];for(let d=0;d<3;d++){let u=h[d],f=h[(d+1)%3],p=u.clone().add(f).multiplyScalar(.5),x=p.clone().normalize().multiplyScalar(.12*t);for(let g=0;g<8;g++){let m=g/8;o.push(u.clone().lerp(f,m).add(x.clone().multiplyScalar(4*m*(1-m))))}}}let l=[0];for(let h=0;h<o.length;h++)l.push(l[h]+o[h].distanceTo(o[(h+1)%o.length]));let c=l[o.length];return Array.from({length:i},(h,d)=>{let u=(d+s)/i*c,f=0;for(;l[f+1]<u;)f++;return o[f].clone().lerp(o[(f+1)%o.length],(u-l[f])/(l[f+1]-l[f]))})}function gS(e,t,n){let i=e==="emerald"||e==="baguette",s=e==="round"||e==="oval"?16:e==="trillion"?18:i?24:16,r=Math.min(t,n),a=r*(i?.13:.16),o=r*(i?.38:.43),l=i?[[.62,a,0],[.82,a*.6,0],[1,0,0],[1,-.08,0],[.72,-o*.4,0],[.42,-o*.75,0],[.06,-o,0]]:[[.56,a,0],[.8,a*.55,.5],[1,0,0],[1,-.06,0],[.55,-o*.55,.5],[.02,-o,0]],c=l.map(([x,g,m])=>of(e,t*x,n*x,s,m).map(S=>new O(S.x,S.y,g))),h=[],d=(x,g,m)=>h.push(x.x,x.y,x.z,g.x,g.y,g.z,m.x,m.y,m.z),u=c[0],f=new O(0,0,l[0][1]);for(let x=0;x<s;x++)d(f,u[x],u[(x+1)%s]);for(let x=0;x<c.length-1;x++){let g=c[x],m=c[x+1];for(let S=0;S<s;S++){let w=g[S],v=g[(S+1)%s],E=m[S],A=m[(S+1)%s];d(w,E,A),d(w,A,v)}}let p=new sn;return p.setAttribute("position",new xe(h,3)),p.computeVertexNormals(),p}var lf={"round-white":{x0:166,x1:342,y0:252},"princess-white":{x0:172,x1:344,y0:253},"trillion-olive":{x0:164,x1:347,y0:252},"oval-olive":{x0:178,x1:327,y0:242},"princess-navy":{x0:174,x1:336,y0:248},"baguette-navy":{x0:202,x1:310,y0:231}};function _S(e){let t=window.sp?.keepsakeAssetBase;return`${typeof t=="string"&&t?t.replace(/\/$/,""):"https://bapartment.github.io/assets/makemykeepsake"}/studio-front-v1/stones/${e}.jpg`}var cf=new Map,xS=new Lo().setCrossOrigin("anonymous");function vS(e,t){let n=cf.get(e);return n?(n.image?t():n.addEventListener("ready",t),n):(n=xS.load(_S(e),i=>{i.dispatchEvent({type:"ready"}),t()}),n.colorSpace=Qe,n.anisotropy=4,cf.set(e,n),n)}function yS(e,t){return new Dn({uniforms:{envMap:{value:e},photo:{value:t}},vertexShader:`
      varying vec3 vWorld;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      uniform samplerCube envMap;
      uniform sampler2D photo;
      varying vec3 vWorld;
      varying vec2 vUv;
      void main() {
        vec3 N = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
        vec3 V = normalize(vWorld - cameraPosition);
        if (dot(N, V) > 0.0) N = -N;
        vec3 R = reflect(V, N);
        vec3 refl = textureCube(envMap, vec3(-R.x, R.y, R.z)).rgb;
        float F = 0.04 + 0.96 * pow(1.0 - clamp(dot(-V, N), 0.0, 1.0), 5.0);
        vec3 col = texture2D(photo, vUv).rgb;
        // \uBA74\uB9C8\uB2E4 \uB2E4\uB978 \uBC18\uC0AC \u2014 \uAE30\uC6B8\uC77C \uB54C \uBA74\uC774 \uD558\uB098\uC529 \uBC88\uCA4D\uC778\uB2E4 (\uC0AC\uC9C4\uC758 \uBC18\uC9DD\uC784\uC740 \uACE0\uC815\uC774\uB77C \uC774\uAC83\uB9CC \uC6C0\uC9C1\uC778\uB2E4)
        col += refl * (F * 0.6 + 0.06);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function bS(e,t){let n=lf[t]??lf["round-white"];e.computeBoundingBox();let i=e.boundingBox,s=(n.x1-n.x0)/(i.max.x-i.min.x),r=(n.x0+n.x1)/2,a=e.attributes.position,o=[];for(let l=0;l<a.count;l++){let c=r+a.getX(l)*s,h=n.y0+(i.max.y-a.getY(l))*s;o.push(c/512,1-h/512)}e.setAttribute("uv",new xe(o,2))}function xg(e,t,n,i){let s=t.clone().sub(e),r=s.length(),a=n/2;s.normalize();let o=Math.max(.2,i/2-a),l=Math.max(.01,r-2*o-n),c=[],h=10,d=a+o;for(let p=0;p<h;p++){let x=-Math.PI/2+p/h*Math.PI;c.push(new O(d+l+Math.cos(x)*o,0,Math.sin(x)*o))}for(let p=0;p<h;p++){let x=Math.PI/2+p/h*Math.PI;c.push(new O(d+Math.cos(x)*o,0,Math.sin(x)*o))}let u=new la(new rr(c,!0,"centripetal"),40,a,8,!0),f=new Se().makeBasis(new O(s.x,s.y,0),new O(-s.y,s.x,0),new O(0,0,1)).setPosition(e.x,e.y,0);return u.applyMatrix4(f),u}function MS(e,t,n){let i=e.distanceTo(t),s=new sr(n,n*.85,i,8,1,!0),r=new ai().setFromUnitVectors(new O(0,1,0),t.clone().sub(e).normalize());return s.applyQuaternion(r),s.translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2),s}function vg(e,t,n){let i=gg[e]??gg["round-white"],{shape:s,w:r,h:a}=i,o=new Hn,l=gS(s,r,a);bS(l,e);let c=new We(l,yS(n,vS(e in lf?e:"round-white",()=>{c.visible=!0})));c.visible=!!cf.get(e)?.image;let h=Math.min(r,a),d=h*.16,u=h*.43,f=[],p=of(s,r,a,64),x=Math.max(...p.map(b=>b.y)),g=[];s==="round"||s==="oval"?g=[45,135,225,315].map(b=>{let B=b*Math.PI/180;return new ct(Math.cos(B)*r/2,Math.sin(B)*a/2)}):s==="princess"||s==="emerald"?g=[new ct(0,a/2),new ct(-r/2,0),new ct(0,-a/2),new ct(r/2,0)]:s==="trillion"&&(g=[new ct(0,-a/2),new ct(r/2,a*.39),new ct(-r/2,a*.39)]);let m=.27;for(let b of g){let B=b.clone().multiplyScalar(1+m/b.length()),L=new O(B.x,B.y,d*.55),H=new O(B.x*.35,B.y*.35,-u*.85);f.push(MS(H,L,m));let z=new lr(m*1.15,10,8);z.translate(L.x,L.y,L.z),f.push(z)}if(s==="baguette")for(let b of[1,-1]){let B=new Ds(r+.5,.55,d+u*.7);B.translate(0,b*(a/2+.1),(d-u*.7)/2),f.push(B)}let S=of(s,r*.62,a*.62,32).map(b=>new O(b.x,b.y,-u*.55));f.push(new la(new rr(S,!0),48,.18,6,!0));let w=Math.max(4.2,a*.95),v=new ct(0,x-.25),E=new ct(0,x-.25+w);f.push(xg(v,E,.85,2.3));let A=new We(sf(f.map(b=>b.index?b.toNonIndexed():b).map(hf)),t);o.add(c,A);let _=E.y-.85-.5;return c.position.y=A.position.y=-_,{group:o,halfThickness:(d+u)/2+.2,length:_+a/2,width:r}}function hf(e){for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&e.deleteAttribute(t);return e.attributes.normal||e.computeVertexNormals(),e}var SS=.405,af=.85,wS=new $o;function yg(e,t){let n=rf[e]??rf.A,i=SS,s=n.body.flatMap(m=>$o.createShapes(wS.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${m}"/></svg>`).paths[0])),r=new Co(s,{depth:af/i-.75,bevelEnabled:!0,bevelThickness:.38,bevelSize:.2,bevelSegments:4,curveSegments:12});r.translate(0,0,-(af/i-.75)/2),r.scale(i,-i,i),AS(r);let a=new ct(n.bail.bottom[0]*i,-n.bail.bottom[1]*i),o=new ct(n.bail.top[0]*i,-n.bail.top[1]*i).sub(a).multiplyScalar(.75).add(a),l=n.bail.width*i,c=xg(a,o,l,2.1),h=sf([hf(r.index?r.toNonIndexed():r),hf(c.toNonIndexed())]),d=o.clone().sub(a).normalize(),u=o.clone().sub(d.clone().multiplyScalar(l+.55));h.translate(-u.x,-u.y,0),r.computeBoundingBox();let f=r.boundingBox.getCenter(new O).sub(new O(u.x,u.y,0)),p=-Math.PI/2-Math.atan2(f.y,f.x);h.rotateZ(p),h.computeBoundingBox();let x=h.boundingBox,g=new Hn;return g.add(new We(h,t)),{group:g,halfThickness:af/2+.15,length:-x.min.y,width:x.max.x-x.min.x}}function AS(e){if(e.index){let t=e.index.array;for(let n=0;n<t.length;n+=3){let i=t[n+1];t[n+1]=t[n+2],t[n+2]=i}}else{let t=e.attributes.position.array;for(let n=0;n<t.length;n+=9)for(let i=0;i<3;i++){let s=t[n+3+i];t[n+3+i]=t[n+6+i],t[n+6+i]=s}}e.computeVertexNormals()}function bg(e){if(e==="box"){let n=new oa(.4,.1,4,4);return n.rotateZ(Math.PI/4),{geometry:n,pitch:.52,thickness:1}}let t=new oa(.42,.13,6,14);return t.scale(1.35,1,1),{geometry:t,pitch:.98,thickness:1.1}}var yh=2.2,TS=3.6;function Mg(e=!1){let t=new ia,n=new lr(10,32,16),i=[],s=n.attributes.position;for(let a=0;a<s.count;a++){let o=s.getY(a)/10,l=e?o>0?.06+o*.12:.05:o>0?.55+o*.4:.55+o*.3;i.push(l*1.03,l*.98,l*.9)}n.setAttribute("color",new xe(i,3)),t.add(new We(n,new yi({side:vn,vertexColors:!0})));let r=(a,o,l,c,h,d)=>{let u=new We(new or(a,o),new yi({color:new le(d,d*.98,d*.94)}));u.position.set(l,c,h),u.lookAt(0,0,0),t.add(u)};if(e?(r(.8,5,-7,1.5,4,3),r(.8,5,7,1.5,3,3)):(r(6,4,0,8,1,4.5),r(1,7,-7,1.5,4,7),r(1,7,7,1.5,3,6),r(4,.8,0,4,-7,6),r(16,9,0,.8,9,2.6),r(16,1.2,0,-4.6,8.4,.7),r(9,.4,0,-2,-8,1.8)),r(.6,.6,2,3,8,14),r(.5,.5,-3,5,6,12),e)for(let a=0;a<14;a++){let o=a*2.39996,l=1-(a+.5)/7,c=Math.sqrt(Math.max(0,1-l*l))*9;r(.45,.45,Math.cos(o)*c,l*9,Math.sin(o)*c,10)}return t}function ES(){return new Dn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{radii:{value:[27,20]},loop:{value:[0,0,29,22]},z0:{value:0},charms:{value:Array.from({length:5},()=>new O)},charmCount:{value:0},strength:{value:1}},vertexShader:`
      uniform vec2 radii;
      varying vec3 vLocal;
      void main() {
        vLocal = vec3(position.x * radii.x, position.y * radii.y, position.z);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform vec2 radii;
      uniform vec4 loop;
      uniform float z0;
      uniform vec3 charms[5];
      uniform int charmCount;
      uniform float strength;
      varying vec3 vLocal;
      void main() {
        float phi = atan(vLocal.y / radii.y, vLocal.x / radii.x);
        vec2 skin = vec2(cos(phi) * radii.x, sin(phi) * radii.y);
        vec2 chain = loop.xy + vec2(cos(phi) * loop.z, sin(phi) * loop.w);
        float gap = max(length(chain - skin) - 0.5, 0.0);
        float ax = vLocal.z - z0;
        float a = 0.5 * exp(-ax * ax / 0.8) * exp(-gap / 0.9) + 0.14 * exp(-ax * ax / 9.0) * exp(-gap / 2.5);
        for (int i = 0; i < 5; i++) {
          if (i >= charmCount) break;
          vec3 d = vLocal - charms[i];
          a += 0.3 * exp(-dot(d, d) / 7.0);
        }
        gl_FragColor = vec4(0.16, 0.09, 0.06, clamp(a, 0.0, 0.6) * strength);
      }`})}var ff=class{constructor(){this.v=new O(0,-1,0);this.vel=new O;this.init=!1}step(t,n){return this.init?(this.vel.addScaledVector(t.clone().sub(this.v),90*n).multiplyScalar(Math.max(0,1-11*n)),this.v.addScaledVector(this.vel,n).normalize(),this.v):(this.v.copy(t),this.init=!0,this.v)}},bh=class{constructor(t){this.scene=new ia;this.camera=new Rn(40,1,.01,10);this.wrist=new Hn;this.local=new Hn;this.chainMesh=null;this.chainPitch=1;this.charms=[];this.videoTex=null;this.selection=null;this.loopKey="";this.charmAngle=-Math.PI/2;this.charmAngleVel=0;this.charmPlaced=!1;this.placeFrames=0;this.missFrames=0;this.exposureTarget=1;this.renderer=new _h({canvas:t,antialias:!0,alpha:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Qe,this.renderer.toneMapping=Uo,this.renderer.toneMappingExposure=1,this.renderer.setClearColor(0,0);let n=Mg(),i=Mg(!0),s=new ga(this.renderer);this.scene.environment=s.fromScene(n,.015).texture,s.dispose(),this.gemEnv=new pr(256,{type:Kn}),new Bs(.1,50,this.gemEnv).update(this.renderer,i);for(let a of[n,i])a.traverse(o=>{o instanceof We&&(o.geometry.dispose(),o.material.dispose())});this.chainMat=uf("yellow",.17),this.charmMat=uf("yellow",.07),this.wrist.matrixAutoUpdate=!1,this.local.scale.setScalar(.001),this.wrist.add(this.local),this.scene.add(this.wrist,this.camera);let r=new sr(1,1,130,48,1,!0);r.rotateX(Math.PI/2),r.translate(0,0,5),this.occluder=new We(r,new yi({colorWrite:!1})),this.occluder.renderOrder=-1,this.shadow=new We(r,ES()),this.shadow.renderOrder=2,this.local.add(this.occluder,this.shadow)}setSelection(t){let n=this.selection;this.selection={...t,charms:t.charms.map(i=>({...i}))},df(this.chainMat,t.metal),df(this.charmMat,t.metal),(!n||n.chain!==t.chain)&&this.buildChain(t.chain),(!n||JSON.stringify(n.charms)!==JSON.stringify(t.charms))&&this.buildCharms(t.charms)}buildChain(t){this.chainMesh&&(this.local.remove(this.chainMesh),this.chainMesh.geometry.dispose(),this.chainMesh.dispose());let n=bg(t);this.chainPitch=n.pitch,this.chainMesh=new fo(n.geometry,this.chainMat,600),this.chainMesh.frustumCulled=!1,this.local.add(this.chainMesh),this.loopKey=""}buildCharms(t){for(let n of this.charms)this.local.remove(n.group),n.group.traverse(i=>{i instanceof We&&(i.geometry.dispose(),i.material!==this.charmMat&&i.material.dispose())});this.charms=t.map(n=>{let i=n.kind==="letter"?yg(n.value,this.charmMat):vg(n.value,this.charmMat,this.gemEnv.texture);return i.group.matrixAutoUpdate=!1,this.local.add(i.group),{...i,spring:new ff}})}setVideo(t){this.videoTex?.dispose(),this.videoTex=null,t&&(this.videoTex=new po(t),this.videoTex.colorSpace=Qe),this.scene.background=this.videoTex,this.occluder.visible=this.shadow.visible=!!t}setSize(t,n,i){this.renderer.setPixelRatio(1),this.renderer.setSize(t,n,!1),this.camera.aspect=t/n,this.camera.fov=i?2*Math.atan(n/2/i)*180/Math.PI:32,this.camera.updateProjectionMatrix()}layout(t,n,i,s,r){if(!this.chainMesh)return;let a=new O(i.x,i.y,0),o=a.x*yh*.9,l=a.y*yh*.9,c=t+yh+.5,h=n+yh+.5,d=Math.max(-3,Math.min(3,i.z*3)),u=256,f=[],p=[0];for(let I=0;I<=u;I++){let Y=I/u*Math.PI*2;f.push(new O(o+c*Math.cos(Y),l+h*Math.sin(Y),d))}for(let I=1;I<=u;I++)p.push(p[I-1]+f[I].distanceTo(f[I-1]));let x=p[u],g=I=>{I=(I%x+x)%x;let Y=0,j=u;for(;j-Y>1;){let X=Y+j>>1;p[X]<I?Y=X:j=X}return(Y+(I-p[Y])/(p[j]-p[Y]||1))/u*Math.PI*2},m=I=>new O(o+c*Math.cos(I),l+h*Math.sin(I),d),S=I=>new O(-c*Math.sin(I),h*Math.cos(I),0).normalize(),w=I=>new O(h*Math.cos(I),c*Math.sin(I),0).normalize(),v=new O(0,0,1),E=new Se,A=[c,h,o,l,d].map(I=>I.toFixed(1)).join();if(A!==this.loopKey){this.loopKey=A;let I=Math.min(600,Math.round(x/this.chainPitch));for(let Y=0;Y<I;Y++){let j=g(Y/I*x),X=S(j),$=w(j),tt=Y%2?v:$;E.makeBasis(X,tt,new O().crossVectors(X,tt)).setPosition(m(j)),this.chainMesh.setMatrixAt(Y,E)}this.chainMesh.count=I,this.chainMesh.instanceMatrix.needsUpdate=!0}let _=I=>w(I).dot(s)+.05*w(I).dot(i),b=this.charmAngle,B=-1/0;for(let I=0;I<72;I++){let Y=I/72*Math.PI*2,j=_(Y);j>B&&(B=j,b=Y)}++this.placeFrames<5&&(this.charmPlaced=!1),this.charmPlaced?_(this.charmAngle)>B-.03&&(b=this.charmAngle):(this.charmAngle=b,this.charmAngleVel=0,this.charmPlaced=!0);let L=b-this.charmAngle;L=Math.atan2(Math.sin(L),Math.cos(L)),this.charmAngleVel+=(L*60-this.charmAngleVel*14)*r,this.charmAngle+=this.charmAngleVel*r;let H=p[Math.round((this.charmAngle%(2*Math.PI)+2*Math.PI)%(2*Math.PI)/(2*Math.PI)*u)],z=this.shadow.material.uniforms;z.radii.value=[t,n],z.loop.value=[o,l,c,h],z.z0.value=d;let st=this.charms.length;this.charms.forEach((I,Y)=>{let j=g(H+(Y-(st-1)/2)*TS),X=m(j),$=w(j),tt=i.dot($),Z=i.clone().addScaledVector($,-tt);Z.length()<.3&&Z.addScaledVector(v,-.3);let lt=Math.min(1,Math.max(0,(tt+.15)/.5)),Tt=I.spring.step(Z.normalize().lerp(i,lt).normalize(),r),Bt=$.clone().addScaledVector(Tt,-$.dot(Tt)).normalize(),at=Tt.clone().negate(),bt=new O().crossVectors(at,Bt),Nt=(1-lt)*I.halfThickness+Y*.12;E.makeBasis(bt,at,Bt).setPosition(X.addScaledVector($,Nt)),I.group.matrix.copy(E),I.group.matrixWorldNeedsUpdate=!0,Y<5&&z.charms.value[Y].copy(X).addScaledVector(Tt,I.length*.55).addScaledVector($,-Nt)}),z.charmCount.value=Math.min(5,st)}updateAR(t,n,i){if(this.wrist.visible=!!t,!t){++this.missFrames>30&&(this.placeFrames=0,this.charmPlaced=!1);return}this.missFrames=0,this.renderer.toneMappingExposure+=(this.exposureTarget-this.renderer.toneMappingExposure)*Math.min(1,i*2.5);let s=new O(...t.across),r=new O(...t.normal),a=new O(...t.axis);this.wrist.matrix.makeBasis(s,r,a).setPosition(...t.position),this.wrist.matrixWorldNeedsUpdate=!0;let o=new O(...n),l=new O(o.dot(s),o.dot(r),o.dot(a)),c=new O(...t.position).negate().normalize(),h=new O(c.dot(s),c.dot(r),c.dot(a)),d=t.halfWidth*1e3,u=t.halfDepth*1e3;this.occluder.scale.set(d,u,1),this.shadow.scale.set(d+.06,u+.06,1),this.layout(d,u,l,h,i)}updateTurntable(t,n){this.wrist.visible=!0;let i=Math.sin(t*.4)*.38,r=new Se().makeRotationY(i).multiply(new Se().makeRotationX(-.62));r.setPosition(0,.006,-.135),this.wrist.matrix.copy(r),this.wrist.matrixWorldNeedsUpdate=!0;let a=new Se().copy(r).invert(),o=new O(0,-1,0).transformDirection(a),l=new O(0,0,0).applyMatrix4(a).normalize();this.layout(26,20,o,l,n)}setAmbient(t){this.exposureTarget=Math.min(1.35,Math.max(.55,.45+t*1.25))}render(){this.renderer.render(this.scene,this.camera)}resetCamera(){this.camera.position.set(0,0,0),this.camera.lookAt(0,0,-1)}dispose(){this.buildCharms([]),this.chainMesh?.geometry.dispose(),this.chainMesh?.dispose(),this.occluder.geometry.dispose(),this.shadow.material.dispose(),this.chainMat.dispose(),this.charmMat.dispose(),this.scene.environment?.dispose(),this.gemEnv.dispose(),this.videoTex?.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}};var wa=typeof self<"u"?self:{};function Be(e,t){e=e.split(".");for(var n,i=wa;e.length&&(n=e.shift());)e.length||t===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=t}function mr(){throw Error("Invalid UTF8")}function Sg(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}var pf,CS,Af,Fh,Mh=void 0,RS=typeof TextDecoder<"u",IS=typeof TextEncoder<"u";function z1(e){if(IS)e=(CS||(CS=new TextEncoder)).encode(e);else{let n=0,i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(t<128)i[n++]=t;else{if(t<2048)i[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<e.length){let r=e.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}t:{for(mf=["CLOSURE_FLAGS"],Sh=wa,wh=0;wh<mf.length;wh++)if((Sh=Sh[mf[wh]])==null){Fh=null;break t}Fh=Sh}var mf,Sh,wh,wg=Fh&&Fh[748402147];function Ag(){var e=wa.navigator;return e&&(e=e.userAgent)?e:""}function eu(e){return eu[" "](e),e}Af=wg==null||wg,eu[" "]=function(){};var G1={},Jo=null;function PS(e){var t=e.length,n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);var i=new Uint8Array(n),s=0;return(function(r,a){function o(c){for(;l<r.length;){let h=r.charAt(l++),d=Jo[h];if(d!=null)return d;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}V1();for(var l=0;;){let c=o(-1),h=o(0),d=o(64),u=o(64);if(u===64&&c===-1)break;a(c<<2|h>>4),d!=64&&(a(h<<4&240|d>>2),u!=64&&a(d<<6&192|u))}})(e,function(r){i[s++]=r}),s!==n?i.subarray(0,s):i}function V1(){if(!Jo){Jo={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=e.concat(t[n].split(""));G1[n]=i;for(let s=0;s<i.length;s++){let r=i[s];Jo[r]===void 0&&(Jo[r]=s)}}}}var LS=typeof Uint8Array<"u",H1=!(Ag().indexOf("Trident")!=-1||Ag().indexOf("MSIE")!=-1)&&typeof btoa=="function",Tg=/[-_.]/g,NS={"-":"+",_:"/",".":"="};function DS(e){return NS[e]||""}function W1(e){if(!H1)return PS(e);e=Tg.test(e)?e.replace(Tg,DS):e,e=atob(e);var t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function tp(e){return LS&&e!=null&&e instanceof Uint8Array}var Aa={};function wr(){return US||(US=new Gi(null,Aa))}function ep(e){X1(Aa);var t=e.h;return(t=t==null||tp(t)?t:typeof t=="string"?W1(t):null)==null?t:e.h=t}var US,Gi=class{i(){return new Uint8Array(ep(this)||0)}constructor(e,t){if(X1(t),this.h=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}};function X1(e){if(e!==Aa)throw Error("illegal external caller")}function q1(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}var FS=void 0;function nl(e){return q1(e=Error(e),"warning"),e}function Ta(e,t){if(e!=null){var n=FS??(FS={}),i=n[e]||0;i>=t||(n[e]=i+1,q1(e=Error(),"incident"),(function(s){wa.setTimeout(()=>{throw s},0)})(e))}}function Tr(){return typeof BigInt=="function"}var Fa=typeof Symbol=="function"&&typeof Symbol()=="symbol";function ys(e,t,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t}var qs,OS=ys("jas",void 0,!0),Eg=ys(void 0,"0di"),Yo=ys(void 0,"1oa"),Vi=ys(void 0,Symbol()),BS=ys(void 0,"0ub"),kS=ys(void 0,"0ubs"),Tf=ys(void 0,"0ubsb"),zS=ys(void 0,"0actk"),$1=ys("m_m","jb",!0),Y1={Va:{value:0,configurable:!0,writable:!0,enumerable:!1}},Z1=Object.defineProperties,qt=Fa?OS:"Va",Cg=[];function ll(e,t){Fa||qt in e||Z1(e,Y1),e[qt]|=t}function nn(e,t){Fa||qt in e||Z1(e,Y1),e[qt]=t}function Oa(e){return ll(e,34),e}function il(e){return ll(e,8192),e}function np(e,t){return 2&t&&(e|=2),1|e}nn(Cg,7),qs=Object.freeze(Cg);var K1={};function Ea(e){return e!=null&&e[$1]===K1}function Pn(e,t){return t===void 0?e.i!==Ar&&!!(2&e.B[qt]):!!(2&t)&&e.i!==Ar}var Ar={};function nu(e,t){if(e!=null){if(typeof e=="string")e=e?new Gi(e,Aa):wr();else if(!(e instanceof Gi))if(tp(e))e=e.length?new Gi(new Uint8Array(e),Aa):wr();else{if(!t)throw Error();e=void 0}}return e}var Oh=class{constructor(t,n,i){this.h=t,this.i=n,this.l=i}next(){var t=this.h.next();return t.done||(t.value=this.i.call(this.l,t.value)),t}[Symbol.iterator](){return this}};function j1(e,t,n){var i,s=128&t?0:-1,r=e.length;(i=!!r)&&(i=(i=e[r-1])!=null&&typeof i=="object"&&i.constructor===Object);var a=r+(i?-1:0);for(t=128&t?1:0;t<a;t++)n(t-s,e[t]);if(i){e=e[r-1];for(let o in e)!isNaN(o)&&n(+o,e[o])}}Object.freeze({});var J1={};function Ba(e){return 128&e?J1:void 0}function iu(e){return e.hb=!0,e}var GS=iu(e=>typeof e=="number"),Rg=iu(e=>typeof e=="string"),VS=iu(e=>typeof e=="boolean"),su=typeof wa.BigInt=="function"&&typeof wa.BigInt(0)=="bigint";function ln(e){var t=e;if(Rg(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(GS(t)&&!Number.isSafeInteger(t))throw Error(String(t));return su?BigInt(e):e=VS(e)?e?"1":"0":Rg(e)?e.trim()||"0":String(e)}var Ef=iu(e=>su?e>=WS&&e<=qS:e[0]==="-"?Ig(e,HS):Ig(e,XS)),HS=Number.MIN_SAFE_INTEGER.toString(),WS=su?BigInt(Number.MIN_SAFE_INTEGER):void 0,XS=Number.MAX_SAFE_INTEGER.toString(),qS=su?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Ig(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){let i=e[n],s=t[n];if(i>s)return!1;if(i<s)return!0}}var Q1,$S=typeof Uint8Array.prototype.slice=="function",we=0,Le=0;function Cf(e){var t=e>>>0;we=t,Le=(e-t)/4294967296>>>0}function Er(e){if(e<0){Cf(-e);let[t,n]=rp(we,Le);we=t>>>0,Le=n>>>0}else Cf(e)}function ip(e){var t=Q1||(Q1=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+e,!0),Le=0,we=t.getUint32(0,!0)}function t_(e,t){var n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:Ca(e,t)}function YS(e,t){return ln(Tr()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(e>>>0)):Ca(e,t))}function e_(e,t){return Tr()?ln(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(e)))):ln(sp(e,t))}function Ca(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=""+(4294967296*t+e);else Tr()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+Pg(n)+Pg(e));return n}function Pg(e){return e=String(e),"0000000".slice(e.length)+e}function sp(e,t){if(2147483648&t)if(Tr())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{let[n,i]=rp(e,t);e="-"+Ca(n,i)}else e=Ca(e,t);return e}function cl(e){if(e.length<16)Er(Number(e));else if(Tr())e=BigInt(e),we=Number(e&BigInt(4294967295))>>>0,Le=Number(e>>BigInt(32)&BigInt(4294967295));else{let t=+(e[0]==="-");Le=we=0;let n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){let r=Number(e.slice(i,s));Le*=1e6,(we=1e6*we+r)>=4294967296&&(Le+=Math.trunc(we/4294967296),Le>>>=0,we>>>=0)}if(t){let[i,s]=rp(we,Le);we=i,Le=s}}}function rp(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function Ai(e){return Array.prototype.slice.call(e)}var yr=typeof BigInt=="function"?BigInt.asIntN:void 0,Rf=typeof BigInt=="function"?BigInt.asUintN:void 0,Ti=Number.isSafeInteger,hl=Number.isFinite,Ws=Math.trunc,ZS=ln(0);function n_(e){if(typeof e!="number")throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);return e}function Jn(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function Bh(e){if(typeof e!="boolean"){var t=typeof e;throw Error(`Expected boolean but got ${t!="object"?t:e?Array.isArray(e)?"array":t:"null"}: ${e}`)}return e}var KS=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function ka(e){switch(typeof e){case"bigint":return!0;case"number":return hl(e);case"string":return KS.test(e);default:return!1}}function gs(e){if(e!=null){if(!hl(e))throw nl("enum");e|=0}return e}function Cr(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return hl(e)?0|e:void 0}function i_(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return hl(e)?e>>>0:void 0}function s_(e,t){if(t??(t=1024),!ka(e))throw nl("int64");var n=typeof e;switch(t){case 512:switch(n){case"string":return kh(e);case"bigint":return String(yr(64,e));default:return If(e)}case 1024:switch(n){case"string":return o_(e);case"bigint":return ln(yr(64,e));default:return ln(Ti(e)?e:If(e))}case 0:switch(n){case"string":return kh(e);case"bigint":return ln(yr(64,e));default:return ap(e)}default:return(function(i,s=`unexpected value ${i}!`){throw Error(s)})(t,"Unknown format requested type for int64")}}function r_(e){var t=e.length;return(e[0]==="-"?t<20||t===20&&e<="-9223372036854775808":t<19||t===19&&e<="9223372036854775807")?e:(cl(e),sp(we,Le))}function a_(e){if(e[0]==="-")var t=!1;else t=(t=e.length)<20||t===20&&e<="18446744073709551615";return t?e:(cl(e),Ca(we,Le))}function ap(e){if(e=Ws(e),!Ti(e)){Er(e);var t=we,n=Le;(e=2147483648&n)&&(n=~n>>>0,(t=1+~t>>>0)==0&&(n=n+1>>>0)),e=typeof(t=t_(t,n))=="number"?e?-t:t:e?"-"+t:t}return e}function If(e){return e=Ws(e),Ti(e)?e=String(e):(Er(e),e=sp(we,Le)),e}function kh(e){var t=Ws(Number(e));return Ti(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),r_(e))}function o_(e){var t=Ws(Number(e));return Ti(t)?ln(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),Tr()?ln(yr(64,BigInt(e))):ln(r_(e)))}function zh(e){var t=typeof e;return e==null?e:t==="bigint"?ln(yr(64,e)):ka(e)?t==="string"?o_(e):ln(Ti(e)?e:If(e)):void 0}function op(e){if(e==null)return e;var t=typeof e;if(t==="bigint")return String(yr(64,e));if(ka(e)){if(t==="string")return kh(e);if(t==="number")return ap(e)}}function jS(e){if(e==null)return e;var t=typeof e;if(t==="bigint")return String(Rf(64,e));if(ka(e)){if(t==="string")return t=Ws(Number(e)),Ti(t)&&t>=0?e=String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),e=a_(e)),e;if(t==="number")return(function(n){return(n=Ws(n))>=0&&Ti(n)||(Er(n),n=t_(we,Le)),n})(e)}}function l_(e){if(e==null||typeof e=="string"||e instanceof Gi)return e}function c_(e){if(typeof e!="string")throw Error();return e}function ps(e){if(e!=null&&typeof e!="string")throw Error();return e}function bn(e){return e==null||typeof e=="string"?e:void 0}function lp(e,t,n,i){return Ea(e)?e:Array.isArray(e)?((i=(n=0|e[qt])|32&i|2&i)!==n&&nn(e,i),new t(e)):(n?2&i?((e=t[Eg])||(Oa((e=new t).B),e=t[Eg]=e),t=e):t=new t:t=void 0,t)}function JS(e,t,n){return t?s_(e,1024):zh(e)??(n?ZS:void 0)}function QS(e){return e}var tw={},ew=(function(){try{return eu(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),tl=class{constructor(){this.h=new Map}get(t){return this.h.get(t)}set(t,n){return this.h.set(t,n),this.size=this.h.size,this}delete(t){return t=this.h.delete(t),this.size=this.h.size,t}clear(){this.h.clear(),this.size=this.h.size}has(t){return this.h.has(t)}entries(){return this.h.entries()}keys(){return this.h.keys()}values(){return this.h.values()}forEach(t,n){return this.h.forEach(t,n)}[Symbol.iterator](){return this.entries()}},nw=ew?(Object.setPrototypeOf(tl.prototype,Map.prototype),Object.defineProperties(tl.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),tl):class extends Map{constructor(){super()}};function Lg(e){return e}function gf(e){if(2&e.N)throw Error("Cannot mutate an immutable Map")}var iw,xs=class extends nw{constructor(e,t,n=Lg,i=Lg){super(),this.N=0|e[qt],this.O=t,this.ca=n,this.na=this.O?sw:i;for(let s=0;s<e.length;s++){let r=e[s],a=n(r[0],!1,!0),o=r[1];t?o===void 0&&(o=null):o=i(r[1],!1,!0,void 0,void 0,this.N),super.set(a,o)}}fa(e){return il(Array.from(super.entries(),e))}clear(){gf(this),super.clear()}delete(e){return gf(this),super.delete(this.ca(e,!0,!1))}entries(){if(this.O){var e=super.keys();e=new Oh(e,rw,this)}else e=super.entries();return e}values(){if(this.O){var e=super.keys();e=new Oh(e,xs.prototype.get,this)}else e=super.values();return e}forEach(e,t){this.O?super.forEach((n,i,s)=>{e.call(t,s.get(i),i,s)}):super.forEach(e,t)}set(e,t){return gf(this),(e=this.ca(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.na(t,!0,!0,this.O,!1,this.N))}fb(e){var t=this.ca(e[0],!1,!0);e=e[1],e=this.O?e===void 0?null:e:this.na(e,!1,!0,void 0,!1,this.N),super.set(t,e)}has(e){return super.has(this.ca(e,!1,!1))}get(e){e=this.ca(e,!1,!1);var t=super.get(e);if(t!==void 0){var n=this.O;return n?((n=this.na(t,!1,!0,n,this.Fa,this.N))!==t&&super.set(e,n),n):t}}[Symbol.iterator](){return this.entries()}};function sw(e,t,n,i,s,r){return e=lp(e,i,n,r),s&&(e=hp(e)),e}function rw(e){return[e,this.get(e)]}function Ng(){return iw||(iw=new xs(Oa([]),void 0,void 0,void 0,tw))}function ru(e){return Vi?e[Vi]:void 0}function Gh(e,t){for(let n in e)!isNaN(n)&&t(e,+n,e[n])}xs.prototype.toJSON=void 0;var aw,ow,lw,Pf=class{};function cw(e,t){t<100||Ta(kS,1)}function au(e,t,n,i){var s=i!==void 0;i=!!i;var r,a=Vi;!s&&Fa&&a&&(r=e[a])&&Gh(r,cw),a=[];var o=e.length;r=4294967295;var l=!1,c=!!(64&t),h=c?128&t?0:-1:void 0;if(!(1&t)){var d=o&&e[o-1];d!=null&&typeof d=="object"&&d.constructor===Object?r=--o:d=void 0,!c||128&t||s||(l=!0,r=(aw??QS)(r-h,h,e,d,void 0)+h)}t=void 0;for(var u=0;u<o;u++){let f=e[u];if(f!=null&&(f=n(f,i))!=null)if(c&&u>=r){let p=u-h;(t??(t={}))[p]=f}else a[u]=f}if(d)for(let f in d){if((o=d[f])==null||(o=n(o,i))==null)continue;let p;u=+f,c&&!Number.isNaN(u)&&(p=u+h)<r?a[p]=o:(t??(t={}))[f]=o}return t&&(l?a.push(t):a[r]=t),s&&(n=Vi)&&(e=ru(e))&&e instanceof Pf&&(a[n]=(function(f){var p=new Pf;return Gh(f,(x,g,m)=>{p[g]=Ai(m)}),p.h=f.h,p})(e)),a}function hw(e){return e[0]=sl(e[0]),e[1]=sl(e[1]),e}function sl(e){switch(typeof e){case"number":return Number.isFinite(e)?e:""+e;case"bigint":return Ef(e)?Number(e):""+e;case"boolean":return e?1:0;case"object":if(Array.isArray(e)){var t=0|e[qt];return e.length===0&&1&t?void 0:au(e,t,sl)}if(Ea(e))return h_(e);if(e instanceof Gi){if((t=e.h)==null)e="";else if(typeof t=="string")e=t;else{if(H1){for(var n="",i=0,s=t.length-10240;i<s;)n+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(n)}else{n===void 0&&(n=0),V1(),n=G1[n],i=Array(Math.floor(t.length/3)),s=n[64]||"";let c=0,h=0;for(;c<t.length-2;c+=3){var r=t[c],a=t[c+1],o=t[c+2],l=n[r>>2];r=n[(3&r)<<4|a>>4],a=n[(15&a)<<2|o>>6],o=n[63&o],i[h++]=l+r+a+o}switch(l=0,o=s,t.length-c){case 2:o=n[(15&(l=t[c+1]))<<2]||s;case 1:t=t[c],i[h]=n[t>>2]+n[(3&t)<<4|l>>4]+o+s}t=i.join("")}e=e.h=t}return e}return e instanceof xs?e=e.size!==0?e.fa(hw):void 0:void 0}return e}function h_(e){return au(e=e.B,0|e[qt],sl)}function br(e,t){return u_(e,t[0],t[1])}function u_(e,t,n,i=0){if(e==null){var s=32;n?(e=[n],s|=128):e=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(s=0|e[qt],Af&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(Af)throw Error("carr");Ta(zS,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&nn(e,s|i),e;if(n&&(s|=128,n!==e[0]))throw Error("mid");t:{s|=64;var r=(n=e).length;if(r){var a=r-1;let l=n[a];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((a-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var o in l)(r=+o)<a&&(n[r+t]=l[o],delete l[o]);s=-16760833&s|(1023&a)<<14;break t}}if(t){if((o=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&o)<<14}}}return nn(e,64|s|i),e}function uw(e,t){if(typeof e!="object")return e;if(Array.isArray(e)){var n=0|e[qt];return e.length===0&&1&n?void 0:Dg(e,n,t)}if(Ea(e))return Ug(e);if(e instanceof xs){if(2&(t=e.N))return e;if(!e.size)return;if(n=Oa(e.fa()),e.O)for(e=0;e<n.length;e++){let i=n[e],s=i[1];s=s==null||typeof s!="object"?void 0:Ea(s)?Ug(s):Array.isArray(s)?Dg(s,0|s[qt],!!(32&t)):void 0,i[1]=s}return n}return e instanceof Gi?e:void 0}function Dg(e,t,n){return 2&t||(!n||4096&t||16&t?e=za(e,t,!1,n&&!(16&t)):(ll(e,34),4&t&&Object.freeze(e))),e}function cp(e,t,n){return e=new e.constructor(t),n&&(e.i=Ar),e.o=Ar,e}function Ug(e){var t=e.B,n=0|t[qt];return Pn(e,n)?e:up(e,t,n)?cp(e,t):za(t,n)}function za(e,t,n,i){return i??(i=!!(34&t)),e=au(e,t,uw,i),i=32,n&&(i|=2),nn(e,t=16769217&t|i),e}function hp(e){var t=e.B,n=0|t[qt];return Pn(e,n)?up(e,t,n)?cp(e,t,!0):new e.constructor(za(t,n,!1)):e}function Ga(e){if(e.i!==Ar)return!1;var t=e.B;return ll(t=za(t,0|t[qt]),2048),e.B=t,e.i=void 0,e.o=void 0,!0}function Rr(e){if(!Ga(e)&&Pn(e,0|e.B[qt]))throw Error()}function $s(e,t){t===void 0&&(t=0|e[qt]),32&t&&!(4096&t)&&nn(e,4096|t)}function up(e,t,n){return!!(2&n)||!(!(32&n)||4096&n)&&(nn(t,2|n),e.i=Ar,!0)}var d_=ln(0),Gs={};function ke(e,t,n,i){if((t=Hi(e.B,t,void 0,i))!==null||n&&e.o!==Ar)return t}function Hi(e,t,n,i){if(t===-1)return null;var s=t+(n?0:-1),r=e.length-1;if(!(r<1+(n?0:-1))){if(s>=r){var a=e[r];if(a!=null&&typeof a=="object"&&a.constructor===Object){n=a[t];var o=!0}else{if(s!==r)return;n=a}}else n=e[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return o?a[t]=i:e[s]=i,i}return n}}function ce(e,t,n,i){Rr(e);var s=e.B;return en(s,0|s[qt],t,n,i),e}function en(e,t,n,i,s){var r=n+(s?0:-1),a=e.length-1;if(a>=1+(s?0:-1)&&r>=a){let o=e[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[n]=i,t}return r<=a?(e[r]=i,t):(i!==void 0&&(n>=(a=(t??(t=0|e[qt]))>>14&1023||536870912)?i!=null&&(e[a+(s?0:-1)]={[n]:i}):e[r]=i),t)}function f_(e,t){return Ea(e=Hi(e.B,t))||Array.isArray(e)}function p_(e,t,n){return f_(e,t=x_(e,n)===t?t:-1)}function xr(e,t,n,i,s){var r=e.B,a=0|r[qt];i=i&&i!==4?i!==1&&(e?Pn(e,a):2&a)?1:i:4,s=!!s||i===3,i===2&&Ga(e)&&(a=0|(r=e.B)[qt]);var o=(e=dp(r,t))===qs?7:0|e[qt],l=np(o,a),c=!(4&l);if(c){let h=0,d=0;for(;h<e.length;h++){let u=n(e[h]);u!=null&&(e[d++]=u)}d<h&&(e.length=d),n=-513&l|4,l=n&=-1025,l&=-4097}return l!==o&&(nn(e,l),2&l&&Object.freeze(e)),m_(e,l,r,a,t,i,c,s)}function m_(e,t,n,i,s,r,a,o){var l=t,c=Ra(t);return c&&r===2&&(e=Ai(e),l=0,t=Mr(t,i),i=en(n,i,s,e),c=!1),c||(r===1||r===4&&(2&t||!(16&t)&&32&i)?((t|=!e.length||a&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==l&&nn(e,t),Object.freeze(e)):(o||(t|=16),t!==l&&nn(e,t))),2&t||!(4096&t||16&t)||$s(n,i),e}function dp(e,t,n){return e=Hi(e,t,n),Array.isArray(e)?e:qs}function Ra(e){return!!(2&e)&&!!(4&e)||!!(256&e)}function g_(e){return nu(e,!0)}function __(e){e=Ai(e);for(let t=0;t<e.length;t++){let n=e[t]=Ai(e[t]);Array.isArray(n[1])&&(n[1]=Oa(n[1]))}return il(e)}function ul(e,t,n,i){Rr(e),en(e=e.B,0|e[qt],t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Ys(e,t,n){if(2&t)throw Error();var i=Ba(t),s=dp(e,n,i),r=s===qs?7:0|s[qt],a=np(r,t);return(2&a||Ra(a)||16&a)&&(a===r||Ra(a)||nn(s,a),s=Ai(s),r=0,a=Mr(a,t),en(e,t,n,s,i)),(a&=-13)!==r&&nn(s,a),s}function x_(e,t){return pp(fp(e=e.B),e,void 0,t)}function fp(e){if(Fa)return e[Yo]??(e[Yo]=new Map);if(Yo in e)return e[Yo];var t=new Map;return Object.defineProperty(e,Yo,{value:t}),t}function v_(e,t,n,i,s){var r=fp(e),a=pp(r,e,t,n,s);return a!==i&&(a&&(t=en(e,t,a,void 0,s)),r.set(n,i)),t}function pp(e,t,n,i,s){var r=e.get(i);if(r!=null)return r;r=0;for(let a=0;a<i.length;a++){let o=i[a];Hi(t,o,s)!=null&&(r!==0&&(n=en(t,n,r,void 0,s)),r=o)}return e.set(i,r),r}function mp(e,t,n){var i=0|e[qt],s=Ba(i),r=Hi(e,n,s);if(Ea(r)){if(!Pn(r))return Ga(r),r.B;var a=r.B}else Array.isArray(r)&&(a=r,2&i&&Oa(a));if(a){let o=0|a[qt];2&o&&(a=za(a,o))}return(a=br(a,t))!==r&&en(e,i,n,a,s),a}function dw(e,t,n,i,s){var r=!1;if(i=(function(a,o,l,c){return Hi(a,o,l,c)})(e,i,s,a=>{var o=lp(a,n,!1,t);return r=o!==a&&o!=null,o}),i!=null)return r&&!Pn(i)&&$s(e,t),i}function Ee(e,t,n,i){var s=e.B,r=0|s[qt];if((t=dw(s,r,t,n,i))==null)return t;if(!Pn(e,r=0|s[qt])){let a=hp(t);a!==t&&(Ga(e)&&(r=0|(s=e.B)[qt]),$s(s,r=en(s,r,n,t=a,i)))}return t}function y_(e,t,n,i,s,r,a,o){r=r&&r!==4?r!==1&&(e?Pn(e,n):2&n)?1:r:4,a=!!a||r===3;var l=!!o&&!(e?Pn(e,n):2&n);(r===2||l)&&e&&Ga(e)&&(n=0|(t=e.B)[qt]);var c=(e=dp(t,s))===qs?7:0|e[qt],h=np(c,n);if(o=!(4&h)){var d=e,u=n;let f=!!(2&h);f&&(u|=2);let p=!f,x=!0,g=0,m=0;for(;g<d.length;g++){let S=lp(d[g],i,!1,u);if(S instanceof i){if(!f){let w=Pn(S);p&&(p=!w),x&&(x=w)}d[m++]=S}}m<g&&(d.length=m),h|=4,h=x?-4097&h:4096|h,h=p?8|h:-9&h}if(h!==c&&(nn(e,h),2&h&&Object.freeze(e)),l&&!(8&h||!e.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(Ra(h)&&(e=Ai(e),h=Mr(h,n),n=en(t,n,s,e)),i=e,l=h,c=0;c<i.length;c++)(d=i[c])!==(h=hp(d))&&(i[c]=h);l|=8,nn(e,h=l=i.length?4096|l:-4097&l)}return m_(e,h,t,n,s,r,o,a)}function Ir(e,t,n){var i=e.B;return y_(e,i,0|i[qt],t,n,void 0,!1,!0)}function b_(e){return e==null&&(e=void 0),e}function jt(e,t,n,i,s){return ce(e,n,i=b_(i),s),i&&!Pn(i)&&$s(e.B),e}function wi(e,t,n,i){t:{var s=i=b_(i);Rr(e);let r=e.B,a=0|r[qt];if(s==null){let o=fp(r);if(pp(o,r,a,n)!==t)break t;o.set(n,0)}else a=v_(r,a,n,t);en(r,a,t,s)}return i&&!Pn(i)&&$s(e.B),e}function Lf(e,t,n){Rr(e);var i=e.B,s=0|i[qt];if(n==null)en(i,s,t);else{var r=n===qs?7:0|n[qt],a=r,o=Ra(r),l=o||Object.isFrozen(n),c=!0,h=!0;for(let u=0;u<n.length;u++){var d=n[u];o||(d=Pn(d),c&&(c=!d),h&&(h=d))}o||(r=c?13:5,r=h?-4097&r:4096|r),l&&r===a||(n=Ai(n),a=0,r=Mr(r,s)),r!==a&&nn(n,r),s=en(i,s,t,n),2&r||!(4096&r||16&r)||$s(i,s)}return e}function Mr(e,t){return-273&(2&t?2|e:-3&e)}function rl(e,t,n,i){Rr(e);var s=e.B;e=y_(e,s,0|s[qt],n,t,2,!0),i=i??new n,e.push(i),t=n=e===qs?7:0|e[qt],(i=Pn(i))?(n&=-9,e.length===1&&(n&=-4097)):n|=4096,n!==t&&nn(e,n),i||$s(s)}function di(e,t,n){return Cr(ke(e,t,n))}function In(e,t){return ke(e,t,void 0,Jn)??0}function Nf(e,t,n,i){return Ee(e,t,n=x_(e,i)===n?n:-1,void 0)}function Df(e,t){ul(e,3,t==null?t:Bh(t),!1)}function Wi(e,t,n){if(n!=null){if(typeof n!="number"||!hl(n))throw nl("int32");n|=0}ce(e,t,n)}function _f(e,t,n){return ce(e,t,n==null?n:s_(n))}function Ch(e,t,n){return ce(e,t,n==null?n:(function(i){if(!ka(i))throw nl("uint64");switch(typeof i){case"string":var s=Ws(Number(i));return Ti(s)&&s>=0?i=ln(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),i=Tr()?ln(Rf(64,BigInt(i))):ln(a_(i))),i;case"bigint":return ln(Rf(64,i));default:return i>=0&&Ti(i)||((i=Ws(i))>=0&&Ti(i)?i=String(i):(Er(i),i=Ca(we,Le))),ln(i)}})(n))}function Qt(e,t,n){ce(e,t,n==null?n:n_(n))}function ya(e,t,n){ul(e,t,n==null?n:n_(n),0)}function Qn(e,t,n){ul(e,t,ps(n),"")}function Vh(e,t,n){{Rr(e);let a=e.B,o=0|a[qt];if(n==null)en(a,o,t);else{var i=e=n===qs?7:0|n[qt],s=Ra(e),r=s||Object.isFrozen(n);for(s||(e=0),r||(n=Ai(n),i=0,e=Mr(e,o),r=!1),e|=5,e|=(4&e?512&e?512:1024&e?1024:0:void 0)??1024,s=0;s<n.length;s++){let l=n[s],c=c_(l);Object.is(l,c)||(r&&(n=Ai(n),i=0,e=Mr(e,o),r=!1),n[s]=c)}e!==i&&(r&&(n=Ai(n),e=Mr(e,o)),nn(n,e)),en(a,o,t,n)}}}function ou(e,t,n){Rr(e),xr(e,t,bn,2,!0).push(c_(n))}var xa=class{constructor(e,t,n){if(this.buffer=e,n&&!t)throw Error();this.h=t}};function lu(e,t){if(typeof e=="string")return new xa(W1(e),t);if(Array.isArray(e))return new xa(new Uint8Array(e),t);if(e.constructor===Uint8Array)return new xa(e,!1);if(e.constructor===ArrayBuffer)return e=new Uint8Array(e),new xa(e,!1);if(e.constructor===Gi)return t=ep(e)||new Uint8Array(0),new xa(t,!0,e);if(e instanceof Uint8Array)return e=e.constructor===Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),new xa(e,!1);throw Error()}function gp(e,t){var n=0,i=0,s=0,r=e.i,a=e.h;do{var o=r[a++];n|=(127&o)<<s,s+=7}while(s<32&&128&o);if(s>32)for(i|=(127&o)>>4,s=3;s<32&&128&o;s+=7)i|=(127&(o=r[a++]))<<s;if(Sr(e,a),!(128&o))return t(n>>>0,i>>>0);throw Error()}function _p(e){for(var t=0,n=e.h,i=n+10,s=e.i;n<i;){let r=s[n++];if(t|=r,!(128&r))return Sr(e,n),!!(127&t)}throw Error()}function vs(e){var t=e.i,n=e.h,i=t[n++],s=127&i;if(128&i&&(s|=(127&(i=t[n++]))<<7,128&i&&(s|=(127&(i=t[n++]))<<14,128&i&&(s|=(127&(i=t[n++]))<<21,128&i&&(s|=(i=t[n++])<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw Error();return Sr(e,n),s}function Xi(e){return vs(e)>>>0}function Hh(e){return gp(e,e_)}function Uf(e){var t=e.i,n=e.h,i=t[n],s=t[n+1],r=t[n+2];return t=t[n+3],Sr(e,e.h+4),(i|s<<8|r<<16|t<<24)>>>0}function Wh(e){var t=Uf(e);e=2*(t>>31)+1;var n=t>>>23&255;return t&=8388607,n==255?t?NaN:e*(1/0):n==0?1401298464324817e-60*e*t:e*Math.pow(2,n-150)*(t+8388608)}function fw(e){return vs(e)}function Sr(e,t){if(e.h=t,t>e.l)throw Error()}function M_(e,t){if(t<0)throw Error();var n=e.h;if((t=n+t)>e.l)throw Error();return e.h=t,n}function S_(e,t){if(t==0)return wr();var n=M_(e,t);return e.ga&&e.u?n=e.i.subarray(n,n+t):(e=e.i,n=n===(t=n+t)?new Uint8Array(0):$S?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?wr():new Gi(n,Aa)}var pw=class{constructor(e,t,n,i){this.i=null,this.u=!1,this.h=this.l=this.o=0,this.init(e,t,n,i)}init(e,t,n,{ga:i=!1,ma:s=!1}={}){this.ga=i,this.ma=s,e&&(e=lu(e,this.ma),this.i=e.buffer,this.u=e.h,this.o=t||0,this.l=n!==void 0?this.o+n:this.i.length,this.h=this.o)}clear(){this.i=null,this.u=!1,this.h=this.l=this.o=0,this.ga=!1}},Fg=[],Ia=0;function w_(e,t,n,i){if(Xh.length){let s=Xh.pop();return s.A(i),s.h.init(e,t,n,i),s}return new mw(e,t,n,i)}function A_(e){e.h.clear(),e.l=-1,e.i=-1,Xh.length<100&&Xh.push(e)}function T_(e){var t=e.h;if(t.h==t.l)return!1;e.o=e.h.h;var n=Xi(e.h);if(t=n>>>3,!((n&=7)>=0&&n<=5)||t<1)throw Error();return e.l=t,e.i=n,!0}function Rh(e){try{switch(e.i){case 0:e.i!=0?Rh(e):_p(e.h);break;case 1:var t=e.h;Sr(t,t.h+8);break;case 2:if(e.i!=2)Rh(e);else{var n=Xi(e.h),i=e.h;Sr(i,i.h+n)}break;case 5:var s=e.h;Sr(s,s.h+4);break;case 3:E_();let r=e.l;try{for(;;){if(!T_(e))throw Error();if(e.i==4){if(e.l!=r)throw Error();break}Rh(e)}}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{Ia>0&&Ia--}break;default:throw Error()}}catch(r){throw r instanceof RangeError?new SyntaxError:r}}function E_(){if(Ia>=100)throw new SyntaxError;Ia++}function dl(e,t,n){var i=e.h.l,s=Xi(e.h),r=(s=e.h.h+s)-i;if(r<=0&&(e.h.l=s,n(t,e,void 0,void 0,void 0),r=s-e.h.h),r)throw Error();return e.h.h=s,e.h.l=i,t}function xp(e){var t=Xi(e.h),n=M_(e=e.h,t);if(e=e.i,RS){var i,s=e;(i=pf)||(i=pf=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(o){if(Mh===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Mh=!0}catch{Mh=!1}}throw!Mh&&(pf=void 0),o}}else{t=(r=n)+t,n=[];let o,l=null;for(;r<t;){var a=e[r++];a<128?n.push(a):a<224?r>=t?mr():(o=e[r++],a<194||(192&o)!=128?(r--,mr()):n.push((31&a)<<6|63&o)):a<240?r>=t-1?mr():(o=e[r++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=e[r++]))!=128?(r--,mr()):n.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?r>=t-2?mr():(o=e[r++],(192&o)!=128||o-144+(a<<28)>>30||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,mr()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&s,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):mr(),n.length>=8192&&(l=Sg(l,n),n.length=0)}r=Sg(l,n)}return r}function vp(e){var t=Xi(e.h);return S_(e.h,t)}function fl(e,t,n){var i=Xi(e.h);for(i=e.h.h+i;e.h.h<i;)n.push(t(e.h))}var mw=class{constructor(e,t,n,i){if(Fg.length){let s=Fg.pop();s.init(e,t,n,i),e=s}else e=new pw(e,t,n,i);this.h=e,this.o=this.h.h,this.i=this.l=-1,this.A(i)}A({ra:e=!1}={}){this.ra=e}},Xh=[];function gw(e){return new qh(4294967295&e,Math.floor(e/4294967296))}function Og(e){return e?/^\d+$/.test(e)?(cl(e),new qh(we,Le)):null:_w||(_w=new qh(0,0))}var _w,qh=class{constructor(e,t){this.i=e>>>0,this.h=t>>>0}};function xw(e){return new $h(4294967295&e,Math.floor(e/4294967296))}function C_(e){return e?/^-?\d+$/.test(e)?(cl(e),new $h(we,Le)):null:vw||(vw=new $h(0,0))}var vw,Bg,kg,zg,xf,Gg,Zo,Ah,$h=class{constructor(e,t){this.i=e>>>0,this.h=t>>>0}};function R_(e,t,n){return typeof BigInt64Array<"u"?(Zo||(Zo=new BigInt64Array(1),Ah=new Uint32Array(Zo.buffer),Zo[0]=BigInt(1),Gg=Ah[0]===1),Zo[0]=e,new t(Ah[e=Gg?0:1],Ah[1-e])):(xf||(Bg=BigInt(Number.MIN_SAFE_INTEGER),kg=BigInt(Number.MAX_SAFE_INTEGER),zg=BigInt(4294967295),xf=BigInt(32)),e>=Bg&&e<=kg?n(Number(e)):(e=BigInt.asUintN(64,e),new t(Number(e&zg),Number(e>>xf))))}function _s(e,t,n){for(;n>0||t>127;)e.h.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.h.push(t)}function Va(e,t){for(;t>127;)e.h.push(127&t|128),t>>>=7;e.h.push(t)}function pl(e,t){if(t>=0)Va(e,t);else{for(let n=0;n<9;n++)e.h.push(127&t|128),t>>=7;e.h.push(1)}}function yw(e,t){cl(t),(function(n){var i=Le>>31;n(we<<1^i,(Le<<1|we>>>31)^i)})((n,i)=>{_s(e,n>>>0,i>>>0)})}function al(e,t){e.h.push(t>>>0&255),e.h.push(t>>>8&255),e.h.push(t>>>16&255),e.h.push(t>>>24&255)}var bw=class{constructor(){this.h=[]}length(){return this.h.length}end(){var e=this.h;return this.h=[],e}};function Pa(e,t){t.length!==0&&(e.l.push(t),e.i+=t.length)}function Nn(e,t,n){Va(e.h,8*t+n)}function yp(e,t){return Nn(e,t,2),t=e.h.end(),Pa(e,t),t.push(e.i),t}function bp(e,t){var n=t.pop();for(n=e.i+e.h.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.i++;t.push(n),e.i++}function I_(e,t,n){if(n!=null)switch(Nn(e,t,0),typeof n){case"number":e=e.h,Er(n),_s(e,we,Le);break;case"bigint":n=R_(n,$h,xw),_s(e.h,n.i,n.h);break;default:n=C_(n),_s(e.h,n.i,n.h)}}function ml(e,t,n){Nn(e,t,2),Va(e.h,n.length),Pa(e,e.h.end()),Pa(e,n)}function Yh(e,t,n,i){n!=null&&(t=yp(e,t),i(n,e),bp(e,t))}var Mw=class{constructor(){this.l=[],this.i=0,this.h=new bw}};function P_(e){typeof e=="string"&&C_(e)}function fi(){var e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}var Mp=fi(),L_=fi(),Sp=fi(),cu=fi(),wp=fi(),hu=fi(),Sw=fi(),ww=fi(),uu=fi(),Aw=fi(),du=fi(),Ap=fi();function qi(e,t,n){var i=e.B;Vi&&Vi in i&&(i=i[Vi])&&delete i[t.h],t.i?t.u(e,t.i,t.h,n,t.l):t.u(e,t.h,n,t.l)}var Ft=class{constructor(e,t){this.B=u_(e,t,void 0,2048)}toJSON(){return h_(this)}u(){var e=mA,t=this.B,n=e.h,i=Vi;return Fa&&i&&t[i]?.[n]!=null&&Ta(BS,3),e.i?e.o(this,e.i,e.h,e.l):e.o(this,e.h,e.defaultValue,e.l)}clone(){var e=this.B,t=0|e[qt];return up(this,e,t)?cp(this,e,!0):new this.constructor(za(e,t,!1))}};Ft.prototype[$1]=K1,Ft.prototype.toString=function(){return this.B.toString()};var Ha=class{constructor(e,t,n){this.h=e,this.i=t,e=Mp,this.l=!!e&&n===e||!1}};function fu(e,t){return new Ha(e,t,Mp)}function N_(e,t,n,i,s){Yh(e,n,O_(t,i),s)}var D_,U_,Tw=fu(function(e,t,n,i,s){return e.i===2&&(dl(e,mp(t,i,n),s),!0)},N_),Ew=fu(function(e,t,n,i,s){return e.i===2&&(dl(e,mp(t,i,n),s),!0)},N_),pu=Symbol(),mu=Symbol(),Ff=Symbol(),Vg=Symbol(),Hg=Symbol();function Pr(e,t,n,i){var s=i[e];if(s)return s;(s={}).Ea=i,s.da=(function(d){switch(typeof d){case"boolean":return ow||(ow=[0,void 0,!0]);case"number":return d>0?void 0:d===0?lw||(lw=[0,void 0]):[-d,void 0];case"string":return[0,d];case"object":return d}})(i[0]);var r=i[1],a=1;r&&r.constructor===Object&&(s.ja=r,typeof(r=i[++a])=="function"&&r.length>0&&(s.wa=!0,D_??(D_=r),U_??(U_=i[a+1]),r=i[a+=2]));for(var o={};r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)o[r[l]]=r;r=i[++a]}for(l=1;r!==void 0;){let d;typeof r=="number"&&(l+=r,r=i[++a]);var c=void 0;if(r instanceof Ha?d=r:(d=Tw,a--),d?.l){r=i[++a],c=i;var h=a;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++a])=="number"&&r<0&&(h-=r,r=i[++a]);l<h;l++){let u=o[l];c?n(s,l,d,c,u):t(s,l,d,u)}}return i[e]=s}function F_(e){return Array.isArray(e)?e[0]instanceof Ha?e:[Ew,e]:[e,void 0]}function O_(e,t){return e instanceof Ft?e.B:Array.isArray(e)?br(e,t):void 0}function Tp(e,t,n,i){var s=n.h;e[t]=i?(r,a,o)=>s(r,a,o,i):s}function Ep(e,t,n,i,s){var r,a,o=n.h;e[t]=(l,c,h)=>o(l,c,h,a||(a=Pr(mu,Tp,Ep,i).da),r||(r=Cp(i)),s)}function Cp(e){var t=e[Ff];if(t!=null)return t;var n=Pr(mu,Tp,Ep,e);return t=n.wa?(i,s)=>D_(i,s,n):(i,s)=>{t:{E_();try{for(;T_(s)&&s.i!=4;){let u=s.l,f=n[u];if(f==null){let p=n.ja;if(p){let x=p[u];if(x){let g=Rw(x);g!=null&&(f=n[u]=g)}}}if(f==null||!f(s,i,u)){var r=s;let p=r.o;if(Rh(r),r.ra)var a=void 0;else{let x=r.h.h-p;r.h.h=p,a=S_(r.h,x)}r=void 0;var o=i,l=u,c=a;c&&((r=o[Vi]??(o[Vi]=new Pf))[l]??(r[l]=[])).push(c)}}let d=ru(i);d&&(d.h=n.Ea[Hg]);var h=!0;break t}catch(d){throw d instanceof RangeError?new SyntaxError:d}finally{Ia>0&&Ia--}h=void 0}return h},e[Ff]=t,e[Hg]=Cw.bind(e),t}function Cw(e,t,n,i){var s=this[mu],r=this[Ff],a=br(void 0,s.da),o=ru(e);if(o){var l=!1,c=s.ja;if(c){if(s=(h,d,u)=>{if(u.length!==0)if(c[d])for(let f of u){h=w_(f);try{l=!0,r(a,h)}finally{A_(h)}}else i?.(e,d,u)},t==null)Gh(o,s);else if(o!=null){let h=o[t];h&&s(o,t,h)}if(l){let h=0|e[qt];if(2&h&&2048&h&&!n?.lb)throw Error();let d=Ba(h),u=(f,p)=>{if(Hi(e,f,d)!=null){if(n?.kb===1)return;throw Error()}p!=null&&(h=en(e,h,f,p,d)),delete o[f]};t==null?j1(a,0|a[qt],(f,p)=>{u(f,p)}):u(t,Hi(a,t,d))}}}}function Rw(e){var t=(e=F_(e))[0].h;if(e=e[1]){let n=Cp(e),i=Pr(mu,Tp,Ep,e).da;return(s,r,a)=>t(s,r,a,i,n)}return t}function gu(e,t,n){e[t]=n.i}function _u(e,t,n,i){var s,r,a=n.i;e[t]=(o,l,c)=>a(o,l,c,r||(r=Pr(pu,gu,_u,i).da),s||(s=B_(i)))}function B_(e){var t=e[Vg];if(!t){let n=Pr(pu,gu,_u,e);t=(i,s)=>k_(i,s,n),e[Vg]=t}return t}function k_(e,t,n){j1(e,0|e[qt],(i,s)=>{if(s!=null){var r=(function(a,o){var l=a[o];if(l)return l;if((l=a.ja)&&(l=l[o])){var c=(l=F_(l))[0].i;if(l=l[1]){let h=B_(l),d=Pr(pu,gu,_u,l).da;l=a.wa?U_(d,h):(u,f,p)=>c(u,f,p,d,h)}else l=c;return a[o]=l}})(n,i);r?r(t,s,i):i<500||Ta(Tf,3)}}),(e=ru(e))&&Gh(e,(i,s,r)=>{for(Pa(t,t.h.end()),i=0;i<r.length;i++)Pa(t,ep(r[i])||new Uint8Array(0))})}var Iw=ln(0);function bs(e,t,n){if(Array.isArray(t)){var i=0|t[qt];if(4&i)return t;for(var s=0,r=0;s<t.length;s++){let a=e(t[s]);a!=null&&(t[r++]=a)}return r<s&&(t.length=r),e=1|i,n&&(e=-1537&e|4),e!==i&&nn(t,e),n&&2&e&&Object.freeze(t),t}}var z_=(e,t)=>{var n=new Mw;k_(e.B,n,Pr(pu,gu,_u,t)),Pa(n,n.h.end()),e=new Uint8Array(n.i);var i=(t=n.l).length,s=0;for(let r=0;r<i;r++){let a=t[r];e.set(a,s),s+=a.length}return n.l=[e],e};function Ke(e,t,n){return new Ha(e,t,n)}function Ms(e,t,n){return new Ha(e,t,n)}function hn(e,t,n){en(e,0|e[qt],t,n,Ba(0|e[qt]))}var Pw=fu(function(e,t,n,i,s){if(e.i!==2)return!1;if(e=Ai(e=dl(e,br([void 0,void 0],i),s)),s=Ba(i=0|t[qt]),2&i)throw Error();var r=Hi(t,n,s);if(r instanceof xs)2&r.N?((r=r.fa()).push(e),en(t,i,n,r,s)):r.fb(e);else if(Array.isArray(r)){var a=0|r[qt];8192&a||nn(r,a|=8192),2&a&&en(t,i,n,r=__(r),s),r.push(e)}else en(t,i,n,il([e]),s);return!0},function(e,t,n,i,s){if(t instanceof xs)t.forEach((r,a)=>{Yh(e,n,br([a,r],i),s)});else if(Array.isArray(t)){for(let r=0;r<t.length;r++){let a=t[r];Array.isArray(a)&&Yh(e,n,br(a,i),s)}il(t)}});function G_(e,t,n){(t=Jn(t))!=null&&(Nn(e,n,5),e=e.h,ip(t),al(e,we))}function Rp(e,t,n){(t=op(t))!=null&&(P_(t),I_(e,n,t))}function V_(e,t,n){(t=Cr(t))!=null&&t!=null&&(Nn(e,n,0),pl(e.h,t))}function H_(e,t,n){(t=t==null||typeof t=="boolean"?t:typeof t=="number"?!!t:void 0)!=null&&(Nn(e,n,0),e.h.h.push(t?1:0))}function W_(e,t,n){(t=bn(t))!=null&&ml(e,n,z1(t))}function X_(e,t,n,i,s){Yh(e,n,O_(t,i),s)}function Ip(e,t,n){(t=l_(t))!=null&&ml(e,n,lu(t,!0).buffer)}function q_(e,t,n){(t=i_(t))!=null&&t!=null&&(Nn(e,n,0),Va(e.h,t))}function $_(e,t,n){(t=Cr(t))!=null&&(t=parseInt(t,10),Nn(e,n,0),pl(e.h,t))}function Y_(e,t,n){return(e.i===5||e.i===2)&&(t=Ys(t,0|t[qt],n),e.i==2?fl(e,Wh,t):t.push(Wh(e.h)),!0)}function Z_(e,t,n){return e.i===0&&(hn(t,n,Hh(e.h)),!0)}function K_(e,t,n){return(e.i===0||e.i===2)&&(t=Ys(t,0|t[qt],n),e.i==2?fl(e,vs,t):t.push(vs(e.h)),!0)}function j_(e,t,n){return e.i===2&&(hn(t,n,(e=vp(e))===wr()?void 0:e),!0)}var Wg=Ke(function(e,t,n){if(e.i!==1)return!1;var i=e.h;e=Uf(i);var s=Uf(i);i=2*(s>>31)+1;var r=s>>>20&2047;return e=4294967296*(1048575&s)+e,hn(t,n,r==2047?e?NaN:i*(1/0):r==0?5e-324*i*e:i*Math.pow(2,r-1075)*(e+4503599627370496)),!0},function(e,t,n){(t=Jn(t))!=null&&(Nn(e,n,1),e=e.h,(n=Q1||(Q1=new DataView(new ArrayBuffer(8)))).setFloat64(0,+t,!0),we=n.getUint32(0,!0),Le=n.getUint32(4,!0),al(e,we),al(e,Le))},Aw),$e=Ke(function(e,t,n){return e.i===5&&(hn(t,n,Wh(e.h)),!0)},G_,uu),Lw=Ms(Y_,function(e,t,n){if((t=bs(Jn,t,!0))!=null)for(let a=0;a<t.length;a++){var i=e,s=n,r=t[a];r!=null&&(Nn(i,s,5),i=i.h,ip(r),al(i,we))}},uu),Pp=Ms(Y_,function(e,t,n){if((t=bs(Jn,t,!0))!=null&&t.length){Nn(e,n,2),Va(e.h,4*t.length);for(let i=0;i<t.length;i++)n=e.h,ip(t[i]),al(n,we)}},uu),J_=Ke(function(e,t,n){return e.i===5&&(hn(t,n,(e=Wh(e.h))===0?void 0:e),!0)},G_,uu),Ko=Ke(function(e,t,n){return Z_(e,t,n)},Rp,hu),Oe=Ke(function(e,t,n){return Z_(e,t,n)},Rp,hu),Nw=Ms(function(e,t,n){return e.i!==0&&e.i!==2?e=!1:(t=Ys(t,0|t[qt],n),e.i==2?fl(e,Hh,t):t.push(Hh(e.h)),e=!0),e},function(e,t,n){if((t=bs(op,t,!1))!=null)for(let i=0;i<t.length;i++)I_(e,n,t[i])},hu),Ih=Ke(function(e,t,n){return e.i!==0?t=!1:(hn(t,n,(e=Hh(e.h))===Iw?void 0:e),t=!0),t},Rp,hu),Zh=Ke(function(e,t,n){return e.i!==0?e=!1:(hn(t,n,gp(e.h,YS)),e=!0),e},function(e,t,n){if((t=jS(t))!=null&&(typeof t=="string"&&Og(t),t!=null))switch(Nn(e,n,0),typeof t){case"number":e=e.h,Er(t),_s(e,we,Le);break;case"bigint":n=R_(t,qh,gw),_s(e.h,n.i,n.h);break;default:n=Og(t),_s(e.h,n.i,n.h)}},Sw),fe=Ke(function(e,t,n){return e.i===0&&(hn(t,n,vs(e.h)),!0)},V_,cu),Xg=Ms(K_,function(e,t,n){if((t=bs(Cr,t,!0))!=null)for(let a=0;a<t.length;a++){var i=e,s=n,r=t[a];r!=null&&(Nn(i,s,0),pl(i.h,r))}},cu),Wa=Ms(K_,function(e,t,n){if((t=bs(Cr,t,!0))!=null&&t.length){n=yp(e,n);for(let i=0;i<t.length;i++)pl(e.h,t[i]);bp(e,n)}},cu),vr=Ke(function(e,t,n){return e.i===0&&(hn(t,n,(e=vs(e.h))===0?void 0:e),!0)},V_,cu),ie=Ke(function(e,t,n){return e.i===0&&(hn(t,n,_p(e.h)),!0)},H_,L_),Hs=Ke(function(e,t,n){return e.i===0&&(hn(t,n,(e=_p(e.h))===!1?void 0:e),!0)},H_,L_),on=Ms(function(e,t,n){return e.i===2&&(e=xp(e),Ys(t,0|t[qt],n).push(e),!0)},function(e,t,n){if((t=bs(bn,t,!0))!=null)for(let a=0;a<t.length;a++){var i=e,s=n,r=t[a];r!=null&&ml(i,s,z1(r))}},Sp),ds=Ke(function(e,t,n){return e.i===2&&(hn(t,n,(e=xp(e))===""?void 0:e),!0)},W_,Sp),At=Ke(function(e,t,n){return e.i===2&&(hn(t,n,xp(e)),!0)},W_,Sp),Ue=(function(e,t,n=Mp){return new Ha(e,t,n)})(function(e,t,n,i,s){return e.i===2&&(i=br(void 0,i),Ys(t,0|t[qt],n).push(i),dl(e,i,s),!0)},function(e,t,n,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)X_(e,t[r],n,i,s);1&(e=0|t[qt])||nn(t,1|e)}}),ye=fu(function(e,t,n,i,s,r){if(e.i!==2)return!1;var a=0|t[qt];return v_(t,a,r,n,Ba(a)),dl(e,t=mp(t,i,n),s),!0},X_),ba=Ke(function(e,t,n){return e.i===2&&(hn(t,n,vp(e)),!0)},Ip,du),Q_=Ms(function(e,t,n){return e.i===2&&(e=vp(e),Ys(t,0|t[qt],n).push(e),!0)},function(e,t,n){if((t=bs(l_,t,!1))!=null)for(let a=0;a<t.length;a++){var i=e,s=n,r=t[a];r!=null&&ml(i,s,lu(r,!0).buffer)}},du),tx=Ke(function(e,t,n){return e.i===0&&(hn(t,n,Xi(e.h)),!0)},q_,wp),Dw=Ms(function(e,t,n){return(e.i===0||e.i===2)&&(t=Ys(t,0|t[qt],n),e.i==2?fl(e,Xi,t):t.push(Xi(e.h)),!0)},function(e,t,n){if((t=bs(i_,t,!0))!=null)for(let a=0;a<t.length;a++){var i=e,s=n,r=t[a];r!=null&&(Nn(i,s,0),Va(i.h,r))}},wp),Uw=Ke(function(e,t,n){return e.i===0&&(hn(t,n,(e=Xi(e.h))===0?void 0:e),!0)},q_,wp),Xt=Ke(function(e,t,n){return e.i===0&&(hn(t,n,vs(e.h)),!0)},$_,Ap),Ph=Ke(function(e,t,n){return e.i===0&&(hn(t,n,(e=vs(e.h))===0?void 0:e),!0)},$_,Ap),Fw=Ke(function(e,t,n){return e.i!==0?e=!1:(hn(t,n,(function(i){return gp(i,(s,r)=>{var a=-(1&s);return e_(s=(s>>>1|r<<31)^a,r>>>1^a)})})(e.h)),e=!0),e},function(e,t,n){if((t=op(t))!=null&&(P_(t),t!=null))switch(Nn(e,n,0),typeof t){case"number":e=e.h,t=(n=t)<0,Cf(n=2*Math.abs(n)),n=we;let i=Le;t&&(n==0?i==0?i=n=4294967295:(i--,n=4294967295):n--),_s(e,we=n,Le=i);break;case"bigint":e=e.h,t=t<<BigInt(1)^t>>BigInt(63),we=Number(BigInt.asUintN(32,t)),Le=Number(BigInt.asUintN(32,t>>BigInt(32))),_s(e,we,Le);break;default:yw(e.h,t)}},ww),Of=class{constructor(t,n){var i=ei;this.h=t,this.i=n,this.o=Ee,this.u=jt,this.defaultValue=void 0,this.l=i.ib!=null?J1:void 0}register(){eu(this)}};function $i(e,t){return new Of(e,t)}function Zs(e,t){return(n,i)=>{t:{let r={ma:!0};i&&Object.assign(r,i),n=w_(n,void 0,void 0,r);try{let a=new e,o=a.B;Cp(t)(o,n);var s=a;break t}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{A_(n)}s=void 0}return s}}function Lp(e){return t=>z_(t,e)}function gl(e){return function(){return z_(this,e)}}var Ow=[0,ba,Q_,ie,At],Bw=[0,ds,[0,Ph,[0,Ih,vr],Ph,-1,[0,Xt],Ph,-1],Ke(j_,Ip,du)],vf,qg=class extends Ft{constructor(e){super(e)}},$g=[0,ds,Ke(j_,function(e,t,n){if(t!=null){if(t instanceof Ft){let i=t.mb;return void(i?(t=i(t),t!=null&&ml(e,n,lu(t,!0).buffer)):Ta(Tf,3))}if(Array.isArray(t))return void Ta(Tf,3)}Ip(e,t,n)},du)],kw=[0,1,[0,12,fe,10,ie],[0,7,[0,fe,-1]]],Yg=globalThis.trustedTypes,zw=class{constructor(e){this.h=e}toString(){return this.h+""}};function Zg(e){var t;return vf===void 0&&(vf=(function(){var n=null;if(!Yg)return n;try{let i=s=>s;n=Yg.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),e=(t=vf)?t.createScriptURL(e):e,new zw(e)}function gr(e,...t){if(t.length===0)return Zg(e[0]);var n=e[0];for(let i=0;i<t.length;i++)n+=encodeURIComponent(t[i])+e[i+1];return Zg(n)}var ex=[0,fe,Xt,ie,-1,Wa,Xt,-1,ie,-1],nx=[0,Xt,-1,ie],ix=class extends Ft{constructor(e){super(e)}},sx=[0,ie,At,ie,Xt,-1,Ms(function(e,t,n){return(e.i===0||e.i===2)&&(t=Ys(t,0|t[qt],n),e.i==2?fl(e,fw,t):t.push(vs(e.h)),!0)},function(e,t,n){if((t=bs(Cr,t,!0))!=null&&t.length){n=yp(e,n);for(let i=0;i<t.length;i++)pl(e.h,t[i]);bp(e,n)}},Ap),At,-1,[0,ie,-1],Xt,ie,-1,nx],Gw=class extends Ft{constructor(e){super(e)}},Vw=class extends Ft{constructor(e){super(e)}},rx=class extends Ft{constructor(e){super(e)}h(){return f_(this,9)}},ax=[0,3,ie,-1,2,[0,[2],fe,ye,[0,tx]],[0,Xt,ie,Xt,ie,Xt,4,[0,ie,At,-1,ie,fe,-1,ie],Xt,ie,-4,Xt,on,ie,on,ie,-1,fe,ie,-3,[0,ie,fe],[0,At,fe,-1],[0,ie],[0,ie,-1],[0,ie,fe,-1]],[0,[3,4],At,-1,ye,[0,fe],ye,[0,Xt,-2]],[0],At,ie],ox=[0,At,-2],Kg=class extends Ft{constructor(e){super(e)}},lx=[0],Hw=class extends Ft{constructor(e){super(e)}},cx=[0,fe,ie,1,ie,-4],ei=class extends Ft{constructor(e){super(e,2)}},cn={};cn[336783863]=[0,At,ie,-1,fe,[0,[1,2,3,4,5,6,7,8,9],ye,lx,ye,sx,ye,ox,ye,cx,ye,ex,ye,[0,At,-2],ye,[0,At,Xt],ye,ax,ye,nx],[0,At],ie,[0,[1,3],[2,4],ye,[0,Wa],-1,ye,[0,on],-1,Ue,[0,At,-1]],At];var jg=[0,Ih,-1,Hs,-3,Ih,Wa,ds,vr,Ih,-1,Hs,vr,Hs,-2,ds];function ze(e,t){ou(e,3,t)}function be(e,t){ou(e,4,t)}var zn=class extends Ft{constructor(e){super(e,500)}A(e){return jt(this,0,7,e)}},el=[-1,{}],Jg=[0,At,1,el],Qg=[0,At,on,el];function pi(e,t){rl(e,1,zn,t)}function Xe(e,t){ou(e,10,t)}function Re(e,t){ou(e,15,t)}var ni=class extends Ft{constructor(e){super(e,500)}A(e){return jt(this,0,1001,e)}},hx=[-500,Ue,[-500,ds,-1,on,-3,[-2,cn,ie],Ue,$g,vr,-1,Jg,Qg,Ue,[0,ds,Hs],ds,jg,vr,on,987,on],4,Ue,[-500,At,-1,[-1,{}],998,At],Ue,[-500,At,on,-1,[-2,{},ie],997,on,-1],vr,Ue,[-500,At,on,el,998,on],on,vr,Jg,Qg,Ue,[0,ds,-1,el],on,-2,jg,ds,-1,Hs,[0,Hs,Uw],978,el,Ue,$g];ni.prototype.h=gl(hx);var Ww=Zs(ni,hx),Xw=class extends Ft{constructor(e){super(e)}},ux=class extends Ft{constructor(e){super(e)}h(){return Ir(this,Xw,1)}},dx=[0,Ue,[0,fe,$e,At,-1]],xu=Zs(ux,dx),qw=class extends Ft{constructor(e){super(e)}},$w=class extends Ft{constructor(e){super(e)}},yf=class extends Ft{constructor(e){super(e)}l(){return Ee(this,qw,2)}h(){return Ir(this,$w,5)}},fx=Zs(class extends Ft{constructor(e){super(e)}},[0,on,Wa,Pp,[0,Xt,[0,fe,-3],[0,$e,-3],[0,fe,-1,[0,Ue,[0,fe,-2]]],Ue,[0,$e,-1,At,$e]],At,-1,Oe,Ue,[0,fe,$e],on,Oe]),Yw=class extends Ft{constructor(e){super(e)}},Ma=Zs(class extends Ft{constructor(e){super(e)}},[0,Ue,[0,$e,-4]]),Zw=class extends Ft{constructor(e){super(e)}},_l=Zs(class extends Ft{constructor(e){super(e)}},[0,Ue,[0,$e,-4]]),Kw=class extends Ft{constructor(e){super(e)}},jw=[0,fe,-1,Pp,Xt],px=class extends Ft{constructor(e){super(e)}};px.prototype.h=gl([0,$e,-4,Oe]);var Jw=class extends Ft{constructor(e){super(e)}},Qw=Zs(class extends Ft{constructor(e){super(e)}},[0,Ue,[0,1,fe,At,dx],Oe]),tA=class extends Ft{constructor(e){super(e)}},eA=class extends Ft{constructor(e){super(e)}h(){var e=ke(this,1,void 0,g_);return e??wr()}},nA=class extends Ft{constructor(e){super(e)}},Lh=[1,2],iA=Zs(class extends Ft{constructor(e){super(e)}},[0,Ue,[0,Lh,ye,[0,Pp],ye,[0,ba],fe,At],Oe]),Np=class extends Ft{constructor(e){super(e)}},mx=[0,At,fe,$e,on,-1],t1=class extends Ft{constructor(e){super(e)}},sA=[0,ie,-1],Kh=class extends Ft{constructor(e){super(e)}h(){return p_(this,2,ms)}l(){return Nf(this,rx,6,ms)}},ms=[1,2,3,4,5,6],jh=class extends Ft{constructor(e){super(e)}h(){return ke(this,1,void 0,g_)!=null}l(){return bn(ke(this,2))!=null}},qe=class extends Ft{constructor(e){super(e)}},gx=[0,ba,At,[0,fe,Oe,-1],[0,Zh,Oe]],Ze=[0,gx,ie,[0,ms,ye,cx,ye,sx,ye,ex,ye,lx,ye,ox,ye,ax],Xt],rA=Lp(Ze),vu=class extends Ft{constructor(e){super(e)}},Dp=[0,Ze,$e,-1,fe],aA=$i(502141897,vu);cn[502141897]=Dp;var oA=Zs(class extends Ft{constructor(e){super(e)}},[0,[0,Xt,-1,Lw,Dw],jw]),_x=class extends Ft{constructor(e){super(e)}},xx=class extends Ft{constructor(e){super(e)}},Bf=[0,Ze,$e,[0,Ze],ie],lA=$i(508968150,xx);cn[508968150]=[0,Ze,Dp,Bf,$e,[0,[0,gx]]],cn[508968149]=Bf;var va=class extends Ft{constructor(e){super(e)}l(){return Ee(this,Np,2)}h(){ce(this,2)}},vx=[0,Ze,mx];cn[478825465]=vx;var cA=class extends Ft{constructor(e){super(e)}},yx=class extends Ft{constructor(e){super(e)}},Up=class extends Ft{constructor(e){super(e)}},Fp=class extends Ft{constructor(e){super(e)}},bx=class extends Ft{constructor(e){super(e)}},e1=[0,Ze,[0,Ze],vx,-1],Mx=[0,Ze,$e,fe],Op=[0,Ze,$e],Sx=[0,Ze,Mx,Op,$e],hA=$i(479097054,bx);cn[479097054]=[0,Ze,Sx,e1],cn[463370452]=e1,cn[464864288]=Mx;var uA=$i(462713202,Fp);cn[462713202]=Sx,cn[474472470]=Op;var dA=class extends Ft{constructor(e){super(e)}},wx=class extends Ft{constructor(e){super(e)}},Ax=class extends Ft{constructor(e){super(e)}},Tx=class extends Ft{constructor(e){super(e)}},Bp=[0,Ze,$e,-1,fe],kf=[0,Ze,$e,ie];Tx.prototype.h=gl([0,Ze,Op,[0,Ze],Dp,Bf,Bp,kf]);var Ex=class extends Ft{constructor(e){super(e)}},fA=$i(456383383,Ex);cn[456383383]=[0,Ze,mx];var Cx=class extends Ft{constructor(e){super(e)}},pA=$i(476348187,Cx);cn[476348187]=[0,Ze,sA];var Rx=class extends Ft{constructor(e){super(e)}},n1=class extends Ft{constructor(e){super(e)}},Ix=[0,Xt,-1],mA=$i(458105876,class extends Ft{constructor(e){super(e)}h(){var e=this.B,t=0|e[qt],n=Pn(this,t);return e=(function(i,s,r,a){var o=n1;!a&&Ga(i)&&(r=0|(s=i.B)[qt]);var l=Hi(s,2);if(i=!1,l==null){if(a)return Ng();l=[]}else if(l.constructor===xs){if(!(2&l.N)||a)return l;l=l.fa()}else Array.isArray(l)?i=!!(2&l[qt]):l=[];if(a){if(!l.length)return Ng();i||(i=!0,Oa(l))}else i&&(i=!1,il(l),l=__(l));return!i&&32&r&&ll(l,32),r=en(s,r,2,a=new xs(l,o,JS,void 0)),i||$s(s,r),a})(this,e,t,n),!n&&n1&&(e.Fa=!0),e}});cn[458105876]=[0,Ix,Pw,[!0,Oe,[0,At,-1,on]],[0,Wa,ie,Xt],ie];var kp=class extends Ft{constructor(e){super(e)}},Px=$i(458105758,kp);cn[458105758]=[0,Ze,At,Ix];var gA=class extends Ft{constructor(e){super(e)}},_A=class extends Ft{constructor(e){super(e)}},xA=class extends Ft{constructor(e){super(e)}},vA=Lp([0,Ue,[0,Ph,Ue,[0,J_,-1],Hs]]),bf=class extends Ft{constructor(e){super(e)}},i1=[0,J_,-1,Hs],yA=class extends Ft{constructor(e){super(e)}},Lx=class extends Ft{constructor(e){super(e)}},zf=[1,2];Lx.prototype.h=gl([0,zf,ye,i1,ye,[0,Ue,i1]]);var Nx=class extends Ft{constructor(e){super(e)}},bA=$i(443442058,Nx);cn[443442058]=[0,Ze,At,fe,$e,on,-1,ie,$e],cn[514774813]=Bp;var Dx=class extends Ft{constructor(e){super(e)}},MA=$i(516587230,Dx);function Gf(e,t){return t=t?t.clone():new Np,e.displayNamesLocale!==void 0?ce(t,1,ps(e.displayNamesLocale)):e.displayNamesLocale===void 0&&ce(t,1),e.maxResults!==void 0?Wi(t,2,e.maxResults):"maxResults"in e&&ce(t,2),e.scoreThreshold!==void 0?Qt(t,3,e.scoreThreshold):"scoreThreshold"in e&&ce(t,3),e.categoryAllowlist!==void 0?Vh(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&ce(t,4),e.categoryDenylist!==void 0?Vh(t,5,e.categoryDenylist):"categoryDenylist"in e&&ce(t,5),t}function Ux(e){var t=Number(e);return Number.isSafeInteger(t)?t:String(e)}function zp(e,t=-1,n=""){return{categories:e.map(i=>({index:di(i,1)??0??-1,score:In(i,2)??0,categoryName:bn(ke(i,3))??""??"",displayName:bn(ke(i,4))??""??""})),headIndex:t,headName:n}}function SA(e){var t={classifications:Ir(e,Jw,1).map(n=>zp(Ee(n,ux,4)?.h()??[],di(n,2)??0,bn(ke(n,3))??""))};return(function(n){return n==null?n:typeof n=="bigint"?(Ef(n)?n=Number(n):(n=yr(64,n),n=Ef(n)?Number(n):String(n)),n):ka(n)?typeof n=="number"?ap(n):kh(n):void 0})(ke(e,2,void 0,zh))!=null&&(t.timestampMs=Ux(ke(e,2,void 0,zh)??d_)),t}function Fx(e){var t=xr(e,3,Jn),n=xr(e,2,Cr),i=xr(e,1,bn),s=xr(e,9,bn),r={categories:[],keypoints:[]};for(let a=0;a<t.length;a++)r.categories.push({score:t[a],index:n[a]??-1,categoryName:i[a]??"",displayName:s[a]??""});if((t=Ee(e,yf,4)?.l())&&(r.boundingBox={originX:di(t,1,Gs)??0,originY:di(t,2,Gs)??0,width:di(t,3,Gs)??0,height:di(t,4,Gs)??0,angle:0}),Ee(e,yf,4)?.h().length)for(let a of Ee(e,yf,4).h())r.keypoints.push({x:ke(a,1,Gs,Jn)??0,y:ke(a,2,Gs,Jn)??0,score:ke(a,4,Gs,Jn)??0,label:bn(ke(a,3,Gs))??""});return r}function xl(e){var t=[];for(let n of Ir(e,Zw,1))e={x:In(n,1)??0,y:In(n,2)??0,z:In(n,3)??0,visibility:In(n,4)??0},ke(n,5,void 0,Jn)!=null&&(e.presence=In(n,5)??0),t.push(e);return t}function Sa(e){var t=[];for(let n of Ir(e,Yw,1))e={x:In(n,1)??0,y:In(n,2)??0,z:In(n,3)??0,visibility:In(n,4)??0},ke(n,5,void 0,Jn)!=null&&(e.presence=In(n,5)??0),t.push(e);return t}function s1(e){return Array.from(e,t=>t>127?t-256:t)}function r1(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);var n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}function _r(e,t,n){return n=`wasm${n?"_module":""}_internal`,Promise.resolve({wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`})}cn[516587230]=[0,Ze,Bp,kf,$e],cn[518928384]=kf;var us=class{};function a1(e){return ce(new Vf,1,gs(e))}us.forVisionTasks=function(e,t=!1){return _r("vision",e??gr``,t)},us.forLiteRtLmTextTasks=function(e,t=!1){return _r("litertlm_text",e??gr``,t)},us.forTextTasks=function(e,t=!1){return _r("text",e??gr``,t)},us.forRetrievalTasks=function(e,t=!1){return _r("retrieval",e??gr``,t)},us.forGenAiTasks=function(e,t=!1){return _r("genai",e??gr``,t)},us.forDecisionTasks=function(e,t=!1){return _r("decision",e??gr``,t)},us.forAudioTasks=function(e,t=!1){return _r("audio",e??gr``,t)};var Vf=class extends Ft{constructor(e){super(e)}},wA=class extends Ft{constructor(e){super(e)}},o1=[0,Xt,2,Zh,-2,Oe,Ue,[0,Xt,Oe]],AA=class extends Ft{constructor(e){super(e)}},TA=class extends Ft{constructor(e){super(e)}};function Hf(e,t){return ce(e,1,gs(t))}function Wf(e,t){return ce(e,2,gs(t))}var Xf=class extends Ft{constructor(e){super(e)}},Jh=[3,4,5,6,7],EA=class extends Ft{constructor(e){super(e)}},Ox=class extends Ft{constructor(e){super(e)}};Ox.prototype.h=gl([0,[0,Xt,At,-3,Xt],[0,Jh,Xt,-1,ye,[0,Xt,At,Zh],ye,o1,ye,[0,1,o1],ye,[0,Xt],ye,[0,Xt,At,Zh]]]);var CA=class{constructor(){this.h=typeof AbortController<"u"}async send(e,t,n){var i=this.h?new AbortController:void 0,s=i&&e.la>0?setTimeout(()=>{i.abort()},e.la):void 0;try{let r=await fetch(e.url,{method:e.bb,headers:{...e.ab},...e.body&&{body:e.body},...e.withCredentials&&{credentials:"include"},signal:e.la&&i?i.signal:null});r.ok?t?.(await r.text()):n?.(r.status)}catch(r){r?.name==="AbortError"?n?.(408):n?.(0)}finally{clearTimeout(s)}}},RA=class extends Ft{constructor(e){super(e,37)}},l1=[-4,{},kw,Xt,Bw],c1=[0,At,Xt,1,At,-1,Xt,1,Xt,1,Oe],h1=[0,Xt,At,-2],u1=[0,At,Xt],d1=[0,At,Xt],f1=[0,ie,-3],p1=[0,Xt,At,-1,Oe,fe,-1,At,-5,Ue,[0,At,-4],-1,ie,[0,ie,-3],Xt],IA=class extends Ft{constructor(e){super(e,19)}},PA=Lp([-19,{},[0,Xt,1,[0,At,-6,Oe,fe,At,-1,Oe],1,[0,At,1,At,-5],At,-1,[0,Xt,At,-8],[0,At,-3],[0,At,Xt,At,-2],[0,At,-1,Xt,At,-1,Xt,At,-1,[0,Ue,[0,At,-1],ie,At,-5],[0,Xt,ie,fe,-2]],Oe,[0,At,-3,Oe,fe,At,-1],[0,Xt,At,-1],[0,At,-9],[0,At,-6,Xt,At,1,At,ie,Xt,-1,ie,At,-2,Xt,At,Xt,At,fe,-1],1,[0,Xt],1,[0,At,-4],1,c1,[0,[1,2,3,4,5,6],ye,c1,ye,u1,ye,d1,ye,[0,Xt],ye,p1,ye,h1],u1,d1,p1,[0,[0,Xt,At,-1,Oe,fe,-1,At,-4,Ue,[0,At,-4],-1,1,f1],[0,Xt,At,-1,Oe,fe,-1,At,-4,f1]],h1,[0,At,[0,fe,-3,Xt],Xt,-2,[0,fe,-1],ie],4,[0,At,Xt,At,-1,Oe,Xt,At,-1,Xt,fe,-1]],Xt,Ue,[-37,{},Ko,At,Ue,[0,At,-1],ba,1,ba,[0,on,-1,Xg,Nw,-1],At,[0,fe,At,-1],ie,fe,Oe,At,-1,Fw,Ow,Ko,ba,Xt,Xg,Oe,-1,[0,Xt,-1],At,ie,At,Wa,At,-1,Wg,1,Wg,l1,ie,[0,Xt,[0,$e,fe,-2],[0,$e]],[0,Xt,Oe]],Ko,Q_,At,-1,Ko,Xt,-1,[0,ie,-1,Xt,ie],[0,Oe,-1,At],[0,Ko,ie,Oe],Oe,1,tx,1,l1]),LA=class{constructor(e){this.i=[],this.o=new CA,this.l=e??"",this.h=setInterval(()=>{this.flush()},6e4)}close(){this.h!==void 0&&(clearInterval(this.h),this.h=void 0),this.flush()}flush(e,t){if(this.error)t?.("net-send-failed");else if(this.i.length===0)e?.();else{var n=this.i;this.i=[],n=(function(i){var s=new IA;return Lf(s=ce(s,2,gs(1786)),3,i)})(n),n=PA(n),this.o.send({url:"https://odml.pa.googleapis.com/v1/log",bb:"POST",la:1e4,body:n,gb:2,ab:{"Content-Type":"application/x-protobuf","x-goog-api-key":this.l},withCredentials:!1},()=>{e?.()},i=>{this.error=Error(`Logging failed with HTTP error: ${i}`),this.i=[],this.h!==void 0&&(clearInterval(this.h),this.h=void 0),t?.("net-send-failed",i)})}}},Qh=class{constructor(){this.ba=this.V=this.Y=this.S=this.W=this.U=this.R=0}};function qf(e,t){var n=new Ox;n=jt(n,0,1,e.C),n=jt(n,0,2,t),t=ce(t=new RA,6,nu(n=n.h(),!1)),(e=e.m).error||e.i.push(t)}function m1(e,t){var n={R:t.R-e.l.R,U:t.U-e.l.U,W:t.W-e.l.W,S:t.S-e.l.S,Y:t.Y-e.l.Y,V:t.V,ba:t.ba},i=Wf(Hf(new Xf,e.D),1);n=Bx(e,n),qf(e,i=wi(i,4,Jh,n)),e.l=t}function Bx(e,t){var n=new wA;return e=Ch(e=_f(e=ce(n,1,gs(e.F)),7,t.S),5,t.V),e=Ch(e,6,t.ba),t.W>0&&Ch(e,4,t.Y/t.W),t.R!==0&&(n=_f(n=a1(3),2,t.R),rl(e,8,Vf,n)),t.U!==0&&(t=_f(n=a1(4),2,t.U),rl(e,8,Vf,t)),e}var NA=class{constructor(e,t,n){this.v=performance.now(),this.o=performance.now(),this.i=new Map,this.u=0,this.h=new Qh,this.l=new Qh,this.m=new LA(n),this.D=(function(i){switch(i){case"AudioClassifier":return 4;case"AudioEmbedder":return 5;case"TextClassifier":return 6;case"TextEmbedder":return 7;case"GestureRecognizer":return 8;case"HandDetector":return 9;case"HandLandmarker":return 10;case"ImageClassifier":return 11;case"ImageEmbedder":return 12;case"ImageSegmenter":return 13;case"ObjectDetector":return 14;case"FaceDetector":return 15;case"FaceLandmarker":return 16;case"InteractiveSegmenter":case"InteractiveSegmenterLegacy":return 18;case"HolisticLandmarker":return 20;case"LlmInference":return 21;case"LanguageDetector":return 22;case"PoseLandmarker":return 23;case"UniversalEmbedder":return 28;case"SemanticRetriever":return 29;case"DecisionMaker":return 30;case"TextSummarizer":return 26;case"TextProofreader":return 27;case"AudioTranscriber":return 31;case"TextToSpeech":return 32;default:return 0}})(e),this.F=(function(i){switch(i){case"IMAGE":return 11;case"VIDEO":return 12;case"LIVE_STREAM":return 13;case"AUDIO_CLIPS":return 14;case"AUDIO_STREAM":return 15;default:return 10}})(t),e=new EA,typeof navigator>"u"?t=0:(t=navigator.userAgent,t=/Android/i.test(t)?1:/iPhone|iPad|iPod/i.test(t)?2:/Windows/i.test(t)?5:/Macintosh/i.test(t)?4:/Linux/i.test(t)?3:0),e=ce(e,1,gs(t)),e=ce(e,2,ps("")),e=ce(e,3,ps("")),e=ce(e,4,ps("1.2.3")),e=ce(e,5,ps("")),this.C=ce(e,6,gs((function(){var i=globalThis.__HOST_ENVIRONMENT__;if(typeof i=="string")switch(i){case"ANDROID":return 1;case"IOS":return 2;case"PYTHON":return 3;case"WEB":break;case"FLUTTER":return 5;case"FLUTTER_WEB":return 6;default:return 0}return 4})()))}ya(){var e=new TA;e=Ch(e=ce(e,1,gs(this.F)),3,performance.now()-this.v),qf(this,e=wi(Wf(Hf(new Xf,this.D),0),3,Jh,e)),this.o=performance.now()}za(e){var t=this.i.get(e);if(t!==void 0&&(this.i.delete(e),e=performance.now()-t,++this.h.W,this.h.Y+=e,this.h.V=Math.max(this.h.V,e),this.u=Math.max(this.u,e),performance.now()>this.o+3e4)){for(let[n,i]of this.i.entries())e=n,i<t&&(this.h.S++,this.i.delete(e));t={...this.h,ba:performance.now()-this.o},this.h.V=0,this.o=performance.now(),m1(this,t)}}xa(){var e={...this.h,S:this.h.S+this.i.size,V:this.u,ba:performance.now()-this.v};m1(this,e);var t=new AA;t=jt(t,0,2,e=Bx(this,e)),qf(this,t=wi(e=Wf(Hf(new Xf,this.D),2),5,Jh,t))}close(){var e=this.m;typeof e.close=="function"?e.close():e.flush()}};function Gp(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function g1(e){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise((n,i)=>{t.addEventListener("load",()=>{n()},!1),t.addEventListener("error",s=>{i(s)},!1),document.body.appendChild(t)})}try{importScripts(e.toString())}catch(t){if(!(t instanceof TypeError))throw t;{let n=self.import;n?await n(e.toString()):await import(e.toString())}}}function Vp(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function Kt(e,t,n){e.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.j.stringToNewUTF8(t)),e.j._free(t)}function kx(e,t,n){if(!e.j.canvas)throw Error("No OpenGL canvas configured.");if(n?e.j._bindTextureToStream(n):e.j._bindTextureToCanvas(),!(n=e.j.canvas.getContext("webgl2")||e.j.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.j.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.j.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);var[i,s]=Vp(t);return!e.l||i===e.j.canvas.width&&s===e.j.canvas.height||(e.j.canvas.width=i,e.j.canvas.height=s),[i,s]}function _1(e,t,n){e.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");var i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.j.stringToNewUTF8(t[s]);t=e.j._malloc(4*i.length),e.j.HEAPU32.set(i,t>>2),n(t);for(let s of i)e.j._free(s);e.j._free(t)}function ki(e,t,n){e.j.simpleListeners=e.j.simpleListeners||{},e.j.simpleListeners[t]=n}function Vs(e,t,n){var i=[];e.j.simpleListeners=e.j.simpleListeners||{},e.j.simpleListeners[t]=(s,r,a)=>{r?(n(i,a),i=[]):i.push(s)}}var zx=class{constructor(e,t){this.l=!0,this.j=e,this.h=null,this.i=0,this.o=typeof this.j._addIntToInputStream=="function",t!==void 0?this.j.canvas=t:Gp()?this.j.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.j.canvas=document.createElement("canvas"))}async initializeGraph(e){var t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){var n=e.length,i=this.j._malloc(n);this.j.HEAPU8.set(e,i),t?this.j._changeBinaryGraph(n,i):this.j._changeTextGraph(n,i),this.j._free(i)}configureAudio(e,t,n,i,s){this.j._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Kt(this,i||"input_audio",r=>{Kt(this,s=s||"audio_header",a=>{this.j._configureAudio(r,a,e,t??0,n)})})}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.j._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.j.gpuOriginForWebTexturesIsBottomLeft=e}ka(e){ki(this,"__graph_config__",t=>{e(t)}),Kt(this,"__graph_config__",t=>{this.j._getGraphConfig(t,void 0)}),delete this.j.simpleListeners.__graph_config__}attachErrorListener(e){this.j.errorListener=e}attachEmptyPacketListener(e,t){this.j.emptyPacketListeners=this.j.emptyPacketListeners||{},this.j.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){var r=4*e.length;this.i!==r&&(this.h&&this.j._free(this.h),this.h=this.j._malloc(r),this.i=r),this.j.HEAPF32.set(e,this.h/4),Kt(this,i,a=>{this.j._addAudioToInputStream(this.h,t,n,a,s)})}addGpuBufferToStream(e,t,n){Kt(this,t,i=>{var[s,r]=kx(this,e,i);this.j._addBoundTextureToStream(i,s,r,n)})}addBoolToStream(e,t,n){Kt(this,t,i=>{this.j._addBoolToInputStream(e,i,n)})}addDoubleToStream(e,t,n){Kt(this,t,i=>{this.j._addDoubleToInputStream(e,i,n)})}addFloatToStream(e,t,n){Kt(this,t,i=>{this.j._addFloatToInputStream(e,i,n)})}addIntToStream(e,t,n){Kt(this,t,i=>{this.j._addIntToInputStream(e,i,n)})}addUintToStream(e,t,n){Kt(this,t,i=>{this.j._addUintToInputStream(e,i,n)})}addStringToStream(e,t,n){Kt(this,t,i=>{Kt(this,e,s=>{this.j._addStringToInputStream(s,i,n)})})}addStringRecordToStream(e,t,n){Kt(this,t,i=>{_1(this,Object.keys(e),s=>{_1(this,Object.values(e),r=>{this.j._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)})})})}addProtoToStream(e,t,n,i){Kt(this,n,s=>{Kt(this,t,r=>{var a=this.j._malloc(e.length);this.j.HEAPU8.set(e,a),this.j._addProtoToInputStream(a,e.length,r,s,i),this.j._free(a)})})}addEmptyPacketToStream(e,t){Kt(this,e,n=>{this.j._addEmptyPacketToInputStream(n,t)})}addBoolVectorToStream(e,t,n){Kt(this,t,i=>{var s=this.j._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of e)this.j._addBoolVectorEntry(s,r);this.j._addBoolVectorToInputStream(s,i,n)})}addDoubleVectorToStream(e,t,n){Kt(this,t,i=>{var s=this.j._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of e)this.j._addDoubleVectorEntry(s,r);this.j._addDoubleVectorToInputStream(s,i,n)})}addFloatVectorToStream(e,t,n){Kt(this,t,i=>{var s=this.j._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of e)this.j._addFloatVectorEntry(s,r);this.j._addFloatVectorToInputStream(s,i,n)})}addIntVectorToStream(e,t,n){Kt(this,t,i=>{var s=this.j._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of e)this.j._addIntVectorEntry(s,r);this.j._addIntVectorToInputStream(s,i,n)})}addUintVectorToStream(e,t,n){Kt(this,t,i=>{var s=this.j._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of e)this.j._addUintVectorEntry(s,r);this.j._addUintVectorToInputStream(s,i,n)})}addStringVectorToStream(e,t,n){Kt(this,t,i=>{var s=this.j._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of e)Kt(this,r,a=>{this.j._addStringVectorEntry(s,a)});this.j._addStringVectorToInputStream(s,i,n)})}addBoolToInputSidePacket(e,t){Kt(this,t,n=>{this.j._addBoolToInputSidePacket(e,n)})}addDoubleToInputSidePacket(e,t){Kt(this,t,n=>{this.j._addDoubleToInputSidePacket(e,n)})}addFloatToInputSidePacket(e,t){Kt(this,t,n=>{this.j._addFloatToInputSidePacket(e,n)})}addIntToInputSidePacket(e,t){Kt(this,t,n=>{this.j._addIntToInputSidePacket(e,n)})}addUintToInputSidePacket(e,t){Kt(this,t,n=>{this.j._addUintToInputSidePacket(e,n)})}addStringToInputSidePacket(e,t){Kt(this,t,n=>{Kt(this,e,i=>{this.j._addStringToInputSidePacket(i,n)})})}addProtoToInputSidePacket(e,t,n){Kt(this,n,i=>{Kt(this,t,s=>{var r=this.j._malloc(e.length);this.j.HEAPU8.set(e,r),this.j._addProtoToInputSidePacket(r,e.length,s,i),this.j._free(r)})})}addBoolVectorToInputSidePacket(e,t){Kt(this,t,n=>{var i=this.j._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of e)this.j._addBoolVectorEntry(i,s);this.j._addBoolVectorToInputSidePacket(i,n)})}addDoubleVectorToInputSidePacket(e,t){Kt(this,t,n=>{var i=this.j._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of e)this.j._addDoubleVectorEntry(i,s);this.j._addDoubleVectorToInputSidePacket(i,n)})}addFloatVectorToInputSidePacket(e,t){Kt(this,t,n=>{var i=this.j._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of e)this.j._addFloatVectorEntry(i,s);this.j._addFloatVectorToInputSidePacket(i,n)})}addIntVectorToInputSidePacket(e,t){Kt(this,t,n=>{var i=this.j._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of e)this.j._addIntVectorEntry(i,s);this.j._addIntVectorToInputSidePacket(i,n)})}addUintVectorToInputSidePacket(e,t){Kt(this,t,n=>{var i=this.j._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of e)this.j._addUintVectorEntry(i,s);this.j._addUintVectorToInputSidePacket(i,n)})}addStringVectorToInputSidePacket(e,t){Kt(this,t,n=>{var i=this.j._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of e)Kt(this,s,r=>{this.j._addStringVectorEntry(i,r)});this.j._addStringVectorToInputSidePacket(i,n)})}attachBoolListener(e,t){ki(this,e,t),Kt(this,e,n=>{this.j._attachBoolListener(n)})}attachBoolVectorListener(e,t){Vs(this,e,t),Kt(this,e,n=>{this.j._attachBoolVectorListener(n)})}attachIntListener(e,t){ki(this,e,t),Kt(this,e,n=>{this.j._attachIntListener(n)})}attachIntVectorListener(e,t){Vs(this,e,t),Kt(this,e,n=>{this.j._attachIntVectorListener(n)})}attachUintListener(e,t){ki(this,e,t),Kt(this,e,n=>{this.j._attachUintListener(n)})}attachUintVectorListener(e,t){Vs(this,e,t),Kt(this,e,n=>{this.j._attachUintVectorListener(n)})}attachDoubleListener(e,t){ki(this,e,t),Kt(this,e,n=>{this.j._attachDoubleListener(n)})}attachDoubleVectorListener(e,t){Vs(this,e,t),Kt(this,e,n=>{this.j._attachDoubleVectorListener(n)})}attachFloatListener(e,t){ki(this,e,t),Kt(this,e,n=>{this.j._attachFloatListener(n)})}attachFloatVectorListener(e,t){Vs(this,e,t),Kt(this,e,n=>{this.j._attachFloatVectorListener(n)})}attachStringListener(e,t){ki(this,e,t),Kt(this,e,n=>{this.j._attachStringListener(n)})}attachStringVectorListener(e,t){Vs(this,e,t),Kt(this,e,n=>{this.j._attachStringVectorListener(n)})}attachProtoListener(e,t,n){ki(this,e,t),Kt(this,e,i=>{this.j._attachProtoListener(i,n||!1)})}attachProtoVectorListener(e,t,n){Vs(this,e,t),Kt(this,e,i=>{this.j._attachProtoVectorListener(i,n||!1)})}attachAudioListener(e,t,n){this.j._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),ki(this,e,(i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)}),Kt(this,e,i=>{this.j._attachAudioListener(i,n||!1)})}finishProcessing(){this.j._waitUntilIdle()}closeGraph(){this.j._closeGraph(),this.j.simpleListeners=void 0,this.j.emptyPacketListeners=void 0}};function Gx(e){return class extends e{get pa(){return this.j}Sa(){if(typeof this.pa._mediapipeLoggerGetEncodedApiKey=="function"){let t=this.pa._mediapipeLoggerGetEncodedApiKey();return this.pa._decodeBase64(t)}}}}function Vx(e){return class extends e{Za(){this.j._registerModelResourcesGraphService()}}}var DA=Gx(Vx(zx)),UA=class extends DA{};async function FA(e,t,n,i){return e=await(async(s,r,a,o,l)=>{if(r&&await g1(r),!self.ModuleFactory||a&&(await g1(a),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,o)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),(function(s,r){r=r.runningMode??"";var a=s.h.Sa();s.o=new NA(s.D(),r,a)})(e,i),await e.A(i),e}async function Nh(e,t,n,i){return FA(e,t,n,i)}function Mf(e,t,n){try{e.h.j.FS_unlink(`/${n}`)}catch{}e.h.j.FS_createDataFile("/",n,t,!0,!1,!0),$f(e,`/${n}`)}function $f(e,t){var n=Ee(e.baseOptions,jh,1)||new jh;typeof t=="string"?(ce(n,2,ps(t)),ce(n,1)):t instanceof Uint8Array&&(ce(n,1,nu(t,!1)),ce(n,2)),jt(e.baseOptions,0,1,n)}function x1(e){try{let t=e.L.length;if(t===1)throw Error(e.L[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.L.map(n=>n.message).join(", "))}finally{e.L=[]}}function zt(e,t){e.J=Math.max(e.J,t)}function yu(e,t){e.F=new zn,Qn(e.F,2,"PassThroughCalculator"),ze(e.F,"free_memory"),be(e.F,"free_memory_unused_out"),Xe(t,"free_memory"),pi(t,e.F)}function La(e,t){ze(e.F,t),be(e.F,t+"_unused_out")}function bu(e){e.h.addBoolToStream(!0,"free_memory",e.J)}var tu=class{constructor(e){this.h=e,this.L=[],this.J=0,this.h.setAutoRenderToScreen(!1)}l(e,t=!0,n=!1,i=!1){if(t){let s=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(Ee(this.baseOptions,jh,1)?.h()||Ee(this.baseOptions,jh,1)?.l()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");(function(a,o,l=!1){var c=Ee(a.baseOptions,Kh,3);if(!c){var h=c=new Kh,d=new Kg;wi(h,4,ms,d)}"delegate"in o&&(o.delegate==="GPU"?(o=c,h=new ix,wi(o,2,ms,h)):(o=c,h=new Kg,wi(o,4,ms,h))),l&&(l=c.l(),o=c.h()||l?.h()===!0,l=new rx,o?jt(l,0,9,o=new Vw):jt(l,0,8,o=new Gw),wi(c,6,ms,l)),jt(a.baseOptions,0,3,c)})(this,s,i);let r=n?"model.litertlm":"model.dat";if(s.modelAssetPath)return fetch(s.modelAssetPath.toString()).then(a=>{if(a.ok)return a.arrayBuffer();throw Error(`Failed to fetch model: ${s.modelAssetPath} (${a.status})`)}).then(a=>{Mf(this,new Uint8Array(a),r),this.u(),this.M()});if(s.modelAssetBuffer instanceof Uint8Array)n?Mf(this,s.modelAssetBuffer,r):$f(this,s.modelAssetBuffer);else if(s.modelAssetBuffer)return(async function(a){for(var o=[],l=0;;){let{done:c,value:h}=await a.read();if(c)break;o.push(h),l+=h.length}if(o.length===0)return new Uint8Array(0);if(o.length===1)return o[0];a=new Uint8Array(l),l=0;for(let c of o)a.set(c,l),l+=c.length;return a})(s.modelAssetBuffer).then(a=>{n?Mf(this,a,r):$f(this,a),this.u(),this.M()})}return this.u(),this.M(),Promise.resolve()}M(){}ka(){var e;if(this.h.ka(t=>{e=Ww(t)}),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.h.attachErrorListener((n,i)=>{this.L.push(Error(i))}),this.h.Za(),this.h.setGraph(e,t),this.o?.ya(),this.F=void 0,x1(this)}finishProcessing(e){this.h.finishProcessing(),x1(this),this.o&&e!==void 0&&this.o.za(e)}close(){this.F=void 0,this.o?.xa(),this.o?.close(),this.h.closeGraph()}};function Ln(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}tu.prototype.close=tu.prototype.close;var Yf=class{constructor(t,n,i,s){this.h=t,this.i=n,this.o=i,this.l=s}bind(){this.h.bindVertexArray(this.i)}close(){this.h.deleteVertexArray(this.i),this.h.deleteBuffer(this.o),this.h.deleteBuffer(this.l)}};function v1(e,t,n){var i=e.h;if(n=Ln(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.i,n),n}function y1(e,t){var n=e.h,i=Ln(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);var s=Ln(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.G),n.vertexAttribPointer(e.G,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);var r=Ln(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.L),n.vertexAttribPointer(e.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new Yf(n,i,s,r)}function Hp(e,t){if(e.h){if(t!==e.h)throw Error("Cannot change GL context once initialized")}else e.h=t}function vl(e,t,n,i){return Hp(e,t),e.i||(e.o(),e.J()),n?(e.m||(e.m=y1(e,!0)),n=e.m):(e.F||(e.F=y1(e,!1)),n=e.F),t.useProgram(e.i),n.bind(),e.l(),e=i(),n.h.bindVertexArray(null),e}function Xs(e,t,n){return Hp(e,t),e=Ln(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function Mu(e,t,n){Hp(e,t),e.D||(e.D=Ln(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.D),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function Wp(e){e.h?.bindFramebuffer(e.h.FRAMEBUFFER,null)}var Lr=class{C(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}o(){var e=this.h;if(this.i=Ln(e.createProgram(),"Failed to create WebGL program"),this.ea=v1(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.aa=v1(this,this.C(),e.FRAGMENT_SHADER),e.linkProgram(this.i),!e.getProgramParameter(this.i,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.i)}`);this.G=e.getAttribLocation(this.i,"aVertex"),this.L=e.getAttribLocation(this.i,"aTex")}J(){}l(){}close(){if(this.i){let e=this.h;e.deleteProgram(this.i),e.deleteShader(this.ea),e.deleteShader(this.aa)}this.D&&this.h.deleteFramebuffer(this.D),this.F&&this.F.close(),this.m&&this.m.close()}},OA=class extends Lr{C(){return`
  precision mediump float;
  uniform sampler2D backgroundTexture;
  uniform sampler2D maskTexture;
  uniform sampler2D colorMappingTexture;
  varying vec2 vTex;
  void main() {
    vec4 backgroundColor = texture2D(backgroundTexture, vTex);
    float category = texture2D(maskTexture, vTex).r;
    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));
    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);
  }
 `}J(){var e=this.h;e.activeTexture(e.TEXTURE1),this.v=Xs(this,e,e.LINEAR),e.activeTexture(e.TEXTURE2),this.u=Xs(this,e,e.NEAREST)}o(){super.o();var e=this.h;this.P=Ln(e.getUniformLocation(this.i,"backgroundTexture"),"Uniform location"),this.Z=Ln(e.getUniformLocation(this.i,"colorMappingTexture"),"Uniform location"),this.M=Ln(e.getUniformLocation(this.i,"maskTexture"),"Uniform location")}l(){super.l();var e=this.h;e.uniform1i(this.M,0),e.uniform1i(this.P,1),e.uniform1i(this.Z,2)}close(){this.v&&this.h.deleteTexture(this.v),this.u&&this.h.deleteTexture(this.u),super.close()}},BA=class extends Lr{C(){return`
  precision mediump float;
  uniform sampler2D maskTexture;
  uniform sampler2D defaultTexture;
  uniform sampler2D overlayTexture;
  varying vec2 vTex;
  void main() {
    float confidence = texture2D(maskTexture, vTex).r;
    vec4 defaultColor = texture2D(defaultTexture, vTex);
    vec4 overlayColor = texture2D(overlayTexture, vTex);
    // Apply the alpha from the overlay and merge in the default color
    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);
    gl_FragColor = mix(defaultColor, overlayColor, confidence);
  }
 `}J(){var e=this.h;e.activeTexture(e.TEXTURE1),this.u=Xs(this,e),e.activeTexture(e.TEXTURE2),this.v=Xs(this,e)}o(){super.o();var e=this.h;this.M=Ln(e.getUniformLocation(this.i,"defaultTexture"),"Uniform location"),this.P=Ln(e.getUniformLocation(this.i,"overlayTexture"),"Uniform location"),this.K=Ln(e.getUniformLocation(this.i,"maskTexture"),"Uniform location")}l(){super.l();var e=this.h;e.uniform1i(this.K,0),e.uniform1i(this.M,1),e.uniform1i(this.P,2)}close(){this.u&&this.h.deleteTexture(this.u),this.v&&this.h.deleteTexture(this.v),super.close()}};function fs(e,t){switch(t){case 0:return e.h.find(n=>n instanceof Uint8Array);case 1:return e.h.find(n=>n instanceof Float32Array);case 2:return e.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${t}`)}}function Zf(e){var t=fs(e,1);if(!t){if(t=fs(e,0))t=new Float32Array(t).map(i=>i/255);else{t=new Float32Array(e.width*e.height);let i=Na(e);var n=Xp(e);if(Mu(n,i,Hx(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.h.push(t)}return t}function Hx(e){var t=fs(e,2);if(!t){let n=Na(e);t=Xx(e);let i=Zf(e),s=Wx(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),Kf(e)}return t}function Na(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.i||(e.i=Ln(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.i}function Wx(e){if(e=Na(e),!Th)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))Th=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Th=e.R16F}return Th}function Xp(e){return e.l||(e.l=new Lr),e.l}function Xx(e){var t=Na(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);var n=fs(e,2);return n||(n=Xs(Xp(e),t,e.o?t.LINEAR:t.NEAREST),e.h.push(n),e.u=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Kf(e){e.i.bindTexture(e.i.TEXTURE_2D,null)}var Th,tn=class{constructor(e,t,n,i,s,r,a){this.h=e,this.o=t,this.u=n,this.canvas=i,this.l=s,this.width=r,this.height=a,this.u&&--b1===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Ua(){return!!fs(this,0)}ua(){return!!fs(this,1)}X(){return!!fs(this,2)}ta(){return(t=fs(e=this,0))||(t=Zf(e),t=new Uint8Array(t.map(n=>Math.round(255*n))),e.h.push(t)),t;var e,t}sa(){return Zf(this)}T(){return Hx(this)}clone(){var e=[];for(let t of this.h){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let i=Na(this),s=Xp(this);i.activeTexture(i.TEXTURE1),n=Xs(s,i,this.o?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=Wx(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Mu(s,i,n),vl(s,i,!1,()=>{Xx(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Kf(this)}),Wp(s),Kf(this)}}e.push(n)}return new tn(e,this.o,this.X(),this.canvas,this.l,this.width,this.height)}close(){this.u&&Na(this).deleteTexture(fs(this,2)),b1=-1}};tn.prototype.close=tn.prototype.close,tn.prototype.clone=tn.prototype.clone,tn.prototype.getAsWebGLTexture=tn.prototype.T,tn.prototype.getAsFloat32Array=tn.prototype.sa,tn.prototype.getAsUint8Array=tn.prototype.ta,tn.prototype.hasWebGLTexture=tn.prototype.X,tn.prototype.hasFloat32Array=tn.prototype.ua,tn.prototype.hasUint8Array=tn.prototype.Ua;var b1=250,kA={color:"white",lineWidth:4,radius:6};function Sf(e){return{...kA,fillColor:(e=e||{}).color,...e}}function hs(e,t){return e instanceof Function?e(t):e}function M1(e,t,n){return Math.max(Math.min(t,n),Math.min(Math.max(t,n),e))}function jo(e){if(!e.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return e.l}function ol(e){if(!e.u)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return e.u}function S1(e,t,n){if(t.X())n(t.T());else{let i=t.ua()?t.sa():t.ta();e.o=e.o??new Lr;let s=ol(e);n((e=new tn([i],t.o,!1,s.canvas,e.o,t.width,t.height)).T()),e.close()}}function w1(e,t,n,i){var s=(function(o){return o.h||(o.h=new OA),o.h})(e),r=ol(e),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;vl(s,r,!0,()=>{(function(l,c,h,d){var u=l.h;if(u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,c),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,l.v),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,h),l.K&&(function(f,p){if(f!==p)return!1;f=f.entries(),p=p.entries();for(let[x,g]of f){f=x;let m=g,S=p.next();if(S.done)return!1;let[w,v]=S.value;if(f!==w||m[0]!==v[0]||m[1]!==v[1]||m[2]!==v[2]||m[3]!==v[3])return!1}return!!p.next().done})(l.K,d))u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.u);else{l.K=d;let f=Array(1024).fill(0);d.forEach((p,x)=>{if(p.length!==4)throw Error(`Color at index ${x} is not a four-channel value.`);f[4*x]=p[0],f[4*x+1]=p[1],f[4*x+2]=p[2],f[4*x+3]=p[3]}),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.u),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,256,1,0,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(f))}})(s,t,a,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);var o=s.h;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)})}function A1(e,t,n,i){var s=ol(e),r=(function(l){return l.i||(l.i=new BA),l.i})(e),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,o=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;vl(r,s,!0,()=>{var l=r.h;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,t),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,r.u),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,r.v),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(l=r.h).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)})}var Un=class{constructor(e,t){typeof CanvasRenderingContext2D<"u"&&e instanceof CanvasRenderingContext2D||e instanceof OffscreenCanvasRenderingContext2D?(this.l=e,this.u=t):this.u=e}Ma(e,t){if(e){var n=jo(this);t=Sf(t),n.save();var i=n.canvas,s=0;for(let r of e)n.fillStyle=hs(t.fillColor,{index:s,from:r}),n.strokeStyle=hs(t.color,{index:s,from:r}),n.lineWidth=hs(t.lineWidth,{index:s,from:r}),(e=new Path2D).arc(r.x*i.width,r.y*i.height,hs(t.radius,{index:s,from:r}),0,2*Math.PI),n.fill(e),n.stroke(e),++s;n.restore()}}La(e,t,n){if(e&&t){var i=jo(this);n=Sf(n),i.save();var s=i.canvas,r=0;for(let a of t){i.beginPath(),t=e[a.start];let o=e[a.end];t&&o&&(i.strokeStyle=hs(n.color,{index:r,from:t,to:o}),i.lineWidth=hs(n.lineWidth,{index:r,from:t,to:o}),i.moveTo(t.x*s.width,t.y*s.height),i.lineTo(o.x*s.width,o.y*s.height)),++r,i.stroke()}i.restore()}}Ia(e,t){var n=jo(this);t=Sf(t),n.save(),n.beginPath(),n.lineWidth=hs(t.lineWidth,{}),n.strokeStyle=hs(t.color,{}),n.fillStyle=hs(t.fillColor,{}),n.moveTo(e.originX,e.originY),n.lineTo(e.originX+e.width,e.originY),n.lineTo(e.originX+e.width,e.originY+e.height),n.lineTo(e.originX,e.originY+e.height),n.lineTo(e.originX,e.originY),n.stroke(),n.fill(),n.restore()}Ja(e,t,n=[0,0,0,255]){this.l?(function(i,s,r,a){var o=ol(i);S1(i,s,l=>{w1(i,l,r,a),(l=jo(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,e,n,t):w1(this,e.T(),n,t)}Ka(e,t,n){this.l?(function(i,s,r,a){var o=ol(i);S1(i,s,l=>{A1(i,l,r,a),(l=jo(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,e,t,n):A1(this,e.T(),t,n)}close(){this.h?.close(),this.h=void 0,this.i?.close(),this.i=void 0,this.o?.close(),this.o=void 0}};function zi(e,t){switch(t){case 0:return e.h.find(n=>n instanceof ImageData);case 1:return e.h.find(n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap);case 2:return e.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${t}`)}}function qx(e){var t=zi(e,0);if(!t){t=Da(e);let n=Su(e),i=new Uint8Array(e.width*e.height*4);Mu(n,t,Dh(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,i),Wp(n),t=new ImageData(new Uint8ClampedArray(i.buffer),e.width,e.height),e.h.push(t)}return t}function Dh(e){var t=zi(e,2);if(!t){let n=Da(e);t=Uh(e);let i=zi(e,1)||qx(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),Qo(e)}return t}function Da(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.i||(e.i=Ln(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.i}function Su(e){return e.l||(e.l=new Lr),e.l}function Uh(e){var t=Da(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);var n=zi(e,2);return n||(n=Xs(Su(e),t),e.h.push(n),e.o=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Qo(e){e.i.bindTexture(e.i.TEXTURE_2D,null)}function T1(e){var t=Da(e);return vl(Su(e),t,!0,()=>(function(n,i){var s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();var r=s.width,a=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=a,n})(e,()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return e.canvas.transferToImageBitmap()}))}Un.prototype.close=Un.prototype.close,Un.prototype.drawConfidenceMask=Un.prototype.Ka,Un.prototype.drawCategoryMask=Un.prototype.Ja,Un.prototype.drawBoundingBox=Un.prototype.Ia,Un.prototype.drawConnectors=Un.prototype.La,Un.prototype.drawLandmarks=Un.prototype.Ma,Un.lerp=function(e,t,n,i,s){return M1(i*(1-(e-t)/(n-t))+s*(1-(n-e)/(n-t)),i,s)},Un.clamp=M1;var yn=class{constructor(e,t,n,i,s,r,a){this.h=e,this.u=t,this.o=n,this.canvas=i,this.l=s,this.width=r,this.height=a,(this.u||this.o)&&--E1===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ta(){return!!zi(this,0)}va(){return!!zi(this,1)}X(){return!!zi(this,2)}Qa(){return qx(this)}Pa(){var e=zi(this,1);return e||(Dh(this),Uh(this),e=T1(this),Qo(this),this.h.push(e),this.u=!0),e}T(){return Dh(this)}clone(){var e=[];for(let t of this.h){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let i=Da(this),s=Su(this);i.activeTexture(i.TEXTURE1),n=Xs(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),Mu(s,i,n),vl(s,i,!1,()=>{Uh(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Qo(this)}),Wp(s),Qo(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);Dh(this),Uh(this),n=T1(this),Qo(this)}e.push(n)}return new yn(e,this.va(),this.X(),this.canvas,this.l,this.width,this.height)}close(){this.u&&zi(this,1).close(),this.o&&Da(this).deleteTexture(zi(this,2)),E1=-1}};yn.prototype.close=yn.prototype.close,yn.prototype.clone=yn.prototype.clone,yn.prototype.getAsWebGLTexture=yn.prototype.T,yn.prototype.getAsImageBitmap=yn.prototype.Pa,yn.prototype.getAsImageData=yn.prototype.Qa,yn.prototype.hasWebGLTexture=yn.prototype.X,yn.prototype.hasImageBitmap=yn.prototype.va,yn.prototype.hasImageData=yn.prototype.Ta;var E1=250;function Ei(...e){return e.map(([t,n])=>({start:t,end:n}))}var C1,zA=Vx((C1=Gx(zx),class extends C1{get oa(){return this.j}Da(e,t,n){Kt(this,t,i=>{var[s,r]=kx(this,e,i);this.oa._addBoundTextureAsImageToStream(i,s,r,n)})}ha(e,t){ki(this,e,t),Kt(this,e,n=>{this.oa._attachImageListener(n)})}ia(e,t){Vs(this,e,t),Kt(this,e,n=>{this.oa._attachImageVectorListener(n)})}})),Ci=class extends zA{};async function Ae(e,t,n){return Nh(e,n.canvas??(Gp()?void 0:document.createElement("canvas")),t,n)}function $x(e,t,n,i){if(e.o&&i!==void 0){var s=Ee(e.baseOptions,Kh,3);s?.h()||s?.l()?.h()?(++(s=e.o).h.U,s.i.set(i,performance.now())):(++(s=e.o).h.R,s.i.set(i,performance.now()))}if(e.qa){if(s=new px,n?.regionOfInterest){if(!e.Ca)throw Error("This task doesn't support region-of-interest.");let r=n.regionOfInterest;if(r.left>=r.right||r.top>=r.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(r.left<0||r.top<0||r.right>1||r.bottom>1)throw Error("Expected RectF values to be in [0,1].");Qt(s,1,(r.left+r.right)/2),Qt(s,2,(r.top+r.bottom)/2),Qt(s,4,r.right-r.left),Qt(s,3,r.bottom-r.top)}else Qt(s,1,.5),Qt(s,2,.5),Qt(s,4,1),Qt(s,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Qt(s,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[r,a]=Vp(t);n=In(s,4)*r/a,Qt(s,4,In(s,3)*a/r),Qt(s,3,n)}}e.h.addProtoToStream(s.h(),"mediapipe.NormalizedRect",e.qa,i)}e.h.Da(t,e.Ba,i??performance.now()),e.finishProcessing(i)}function Ri(e,t,n){if(e.K)throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");$x(e,t,n,e.J+1)}function Yi(e,t,n,i){if(!e.K)throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");$x(e,t,n,i)}function Ua(e,t,n,i){var s=t.data,r=t.width,a=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==a)throw Error("Unsupported channel count: "+s.length/a);return e=new tn([s],n,!1,e.h.j.canvas,e.ea,r,t),i?e.clone():e}var ti=class extends tu{constructor(e,t,n,i){super(e),this.h=e,this.Ba=t,this.qa=n,this.Ca=i,this.ea=new Lr,this.K=!1}l(e,t=!0,n=!1,i=!1){if("runningMode"in e){var s=this.K=!!e.runningMode&&e.runningMode!=="IMAGE";ce(this.baseOptions,2,s==null?s:Bh(s))}if(e.canvas!==void 0&&this.h.j.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t,n,i)}close(){this.ea.close(),super.close()}};ti.prototype.close=ti.prototype.close;var ci=class extends ti{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect_in",!1),this.m={detections:[]},jt(e=this.i=new vu,0,1,t=new qe),Qt(this.i,2,.5),Qt(this.i,3,.3)}D(){return"FaceDetector"}get baseOptions(){return Ee(this.i,qe,1)}set baseOptions(e){jt(this.i,0,1,e)}A(e){return"minDetectionConfidence"in e&&Qt(this.i,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&Qt(this.i,3,e.minSuppressionThreshold??.3),this.l(e)}H(e,t){return this.m={detections:[]},Ri(this,e,t),this.m}I(e,t,n){return this.m={detections:[]},Yi(this,e,n,t),this.m}u(){var e=new ni;Xe(e,"image_in"),Xe(e,"norm_rect_in"),Re(e,"detections");var t=new ei;qi(t,aA,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),ze(n,"IMAGE:image_in"),ze(n,"NORM_RECT:norm_rect_in"),be(n,"DETECTIONS:detections"),n.A(t),pi(e,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=fx(r),this.m.detections.push(Fx(i));zt(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{zt(this,i)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};ci.prototype.detectForVideo=ci.prototype.I,ci.prototype.detect=ci.prototype.H,ci.prototype.setOptions=ci.prototype.A,ci.createFromModelPath=async function(e,t){return Ae(ci,e,{baseOptions:{modelAssetPath:t}})},ci.createFromModelBuffer=function(e,t){return Ae(ci,e,{baseOptions:{modelAssetBuffer:t}})},ci.createFromOptions=function(e,t){return Ae(ci,e,t)};var qp=Ei([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),$p=Ei([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Yp=Ei([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),Yx=Ei([474,475],[475,476],[476,477],[477,474]),Zp=Ei([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Kp=Ei([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Zx=Ei([469,470],[470,471],[471,472],[472,469]),jp=Ei([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),Kx=[...qp,...$p,...Yp,...Zp,...Kp,...jp],jx=Ei([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function R1(e){e.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Te=class extends ti{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect",!1),this.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,jt(e=this.i=new xx,0,1,t=new qe),this.C=new _x,jt(this.i,0,3,this.C),this.v=new vu,jt(this.i,0,2,this.v),Wi(this.v,4,1),Qt(this.v,2,.5),Qt(this.C,2,.5),Qt(this.i,4,.5)}D(){return"FaceLandmarker"}get baseOptions(){return Ee(this.i,qe,1)}set baseOptions(e){jt(this.i,0,1,e)}A(e){return"numFaces"in e&&Wi(this.v,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&Qt(this.v,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&Qt(this.i,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&Qt(this.C,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}H(e,t){return R1(this),Ri(this,e,t),this.m}I(e,t,n){return R1(this),Yi(this,e,n,t),this.m}u(){var e=new ni;Xe(e,"image_in"),Xe(e,"norm_rect"),Re(e,"face_landmarks");var t=new ei;qi(t,lA,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),ze(n,"IMAGE:image_in"),ze(n,"NORM_RECT:norm_rect"),be(n,"NORM_LANDMARKS:face_landmarks"),n.A(t),pi(e,n),this.h.attachProtoVectorListener("face_landmarks",(i,s)=>{for(let r of i)i=_l(r),this.m.faceLandmarks.push(xl(i));zt(this,s)}),this.h.attachEmptyPacketListener("face_landmarks",i=>{zt(this,i)}),this.outputFaceBlendshapes&&(Re(e,"blendshapes"),be(n,"BLENDSHAPES:blendshapes"),this.h.attachProtoVectorListener("blendshapes",(i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=xu(r),this.m.faceBlendshapes.push(zp(i.h()??[]));zt(this,s)}),this.h.attachEmptyPacketListener("blendshapes",i=>{zt(this,i)})),this.outputFacialTransformationMatrixes&&(Re(e,"face_geometry"),be(n,"FACE_GEOMETRY:face_geometry"),this.h.attachProtoVectorListener("face_geometry",(i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=Ee(i=oA(r),Kw,2))&&this.m.facialTransformationMatrixes.push({rows:di(i,1)??0??0,columns:di(i,2)??0??0,data:xr(i,3,Jn).slice()??[]});zt(this,s)}),this.h.attachEmptyPacketListener("face_geometry",i=>{zt(this,i)})),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};Te.prototype.detectForVideo=Te.prototype.I,Te.prototype.detect=Te.prototype.H,Te.prototype.setOptions=Te.prototype.A,Te.createFromModelPath=function(e,t){return Ae(Te,e,{baseOptions:{modelAssetPath:t}})},Te.createFromModelBuffer=function(e,t){return Ae(Te,e,{baseOptions:{modelAssetBuffer:t}})},Te.createFromOptions=function(e,t){return Ae(Te,e,t)},Te.FACE_LANDMARKS_LIPS=qp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS",Te.FACE_LANDMARKS_LIPS),Te.FACE_LANDMARKS_LEFT_EYE=$p,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE",Te.FACE_LANDMARKS_LEFT_EYE),Te.FACE_LANDMARKS_LEFT_EYEBROW=Yp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",Te.FACE_LANDMARKS_LEFT_EYEBROW),Te.FACE_LANDMARKS_LEFT_IRIS=Yx,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS",Te.FACE_LANDMARKS_LEFT_IRIS),Te.FACE_LANDMARKS_RIGHT_EYE=Zp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE",Te.FACE_LANDMARKS_RIGHT_EYE),Te.FACE_LANDMARKS_RIGHT_EYEBROW=Kp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",Te.FACE_LANDMARKS_RIGHT_EYEBROW),Te.FACE_LANDMARKS_RIGHT_IRIS=Zx,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS",Te.FACE_LANDMARKS_RIGHT_IRIS),Te.FACE_LANDMARKS_FACE_OVAL=jp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL",Te.FACE_LANDMARKS_FACE_OVAL),Te.FACE_LANDMARKS_CONTOURS=Kx,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS",Te.FACE_LANDMARKS_CONTOURS),Te.FACE_LANDMARKS_TESSELATION=jx,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION",Te.FACE_LANDMARKS_TESSELATION);var Jp=Ei([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function I1(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function P1(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function L1(e,t=!0){var n=[];for(let s of e){var i=xu(s);e=[];for(let r of i.h())i=t&&di(r,1)!=null?di(r,1)??0:-1,e.push({score:In(r,2)??0,index:i,categoryName:bn(ke(r,3))??""??"",displayName:bn(ke(r,4))??""??""});n.push(e)}return n}var Fn=class extends ti{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],jt(e=this.m=new bx,0,1,t=new qe),this.v=new Fp,jt(this.m,0,2,this.v),this.G=new Up,jt(this.v,0,3,this.G),this.C=new yx,jt(this.v,0,2,this.C),this.i=new cA,jt(this.m,0,3,this.i),Qt(this.C,2,.5),Qt(this.v,4,.5),Qt(this.G,2,.5)}D(){return"GestureRecognizer"}get baseOptions(){return Ee(this.m,qe,1)}set baseOptions(e){jt(this.m,0,1,e)}A(e){if(Wi(this.C,3,e.numHands??1),"minHandDetectionConfidence"in e&&Qt(this.C,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Qt(this.v,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Qt(this.G,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new va,n=t,i=Gf(e.cannedGesturesClassifierOptions,Ee(this.i,va,3)?.l());jt(n,0,2,i),jt(this.i,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&Ee(this.i,va,3)?.h();return e.customGesturesClassifierOptions?(jt(n=t=new va,0,2,i=Gf(e.customGesturesClassifierOptions,Ee(this.i,va,4)?.l())),jt(this.i,0,4,t)):e.customGesturesClassifierOptions===void 0&&Ee(this.i,va,4)?.h(),this.l(e)}Xa(e,t){return I1(this),Ri(this,e,t),P1(this)}Ya(e,t,n){return I1(this),Yi(this,e,n,t),P1(this)}u(){var e=new ni;Xe(e,"image_in"),Xe(e,"norm_rect"),Re(e,"hand_gestures"),Re(e,"hand_landmarks"),Re(e,"world_hand_landmarks"),Re(e,"handedness");var t=new ei;qi(t,hA,this.m);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),ze(n,"IMAGE:image_in"),ze(n,"NORM_RECT:norm_rect"),be(n,"HAND_GESTURES:hand_gestures"),be(n,"LANDMARKS:hand_landmarks"),be(n,"WORLD_LANDMARKS:world_hand_landmarks"),be(n,"HANDEDNESS:handedness"),n.A(t),pi(e,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=_l(r),this.landmarks.push(xl(i));zt(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{zt(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=Ma(r),this.worldLandmarks.push(Sa(i));zt(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{zt(this,i)}),this.h.attachProtoVectorListener("hand_gestures",(i,s)=>{this.gestures.push(...L1(i,!1)),zt(this,s)}),this.h.attachEmptyPacketListener("hand_gestures",i=>{zt(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{this.handedness.push(...L1(i)),zt(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{zt(this,i)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};function N1(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}Fn.prototype.recognizeForVideo=Fn.prototype.Ya,Fn.prototype.recognize=Fn.prototype.Xa,Fn.prototype.setOptions=Fn.prototype.A,Fn.createFromModelPath=function(e,t){return Ae(Fn,e,{baseOptions:{modelAssetPath:t}})},Fn.createFromModelBuffer=function(e,t){return Ae(Fn,e,{baseOptions:{modelAssetBuffer:t}})},Fn.createFromOptions=function(e,t){return Ae(Fn,e,t)},Fn.HAND_CONNECTIONS=Jp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS",Fn.HAND_CONNECTIONS);var En=class extends ti{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],jt(e=this.i=new Fp,0,1,t=new qe),this.v=new Up,jt(this.i,0,3,this.v),this.m=new yx,jt(this.i,0,2,this.m),Wi(this.m,3,1),Qt(this.m,2,.5),Qt(this.v,2,.5),Qt(this.i,4,.5)}D(){return"HandLandmarker"}get baseOptions(){return Ee(this.i,qe,1)}set baseOptions(e){jt(this.i,0,1,e)}A(e){return"numHands"in e&&Wi(this.m,3,e.numHands??1),"minHandDetectionConfidence"in e&&Qt(this.m,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Qt(this.i,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Qt(this.v,2,e.minHandPresenceConfidence??.5),this.l(e)}H(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ri(this,e,t),N1(this)}I(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Yi(this,e,n,t),N1(this)}u(){var e=new ni;Xe(e,"image_in"),Xe(e,"norm_rect"),Re(e,"hand_landmarks"),Re(e,"world_hand_landmarks"),Re(e,"handedness");var t=new ei;qi(t,uA,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),ze(n,"IMAGE:image_in"),ze(n,"NORM_RECT:norm_rect"),be(n,"LANDMARKS:hand_landmarks"),be(n,"WORLD_LANDMARKS:world_hand_landmarks"),be(n,"HANDEDNESS:handedness"),n.A(t),pi(e,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=_l(r),this.landmarks.push(xl(i));zt(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{zt(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=Ma(r),this.worldLandmarks.push(Sa(i));zt(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{zt(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{var r=this.handedness,a=r.push,o=[];for(let l of i){i=xu(l);let c=[];for(let h of i.h())c.push({score:In(h,2)??0,index:di(h,1)??0??-1,categoryName:bn(ke(h,3))??""??"",displayName:bn(ke(h,4))??""??""});o.push(c)}a.call(r,...o),zt(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{zt(this,i)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};En.prototype.detectForVideo=En.prototype.I,En.prototype.detect=En.prototype.H,En.prototype.setOptions=En.prototype.A,En.createFromModelPath=function(e,t){return Ae(En,e,{baseOptions:{modelAssetPath:t}})},En.createFromModelBuffer=function(e,t){return Ae(En,e,{baseOptions:{modelAssetBuffer:t}})},En.createFromOptions=function(e,t){return Ae(En,e,t)},En.HAND_CONNECTIONS=Jp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS",En.HAND_CONNECTIONS);var Jx=Ei([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function D1(e){e.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function U1(e){try{if(!e.G)return e.i;e.G(e.i)}finally{bu(e)}}function Eh(e,t){e=_l(e),t.push(xl(e))}var ve=class extends ti{constructor(e,t){super(new Ci(e,t),"input_frames_image",null,!1),this.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,jt(e=this.m=new Tx,0,1,t=new qe),this.Z=new Up,jt(this.m,0,2,this.Z),this.Aa=new dA,jt(this.m,0,3,this.Aa),this.v=new vu,jt(this.m,0,4,this.v),this.P=new _x,jt(this.m,0,5,this.P),this.C=new wx,jt(this.m,0,6,this.C),this.aa=new Ax,jt(this.m,0,7,this.aa),Qt(this.v,2,.5),Qt(this.v,3,.3),Qt(this.P,2,.5),Qt(this.C,2,.5),Qt(this.C,3,.3),Qt(this.aa,2,.5),Qt(this.Z,2,.5)}D(){return"HolisticLandmarker"}get baseOptions(){return Ee(this.m,qe,1)}set baseOptions(e){jt(this.m,0,1,e)}A(e){return"minFaceDetectionConfidence"in e&&Qt(this.v,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&Qt(this.v,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&Qt(this.P,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&Qt(this.C,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&Qt(this.C,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&Qt(this.aa,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&Qt(this.Z,2,e.minHandLandmarksConfidence??.5),this.l(e)}H(e,t,n){var i=typeof t!="function"?t:{};return this.G=typeof t=="function"?t:n,D1(this),Ri(this,e,i),U1(this)}I(e,t,n,i){var s=typeof n!="function"?n:{};return this.G=typeof n=="function"?n:i,D1(this),Yi(this,e,s,t),U1(this)}u(){var e=new ni;Xe(e,"input_frames_image"),Re(e,"pose_landmarks"),Re(e,"pose_world_landmarks"),Re(e,"face_landmarks"),Re(e,"left_hand_landmarks"),Re(e,"left_hand_world_landmarks"),Re(e,"right_hand_landmarks"),Re(e,"right_hand_world_landmarks");var t=new ei,n=new qg;Qn(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))ce(s,2,au(r,0,sl));else{if(!(typeof r=="string"||r instanceof Gi||tp(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");ul(s,2,nu(r,!1),wr())}})(n,this.m.h());var i=new zn;Qn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),rl(i,8,qg,n),ze(i,"IMAGE:input_frames_image"),be(i,"POSE_LANDMARKS:pose_landmarks"),be(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),be(i,"FACE_LANDMARKS:face_landmarks"),be(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),be(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),be(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),be(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.A(t),pi(e,i),yu(this,e),this.h.attachProtoListener("pose_landmarks",(s,r)=>{Eh(s,this.i.poseLandmarks),zt(this,r)}),this.h.attachEmptyPacketListener("pose_landmarks",s=>{zt(this,s)}),this.h.attachProtoListener("pose_world_landmarks",(s,r)=>{var a=this.i.poseWorldLandmarks;s=Ma(s),a.push(Sa(s)),zt(this,r)}),this.h.attachEmptyPacketListener("pose_world_landmarks",s=>{zt(this,s)}),this.outputPoseSegmentationMasks&&(be(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),La(this,"pose_segmentation_mask"),this.h.ha("pose_segmentation_mask",(s,r)=>{this.i.poseSegmentationMasks=[Ua(this,s,!0,!this.G)],zt(this,r)}),this.h.attachEmptyPacketListener("pose_segmentation_mask",s=>{this.i.poseSegmentationMasks=[],zt(this,s)})),this.h.attachProtoListener("face_landmarks",(s,r)=>{Eh(s,this.i.faceLandmarks),zt(this,r)}),this.h.attachEmptyPacketListener("face_landmarks",s=>{zt(this,s)}),this.outputFaceBlendshapes&&(Re(e,"extra_blendshapes"),be(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.h.attachProtoListener("extra_blendshapes",(s,r)=>{var a=this.i.faceBlendshapes;this.outputFaceBlendshapes&&(s=xu(s),a.push(zp(s.h()??[]))),zt(this,r)}),this.h.attachEmptyPacketListener("extra_blendshapes",s=>{zt(this,s)})),this.h.attachProtoListener("left_hand_landmarks",(s,r)=>{Eh(s,this.i.leftHandLandmarks),zt(this,r)}),this.h.attachEmptyPacketListener("left_hand_landmarks",s=>{zt(this,s)}),this.h.attachProtoListener("left_hand_world_landmarks",(s,r)=>{var a=this.i.leftHandWorldLandmarks;s=Ma(s),a.push(Sa(s)),zt(this,r)}),this.h.attachEmptyPacketListener("left_hand_world_landmarks",s=>{zt(this,s)}),this.h.attachProtoListener("right_hand_landmarks",(s,r)=>{Eh(s,this.i.rightHandLandmarks),zt(this,r)}),this.h.attachEmptyPacketListener("right_hand_landmarks",s=>{zt(this,s)}),this.h.attachProtoListener("right_hand_world_landmarks",(s,r)=>{var a=this.i.rightHandWorldLandmarks;s=Ma(s),a.push(Sa(s)),zt(this,r)}),this.h.attachEmptyPacketListener("right_hand_world_landmarks",s=>{zt(this,s)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};ve.prototype.detectForVideo=ve.prototype.I,ve.prototype.detect=ve.prototype.H,ve.prototype.setOptions=ve.prototype.A,ve.createFromModelPath=function(e,t){return Ae(ve,e,{baseOptions:{modelAssetPath:t}})},ve.createFromModelBuffer=function(e,t){return Ae(ve,e,{baseOptions:{modelAssetBuffer:t}})},ve.createFromOptions=function(e,t){return Ae(ve,e,t)},ve.HAND_CONNECTIONS=Jp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS",ve.HAND_CONNECTIONS),ve.POSE_CONNECTIONS=Jx,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS",ve.POSE_CONNECTIONS),ve.FACE_LANDMARKS_LIPS=qp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS",ve.FACE_LANDMARKS_LIPS),ve.FACE_LANDMARKS_LEFT_EYE=$p,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE",ve.FACE_LANDMARKS_LEFT_EYE),ve.FACE_LANDMARKS_LEFT_EYEBROW=Yp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",ve.FACE_LANDMARKS_LEFT_EYEBROW),ve.FACE_LANDMARKS_LEFT_IRIS=Yx,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS",ve.FACE_LANDMARKS_LEFT_IRIS),ve.FACE_LANDMARKS_RIGHT_EYE=Zp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE",ve.FACE_LANDMARKS_RIGHT_EYE),ve.FACE_LANDMARKS_RIGHT_EYEBROW=Kp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",ve.FACE_LANDMARKS_RIGHT_EYEBROW),ve.FACE_LANDMARKS_RIGHT_IRIS=Zx,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS",ve.FACE_LANDMARKS_RIGHT_IRIS),ve.FACE_LANDMARKS_FACE_OVAL=jp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL",ve.FACE_LANDMARKS_FACE_OVAL),ve.FACE_LANDMARKS_CONTOURS=Kx,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS",ve.FACE_LANDMARKS_CONTOURS),ve.FACE_LANDMARKS_TESSELATION=jx,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION",ve.FACE_LANDMARKS_TESSELATION);var hi=class extends ti{constructor(e,t){super(new Ci(e,t),"input_image","norm_rect",!0),this.m={classifications:[]},jt(e=this.i=new Ex,0,1,t=new qe)}D(){return"ImageClassifier"}get baseOptions(){return Ee(this.i,qe,1)}set baseOptions(e){jt(this.i,0,1,e)}A(e){return jt(this.i,0,2,Gf(e,Ee(this.i,Np,2))),this.l(e)}Ga(e,t){return this.m={classifications:[]},Ri(this,e,t),this.m}Ha(e,t,n){return this.m={classifications:[]},Yi(this,e,n,t),this.m}u(){var e=new ni;Xe(e,"input_image"),Xe(e,"norm_rect"),Re(e,"classifications");var t=new ei;qi(t,fA,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),ze(n,"IMAGE:input_image"),ze(n,"NORM_RECT:norm_rect"),be(n,"CLASSIFICATIONS:classifications"),n.A(t),pi(e,n),this.h.attachProtoListener("classifications",(i,s)=>{this.m=SA(Qw(i)),zt(this,s)}),this.h.attachEmptyPacketListener("classifications",i=>{zt(this,i)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};hi.prototype.classifyForVideo=hi.prototype.Ha,hi.prototype.classify=hi.prototype.Ga,hi.prototype.setOptions=hi.prototype.A,hi.createFromModelPath=function(e,t){return Ae(hi,e,{baseOptions:{modelAssetPath:t}})},hi.createFromModelBuffer=function(e,t){return Ae(hi,e,{baseOptions:{modelAssetBuffer:t}})},hi.createFromOptions=function(e,t){return Ae(hi,e,t)};var jn=class extends ti{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect",!0),this.i=new Cx,this.embeddings={embeddings:[]},jt(e=this.i,0,1,t=new qe)}D(){return"ImageEmbedder"}get baseOptions(){return Ee(this.i,qe,1)}set baseOptions(e){jt(this.i,0,1,e)}A(e){var t=this.i,n=Ee(this.i,t1,2);if(n=n?n.clone():new t1,e.l2Normalize!==void 0){var i=e.l2Normalize;ce(n,1,i==null?i:Bh(i))}else"l2Normalize"in e&&ce(n,1);return e.quantize!==void 0?ce(n,2,(i=e.quantize)==null?i:Bh(i)):"quantize"in e&&ce(n,2),jt(t,0,2,n),this.l(e)}Na(e,t){return Ri(this,e,t),this.embeddings}Oa(e,t,n){return Yi(this,e,n,t),this.embeddings}u(){var e=new ni;Xe(e,"image_in"),Xe(e,"norm_rect"),Re(e,"embeddings_out");var t=new ei;qi(t,pA,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),ze(n,"IMAGE:image_in"),ze(n,"NORM_RECT:norm_rect"),be(n,"EMBEDDINGS:embeddings_out"),n.A(t),pi(e,n),this.h.attachProtoListener("embeddings_out",(i,s)=>{i=iA(i),this.embeddings=(function(r){return{embeddings:Ir(r,nA,1).map(a=>{var o={headIndex:di(a,3)??0??-1,headName:bn(ke(a,4))??""??""};if(p_(a,1,Lh))a=xr(a=Nf(a,tA,1,Lh),1,Jn),o.floatEmbedding=a.slice();else{let l=new Uint8Array(0);o.quantizedEmbedding=Nf(a,eA,2,Lh)?.h()?.i()??l}return o}),timestampMs:Ux(ke(r,2,void 0,zh)??d_)}})(i),zt(this,s)}),this.h.attachEmptyPacketListener("embeddings_out",i=>{zt(this,i)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};jn.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=r1(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=r1(s1(e.quantizedEmbedding),s1(t.quantizedEmbedding))}return e},jn.prototype.embedForVideo=jn.prototype.Oa,jn.prototype.embed=jn.prototype.Na,jn.prototype.setOptions=jn.prototype.A,jn.createFromModelPath=function(e,t){return Ae(jn,e,{baseOptions:{modelAssetPath:t}})},jn.createFromModelBuffer=function(e,t){return Ae(jn,e,{baseOptions:{modelAssetBuffer:t}})},jn.createFromOptions=function(e,t){return Ae(jn,e,t)};var jf=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach(e=>{e.close()}),this.categoryMask?.close()}};function GA(e){var t=(function(n){return Ir(n,zn,1)})(e.ka()).filter(n=>(bn(ke(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));if(e.v=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(Ee(t[0],ei,7)?.u()?.h()??new Map).forEach((n,i)=>{e.v[Number(i)]=bn(ke(n,1))??""})}function F1(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function O1(e){try{let t=new jf(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.m)return t;e.m(t)}finally{bu(e)}}jf.prototype.close=jf.prototype.close;var On=class extends ti{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect",!1),this.v=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new kp,this.C=new Rx,jt(this.i,0,3,this.C),jt(e=this.i,0,1,t=new qe)}D(){return"ImageSegmenter"}get baseOptions(){return Ee(this.i,qe,1)}set baseOptions(e){jt(this.i,0,1,e)}A(e){return e.displayNamesLocale!==void 0?ce(this.i,2,ps(e.displayNamesLocale)):"displayNamesLocale"in e&&ce(this.i,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}M(){GA(this)}segment(e,t,n){var i=typeof t!="function"?t:{};return this.m=typeof t=="function"?t:n,F1(this),Ri(this,e,i),O1(this)}cb(e,t,n,i){var s=typeof n!="function"?n:{};return this.m=typeof n=="function"?n:i,F1(this),Yi(this,e,s,t),O1(this)}Ra(){return this.v}u(){var e=new ni;Xe(e,"image_in"),Xe(e,"norm_rect");var t=new ei;qi(t,Px,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),ze(n,"IMAGE:image_in"),ze(n,"NORM_RECT:norm_rect"),n.A(t),pi(e,n),yu(this,e),this.outputConfidenceMasks&&(Re(e,"confidence_masks"),be(n,"CONFIDENCE_MASKS:confidence_masks"),La(this,"confidence_masks"),this.h.ia("confidence_masks",(i,s)=>{this.confidenceMasks=i.map(r=>Ua(this,r,!0,!this.m)),zt(this,s)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],zt(this,i)})),this.outputCategoryMask&&(Re(e,"category_mask"),be(n,"CATEGORY_MASK:category_mask"),La(this,"category_mask"),this.h.ha("category_mask",(i,s)=>{this.categoryMask=Ua(this,i,!1,!this.m),zt(this,s)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,zt(this,i)})),Re(e,"quality_scores"),be(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,s)=>{this.qualityScores=i,zt(this,s)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,zt(this,i)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};On.prototype.getLabels=On.prototype.Ra,On.prototype.segmentForVideo=On.prototype.cb,On.prototype.segment=On.prototype.segment,On.prototype.setOptions=On.prototype.A,On.createFromModelPath=function(e,t){return Ae(On,e,{baseOptions:{modelAssetPath:t}})},On.createFromModelBuffer=function(e,t){return Ae(On,e,{baseOptions:{modelAssetBuffer:t}})},On.createFromOptions=function(e,t){return Ae(On,e,t)};var VA={0:0,1:1,2:2,3:3};function wf(){return Gp()?void 0:document.createElement("canvas")}var Bn=class extends tu{constructor(e,t){super(new UA(e,t)),this.v=new Lr,this.delegate="CPU",this.i=0,this.baseOptions=new qe,this.C=this.m=0}D(){return"InteractiveSegmenter"}get j(){return this.h.j}A(e){return this.delegate=e.baseOptions?.delegate??"CPU",super.l(e)}eb(e){if(this.i===0)throw Error("Segmenter is not initialized.");var t;if(this.m!==0&&(this.j._free(this.m),this.m=0),!(t=typeof ImageData<"u"&&e instanceof ImageData))if(typeof e!="object"||e===null)t=!1;else{t=e.data;var n=e.width,i=e.height;t=Number.isInteger(n)&&n>0&&Number.isInteger(i)&&i>0&&(t instanceof Uint8ClampedArray||t instanceof Uint8Array)}if(t)t=e.width,n=e.height,e=e.data;else{if([t,n]=Vp(e),typeof OffscreenCanvas<"u")i=new OffscreenCanvas(t,n);else{if(typeof document>"u")throw Error("Canvas is not supported in this environment.");i=document.createElement("canvas")}if(i.width=t,i.height=n,!(i=i.getContext("2d")))throw Error("Canvas 2D context is not supported in this environment.");i.drawImage(e,0,0),e=i.getImageData(0,0,t,n).data}if(!e)throw Error("Unsupported image source or failed to extract image pixels.");i=(function({Wa:r,width:a,height:o}){if(a<=0||o<=0)throw Error(`Invalid image dimensions: ${a}x${o}. Dimensions must be positive.`);if(r%(a*o)!==0)throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${r} is not a multiple of the number of pixels (${a*o}).`);if((r/=a*o)!==4&&r!==3&&r!==1)throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${r}. Expected 1, 3, or 4.`);return r})({Wa:e.length,width:t,height:n});var s=this.j._malloc(e.length);if(this.j.HEAPU8.set(e,s),this.m=s,!this.j._interactive_segmenter_set_image(this.i,s,t,n,i))throw Error("Failed to set image on native engine.")}segment(e){if(this.i===0)throw Error("Segmenter is not initialized.");var t=(function(c){c=c.map(({isCompleted:d,brushMode:u,point:f})=>{u=VA[u]??0,f=f.map(({x,y:g})=>{var m=new gA;return ya(m,1,x),ya(m,2,g),m});var p=new _A;return Df(p,d),ul(p,1,gs(u),0),Lf(p,2,f),p});var h=new xA;return Lf(h,1,c),vA(h)})(e);e=this.j._malloc(t.length),this.j.HEAPU8.set(t,e);var n=this.j._malloc(12),i=n+4,s=n+8,r=0,a=this.C++;try{if(this.o)if(this.delegate==="GPU"){var o=this.o;++o.h.U,o.i.set(a,performance.now())}else{var l=this.o;++l.h.R,l.i.set(a,performance.now())}if((r=this.j._interactive_segmenter_segment(this.i,e,t.length,n,i,s))===0)throw Error("Segmentation failed.");this.o?.za(a);let c=this.j.HEAPU32[n/4],h=this.j.HEAPU32[i/4],d=new Float32Array(this.j.HEAPU8.buffer,r,this.j.HEAPU32[s/4]/4),u=new Float32Array(d);if(o=c*h,(u instanceof Uint8Array||u instanceof Float32Array)&&u.length!==o)throw Error("Unsupported channel count: "+u.length/o);return new tn([u],!0,!1,this.h.j.canvas??void 0,this.v,c,h)}finally{e!==0&&this.j._free(e),n!==0&&this.j._free(n),r!==0&&this.j._free(r)}}u(){this.i!==0&&(this.o?.xa(),this.j._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.j._free(this.m),this.m=0);var e=new Kh;if(this.delegate==="GPU"){var t=new ix;wi(e,2,ms,t)}else Wi(t=new Hw,1,4),wi(e,1,ms,t);if(jt(this.baseOptions,0,3,e),e=rA(this.baseOptions),t=this.j._malloc(e.length),this.j.HEAPU8.set(e,t),this.i=this.j._interactive_segmenter_create(t,e.length),this.j._free(t),this.i===0)throw Error("Failed to create native InteractiveSegmenter engine.");this.o?.ya()}close(){this.i!==0&&(this.j._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.j._free(this.m),this.m=0),this.v.close(),super.close()}};Bn.prototype.close=Bn.prototype.close,Bn.prototype.segment=Bn.prototype.segment,Bn.prototype.setImage=Bn.prototype.eb,Bn.prototype.setOptions=Bn.prototype.A,Bn.createFromModelPath=function(e,t){return Nh(Bn,wf(),e,{baseOptions:{modelAssetPath:t}})},Bn.createFromModelBuffer=function(e,t){return Nh(Bn,wf(),e,{baseOptions:{modelAssetBuffer:t}})},Bn.createFromOptions=function(e,t){var n=t.canvas??wf();return Nh(Bn,n,e,t)};var Jf=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach(e=>{e.close()}),this.categoryMask?.close()}};Jf.prototype.close=Jf.prototype.close;var Bi=class extends ti{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new kp,this.v=new Rx,jt(this.i,0,3,this.v),jt(e=this.i,0,1,t=new qe)}D(){return"InteractiveSegmenterLegacy"}get baseOptions(){return Ee(this.i,qe,1)}set baseOptions(e){jt(this.i,0,1,e)}A(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,i){var s=typeof n!="function"?n:{};if(this.m=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.J+1,i=new Lx,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new bf;Df(r,!0),ya(r,1,t.keypoint.x),ya(r,2,t.keypoint.y),wi(i,1,zf,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{let o=new yA;for(r of t.scribble)Df(t=new bf,!0),ya(t,1,r.x),ya(t,2,r.y),rl(o,1,bf,t);wi(i,2,zf,o)}}this.h.addProtoToStream(i.h(),"mediapipe.tasks.vision.interactive_segmenter_legacy.proto.RegionOfInterest","roi_in",n),Ri(this,e,s);t:{try{let o=new Jf(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.m){var a=o;break t}this.m(o)}finally{bu(this)}a=void 0}return a}u(){var e=new ni;Xe(e,"image_in"),Xe(e,"roi_in"),Xe(e,"norm_rect_in");var t=new ei;qi(t,Px,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.interactive_segmenter_legacy.InteractiveSegmenterLegacyGraph"),ze(n,"IMAGE:image_in"),ze(n,"ROI:roi_in"),ze(n,"NORM_RECT:norm_rect_in"),n.A(t),pi(e,n),yu(this,e),this.outputConfidenceMasks&&(Re(e,"confidence_masks"),be(n,"CONFIDENCE_MASKS:confidence_masks"),La(this,"confidence_masks"),this.h.ia("confidence_masks",(i,s)=>{this.confidenceMasks=i.map(r=>Ua(this,r,!0,!this.m)),zt(this,s)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],zt(this,i)})),this.outputCategoryMask&&(Re(e,"category_mask"),be(n,"CATEGORY_MASK:category_mask"),La(this,"category_mask"),this.h.ha("category_mask",(i,s)=>{this.categoryMask=Ua(this,i,!1,!this.m),zt(this,s)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,zt(this,i)})),Re(e,"quality_scores"),be(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,s)=>{this.qualityScores=i,zt(this,s)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,zt(this,i)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};Bi.prototype.segment=Bi.prototype.segment,Bi.prototype.setOptions=Bi.prototype.A,Bi.createFromModelPath=function(e,t){return Ae(Bi,e,{baseOptions:{modelAssetPath:t}})},Bi.createFromModelBuffer=function(e,t){return Ae(Bi,e,{baseOptions:{modelAssetBuffer:t}})},Bi.createFromOptions=function(e,t){return Ae(Bi,e,t)};var ui=class extends ti{constructor(e,t){super(new Ci(e,t),"input_frame_gpu","norm_rect",!1),this.m={detections:[]},jt(e=this.i=new Nx,0,1,t=new qe)}D(){return"ObjectDetector"}get baseOptions(){return Ee(this.i,qe,1)}set baseOptions(e){jt(this.i,0,1,e)}A(e){return e.displayNamesLocale!==void 0?ce(this.i,2,ps(e.displayNamesLocale)):"displayNamesLocale"in e&&ce(this.i,2),e.maxResults!==void 0?Wi(this.i,3,e.maxResults):"maxResults"in e&&ce(this.i,3),e.scoreThreshold!==void 0?Qt(this.i,4,e.scoreThreshold):"scoreThreshold"in e&&ce(this.i,4),e.categoryAllowlist!==void 0?Vh(this.i,5,e.categoryAllowlist):"categoryAllowlist"in e&&ce(this.i,5),e.categoryDenylist!==void 0?Vh(this.i,6,e.categoryDenylist):"categoryDenylist"in e&&ce(this.i,6),this.l(e)}H(e,t){return this.m={detections:[]},Ri(this,e,t),this.m}I(e,t,n){return this.m={detections:[]},Yi(this,e,n,t),this.m}u(){var e=new ni;Xe(e,"input_frame_gpu"),Xe(e,"norm_rect"),Re(e,"detections");var t=new ei;qi(t,bA,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),ze(n,"IMAGE:input_frame_gpu"),ze(n,"NORM_RECT:norm_rect"),be(n,"DETECTIONS:detections"),n.A(t),pi(e,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=fx(r),this.m.detections.push(Fx(i));zt(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{zt(this,i)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};ui.prototype.detectForVideo=ui.prototype.I,ui.prototype.detect=ui.prototype.H,ui.prototype.setOptions=ui.prototype.A,ui.createFromModelPath=async function(e,t){return Ae(ui,e,{baseOptions:{modelAssetPath:t}})},ui.createFromModelBuffer=function(e,t){return Ae(ui,e,{baseOptions:{modelAssetBuffer:t}})},ui.createFromOptions=function(e,t){return Ae(ui,e,t)};var Qf=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach(e=>{e.close()})}};function B1(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function k1(e){try{let t=new Qf(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.v)return t;e.v(t)}finally{bu(e)}}Qf.prototype.close=Qf.prototype.close;var kn=class extends ti{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,jt(e=this.i=new Dx,0,1,t=new qe),this.C=new Ax,jt(this.i,0,3,this.C),this.m=new wx,jt(this.i,0,2,this.m),Wi(this.m,4,1),Qt(this.m,2,.5),Qt(this.C,2,.5),Qt(this.i,4,.5)}D(){return"PoseLandmarker"}get baseOptions(){return Ee(this.i,qe,1)}set baseOptions(e){jt(this.i,0,1,e)}A(e){return"numPoses"in e&&Wi(this.m,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&Qt(this.m,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&Qt(this.i,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&Qt(this.C,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}H(e,t,n){var i=typeof t!="function"?t:{};return this.v=typeof t=="function"?t:n,B1(this),Ri(this,e,i),k1(this)}I(e,t,n,i){var s=typeof n!="function"?n:{};return this.v=typeof n=="function"?n:i,B1(this),Yi(this,e,s,t),k1(this)}u(){var e=new ni;Xe(e,"image_in"),Xe(e,"norm_rect"),Re(e,"normalized_landmarks"),Re(e,"world_landmarks"),Re(e,"segmentation_masks");var t=new ei;qi(t,MA,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),ze(n,"IMAGE:image_in"),ze(n,"NORM_RECT:norm_rect"),be(n,"NORM_LANDMARKS:normalized_landmarks"),be(n,"WORLD_LANDMARKS:world_landmarks"),n.A(t),pi(e,n),yu(this,e),this.h.attachProtoVectorListener("normalized_landmarks",(i,s)=>{this.landmarks=[];for(let r of i)i=_l(r),this.landmarks.push(xl(i));zt(this,s)}),this.h.attachEmptyPacketListener("normalized_landmarks",i=>{this.landmarks=[],zt(this,i)}),this.h.attachProtoVectorListener("world_landmarks",(i,s)=>{this.worldLandmarks=[];for(let r of i)i=Ma(r),this.worldLandmarks.push(Sa(i));zt(this,s)}),this.h.attachEmptyPacketListener("world_landmarks",i=>{this.worldLandmarks=[],zt(this,i)}),this.outputSegmentationMasks&&(be(n,"SEGMENTATION_MASK:segmentation_masks"),La(this,"segmentation_masks"),this.h.ia("segmentation_masks",(i,s)=>{this.segmentationMasks=i.map(r=>Ua(this,r,!0,!this.v)),zt(this,s)}),this.h.attachEmptyPacketListener("segmentation_masks",i=>{this.segmentationMasks=[],zt(this,i)})),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};kn.prototype.detectForVideo=kn.prototype.I,kn.prototype.detect=kn.prototype.H,kn.prototype.setOptions=kn.prototype.A,kn.createFromModelPath=function(e,t){return Ae(kn,e,{baseOptions:{modelAssetPath:t}})},kn.createFromModelBuffer=function(e,t){return Ae(kn,e,{baseOptions:{modelAssetBuffer:t}})},kn.createFromOptions=function(e,t){return Ae(kn,e,t)},kn.POSE_CONNECTIONS=Jx,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS",kn.POSE_CONNECTIONS);var Qx=(e,t)=>1/(1+1/(2*Math.PI*e*t)),Xa=class{constructor(t=1.2,n=.02,i=1){this.minCutoff=t;this.beta=n;this.dCutoff=i;this.x=null;this.dx=[];this.t=0}filter(t,n){if(!this.x||t.length!==this.x.length)return this.x=t.slice(),this.dx=t.map(()=>0),this.t=n,t.slice();let i=Math.max(.001,n-this.t);this.t=n;let s=Qx(this.dCutoff,i);for(let r=0;r<t.length;r++){let a=(t[r]-this.x[r])/i;this.dx[r]+=s*(a-this.dx[r]);let o=Qx(this.minCutoff+this.beta*Math.abs(this.dx[r]),i);this.x[r]+=o*(t[r]-this.x[r])}return this.x.slice()}reset(){this.x=null}};var HA="1.2.3";function WA(){let e=window.sp||{},t=typeof e.keepsakeTryonWasm=="string"?e.keepsakeTryonWasm:`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${HA}/wasm`,n=typeof e.keepsakeTryonModel=="string"?e.keepsakeTryonModel:"https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";return{wasm:t,model:n}}async function tv(e,t,n){let i=await fetch(e);if(!i.ok||!i.body)throw Error(`${e}: ${i.status}`);let s=Number(i.headers.get("content-length"))||t,r=i.body.getReader(),a=[],o=0;for(;;){let{done:h,value:d}=await r.read();if(h)break;a.push(d),o+=d.length,n(Math.min(o,s))}let l=new Uint8Array(o),c=0;for(let h of a)l.set(h,c),c+=h.length;return l}var qa=null;function iv(e){return qa||(qa=(async()=>{let{wasm:t,model:n}=WA(),i=await us.forVisionTasks(t),s={wasm:34e5,model:78e5},r={wasm:0,model:0},a=()=>e?.((r.wasm+r.model)/(s.wasm+s.model)),[,o]=await Promise.all([tv(i.wasmBinaryPath,s.wasm,c=>{r.wasm=c,a()}).catch(()=>null),tv(n,s.model,c=>{r.model=c,a()})]),l=c=>En.createFromOptions(i,{baseOptions:{modelAssetBuffer:o,delegate:c},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.45,minHandPresenceConfidence:.4,minTrackingConfidence:.4});try{return await l("GPU")}catch(c){return console.warn("[tryon] GPU \uC704\uC784 \uC2E4\uD328, CPU \uB85C \uC804\uD658",c),await l("CPU")}})(),qa.catch(()=>{qa=null}),qa)}var wu=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],XA=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Tu=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],ev=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],qA=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Au=e=>Tu(e,1/(Math.hypot(e[0],e[1],e[2])||1)),Qp=.062,nv=.35,$A=.1,YA=450,ZA=1200,KA=[[0,5],[0,9],[0,13],[0,17],[5,17],[5,9],[13,17]],Eu=class{constructor(t){this.landmarker=t;this.posFilter=new Xa(1.2,3);this.axesFilter=new Xa(.9,.4);this.depthFilter=new Xa(.4,.4);this.lost=0;this.lastSeen=0;this.last=null;this.debug=null}reset(){this.lost=0,this.last=null,this.posFilter.reset(),this.axesFilter.reset(),this.depthFilter.reset()}update(t,n,i,s,r){let a;try{a=this.landmarker.detectForVideo(t,n)}catch{return null}let o=a.landmarks?.[0],l=a.worldLandmarks?.[0];if(!o||!l)return this.miss(n);this.debug={lm:o,wl:l};let c=Z=>[o[Z].x*i,o[Z].y*s],h=Z=>[l[Z].x,l[Z].y,l[Z].z],d=Qp/(Math.hypot(...wu(h(5),h(17)))||Qp),u=[];for(let[Z,lt]of KA){let Tt=Math.hypot(...wu(h(Z),h(lt)))*d;Tt>.02&&u.push(Math.hypot(c(Z)[0]-c(lt)[0],c(Z)[1]-c(lt)[1])/Tt)}u.sort((Z,lt)=>lt-Z);let f=u.slice(0,3),p=f.length?f.reduce((Z,lt)=>Z+lt,0)/f.length:0;if(!p)return this.miss(n);let x=this.depthFilter.filter([r/p],n/1e3)[0];if(x<.03||x>2)return this.miss(n);p=r/x;let g=(Z,lt)=>[(c(Z)[0]-c(lt)[0])/p,(c(Z)[1]-c(lt)[1])/p,(h(Z)[2]-h(lt)[2])*d*$A],m=Au(g(0,9)),S=Math.max(-nv,Math.min(nv,m[2])),w=Math.hypot(m[0],m[1])||1,v=Math.sqrt(1-S*S)/w;m=[m[0]*v,m[1]*v,S];let E=g(5,17),A=Au(wu(E,Tu(m,ev(E,m)))),[_,b]=c(0),B=XA([(_-i/2)*x/r,(b-s/2)*x/r,x],Tu(m,.015)),L=Z=>[Z[0],-Z[1],-Z[2]],H=L(B),z=L(m),st=L(A),I=n/1e3,Y=this.posFilter.filter(H,I),j=this.axesFilter.filter([...z,...st],I),X=Au([j[0],j[1],j[2]]),$=[j[3],j[4],j[5]];$=Au(wu($,Tu(X,ev($,X))));let tt=Qp;return this.lost=0,this.lastSeen=n,this.last={position:Y,across:$,normal:qA(X,$),axis:X,halfWidth:tt*.44,halfDepth:tt*.32}}miss(t){this.lost++;let n=t-this.lastSeen;return n>ZA&&(this.posFilter.reset(),this.axesFilter.reset(),this.depthFilter.reset(),this.last=null),n<YA?this.last:null}};var Cu={close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',flip:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><path d="M9.5 13.5a2.5 2.5 0 0 0 4.6 1.3M14.5 12.5a2.5 2.5 0 0 0-4.6-1.3"/><path d="M14.4 15.6l-.3-.8.8-.2M9.6 10.4l.3.8-.8.2"/></svg>'},jA=`
.sp-to,.sp-to *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
.sp-to{position:fixed;inset:0;z-index:2147482500;background:${Ye.pageBg};color:${Ye.text};font-size:12px;line-height:1.6;font-family:inherit;opacity:0;transition:opacity .35s ease;overscroll-behavior:contain;-webkit-user-select:none;user-select:none}
.sp-to.is-show{opacity:1}
.sp-to button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
.sp-to svg{width:22px;height:22px;display:block}
.sp-to-intro{position:absolute;inset:0;display:flex;flex-direction:column;overflow-y:auto}
.sp-to-top{display:flex;align-items:center;justify-content:space-between;height:52px;padding:0 10px;flex:none}
.sp-to-top button{width:40px;height:40px;display:flex;align-items:center;justify-content:center}
.sp-to-stage{position:relative;flex:none;height:min(42vh,400px);margin:0 auto;width:100%;max-width:520px}
.sp-to-stage:after{content:"";position:absolute;left:24%;right:24%;bottom:12%;height:14px;border-radius:50%;background:radial-gradient(closest-side,rgba(31,30,26,.13),transparent);pointer-events:none}
.sp-to-stage canvas{position:absolute;inset:0;width:100%;height:100%}
.sp-to-panel{width:100%;max-width:520px;margin:0 auto;padding:8px 24px calc(28px + env(safe-area-inset-bottom))}
.sp-to-title{margin:0;font-family:Mada,sans-serif;font-size:17.6px;font-weight:400;line-height:1.5}
.sp-to-sub{margin:4px 0 22px;color:${Ye.textMuted};font-size:12px;word-break:keep-all}
.sp-to-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 0;border-top:1px solid ${fn.lightGrey}}
.sp-to-row>span{font-size:13px;white-space:nowrap}
.sp-to-row>span b{font-weight:400;color:${Ye.textMuted};margin-right:6px}
.sp-to-opts{display:flex;gap:16px;flex-wrap:wrap;justify-content:flex-end}
.sp-to-opt{font-size:12px;color:${Ye.textMuted};transition:color .2s}
.sp-to-opt.is-on{color:${Ye.text};font-weight:700}
.sp-to-opt:disabled{color:${Ye.filterInactive};cursor:default}
.sp-to-opt small{font-size:10px;margin-left:4px}
.sp-to-chips{display:flex;gap:8px}
.sp-to .sp-to-chip{width:26px;height:26px;border:1px solid #e0e0e0;padding:4px}
.sp-to-chip i{display:block;width:100%;height:100%}
.sp-to .sp-to-chip.is-on{border-color:${Ye.text}}
.sp-to-charms{font-size:12px;color:${Ye.textMuted};text-align:right;word-break:keep-all}
.sp-to .sp-to-cta{position:relative;display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:22px;padding:13px 25px;background:${Ye.cartBtnBg};border:1px solid ${Ye.cartBtnBg}!important;font-size:12px;letter-spacing:1px;overflow:hidden}
.sp-to-cta:active{border-color:${Ye.btnBorderHover}!important}
@media (hover:hover){.sp-to-cta:hover{border-color:${Ye.btnBorderHover}!important}}
.sp-to .sp-to-cta:disabled{cursor:default;color:${Ye.textMuted}}
.sp-to-progress{position:absolute;left:0;bottom:0;height:2px;background:${Ye.text};opacity:.35;transition:width .3s ease}
.sp-to-note{margin:12px 0 0;font-size:11px;color:${Ye.textMuted};text-align:center;word-break:keep-all}
.sp-to-error{margin:10px 0 0;font-size:11px;color:${Ye.text};text-align:center;word-break:keep-all}
.sp-to-cam{position:absolute;inset:0;background:#000;display:none;color:#fff}
.sp-to[data-step="cam"] .sp-to-cam{display:block}
.sp-to[data-step="cam"] .sp-to-intro{visibility:hidden}
.sp-to-cam canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.sp-to-cam.is-front canvas{transform:scaleX(-1)}
.sp-to-cam .sp-to-top{position:absolute;left:0;right:0;top:env(safe-area-inset-top);z-index:2}
.sp-to-cam .sp-to-top button{filter:drop-shadow(0 1px 3px rgba(0,0,0,.35))}
.sp-to-top-right{display:flex}
.sp-to-hint{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);width:76%;max-width:300px;text-align:center;font-size:13px;line-height:1.6;text-shadow:0 1px 8px rgba(0,0,0,.45);transition:opacity .4s ease;pointer-events:none;word-break:keep-all}
.sp-to-hint:before{content:"";display:block;width:132px;height:132px;margin:0 auto 18px;border:1px solid rgba(255,255,255,.75);border-radius:50%;box-shadow:0 0 0 1px rgba(0,0,0,.06)}
.sp-to-hint.is-hide{opacity:0}
.sp-to-dock{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:18px 20px calc(16px + env(safe-area-inset-bottom));background:linear-gradient(transparent,rgba(20,19,16,.42) 38%)}
.sp-to-tools{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px}
.sp-to-tools>div{flex:1;display:flex;gap:10px}
.sp-to-tools>div:last-child{justify-content:flex-end}
.sp-to .sp-to-dock .sp-to-chip{border-color:rgba(255,255,255,.4)}
.sp-to .sp-to-dock .sp-to-chip.is-on{border-color:#fff}
.sp-to-dock .sp-to-opt{color:rgba(255,255,255,.7);font-size:11px}
.sp-to-dock .sp-to-opt.is-on{color:#fff}
.sp-to-shutter{width:64px;height:64px;border-radius:50%;border:1.5px solid #fff!important;padding:4px!important;flex:none}
.sp-to-shutter i{display:block;width:100%;height:100%;border-radius:50%;background:rgba(255,255,255,.92);transition:transform .15s}
.sp-to-shutter:active i{transform:scale(.9)}
.sp-to-actions{display:flex;gap:8px}
.sp-to-actions button{flex:1;padding:12px 10px;font-size:12px;letter-spacing:1px;border:1px solid rgba(255,255,255,.55)!important;background:rgba(252,251,249,.1)!important;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.sp-to-actions .is-primary{background:${Ye.cartBtnBg}!important;border-color:${Ye.cartBtnBg}!important;color:${Ye.text}}
.sp-to-actions button:disabled{opacity:.5}
.sp-to-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .45s ease}
.sp-to-flash.is-on{opacity:.85;transition:none}
.sp-to-shot{position:absolute;inset:0;z-index:5;display:none;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px 24px calc(24px + env(safe-area-inset-bottom));background:rgba(20,19,16,.92)}
.sp-to-shot.is-show{display:flex}
.sp-to-shot img{max-width:100%;max-height:70vh;display:block;box-shadow:0 10px 40px rgba(0,0,0,.35)}
.sp-to-shot .sp-to-actions{width:100%;max-width:360px}
`,JA=700;function sv(e){let t={...e.selection,charms:e.selection.charms.map(R=>({...R}))},n=document.createElement("style");n.textContent=jA,document.head.appendChild(n);let i=document.createElement("div");i.className="sp-to",i.dataset.step="intro",i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-label","\uBE0C\uB808\uC774\uC2AC\uB9BF \uCC29\uC6A9\uD574\uBCF4\uAE30");let s=(R="")=>e.metals.map(rt=>`<button type="button" class="sp-to-chip${R}" data-metal="${rt.key}" aria-label="${rt.label}"><i style="background:${rt.swatch}"></i></button>`).join(""),r=e.chains.map(R=>`<button type="button" class="sp-to-opt" data-chain="${R.key}">${R.label}</button>`).join("");i.innerHTML=`
    <div class="sp-to-intro">
      <div class="sp-to-top"><span></span><button type="button" data-act="close" aria-label="\uB2EB\uAE30">${Cu.close}</button></div>
      <div class="sp-to-stage"></div>
      <div class="sp-to-panel">
        <h2 class="sp-to-title">Keepsake Virtual Try-on</h2>
        <p class="sp-to-sub">\uCE74\uBA54\uB77C\uB85C \uC190\uBAA9\uC744 \uBE44\uCD94\uBA74 \uAD6C\uC131\uD55C \uBE0C\uB808\uC774\uC2AC\uB9BF\uC774 \uC2E4\uC81C \uD06C\uAE30\uB85C \uAC78\uB824\uC694.</p>
        <div class="sp-to-row"><span><b>01</b>\uC81C\uD488</span><div class="sp-to-opts"><button type="button" class="sp-to-opt is-on">\uBE0C\uB808\uC774\uC2AC\uB9BF</button><button type="button" class="sp-to-opt" disabled>\uB124\uD06C\uB9AC\uC2A4<small>\uC900\uBE44 \uC911</small></button></div></div>
        <div class="sp-to-row"><span><b>02</b>\uCCB4\uC778</span><div class="sp-to-opts">${r}</div></div>
        <div class="sp-to-row"><span><b>03</b>\uCEEC\uB7EC</span><div class="sp-to-chips">${s()}</div></div>
        <div class="sp-to-row"><span><b>04</b>\uD39C\uB358\uD2B8</span><div class="sp-to-charms"></div></div>
        <button type="button" class="sp-to-cta" data-act="start" disabled><span>\uB85C\uB529 \uC911\uC785\uB2C8\uB2E4. \uC7A0\uC2DC\uB9CC \uAE30\uB2E4\uB824 \uC8FC\uC138\uC694</span><i class="sp-to-progress" style="width:0"></i></button>
        <p class="sp-to-error" hidden></p>
        <p class="sp-to-note">\uCE74\uBA54\uB77C \uC601\uC0C1\uC740 \uC774 \uAE30\uAE30 \uC548\uC5D0\uC11C\uB9CC \uCC98\uB9AC\uB418\uBA70 \uC800\uC7A5\uB418\uAC70\uB098 \uC804\uC1A1\uB418\uC9C0 \uC54A\uC544\uC694.</p>
      </div>
    </div>
    <div class="sp-to-cam">
      <div class="sp-to-top"><button type="button" data-act="back" aria-label="\uC635\uC158\uC73C\uB85C \uB3CC\uC544\uAC00\uAE30">${Cu.back}</button><div class="sp-to-top-right"><button type="button" data-act="flip" aria-label="\uCE74\uBA54\uB77C \uC804\uD658">${Cu.flip}</button><button type="button" data-act="close" aria-label="\uB2EB\uAE30">${Cu.close}</button></div></div>
      <div class="sp-to-viewport"></div>
      <p class="sp-to-hint">\uBC18\uB300\uCABD \uC190\uBAA9\uC744 \uD654\uBA74 \uAC00\uC6B4\uB370\uC5D0<br>\uBE44\uCDB0 \uC8FC\uC138\uC694</p>
      <div class="sp-to-flash"></div>
      <div class="sp-to-dock">
        <div class="sp-to-tools"><div>${s()}</div><button type="button" class="sp-to-shutter" data-act="shot" aria-label="\uC0AC\uC9C4 \uCC0D\uAE30"><i></i></button><div>${r}</div></div>
        <div class="sp-to-actions"><button type="button" data-act="view">\uC0C1\uD488 \uD398\uC774\uC9C0</button><button type="button" class="is-primary" data-act="cart">\uC7A5\uBC14\uAD6C\uB2C8\uC5D0 \uB2F4\uAE30</button></div>
      </div>
      <div class="sp-to-shot"><img alt="\uCC29\uC6A9 \uC0AC\uC9C4"><div class="sp-to-actions"><button type="button" data-act="retake">\uB2E4\uC2DC \uCC0D\uAE30</button><button type="button" class="is-primary" data-act="save">\uC800\uC7A5 \xB7 \uACF5\uC720</button></div></div>
    </div>`,document.body.appendChild(i);let a=R=>i.querySelector(R);a(".sp-to-charms").textContent=e.charmText||"\uD39C\uB358\uD2B8 \uC5C6\uC774 \uCCB4\uC778\uB9CC";let o=document.documentElement.style.overflow;document.documentElement.style.overflow="hidden",requestAnimationFrame(()=>i.classList.add("is-show"));let l=document.createElement("canvas"),c;try{c=new bh(l)}catch(R){console.warn("[tryon] WebGL \uCD08\uAE30\uD654 \uC2E4\uD328",R),a(".sp-to-stage").innerHTML='<p class="sp-to-note" style="padding-top:40%">\uC774 \uAE30\uAE30\uC5D0\uC11C\uB294 3D \uBBF8\uB9AC\uBCF4\uAE30\uB97C \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC544\uC694.</p>',a('[data-act="start"]').disabled=!0;let rt=()=>{i.remove(),n.remove(),document.documentElement.style.overflow=o,e.onClose(t)};return i.addEventListener("click",P=>{P.target.closest('[data-act="close"]')&&rt()}),rt}c.setSelection(t);function h(){i.querySelectorAll("[data-metal]").forEach(R=>R.classList.toggle("is-on",R.dataset.metal===t.metal)),i.querySelectorAll("[data-chain]").forEach(R=>R.classList.toggle("is-on",R.dataset.chain===t.chain)),a('[data-act="cart"]').disabled=!t.charms.some(R=>R.kind==="letter")}h();let d=0,u=performance.now(),f=u;function p(){let R=a(".sp-to-stage").getBoundingClientRect(),rt=Math.min(2,window.devicePixelRatio||1);c.setSize(Math.round(R.width*rt),Math.round(R.height*rt)),c.resetCamera()}function x(R){let rt=Math.min(.05,(R-u)/1e3);u=R,c.updateTurntable((R-f)/1e3,rt),c.render(),d=requestAnimationFrame(x)}function g(){a(".sp-to-stage").appendChild(l),c.setVideo(null),p(),cancelAnimationFrame(d),u=performance.now(),d=requestAnimationFrame(x)}g();let m=a(".sp-to-progress"),S=a('[data-act="start"]'),w=a(".sp-to-error"),v=iv(R=>{m.style.width=`${Math.round(R*100)}%`}),E=S.querySelector("span"),A=!1;v.then(()=>{A=!0,m.style.width="100%",setTimeout(()=>{m.style.opacity="0"},300),S.disabled=!1,E.textContent="\uCE74\uBA54\uB77C\uB85C \uCC29\uC6A9\uD574\uBCF4\uAE30"},R=>{console.warn("[tryon] \uC190 \uC778\uC2DD \uBAA8\uB378 \uB85C\uB4DC \uC2E4\uD328",R),E.textContent="\uCC29\uC6A9 \uC900\uBE44\uC5D0 \uC2E4\uD328\uD588\uC5B4\uC694",w.textContent="\uB124\uD2B8\uC6CC\uD06C \uC0C1\uD0DC\uB97C \uD655\uC778\uD55C \uB4A4 \uCC3D\uC744 \uB2EB\uACE0 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.",w.hidden=!1});let _=null,b="environment",B=null,L=null,H=0,z=!1,st=0,I=0,Y=0,j=!1,X=[0,-1,0],$=null,tt=document.createElement("canvas");tt.width=tt.height=12;let Z=tt.getContext("2d",{willReadFrequently:!0});function lt(){if(!$){X=[0,-1,0];return}let R=$.beta*Math.PI/180,rt=$.gamma*Math.PI/180,P=[Math.sin(rt)*Math.cos(R),-Math.sin(R),-Math.cos(R)*Math.cos(rt)],Gt=(screen.orientation?.angle??0)*Math.PI/180;Gt&&(P=[P[0]*Math.cos(Gt)+P[1]*Math.sin(Gt),-P[0]*Math.sin(Gt)+P[1]*Math.cos(Gt),P[2]]),b==="user"&&(P=[-P[0],P[1],-P[2]]),X=X.map((se,vt)=>se+(P[vt]-se)*.25);let Jt=Math.hypot(...X)||1;X=X.map(se=>se/Jt)}let Tt=R=>{R.beta==null||R.gamma==null||($={beta:R.beta,gamma:R.gamma})};function Bt(){if(!L||!Z)return;Z.drawImage(L,0,0,12,12);let R=Z.getImageData(0,0,12,12).data,rt=0;for(let P=0;P<R.length;P+=4)rt+=.2126*R[P]+.7152*R[P+1]+.0722*R[P+2];c.setAmbient(rt/(R.length/4)/255)}function at(){if(!z||!L||!B)return;let R=performance.now(),rt=Math.min(.05,(R-(Y||R))/1e3);Y=R;let P=L.videoWidth,Gt=L.videoHeight;if(P&&Gt){let Jt=QA(P,Gt);(l.width!==P||l.height!==Gt)&&c.setSize(P,Gt,Jt),lt();let se=B.update(L,R,P,Gt,Jt);se&&(st=R,j=!0);let vt=a(".sp-to-hint"),oe=R-st<JA;!oe&&vt.dataset.mode!==String(j)&&(vt.dataset.mode=String(j),vt.innerHTML=j?"\uC190\uC774 \uD568\uAED8 \uBCF4\uC774\uB3C4\uB85D<br>\uC870\uAE08\uB9CC \uB5A8\uC5B4\uB728\uB824 \uC8FC\uC138\uC694":"\uBC18\uB300\uCABD \uC190\uBAA9\uC744 \uD654\uBA74 \uAC00\uC6B4\uB370\uC5D0<br>\uBE44\uCDB0 \uC8FC\uC138\uC694"),vt.classList.toggle("is-hide",oe),c.updateAR(se,X,rt),I++%15===0&&Bt(),c.render()}bt()}function bt(){!z||!L||("requestVideoFrameCallback"in L?H=L.requestVideoFrameCallback(at):H=requestAnimationFrame(at))}async function Nt(){if(!A)return;w.hidden=!0,S.disabled=!0;let R=S.querySelector("span");R.textContent="\uCE74\uBA54\uB77C \uC900\uBE44 \uC911\u2026";let rt=window.DeviceOrientationEvent,P=rt?.requestPermission?rt.requestPermission().catch(()=>"denied"):Promise.resolve("granted");try{if(!navigator.mediaDevices?.getUserMedia)throw Object.assign(Error("unsupported"),{name:"NotSupportedError"});await nt(),await P==="granted"&&window.addEventListener("deviceorientation",Tt),R.textContent="\uCC29\uC6A9 \uC900\uBE44 \uC911\u2026";let Gt=await v;B=new Eu(Gt),window.sp.tryonDebug={tracker:B,scene:c},cancelAnimationFrame(d),a(".sp-to-viewport").appendChild(l),c.setVideo(L),c.camera.position.set(0,0,0),c.camera.rotation.set(0,0,0),i.dataset.step="cam",st=0,z=!0,bt()}catch(Gt){console.warn("[tryon] \uCE74\uBA54\uB77C \uC2DC\uC791 \uC2E4\uD328",Gt),k();let Jt=Gt.name;w.textContent=Jt==="NotAllowedError"?"\uCE74\uBA54\uB77C \uAD8C\uD55C\uC774 \uAEBC\uC838 \uC788\uC5B4\uC694. \uBE0C\uB77C\uC6B0\uC800 \uC124\uC815\uC5D0\uC11C \uCE74\uBA54\uB77C\uB97C \uD5C8\uC6A9\uD574 \uC8FC\uC138\uC694.":Jt==="NotSupportedError"?"\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 \uCE74\uBA54\uB77C\uB97C \uC4F8 \uC218 \uC5C6\uC5B4\uC694. Safari \uB098 Chrome \uC5D0\uC11C \uC5F4\uC5B4 \uC8FC\uC138\uC694.":"\uCE74\uBA54\uB77C\uB97C \uC2DC\uC791\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.",w.hidden=!1}finally{S.disabled=!A,R.textContent=A?"\uCE74\uBA54\uB77C\uB85C \uCC29\uC6A9\uD574\uBCF4\uAE30":"\uB85C\uB529 \uC911\uC785\uB2C8\uB2E4. \uC7A0\uC2DC\uB9CC \uAE30\uB2E4\uB824 \uC8FC\uC138\uC694"}}async function nt(){k(),_=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:b,width:{ideal:1280},height:{ideal:720}}}),L=document.createElement("video"),L.muted=!0,L.playsInline=!0,L.setAttribute("playsinline",""),L.srcObject=_,await L.play(),L.videoWidth||await new Promise(R=>L.addEventListener("loadedmetadata",R,{once:!0})),a(".sp-to-cam").classList.toggle("is-front",b==="user")}function k(){z=!1,L&&"cancelVideoFrameCallback"in L&&L.cancelVideoFrameCallback(H),cancelAnimationFrame(H),_?.getTracks().forEach(R=>R.stop()),_=null,L&&(L.srcObject=null,L=null)}function D(){k(),i.dataset.step="intro",a(".sp-to-shot").classList.remove("is-show"),g()}function N(){c.render();let R=l.width,rt=l.height,P=l.getBoundingClientRect(),Gt=Math.max(P.width/R,P.height/rt),Jt=P.width/Gt,se=P.height/Gt,vt=document.createElement("canvas");vt.width=Math.round(Jt),vt.height=Math.round(se);let oe=vt.getContext("2d");b==="user"&&(oe.translate(vt.width,0),oe.scale(-1,1)),oe.drawImage(l,(R-Jt)/2,(rt-se)/2,Jt,se,0,0,vt.width,vt.height),oe.setTransform(1,0,0,1,0,0);let Vt=Math.round(vt.width*.022);return oe.font=`${Vt}px Mada, sans-serif`,oe.fillStyle="rgba(255,255,255,.78)",oe.letterSpacing=`${Vt*.18}px`,oe.fillText("KEEPSAKE STUDIO",Vt*1.6,vt.height-Vt*1.8),new Promise(ee=>vt.toBlob(ee,"image/jpeg",.92))}let G=null,ht="";async function gt(){let R=a(".sp-to-flash");R.classList.add("is-on"),requestAnimationFrame(()=>requestAnimationFrame(()=>R.classList.remove("is-on"))),G=await N(),G&&(ht&&URL.revokeObjectURL(ht),ht=URL.createObjectURL(G),a(".sp-to-shot img").src=ht,a(".sp-to-shot").classList.add("is-show"))}async function T(){if(!G)return;let R=new File([G],"keepsake-try-on.jpg",{type:"image/jpeg"}),rt=navigator;if(rt.share&&rt.canShare?.({files:[R]}))try{await rt.share({files:[R]});return}catch(Gt){if(Gt.name==="AbortError")return}let P=document.createElement("a");P.href=ht,P.download=R.name,document.body.appendChild(P),P.click(),P.remove()}let q=!1;async function U(R){if(q)return;q=!0;let rt=R.textContent;R.disabled=!0,R.textContent="\uB2F4\uB294 \uC911\u2026";try{V(),await e.onCart(t)}finally{q=!1,R.disabled=!1,R.textContent=rt}}i.addEventListener("click",R=>{let rt=R.target.closest("[data-act],[data-metal],[data-chain]");if(!rt)return;if(rt.dataset.metal){t={...t,metal:rt.dataset.metal},c.setSelection(t),h();return}if(rt.dataset.chain){t={...t,chain:rt.dataset.chain},c.setSelection(t),h();return}let P=rt.dataset.act;P==="close"?V():P==="start"?Nt():P==="back"?D():P==="flip"?(b=b==="user"?"environment":"user",z=!1,nt().then(()=>{c.setVideo(L),B?.reset(),z=!0,bt()}).catch(()=>D())):P==="shot"?gt():P==="retake"?a(".sp-to-shot").classList.remove("is-show"):P==="save"?T():P==="view"?(V(),e.onView(t)):P==="cart"&&U(rt)});let Q=()=>{i.dataset.step==="cam"&&(document.hidden?k():nt().then(()=>{c.setVideo(L),z=!0,bt()}).catch(()=>D()))};document.addEventListener("visibilitychange",Q);let K=()=>{i.dataset.step==="intro"&&p()};window.addEventListener("resize",K),history.pushState({spTryOn:!0},"");let dt=()=>V(!0);window.addEventListener("popstate",dt);let ft=!1;function V(R=!1){ft||(ft=!0,k(),cancelAnimationFrame(d),window.removeEventListener("deviceorientation",Tt),window.removeEventListener("popstate",dt),window.removeEventListener("resize",K),document.removeEventListener("visibilitychange",Q),!R&&history.state?.spTryOn&&history.back(),ht&&URL.revokeObjectURL(ht),c?.dispose(),i.classList.remove("is-show"),setTimeout(()=>{i.remove(),n.remove(),document.documentElement.style.overflow=o,um()},350),e.onClose(t))}return()=>V()}function QA(e,t){let n=Number(window.sp?.keepsakeTryonFocal);return(n>0?n:.74)*Math.max(e,t)}window.sp||(window.sp={});window.sp.keepsakeTryon={open:sv};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
