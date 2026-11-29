"use strict";(()=>{var dn={white:"#FCFBF9",ivory:"#F2EEE2",lightIvory:"#FAF7F1",sand:"#E7E1D1",beige:"#C9C2B0",lightGrey:"#E8E6E1",grey:"#B6B3AC",midGrey:"#928F88",taupe:"#8B8469",deepGrey:"#6D6A63",black:"#1F1E1A",lightSage:"#9DA07E",sage:"#868A6F",deepSage:"#5D6756",burgundy:"#33070B"},rv={pageBg:dn.white,selection:dn.ivory,text:dn.black,textMuted:`${dn.black}b3`,accent:dn.sand,headerMenu:dn.black,headerMenuInverse:dn.white,filterInactive:dn.grey,navGray:dn.deepGrey,sectionNavActive:dn.deepSage,tooltipBg:dn.ivory,tooltipText:dn.deepGrey,reviewStar:dn.taupe,cartBtnBg:dn.ivory,btnBorderHover:dn.midGrey,mobileMenuBg:dn.lightIvory},Yt={...rv};function av(){return window.innerWidth<=768}function am(){if(!av())return;let t=window.scrollY,e=document.documentElement.scrollHeight-window.innerHeight,n=t+1<=e?t+1:t-1;n<0||(window.scrollTo(0,n),requestAnimationFrame(()=>window.scrollTo(0,t)))}var Bm=0,ld=1,km=2;var Io=1,zm=2,oa=3,Bs=0,xn=1,Yn=2,cr=0,la=1,cd=2,hd=3,ud=4,Gm=5;var hr=100,Vm=101,Hm=102,Wm=103,Xm=104,qm=200,$m=201,Ym=202,Zm=203,dd=204,fd=205,Km=206,jm=207,Jm=208,Qm=209,e0=210,t0=211,n0=212,i0=213,s0=214,Wl=0,Xl=1,ql=2,Yr=3,$l=4,Yl=5,Zl=6,Kl=7,pd=0,r0=1,a0=2,Ui=0,md=1,gd=2,_d=3,xd=4,vd=5,yd=6,Po=7;var bd=300,ur=301,ca=302,wc=303,Ac=304,Zr=1e3,si=1001,Kr=1002,mn=1003,o0=1004;var Lo=1005;var _n=1006,Tc=1007;var os=1008;var Zn=1009,Md=1010,Sd=1011,ha=1012,Ec=1013,Mi=1014,li=1015,Kn=1016,Cc=1017,Rc=1018,dr=1020,wd=35902,Ad=35899,Td=1021,Ed=1022,Si=1023,is=1026,ls=1027,Ic=1028,Pc=1029,ks=1030,Lc=1031;var Nc=1033,No=33776,Do=33777,Uo=33778,Fo=33779,Dc=35840,Uc=35841,Fc=35842,Oc=35843,Bc=36196,kc=37492,zc=37496,Gc=37488,Vc=37489,Oo=37490,Hc=37491,Wc=37808,Xc=37809,qc=37810,$c=37811,Yc=37812,Zc=37813,Kc=37814,jc=37815,Jc=37816,Qc=37817,eh=37818,th=37819,nh=37820,ih=37821,sh=36492,rh=36494,ah=36495,oh=36283,lh=36284,Bo=36285,ch=36286;var eo=2300,jl=2301,Vl=2302,ju=2303,Ju=2400,Qu=2401,ed=2402;var l0=3200;var hh=0,c0=1,cs="",pn="srgb",ss="srgb-linear",to="linear",It="srgb";var Hl=7680;var h0=519,u0=512,d0=513,f0=514,Cd=515,p0=516,m0=517,Rd=518,Id=519,g0=35044;var Pd="300 es",ri=2e3,no=2001;function ov(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function lv(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function io(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function _0(){let t=io("canvas");return t.style.display="block",t}var om={},jr=null;function Ld(...t){let e="THREE."+t.shift();jr?jr("log",e,...t):console.log(e,...t)}function x0(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function tt(...t){t=x0(t);let e="THREE."+t.shift();if(jr)jr("warn",e,...t);else{let n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function rt(...t){t=x0(t);let e="THREE."+t.shift();if(jr)jr("error",e,...t);else{let n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function ja(...t){let e=t.join(" ");e in om||(om[e]=!0,tt(...t))}function v0(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var y0={[Wl]:Wl,[ql]:Zl,[$l]:$l,[Yr]:Yl,[Xl]:Xl,[Zl]:ql,[Kl]:Kl,[Yl]:Yr},Li=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Eu=Math.PI/180,Jl=180/Math.PI;function ua(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[t&255]+Sn[t>>8&255]+Sn[t>>16&255]+Sn[t>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[n&63|128]+Sn[n>>8&255]+"-"+Sn[n>>16&255]+Sn[n>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function ft(t,e,n){return Math.max(e,Math.min(n,t))}function cv(t,e){return(t%e+e)%e}function Cu(t,e,n){return(1-n)*t+n*e}function b0(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Nd(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hv(t,e){if(e.constructor===Float32Array)return t;let n=Nd(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function uv(t,e){if(e.constructor===Float32Array)return t;let n=Nd(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var kd=class kd{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ft(this.x,e.x,n.x),this.y=ft(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ft(this.x,e,n),this.y=ft(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kd.prototype.isVector2=!0;var le=kd,ai=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*x;g<0&&(u=-u,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let S=Math.acos(g),w=Math.sin(S);m=Math.sin(m*S)/w,o=Math.sin(o*S)/w,l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+x*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+x*o;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return e[n]=o*p+h*d+l*f-c*u,e[n+1]=l*p+h*u+c*d-o*f,e[n+2]=c*p+h*f+o*u-l*d,e[n+3]=h*p-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],d=n[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zd=class zd{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(lm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(lm.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*n-r*s),d=2*(r*i-a*n);return this.x=n+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ft(this.x,e.x,n.x),this.y=ft(this.y,e.y,n.y),this.z=ft(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ft(this.x,e,n),this.y=ft(this.y,e,n),this.z=ft(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ru.copy(this).projectOnVector(e),this.sub(Ru)}reflect(e){return this.sub(Ru.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zd.prototype.isVector3=!0;var B=zd,Ru=new B,lm=new ai,Gd=class Gd{constructor(e,n,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c)}set(e,n,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],S=s[1],w=s[4],v=s[7],R=s[2],A=s[5],_=s[8];return r[0]=a*x+o*S+l*R,r[3]=a*g+o*w+l*A,r[6]=a*m+o*v+l*_,r[1]=c*x+h*S+d*R,r[4]=c*g+h*w+d*A,r[7]=c*m+h*v+d*_,r[2]=u*x+f*S+p*R,r[5]=u*g+f*w+p*A,r[8]=u*m+f*v+p*_,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return n*a*h-n*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=n*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=u*x,e[4]=(h*n-s*l)*x,e[5]=(s*r-o*n)*x,e[6]=f*x,e[7]=(i*l-c*n)*x,e[8]=(a*n-i*r)*x,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return ja("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Iu.makeScale(e,n)),this}rotate(e){return ja("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Iu.makeRotation(-e)),this}translate(e,n){return ja("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Iu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Gd.prototype.isMatrix3=!0;var Ye=Gd,Iu=new Ye,cm=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hm=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dv(){let t={enabled:!0,workingColorSpace:ss,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===It&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===It&&(s.r=$r(s.r),s.g=$r(s.g),s.b=$r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[ss]:{primaries:e,whitePoint:i,transfer:to,toXYZ:cm,fromXYZ:hm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:i,transfer:It,toXYZ:cm,fromXYZ:hm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),t}var _t=dv();function ns(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function $r(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Nr,Ql=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Nr===void 0&&(Nr=io("canvas")),Nr.width=e.width,Nr.height=e.height;let s=Nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Nr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=io("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ns(n[i]/255)*255):n[i]=ns(n[i]);return{data:n,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fv=0,Jr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=ua(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pu(s[a].image)):r.push(Pu(s[a]))}else r=Pu(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function Pu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Ql.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var pv=0,Lu=new B,An=class t extends Li{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=si,s=si,r=_n,a=os,o=Si,l=Zn,c=t.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=ua(),this.name="",this.source=new Jr(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lu).x}get height(){return this.source.getSize(Lu).y}get depth(){return this.source.getSize(Lu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){tt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){tt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zr:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case Kr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zr:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case Kr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=bd;An.DEFAULT_ANISOTROPY=1;var Vd=class Vd{constructor(e=0,n=0,i=0,s=1){this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let w=(c+1)/2,v=(f+1)/2,R=(m+1)/2,A=(h+u)/4,_=(d+x)/4,b=(p+g)/4;return w>v&&w>R?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=A/i,r=_/i):v>R?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=A/s,r=b/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=_/r,s=b/r),this.set(i,s,r,n),this}let S=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(d-x)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ft(this.x,e.x,n.x),this.y=ft(this.y,e.y,n.y),this.z=ft(this.z,e.z,n.z),this.w=ft(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ft(this.x,e,n),this.y=ft(this.y,e,n),this.z=ft(this.z,e,n),this.w=ft(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vd.prototype.isVector4=!0;var Wt=Vd,ec=class extends Li{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Wt(0,0,e,n),this.scissorTest=!1,this.viewport=new Wt(0,0,e,n),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let n={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},e.textures[n].image);this.textures[n].source=new Jr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends ec{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},so=class extends An{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends An{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Sc=class Sc{constructor(e,n,i,s,r,a,o,l,c,h,d,u,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c,h,d,u,f,p,x,g)}set(e,n,i,s,r,a,o,l,c,h,d,u,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sc().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,i=e.elements,s=1/Dr.setFromMatrixColumn(e,0).length(),r=1/Dr.setFromMatrixColumn(e,1).length(),a=1/Dr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;n[0]=l*h,n[4]=-l*d,n[8]=c,n[1]=f+p*c,n[5]=u-x*c,n[9]=-o*l,n[2]=x-u*c,n[6]=p+f*c,n[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;n[0]=u+x*o,n[4]=p*o-f,n[8]=a*c,n[1]=a*d,n[5]=a*h,n[9]=-o,n[2]=f*o-p,n[6]=x+u*o,n[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;n[0]=u-x*o,n[4]=-a*d,n[8]=p+f*o,n[1]=f+p*o,n[5]=a*h,n[9]=x-u*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;n[0]=l*h,n[4]=p*c-f,n[8]=u*c+x,n[1]=l*d,n[5]=x*c+u,n[9]=f*c-p,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;n[0]=l*h,n[4]=x-u*d,n[8]=p*d+f,n[1]=d,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=f*d+p,n[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;n[0]=l*h,n[4]=-d,n[8]=c*h,n[1]=u*d+x,n[5]=a*h,n[9]=f*d-p,n[2]=p*d-f,n[6]=o*h,n[10]=x*d+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mv,e,gv)}lookAt(e,n,i){let s=this.elements;return Gn.subVectors(e,n),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),As.crossVectors(i,Gn),As.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),As.crossVectors(i,Gn)),As.normalize(),vl.crossVectors(Gn,As),s[0]=As.x,s[4]=vl.x,s[8]=Gn.x,s[1]=As.y,s[5]=vl.y,s[9]=Gn.y,s[2]=As.z,s[6]=vl.z,s[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],S=i[3],w=i[7],v=i[11],R=i[15],A=s[0],_=s[4],b=s[8],z=s[12],P=s[1],H=s[5],V=s[9],se=s[13],I=s[2],Y=s[6],Z=s[10],q=s[14],X=s[3],j=s[7],re=s[11],pe=s[15];return r[0]=a*A+o*P+l*I+c*X,r[4]=a*_+o*H+l*Y+c*j,r[8]=a*b+o*V+l*Z+c*re,r[12]=a*z+o*se+l*q+c*pe,r[1]=h*A+d*P+u*I+f*X,r[5]=h*_+d*H+u*Y+f*j,r[9]=h*b+d*V+u*Z+f*re,r[13]=h*z+d*se+u*q+f*pe,r[2]=p*A+x*P+g*I+m*X,r[6]=p*_+x*H+g*Y+m*j,r[10]=p*b+x*V+g*Z+m*re,r[14]=p*z+x*se+g*q+m*pe,r[3]=S*A+w*P+v*I+R*X,r[7]=S*_+w*H+v*Y+R*j,r[11]=S*b+w*V+v*Z+R*re,r[15]=S*z+w*se+v*q+R*pe,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],S=l*f-c*u,w=o*f-c*d,v=o*u-l*d,R=a*f-c*h,A=a*u-l*h,_=a*d-o*h;return n*(x*S-g*w+m*v)-i*(p*S-g*R+m*A)+s*(p*w-x*R+m*_)-r*(p*v-x*A+g*_)}determinantAffine(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return n*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],S=n*o-i*a,w=n*l-s*a,v=n*c-r*a,R=i*l-s*o,A=i*c-r*o,_=s*c-r*l,b=h*x-d*p,z=h*g-u*p,P=h*m-f*p,H=d*g-u*x,V=d*m-f*x,se=u*m-f*g,I=S*se-w*V+v*H+R*P-A*z+_*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/I;return e[0]=(o*se-l*V+c*H)*Y,e[1]=(s*V-i*se-r*H)*Y,e[2]=(x*_-g*A+m*R)*Y,e[3]=(u*A-d*_-f*R)*Y,e[4]=(l*P-a*se-c*z)*Y,e[5]=(n*se-s*P+r*z)*Y,e[6]=(g*v-p*_-m*w)*Y,e[7]=(h*_-u*v+f*w)*Y,e[8]=(a*V-o*P+c*b)*Y,e[9]=(i*P-n*V-r*b)*Y,e[10]=(p*A-x*v+m*S)*Y,e[11]=(d*v-h*A-f*S)*Y,e[12]=(o*z-a*H-l*b)*Y,e[13]=(n*H-i*z+s*b)*Y,e[14]=(x*w-p*R-g*S)*Y,e[15]=(h*R-d*w+u*S)*Y,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,x=a*h,g=a*d,m=o*d,S=l*c,w=l*h,v=l*d,R=i.x,A=i.y,_=i.z;return s[0]=(1-(x+m))*R,s[1]=(f+v)*R,s[2]=(p-w)*R,s[3]=0,s[4]=(f-v)*A,s[5]=(1-(u+m))*A,s[6]=(g+S)*A,s[7]=0,s[8]=(p+w)*_,s[9]=(g-S)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=Dr.set(s[0],s[1],s[2]).length(),o=Dr.set(s[4],s[5],s[6]).length(),l=Dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gi.copy(this);let c=1/a,h=1/o,d=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=d,gi.elements[9]*=d,gi.elements[10]*=d,n.setFromRotationMatrix(gi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,s,r,a,o=ri,l=!1){let c=this.elements,h=2*r/(n-e),d=2*r/(i-s),u=(n+e)/(n-e),f=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ri)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===no)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=ri,l=!1){let c=this.elements,h=2/(n-e),d=2/(i-s),u=-(n+e)/(n-e),f=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ri)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===no)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Sc.prototype.isMatrix4=!0;var St=Sc,Dr=new B,gi=new St,mv=new B(0,0,0),gv=new B(1,1,1),As=new B,vl=new B,Gn=new B,um=new St,dm=new ai,rs=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return um.makeRotationFromQuaternion(e),this.setFromRotationMatrix(um,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return dm.setFromEuler(this),this.setFromQuaternion(dm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rs.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_v=0,fm=new B,Ur=new ai,Ki=new St,yl=new B,Wa=new B,xv=new B,vv=new ai,pm=new B(1,0,0),mm=new B(0,1,0),gm=new B(0,0,1),_m={type:"added"},yv={type:"removed"},Fr={type:"childadded",child:null},Nu={type:"childremoved",child:null},oi=class t extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=ua(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new B,n=new rs,i=new ai,s=new B(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new Ye}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ur.setFromAxisAngle(e,n),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(e,n){return Ur.setFromAxisAngle(e,n),this.quaternion.premultiply(Ur),this}rotateX(e){return this.rotateOnAxis(pm,e)}rotateY(e){return this.rotateOnAxis(mm,e)}rotateZ(e){return this.rotateOnAxis(gm,e)}translateOnAxis(e,n){return fm.copy(e).applyQuaternion(this.quaternion),this.position.add(fm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(pm,e)}translateY(e){return this.translateOnAxis(mm,e)}translateZ(e){return this.translateOnAxis(gm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?yl.copy(e):yl.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Wa,yl,this.up):Ki.lookAt(yl,Wa,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(Ki),this.quaternion.premultiply(Ur.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_m),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(yv),Nu.child=e,this.dispatchEvent(Nu),Nu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_m),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,e,xv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,vv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let n=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};oi.DEFAULT_UP=new B(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},bv={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=n.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new Hn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},M0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},bl={h:0,s:0,l:0};function Du(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var at=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=_t.workingColorSpace){return this.r=e,this.g=n,this.b=i,_t.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=_t.workingColorSpace){if(e=cv(e,1),n=ft(n,0,1),i=ft(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=Du(a,r,e+1/3),this.g=Du(a,r,e),this.b=Du(a,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,n=pn){function i(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=pn){let i=M0[e.toLowerCase()];return i!==void 0?this.setHex(i,n):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return _t.workingToColorSpace(wn.copy(this),e),Math.round(ft(wn.r*255,0,255))*65536+Math.round(ft(wn.g*255,0,255))*256+Math.round(ft(wn.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=_t.workingColorSpace){_t.workingToColorSpace(wn.copy(this),n);let i=wn.r,s=wn.g,r=wn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=_t.workingColorSpace){return _t.workingToColorSpace(wn.copy(this),n),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=pn){_t.workingToColorSpace(wn.copy(this),e);let n=wn.r,i=wn.g,s=wn.b;return e!==pn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Ts),this.setHSL(Ts.h+e,Ts.s+n,Ts.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Ts),e.getHSL(bl);let i=Cu(Ts.h,bl.h,n),s=Cu(Ts.s,bl.s,n),r=Cu(Ts.l,bl.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new at;at.NAMES=M0;var ea=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},_i=new B,ji=new B,Uu=new B,Ji=new B,Or=new B,Br=new B,xm=new B,Fu=new B,Ou=new B,Bu=new B,ku=new Wt,zu=new Wt,Gu=new Wt,Is=class t{constructor(e=new B,n=new B,i=new B){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),_i.subVectors(e,n),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){_i.subVectors(s,n),ji.subVectors(i,n),Uu.subVectors(e,n);let a=_i.dot(_i),o=_i.dot(ji),l=_i.dot(Uu),c=ji.dot(ji),h=ji.dot(Uu),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(a,Ji.y),l.addScaledVector(o,Ji.z),l)}static getInterpolatedAttribute(e,n,i,s,r,a){return ku.setScalar(0),zu.setScalar(0),Gu.setScalar(0),ku.fromBufferAttribute(e,n),zu.fromBufferAttribute(e,i),Gu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ku,r.x),a.addScaledVector(zu,r.y),a.addScaledVector(Gu,r.z),a}static isFrontFacing(e,n,i,s){return _i.subVectors(i,n),ji.subVectors(e,n),_i.cross(ji).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),_i.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;Or.subVectors(s,i),Br.subVectors(r,i),Fu.subVectors(e,i);let l=Or.dot(Fu),c=Br.dot(Fu);if(l<=0&&c<=0)return n.copy(i);Ou.subVectors(e,s);let h=Or.dot(Ou),d=Br.dot(Ou);if(h>=0&&d<=h)return n.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),n.copy(i).addScaledVector(Or,a);Bu.subVectors(e,r);let f=Or.dot(Bu),p=Br.dot(Bu);if(p>=0&&f<=p)return n.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),n.copy(i).addScaledVector(Br,o);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return xm.subVectors(r,s),o=(d-h)/(d-h+(f-p)),n.copy(s).addScaledVector(xm,o);let m=1/(g+x+u);return a=x*m,o=u*m,n.copy(i).addScaledVector(Or,a).addScaledVector(Br,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ni=class{constructor(e=new B(1/0,1/0,1/0),n=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(xi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(xi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=xi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ml.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ml.copy(i.boundingBox)),Ml.applyMatrix4(e.matrixWorld),this.union(Ml)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xa),Sl.subVectors(this.max,Xa),kr.subVectors(e.a,Xa),zr.subVectors(e.b,Xa),Gr.subVectors(e.c,Xa),Es.subVectors(zr,kr),Cs.subVectors(Gr,zr),Js.subVectors(kr,Gr);let n=[0,-Es.z,Es.y,0,-Cs.z,Cs.y,0,-Js.z,Js.y,Es.z,0,-Es.x,Cs.z,0,-Cs.x,Js.z,0,-Js.x,-Es.y,Es.x,0,-Cs.y,Cs.x,0,-Js.y,Js.x,0];return!Vu(n,kr,zr,Gr,Sl)||(n=[1,0,0,0,1,0,0,0,1],!Vu(n,kr,zr,Gr,Sl))?!1:(wl.crossVectors(Es,Cs),n=[wl.x,wl.y,wl.z],Vu(n,kr,zr,Gr,Sl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new B,new B,new B,new B,new B,new B,new B,new B],xi=new B,Ml=new Ni,kr=new B,zr=new B,Gr=new B,Es=new B,Cs=new B,Js=new B,Xa=new B,Sl=new B,wl=new B,Qs=new B;function Vu(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){Qs.fromArray(t,r);let o=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=e.dot(Qs),c=n.dot(Qs),h=i.dot(Qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Jt=new B,Al=new le,Mv=0,Wn=class extends Li{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mv++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=g0,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=e!==void 0?Nd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Al.fromBufferAttribute(this,n),Al.applyMatrix3(e),this.setXY(n,Al.x,Al.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyMatrix3(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyMatrix4(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyNormalMatrix(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.transformDirection(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):hv(e,this.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):uv(e,this.array)}};var ao=class extends Wn{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var oo=class extends Wn{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var vt=class extends Wn{constructor(e,n,i){super(new Float32Array(e),n,i)}},Sv=new Ni,qa=new B,Hu=new B,Ps=class{constructor(e=new B,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):Sv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qa.subVectors(e,this.center);let n=qa.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(qa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qa.copy(e.center).add(Hu)),this.expandByPoint(qa.copy(e.center).sub(Hu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wv=0,ii=new St,Wu=new oi,Vr=new B,Vn=new Ni,$a=new Ni,fn=new B,nn=class t extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wv++}),this.uuid=ua(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ov(e)?oo:ao)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,n,i){return ii.makeTranslation(e,n,i),this.applyMatrix4(ii),this}scale(e,n,i){return ii.makeScale(e,n,i),this.applyMatrix4(ii),this}lookAt(e){return Wu.lookAt(e),Wu.updateMatrix(),this.applyMatrix4(Wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(i,3))}else{let i=Math.min(e.length,n.count);for(let s=0;s<i;s++){let r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];$a.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(Vn.min,$a.min),Vn.expandByPoint(fn),fn.addVectors(Vn.max,$a.max),Vn.expandByPoint(fn)):(Vn.expandByPoint($a.min),Vn.expandByPoint($a.max))}Vn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(fn));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)fn.fromBufferAttribute(o,c),l&&(Vr.fromBufferAttribute(e,c),fn.add(Vr)),s=Math.max(s,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Wn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new B,l[z]=new B;let h=new B,d=new B,u=new B,f=new le,p=new le,x=new le,g=new B,m=new B;function S(z,P,H){c[z]=c[P]=c[H]=1,h.fromBufferAttribute(i,z),d.fromBufferAttribute(i,P),u.fromBufferAttribute(i,H),f.fromBufferAttribute(r,z),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,H),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let V=1/(p.x*x.y-x.x*p.y);isFinite(V)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(V),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(V),o[z].add(g),o[P].add(g),o[H].add(g),l[z].add(m),l[P].add(m),l[H].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let z=0,P=w.length;z<P;++z){let H=w[z],V=H.start,se=H.count;for(let I=V,Y=V+se;I<Y;I+=3)S(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let v=new B,R=new B,A=new B,_=new B;function b(z){A.fromBufferAttribute(s,z),_.copy(A);let P=o[z];v.copy(P),v.sub(A.multiplyScalar(A.dot(P))).normalize(),R.crossVectors(_,P);let V=R.dot(l[z])<0?-1:1;a.setXYZW(z,v.x,v.y,v.z,V)}for(let z=0,P=i.count;z<P;++z)c[z]&&b(z);this._transformed=!0}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Wn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,x),a.fromBufferAttribute(n,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=n.count;u<f;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)fn.fromBufferAttribute(e,n),fn.normalize(),e.setXYZ(n,fn.x,fn.y,fn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new Wn(u,h,d)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xu=new B,Av=new B,Tv=new Ye,vi=class{constructor(e=new B(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=Xu.subVectors(i,n).cross(Av.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){let s=e.delta(Xu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||Tv.getNormalMatrix(e),s=this.coplanarPoint(Xu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ev=0,Ls=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ev++}),this.uuid=ua(),this.name="",this.type="Material",this.blending=la,this.side=Bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dd,this.blendDst=fd,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=h0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hl,this.stencilZFail=Hl,this.stencilZPass=Hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){tt(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){tt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new at().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new vi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new le().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var es=new B,qu=new B,Tl=new B,El=new B,nc=class{constructor(e=new B,n=new B(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=es.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,n),es.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){qu.copy(e).add(n).multiplyScalar(.5),Tl.copy(n).sub(e).normalize(),El.copy(this.origin).sub(qu);let r=e.distanceTo(n)*.5,a=-this.direction.dot(Tl),o=El.dot(this.direction),l=-El.dot(Tl),c=El.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(qu).addScaledVector(Tl,u),f}intersectSphere(e,n){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let i=es.dot(this.direction),s=es.dot(es)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,n,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=n.x-a.x,x=n.y-a.y,g=n.z-a.z,m=i.x-a.x,S=i.y-a.y,w=i.z-a.z,v=Math.abs(l),R=Math.abs(c),A=Math.abs(h),_,b,z,P,H,V,se,I,Y,Z,q,X;if(v>=R&&v>=A?(z=l,V=d,Y=p,X=m,l>=0?(_=c,b=h,P=u,H=f,se=x,I=g,Z=S,q=w):(_=h,b=c,P=f,H=u,se=g,I=x,Z=w,q=S)):R>=A?(z=c,V=u,Y=x,X=S,c>=0?(_=h,b=l,P=f,H=d,se=g,I=p,Z=w,q=m):(_=l,b=h,P=d,H=f,se=p,I=g,Z=m,q=w)):(z=h,V=f,Y=g,X=w,h>=0?(_=l,b=c,P=d,H=u,se=p,I=x,Z=m,q=S):(_=c,b=l,P=u,H=d,se=x,I=p,Z=S,q=m)),z===0)return null;let j=_/z,re=b/z,pe=1/z,Le=P-j*V,Be=H-re*V,ae=se-j*Y,be=I-re*Y,Ne=Z-j*X,ee=q-re*X,k=Ne*be-ee*ae,N=Le*ee-Be*Ne,L=ae*Be-be*Le;if(s){if(k<0||N<0||L<0)return null}else if((k<0||N<0||L<0)&&(k>0||N>0||L>0))return null;let G=k+N+L;if(G===0)return null;let de=pe*(k*V+N*Y+L*X);return(G>0?de<0:de>0)?null:this.at(de/G,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yi=class extends Ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vm=new St,er=new nc,Cl=new Ps,ym=new B,Rl=new B,Il=new B,Pl=new B,$u=new B,Ll=new B,bm=new B,Nl=new B,kt=class extends oi{constructor(e=new nn,n=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ll.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&($u.fromBufferAttribute(d,e),a?Ll.addScaledVector($u,h):Ll.addScaledVector($u.sub(n),h))}n.add(Ll)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(r),er.copy(e.ray).recast(e.near),!(Cl.containsPoint(er.origin)===!1&&(er.intersectSphere(Cl,ym)===null||er.origin.distanceToSquared(ym)>(e.far-e.near)**2))&&(vm.copy(r).invert(),er.copy(e.ray).applyMatrix4(vm),!(i.boundingBox!==null&&er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,er)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),w=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=S,R=w;v<R;v+=3){let A=o.getX(v),_=o.getX(v+1),b=o.getX(v+2);s=Dl(this,m,e,i,c,h,d,A,_,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let S=o.getX(g),w=o.getX(g+1),v=o.getX(g+2);s=Dl(this,a,e,i,c,h,d,S,w,v),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=S,R=w;v<R;v+=3){let A=v,_=v+1,b=v+2;s=Dl(this,m,e,i,c,h,d,A,_,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let S=g,w=g+1,v=g+2;s=Dl(this,a,e,i,c,h,d,S,w,v),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function Cv(t,e,n,i,s,r,a,o){let l;if(e.side===xn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Bs,o),l===null)return null;Nl.copy(o),Nl.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Nl);return c<n.near||c>n.far?null:{distance:c,point:Nl.clone(),object:t}}function Dl(t,e,n,i,s,r,a,o,l,c){t.getVertexPosition(o,Rl),t.getVertexPosition(l,Il),t.getVertexPosition(c,Pl);let h=Cv(t,e,n,i,Rl,Il,Pl,bm);if(h){let d=new B;Is.getBarycoord(bm,Rl,Il,Pl,d),s&&(h.uv=Is.getInterpolatedAttribute(s,o,l,c,d,new le)),r&&(h.uv1=Is.getInterpolatedAttribute(r,o,l,c,d,new le)),a&&(h.normal=Is.getInterpolatedAttribute(a,o,l,c,d,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};Is.getNormal(Rl,Il,Pl,u.normal),h.face=u,h.barycoord=d}return h}var lo=class extends An{constructor(e=null,n=1,i=1,s,r,a,o,l,c=mn,h=mn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ta=class extends Wn{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hr=new St,Mm=new St,Ul=[],Sm=new Ni,Rv=new St,Ya=new kt,Za=new Ps,co=class extends kt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new ta(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Rv)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Hr),Sm.copy(e.boundingBox).applyMatrix4(Hr),this.boundingBox.union(Sm)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ps),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Hr),Za.copy(e.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Za)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,n){let i=this.matrixWorld,s=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(i),e.ray.intersectsSphere(Za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hr),Mm.multiplyMatrices(i,Hr),Ya.matrixWorld=Mm,Ya.raycast(e,Ul);for(let a=0,o=Ul.length;a<o;a++){let l=Ul[a];l.instanceId=r,l.object=this,n.push(l)}Ul.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new ta(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new lo(new Float32Array(s*this.count),s,this.count,Ic,li));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},tr=new Ps,Iv=new le(.5,.5),Fl=new B,nr=class{constructor(e=new vi,n=new vi,i=new vi,s=new vi,r=new vi,a=new vi){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=ri,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],S=r[12],w=r[13],v=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,m-p,R-S).normalize(),s[1].setComponents(c+a,f+h,m+p,R+S).normalize(),s[2].setComponents(c+o,f+d,m+x,R+w).normalize(),s[3].setComponents(c-o,f-d,m-x,R-w).normalize(),i)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,f-u,m-g,R-v).normalize();else if(s[4].setComponents(c-l,f-u,m-g,R-v).normalize(),n===ri)s[5].setComponents(c+l,f+u,m+g,R+v).normalize();else if(n===no)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(e){tr.center.set(0,0,0);let n=Iv.distanceTo(e.center);return tr.radius=.7071067811865476+n,tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Fl.x=s.normal.x>0?e.max.x:e.min.x,Fl.y=s.normal.y>0?e.max.y:e.min.y,Fl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wm=new St,ic=class t{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let n=e.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let r=n[s];wm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new nr),i[s].setFromProjectionMatrix(wm,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let n=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)n[s]===void 0&&(n[s]=new nr),n[s].copy(i[s]);return this._count=e._count,this}clone(){return new t().copy(this)}};var ho=class extends An{constructor(e,n,i,s,r=_n,a=_n,o,l,c){super(e,n,i,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function d(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var uo=class extends An{constructor(e=[],n=ur,i,s,r,a,o,l,c,h){super(e,n,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fo=class extends An{constructor(e,n,i,s,r,a,o,l,c){super(e,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var as=class extends An{constructor(e,n,i=Mi,s,r,a,o=mn,l=mn,c,h=is,d=1){if(h!==is&&h!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:n,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}},po=class extends as{constructor(e,n=Mi,i=ur,s,r,a=mn,o=mn,l,c=is){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,n,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mo=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ns=class t extends nn{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,n,e,a,r,0),p("z","y","x",1,-1,i,n,-e,a,r,1),p("x","z","y",1,1,e,i,n,s,a,2),p("x","z","y",1,-1,e,i,-n,s,a,3),p("x","y","z",1,-1,e,n,i,s,r,4),p("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(d,2));function p(x,g,m,S,w,v,R,A,_,b,z){let P=v/_,H=R/b,V=v/2,se=R/2,I=A/2,Y=_+1,Z=b+1,q=0,X=0,j=new B;for(let re=0;re<Z;re++){let pe=re*H-se;for(let Le=0;Le<Y;Le++){let Be=Le*P-V;j[x]=Be*S,j[g]=pe*w,j[m]=I,c.push(j.x,j.y,j.z),j[x]=0,j[g]=0,j[m]=A>0?1:-1,h.push(j.x,j.y,j.z),d.push(Le/_),d.push(1-re/b),q+=1}}for(let re=0;re<b;re++)for(let pe=0;pe<_;pe++){let Le=u+pe+Y*re,Be=u+pe+Y*(re+1),ae=u+(pe+1)+Y*(re+1),be=u+(pe+1)+Y*re;l.push(Le,Be,be),l.push(Be,ae,be),X+=6}o.addGroup(f,X,z),f+=X,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ir=class t extends nn{constructor(e=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],g=i/2,m=0;S(),a===!1&&(e>0&&w(!0),n>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(f,2));function S(){let v=new B,R=new B,A=0,_=(n-e)/i;for(let b=0;b<=r;b++){let z=[],P=b/r,H=P*(n-e)+e;for(let V=0;V<=s;V++){let se=V/s,I=se*l+o,Y=Math.sin(I),Z=Math.cos(I);R.x=H*Y,R.y=-P*i+g,R.z=H*Z,d.push(R.x,R.y,R.z),v.set(Y,_,Z).normalize(),u.push(v.x,v.y,v.z),f.push(se,1-P),z.push(p++)}x.push(z)}for(let b=0;b<s;b++)for(let z=0;z<r;z++){let P=x[z][b],H=x[z+1][b],V=x[z+1][b+1],se=x[z][b+1];(e>0||z!==0)&&(h.push(P,H,se),A+=3),(n>0||z!==r-1)&&(h.push(H,V,se),A+=3)}c.addGroup(m,A,0),m+=A}function w(v){let R=p,A=new le,_=new B,b=0,z=v===!0?e:n,P=v===!0?1:-1;for(let V=1;V<=s;V++)d.push(0,g*P,0),u.push(0,P,0),f.push(.5,.5),p++;let H=p;for(let V=0;V<=s;V++){let I=V/s*l+o,Y=Math.cos(I),Z=Math.sin(I);_.x=z*Z,_.y=g*P,_.z=z*Y,d.push(_.x,_.y,_.z),u.push(0,P,0),A.x=Y*.5+.5,A.y=Z*.5*P+.5,f.push(A.x,A.y),p++}for(let V=0;V<s;V++){let se=R+V,I=H+V;v===!0?h.push(I,I+1,se):h.push(I+1,I,se),b+=3}c.addGroup(m,b,v===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=n||(a.isVector2?new le:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new B,s=[],r=[],a=[],o=new B,l=new St;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ft(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(n===!0){let f=Math.acos(ft(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},na=class extends qn{constructor(e=0,n=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new le){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sc=class extends na{constructor(e,n,i,s,r,a){super(e,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Dd(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var Am=new B,Tm=new B,Yu=new Dd,Zu=new Dd,Ku=new Dd,sr=class extends qn{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new B){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Tm.subVectors(s[0],s[1]).add(s[0]),c=Tm);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Am.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Am),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Yu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,g),Zu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,g),Ku.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Yu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Zu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ku.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Yu.calc(l),Zu.calc(l),Ku.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Em(t,e,n,i,s){let r=(i-e)*.5,a=(s-n)*.5,o=t*t,l=t*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*t+n}function Pv(t,e){let n=1-t;return n*n*e}function Lv(t,e){return 2*(1-t)*t*e}function Nv(t,e){return t*t*e}function Ja(t,e,n,i){return Pv(t,e)+Lv(t,n)+Nv(t,i)}function Dv(t,e){let n=1-t;return n*n*n*e}function Uv(t,e){let n=1-t;return 3*n*n*t*e}function Fv(t,e){return 3*(1-t)*t*t*e}function Ov(t,e){return t*t*t*e}function Qa(t,e,n,i,s){return Dv(t,e)+Uv(t,n)+Fv(t,i)+Ov(t,s)}var go=class extends qn{constructor(e=new le,n=new le,i=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new le){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qa(e,s.x,r.x,a.x,o.x),Qa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rc=class extends qn{constructor(e=new B,n=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new B){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qa(e,s.x,r.x,a.x,o.x),Qa(e,s.y,r.y,a.y,o.y),Qa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_o=class extends qn{constructor(e=new le,n=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new le){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new le){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ac=class extends qn{constructor(e=new B,n=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new B){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new B){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends qn{constructor(e=new le,n=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new le){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Ja(e,s.x,r.x,a.x),Ja(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends qn{constructor(e=new B,n=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new B){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Ja(e,s.x,r.x,a.x),Ja(e,s.y,r.y,a.y),Ja(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new le){let i=n,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Em(o,l.x,c.x,h.x,d.x),Em(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new le().fromArray(s))}return this}},oc=Object.freeze({__proto__:null,ArcCurve:sc,CatmullRomCurve3:sr,CubicBezierCurve:go,CubicBezierCurve3:rc,EllipseCurve:na,LineCurve:_o,LineCurve3:ac,QuadraticBezierCurve:xo,QuadraticBezierCurve3:vo,SplineCurve:yo}),lc=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oc[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(new oc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Di=class extends lc{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new _o(this.currentPoint.clone(),new le(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,s){let r=new xo(this.currentPoint.clone(),new le(e,n),new le(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,n,i,s,r,a){let o=new go(this.currentPoint.clone(),new le(e,n),new le(i,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new yo(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,s,r,a),this}absarc(e,n,i,s,r,a){return this.absellipse(e,n,i,i,s,r,a),this}ellipse(e,n,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,n+h,i,s,r,a,o,l),this}absellipse(e,n,i,s,r,a,o,l){let c=new na(e,n,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bo=class extends Di{constructor(e){super(e),this.uuid=ua(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(new Di().fromJSON(s))}return this}};function Bv(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=S0(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Hv(t,e,r,n)),t.length>80*n){o=t[0],l=t[1];let h=o,d=l;for(let u=n;u<s;u+=n){let f=t[u],p=t[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Mo(r,a,n,o,l,c,0),a}function S0(t,e,n,i,s){let r;if(s===ey(t,e,n,i)>0)for(let a=e;a<n;a+=i)r=Cm(a/i|0,t[a],t[a+1],r);else for(let a=n-i;a>=e;a-=i)r=Cm(a/i|0,t[a],t[a+1],r);return r&&ia(r,r.next)&&(wo(r),r=r.next),r}function rr(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(ia(n,n.next)||Ht(n.prev,n,n.next)===0)){if(wo(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Mo(t,e,n,i,s,r,a){if(!t)return;!a&&r&&Yv(t,i,s,r);let o=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(r?zv(t,i,s,r):kv(t)){e.push(l.i,t.i,c.i),wo(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=Gv(rr(t),e),Mo(t,e,n,i,s,r,2)):a===2&&Vv(t,e,n,i,s,r):Mo(rr(t),e,n,i,s,r,1);break}}}function kv(t){let e=t.prev,n=t,i=t.next;if(Ht(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Ka(s,o,r,l,a,c,p.x,p.y)&&Ht(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function zv(t,e,n,i){let s=t.prev,r=t,a=t.next;if(Ht(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),x=Math.max(o,l,c),g=Math.max(h,d,u),m=td(f,p,e,n,i),S=td(x,g,e,n,i),w=t.prevZ,v=t.nextZ;for(;w&&w.z>=m&&v&&v.z<=S;){if(w.x>=f&&w.x<=x&&w.y>=p&&w.y<=g&&w!==s&&w!==a&&Ka(o,h,l,d,c,u,w.x,w.y)&&Ht(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Ka(o,h,l,d,c,u,v.x,v.y)&&Ht(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=m;){if(w.x>=f&&w.x<=x&&w.y>=p&&w.y<=g&&w!==s&&w!==a&&Ka(o,h,l,d,c,u,w.x,w.y)&&Ht(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Ka(o,h,l,d,c,u,v.x,v.y)&&Ht(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Gv(t,e){let n=t;do{let i=n.prev,s=n.next.next;!ia(i,s)&&A0(i,n,n.next,s)&&So(i,s)&&So(s,i)&&(e.push(i.i,n.i,s.i),wo(n),wo(n.next),n=t=s),n=n.next}while(n!==t);return rr(n)}function Vv(t,e,n,i,s,r){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&jv(a,o)){let l=T0(a,o);a=rr(a,a.next),l=rr(l,l.next),Mo(a,e,n,i,s,r,0),Mo(l,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function Hv(t,e,n,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:t.length,c=S0(t,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Kv(c))}s.sort(Wv);for(let r=0;r<s.length;r++)n=Xv(s[r],n);return n}function Wv(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}return n}function Xv(t,e){let n=qv(t,e);if(!n)return e;let i=T0(n,t);return rr(i,i.next),rr(n,n.next)}function qv(t,e){let n=e,i=t.x,s=t.y,r=-1/0,a;if(ia(t,n))return n;do{if(ia(t,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r&&(r=d,a=n.x<n.next.x?n:n.next,d===i))return a}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&w0(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);So(n,t)&&(d<h||d===h&&(n.x>a.x||n.x===a.x&&$v(a,n)))&&(a=n,h=d)}n=n.next}while(n!==o);return a}function $v(t,e){return Ht(t.prev,t,e.prev)<0&&Ht(e.next,t,t.next)<0}function Yv(t,e,n,i){let s=t;do s.z===0&&(s.z=td(s.x,s.y,e,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,Zv(s)}function Zv(t){let e,n=1;do{let i=t,s;t=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:t=s,s.prevZ=r,r=s;i=a}r.nextZ=null,n*=2}while(e>1);return t}function td(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Kv(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function w0(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Ka(t,e,n,i,s,r,a,o){return!(t===a&&e===o)&&w0(t,e,n,i,s,r,a,o)}function jv(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Jv(t,e)&&(So(t,e)&&So(e,t)&&Qv(t,e)&&(Ht(t.prev,t,e.prev)||Ht(t,e.prev,e))||ia(t,e)&&Ht(t.prev,t,t.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function ia(t,e){return t.x===e.x&&t.y===e.y}function A0(t,e,n,i){let s=Bl(Ht(t,e,n)),r=Bl(Ht(t,e,i)),a=Bl(Ht(n,i,t)),o=Bl(Ht(n,i,e));return!!(s!==r&&a!==o||s===0&&Ol(t,n,e)||r===0&&Ol(t,i,e)||a===0&&Ol(n,t,i)||o===0&&Ol(n,e,i))}function Ol(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Bl(t){return t>0?1:t<0?-1:0}function Jv(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&A0(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function So(t,e){return Ht(t.prev,t,t.next)<0?Ht(t,e,t.next)>=0&&Ht(t,t.prev,e)>=0:Ht(t,e,t.prev)<0||Ht(t,t.next,e)<0}function Qv(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function T0(t,e){let n=nd(t.i,t.x,t.y),i=nd(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Cm(t,e,n,i){let s=nd(t,e,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function wo(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function nd(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ey(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}var id=class{static triangulate(e,n,i=2){return Bv(e,n,i)}},Pi=class t{static area(e){let n=e.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],s=[],r=[];Rm(e),Im(i,e);let a=e.length;n.forEach(Rm);for(let l=0;l<n.length;l++)s.push(a),a+=n[l].length,Im(i,n[l]);let o=id.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Rm(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Im(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var Ao=class t extends nn{constructor(e=new bo([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new vt(s,3)),this.setAttribute("uv",new vt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,d=n.depth!==void 0?n.depth:1,u=n.bevelEnabled!==void 0?n.bevelEnabled:!0,f=n.bevelThickness!==void 0?n.bevelThickness:.2,p=n.bevelSize!==void 0?n.bevelSize:f-.1,x=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,m=n.extrudePath,S=n.UVGenerator!==void 0?n.UVGenerator:ty,w,v=!1,R,A,_,b;if(m){w=m.getSpacedPoints(h),v=!0,u=!1;let T=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(h,T),A=new B,_=new B,b=new B}u||(g=0,f=0,p=0,x=0);let z=o.extractPoints(c),P=z.shape,H=z.holes;if(!Pi.isClockWise(P)){P=P.reverse();for(let T=0,$=H.length;T<$;T++){let F=H[T];Pi.isClockWise(F)&&(H[T]=F.reverse())}}function se(T){let F=10000000000000001e-36,Q=T[0];for(let K=1;K<=T.length;K++){let ue=K%T.length,ce=T[ue],E=ce.x-Q.x,D=ce.y-Q.y,ne=E*E+D*D,U=Math.max(Math.abs(ce.x),Math.abs(ce.y),Math.abs(Q.x),Math.abs(Q.y)),et=F*U*U;if(ne<=et){T.splice(ue,1),K--;continue}Q=ce}}se(P),H.forEach(se);let I=H.length,Y=P;for(let T=0;T<I;T++){let $=H[T];P=P.concat($)}function Z(T,$,F){return $||rt("ExtrudeGeometry: vec does not exist"),T.clone().addScaledVector($,F)}let q=P.length;function X(T,$,F){let Q,K,ue,ce=T.x-$.x,E=T.y-$.y,D=F.x-T.x,ne=F.y-T.y,U=ce*ce+E*E,et=ce*ne-E*D;if(Math.abs(et)>Number.EPSILON){let je=Math.sqrt(U),it=Math.sqrt(D*D+ne*ne),ve=$.x-E/je,pt=$.y+ce/je,Xe=F.x-ne/it,st=F.y+D/it,C=((Xe-ve)*ne-(st-pt)*D)/(ce*ne-E*D);Q=ve+ce*C-T.x,K=pt+E*C-T.y;let y=Q*Q+K*K;if(y<=2)return new le(Q,K);ue=Math.sqrt(y/2)}else{let je=!1;ce>Number.EPSILON?D>Number.EPSILON&&(je=!0):ce<-Number.EPSILON?D<-Number.EPSILON&&(je=!0):Math.sign(E)===Math.sign(ne)&&(je=!0),je?(Q=-E,K=ce,ue=Math.sqrt(U)):(Q=ce,K=E,ue=Math.sqrt(U/2))}return new le(Q/ue,K/ue)}let j=[];for(let T=0,$=Y.length,F=$-1,Q=T+1;T<$;T++,F++,Q++)F===$&&(F=0),Q===$&&(Q=0),j[T]=X(Y[T],Y[F],Y[Q]);let re=[],pe,Le=j.concat();for(let T=0,$=I;T<$;T++){let F=H[T];pe=[];for(let Q=0,K=F.length,ue=K-1,ce=Q+1;Q<K;Q++,ue++,ce++)ue===K&&(ue=0),ce===K&&(ce=0),pe[Q]=X(F[Q],F[ue],F[ce]);re.push(pe),Le=Le.concat(pe)}let Be;if(g===0)Be=Pi.triangulateShape(Y,H);else{let T=[],$=[];for(let F=0;F<g;F++){let Q=F/g,K=f*Math.cos(Q*Math.PI/2),ue=p*Math.sin(Q*Math.PI/2)+x;for(let ce=0,E=Y.length;ce<E;ce++){let D=Z(Y[ce],j[ce],ue);N(D.x,D.y,-K),Q===0&&T.push(D)}for(let ce=0,E=I;ce<E;ce++){let D=H[ce];pe=re[ce];let ne=[];for(let U=0,et=D.length;U<et;U++){let je=Z(D[U],pe[U],ue);N(je.x,je.y,-K),Q===0&&ne.push(je)}Q===0&&$.push(ne)}}Be=Pi.triangulateShape(T,$)}let ae=Be.length,be=p+x;for(let T=0;T<q;T++){let $=u?Z(P[T],Le[T],be):P[T];v?(_.copy(R.normals[0]).multiplyScalar($.x),A.copy(R.binormals[0]).multiplyScalar($.y),b.copy(w[0]).add(_).add(A),N(b.x,b.y,b.z)):N($.x,$.y,0)}for(let T=1;T<=h;T++)for(let $=0;$<q;$++){let F=u?Z(P[$],Le[$],be):P[$];v?(_.copy(R.normals[T]).multiplyScalar(F.x),A.copy(R.binormals[T]).multiplyScalar(F.y),b.copy(w[T]).add(_).add(A),N(b.x,b.y,b.z)):N(F.x,F.y,d/h*T)}for(let T=g-1;T>=0;T--){let $=T/g,F=f*Math.cos($*Math.PI/2),Q=p*Math.sin($*Math.PI/2)+x;for(let K=0,ue=Y.length;K<ue;K++){let ce=Z(Y[K],j[K],Q);N(ce.x,ce.y,d+F)}for(let K=0,ue=H.length;K<ue;K++){let ce=H[K];pe=re[K];for(let E=0,D=ce.length;E<D;E++){let ne=Z(ce[E],pe[E],Q);v?N(ne.x,ne.y+w[h-1].y,w[h-1].x+F):N(ne.x,ne.y,d+F)}}}Ne(),ee();function Ne(){let T=s.length/3;if(u){let $=0,F=q*$;for(let Q=0;Q<ae;Q++){let K=Be[Q];L(K[2]+F,K[1]+F,K[0]+F)}$=h+g*2,F=q*$;for(let Q=0;Q<ae;Q++){let K=Be[Q];L(K[0]+F,K[1]+F,K[2]+F)}}else{for(let $=0;$<ae;$++){let F=Be[$];L(F[2],F[1],F[0])}for(let $=0;$<ae;$++){let F=Be[$];L(F[0]+q*h,F[1]+q*h,F[2]+q*h)}}i.addGroup(T,s.length/3-T,0)}function ee(){let T=s.length/3,$=0;k(Y,$),$+=Y.length;for(let F=0,Q=H.length;F<Q;F++){let K=H[F];k(K,$),$+=K.length}i.addGroup(T,s.length/3-T,1)}function k(T,$){let F=T.length;for(;--F>=0;){let Q=F,K=F-1;K<0&&(K=T.length-1);for(let ue=0,ce=h+g*2;ue<ce;ue++){let E=q*ue,D=q*(ue+1),ne=$+Q+E,U=$+K+E,et=$+K+D,je=$+Q+D;G(ne,U,et,je)}}}function N(T,$,F){l.push(T),l.push($),l.push(F)}function L(T,$,F){de(T),de($),de(F);let Q=s.length/3,K=S.generateTopUV(i,s,Q-3,Q-2,Q-1);ge(K[0]),ge(K[1]),ge(K[2])}function G(T,$,F,Q){de(T),de($),de(Q),de($),de(F),de(Q);let K=s.length/3,ue=S.generateSideWallUV(i,s,K-6,K-3,K-2,K-1);ge(ue[0]),ge(ue[1]),ge(ue[3]),ge(ue[1]),ge(ue[2]),ge(ue[3])}function de(T){s.push(l[T*3+0]),s.push(l[T*3+1]),s.push(l[T*3+2])}function ge(T){r.push(T.x),r.push(T.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return ny(n,i,e)}static fromJSON(e,n){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=n[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new oc[s.type]().fromJSON(s)),new t(i,e.options)}},ty={generateTopUV:function(t,e,n,i,s){let r=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new le(r,a),new le(o,l),new le(c,h)]},generateSideWallUV:function(t,e,n,i,s,r){let a=e[n*3],o=e[n*3+1],l=e[n*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-d),new le(u,1-p),new le(x,1-m)]:[new le(o,1-l),new le(h,1-d),new le(f,1-p),new le(g,1-m)]}};function ny(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}var ar=class t extends nn{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=n/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let S=m*u-a;for(let w=0;w<c;w++){let v=w*d-r;p.push(v,-S,0),x.push(0,0,1),g.push(w/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let w=S+c*m,v=S+c*(m+1),R=S+1+c*(m+1),A=S+1+c*m;f.push(w,v,A),f.push(v,R,A)}this.setIndex(f),this.setAttribute("position",new vt(p,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var or=class t extends nn{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new B,u=new B,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let S=[],w=m/i,v=a+w*o,R=e*Math.cos(v),A=Math.sqrt(e*e-R*R),_=0;m===0&&a===0?_=.5/n:m===i&&l===Math.PI&&(_=-.5/n);for(let b=0;b<=n;b++){let z=b/n,P=s+z*r;d.x=-A*Math.cos(P),d.y=R,d.z=A*Math.sin(P),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(z+_,1-w),S.push(c++)}h.push(S)}for(let m=0;m<i;m++)for(let S=0;S<n;S++){let w=h[m][S+1],v=h[m][S],R=h[m+1][S],A=h[m+1][S+1];(m!==0||a>0)&&f.push(w,v,A),(m!==i-1||l<Math.PI)&&f.push(v,R,A)}this.setIndex(f),this.setAttribute("position",new vt(p,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var sa=class t extends nn{constructor(e=1,n=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new B,f=new B,p=new B;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let m=0;m<=s;m++){let S=m/s*r;f.x=(e+n*Math.cos(g))*Math.cos(S),f.y=(e+n*Math.cos(g))*Math.sin(S),f.z=n*Math.sin(g),c.push(f.x,f.y,f.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,S=(s+1)*(x-1)+g-1,w=(s+1)*(x-1)+g,v=(s+1)*x+g;l.push(m,S,v),l.push(S,w,v)}this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ra=class t extends nn{constructor(e=new vo(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),n=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(n,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new le,h=new B,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(f,2));function x(){for(let w=0;w<n;w++)g(w);g(r===!1?n:0),S(),m()}function g(w){h=e.getPointAt(w/n,h);let v=a.normals[w],R=a.binormals[w];for(let A=0;A<=s;A++){let _=A/s*Math.PI*2,b=Math.sin(_),z=-Math.cos(_);l.x=z*v.x+b*R.x,l.y=z*v.y+b*R.y,l.z=z*v.z+b*R.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let w=1;w<=n;w++)for(let v=1;v<=s;v++){let R=(s+1)*(w-1)+(v-1),A=(s+1)*w+(v-1),_=(s+1)*w+v,b=(s+1)*(w-1)+v;p.push(R,A,b),p.push(A,_,b)}}function S(){for(let w=0;w<=n;w++)for(let v=0;v<=s;v++)c.x=w/n,c.y=v/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new t(new oc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function fr(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(Pm(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone();else if(Array.isArray(s))if(Pm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function Tn(t){let e={};for(let n=0;n<t.length;n++){let i=fr(t[n]);for(let s in i)e[s]=i[s]}return e}function Pm(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function iy(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Ud(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var E0={clone:fr,merge:Tn},sy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ry=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends Ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sy,this.fragmentShader=ry,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=iy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new at().setHex(s.value);break;case"v2":this.uniforms[i].value=new le().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[i].value=new St().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cc=class extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},To=class extends Ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hh,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var hc=class extends Ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uc=class extends Ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wr(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function kl(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var Ds=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break t}a=n.length;break n}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dc=class extends Ds{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ju,endingEnd:Ju}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qu:r=e,o=2*n-i;break;case ed:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Qu:a=e,l=2*i-n;break;case ed:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-n)/(s-n),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,S=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,w=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+S*a[c+R]+w*a[l+R]+v*a[d+R];return r}},fc=class extends Ds{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-n)/(s-n),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},pc=class extends Ds{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mc=class extends Ds{interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-n)/(s-n),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let u=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*u+p*2,S=d[m],w=d[m+1],v=e*u+p*2,R=h[v],A=h[v+1],_=oy(i,n,S,R,s);r[p]=C0(_,x,w,A,g)}return r}};function C0(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function ay(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function oy(t,e,n,i,s){let r=(t-e)/(s-e);for(let a=0;a<8;a++){let o=C0(r,e,n,i,s)-t;if(Math.abs(o)<1e-10)break;let l=ay(r,e,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $n=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wr(n,this.TimeBufferType),this.values=Wr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Wr(e.times,Array),values:Wr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),kl(e.settings)&&(i.settings={inTangents:Wr(e.settings.inTangents,Array),outTangents:Wr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new mc(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case eo:n=this.InterpolantFactoryMethodDiscrete;break;case jl:n=this.InterpolantFactoryMethodLinear;break;case Vl:n=this.InterpolantFactoryMethodSmooth;break;case ju:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return tt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return jl;case this.InterpolantFactoryMethodSmooth:return Vl;case this.InterpolantFactoryMethodBezier:return ju}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e;kl(this.settings)&&(Lm(this.settings.inTangents,e),Lm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e;kl(this.settings)&&(Nm(this.settings.inTangents,e),Nm(this.settings.outTangents,e))}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){rt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&lv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let x=n[d+p];if(x!==n[u+p]||x!==n[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)n[u+f]=n[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,kl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lm(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function Nm(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=jl;var Us=class extends $n{constructor(e,n,i){super(e,n,i)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=eo;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends $n{constructor(e,n,i,s){super(e,n,i,s)}};gc.prototype.ValueTypeName="color";var _c=class extends $n{constructor(e,n,i,s){super(e,n,i,s)}};_c.prototype.ValueTypeName="number";var xc=class extends Ds{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=e*o;for(let h=c+o;c!==h;c+=4)ai.slerpFlat(r,0,a,c-o,a,c,l);return r}},Eo=class extends $n{constructor(e,n,i,s){super(e,n,i,s)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}};Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends $n{constructor(e,n,i){super(e,n,i)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=eo;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends $n{constructor(e,n,i,s){super(e,n,i,s)}};vc.prototype.ValueTypeName="vector";var sd={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(Dm(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!Dm(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function Dm(t){try{let e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var yc=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},R0=new yc,lr=class{constructor(e){this.manager=e!==void 0?e:R0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ts={},rd=class extends Error{constructor(e,n){super(e),this.response=n}},Co=class extends lr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,n,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=sd.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{n&&n(r),this.manager.itemEnd(e)},0);return}if(ts[e]!==void 0){ts[e].push({onLoad:n,onProgress:i,onError:s});return}ts[e]=[],ts[e].push({onLoad:n,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&tt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ts[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,x=0,g=new ReadableStream({start(m){S();function S(){d.read().then(({done:w,value:v})=>{if(w)m.close();else{x+=v.byteLength;let R=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let A=0,_=h.length;A<_;A++){let b=h[A];b.onProgress&&b.onProgress(R)}m.enqueue(v),S()}},w=>{m.error(w)})}}});return new Response(g)}else throw new rd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{sd.add(`file:${e}`,c);let h=ts[e];delete ts[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ts[e];if(h===void 0)throw this.manager.itemError(e),c;delete ts[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var zl=new B,Gl=new ai,Ii=new B,Ro=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zl,Gl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,Gl,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(zl,Gl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,Gl,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Rs=new B,Um=new le,Fm=new le,Rn=class extends Ro{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Jl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Eu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jl*2*Math.atan(Math.tan(Eu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,n){return this.getViewBounds(e,Um,Fm),n.subVectors(Fm,Um)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Eu*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var bc=class extends Ro{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var Xr=-90,qr=1,Os=class extends oi{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Xr,qr,e,n);s.layers=this.layers,this.add(s);let r=new Rn(Xr,qr,e,n);r.layers=this.layers,this.add(r);let a=new Rn(Xr,qr,e,n);a.layers=this.layers,this.add(a);let o=new Rn(Xr,qr,e,n);o.layers=this.layers,this.add(o);let l=new Rn(Xr,qr,e,n);l.layers=this.layers,this.add(l);let c=new Rn(Xr,qr,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(e===ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===no)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Mc=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Fd="\\[\\]\\.:\\/",ly=new RegExp("["+Fd+"]","g"),Od="[^"+Fd+"]",cy="[^"+Fd.replace("\\.","")+"]",hy=/((?:WC+[\/:])*)/.source.replace("WC",Od),uy=/(WCOD+)?/.source.replace("WCOD",cy),dy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Od),fy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Od),py=new RegExp("^"+hy+uy+dy+fy+"$"),my=["material","materials","bones","map"],ad=class{constructor(e,n,i){let s=i||Ft.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Ft=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ly,"")}static parseTrackName(e){let n=py.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);my.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=n.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=ad;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XA=new Float32Array(1);var Hd=class Hd{constructor(e,n,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,s){let r=this.elements;return r[0]=e,r[2]=n,r[1]=i,r[3]=s,this}};Hd.prototype.isMatrix2=!0;var od=Hd,Om=new le,aa=class{constructor(e=new le(1/0,1/0),n=new le(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Om.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Om).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var bi=class{constructor(){this.type="ShapePath",this.color=new at,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,n){return this.currentPath=new Di,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,n),this}lineTo(e,n){return this.currentPath.lineTo(e,n),this}quadraticCurveTo(e,n,i,s){return this.currentPath.quadraticCurveTo(e,n,i,s),this}bezierCurveTo(e,n,i,s,r,a){return this.currentPath.bezierCurveTo(e,n,i,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,d=c.length;for(let u=0,f=d-1;u<d;f=u++){let p=c[u],x=c[f];p.y>l.y!=x.y>l.y&&l.x<(x.x-p.x)*(l.y-p.y)/(x.y-p.y)+p.x&&(h=!h)}return h}function n(l,c){let h=c.getCenter(new le);if(e(h,l))return h;let d=h.y,u=[],f=l.length;for(let p=0;p<f;p++){let x=l[p],g=l[(p+1)%f];if(x.y>d!=g.y>d){let m=x.x+(d-x.y)*(g.x-x.x)/(g.y-x.y);u.push(m)}}return u.length>1&&(u.sort((p,x)=>p-x),h.x=(u[0]+u[1])/2),h}let i=this.userData.style&&this.userData.style.fillRule||"nonzero";i!=="nonzero"&&i!=="evenodd"&&(tt('Fill-rule "'+i+'" is not supported, falling back to "nonzero".'),i="nonzero");let s=i==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Pi.area(c);if(h===0)continue;let d=new aa;for(let u=0;u<c.length;u++)d.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:n(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new bo;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new Di;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function Bd(t,e,n,i){let s=gy(i);switch(n){case Td:return t*e;case Ic:return t*e/s.components*s.byteLength;case Pc:return t*e/s.components*s.byteLength;case ks:return t*e*2/s.components*s.byteLength;case Lc:return t*e*2/s.components*s.byteLength;case Ed:return t*e*3/s.components*s.byteLength;case Si:return t*e*4/s.components*s.byteLength;case Nc:return t*e*4/s.components*s.byteLength;case No:case Do:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Uo:case Fo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Uc:case Oc:return Math.max(t,16)*Math.max(e,8)/4;case Dc:case Fc:return Math.max(t,8)*Math.max(e,8)/2;case Bc:case kc:case Gc:case Vc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case zc:case Oo:case Hc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case qc:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case $c:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case jc:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case eh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case th:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case nh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case ih:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case sh:case rh:case ah:return Math.ceil(t/4)*Math.ceil(e/4)*16;case oh:case lh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Bo:case ch:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function gy(t){switch(t){case Zn:case Md:return{byteLength:1,components:1};case ha:case Sd:case Kn:return{byteLength:2,components:1};case Cc:case Rc:return{byteLength:2,components:4};case Mi:case Ec:case li:return{byteLength:4,components:1};case wd:case Ad:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function j0(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function wy(t){let e=new WeakMap;function n(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=t.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=t.HALF_FLOAT:f=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=t.SHORT;else if(c instanceof Uint32Array)f=t.UNSIGNED_INT;else if(c instanceof Int32Array)f=t.INT;else if(c instanceof Int8Array)f=t.BYTE;else if(c instanceof Uint8Array)f=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(t.bindBuffer(c,o),d.length===0)t.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];t.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ay=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ty=`#ifdef USE_ALPHAHASH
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
#endif`,Ey=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ry=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Iy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Py=`#ifdef USE_AOMAP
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
#endif`,Ly=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ny=`#ifdef USE_BATCHING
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
#endif`,Dy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Oy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,By=`#ifdef USE_IRIDESCENCE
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
#endif`,ky=`#ifdef USE_BUMPMAP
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
#endif`,zy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yy=`#define PI 3.141592653589793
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
} // validated`,Zy=`vec3 transformedNormal = objectNormal;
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
#endif`,Ky=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e2="gl_FragColor = linearToOutputTexel( gl_FragColor );",t2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n2=`#ifdef USE_ENVMAP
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
#endif`,i2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,s2=`#ifdef USE_ENVMAP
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
#endif`,r2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a2=`#ifdef USE_ENVMAP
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
#endif`,o2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u2=`#ifdef USE_GRADIENTMAP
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
}`,d2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,g2=`#ifdef USE_ENVMAP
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
#endif`,_2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b2=`PhysicalMaterial material;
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
#endif`,M2=`uniform sampler2D dfgLUT;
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
}`,S2=`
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
#endif`,w2=`#if defined( RE_IndirectDiffuse )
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
#endif`,A2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,E2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D2=`#if defined( USE_POINTS_UV )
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
#endif`,U2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B2=`#if defined( USE_MORPHCOLORS )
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
#endif`,k2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z2=`#ifdef USE_MORPHTARGETS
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
#endif`,G2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$2=`#ifdef USE_NORMALMAP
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
#endif`,Y2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c3=`float getShadowMask() {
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
}`,h3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u3=`#ifdef USE_SKINNING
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
#endif`,d3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f3=`#ifdef USE_SKINNING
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
#endif`,p3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x3=`#ifdef USE_TRANSMISSION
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
#endif`,v3=`#ifdef USE_TRANSMISSION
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
#endif`,y3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A3=`uniform sampler2D t2D;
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
}`,T3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E3=`uniform float backgroundBlurriness;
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
}`,C3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I3=`#include <common>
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
}`,P3=`#if DEPTH_PACKING == 3200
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
}`,L3=`#define DISTANCE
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
}`,N3=`#define DISTANCE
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
}`,D3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F3=`uniform float scale;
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
}`,O3=`uniform vec3 diffuse;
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
}`,B3=`#include <common>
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
}`,k3=`uniform vec3 diffuse;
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
}`,z3=`#define LAMBERT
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
}`,G3=`#define LAMBERT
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
}`,V3=`#define MATCAP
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
}`,H3=`#define MATCAP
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
}`,W3=`#define NORMAL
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
}`,X3=`#define NORMAL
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
}`,q3=`#define PHONG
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
}`,$3=`#define PHONG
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
}`,Y3=`#define STANDARD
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
}`,Z3=`#define STANDARD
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
}`,K3=`#define TOON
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
}`,j3=`#define TOON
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
}`,J3=`uniform float size;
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
}`,Q3=`uniform vec3 diffuse;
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
}`,eb=`#include <common>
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
}`,tb=`uniform vec3 color;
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
}`,nb=`uniform float rotation;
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
}`,ib=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Ay,alphahash_pars_fragment:Ty,alphamap_fragment:Ey,alphamap_pars_fragment:Cy,alphatest_fragment:Ry,alphatest_pars_fragment:Iy,aomap_fragment:Py,aomap_pars_fragment:Ly,batching_pars_vertex:Ny,batching_vertex:Dy,begin_vertex:Uy,beginnormal_vertex:Fy,bsdfs:Oy,iridescence_fragment:By,bumpmap_pars_fragment:ky,clipping_planes_fragment:zy,clipping_planes_pars_fragment:Gy,clipping_planes_pars_vertex:Vy,clipping_planes_vertex:Hy,color_fragment:Wy,color_pars_fragment:Xy,color_pars_vertex:qy,color_vertex:$y,common:Yy,defaultnormal_vertex:Zy,displacementmap_pars_vertex:Ky,displacementmap_vertex:jy,emissivemap_fragment:Jy,emissivemap_pars_fragment:Qy,colorspace_fragment:e2,colorspace_pars_fragment:t2,envmap_fragment:n2,envmap_common_pars_fragment:i2,envmap_pars_fragment:s2,envmap_pars_vertex:r2,envmap_physical_pars_fragment:g2,envmap_vertex:a2,fog_vertex:o2,fog_pars_vertex:l2,fog_fragment:c2,fog_pars_fragment:h2,gradientmap_pars_fragment:u2,lightmap_pars_fragment:d2,lights_lambert_fragment:f2,lights_lambert_pars_fragment:p2,lights_pars_begin:m2,lights_toon_fragment:_2,lights_toon_pars_fragment:x2,lights_phong_fragment:v2,lights_phong_pars_fragment:y2,lights_physical_fragment:b2,lights_physical_pars_fragment:M2,lights_fragment_begin:S2,lights_fragment_maps:w2,lights_fragment_end:A2,lightprobes_pars_fragment:T2,logdepthbuf_fragment:E2,logdepthbuf_pars_fragment:C2,logdepthbuf_pars_vertex:R2,logdepthbuf_vertex:I2,map_fragment:P2,map_pars_fragment:L2,map_particle_fragment:N2,map_particle_pars_fragment:D2,metalnessmap_fragment:U2,metalnessmap_pars_fragment:F2,morphinstance_vertex:O2,morphcolor_vertex:B2,morphnormal_vertex:k2,morphtarget_pars_vertex:z2,morphtarget_vertex:G2,normal_fragment_begin:V2,normal_fragment_maps:H2,normal_pars_fragment:W2,normal_pars_vertex:X2,normal_vertex:q2,normalmap_pars_fragment:$2,clearcoat_normal_fragment_begin:Y2,clearcoat_normal_fragment_maps:Z2,clearcoat_pars_fragment:K2,iridescence_pars_fragment:j2,opaque_fragment:J2,packing:Q2,premultiplied_alpha_fragment:e3,project_vertex:t3,dithering_fragment:n3,dithering_pars_fragment:i3,roughnessmap_fragment:s3,roughnessmap_pars_fragment:r3,shadowmap_pars_fragment:a3,shadowmap_pars_vertex:o3,shadowmap_vertex:l3,shadowmask_pars_fragment:c3,skinbase_vertex:h3,skinning_pars_vertex:u3,skinning_vertex:d3,skinnormal_vertex:f3,specularmap_fragment:p3,specularmap_pars_fragment:m3,tonemapping_fragment:g3,tonemapping_pars_fragment:_3,transmission_fragment:x3,transmission_pars_fragment:v3,uv_pars_fragment:y3,uv_pars_vertex:b3,uv_vertex:M3,worldpos_vertex:S3,background_vert:w3,background_frag:A3,backgroundCube_vert:T3,backgroundCube_frag:E3,cube_vert:C3,cube_frag:R3,depth_vert:I3,depth_frag:P3,distance_vert:L3,distance_frag:N3,equirect_vert:D3,equirect_frag:U3,linedashed_vert:F3,linedashed_frag:O3,meshbasic_vert:B3,meshbasic_frag:k3,meshlambert_vert:z3,meshlambert_frag:G3,meshmatcap_vert:V3,meshmatcap_frag:H3,meshnormal_vert:W3,meshnormal_frag:X3,meshphong_vert:q3,meshphong_frag:$3,meshphysical_vert:Y3,meshphysical_frag:Z3,meshtoon_vert:K3,meshtoon_frag:j3,points_vert:J3,points_frag:Q3,shadow_vert:eb,shadow_frag:tb,sprite_vert:nb,sprite_frag:ib},Ue={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Oi={basic:{uniforms:Tn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Tn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Tn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Tn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Tn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new at(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Tn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Tn([Ue.points,Ue.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Tn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Tn([Ue.common,Ue.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Tn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Tn([Ue.sprite,Ue.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:Tn([Ue.common,Ue.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:Tn([Ue.lights,Ue.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Oi.physical={uniforms:Tn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var uh={r:0,b:0,g:0},sb=new St,J0=new Ye;J0.set(-1,0,0,0,1,0,0,0,1);function rb(t,e,n,i,s,r){let a=new at(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let v=S.backgroundBlurriness>0;w=e.get(w,v)}return w}function p(S){let w=!1,v=f(S);v===null?g(a,o):v&&v.isColor&&(g(v,1),w=!0);let R=t.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(S,w){let v=f(w);v&&v.isCubeTexture?(c===void 0&&(c=new kt(new Ns(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:fr(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sb.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(J0),c.material.toneMapped=_t.getTransfer(v.colorSpace)!==It,(h!==v||d!==v.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=t.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new kt(new ar(2,2),new In({name:"BackgroundMaterial",uniforms:fr(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=_t.getTransfer(v.colorSpace)!==It,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=t.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function g(S,w){S.getRGB(uh,Ud(t)),n.buffers.color.setClear(uh.r,uh.g,uh.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),o=w,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,g(a,o)},render:p,addToRenderList:x,dispose:m}}function ab(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(H,V,se,I,Y){let Z=!1,q=d(H,I,se,V);r!==q&&(r=q,c(r.object)),Z=f(H,I,se,Y),Z&&p(H,I,se,Y),Y!==null&&e.update(Y,t.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,v(H,V,se,I),Y!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return t.createVertexArray()}function c(H){return t.bindVertexArray(H)}function h(H){return t.deleteVertexArray(H)}function d(H,V,se,I){let Y=I.wireframe===!0,Z=i[V.id];Z===void 0&&(Z={},i[V.id]=Z);let q=H.isInstancedMesh===!0?H.id:0,X=Z[q];X===void 0&&(X={},Z[q]=X);let j=X[se.id];j===void 0&&(j={},X[se.id]=j);let re=j[Y];return re===void 0&&(re=u(l()),j[Y]=re),re}function u(H){let V=[],se=[],I=[];for(let Y=0;Y<n;Y++)V[Y]=0,se[Y]=0,I[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:se,attributeDivisors:I,object:H,attributes:{},index:null}}function f(H,V,se,I){let Y=r.attributes,Z=V.attributes,q=0,X=se.getAttributes();for(let j in X)if(X[j].location>=0){let pe=Y[j],Le=Z[j];if(Le===void 0&&(j==="instanceMatrix"&&H.instanceMatrix&&(Le=H.instanceMatrix),j==="instanceColor"&&H.instanceColor&&(Le=H.instanceColor)),pe===void 0||pe.attribute!==Le||Le&&pe.data!==Le.data)return!0;q++}return r.attributesNum!==q||r.index!==I}function p(H,V,se,I){let Y={},Z=V.attributes,q=0,X=se.getAttributes();for(let j in X)if(X[j].location>=0){let pe=Z[j];pe===void 0&&(j==="instanceMatrix"&&H.instanceMatrix&&(pe=H.instanceMatrix),j==="instanceColor"&&H.instanceColor&&(pe=H.instanceColor));let Le={};Le.attribute=pe,pe&&pe.data&&(Le.data=pe.data),Y[j]=Le,q++}r.attributes=Y,r.attributesNum=q,r.index=I}function x(){let H=r.newAttributes;for(let V=0,se=H.length;V<se;V++)H[V]=0}function g(H){m(H,0)}function m(H,V){let se=r.newAttributes,I=r.enabledAttributes,Y=r.attributeDivisors;se[H]=1,I[H]===0&&(t.enableVertexAttribArray(H),I[H]=1),Y[H]!==V&&(t.vertexAttribDivisor(H,V),Y[H]=V)}function S(){let H=r.newAttributes,V=r.enabledAttributes;for(let se=0,I=V.length;se<I;se++)V[se]!==H[se]&&(t.disableVertexAttribArray(se),V[se]=0)}function w(H,V,se,I,Y,Z,q){q===!0?t.vertexAttribIPointer(H,V,se,Y,Z):t.vertexAttribPointer(H,V,se,I,Y,Z)}function v(H,V,se,I){x();let Y=I.attributes,Z=se.getAttributes(),q=V.defaultAttributeValues;for(let X in Z){let j=Z[X];if(j.location>=0){let re=Y[X];if(re===void 0&&(X==="instanceMatrix"&&H.instanceMatrix&&(re=H.instanceMatrix),X==="instanceColor"&&H.instanceColor&&(re=H.instanceColor)),re!==void 0){let pe=re.normalized,Le=re.itemSize,Be=e.get(re);if(Be===void 0)continue;let ae=Be.buffer,be=Be.type,Ne=Be.bytesPerElement,ee=be===t.INT||be===t.UNSIGNED_INT||re.gpuType===Ec;if(re.isInterleavedBufferAttribute){let k=re.data,N=k.isInterleavedBuffer===!0?k.stride:k.itemSize,L=re.offset;if(k.isInstancedInterleavedBuffer||k.isInstancedBufferAttribute){for(let G=0;G<j.locationSize;G++)m(j.location+G,k.meshPerAttribute);H.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let G=0;G<j.locationSize;G++)g(j.location+G);t.bindBuffer(t.ARRAY_BUFFER,ae);for(let G=0;G<j.locationSize;G++)w(j.location+G,Le/j.locationSize,be,pe,N*Ne,(L+Le/j.locationSize*G)*Ne,ee)}else{if(re.isInstancedBufferAttribute){for(let k=0;k<j.locationSize;k++)m(j.location+k,re.meshPerAttribute);H.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let k=0;k<j.locationSize;k++)g(j.location+k);t.bindBuffer(t.ARRAY_BUFFER,ae);for(let k=0;k<j.locationSize;k++)w(j.location+k,Le/j.locationSize,be,pe,Le*Ne,Le/j.locationSize*k*Ne,ee)}}else if(q!==void 0){let pe=q[X];if(pe!==void 0)switch(pe.length){case 2:t.vertexAttrib2fv(j.location,pe);break;case 3:t.vertexAttrib3fv(j.location,pe);break;case 4:t.vertexAttrib4fv(j.location,pe);break;default:t.vertexAttrib1fv(j.location,pe)}}}}S()}function R(){z();for(let H in i){let V=i[H];for(let se in V){let I=V[se];for(let Y in I){let Z=I[Y];for(let q in Z)h(Z[q].object),delete Z[q];delete I[Y]}}delete i[H]}}function A(H){if(i[H.id]===void 0)return;let V=i[H.id];for(let se in V){let I=V[se];for(let Y in I){let Z=I[Y];for(let q in Z)h(Z[q].object),delete Z[q];delete I[Y]}}delete i[H.id]}function _(H){for(let V in i){let se=i[V];for(let I in se){let Y=se[I];if(Y[H.id]===void 0)continue;let Z=Y[H.id];for(let q in Z)h(Z[q].object),delete Z[q];delete Y[H.id]}}}function b(H){for(let V in i){let se=i[V],I=H.isInstancedMesh===!0?H.id:0,Y=se[I];if(Y!==void 0){for(let Z in Y){let q=Y[Z];for(let X in q)h(q[X].object),delete q[X];delete Y[Z]}delete se[I],Object.keys(se).length===0&&delete i[V]}}}function z(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function ob(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){h!==0&&(t.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function lb(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Si&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Zn&&_!==li&&!b&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),S=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),w=t.getParameter(t.MAX_VARYING_VECTORS),v=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),R=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:v,maxSamples:R,samples:A}}function cb(t){let e=this,n=null,i=0,s=!1,r=!1,a=new vi,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=t.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let S=r?0:i,w=S*4,v=m.clippingState||null;l.value=v,v=h(p,u,w,f);for(let R=0;R!==w;++R)v[R]=n[R];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,v=f;w!==x;++w,v+=4)a.copy(d[w]).applyMatrix4(S,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var pr=class extends Xn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new uo(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ns(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:cr});r.uniforms.tEquirect.value=n;let a=new kt(s,r),o=n.minFilter;return n.minFilter===os&&(n.minFilter=_n),new Os(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},I0=256,hb=3,ub=20,Q0=256,eg=16,db=3,fb=new B,pb=new at,fa=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Os(1,10,null),this._boxMesh=new kt(new Ns(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=fb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(pb));let g=new Os(i,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=L0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(I0,b0(e))}_fromTexture(e,n){e.mapping===ur||e.mapping===ca?this._setSize(e.image.length===0?I0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,n=P0(e,!1,!1),i=Math.log2(e)-hb;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:e>>s,height:e>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=P0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=n;let a=e.width>>n;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===ur||e.mapping===ca?(this._cubemapMaterial===null&&(this._cubemapMaterial=N0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=L0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mb(),this._integrationMaterial=gb());let n=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/eg);for(let a=0;a<=i;a++){let o=t.lodToRoughness(a,i);if(a>i-db)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(Q0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=_b());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function P0(t,e,n){return new pr(t,{minFilter:os,generateMipmaps:e,type:Kn,colorSpace:ss,depthBuffer:n})}function Go(t,e,n){return new In({name:t,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:n,side:xn,blending:cr,depthTest:!1,depthWrite:!1})}function mb(){return Go("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Q0}u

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
	`)}function gb(){return Go("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eg}},`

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
	`)}function _b(){return Go("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ub}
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
	`)}function L0(){return Go("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function N0(){return Go("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xb(t){let e=new WeakMap,n=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===wc||f===Ac)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new pr(p.height);return x.fromEquirectangularTexture(t,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===wc||f===Ac,x=f===ur||f===ca;if(p||x){let g=n.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new fa(t)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{let S=u.image;return p&&S&&S.height>0||x&&S&&l(S)?(i===null&&(i=new fa(t)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===wc?u.mapping=ur:f===Ac&&(u.mapping=ca),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=n.get(f);p!==void 0&&(n.delete(f),p.dispose())}function d(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function vb(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&ja("WebGLRenderer: "+i+" extension not supported."),s}}}function yb(t,e,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],t.ARRAY_BUFFER)}function d(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let S=x!==null?x.array.length:g.array.length/3-1,w=g.count>=65535?oo:ao,v=new w(Math.ceil(S/3)*6,1),R=v.array;if(x!==null){let _=x.array;m=x.version;for(let b=0,z=0;b<S;b+=3){let P=_[b+0],H=_[b+1],V=_[b+2];R[z++]=P,R[z++]=H,R[z++]=H,R[z++]=V,R[z++]=V,R[z++]=P}}else{m=g.version;for(let _=0,b=0;_<S;_+=3){let z=_+0,P=_+1,H=_+2;R[b++]=z,R[b++]=P,R[b++]=P,R[b++]=H,R[b++]=H,R[b++]=z}}v.version=m;let A=r.get(p);A&&e.remove(A),r.set(p,v)}function u(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function bb(t,e,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){t.drawElements(i,u,r,d*a),n.update(u,i,1)}function c(d,u,f){f!==0&&(t.drawElementsInstanced(i,u,r,d*a,f),n.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Mb(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Sb(t,e,n){let i=new WeakMap,s=new Wt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let z=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let v=o.attributes.position.count*w,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*R*4*d),_=new so(A,v,R,d);_.type=li,_.needsUpdate=!0;let b=w*4;for(let P=0;P<d;P++){let H=g[P],V=m[P],se=S[P],I=v*R*4*P;for(let Y=0;Y<H.count;Y++){let Z=Y*b;f===!0&&(s.fromBufferAttribute(H,Y),A[I+Z+0]=s.x,A[I+Z+1]=s.y,A[I+Z+2]=s.z,A[I+Z+3]=0),p===!0&&(s.fromBufferAttribute(V,Y),A[I+Z+4]=s.x,A[I+Z+5]=s.y,A[I+Z+6]=s.z,A[I+Z+7]=0),x===!0&&(s.fromBufferAttribute(se,Y),A[I+Z+8]=s.x,A[I+Z+9]=s.y,A[I+Z+10]=s.z,A[I+Z+11]=se.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new le(v,R)},i.set(o,u),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(t,"morphTargetBaseInfluence",p),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function wb(t,e,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:o}}var Ab={[md]:"LINEAR_TONE_MAPPING",[gd]:"REINHARD_TONE_MAPPING",[_d]:"CINEON_TONE_MAPPING",[xd]:"ACES_FILMIC_TONE_MAPPING",[yd]:"AGX_TONE_MAPPING",[Po]:"NEUTRAL_TONE_MAPPING",[vd]:"CUSTOM_TONE_MAPPING"};function Tb(t,e,n,i,s,r){let a=new Xn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new nn;h.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new vt([0,2,0,0,2,0],2));let d=new cc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new kt(h,d),f=new bc(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,S=null,w=[],v=!1;this.setSize=function(R,A){a.setSize(R,A),o!==null&&o.setSize(R,A),l!==null&&l.setSize(R,A);for(let _=0;_<w.length;_++){let b=w[_];b.setSize&&b.setSize(R,A)}},this.setEffects=function(R){w=R,v=w.length>0&&w[0].isRenderPass===!0;let A=a.width,_=a.height;w.length>0&&o===null&&(o=new Xn(A,_,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(A,_,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&w.some(z=>z.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new as(A,_),r===!0&&(c.format=ls,c.type=dr)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let z=0;z<w.length;z++){let P=w[z];P.setSize&&P.setSize(A,_),b&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(R,A){if(g||R.toneMapping===Ui&&w.length===0)return!1;if(S=A,A!==null){let _=A.width,b=A.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return v===!1&&R.setRenderTarget(a),m=R.toneMapping,R.toneMapping=Ui,!0},this.hasRenderPass=function(){return v},this.end=function(R,A){R.toneMapping=m,g=!0;let _=a,b=o;for(let z=0;z<w.length;z++){let P=w[z];P.enabled!==!1&&(P.render(R,b,_,A),P.needsSwap!==!1&&(_=b,b=b===o?l:o))}if(p!==R.outputColorSpace||x!==R.toneMapping){p=R.outputColorSpace,x=R.toneMapping,d.defines={},_t.getTransfer(p)===It&&(d.defines.SRGB_TRANSFER="");let z=Ab[x];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,R.setRenderTarget(S),R.render(u,f),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var tg=new An,ng=new as(1,1),ig=new po(1),sg=new so,rg=new tc,ag=new uo,D0=[],U0=[],F0=new Float32Array(16),O0=new Float32Array(9),B0=new Float32Array(4);function pa(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=D0[s];if(r===void 0&&(r=new Float32Array(s),D0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function sn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function rn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function ph(t,e){let n=U0[e];n===void 0&&(n=new Int32Array(e),U0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Eb(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Cb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(sn(n,e))return;t.uniform2fv(this.addr,e),rn(n,e)}}function Rb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(sn(n,e))return;t.uniform3fv(this.addr,e),rn(n,e)}}function Ib(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(sn(n,e))return;t.uniform4fv(this.addr,e),rn(n,e)}}function Pb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(sn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),rn(n,e)}else{if(sn(n,i))return;B0.set(i),t.uniformMatrix2fv(this.addr,!1,B0),rn(n,i)}}function Lb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(sn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),rn(n,e)}else{if(sn(n,i))return;O0.set(i),t.uniformMatrix3fv(this.addr,!1,O0),rn(n,i)}}function Nb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(sn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),rn(n,e)}else{if(sn(n,i))return;F0.set(i),t.uniformMatrix4fv(this.addr,!1,F0),rn(n,i)}}function Db(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Ub(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(sn(n,e))return;t.uniform2iv(this.addr,e),rn(n,e)}}function Fb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(sn(n,e))return;t.uniform3iv(this.addr,e),rn(n,e)}}function Ob(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(sn(n,e))return;t.uniform4iv(this.addr,e),rn(n,e)}}function Bb(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function kb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(sn(n,e))return;t.uniform2uiv(this.addr,e),rn(n,e)}}function zb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(sn(n,e))return;t.uniform3uiv(this.addr,e),rn(n,e)}}function Gb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(sn(n,e))return;t.uniform4uiv(this.addr,e),rn(n,e)}}function mh(t){return t.version===0&&(t.compareFunction=Id,t.needsUpdate=!0),t}function Vb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?r=mh(ng):r=tg,n.setTexture2D(e||r,s)}function Hb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||rg,s)}function Wb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_CUBE_SHADOW?r=mh(ig):r=ag,n.setTextureCube(e||r,s)}function Xb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||sg,s)}function qb(t){switch(t){case 5126:return Eb;case 35664:return Cb;case 35665:return Rb;case 35666:return Ib;case 35674:return Pb;case 35675:return Lb;case 35676:return Nb;case 5124:case 35670:return Db;case 35667:case 35671:return Ub;case 35668:case 35672:return Fb;case 35669:case 35673:return Ob;case 5125:return Bb;case 36294:return kb;case 36295:return zb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return Vb;case 35679:case 36299:case 36307:return Hb;case 35680:case 36300:case 36308:case 36293:return Wb;case 36289:case 36303:case 36311:case 36292:return Xb}}function $b(t,e){t.uniform1fv(this.addr,e)}function Yb(t,e){let n=pa(e,this.size,2);t.uniform2fv(this.addr,n)}function Zb(t,e){let n=pa(e,this.size,3);t.uniform3fv(this.addr,n)}function Kb(t,e){let n=pa(e,this.size,4);t.uniform4fv(this.addr,n)}function jb(t,e){let n=pa(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Jb(t,e){let n=pa(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Qb(t,e){let n=pa(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function eM(t,e){t.uniform1iv(this.addr,e)}function tM(t,e){t.uniform2iv(this.addr,e)}function nM(t,e){t.uniform3iv(this.addr,e)}function iM(t,e){t.uniform4iv(this.addr,e)}function sM(t,e){t.uniform1uiv(this.addr,e)}function rM(t,e){t.uniform2uiv(this.addr,e)}function aM(t,e){t.uniform3uiv(this.addr,e)}function oM(t,e){t.uniform4uiv(this.addr,e)}function lM(t,e,n){let i=this.cache,s=e.length,r=ph(n,s);sn(i,r)||(t.uniform1iv(this.addr,r),rn(i,r));let a;this.type===t.SAMPLER_2D_SHADOW?a=mh(ng):a=tg;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||a,r[o])}function cM(t,e,n){let i=this.cache,s=e.length,r=ph(n,s);sn(i,r)||(t.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||rg,r[a])}function hM(t,e,n){let i=this.cache,s=e.length,r=ph(n,s);sn(i,r)||(t.uniform1iv(this.addr,r),rn(i,r));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=mh(ig):a=ag;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||a,r[o])}function uM(t,e,n){let i=this.cache,s=e.length,r=ph(n,s);sn(i,r)||(t.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||sg,r[a])}function dM(t){switch(t){case 5126:return $b;case 35664:return Yb;case 35665:return Zb;case 35666:return Kb;case 35674:return jb;case 35675:return Jb;case 35676:return Qb;case 5124:case 35670:return eM;case 35667:case 35671:return tM;case 35668:case 35672:return nM;case 35669:case 35673:return iM;case 5125:return sM;case 36294:return rM;case 36295:return aM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return lM;case 35679:case 36299:case 36307:return cM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return uM}}var qd=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=qb(n.type)}},$d=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=dM(n.type)}},Yd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},Wd=/(\w+)(\])?(\[|\.)?/g;function k0(t,e){t.seq.push(e),t.map[e.id]=e}function fM(t,e,n){let i=t.name,s=i.length;for(Wd.lastIndex=0;;){let r=Wd.exec(i),a=Wd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){k0(n,c===void 0?new qd(o,t,e):new $d(o,t,e));break}else{let d=n.map[o];d===void 0&&(d=new Yd(o),k0(n,d)),n=d}}}var da=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);fM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};function z0(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var pM=37297,mM=0;function gM(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var G0=new Ye;function _M(t){_t._getMatrix(G0,_t.workingColorSpace,t);let e=`mat3( ${G0.elements.map(n=>n.toFixed(4))} )`;switch(_t.getTransfer(t)){case to:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function V0(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+gM(t.getShaderSource(e),o)}else return r}function xM(t,e){let n=_M(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vM={[md]:"Linear",[gd]:"Reinhard",[_d]:"Cineon",[xd]:"ACESFilmic",[yd]:"AgX",[Po]:"Neutral",[vd]:"Custom"};function yM(t,e){let n=vM[e];return n===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var dh=new B;function bM(){_t.getLuminanceCoefficients(dh);let t=dh.x.toFixed(4),e=dh.y.toFixed(4),n=dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MM(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function SM(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function wM(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function zo(t){return t!==""}function H0(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function W0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var AM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zd(t){return t.replace(AM,TM)}function TM(t,e){let n=ut[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zd(n)}var EM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function X0(t){return t.replace(EM,CM)}function CM(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function q0(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var RM={[Io]:"SHADOWMAP_TYPE_PCF",[oa]:"SHADOWMAP_TYPE_VSM"};function IM(t){return RM[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var PM={[ca]:"ENVMAP_MODE_REFRACTION"};function LM(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":PM[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var NM={[pd]:"ENVMAP_BLENDING_MULTIPLY",[r0]:"ENVMAP_BLENDING_MIX",[a0]:"ENVMAP_BLENDING_ADD"};function DM(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":NM[t.combine]||"ENVMAP_BLENDING_NONE"}function UM(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=IM(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=LM(n),d=DM(n),u=MM(n),f=SM(r),p=s.createProgram(),x,g,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(zo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(zo).join(`
`),g.length>0&&(g+=`
`)):(x=[q0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),g=[q0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ui?"#define TONE_MAPPING":"",n.toneMapping!==Ui?ut.tonemapping_pars_fragment:"",n.toneMapping!==Ui?yM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,xM("linearToOutputTexel",n.outputColorSpace),bM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(zo).join(`
`)),a=Zd(a),a=H0(a,n),a=W0(a,n),o=Zd(o),o=H0(o,n),o=W0(o,n),a=X0(a),o=X0(o),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",n.glslVersion===Pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=m+x+a,w=m+g+o,v=z0(s,s.VERTEX_SHADER,S),R=z0(s,s.FRAGMENT_SHADER,w);s.attachShader(p,v),s.attachShader(p,R),n.index0AttributeName!==void 0?s.bindAttribLocation(p,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(P){if(t.debug.checkShaderErrors){let H=s.getProgramInfoLog(p)||"",V=s.getShaderInfoLog(v)||"",se=s.getShaderInfoLog(R)||"",I=H.trim(),Y=V.trim(),Z=se.trim(),q=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(q=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,p,v,R);else{let j=V0(s,v,"vertex"),re=V0(s,R,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+j+`
`+re)}else I!==""?tt("WebGLProgram: Program Info Log:",I):(Y===""||Z==="")&&(X=!1);X&&(P.diagnostics={runnable:q,programLog:I,vertexShader:{log:Y,prefix:x},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(v),s.deleteShader(R),_=new da(s,p),b=wM(s,p)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let z=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(p,pM)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=R,this}var FM=0,Kd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){let s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new jd(e),n.set(e,i)),i}},jd=class{constructor(e){this.id=FM++,this.code=e,this.usedTimes=0}};function OM(t){return t===ks||t===Oo||t===Bo}function BM(t,e,n,i,s,r){let a=new ro,o=new Kd,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,z,P,H,V){let se=P.fog,I=H.geometry,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,q=e.get(_.envMap||Y,Z),X=u[_.type],j=i.precision;_.precision!==null&&(j=i.getMaxPrecision(_.precision),j!==_.precision&&tt("WebGLProgram.getParameters:",_.precision,"not supported, using",j,"instead."));let re=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,pe=re!==void 0?re.length:0,Le=0;I.morphAttributes.position!==void 0&&(Le=1),I.morphAttributes.normal!==void 0&&(Le=2),I.morphAttributes.color!==void 0&&(Le=3);let Be,ae,be,Ne;if(X){let De=Oi[X];Be=De.vertexShader,ae=De.fragmentShader}else{Be=_.vertexShader,ae=_.fragmentShader;let De=o.getVertexShaderStage(_),Pt=o.getFragmentShaderStage(_);o.update(_,De,Pt),be=De.id,Ne=Pt.id}let ee=t.getRenderTarget(),k=t.state.buffers.depth.getReversed(),N=H.isInstancedMesh===!0,L=H.isBatchedMesh===!0,G=!!_.map,de=!!_.matcap,ge=!!q,T=ge&&q.isPMREMTexture===!0,$=!!_.aoMap,F=!!_.lightMap,Q=!!_.bumpMap&&_.wireframe===!1,K=!!_.normalMap,ue=!!_.displacementMap,ce=!!_.emissiveMap,E=!!_.metalnessMap,D=!!_.roughnessMap,ne=_.anisotropy>0,U=_.clearcoat>0,et=_.diffuseRoughness>0,je=_.dispersion>0,it=_.retroreflectivity>0,ve=_.iridescence>0,pt=_.sheen>0,Xe=_.transmission>0,st=ne&&!!_.anisotropyMap,C=U&&!!_.clearcoatMap,y=U&&!!_.clearcoatNormalMap,J=U&&!!_.clearcoatRoughnessMap,ye=et&&!!_.diffuseRoughnessMap,xe=ve&&!!_.iridescenceMap,we=ve&&!!_.iridescenceThicknessMap,Ee=pt&&!!_.sheenColorMap,fe=pt&&!!_.sheenRoughnessMap,me=!!_.specularMap,Ce=!!_.specularColorMap,O=!!_.specularIntensityMap,_e=Xe&&!!_.transmissionMap,he=Xe&&!!_.thicknessMap,Re=!!_.gradientMap,Se=!!_.alphaMap,Te=_.alphaTest>0,$e=!!_.alphaHash,ht=!!_.extensions,Me=Ui;_.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Me=t.toneMapping);let Qe=T?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,ct={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:Be,fragmentShader:ae,defines:_.defines,customVertexShaderID:be,customFragmentShaderID:Ne,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:j,batching:L,batchingColor:L&&H._colorsTexture!==null,instancing:N,instancingColor:N&&H.instanceColor!==null,instancingMorph:N&&H.morphTexture!==null,outputColorSpace:ee===null?t.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:G,matcap:de,envMap:ge,envMapMode:ge&&q.mapping,envMapPMREM:T,envMapMaxLod:T?Qe.length-1:null,envMapSize:T?Qe[0].width:null,aoMap:$,lightMap:F,bumpMap:Q,normalMap:K,displacementMap:ue,emissiveMap:ce,normalMapObjectSpace:K&&_.normalMapType===c0,normalMapTangentSpace:K&&_.normalMapType===hh,packedNormalMap:K&&_.normalMapType===hh&&OM(_.normalMap.format),metalnessMap:E,roughnessMap:D,anisotropy:ne,anisotropyMap:st,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:J,diffuseRoughness:et,diffuseRoughnessMap:ye,dispersion:je,retroreflection:it,iridescence:ve,iridescenceMap:xe,iridescenceThicknessMap:we,sheen:pt,sheenColorMap:Ee,sheenRoughnessMap:fe,specularMap:me,specularColorMap:Ce,specularIntensityMap:O,transmission:Xe,transmissionMap:_e,thicknessMap:he,gradientMap:Re,opaque:_.transparent===!1&&_.blending===la&&_.alphaToCoverage===!1,alphaMap:Se,alphaTest:Te,alphaHash:$e,combine:_.combine,mapUv:G&&f(_.map.channel),aoMapUv:$&&f(_.aoMap.channel),lightMapUv:F&&f(_.lightMap.channel),bumpMapUv:Q&&f(_.bumpMap.channel),normalMapUv:K&&f(_.normalMap.channel),displacementMapUv:ue&&f(_.displacementMap.channel),emissiveMapUv:ce&&f(_.emissiveMap.channel),metalnessMapUv:E&&f(_.metalnessMap.channel),roughnessMapUv:D&&f(_.roughnessMap.channel),anisotropyMapUv:st&&f(_.anisotropyMap.channel),clearcoatMapUv:C&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:we&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:fe&&f(_.sheenRoughnessMap.channel),specularMapUv:me&&f(_.specularMap.channel),specularColorMapUv:Ce&&f(_.specularColorMap.channel),specularIntensityMapUv:O&&f(_.specularIntensityMap.channel),transmissionMapUv:_e&&f(_.transmissionMap.channel),thicknessMapUv:he&&f(_.thicknessMap.channel),alphaMapUv:Se&&f(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(K||ne),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!I.attributes.uv&&(G||Se),fog:!!se,useFog:_.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&K===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:k,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Le,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:V.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&z.length>0,shadowMapType:t.shadowMap.type,toneMapping:Me,decodeVideoTexture:G&&_.map.isVideoTexture===!0&&_t.getTransfer(_.map.colorSpace)===It,decodeVideoTextureEmissive:ce&&_.emissiveMap.isVideoTexture===!0&&_t.getTransfer(_.emissiveMap.colorSpace)===It,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Yn,flipSided:_.side===xn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ht&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&_.extensions.multiDraw===!0||L)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let z in _.defines)b.push(z),b.push(_.defines[z]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_),b.push(t.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){let b=u[_.type],z;if(b){let P=Oi[b];z=E0.clone(P.uniforms)}else z=_.uniforms;return z}function w(_,b){let z=h.get(b);return z!==void 0?++z.usedTimes:(z=new UM(t,b,_,s),c.push(z),h.set(b,z)),z}function v(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:S,acquireProgram:w,releaseProgram:v,releaseShaderCache:R,programs:c,dispose:A}}function kM(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function zM(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function $0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Y0(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,g,m){let S=t[e];return S===void 0?(S={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},t[e]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=p,S.materialVariant=a(u),S.groupOrder=x,S.renderOrder=u.renderOrder,S.z=g,S.group=m),e++,S}function l(u,f,p,x,g,m,S){S.reversedDepth===!0&&(g=-g);let w=o(u,f,p,x,g,m);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):n.push(w)}function c(u,f,p,x,g,m){let S=o(u,f,p,x,g,m);p.transmission>0?i.unshift(S):p.transparent===!0?s.unshift(S):n.unshift(S)}function h(u,f){n.length>1&&n.sort(u||zM),i.length>1&&i.sort(f||$0),s.length>1&&s.sort(f||$0)}function d(){for(let u=e,f=t.length;u<f;u++){let p=t[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function GM(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new Y0,t.set(i,[a])):s>=r.length?(a=new Y0,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function VM(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new B,color:new at};break;case"SpotLight":n={position:new B,direction:new B,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new B,color:new at,distance:0,decay:0};break;case"HemisphereLight":n={direction:new B,skyColor:new at,groundColor:new at};break;case"RectAreaLight":n={color:new at,position:new B,halfWidth:new B,halfHeight:new B};break}return t[e.id]=n,n}}}function HM(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var WM=0;function XM(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function qM(t){let e=new VM,n=HM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new St,a=new St;function o(c){let h=0,d=0,u=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,S=0,w=0,v=0,R=0,A=0,_=0,b=0,z=0,P=0;c.sort(XM);for(let V=0,se=c.length;V<se;V++){let I=c[V],Y=I.color,Z=I.intensity,q=I.distance,X=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ks?X=I.shadow.map.texture:X=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=Y.r*Z,d+=Y.g*Z,u+=Y.b*Z;else if(I.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(I.sh.coefficients[j],Z);P++}else if(I.isSunLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let re=I.shadow,pe=n.get(I);pe.shadowIntensity=re.intensity,pe.shadowBias=re.bias,pe.shadowNormalBias=re.normalBias,pe.shadowRadius=re.radius,pe.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),i.sunShadow[p]=pe,i.sunShadowMap[p]=X;let Le=re.getViewportCount();for(let Be=0;Be<Le;Be++)i.sunShadowMatrix[x+Be]=re.getMatrix(Be),i.sunShadowCascade[x+Be]=re._cascadeData[Be];x+=Le,p++}i.sun[f]=j,f++}else if(I.isDirectionalLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let re=I.shadow,pe=n.get(I);pe.shadowIntensity=re.intensity,pe.shadowBias=re.bias,pe.shadowNormalBias=re.normalBias,pe.shadowRadius=re.radius,pe.shadowMapSize=re.mapSize,i.directionalShadow[g]=pe,i.directionalShadowMap[g]=X,i.directionalShadowMatrix[g]=I.shadow.matrix,R++}i.directional[g]=j,g++}else if(I.isSpotLight){let j=e.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(Y).multiplyScalar(Z),j.distance=q,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,i.spot[S]=j;let re=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,re.updateMatrices(I),I.castShadow&&z++),i.spotLightMatrix[S]=re.matrix,I.castShadow){let pe=n.get(I);pe.shadowIntensity=re.intensity,pe.shadowBias=re.bias,pe.shadowNormalBias=re.normalBias,pe.shadowRadius=re.radius,pe.shadowMapSize=re.mapSize,i.spotShadow[S]=pe,i.spotShadowMap[S]=X,_++}S++}else if(I.isRectAreaLight){let j=e.get(I);j.color.copy(Y).multiplyScalar(Z),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),i.rectArea[w]=j,w++}else if(I.isPointLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let re=I.shadow,pe=n.get(I);pe.shadowIntensity=re.intensity,pe.shadowBias=re.bias,pe.shadowNormalBias=re.normalBias,pe.shadowRadius=re.radius,pe.shadowMapSize=re.mapSize,pe.shadowCameraNear=re.camera.near,pe.shadowCameraFar=re.camera.far,i.pointShadow[m]=pe,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=I.shadow.matrix,A++}i.point[m]=j,m++}else if(I.isHemisphereLight){let j=e.get(I);j.skyColor.copy(I.color).multiplyScalar(Z),j.groundColor.copy(I.groundColor).multiplyScalar(Z),i.hemi[v]=j,v++}}w>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let H=i.hash;(H.sunLength!==f||H.directionalLength!==g||H.pointLength!==m||H.spotLength!==S||H.rectAreaLength!==w||H.hemiLength!==v||H.numSunShadows!==p||H.numDirectionalShadows!==R||H.numPointShadows!==A||H.numSpotShadows!==_||H.numSpotMaps!==b||H.numLightProbes!==P)&&(i.sun.length=f,i.directional.length=g,i.spot.length=S,i.rectArea.length=w,i.point.length=m,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-z,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=P,H.sunLength=f,H.directionalLength=g,H.pointLength=m,H.spotLength=S,H.rectAreaLength=w,H.hemiLength=v,H.numSunShadows=p,H.numDirectionalShadows=R,H.numPointShadows=A,H.numSpotShadows=_,H.numSpotMaps=b,H.numLightProbes=P,i.version=WM++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let S=0,w=c.length;S<w;S++){let v=c[S];if(v.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(m),d++}else if(v.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),u++}else if(v.isSpotLight){let R=i.spot[p];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let R=i.rectArea[x];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(v.width*.5,0,0),R.halfHeight.set(0,v.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let R=i.hemi[g];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Z0(t){let e=new qM(t),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):n.push(d)}function o(d){i.push(d)}function l(){e.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $M(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Z0(t),e.set(s,[o])):r>=a.length?(o=new Z0(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var YM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZM=`uniform sampler2D shadow_pass;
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
}`,KM=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],jM=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],K0=new St,ko=new B,Xd=new B;function JM(t,e,n){let i=new nr,s=new le,r=new le,a=new Wt,o=new hc,l=new uc,c={},h=n.maxTextureSize,d={[Bs]:xn,[xn]:Bs,[Yn]:Yn},u=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:YM,fragmentShader:ZM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new nn;p.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new kt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Io;let m=this.type;this.render=function(A,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===zm&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Io);let z=t.getRenderTarget(),P=t.getActiveCubeFace(),H=t.getActiveMipmapLevel(),V=t.state;V.setBlending(cr),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let se=m!==this.type;se&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(Y=>Y.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,Y=A.length;I<Y;I++){let Z=A[I],q=Z.shadow;if(q===void 0){tt("WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let X=q.getFrameExtents();s.multiply(X),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,q.mapSize.y=r.y));let j=t.state.buffers.depth.getReversed();if(q.camera._reversedDepth=j,q.map===null||se===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===oa){if(Z.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Xn(s.x,s.y,{format:ks,type:Kn,minFilter:_n,magFilter:_n,generateMipmaps:!1}),q.map.texture.name=Z.name+".shadowMap",q.map.depthTexture=new as(s.x,s.y,li),q.map.depthTexture.name=Z.name+".shadowMapDepth",q.map.depthTexture.format=is,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=mn,q.map.depthTexture.magFilter=mn}else Z.isPointLight?(q.map=new pr(s.x),q.map.depthTexture=new po(s.x,Mi)):(q.map=new Xn(s.x,s.y),q.map.depthTexture=new as(s.x,s.y,Mi)),q.map.depthTexture.name=Z.name+".shadowMap",q.map.depthTexture.format=is,this.type===Io?(q.map.depthTexture.compareFunction=j?Rd:Cd,q.map.depthTexture.minFilter=_n,q.map.depthTexture.magFilter=_n):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=mn,q.map.depthTexture.magFilter=mn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let re=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Z.isPointLight!==!0&&q.updateMatrices(Z,b);let pe=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let Le=0;Le<re;Le++){let Be=q.getCamera(Le);if(Z.isPointLight){let ae=q.camera,be=q.matrix,Ne=Z.distance||ae.far;Ne!==ae.far&&(ae.far=Ne,ae.updateProjectionMatrix()),ko.setFromMatrixPosition(Z.matrixWorld),ae.position.copy(ko),Xd.copy(ae.position),Xd.add(KM[Le]),ae.up.copy(jM[Le]),ae.lookAt(Xd),ae.updateMatrixWorld(),be.makeTranslation(-ko.x,-ko.y,-ko.z),K0.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),q._frustum.setFromProjectionMatrix(K0,ae.coordinateSystem,ae.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)t.setRenderTarget(q.map,Le),t.clear();else{Le===0&&(t.setRenderTarget(q.map),t.clear());let ae=q.getViewport(Le);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),V.viewport(a)}i=q.getFrustum(Le),v(_,b,Be,Z,pe,this.type)}q.isPointLightShadow!==!0&&this.type===oa&&S(q,b),q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,t.setRenderTarget(z,P,H)};function S(A,_){let b=e.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new Xn(s.x,s.y,{format:ks,type:Kn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(_,null,b,u,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(_,null,b,f,x,null)}function w(A,_,b,z){let P=null,H=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(H!==void 0)P=H;else if(P=b.isPointLight===!0?l:o,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let V=P.uuid,se=_.uuid,I=c[V];I===void 0&&(I={},c[V]=I);let Y=I[se];Y===void 0&&(Y=P.clone(),I[se]=Y,_.addEventListener("dispose",R)),P=Y}if(P.visible=_.visible,P.wireframe=_.wireframe,z===oa?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:d[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let V=t.properties.get(P);V.light=b}return P}function v(A,_,b,z,P,H){if(A.visible===!1)return;if(A.layers.test(P)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&H===oa)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let I=e.update(A),Y=A.material;if(Array.isArray(Y)){let Z=I.groups;for(let q=0,X=Z.length;q<X;q++){let j=Z[q],re=Y[j.materialIndex];if(re&&re.visible){let pe=w(A,re,z,H);A.onBeforeShadow(t,A,_,b,I,pe,j),t.renderBufferDirect(b,null,I,pe,A,j),A.onAfterShadow(t,A,_,b,I,pe,j)}}}else if(Y.visible){let Z=w(A,Y,z,H);A.onBeforeShadow(t,A,_,b,I,Z,null),t.renderBufferDirect(b,null,I,Z,A,null),A.onAfterShadow(t,A,_,b,I,Z,null)}}let se=A.children;for(let I=0,Y=se.length;I<Y;I++)v(se[I],_,b,z,P,H)}function R(A){A.target.removeEventListener("dispose",R);for(let b in c){let z=c[b],P=A.target.uuid;P in z&&(z[P].dispose(),delete z[P])}}}function QM(t,e){function n(){let O=!1,_e=new Wt,he=null,Re=new Wt(0,0,0,0);return{setMask:function(Se){he!==Se&&!O&&(t.colorMask(Se,Se,Se,Se),he=Se)},setLocked:function(Se){O=Se},setClear:function(Se,Te,$e,ht,Me){Me===!0&&(Se*=ht,Te*=ht,$e*=ht),_e.set(Se,Te,$e,ht),Re.equals(_e)===!1&&(t.clearColor(Se,Te,$e,ht),Re.copy(_e))},reset:function(){O=!1,he=null,Re.set(-1,0,0,0)}}}function i(){let O=!1,_e=!1,he=null,Re=null,Se=null;return{setReversed:function(Te){if(_e!==Te){let $e=e.get("EXT_clip_control");Te?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),_e=Te;let ht=Se;Se=null,this.setClear(ht)}},getReversed:function(){return _e},setTest:function(Te){Te?k(t.DEPTH_TEST):N(t.DEPTH_TEST)},setMask:function(Te){he!==Te&&!O&&(t.depthMask(Te),he=Te)},setFunc:function(Te){if(_e&&(Te=y0[Te]),Re!==Te){switch(Te){case Wl:t.depthFunc(t.NEVER);break;case Xl:t.depthFunc(t.ALWAYS);break;case ql:t.depthFunc(t.LESS);break;case Yr:t.depthFunc(t.LEQUAL);break;case $l:t.depthFunc(t.EQUAL);break;case Yl:t.depthFunc(t.GEQUAL);break;case Zl:t.depthFunc(t.GREATER);break;case Kl:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Re=Te}},setLocked:function(Te){O=Te},setClear:function(Te){Se!==Te&&(Se=Te,_e&&(Te=1-Te),t.clearDepth(Te))},reset:function(){O=!1,he=null,Re=null,Se=null,_e=!1}}}function s(){let O=!1,_e=null,he=null,Re=null,Se=null,Te=null,$e=null,ht=null,Me=null;return{setTest:function(Qe){O||(Qe?k(t.STENCIL_TEST):N(t.STENCIL_TEST))},setMask:function(Qe){_e!==Qe&&!O&&(t.stencilMask(Qe),_e=Qe)},setFunc:function(Qe,ct,De){(he!==Qe||Re!==ct||Se!==De)&&(t.stencilFunc(Qe,ct,De),he=Qe,Re=ct,Se=De)},setOp:function(Qe,ct,De){(Te!==Qe||$e!==ct||ht!==De)&&(t.stencilOp(Qe,ct,De),Te=Qe,$e=ct,ht=De)},setLocked:function(Qe){O=Qe},setClear:function(Qe){Me!==Qe&&(t.clearStencil(Qe),Me=Qe)},reset:function(){O=!1,_e=null,he=null,Re=null,Se=null,Te=null,$e=null,ht=null,Me=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,S=null,w=null,v=null,R=null,A=null,_=null,b=new at(0,0,0),z=0,P=!1,H=null,V=null,se=null,I=null,Y=null,Z=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,X=0,j=t.getParameter(t.VERSION);j.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(j)[1]),q=X>=1):j.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),q=X>=2);let re=null,pe={},Le=t.getParameter(t.SCISSOR_BOX),Be=t.getParameter(t.VIEWPORT),ae=new Wt().fromArray(Le),be=new Wt().fromArray(Be);function Ne(O,_e,he,Re){let Se=new Uint8Array(4),Te=t.createTexture();t.bindTexture(O,Te),t.texParameteri(O,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(O,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let $e=0;$e<he;$e++)O===t.TEXTURE_3D||O===t.TEXTURE_2D_ARRAY?t.texImage3D(_e,0,t.RGBA,1,1,Re,0,t.RGBA,t.UNSIGNED_BYTE,Se):t.texImage2D(_e+$e,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Se);return Te}let ee={};ee[t.TEXTURE_2D]=Ne(t.TEXTURE_2D,t.TEXTURE_2D,1),ee[t.TEXTURE_CUBE_MAP]=Ne(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[t.TEXTURE_2D_ARRAY]=Ne(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ee[t.TEXTURE_3D]=Ne(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),k(t.DEPTH_TEST),a.setFunc(Yr),Q(!1),K(ld),k(t.CULL_FACE),$(cr);function k(O){h[O]!==!0&&(t.enable(O),h[O]=!0)}function N(O){h[O]!==!1&&(t.disable(O),h[O]=!1)}function L(O,_e){return u[O]!==_e?(t.bindFramebuffer(O,_e),u[O]=_e,O===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=_e),O===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=_e),!0):!1}function G(O,_e){let he=p,Re=!1;if(O){he=f.get(_e),he===void 0&&(he=[],f.set(_e,he));let Se=O.textures;if(he.length!==Se.length||he[0]!==t.COLOR_ATTACHMENT0){for(let Te=0,$e=Se.length;Te<$e;Te++)he[Te]=t.COLOR_ATTACHMENT0+Te;he.length=Se.length,Re=!0}}else he[0]!==t.BACK&&(he[0]=t.BACK,Re=!0);Re&&t.drawBuffers(he)}function de(O){return x!==O?(t.useProgram(O),x=O,!0):!1}let ge={[hr]:t.FUNC_ADD,[Vm]:t.FUNC_SUBTRACT,[Hm]:t.FUNC_REVERSE_SUBTRACT};ge[Wm]=t.MIN,ge[Xm]=t.MAX;let T={[qm]:t.ZERO,[$m]:t.ONE,[Ym]:t.SRC_COLOR,[dd]:t.SRC_ALPHA,[e0]:t.SRC_ALPHA_SATURATE,[Jm]:t.DST_COLOR,[Km]:t.DST_ALPHA,[Zm]:t.ONE_MINUS_SRC_COLOR,[fd]:t.ONE_MINUS_SRC_ALPHA,[Qm]:t.ONE_MINUS_DST_COLOR,[jm]:t.ONE_MINUS_DST_ALPHA,[t0]:t.CONSTANT_COLOR,[n0]:t.ONE_MINUS_CONSTANT_COLOR,[i0]:t.CONSTANT_ALPHA,[s0]:t.ONE_MINUS_CONSTANT_ALPHA};function $(O,_e,he,Re,Se,Te,$e,ht,Me,Qe){if(O===cr){g===!0&&(N(t.BLEND),g=!1);return}if(g===!1&&(k(t.BLEND),g=!0),O!==Gm){if(O!==m||Qe!==P){if((S!==hr||R!==hr)&&(t.blendEquation(t.FUNC_ADD),S=hr,R=hr),Qe)switch(O){case la:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case cd:t.blendFunc(t.ONE,t.ONE);break;case hd:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case ud:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:rt("WebGLState: Invalid blending: ",O);break}else switch(O){case la:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case cd:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case hd:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ud:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",O);break}w=null,v=null,A=null,_=null,b.set(0,0,0),z=0,m=O,P=Qe}return}Se=Se||_e,Te=Te||he,$e=$e||Re,(_e!==S||Se!==R)&&(t.blendEquationSeparate(ge[_e],ge[Se]),S=_e,R=Se),(he!==w||Re!==v||Te!==A||$e!==_)&&(t.blendFuncSeparate(T[he],T[Re],T[Te],T[$e]),w=he,v=Re,A=Te,_=$e),(ht.equals(b)===!1||Me!==z)&&(t.blendColor(ht.r,ht.g,ht.b,Me),b.copy(ht),z=Me),m=O,P=!1}function F(O,_e){O.side===Yn?N(t.CULL_FACE):k(t.CULL_FACE);let he=O.side===xn;_e&&(he=!he),Q(he),O.blending===la&&O.transparent===!1?$(cr):$(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Re=O.stencilWrite;o.setTest(Re),Re&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ce(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?k(t.SAMPLE_ALPHA_TO_COVERAGE):N(t.SAMPLE_ALPHA_TO_COVERAGE)}function Q(O){H!==O&&(O?t.frontFace(t.CW):t.frontFace(t.CCW),H=O)}function K(O){O!==Bm?(k(t.CULL_FACE),O!==V&&(O===ld?t.cullFace(t.BACK):O===km?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):N(t.CULL_FACE),V=O}function ue(O){O!==se&&(q&&t.lineWidth(O),se=O)}function ce(O,_e,he){O?(k(t.POLYGON_OFFSET_FILL),(I!==_e||Y!==he)&&(I=_e,Y=he,a.getReversed()&&(_e=-_e,he=-he),t.polygonOffset(_e,he))):N(t.POLYGON_OFFSET_FILL)}function E(O){O?k(t.SCISSOR_TEST):N(t.SCISSOR_TEST)}function D(O){O===void 0&&(O=t.TEXTURE0+Z-1),re!==O&&(t.activeTexture(O),re=O)}function ne(O,_e,he){he===void 0&&(re===null?he=t.TEXTURE0+Z-1:he=re);let Re=pe[he];Re===void 0&&(Re={type:void 0,texture:void 0},pe[he]=Re),(Re.type!==O||Re.texture!==_e)&&(re!==he&&(t.activeTexture(he),re=he),t.bindTexture(O,_e||ee[O]),Re.type=O,Re.texture=_e)}function U(){let O=pe[re];O!==void 0&&O.type!==void 0&&(t.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function et(){try{t.compressedTexImage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function je(){try{t.compressedTexImage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function it(){try{t.texSubImage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function ve(){try{t.texSubImage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function pt(){try{t.compressedTexSubImage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function Xe(){try{t.compressedTexSubImage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function st(){try{t.texStorage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function C(){try{t.texStorage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function y(){try{t.texImage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function J(){try{t.texImage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function ye(O){return d[O]!==void 0?d[O]:t.getParameter(O)}function xe(O,_e){d[O]!==_e&&(t.pixelStorei(O,_e),d[O]=_e)}function we(O){ae.equals(O)===!1&&(t.scissor(O.x,O.y,O.z,O.w),ae.copy(O))}function Ee(O){be.equals(O)===!1&&(t.viewport(O.x,O.y,O.z,O.w),be.copy(O))}function fe(O,_e){let he=c.get(_e);he===void 0&&(he=new WeakMap,c.set(_e,he));let Re=he.get(O);Re===void 0&&(Re=t.getUniformBlockIndex(_e,O.name),t.uniformBlockBinding(_e,Re,Re),he.set(O,Re))}function me(O,_e,he){let Se=c.get(_e).get(O);l[Se]!==he&&(t.bindBufferBase(t.UNIFORM_BUFFER,Se,he),l[Se]=he)}function Ce(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},re=null,pe={},u={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,S=null,w=null,v=null,R=null,A=null,_=null,b=new at(0,0,0),z=0,P=!1,H=null,V=null,se=null,I=null,Y=null,ae.set(0,0,t.canvas.width,t.canvas.height),be.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:k,disable:N,bindFramebuffer:L,drawBuffers:G,useProgram:de,setBlending:$,setMaterial:F,setFlipSided:Q,setCullFace:K,setLineWidth:ue,setPolygonOffset:ce,setScissorTest:E,activeTexture:D,bindTexture:ne,unbindTexture:U,compressedTexImage2D:et,compressedTexImage3D:je,texImage2D:y,texImage3D:J,pixelStorei:xe,getParameter:ye,updateUBOMapping:fe,uniformBlockBinding:me,texStorage2D:st,texStorage3D:C,texSubImage2D:it,texSubImage3D:ve,compressedTexSubImage2D:pt,compressedTexSubImage3D:Xe,scissor:we,viewport:Ee,reset:Ce}}function eS(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,y){return g?new OffscreenCanvas(C,y):io("canvas")}function S(C,y,J){let ye=1,xe=st(C);if((xe.width>J||xe.height>J)&&(ye=J/Math.max(xe.width,xe.height)),ye<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let we=Math.floor(ye*xe.width),Ee=Math.floor(ye*xe.height);u===void 0&&(u=m(we,Ee));let fe=y?m(we,Ee):u;return fe.width=we,fe.height=Ee,fe.getContext("2d").drawImage(C,0,0,we,Ee),tt("WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+we+"x"+Ee+")."),fe}else return"data"in C&&tt("WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),C;return C}function w(C){return C.generateMipmaps}function v(C){t.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function A(C,y,J,ye,xe,we=!1){if(C!==null){if(t[C]!==void 0)return t[C];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ee;ye&&(Ee=e.get("EXT_texture_norm16"),Ee||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=y;if(y===t.RED&&(J===t.FLOAT&&(fe=t.R32F),J===t.HALF_FLOAT&&(fe=t.R16F),J===t.UNSIGNED_BYTE&&(fe=t.R8),J===t.UNSIGNED_SHORT&&Ee&&(fe=Ee.R16_EXT),J===t.SHORT&&Ee&&(fe=Ee.R16_SNORM_EXT)),y===t.RED_INTEGER&&(J===t.UNSIGNED_BYTE&&(fe=t.R8UI),J===t.UNSIGNED_SHORT&&(fe=t.R16UI),J===t.UNSIGNED_INT&&(fe=t.R32UI),J===t.BYTE&&(fe=t.R8I),J===t.SHORT&&(fe=t.R16I),J===t.INT&&(fe=t.R32I)),y===t.RG&&(J===t.FLOAT&&(fe=t.RG32F),J===t.HALF_FLOAT&&(fe=t.RG16F),J===t.UNSIGNED_BYTE&&(fe=t.RG8),J===t.UNSIGNED_SHORT&&Ee&&(fe=Ee.RG16_EXT),J===t.SHORT&&Ee&&(fe=Ee.RG16_SNORM_EXT)),y===t.RG_INTEGER&&(J===t.UNSIGNED_BYTE&&(fe=t.RG8UI),J===t.UNSIGNED_SHORT&&(fe=t.RG16UI),J===t.UNSIGNED_INT&&(fe=t.RG32UI),J===t.BYTE&&(fe=t.RG8I),J===t.SHORT&&(fe=t.RG16I),J===t.INT&&(fe=t.RG32I)),y===t.RGB_INTEGER&&(J===t.UNSIGNED_BYTE&&(fe=t.RGB8UI),J===t.UNSIGNED_SHORT&&(fe=t.RGB16UI),J===t.UNSIGNED_INT&&(fe=t.RGB32UI),J===t.BYTE&&(fe=t.RGB8I),J===t.SHORT&&(fe=t.RGB16I),J===t.INT&&(fe=t.RGB32I)),y===t.RGBA_INTEGER&&(J===t.UNSIGNED_BYTE&&(fe=t.RGBA8UI),J===t.UNSIGNED_SHORT&&(fe=t.RGBA16UI),J===t.UNSIGNED_INT&&(fe=t.RGBA32UI),J===t.BYTE&&(fe=t.RGBA8I),J===t.SHORT&&(fe=t.RGBA16I),J===t.INT&&(fe=t.RGBA32I)),y===t.RGB&&(J===t.UNSIGNED_SHORT&&Ee&&(fe=Ee.RGB16_EXT),J===t.SHORT&&Ee&&(fe=Ee.RGB16_SNORM_EXT),J===t.UNSIGNED_INT_5_9_9_9_REV&&(fe=t.RGB9_E5),J===t.UNSIGNED_INT_10F_11F_11F_REV&&(fe=t.R11F_G11F_B10F)),y===t.RGBA){let me=we?to:_t.getTransfer(xe);J===t.FLOAT&&(fe=t.RGBA32F),J===t.HALF_FLOAT&&(fe=t.RGBA16F),J===t.UNSIGNED_BYTE&&(fe=me===It?t.SRGB8_ALPHA8:t.RGBA8),J===t.UNSIGNED_SHORT&&Ee&&(fe=Ee.RGBA16_EXT),J===t.SHORT&&Ee&&(fe=Ee.RGBA16_SNORM_EXT),J===t.UNSIGNED_SHORT_4_4_4_4&&(fe=t.RGBA4),J===t.UNSIGNED_SHORT_5_5_5_1&&(fe=t.RGB5_A1)}return(fe===t.R16F||fe===t.R32F||fe===t.RG16F||fe===t.RG32F||fe===t.RGBA16F||fe===t.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function _(C,y){let J;return C?y===null||y===Mi||y===dr?J=t.DEPTH24_STENCIL8:y===li?J=t.DEPTH32F_STENCIL8:y===ha&&(J=t.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Mi||y===dr?J=t.DEPTH_COMPONENT24:y===li?J=t.DEPTH_COMPONENT32F:y===ha&&(J=t.DEPTH_COMPONENT16),J}function b(C,y){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==mn&&C.minFilter!==_n?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function z(C){let y=new WeakRef(C);i.get(C).__ref=y,p.add(y),x.register(C,y,y)}function P(C){let y=i.get(C).__ref;y!==void 0&&(p.delete(y),x.unregister(y))}function H(C){se(C.target)}function V(C){I(C.target)}function se(C){C.removeEventListener("dispose",H),P(C),Z(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function I(C){C.removeEventListener("dispose",V),P(C),X(C)}function Y(){for(let C of p){let y=C.deref();y!==void 0&&(y.isRenderTarget===!0?I(y):se(y))}p.clear(),d.clear()}function Z(C){let y=i.get(C);if(y.__webglInit===void 0)return;let J=C.source,ye=f.get(J);if(ye){let xe=ye[y.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&q(C),Object.keys(ye).length===0&&f.delete(J)}i.remove(C)}function q(C){let y=i.get(C);t.deleteTexture(y.__webglTexture);let J=C.source,ye=f.get(J);delete ye[y.__cacheKey],a.memory.textures--}function X(C){let y=i.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();let J=C.depthTexture;if(J&&J.renderTarget===C&&se(J),C.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(y.__webglFramebuffer[xe]))for(let we=0;we<y.__webglFramebuffer[xe].length;we++)t.deleteFramebuffer(y.__webglFramebuffer[xe][we]);else t.deleteFramebuffer(y.__webglFramebuffer[xe]);y.__webglDepthbuffer&&t.deleteRenderbuffer(y.__webglDepthbuffer[xe])}else{if(Array.isArray(y.__webglFramebuffer))for(let xe=0;xe<y.__webglFramebuffer.length;xe++)t.deleteFramebuffer(y.__webglFramebuffer[xe]);else t.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&t.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&t.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let xe=0;xe<y.__webglColorRenderbuffer.length;xe++)y.__webglColorRenderbuffer[xe]&&t.deleteRenderbuffer(y.__webglColorRenderbuffer[xe]);y.__webglDepthRenderbuffer&&t.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ye=C.textures;for(let xe=0,we=ye.length;xe<we;xe++){let Ee=i.get(ye[xe]);Ee.__webglTexture&&(t.deleteTexture(Ee.__webglTexture),a.memory.textures--),i.remove(ye[xe])}i.remove(C)}let j=0;function re(){j=0}function pe(){return j}function Le(C){j=C}function Be(){let C=j;return C>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,C}function ae(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function be(C,y){let J=i.get(C);if(C.isVideoTexture&&pt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&J.__version!==C.version){let ye=C.image;if(ye===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{F(J,C,y);return}}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,J.__webglTexture,t.TEXTURE0+y)}function Ne(C,y){let J=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){F(J,C,y);return}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,J.__webglTexture,t.TEXTURE0+y)}function ee(C,y){let J=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){F(J,C,y);return}n.bindTexture(t.TEXTURE_3D,J.__webglTexture,t.TEXTURE0+y)}function k(C,y){let J=i.get(C);if(C.version>0&&J.__version!==C.version){Q(J,C,y);return}n.bindTexture(t.TEXTURE_CUBE_MAP,J.__webglTexture,t.TEXTURE0+y)}let N={[Zr]:t.REPEAT,[si]:t.CLAMP_TO_EDGE,[Kr]:t.MIRRORED_REPEAT},L={[mn]:t.NEAREST,[o0]:t.NEAREST_MIPMAP_NEAREST,[Lo]:t.NEAREST_MIPMAP_LINEAR,[_n]:t.LINEAR,[Tc]:t.LINEAR_MIPMAP_NEAREST,[os]:t.LINEAR_MIPMAP_LINEAR},G={[u0]:t.NEVER,[Id]:t.ALWAYS,[d0]:t.LESS,[Cd]:t.LEQUAL,[f0]:t.EQUAL,[Rd]:t.GEQUAL,[p0]:t.GREATER,[m0]:t.NOTEQUAL};function de(C,y){if(y.type===li&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===_n||y.magFilter===Tc||y.magFilter===Lo||y.magFilter===os||y.minFilter===_n||y.minFilter===Tc||y.minFilter===Lo||y.minFilter===os)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(C,t.TEXTURE_WRAP_S,N[y.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,N[y.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,N[y.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,L[y.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,L[y.minFilter]),y.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,G[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===mn||y.minFilter!==Lo&&y.minFilter!==os||y.type===li&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ge(C,y){let J=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",H),z(y));let ye=y.source,xe=f.get(ye);xe===void 0&&(xe={},f.set(ye,xe));let we=ae(y);if(we!==C.__cacheKey){xe[we]===void 0&&(xe[we]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,J=!0),xe[we].usedTimes++;let Ee=xe[C.__cacheKey];Ee!==void 0&&(xe[C.__cacheKey].usedTimes--,Ee.usedTimes===0&&q(y)),C.__cacheKey=we,C.__webglTexture=xe[we].texture}return J}function T(C,y,J){return Math.floor(Math.floor(C/J)/y)}function $(C,y,J,ye){let we=C.updateRanges;if(we.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,y.width,y.height,J,ye,y.data);else{we.sort((O,_e)=>O.start-_e.start);let Ee=0;for(let O=1;O<we.length;O++){let _e=we[Ee],he=we[O],Re=_e.start+_e.count,Se=T(he.start,y.width,4),Te=T(_e.start,y.width,4);he.start<=Re+1&&Se===Te&&T(he.start+he.count-1,y.width,4)===Se?_e.count=Math.max(_e.count,he.start+he.count-_e.start):(++Ee,we[Ee]=he)}we.length=Ee+1;let fe=n.getParameter(t.UNPACK_ROW_LENGTH),me=n.getParameter(t.UNPACK_SKIP_PIXELS),Ce=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,y.width);for(let O=0,_e=we.length;O<_e;O++){let he=we[O],Re=Math.floor(he.start/4),Se=Math.ceil(he.count/4),Te=Re%y.width,$e=Math.floor(Re/y.width),ht=Se,Me=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Te),n.pixelStorei(t.UNPACK_SKIP_ROWS,$e),n.texSubImage2D(t.TEXTURE_2D,0,Te,$e,ht,Me,J,ye,y.data)}C.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,fe),n.pixelStorei(t.UNPACK_SKIP_PIXELS,me),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ce)}}function F(C,y,J){let ye=t.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ye=t.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ye=t.TEXTURE_3D);let xe=ge(C,y),we=y.source;n.bindTexture(ye,C.__webglTexture,t.TEXTURE0+J);let Ee=i.get(we);if(we.version!==Ee.__version||xe===!0){if(n.activeTexture(t.TEXTURE0+J),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let Me=_t.getPrimaries(_t.workingColorSpace),Qe=y.colorSpace===cs?null:_t.getPrimaries(y.colorSpace),ct=y.colorSpace===cs||Me===Qe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}n.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment);let me=S(y.image,!1,s.maxTextureSize);me=Xe(y,me);let Ce=r.convert(y.format,y.colorSpace),O=r.convert(y.type),_e=A(y.internalFormat,Ce,O,y.normalized,y.colorSpace,y.isVideoTexture);de(ye,y);let he,Re=y.mipmaps,Se=y.isVideoTexture!==!0,Te=Ee.__version===void 0||xe===!0,$e=we.dataReady,ht=b(y,me);if(y.isDepthTexture)_e=_(y.format===ls,y.type),Te&&(Se?n.texStorage2D(t.TEXTURE_2D,1,_e,me.width,me.height):n.texImage2D(t.TEXTURE_2D,0,_e,me.width,me.height,0,Ce,O,null));else if(y.isDataTexture)if(Re.length>0){Se&&Te&&n.texStorage2D(t.TEXTURE_2D,ht,_e,Re[0].width,Re[0].height);for(let Me=0,Qe=Re.length;Me<Qe;Me++)he=Re[Me],Se?$e&&n.texSubImage2D(t.TEXTURE_2D,Me,0,0,he.width,he.height,Ce,O,he.data):n.texImage2D(t.TEXTURE_2D,Me,_e,he.width,he.height,0,Ce,O,he.data);y.generateMipmaps=!1}else Se?(Te&&n.texStorage2D(t.TEXTURE_2D,ht,_e,me.width,me.height),$e&&$(y,me,Ce,O)):n.texImage2D(t.TEXTURE_2D,0,_e,me.width,me.height,0,Ce,O,me.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Se&&Te&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ht,_e,Re[0].width,Re[0].height,me.depth);for(let Me=0,Qe=Re.length;Me<Qe;Me++)if(he=Re[Me],y.format!==Si)if(Ce!==null)if(Se){if($e)if(y.layerUpdates.size>0){let ct=Bd(he.width,he.height,y.format,y.type);for(let De of y.layerUpdates){let Pt=he.data.subarray(De*ct/he.data.BYTES_PER_ELEMENT,(De+1)*ct/he.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Me,0,0,De,he.width,he.height,1,Ce,Pt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Me,0,0,0,he.width,he.height,me.depth,Ce,he.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Me,_e,he.width,he.height,me.depth,0,he.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?$e&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,Me,0,0,0,he.width,he.height,me.depth,Ce,O,he.data):n.texImage3D(t.TEXTURE_2D_ARRAY,Me,_e,he.width,he.height,me.depth,0,Ce,O,he.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Se&&Te&&n.texStorage2D(t.TEXTURE_2D,ht,_e,Re[0].width,Re[0].height);for(let Me=0,Qe=Re.length;Me<Qe;Me++)he=Re[Me],y.format!==Si?Ce!==null?Se?$e&&n.compressedTexSubImage2D(t.TEXTURE_2D,Me,0,0,he.width,he.height,Ce,he.data):n.compressedTexImage2D(t.TEXTURE_2D,Me,_e,he.width,he.height,0,he.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?$e&&n.texSubImage2D(t.TEXTURE_2D,Me,0,0,he.width,he.height,Ce,O,he.data):n.texImage2D(t.TEXTURE_2D,Me,_e,he.width,he.height,0,Ce,O,he.data)}else if(y.isDataArrayTexture)if(Se){if(Te&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ht,_e,me.width,me.height,me.depth),$e)if(y.layerUpdates.size>0){let Me=Bd(me.width,me.height,y.format,y.type);for(let Qe of y.layerUpdates){let ct=me.data.subarray(Qe*Me/me.data.BYTES_PER_ELEMENT,(Qe+1)*Me/me.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Qe,me.width,me.height,1,Ce,O,ct)}y.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ce,O,me.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,_e,me.width,me.height,me.depth,0,Ce,O,me.data);else if(y.isData3DTexture)Se?(Te&&n.texStorage3D(t.TEXTURE_3D,ht,_e,me.width,me.height,me.depth),$e&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ce,O,me.data)):n.texImage3D(t.TEXTURE_3D,0,_e,me.width,me.height,me.depth,0,Ce,O,me.data);else if(y.isFramebufferTexture){if(Te)if(Se)n.texStorage2D(t.TEXTURE_2D,ht,_e,me.width,me.height);else{let Me=me.width,Qe=me.height;for(let ct=0;ct<ht;ct++)n.texImage2D(t.TEXTURE_2D,ct,_e,Me,Qe,0,Ce,O,null),Me>>=1,Qe>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in t){let Me=t.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),me.parentNode!==Me){Me.appendChild(me),d.add(y),Me.onpaint=Qe=>{let ct=Qe.changedElements;for(let De of d)ct.includes(De.image)&&(De.needsUpdate=!0)},Me.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,me);else{let ct=t.RGBA,De=t.RGBA,Pt=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,ct,De,Pt,me)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Se&&Te){let Me=st(Re[0]);n.texStorage2D(t.TEXTURE_2D,ht,_e,Me.width,Me.height)}for(let Me=0,Qe=Re.length;Me<Qe;Me++)he=Re[Me],Se?$e&&n.texSubImage2D(t.TEXTURE_2D,Me,0,0,Ce,O,he):n.texImage2D(t.TEXTURE_2D,Me,_e,Ce,O,he);y.generateMipmaps=!1}else if(Se){if(Te){let Me=st(me);n.texStorage2D(t.TEXTURE_2D,ht,_e,Me.width,Me.height)}$e&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Ce,O,me)}else n.texImage2D(t.TEXTURE_2D,0,_e,Ce,O,me);w(y)&&y.mipmapsAutoUpdate===!0&&v(ye),Ee.__version=we.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Q(C,y,J){if(y.image.length!==6)return;let ye=ge(C,y),xe=y.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+J);let we=i.get(xe);if(xe.version!==we.__version||ye===!0){n.activeTexture(t.TEXTURE0+J);let Ee=_t.getPrimaries(_t.workingColorSpace),fe=y.colorSpace===cs?null:_t.getPrimaries(y.colorSpace),me=y.colorSpace===cs||Ee===fe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Ce=y.isCompressedTexture||y.image[0].isCompressedTexture,O=y.image[0]&&y.image[0].isDataTexture,_e=[];for(let De=0;De<6;De++)!Ce&&!O?_e[De]=S(y.image[De],!0,s.maxCubemapSize):_e[De]=O?y.image[De].image:y.image[De],_e[De]=Xe(y,_e[De]);let he=_e[0],Re=r.convert(y.format,y.colorSpace),Se=r.convert(y.type),Te=A(y.internalFormat,Re,Se,y.normalized,y.colorSpace),$e=y.isVideoTexture!==!0,ht=we.__version===void 0||ye===!0,Me=xe.dataReady,Qe=b(y,he);de(t.TEXTURE_CUBE_MAP,y);let ct;if(y.isDepthTexture){if(Te=_(y.format===ls,y.type),ht)if($e)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Te,he.width,he.height);else for(let De=0;De<6;De++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Te,he.width,he.height,0,Re,Se,null)}else if(Ce){$e&&ht&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Qe,Te,he.width,he.height);for(let De=0;De<6;De++){ct=_e[De].mipmaps;for(let Pt=0;Pt<ct.length;Pt++){let hn=ct[Pt];y.format!==Si?Re!==null?$e?Me&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,Pt,0,0,hn.width,hn.height,Re,hn.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,Pt,Te,hn.width,hn.height,0,hn.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?Me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,Pt,0,0,hn.width,hn.height,Re,Se,hn.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,Pt,Te,hn.width,hn.height,0,Re,Se,hn.data)}}}else{if(ct=y.mipmaps,$e&&ht){ct.length>0&&Qe++;let De=st(_e[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Qe,Te,De.width,De.height)}for(let De=0;De<6;De++)if(O){$e?Me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,_e[De].width,_e[De].height,Re,Se,_e[De].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Te,_e[De].width,_e[De].height,0,Re,Se,_e[De].data);for(let Pt=0;Pt<ct.length;Pt++){let Ss=ct[Pt].image[De].image;$e?Me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,Pt+1,0,0,Ss.width,Ss.height,Re,Se,Ss.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,Pt+1,Te,Ss.width,Ss.height,0,Re,Se,Ss.data)}}else{$e?Me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,Re,Se,_e[De]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Te,Re,Se,_e[De]);for(let Pt=0;Pt<ct.length;Pt++){let hn=ct[Pt];$e?Me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,Pt+1,0,0,Re,Se,hn.image[De]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,Pt+1,Te,Re,Se,hn.image[De])}}}w(y)&&y.mipmapsAutoUpdate===!0&&v(t.TEXTURE_CUBE_MAP),we.__version=xe.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function K(C,y,J,ye,xe,we){let Ee=r.convert(J.format,J.colorSpace),fe=r.convert(J.type),me=A(J.internalFormat,Ee,fe,J.normalized,J.colorSpace),Ce=i.get(y),O=i.get(J);if(O.__renderTarget=y,!Ce.__hasExternalTextures){let _e=Math.max(1,y.width>>we),he=Math.max(1,y.height>>we);xe===t.TEXTURE_3D||xe===t.TEXTURE_2D_ARRAY?n.texImage3D(xe,we,me,_e,he,y.depth,0,Ee,fe,null):n.texImage2D(xe,we,me,_e,he,0,Ee,fe,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),ve(y)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ye,xe,O.__webglTexture,0,it(y)):(xe===t.TEXTURE_2D||xe>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ye,xe,O.__webglTexture,we),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ue(C,y,J){if(t.bindRenderbuffer(t.RENDERBUFFER,C),y.depthBuffer){let ye=y.depthTexture,xe=ye&&ye.isDepthTexture?ye.type:null,we=_(y.stencilBuffer,xe),Ee=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ve(y)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,it(y),we,y.width,y.height):J?t.renderbufferStorageMultisample(t.RENDERBUFFER,it(y),we,y.width,y.height):t.renderbufferStorage(t.RENDERBUFFER,we,y.width,y.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ee,t.RENDERBUFFER,C)}else{let ye=y.textures;for(let xe=0;xe<ye.length;xe++){let we=ye[xe],Ee=r.convert(we.format,we.colorSpace),fe=r.convert(we.type),me=A(we.internalFormat,Ee,fe,we.normalized,we.colorSpace);ve(y)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,it(y),me,y.width,y.height):J?t.renderbufferStorageMultisample(t.RENDERBUFFER,it(y),me,y.width,y.height):t.renderbufferStorage(t.RENDERBUFFER,me,y.width,y.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ce(C,y,J){let ye=y.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xe=i.get(y.depthTexture);xe.__renderTarget=y;let we=ye?y.depthTexture.image[0]:y.depthTexture.image;(!xe.__webglTexture||we.width!==y.width||we.height!==y.height)&&(we.width=y.width,we.height=y.height,y.depthTexture.needsUpdate=!0),ye?k(y.depthTexture,0):be(y.depthTexture,0);let Ee=xe.__webglTexture,fe=it(y),me=ye?t.TEXTURE_CUBE_MAP_POSITIVE_X+J:t.TEXTURE_2D,Ce=y.depthTexture.format===ls?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(y.depthTexture.format===is)ve(y)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Ce,me,Ee,0,fe):t.framebufferTexture2D(t.FRAMEBUFFER,Ce,me,Ee,0);else if(y.depthTexture.format===ls)ve(y)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Ce,me,Ee,0,fe):t.framebufferTexture2D(t.FRAMEBUFFER,Ce,me,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function E(C){let y=i.get(C),J=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let ye=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ye){let xe=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ye.removeEventListener("dispose",xe)};ye.addEventListener("dispose",xe),y.__depthDisposeCallback=xe}y.__boundDepthTexture=ye}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(J)for(let ye=0;ye<6;ye++)ce(y.__webglFramebuffer[ye],C,ye);else C.texture.mipmaps.length>0?ce(y.__webglFramebuffer[0],C,0):ce(y.__webglFramebuffer,C,0);else if(J){y.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[ye]),y.__webglDepthbuffer[ye]===void 0)y.__webglDepthbuffer[ye]=t.createRenderbuffer(),ue(y.__webglDepthbuffer[ye],C,!1);else{let xe=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,we=y.__webglDepthbuffer[ye];t.bindRenderbuffer(t.RENDERBUFFER,we),t.framebufferRenderbuffer(t.FRAMEBUFFER,xe,t.RENDERBUFFER,we)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=t.createRenderbuffer(),ue(y.__webglDepthbuffer,C,!1);else{let xe=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,we=y.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,we),t.framebufferRenderbuffer(t.FRAMEBUFFER,xe,t.RENDERBUFFER,we)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function D(C,y,J){let ye=i.get(C);y!==void 0&&K(ye.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),J!==void 0&&E(C)}function ne(C){let y=C.texture,J=i.get(C),ye=i.get(y);C.addEventListener("dispose",V),z(C);let xe=C.textures,we=C.isWebGLCubeRenderTarget===!0,Ee=xe.length>1;if(Ee||(ye.__webglTexture===void 0&&(ye.__webglTexture=t.createTexture()),ye.__version=y.version,a.memory.textures++),we){J.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(y.mipmaps.length>0){J.__webglFramebuffer[fe]=[];for(let me=0;me<y.mipmaps.length;me++)J.__webglFramebuffer[fe][me]=t.createFramebuffer()}else J.__webglFramebuffer[fe]=t.createFramebuffer()}else{if(y.mipmaps.length>0){J.__webglFramebuffer=[];for(let fe=0;fe<y.mipmaps.length;fe++)J.__webglFramebuffer[fe]=t.createFramebuffer()}else J.__webglFramebuffer=t.createFramebuffer();if(Ee)for(let fe=0,me=xe.length;fe<me;fe++){let Ce=i.get(xe[fe]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=t.createTexture(),a.memory.textures++)}if(C.samples>0&&ve(C)===!1){J.__webglMultisampledFramebuffer=t.createFramebuffer(),J.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let fe=0;fe<xe.length;fe++){let me=xe[fe];J.__webglColorRenderbuffer[fe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,J.__webglColorRenderbuffer[fe]);let Ce=r.convert(me.format,me.colorSpace),O=r.convert(me.type),_e=A(me.internalFormat,Ce,O,me.normalized,me.colorSpace,C.isXRRenderTarget===!0),he=it(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,he,_e,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,J.__webglColorRenderbuffer[fe])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(J.__webglDepthRenderbuffer=t.createRenderbuffer(),ue(J.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(we){n.bindTexture(t.TEXTURE_CUBE_MAP,ye.__webglTexture),de(t.TEXTURE_CUBE_MAP,y);for(let fe=0;fe<6;fe++)if(y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)K(J.__webglFramebuffer[fe][me],C,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,me);else K(J.__webglFramebuffer[fe],C,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);w(y)?v(t.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),n.unbindTexture()}else if(Ee){for(let fe=0,me=xe.length;fe<me;fe++){let Ce=xe[fe],O=i.get(Ce),_e=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_e=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(_e,O.__webglTexture),de(_e,Ce),K(J.__webglFramebuffer,C,Ce,t.COLOR_ATTACHMENT0+fe,_e,0),w(Ce)&&v(_e)}n.unbindTexture()}else{let fe=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(fe=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(fe,ye.__webglTexture),de(fe,y),y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)K(J.__webglFramebuffer[me],C,y,t.COLOR_ATTACHMENT0,fe,me);else K(J.__webglFramebuffer,C,y,t.COLOR_ATTACHMENT0,fe,0);w(y)?v(fe):y.mipmaps.length>0&&t.texParameteri(fe,t.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&E(C)}function U(C){let y=C.textures;for(let J=0,ye=y.length;J<ye;J++){let xe=y[J];if(w(xe)&&xe.mipmapsAutoUpdate===!0){let we=R(C),Ee=i.get(xe).__webglTexture;n.bindTexture(we,Ee),v(we),n.unbindTexture()}}}let et=[];function je(C){if(C.samples>0){if(ve(C)===!1){let y=C.textures,J=C.width,ye=C.height,xe=t.COLOR_BUFFER_BIT,we=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ee=i.get(C),fe=y.length>1;if(fe)for(let Ce=0;Ce<y.length;Ce++)n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ce,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ce,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ce=0;Ce<y.length;Ce++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(xe|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(xe|=t.STENCIL_BUFFER_BIT)),fe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ce]);let O=i.get(y[Ce]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,O,0)}t.blitFramebuffer(0,0,J,ye,0,0,J,ye,xe,t.NEAREST),l===!0&&(et.length=0,et.push(t.COLOR_ATTACHMENT0+Ce),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&et.push(we),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,et))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),fe)for(let Ce=0;Ce<y.length;Ce++){n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ce,t.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ce]);let O=i.get(y[Ce]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ce,t.TEXTURE_2D,O,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let y=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[y])}}}function it(C){return Math.min(s.maxSamples,C.samples)}function ve(C){let y=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function pt(C){let y=a.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function Xe(C,y){let J=C.colorSpace,ye=C.format,xe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||J!==ss&&J!==cs&&(_t.getTransfer(J)===It?(ye!==Si||xe!==Zn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",J)),y}function st(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=re,this.getTextureUnits=pe,this.setTextureUnits=Le,this.setTexture2D=be,this.setTexture2DArray=Ne,this.setTexture3D=ee,this.setTextureCube=k,this.rebindTextures=D,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=E,this.setupFrameBufferTexture=K,this.useMultisampledRTT=ve,this.dispose=Y}function tS(t,e){function n(i,s=cs){let r,a=_t.getTransfer(s);if(i===Zn)return t.UNSIGNED_BYTE;if(i===Cc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Rc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===wd)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Ad)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Md)return t.BYTE;if(i===Sd)return t.SHORT;if(i===ha)return t.UNSIGNED_SHORT;if(i===Ec)return t.INT;if(i===Mi)return t.UNSIGNED_INT;if(i===li)return t.FLOAT;if(i===Kn)return t.HALF_FLOAT;if(i===Td)return t.ALPHA;if(i===Ed)return t.RGB;if(i===Si)return t.RGBA;if(i===is)return t.DEPTH_COMPONENT;if(i===ls)return t.DEPTH_STENCIL;if(i===Ic)return t.RED;if(i===Pc)return t.RED_INTEGER;if(i===ks)return t.RG;if(i===Lc)return t.RG_INTEGER;if(i===Nc)return t.RGBA_INTEGER;if(i===No||i===Do||i===Uo||i===Fo)if(a===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dc||i===Uc||i===Fc||i===Oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bc||i===kc||i===zc||i===Gc||i===Vc||i===Oo||i===Hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bc||i===kc)return a===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gc)return r.COMPRESSED_R11_EAC;if(i===Vc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Oo)return r.COMPRESSED_RG11_EAC;if(i===Hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wc||i===Xc||i===qc||i===$c||i===Yc||i===Zc||i===Kc||i===jc||i===Jc||i===Qc||i===eh||i===th||i===nh||i===ih)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$c)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===eh)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===th)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nh)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ih)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sh||i===rh||i===ah)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===sh)return a===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===oh||i===lh||i===Bo||i===ch)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===oh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dr?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var nS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iS=`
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

}`,Jd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new mo(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new In({vertexShader:nS,fragmentShader:iS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new kt(new ar(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qd=class extends Li{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Jd,m={},S=n.getContextAttributes(),w=null,v=null,R=[],A=[],_=new le,b=null,z=null,P=new Rn;P.viewport=new Wt;let H=new Rn;H.viewport=new Wt;let V=[P,H],se=new Mc,I=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let be=R[ae];return be===void 0&&(be=new Qr,R[ae]=be),be.getTargetRaySpace()},this.getControllerGrip=function(ae){let be=R[ae];return be===void 0&&(be=new Qr,R[ae]=be),be.getGripSpace()},this.getHand=function(ae){let be=R[ae];return be===void 0&&(be=new Qr,R[ae]=be),be.getHandSpace()};function Z(ae){let be=A.indexOf(ae.inputSource);if(be===-1)return;let Ne=R[be];Ne!==void 0&&(Ne.update(ae.inputSource,ae.frame,c||a),Ne.dispatchEvent({type:ae.type,data:ae.inputSource}))}function q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",X);for(let ae=0;ae<R.length;ae++){let be=A[ae];be!==null&&(A[ae]=null,R[ae].disconnect(be))}I=null,Y=null,g.reset();for(let ae in m)delete m[ae];if(e.setRenderTarget(w),f=null,u=null,d=null,s=null,v=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),z!==null){let ae=z.camera;ae.fov=z.fov,ae.zoom=z.zoom,ae.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,i.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,i.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,n)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",X),S.xrCompatible!==!0&&await n.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,ee=null,k=null;S.depth&&(k=S.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Ne=S.stencil?ls:is,ee=S.stencil?dr:Mi);let N={colorFormat:n.RGBA8,depthFormat:k,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(N),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Xn(u.textureWidth,u.textureHeight,{format:Si,type:Zn,depthTexture:new as(u.textureWidth,u.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ne={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,Ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Xn(f.framebufferWidth,f.framebufferHeight,{format:Si,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Be.setContext(s),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(ae){for(let be=0;be<ae.removed.length;be++){let Ne=ae.removed[be],ee=A.indexOf(Ne);ee>=0&&(A[ee]=null,R[ee].disconnect(Ne))}for(let be=0;be<ae.added.length;be++){let Ne=ae.added[be],ee=A.indexOf(Ne);if(ee===-1){for(let N=0;N<R.length;N++)if(N>=A.length){A.push(Ne),ee=N;break}else if(A[N]===null){A[N]=Ne,ee=N;break}if(ee===-1)break}let k=R[ee];k&&k.connect(Ne)}}function j(ae,be){be===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(be.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let be=ae.near,Ne=ae.far;g.texture!==null&&(g.depthNear>0&&(be=g.depthNear),g.depthFar>0&&(Ne=g.depthFar)),se.near=H.near=P.near=be,se.far=H.far=P.far=Ne,(I!==se.near||Y!==se.far)&&(s.updateRenderState({depthNear:se.near,depthFar:se.far}),I=se.near,Y=se.far),se.layers.mask=ae.layers.mask|6,P.layers.mask=se.layers.mask&-5,H.layers.mask=se.layers.mask&-3;let ee=ae.parent,k=se.cameras;j(se,ee);for(let N=0;N<k.length;N++)j(k[N],ee);se.projectionMatrix.copy(P.projectionMatrix),se.projectionMatrixInverse.copy(P.projectionMatrixInverse),z===null&&ae.isPerspectiveCamera&&(z={camera:ae,fov:ae.fov,zoom:ae.zoom}),re(ae,se,ee)};function re(ae,be,Ne){Ne===null?ae.matrix.copy(be.matrixWorld):(ae.matrix.copy(Ne.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(be.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(be.projectionMatrix),ae.projectionMatrixInverse.copy(be.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Jl*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return se},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ae){l=ae,u!==null&&(u.fixedFoveation=ae),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ae)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(se)},this.getCameraTexture=function(ae){return m[ae]};let pe=null;function Le(ae,be){if(h=be.getViewerPose(c||a),p=be,h!==null){let Ne=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let ee=!1;Ne.length!==se.cameras.length&&(se.cameras.length=0,ee=!0);for(let G=0;G<Ne.length;G++){let de=Ne[G],ge=null;if(f!==null)ge=f.getViewport(de);else{let $=d.getViewSubImage(u,de);ge=$.viewport,G===0&&(e.setRenderTargetTextures(v,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(v))}let T=V[G];T===void 0&&(T=new Rn,T.layers.enable(G),T.viewport=new Wt,V[G]=T),T.matrix.fromArray(de.transform.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale),T.projectionMatrix.fromArray(de.projectionMatrix),T.projectionMatrixInverse.copy(T.projectionMatrix).invert(),T.viewport.set(ge.x,ge.y,ge.width,ge.height),G===0&&(se.matrix.copy(T.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale)),ee===!0&&se.cameras.push(T)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let G=d.getDepthInformation(Ne[0]);G&&G.isValid&&G.texture&&g.init(G,s.renderState)}if(k&&k.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let G=0;G<Ne.length;G++){let de=Ne[G].camera;if(de){let ge=m[de];ge||(ge=new mo,m[de]=ge);let T=d.getCameraImage(de);ge.sourceTexture=T}}}}for(let Ne=0;Ne<R.length;Ne++){let ee=A[Ne],k=R[Ne];ee!==null&&k!==void 0&&k.update(ee,be,c||a)}pe&&pe(ae,be),be.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:be}),p=null}let Be=new j0;Be.setAnimationLoop(Le),this.setAnimationLoop=function(ae){pe=ae},this.dispose=function(){}}},sS=new St,og=new Ye;og.set(-1,0,0,0,1,0,0,0,1);function rS(t,e){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Ud(t)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,w,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,S,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===xn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===xn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S=e.get(m),w=S.envMap,v=S.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(sS.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(og),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,S,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=w*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,S){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let S=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function aS(t,e,n,i){let s={},r={};function a(S,w){let v=w.program;i.uniformBlockBinding(S,v,s[S.id])}function o(S,w){let v=s[S.id];v===void 0&&(p(S),v=l(S),s[S.id]=v,S.addEventListener("dispose",g));let R=w.program;i.updateUBOMapping(S,R);let A=e.render.frame;r[S.id]!==A&&(c(S),r[S.id]=A)}function l(S){let w=t.createBuffer(),v=S.__size,R=S.usage;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,v,R),t.bindBuffer(t.UNIFORM_BUFFER,null),w}function c(S){let w=s[S.id],v=S.uniforms,R=S.__cache;t.bindBuffer(t.UNIFORM_BUFFER,w);for(let A=0,_=v.length;A<_;A++){let b=v[A];if(Array.isArray(b))for(let z=0,P=b.length;z<P;z++)h(b[z],A,z,R);else h(b,A,0,R)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(S,w,v,R){if(u(S,w,v,R)===!0){let A=S.__offset,_=S.value;if(Array.isArray(_)){let b=0;for(let z=0;z<_.length;z++){let P=_[z],H=x(P,!0);d(P,S.__data,b),b+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,S.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,S.__data)}}function d(S,w,v){typeof S=="number"||typeof S=="boolean"?w[v]=S:S.isMatrix3?(w[v]=S.elements[0],w[v+1]=S.elements[1],w[v+2]=S.elements[2],w[v+3]=0,w[v+4]=S.elements[3],w[v+5]=S.elements[4],w[v+6]=S.elements[5],w[v+7]=0,w[v+8]=S.elements[6],w[v+9]=S.elements[7],w[v+10]=S.elements[8],w[v+11]=0):ArrayBuffer.isView(S)?w.set(S.subarray(0,w.length-v),v):S.toArray(w,v)}function u(S,w,v,R){let A=S.value,_=w+"_"+v;if(Array.isArray(A)){R[_]===void 0&&(R[_]=[]);let b=R[_],z=!1;for(let P=0;P<A.length;P++)f(A[P],b,P)===!0&&(z=!0);return z}return f(A,R,_)}function f(S,w,v){if(w[v]===void 0)return typeof S=="number"||typeof S=="boolean"?w[v]=S:ArrayBuffer.isView(S)?w[v]=S.slice():w[v]=S.clone(),!0;{let R=w[v];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return w[v]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function p(S){let w=S.uniforms,v=0,R=16;for(let _=0,b=w.length;_<b;_++){let z=Array.isArray(w[_])?w[_]:[w[_]];for(let P=0,H=z.length;P<H;P++){let V=z[P],se=Array.isArray(V.value)?V.value:[V.value],I=Array.isArray(w[_])||Array.isArray(V.value),Y=v;for(let q=0,X=se.length;q<X;q++){let j=se[q],re=x(j,I),pe=v%R,Le=pe%re.boundary,Be=pe+Le;v+=Le,Be!==0&&R-Be<re.storage&&(v+=R-Be),q===0&&(Y=v),v+=re.storage}let Z=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new Z((v-Y)/Float32Array.BYTES_PER_ELEMENT),V.__offset=Y}}let A=v%R;return A>0&&(v+=R-A),S.__size=v,S.__cache={},this}function x(S,w){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=16,v.storage=48):S.isMatrix4?(v.boundary=16,v.storage=64):S.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(v.boundary=16,v.storage=S.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",S),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(S){let w=S.target;w.removeEventListener("dispose",g),t.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let S in s)t.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}var oS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function lS(){return Fi===null&&(Fi=new lo(oS,16,16,ks,Kn),Fi.name="DFG_LUT",Fi.minFilter=_n,Fi.magFilter=_n,Fi.wrapS=si,Fi.wrapT=si,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var fh=class{constructor(e={}){let{canvas:n=_0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Zn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,g=new Set([Nc,Lc,Pc]),m=new Set([Zn,Mi,ha,dr,Cc,Rc]),S=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},R=null,A=null,_=[],b=[],z=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,H=!1,V=null,se=null,I=null,Y=null;this._outputColorSpace=pn;let Z=0,q=0,X=null,j=-1,re=null,pe=new Wt,Le=new Wt,Be=null,ae=new at(0),be=0,Ne=n.width,ee=n.height,k=1,N=null,L=null,G=new Wt(0,0,Ne,ee),de=new Wt(0,0,Ne,ee),ge=!1,T=new nr,$=new ic,F=!1,Q=!1,K=new St,ue=new B,ce=new Wt,E={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D=!1;function ne(){return X===null?k:1}let U=i;function et(M,W){return n.getContext(M,W)}let je,it,ve,pt,Xe,st,C,y,J,ye,xe,we,Ee,fe,me,Ce,O,_e,he,Re,Se,Te,$e;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",Qe,!1),n.addEventListener("webglcontextrestored",ct,!1),n.addEventListener("webglcontextcreationerror",De,!1),U===null){let W="webgl2";if(U=et(W,M),U===null)throw et(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(M){throw n.removeEventListener("webglcontextlost",Qe,!1),n.removeEventListener("webglcontextrestored",ct,!1),n.removeEventListener("webglcontextcreationerror",De,!1),rt("WebGLRenderer: "+M.message),M}function ht(){je=new vb(U),je.init(),Se=new tS(U,je),it=new lb(U,je,e,Se),ve=new QM(U,je),it.reversedDepthBuffer&&u&&ve.buffers.depth.setReversed(!0),se=U.createFramebuffer(),I=U.createFramebuffer(),Y=U.createFramebuffer(),pt=new Mb(U),Xe=new kM,st=new eS(U,je,ve,Xe,it,Se,pt),C=new xb(P),y=new wy(U),Te=new ab(U,y),J=new yb(U,y,pt,Te),ye=new wb(U,J,y,Te,pt),_e=new Sb(U,it,st),me=new cb(Xe),xe=new BM(P,C,je,it,Te,me),we=new rS(P,Xe),Ee=new GM,fe=new $M(je),O=new rb(P,C,ve,ye,p,l),Ce=new JM(P,ye,it),$e=new aS(U,pt,it,ve),he=new ob(U,je,pt),Re=new bb(U,je,pt),pt.programs=xe.programs,P.capabilities=it,P.extensions=je,P.properties=Xe,P.renderLists=Ee,P.shadowMap=Ce,P.state=ve,P.info=pt}x!==Zn&&(z=new Tb(x,n.width,n.height,o,s,r));let Me=new Qd(P,U);this.xr=Me,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=je.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=je.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(M){M!==void 0&&(k=M,this.setSize(Ne,ee,!1))},this.getSize=function(M){return M.set(Ne,ee)},this.setSize=function(M,W,oe=!0){if(Me.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=M,ee=W,n.width=Math.floor(M*k),n.height=Math.floor(W*k),oe===!0&&(n.style.width=M+"px",n.style.height=W+"px"),z!==null&&z.setSize(n.width,n.height),this.setViewport(0,0,M,W)},this.getDrawingBufferSize=function(M){return M.set(Ne*k,ee*k).floor()},this.setDrawingBufferSize=function(M,W,oe){Ne=M,ee=W,k=oe,n.width=Math.floor(M*oe),n.height=Math.floor(W*oe),this.setViewport(0,0,M,W)},this.setEffects=function(M){if(x===Zn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let W=0;W<M.length;W++)if(M[W].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(pe)},this.getViewport=function(M){return M.copy(G)},this.setViewport=function(M,W,oe,te){M.isVector4?G.set(M.x,M.y,M.z,M.w):G.set(M,W,oe,te),ve.viewport(pe.copy(G).multiplyScalar(ne()).round())},this.getScissor=function(M){return M.copy(de)},this.setScissor=function(M,W,oe,te){M.isVector4?de.set(M.x,M.y,M.z,M.w):de.set(M,W,oe,te),ve.scissor(Le.copy(de).multiplyScalar(ne()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(M){ve.setScissorTest(ge=M)},this.setOpaqueSort=function(M){N=M},this.setTransparentSort=function(M){L=M},this.getClearColor=function(M){return M.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(M=!0,W=!0,oe=!0){let te=0;if(M){let ie=!1;if(X!==null){let Pe=X.texture.format;ie=g.has(Pe)}if(ie){let Pe=X.texture.type,ke=m.has(Pe),Ie=O.getClearColor(),Oe=O.getClearAlpha(),qe=Ie.r,ot=Ie.g,mt=Ie.b;ke?(S[0]=qe,S[1]=ot,S[2]=mt,S[3]=Oe,U.clearBufferuiv(U.COLOR,0,S)):(w[0]=qe,w[1]=ot,w[2]=mt,w[3]=Oe,U.clearBufferiv(U.COLOR,0,w))}else te|=U.COLOR_BUFFER_BIT}W&&(te|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(te|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&U.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),V=M},this.dispose=function(){n.removeEventListener("webglcontextlost",Qe,!1),n.removeEventListener("webglcontextrestored",ct,!1),n.removeEventListener("webglcontextcreationerror",De,!1),O.dispose(),Ee.dispose(),fe.dispose(),st.dispose(),Xe.dispose(),C.dispose(),ye.dispose(),J.dispose(),Te.dispose(),$e.dispose(),xe.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Kp),Me.removeEventListener("sessionend",jp),Zs.stop()};function Qe(M){M.preventDefault(),Ld("WebGLRenderer: Context Lost."),H=!0}function ct(){Ld("WebGLRenderer: Context Restored."),H=!1;let M=pt.autoReset,W=Ce.enabled,oe=Ce.autoUpdate,te=Ce.needsUpdate,ie=Ce.type;ht(),pt.autoReset=M,Ce.enabled=W,Ce.autoUpdate=oe,Ce.needsUpdate=te,Ce.type=ie}function De(M){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Pt(M){let W=M.target;W.removeEventListener("dispose",Pt),hn(W)}function hn(M){Ss(M),Xe.remove(M)}function Ss(M){let W=Xe.get(M).programs;W!==void 0&&(W.forEach(function(oe){xe.releaseProgram(oe)}),M.isShaderMaterial&&xe.releaseShaderCache(M))}this.renderBufferDirect=function(M,W,oe,te,ie,Pe){W===null&&(W=E);let ke=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ie=nv(M,W,oe,te,ie);ve.setMaterial(te,ke);let Oe=oe.index,qe=1;if(te.wireframe===!0){if(Oe=J.getWireframeAttribute(oe),Oe===void 0)return;qe=2}let ot=oe.drawRange,mt=oe.attributes.position,Ge=ot.start*qe,gt=(ot.start+ot.count)*qe;Pe!==null&&(Ge=Math.max(Ge,Pe.start*qe),gt=Math.min(gt,(Pe.start+Pe.count)*qe)),Oe!==null?(Ge=Math.max(Ge,0),gt=Math.min(gt,Oe.count)):mt!=null&&(Ge=Math.max(Ge,0),gt=Math.min(gt,mt.count));let jt=gt-Ge;if(jt<0||jt===1/0)return;Te.setup(ie,te,Ie,oe,Oe);let Dt,Nt=he;if(Oe!==null&&(Dt=y.get(Oe),Nt=Re,Nt.setIndex(Dt)),ie.isMesh)te.wireframe===!0?(ve.setLineWidth(te.wireframeLinewidth*ne()),Nt.setMode(U.LINES)):Nt.setMode(U.TRIANGLES);else if(ie.isLine){let bn=te.linewidth;bn===void 0&&(bn=1),ve.setLineWidth(bn*ne()),ie.isLineSegments?Nt.setMode(U.LINES):ie.isLineLoop?Nt.setMode(U.LINE_LOOP):Nt.setMode(U.LINE_STRIP)}else ie.isPoints?Nt.setMode(U.POINTS):ie.isSprite&&Nt.setMode(U.TRIANGLES);if(ie.isBatchedMesh)if(je.get("WEBGL_multi_draw"))Nt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let bn=ie._multiDrawStarts,Ve=ie._multiDrawCounts,Cn=ie._multiDrawCount,Ct=Oe?y.get(Oe).bytesPerElement:1,Ks=Xe.get(te).currentProgram.getUniforms();for(let Mn=0;Mn<Cn;Mn++)Ks.setValue(U,"_gl_DrawID",Mn),Nt.render(bn[Mn]/Ct,Ve[Mn])}else if(ie.isInstancedMesh)Nt.renderInstances(Ge,jt,ie.count);else if(oe.isInstancedBufferGeometry){let bn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Ve=Math.min(oe.instanceCount,bn);Nt.renderInstances(Ge,jt,Ve)}else Nt.render(Ge,jt)};function Zp(M,W,oe,te){V!==null&&M.isNodeMaterial&&V.setObject(te,M),F===!0&&me.setState(M,oe,!1),M.transparent===!0&&M.side===Yn&&M.forceSinglePass===!1?(M.side=xn,M.needsUpdate=!0,Ha(M,W,te),M.side=Bs,M.needsUpdate=!0,Ha(M,W,te),M.side=Yn):Ha(M,W,te)}this.compile=function(M,W,oe=null){oe===null&&(oe=M),V!==null&&V.renderStart(M,W,oe),A=fe.get(oe),A.init(W),b.push(A),oe.traverseVisible(function(ie){ie.isLight&&ie.layers.test(W.layers)&&(A.pushLight(ie),ie.castShadow&&A.pushShadow(ie))}),M!==oe&&M.traverseVisible(function(ie){ie.isLight&&ie.layers.test(W.layers)&&(A.pushLight(ie),ie.castShadow&&A.pushShadow(ie))}),A.setupLights(),V!==null&&V.updateLights(A.state.lightsArray),Q=this.localClippingEnabled,F=me.init(this.clippingPlanes,Q),F===!0&&me.setGlobalState(this.clippingPlanes,W),V!==null&&Ce.render(A.state.shadowsArray,oe,W);let te=new Set;return M.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Pe=ie.material;if(Pe)if(Array.isArray(Pe))for(let ke=0;ke<Pe.length;ke++){let Ie=Pe[ke];Zp(Ie,oe,W,ie),te.add(Ie)}else Zp(Pe,oe,W,ie),te.add(Pe)}),A=b.pop(),V!==null&&V.renderEnd(),te},this.compileAsync=function(M,W,oe=null){let te=this.compile(M,W,oe);return new Promise(ie=>{function Pe(){if(te.forEach(function(ke){let Oe=Xe.get(ke).currentProgram;(Oe===void 0||Oe.isReady())&&te.delete(ke)}),te.size===0){ie(M);return}setTimeout(Pe,10)}je.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Au=null;function ev(M){Au&&Au(M)}function Kp(){Zs.stop()}function jp(){Zs.start()}let Zs=new j0;Zs.setAnimationLoop(ev),typeof self<"u"&&Zs.setContext(self),this.setAnimationLoop=function(M){Au=M,Me.setAnimationLoop(M),M===null?Zs.stop():Zs.start()},Me.addEventListener("sessionstart",Kp),Me.addEventListener("sessionend",jp),this.render=function(M,W){if(W!==void 0&&W.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;V!==null&&V.renderStart(M,W);let oe=Me.enabled===!0&&Me.isPresenting===!0,te=z!==null&&(X===null||oe)&&z.begin(P,X);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(W),W=Me.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,W,X),A=fe.get(M,b.length),A.init(W),A.state.textureUnits=st.getTextureUnits(),b.push(A),K.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?$.setFromArrayCamera(W):T.setFromProjectionMatrix(K,ri,W.reversedDepth),Q=this.localClippingEnabled,F=me.init(this.clippingPlanes,Q),R=Ee.get(M,_.length),R.init(),_.push(R),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let ke=P.xr.getDepthSensingMesh();ke!==null&&Tu(ke,W,-1/0,P.sortObjects)}Tu(M,W,0,P.sortObjects),R.finish(),V!==null&&V.updateLights(A.state.lightsArray),P.sortObjects===!0&&R.sort(N,L),D=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,D&&O.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),F===!0&&me.beginShadows();let ie=A.state.shadowsArray;if(Ce.render(ie,M,W),F===!0&&me.endShadows(),(te&&z.hasRenderPass())===!1){let ke=R.opaque,Ie=R.transmissive;if(A.setupLights(),W.isArrayCamera){let Oe=W.cameras;if(Ie.length>0)for(let qe=0,ot=Oe.length;qe<ot;qe++){let mt=Oe[qe];Qp(ke,Ie,M,mt)}D&&O.render(M);for(let qe=0,ot=Oe.length;qe<ot;qe++){let mt=Oe[qe];Jp(R,M,mt,mt.viewport)}}else Ie.length>0&&Qp(ke,Ie,M,W),D&&O.render(M),Jp(R,M,W)}X!==null&&q===0&&(st.updateMultisampleRenderTarget(X),st.updateRenderTargetMipmap(X)),te&&z.end(P),M.isScene===!0&&M.onAfterRender(P,M,W),Te.resetDefaultState(),j=-1,re=null,b.pop(),b.length>0?(A=b[b.length-1],st.setTextureUnits(A.state.textureUnits),F===!0&&me.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,V!==null&&V.renderEnd()};function Tu(M,W,oe,te){if(M.visible===!1)return;if(M.layers.test(W.layers)){if(M.isGroup)oe=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(W);else if(M.isLight)A.pushLight(M),M.castShadow&&A.pushShadow(M);else if(M.isSprite){let ke=W.isArrayCamera?$:T;if(!M.frustumCulled||M.intersectsFrustum(ke)){te&&ce.setFromMatrixPosition(M.matrixWorld).applyMatrix4(K);let Ie=ye.update(M),Oe=M.material;Oe.visible&&R.push(M,Ie,Oe,oe,ce.z,null,W)}}else if(M.isMesh||M.isLine||M.isPoints){let ke=W.isArrayCamera?$:T;if(!M.frustumCulled||M.intersectsFrustum(ke)){let Ie=ye.update(M),Oe=M.material;if(te&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ce.copy(M.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),ce.copy(Ie.boundingSphere.center)),ce.applyMatrix4(M.matrixWorld).applyMatrix4(K)),Array.isArray(Oe)){let qe=Ie.groups;for(let ot=0,mt=qe.length;ot<mt;ot++){let Ge=qe[ot],gt=Oe[Ge.materialIndex];gt&&gt.visible&&R.push(M,Ie,gt,oe,ce.z,Ge,W)}}else Oe.visible&&R.push(M,Ie,Oe,oe,ce.z,null,W)}}}let Pe=M.children;for(let ke=0,Ie=Pe.length;ke<Ie;ke++)Tu(Pe[ke],W,oe,te)}function Jp(M,W,oe,te){let{opaque:ie,transmissive:Pe,transparent:ke}=M;A.setupLightsView(oe),F===!0&&me.setGlobalState(P.clippingPlanes,oe),te&&ve.viewport(pe.copy(te)),ie.length>0&&_l(ie,W,oe),Pe.length>0&&_l(Pe,W,oe),ke.length>0&&_l(ke,W,oe),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Qp(M,W,oe,te){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[te.id]===void 0){let Ge=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[te.id]=new Xn(1,1,{generateMipmaps:!0,type:Ge?Kn:Zn,minFilter:os,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Pe=A.state.transmissionRenderTarget[te.id],ke=te.viewport||pe;Pe.setSize(ke.z*P.transmissionResolutionScale,ke.w*P.transmissionResolutionScale);let Ie=P.getRenderTarget(),Oe=P.getActiveCubeFace(),qe=P.getActiveMipmapLevel();P.setRenderTarget(Pe),P.getClearColor(ae),be=P.getClearAlpha(),be<1&&P.setClearColor(16777215,.5),P.clear(),D&&O.render(oe);let ot=P.toneMapping;P.toneMapping=Ui;let mt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),A.setupLightsView(te),F===!0&&me.setGlobalState(P.clippingPlanes,te),_l(M,oe,te),st.updateMultisampleRenderTarget(Pe),st.updateRenderTargetMipmap(Pe),je.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let gt=0,jt=W.length;gt<jt;gt++){let Dt=W[gt],{object:Nt,geometry:bn,material:Ve,group:Cn}=Dt;if(Ve.side===Yn&&Nt.layers.test(te.layers)){let Ct=Ve.side;Ve.side=xn,Ve.needsUpdate=!0,em(Nt,oe,te,bn,Ve,Cn),Ve.side=Ct,Ve.needsUpdate=!0,Ge=!0}}Ge===!0&&(st.updateMultisampleRenderTarget(Pe),st.updateRenderTargetMipmap(Pe))}P.setRenderTarget(Ie,Oe,qe),P.setClearColor(ae,be),mt!==void 0&&(te.viewport=mt),P.toneMapping=ot}function _l(M,W,oe){let te=W.isScene===!0?W.overrideMaterial:null;for(let ie=0,Pe=M.length;ie<Pe;ie++){let ke=M[ie],{object:Ie,geometry:Oe,group:qe}=ke,ot=ke.material;ot.allowOverride===!0&&te!==null&&(ot=te),Ie.layers.test(oe.layers)&&em(Ie,W,oe,Oe,ot,qe)}}function em(M,W,oe,te,ie,Pe){V!==null&&ie.isNodeMaterial&&V.setObject(M,ie),M.onBeforeRender(P,W,oe,te,ie,Pe),M.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),ie.onBeforeRender(P,W,oe,te,M,Pe),ie.transparent===!0&&ie.side===Yn&&ie.forceSinglePass===!1?(ie.side=xn,ie.needsUpdate=!0,P.renderBufferDirect(oe,W,te,ie,M,Pe),ie.side=Bs,ie.needsUpdate=!0,P.renderBufferDirect(oe,W,te,ie,M,Pe),ie.side=Yn):P.renderBufferDirect(oe,W,te,ie,M,Pe),M.onAfterRender(P,W,oe,te,ie,Pe)}function tm(M){let W=0;for(let oe of M)oe.texture!==null&&W++;return W}function Ha(M,W,oe){W.isScene!==!0&&(W=E);let te=Xe.get(M),ie=A.state.lights,Pe=A.state.shadowsArray,ke=ie.state.version,Ie=xe.getParameters(M,ie.state,Pe,W,oe,A.state.lightProbeGridArray),Oe=xe.getProgramCacheKey(Ie),qe=te.programs;te.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?W.environment:null,te.fog=W.fog;let ot=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;te.envMap=C.get(M.envMap||te.environment,ot),te.envMapRotation=te.environment!==null&&M.envMap===null?W.environmentRotation:M.envMapRotation,qe===void 0&&(M.addEventListener("dispose",Pt),qe=new Map,te.programs=qe,te.programVariants=new Map);let mt=qe.get(Oe);if(mt!==void 0){if(te.currentProgram===mt&&te.lightsStateVersion===ke)return im(M,Ie),mt}else Ie.uniforms=xe.getUniforms(M),V!==null&&M.isNodeMaterial&&V.build(M,oe,Ie),M.onBeforeCompile(Ie,P),mt=xe.acquireProgram(Ie,Oe),qe.set(Oe,mt),te.uniforms=Ie.uniforms;let Ge=te.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ge.clippingPlanes=me.uniform),im(M,Ie),te.needsLights=sv(M),te.lightsStateVersion=ke,te.needsLights&&(Ge.ambientLightColor.value=ie.state.ambient,Ge.lightProbe.value=ie.state.probe,Ge.sunLights.value=ie.state.sun,Ge.sunLightShadows.value=ie.state.sunShadow,Ge.directionalLights.value=ie.state.directional,Ge.directionalLightShadows.value=ie.state.directionalShadow,Ge.spotLights.value=ie.state.spot,Ge.spotLightShadows.value=ie.state.spotShadow,Ge.rectAreaLights.value=ie.state.rectArea,Ge.ltc_1.value=ie.state.rectAreaLTC1,Ge.ltc_2.value=ie.state.rectAreaLTC2,Ge.pointLights.value=ie.state.point,Ge.pointLightShadows.value=ie.state.pointShadow,Ge.hemisphereLights.value=ie.state.hemi,Ge.sunShadowMatrix.value=ie.state.sunShadowMatrix,Ge.sunShadowCascade.value=ie.state.sunShadowCascade,Ge.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ge.spotLightMatrix.value=ie.state.spotLightMatrix,Ge.spotLightMap.value=ie.state.spotLightMap,Ge.pointShadowMatrix.value=ie.state.pointShadowMatrix),te.numLightProbeGrids=tm(A.state.lightProbeGridArray),te.currentProgram=mt,te.uniformsList=null,mt}function tv(M,W,oe,te,ie){let Pe=Xe.get(M),ke=Pe.currentProgram.id+","+te+","+ie,Ie=Pe.programVariants.get(ke);return Ie===void 0?(Ie=Ha(M,W,oe),Pe.programVariants.set(ke,Ie)):(Pe.currentProgram=Ie,Pe.uniformsList=null,Pe.outputColorSpace=te,Pe.toneMapping=ie),Ie}function nm(M){if(M.uniformsList===null){let W=M.currentProgram.getUniforms();M.uniformsList=da.seqWithValue(W.seq,M.uniforms)}return M.uniformsList}function im(M,W){let oe=Xe.get(M);oe.outputColorSpace=W.outputColorSpace,oe.batching=W.batching,oe.batchingColor=W.batchingColor,oe.instancing=W.instancing,oe.instancingColor=W.instancingColor,oe.instancingMorph=W.instancingMorph,oe.skinning=W.skinning,oe.morphTargets=W.morphTargets,oe.morphNormals=W.morphNormals,oe.morphColors=W.morphColors,oe.morphTargetsCount=W.morphTargetsCount,oe.numClippingPlanes=W.numClippingPlanes,oe.numIntersection=W.numClipIntersection,oe.vertexAlphas=W.vertexAlphas,oe.vertexTangents=W.vertexTangents,oe.toneMapping=W.toneMapping}function nv(M,W,oe,te,ie){W.isScene!==!0&&(W=E),st.resetTextureUnits();let Pe=W.fog,ke=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?W.environment:null,Ie=X===null?P.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:_t.workingColorSpace,Oe=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,qe=C.get(te.envMap||ke,Oe),ot=te.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,mt=!!oe.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ge=!!oe.morphAttributes.position,gt=!!oe.morphAttributes.normal,jt=!!oe.morphAttributes.color,Dt=Ui;te.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Dt=P.toneMapping);let Nt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,bn=Nt!==void 0?Nt.length:0,Ve=Xe.get(te),Cn=A.state.lights;if(F===!0&&(Q===!0||M!==re)){let Vt=M===re&&te.id===j;me.setState(te,M,Vt)}let Ct=!1,Ks=!1;te.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==Cn.state.version||ie.isBatchedMesh&&Ve.batching===!1||!ie.isBatchedMesh&&Ve.batching===!0||ie.isBatchedMesh&&Ve.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&Ve.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&Ve.instancing===!1||!ie.isInstancedMesh&&Ve.instancing===!0||ie.isSkinnedMesh&&Ve.skinning===!1||!ie.isSkinnedMesh&&Ve.skinning===!0||ie.isInstancedMesh&&Ve.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ve.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ve.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ve.instancingMorph===!1&&ie.morphTexture!==null||Ve.envMap!==qe||te.fog===!0&&Ve.fog!==Pe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==me.numPlanes||Ve.numIntersection!==me.numIntersection)||Ve.vertexAlphas!==ot||Ve.vertexTangents!==mt||Ve.morphTargets!==Ge||Ve.morphNormals!==gt||Ve.morphColors!==jt||Ve.morphTargetsCount!==bn||Ve.numLightProbeGrids!==tm(A.state.lightProbeGridArray)?Ct=!0:(Ve.outputColorSpace!==Ie||Ve.toneMapping!==Dt)&&(Ks=!0):(Ct=!0,Ve.__version=te.version);let Mn=Ve.currentProgram;(Ct===!0||Ks===!0)&&(Mn=Ks===!0?tv(te,W,ie,Ie,Dt):Ha(te,W,ie),V&&te.isNodeMaterial&&V.onUpdateProgram(te,Mn,Ve));let xl=!1,ws=!1,js=!1,Mt=Mn.getUniforms(),gn=Ve.uniforms;if(ve.useProgram(Mn.program)&&(xl=!0,ws=!0,js=!0),te.id!==j&&(j=te.id,ws=!0),xl||re!==M){ve.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Mt.setValue(U,"projectionMatrix",M.projectionMatrix),Mt.setValue(U,"viewMatrix",M.matrixWorldInverse);let un=Mt.map.cameraPosition;un!==void 0&&un.setValue(U,ue.setFromMatrixPosition(M.matrixWorld)),it.logarithmicDepthBuffer&&Mt.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Mt.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),re!==M&&(re=M,ws=!0,js=!0)}if(Ve.needsLights&&(Cn.state.sunShadowMap.length>0&&Mt.setValue(U,"sunShadowMap",Cn.state.sunShadowMap,st),Cn.state.directionalShadowMap.length>0&&Mt.setValue(U,"directionalShadowMap",Cn.state.directionalShadowMap,st),Cn.state.spotShadowMap.length>0&&Mt.setValue(U,"spotShadowMap",Cn.state.spotShadowMap,st),Cn.state.pointShadowMap.length>0&&Mt.setValue(U,"pointShadowMap",Cn.state.pointShadowMap,st)),ie.isSkinnedMesh){Mt.setOptional(U,ie,"bindMatrix"),Mt.setOptional(U,ie,"bindMatrixInverse");let Vt=ie.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Mt.setValue(U,"boneTexture",Vt.boneTexture,st))}ie.isBatchedMesh&&(Mt.setOptional(U,ie,"batchingTexture"),Mt.setValue(U,"batchingTexture",ie._matricesTexture,st),Mt.setOptional(U,ie,"batchingIdTexture"),Mt.setValue(U,"batchingIdTexture",ie._indirectTexture,st),Mt.setOptional(U,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Mt.setValue(U,"batchingColorTexture",ie._colorsTexture,st));let mi=oe.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&_e.update(ie,oe,Mn),(ws||Ve.receiveShadow!==ie.receiveShadow)&&(Ve.receiveShadow=ie.receiveShadow,Mt.setValue(U,"receiveShadow",ie.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&W.environment!==null&&(gn.envMapIntensity.value=W.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=lS()),ws){if(Mt.setValue(U,"toneMappingExposure",P.toneMappingExposure),Ve.needsLights&&iv(gn,js),Pe&&te.fog===!0&&we.refreshFogUniforms(gn,Pe),we.refreshMaterialUniforms(gn,te,k,ee,A.state.transmissionRenderTarget[M.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let Vt=v,un=0;for(let Zi of A.state.lightProbeGridArray)Zi.texture!==null&&(Vt.textures[un]=Zi.texture,Vt.min[un]=Zi.boundingBox.min,Vt.max[un]=Zi.boundingBox.max,Vt.resolution[un]=Zi.resolution,un++);for(let Zi in Vt)Vt[Zi].length=un;gn.probesSH.value=Vt.textures,gn.probesMin.value=Vt.min,gn.probesMax.value=Vt.max,gn.probesResolution.value=Vt.resolution}da.upload(U,nm(Ve),gn,st)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(da.upload(U,nm(Ve),gn,st),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Mt.setValue(U,"center",ie.center),Mt.setValue(U,"modelViewMatrix",ie.modelViewMatrix),Mt.setValue(U,"normalMatrix",ie.normalMatrix),Mt.setValue(U,"modelMatrix",ie.matrixWorld),te.uniformsGroups!==void 0){let Vt=te.uniformsGroups;for(let un=0,Zi=Vt.length;un<Zi;un++){let rm=Vt[un];$e.update(rm,Mn),$e.bind(rm,Mn)}}return Mn}function iv(M,W){M.ambientLightColor.needsUpdate=W,M.lightProbe.needsUpdate=W,M.sunLights.needsUpdate=W,M.sunLightShadows.needsUpdate=W,M.directionalLights.needsUpdate=W,M.directionalLightShadows.needsUpdate=W,M.pointLights.needsUpdate=W,M.pointLightShadows.needsUpdate=W,M.spotLights.needsUpdate=W,M.spotLightShadows.needsUpdate=W,M.rectAreaLights.needsUpdate=W,M.hemisphereLights.needsUpdate=W}function sv(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(M,W,oe){let te=Xe.get(M);te.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Xe.get(M.texture).__webglTexture=W,Xe.get(M.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:oe,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,W){let oe=Xe.get(M);oe.__webglFramebuffer=W,oe.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(M,W=0,oe=0){X=M,Z=W,q=oe;let te=null,ie=!1,Pe=!1;if(M){let Ie=Xe.get(M);if(Ie.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(U.FRAMEBUFFER,Ie.__webglFramebuffer),pe.copy(M.viewport),Le.copy(M.scissor),Be=M.scissorTest,ve.viewport(pe),ve.scissor(Le),ve.setScissorTest(Be),j=-1;return}else if(Ie.__webglFramebuffer===void 0)st.setupRenderTarget(M);else if(Ie.__hasExternalTextures)st.rebindTextures(M,Xe.get(M.texture).__webglTexture,Xe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ot=M.depthTexture;if(Ie.__boundDepthTexture!==ot){if(ot!==null&&Xe.has(ot)&&(M.width!==ot.image.width||M.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(M)}}let Oe=M.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Pe=!0);let qe=Xe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(qe[W])?te=qe[W][oe]:te=qe[W],ie=!0):M.samples>0&&st.useMultisampledRTT(M)===!1?te=Xe.get(M).__webglMultisampledFramebuffer:Array.isArray(qe)?te=qe[oe]:te=qe,pe.copy(M.viewport),Le.copy(M.scissor),Be=M.scissorTest}else pe.copy(G).multiplyScalar(k).floor(),Le.copy(de).multiplyScalar(k).floor(),Be=ge;if(oe!==0&&(te=se),ve.bindFramebuffer(U.FRAMEBUFFER,te)&&ve.drawBuffers(M,te),ve.viewport(pe),ve.scissor(Le),ve.setScissorTest(Be),ie){let Ie=Xe.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ie.__webglTexture,oe)}else if(Pe){let Ie=W;for(let Oe=0;Oe<M.textures.length;Oe++){let qe=Xe.get(M.textures[Oe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Oe,qe.__webglTexture,oe,Ie)}}else if(M!==null&&oe!==0){let Ie=Xe.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ie.__webglTexture,oe)}j=-1};function sm(M){let W=Xe.get(M);return(W.__readFormat!==M.format||W.__readType!==M.type)&&(W.__readFormat=M.format,W.__readType=M.type,W.__formatReadable=it.textureFormatReadable(M.format),W.__typeReadable=it.textureTypeReadable(M.type)),W}this.readRenderTargetPixels=function(M,W,oe,te,ie,Pe,ke,Ie=0){if(!(M&&M.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Xe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ke!==void 0&&(Oe=Oe[ke],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){ve.bindFramebuffer(U.FRAMEBUFFER,Oe);try{let qe=M.textures[Ie],ot=qe.format,mt=qe.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ie);let Ge=sm(qe);if(Ge.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=M.width-te&&oe>=0&&oe<=M.height-ie&&U.readPixels(W,oe,te,ie,Se.convert(ot),Se.convert(mt),Pe)}finally{let qe=X!==null?Xe.get(X).__webglFramebuffer:null;ve.bindFramebuffer(U.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(M,W,oe,te,ie,Pe,ke,Ie=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Xe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ke!==void 0&&(Oe=Oe[ke],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(W>=0&&W<=M.width-te&&oe>=0&&oe<=M.height-ie){ve.bindFramebuffer(U.FRAMEBUFFER,Oe);let qe=M.textures[Ie],ot=qe.format,mt=qe.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ie);let Ge=sm(qe);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,gt),U.bufferData(U.PIXEL_PACK_BUFFER,Pe.byteLength,U.STREAM_READ),U.readPixels(W,oe,te,ie,Se.convert(ot),Se.convert(mt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let jt=X!==null?Xe.get(X).__webglFramebuffer:null;ve.bindFramebuffer(U.FRAMEBUFFER,jt);let Dt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await v0(U,Dt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,gt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Pe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(gt),U.deleteSync(Dt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,W=null,oe=0){let te=Math.pow(2,-oe),ie=Math.floor(M.image.width*te),Pe=Math.floor(M.image.height*te),ke=W!==null?W.x:0,Ie=W!==null?W.y:0;st.setTexture2D(M,0),U.copyTexSubImage2D(U.TEXTURE_2D,oe,0,0,ke,Ie,ie,Pe),ve.unbindTexture()},this.copyTextureToTexture=function(M,W,oe=null,te=null,ie=0,Pe=0){let ke,Ie,Oe,qe,ot,mt,Ge,gt,jt,Dt=M.isCompressedTexture?M.mipmaps[Pe]:M.image;if(oe!==null)ke=oe.max.x-oe.min.x,Ie=oe.max.y-oe.min.y,Oe=oe.isBox3?oe.max.z-oe.min.z:1,qe=oe.min.x,ot=oe.min.y,mt=oe.isBox3?oe.min.z:0;else{let Mt=Math.pow(2,-ie);ke=Math.floor(Dt.width*Mt),Ie=Math.floor(Dt.height*Mt),M.isDataArrayTexture?Oe=Dt.depth:M.isData3DTexture?Oe=Math.floor(Dt.depth*Mt):Oe=1,qe=0,ot=0,mt=0}te!==null?(Ge=te.x,gt=te.y,jt=te.z):(Ge=0,gt=0,jt=0);let Nt=Se.convert(W.format),bn=Se.convert(W.type),Ve;W.isData3DTexture?(st.setTexture3D(W,0),Ve=U.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(st.setTexture2DArray(W,0),Ve=U.TEXTURE_2D_ARRAY):(st.setTexture2D(W,0),Ve=U.TEXTURE_2D),ve.activeTexture(U.TEXTURE0),ve.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,W.flipY),ve.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),ve.pixelStorei(U.UNPACK_ALIGNMENT,W.unpackAlignment);let Cn=ve.getParameter(U.UNPACK_ROW_LENGTH),Ct=ve.getParameter(U.UNPACK_IMAGE_HEIGHT),Ks=ve.getParameter(U.UNPACK_SKIP_PIXELS),Mn=ve.getParameter(U.UNPACK_SKIP_ROWS),xl=ve.getParameter(U.UNPACK_SKIP_IMAGES);ve.pixelStorei(U.UNPACK_ROW_LENGTH,Dt.width),ve.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Dt.height),ve.pixelStorei(U.UNPACK_SKIP_PIXELS,qe),ve.pixelStorei(U.UNPACK_SKIP_ROWS,ot),ve.pixelStorei(U.UNPACK_SKIP_IMAGES,mt);let ws=M.isDataArrayTexture||M.isData3DTexture,js=W.isDataArrayTexture||W.isData3DTexture;if(M.isDepthTexture){let Mt=Xe.get(M),gn=Xe.get(W),mi=Xe.get(Mt.__renderTarget),Vt=Xe.get(gn.__renderTarget);ve.bindFramebuffer(U.READ_FRAMEBUFFER,mi.__webglFramebuffer),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let un=0;un<Oe;un++)ws&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.get(M).__webglTexture,ie,mt+un),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.get(W).__webglTexture,Pe,jt+un)),U.blitFramebuffer(qe,ot,qe+ke,ot+Ie,Ge,gt,Ge+ke,gt+Ie,U.DEPTH_BUFFER_BIT,U.NEAREST);ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ie!==0||M.isRenderTargetTexture||Xe.has(M)){let Mt=Xe.get(M),gn=Xe.get(W);ve.bindFramebuffer(U.READ_FRAMEBUFFER,I),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,Y);for(let mi=0;mi<Oe;mi++)ws?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.__webglTexture,ie,mt+mi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Mt.__webglTexture,ie),js?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gn.__webglTexture,Pe,jt+mi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gn.__webglTexture,Pe),ie!==0?U.blitFramebuffer(qe,ot,qe+ke,ot+Ie,Ge,gt,Ge+ke,gt+Ie,U.COLOR_BUFFER_BIT,U.NEAREST):js?U.copyTexSubImage3D(Ve,Pe,Ge,gt,jt+mi,qe,ot,ke,Ie):U.copyTexSubImage2D(Ve,Pe,Ge,gt,qe,ot,ke,Ie);ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else js?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Ve,Pe,Ge,gt,jt,ke,Ie,Oe,Nt,bn,Dt.data):W.isCompressedArrayTexture?U.compressedTexSubImage3D(Ve,Pe,Ge,gt,jt,ke,Ie,Oe,Nt,Dt.data):U.texSubImage3D(Ve,Pe,Ge,gt,jt,ke,Ie,Oe,Nt,bn,Dt):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Pe,Ge,gt,ke,Ie,Nt,bn,Dt.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Pe,Ge,gt,Dt.width,Dt.height,Nt,Dt.data):U.texSubImage2D(U.TEXTURE_2D,Pe,Ge,gt,ke,Ie,Nt,bn,Dt);ve.pixelStorei(U.UNPACK_ROW_LENGTH,Cn),ve.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ct),ve.pixelStorei(U.UNPACK_SKIP_PIXELS,Ks),ve.pixelStorei(U.UNPACK_SKIP_ROWS,Mn),ve.pixelStorei(U.UNPACK_SKIP_IMAGES,xl),Pe===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&U.generateMipmap(Ve),ve.unbindTexture()},this.initRenderTarget=function(M){Xe.get(M).__webglFramebuffer===void 0&&st.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?st.setTextureCube(M,0):M.isData3DTexture?st.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?st.setTexture2DArray(M,0):st.setTexture2D(M,0),ve.unbindTexture()},this.resetState=function(){Z=0,q=0,X=null,ve.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),n.unpackColorSpace=_t._getUnpackColorSpace()}};function ef(t,e=!1){let n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),s=new Set(Object.keys(t[0].morphAttributes)),r={},a={},o=t[0].morphTargetsRelative,l=new nn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<t.length;++h){let d=t[h],u=0,f=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==t[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(n)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(n){let h=0,d=[];for(let u=0;u<t.length;++u){let f=t[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=t[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=lg(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);let p=lg(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function lg(t){let e,n,i,s=-1,r=0;for(let c=0;c<t.length;++c){let h=t[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=h.itemSize),n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let a=new e(r),o=new Wn(a,n,i),l=0;for(let c=0;c<t.length;++c){let h=t[c];if(h.isInterleavedBufferAttribute){let d=l/n;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<n;p++){let x=h.getComponent(u,p);o.setComponent(u+d,p,x)}}else a.set(h.array,l);l+=h.count*n}return s!==void 0&&(o.gpuType=s),o}var Vo=pn,Ho=class t extends lr{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,n,i,s){let r=this,a=new Co(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{n(r.parse(o))}catch(l){s?s(l):console.error(l),r.manager.itemError(e)}},i,s)}parse(e){let n=this;function i(k,N){if(k.nodeType!==1)return;k.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let L=R(k),G=!1,de=null;switch(k.nodeName){case"svg":N=x(k,N);break;case"style":r(k);break;case"g":N=x(k,N);break;case"path":N=x(k,N),k.hasAttribute("d")&&(de=s(k));break;case"rect":N=x(k,N),de=l(k);break;case"polygon":N=x(k,N),de=c(k);break;case"polyline":N=x(k,N),de=h(k);break;case"circle":N=x(k,N),de=d(k);break;case"ellipse":N=x(k,N),de=u(k);break;case"line":N=x(k,N),de=f(k);break;case"defs":G=!0;break;case"use":N=x(k,N);let $=(k.getAttributeNS("http://www.w3.org/1999/xlink","href")||k.getAttribute("href")||"").substring(1),F=k.viewportElement.getElementById($);F?i(F,N):console.warn("SVGLoader: 'use node' references non-existent node id: "+$);break;default:}if(de){N.fill!==void 0&&N.fill!=="none"&&!N.fill.startsWith("url")&&de.color.setStyle(N.fill,Vo),b(de,be),Y.push(de);let T=Object.assign({},N);T.strokeWidth=N.strokeWidth*se(be),de.userData={node:k,style:T,transform:be.clone(),gradients:q}}let ge=k.childNodes;for(let T=0;T<ge.length;T++){let $=ge[T];G&&$.nodeName!=="style"&&$.nodeName!=="defs"||i($,N)}L&&(X.pop(),X.length>0?be.copy(X[X.length-1]):be.identity())}function s(k){let N=new bi,L=new le,G=new le,de=new le,ge=!1,T=k.getAttribute("d");if(T===""||T==="none")return null;let $=T.match(/[a-df-z][^a-df-z]*/ig);for(let F=0,Q=$.length;F<Q;F++){let K=$[F],ue=K.charAt(0),ce=K.slice(1).trim();ge===!0&&(ue!=="M"&&ue!=="m"&&ue!=="Z"&&ue!=="z"&&N.moveTo(de.x,de.y),ge=!1);let E;switch(ue){case"M":E=m(ce);for(let D=0,ne=E.length;D<ne;D+=2)L.x=E[D+0],L.y=E[D+1],G.x=L.x,G.y=L.y,D===0?N.moveTo(L.x,L.y):N.lineTo(L.x,L.y),D===0&&de.copy(L);break;case"H":E=m(ce);for(let D=0,ne=E.length;D<ne;D++)L.x=E[D],G.x=L.x,G.y=L.y,N.lineTo(L.x,L.y);break;case"V":E=m(ce);for(let D=0,ne=E.length;D<ne;D++)L.y=E[D],G.x=L.x,G.y=L.y,N.lineTo(L.x,L.y);break;case"L":E=m(ce);for(let D=0,ne=E.length;D<ne;D+=2)L.x=E[D+0],L.y=E[D+1],G.x=L.x,G.y=L.y,N.lineTo(L.x,L.y);break;case"C":E=m(ce);for(let D=0,ne=E.length;D<ne;D+=6)N.bezierCurveTo(E[D+0],E[D+1],E[D+2],E[D+3],E[D+4],E[D+5]),G.x=E[D+2],G.y=E[D+3],L.x=E[D+4],L.y=E[D+5];break;case"S":E=m(ce);for(let D=0,ne=E.length;D<ne;D+=4)N.bezierCurveTo(g(L.x,G.x),g(L.y,G.y),E[D+0],E[D+1],E[D+2],E[D+3]),G.x=E[D+0],G.y=E[D+1],L.x=E[D+2],L.y=E[D+3];break;case"Q":E=m(ce);for(let D=0,ne=E.length;D<ne;D+=4)N.quadraticCurveTo(E[D+0],E[D+1],E[D+2],E[D+3]),G.x=E[D+0],G.y=E[D+1],L.x=E[D+2],L.y=E[D+3];break;case"T":E=m(ce);for(let D=0,ne=E.length;D<ne;D+=2){let U=g(L.x,G.x),et=g(L.y,G.y);N.quadraticCurveTo(U,et,E[D+0],E[D+1]),G.x=U,G.y=et,L.x=E[D+0],L.y=E[D+1]}break;case"A":E=m(ce,[3,4],7);for(let D=0,ne=E.length;D<ne;D+=7){if(E[D+5]==L.x&&E[D+6]==L.y)continue;let U=L.clone();L.x=E[D+5],L.y=E[D+6],G.x=L.x,G.y=L.y,a(N,E[D],E[D+1],E[D+2],E[D+3],E[D+4],U,L)}break;case"m":E=m(ce);for(let D=0,ne=E.length;D<ne;D+=2)L.x+=E[D+0],L.y+=E[D+1],G.x=L.x,G.y=L.y,D===0?N.moveTo(L.x,L.y):N.lineTo(L.x,L.y),D===0&&de.copy(L);break;case"h":E=m(ce);for(let D=0,ne=E.length;D<ne;D++)L.x+=E[D],G.x=L.x,G.y=L.y,N.lineTo(L.x,L.y);break;case"v":E=m(ce);for(let D=0,ne=E.length;D<ne;D++)L.y+=E[D],G.x=L.x,G.y=L.y,N.lineTo(L.x,L.y);break;case"l":E=m(ce);for(let D=0,ne=E.length;D<ne;D+=2)L.x+=E[D+0],L.y+=E[D+1],G.x=L.x,G.y=L.y,N.lineTo(L.x,L.y);break;case"c":E=m(ce);for(let D=0,ne=E.length;D<ne;D+=6)N.bezierCurveTo(L.x+E[D+0],L.y+E[D+1],L.x+E[D+2],L.y+E[D+3],L.x+E[D+4],L.y+E[D+5]),G.x=L.x+E[D+2],G.y=L.y+E[D+3],L.x+=E[D+4],L.y+=E[D+5];break;case"s":E=m(ce);for(let D=0,ne=E.length;D<ne;D+=4)N.bezierCurveTo(g(L.x,G.x),g(L.y,G.y),L.x+E[D+0],L.y+E[D+1],L.x+E[D+2],L.y+E[D+3]),G.x=L.x+E[D+0],G.y=L.y+E[D+1],L.x+=E[D+2],L.y+=E[D+3];break;case"q":E=m(ce);for(let D=0,ne=E.length;D<ne;D+=4)N.quadraticCurveTo(L.x+E[D+0],L.y+E[D+1],L.x+E[D+2],L.y+E[D+3]),G.x=L.x+E[D+0],G.y=L.y+E[D+1],L.x+=E[D+2],L.y+=E[D+3];break;case"t":E=m(ce);for(let D=0,ne=E.length;D<ne;D+=2){let U=g(L.x,G.x),et=g(L.y,G.y);N.quadraticCurveTo(U,et,L.x+E[D+0],L.y+E[D+1]),G.x=U,G.y=et,L.x=L.x+E[D+0],L.y=L.y+E[D+1]}break;case"a":E=m(ce,[3,4],7);for(let D=0,ne=E.length;D<ne;D+=7){if(E[D+5]==0&&E[D+6]==0)continue;let U=L.clone();L.x+=E[D+5],L.y+=E[D+6],G.x=L.x,G.y=L.y,a(N,E[D],E[D+1],E[D+2],E[D+3],E[D+4],U,L)}break;case"Z":case"z":N.currentPath.autoClose=!0,N.currentPath.curves.length>0&&(L.copy(de),N.currentPath.currentPoint.copy(L),ge=!0);break;default:console.warn(K)}}return N}function r(k){if(!(!k.sheet||!k.sheet.cssRules||!k.sheet.cssRules.length))for(let N=0;N<k.sheet.cssRules.length;N++){let L=k.sheet.cssRules[N];if(L.type!==1)continue;let G=L.selectorText.split(/,/gm).filter(Boolean).map(ge=>ge.trim()),de={};for(let ge=0;ge<L.style.length;ge++){let T=L.style[ge];de[T]=L.style.getPropertyValue(T)}for(let ge=0;ge<G.length;ge++)Z[G[ge]]=Object.assign(Z[G[ge]]||{},de)}}function a(k,N,L,G,de,ge,T,$){if(N==0||L==0){k.lineTo($.x,$.y);return}G=G*Math.PI/180,N=Math.abs(N),L=Math.abs(L);let F=(T.x-$.x)/2,Q=(T.y-$.y)/2,K=Math.cos(G)*F+Math.sin(G)*Q,ue=-Math.sin(G)*F+Math.cos(G)*Q,ce=N*N,E=L*L,D=K*K,ne=ue*ue,U=D/ce+ne/E;if(U>1){let J=Math.sqrt(U);N=J*N,L=J*L,ce=N*N,E=L*L}let et=ce*ne+E*D,je=(ce*E-et)/et,it=Math.sqrt(Math.max(0,je));de===ge&&(it=-it);let ve=it*N*ue/L,pt=-it*L*K/N,Xe=Math.cos(G)*ve-Math.sin(G)*pt+(T.x+$.x)/2,st=Math.sin(G)*ve+Math.cos(G)*pt+(T.y+$.y)/2,C=o(1,0,(K-ve)/N,(ue-pt)/L),y=o((K-ve)/N,(ue-pt)/L,(-K-ve)/N,(-ue-pt)/L)%(Math.PI*2);k.currentPath.absellipse(Xe,st,N,L,C,C+y,ge===0,G)}function o(k,N,L,G){let de=k*L+N*G,ge=Math.sqrt(k*k+N*N)*Math.sqrt(L*L+G*G),T=Math.acos(Math.max(-1,Math.min(1,de/ge)));return k*G-N*L<0&&(T=-T),T}function l(k){let N=v(k.getAttribute("x")||0),L=v(k.getAttribute("y")||0),G=v(k.getAttribute("rx")||k.getAttribute("ry")||0),de=v(k.getAttribute("ry")||k.getAttribute("rx")||0),ge=v(k.getAttribute("width")),T=v(k.getAttribute("height")),$=1-.551915024494,F=new bi;return F.moveTo(N+G,L),F.lineTo(N+ge-G,L),(G!==0||de!==0)&&F.bezierCurveTo(N+ge-G*$,L,N+ge,L+de*$,N+ge,L+de),F.lineTo(N+ge,L+T-de),(G!==0||de!==0)&&F.bezierCurveTo(N+ge,L+T-de*$,N+ge-G*$,L+T,N+ge-G,L+T),F.lineTo(N+G,L+T),(G!==0||de!==0)&&F.bezierCurveTo(N+G*$,L+T,N,L+T-de*$,N,L+T-de),F.lineTo(N,L+de),(G!==0||de!==0)&&F.bezierCurveTo(N,L+de*$,N+G*$,L,N+G,L),F}function c(k){function N(ge,T,$){let F=v(T),Q=v($);de===0?G.moveTo(F,Q):G.lineTo(F,Q),de++}let L=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:,|\s)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,G=new bi,de=0;return k.getAttribute("points").replace(L,N),G.currentPath.autoClose=!0,G}function h(k){function N(ge,T,$){let F=v(T),Q=v($);de===0?G.moveTo(F,Q):G.lineTo(F,Q),de++}let L=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:,|\s)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,G=new bi,de=0;return k.getAttribute("points").replace(L,N),G.currentPath.autoClose=!1,G}function d(k){let N=v(k.getAttribute("cx")||0),L=v(k.getAttribute("cy")||0),G=v(k.getAttribute("r")||0),de=new Di;de.absarc(N,L,G,0,Math.PI*2);let ge=new bi;return ge.subPaths.push(de),ge}function u(k){let N=v(k.getAttribute("cx")||0),L=v(k.getAttribute("cy")||0),G=v(k.getAttribute("rx")||0),de=v(k.getAttribute("ry")||0),ge=new Di;ge.absellipse(N,L,G,de,0,Math.PI*2);let T=new bi;return T.subPaths.push(ge),T}function f(k){let N=v(k.getAttribute("x1")||0),L=v(k.getAttribute("y1")||0),G=v(k.getAttribute("x2")||0),de=v(k.getAttribute("y2")||0),ge=new bi;return ge.moveTo(N,L),ge.lineTo(G,de),ge.currentPath.autoClose=!1,ge}function p(k){let N="http://www.w3.org/1999/xlink",L=k.querySelectorAll("linearGradient, radialGradient"),G=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],de={};for(let T of L){let $=T.getAttribute("id");if(!$)continue;let F={type:T.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},Q=T.getAttributeNS(N,"href")||T.getAttribute("href")||"";Q.startsWith("#")&&(F.href=Q.substring(1));for(let ue of G)T.hasAttribute(ue)&&(F.attrs[ue]=T.getAttribute(ue));let K=T.querySelectorAll("stop");if(K.length>0){F.stops=[];for(let ue of K){let ce=ue.getAttribute("stop-color");!ce&&ue.style&&(ce=ue.style["stop-color"]),ce||(ce="#000");let E=ue.getAttribute("stop-opacity");(E===null||E==="")&&ue.style&&(E=ue.style["stop-opacity"]),E=E===null||E===""||E===void 0?1:Math.max(0,Math.min(1,parseFloat(E)));let D=Math.max(0,Math.min(1,parseFloat(ue.getAttribute("offset")||"0")));F.stops.push({offset:D,color:ce,opacity:E})}}de[$]=F}function ge(T,$){let F=de[T];if(!F||$.has(T))return F;if($.add(T),F.href&&de[F.href]){let Q=ge(F.href,$);if(Q){F.stops||(F.stops=Q.stops);for(let K in Q.attrs)K in F.attrs||(F.attrs[K]=Q.attrs[K])}}return F}for(let T in de)ge(T,new Set);for(let T in de){let ue=function(ce){return typeof ce!="string"?0:ce.endsWith("%")?parseFloat(ce)/100:v(ce)},$=de[T],F=$.attrs,Q=F.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",K={type:$.type,gradientUnits:Q,spreadMethod:F.spreadMethod==="reflect"||F.spreadMethod==="repeat"?F.spreadMethod:"pad",gradientTransform:null,stops:($.stops||[]).slice().sort((ce,E)=>ce.offset-E.offset)};if(F.gradientTransform&&(K.gradientTransform=new Ye,_(F.gradientTransform,K.gradientTransform)),$.type==="linearGradient")K.x1=F.x1!==void 0?ue(F.x1):0,K.y1=F.y1!==void 0?ue(F.y1):0,K.x2=F.x2!==void 0?ue(F.x2):Q==="objectBoundingBox"?1:0,K.y2=F.y2!==void 0?ue(F.y2):0;else{let ce=Q==="objectBoundingBox"?.5:0,E=Q==="objectBoundingBox"?.5:0;K.cx=F.cx!==void 0?ue(F.cx):ce,K.cy=F.cy!==void 0?ue(F.cy):ce,K.r=F.r!==void 0?ue(F.r):E,K.fx=F.fx!==void 0?ue(F.fx):K.cx,K.fy=F.fy!==void 0?ue(F.fy):K.cy}q[T]=K}}function x(k,N){N=Object.assign({},N);let L={};if(k.hasAttribute("class")){let T=k.getAttribute("class").split(/\s/).filter(Boolean).map($=>$.trim());for(let $=0;$<T.length;$++)L=Object.assign(L,Z["."+T[$]])}k.hasAttribute("id")&&(L=Object.assign(L,Z["#"+k.getAttribute("id")]));function G(T,$,F){F===void 0&&(F=function(K){return K}),k.hasAttribute(T)&&(N[$]=F(k.getAttribute(T))),L[T]&&(N[$]=F(L[T])),k.style&&k.style[T]!==""&&(N[$]=F(k.style[T]))}function de(T){return Math.max(0,Math.min(1,v(T)))}function ge(T){return Math.max(0,v(T))}return G("fill","fill"),G("fill-opacity","fillOpacity",de),G("fill-rule","fillRule"),G("opacity","opacity",de),G("stroke","stroke"),G("stroke-opacity","strokeOpacity",de),G("stroke-width","strokeWidth",ge),G("stroke-linejoin","strokeLineJoin"),G("stroke-linecap","strokeLineCap"),G("stroke-miterlimit","strokeMiterLimit",ge),G("visibility","visibility"),N}function g(k,N){return k-(N-k)}function m(k,N,L){if(typeof k!="string")throw new TypeError("Invalid input: "+typeof k);let G={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},de=0,ge=1,T=2,$=3,F=de,Q=!0,K="",ue="",ce=[];function E(et,je,it){let ve=new SyntaxError('Unexpected character "'+et+'" at index '+je+".");throw ve.partial=it,ve}function D(){K!==""&&(ue===""?ce.push(Number(K)):ce.push(Number(K)*Math.pow(10,Number(ue)))),K="",ue=""}let ne,U=k.length;for(let et=0;et<U;et++){if(ne=k[et],Array.isArray(N)&&N.includes(ce.length%L)&&G.FLAGS.test(ne)){F=ge,K=ne,D();continue}if(F===de){if(G.WHITESPACE.test(ne))continue;if(G.DIGIT.test(ne)||G.SIGN.test(ne)){F=ge,K=ne;continue}if(G.POINT.test(ne)){F=T,K=ne;continue}G.COMMA.test(ne)&&(Q&&E(ne,et,ce),Q=!0)}if(F===ge){if(G.DIGIT.test(ne)){K+=ne;continue}if(G.POINT.test(ne)){K+=ne,F=T;continue}if(G.EXP.test(ne)){F=$;continue}G.SIGN.test(ne)&&K.length===1&&G.SIGN.test(K[0])&&E(ne,et,ce)}if(F===T){if(G.DIGIT.test(ne)){K+=ne;continue}if(G.EXP.test(ne)){F=$;continue}G.POINT.test(ne)&&K[K.length-1]==="."&&E(ne,et,ce)}if(F===$){if(G.DIGIT.test(ne)){ue+=ne;continue}if(G.SIGN.test(ne)){if(ue===""){ue+=ne;continue}ue.length===1&&G.SIGN.test(ue)&&E(ne,et,ce)}}G.WHITESPACE.test(ne)?(D(),F=de,Q=!1):G.COMMA.test(ne)?(D(),F=de,Q=!0):G.SIGN.test(ne)?(D(),F=ge,K=ne):G.POINT.test(ne)?(D(),F=T,K=ne):E(ne,et,ce)}return D(),ce}let S=["mm","cm","in","pt","pc","px"],w={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function v(k){let N="px";if(typeof k=="string"||k instanceof String)for(let G=0,de=S.length;G<de;G++){let ge=S[G];if(k.endsWith(ge)){N=ge,k=k.substring(0,k.length-ge.length);break}}let L;return N==="px"&&n.defaultUnit!=="px"?L=w.in[n.defaultUnit]/n.defaultDPI:(L=w[N][n.defaultUnit],L<0&&(L=w[N].in*n.defaultDPI)),L*parseFloat(k)}function R(k){if(!(k.hasAttribute("transform")||k.nodeName==="use"&&(k.hasAttribute("x")||k.hasAttribute("y"))))return null;let N=A(k);return X.length>0&&N.premultiply(X[X.length-1]),be.copy(N),X.push(N),N}function A(k){let N=new Ye;if(k.nodeName==="use"&&(k.hasAttribute("x")||k.hasAttribute("y"))){let L=v(k.getAttribute("x")||0),G=v(k.getAttribute("y")||0);N.makeTranslation(L,G)}return k.hasAttribute("transform")&&_(k.getAttribute("transform"),N),N}function _(k,N){let L=j,G=k.split(")");for(let de=G.length-1;de>=0;de--){let ge=G[de].trim();if(ge==="")continue;let T=ge.indexOf("("),$=ge.length;if(T>0&&T<$){let F=ge.slice(0,T),Q=m(ge.slice(T+1));switch(L.identity(),F){case"translate":if(Q.length>=1){let K=Q[0],ue=0;Q.length>=2&&(ue=Q[1]),L.makeTranslation(K,ue)}break;case"rotate":if(Q.length>=1){let K=0,ue=0,ce=0;K=Q[0]*Math.PI/180,Q.length>=3&&(ue=Q[1],ce=Q[2]),re.makeTranslation(-ue,-ce),pe.makeRotation(K),Le.multiplyMatrices(pe,re),re.makeTranslation(ue,ce),L.multiplyMatrices(re,Le)}break;case"scale":if(Q.length>=1){let K=Q[0],ue=K;Q.length>=2&&(ue=Q[1]),L.makeScale(K,ue)}break;case"skewX":Q.length===1&&L.set(1,Math.tan(Q[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":Q.length===1&&L.set(1,0,0,Math.tan(Q[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":Q.length===6&&L.set(Q[0],Q[2],Q[4],Q[1],Q[3],Q[5],0,0,1);break}N.premultiply(L)}}return N}function b(k,N){function L(T){ae.set(T.x,T.y,1).applyMatrix3(N),T.set(ae.x,ae.y)}function G(T){let $=T.xRadius,F=T.yRadius,Q=Math.cos(T.aRotation),K=Math.sin(T.aRotation),ue=new B($*Q,$*K,0),ce=new B(-F*K,F*Q,0),E=ue.applyMatrix3(N),D=ce.applyMatrix3(N),ne=j.set(E.x,D.x,0,E.y,D.y,0,0,0,1),U=re.copy(ne).invert(),it=pe.copy(U).transpose().multiply(U).elements,ve=I(it[0],it[1],it[4]),pt=Math.sqrt(ve.rt1),Xe=Math.sqrt(ve.rt2);if(T.xRadius=1/pt,T.yRadius=1/Xe,T.aRotation=Math.atan2(ve.sn,ve.cs),!((T.aEndAngle-T.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let C=re.set(pt,0,0,0,Xe,0,0,0,1),y=pe.set(ve.cs,ve.sn,0,-ve.sn,ve.cs,0,0,0,1),J=C.multiply(y).multiply(ne),ye=xe=>{let{x:we,y:Ee}=new B(Math.cos(xe),Math.sin(xe),0).applyMatrix3(J);return Math.atan2(Ee,we)};T.aStartAngle=ye(T.aStartAngle),T.aEndAngle=ye(T.aEndAngle),z(N)&&(T.aClockwise=!T.aClockwise)}}function de(T){let $=H(N),F=V(N);T.xRadius*=$,T.yRadius*=F;let Q=$>Number.EPSILON?Math.atan2(N.elements[1],N.elements[0]):Math.atan2(-N.elements[3],N.elements[4]);T.aRotation+=Q,z(N)&&(T.aStartAngle*=-1,T.aEndAngle*=-1,T.aClockwise=!T.aClockwise)}let ge=k.subPaths;for(let T=0,$=ge.length;T<$;T++){let Q=ge[T].curves;for(let K=0;K<Q.length;K++){let ue=Q[K];ue.isLineCurve?(L(ue.v1),L(ue.v2)):ue.isCubicBezierCurve?(L(ue.v0),L(ue.v1),L(ue.v2),L(ue.v3)):ue.isQuadraticBezierCurve?(L(ue.v0),L(ue.v1),L(ue.v2)):ue.isEllipseCurve&&(Be.set(ue.aX,ue.aY),L(Be),ue.aX=Be.x,ue.aY=Be.y,P(N)?G(ue):de(ue))}}}function z(k){let N=k.elements;return N[0]*N[4]-N[1]*N[3]<0}function P(k){let N=k.elements,L=N[0]*N[3]+N[1]*N[4];if(L===0)return!1;let G=H(k),de=V(k);return Math.abs(L/(G*de))>Number.EPSILON}function H(k){let N=k.elements;return Math.sqrt(N[0]*N[0]+N[1]*N[1])}function V(k){let N=k.elements;return Math.sqrt(N[3]*N[3]+N[4]*N[4])}function se(k){let N=k.elements,L=N[0]*N[4]-N[1]*N[3];return Math.sqrt(Math.abs(L))}function I(k,N,L){let G,de,ge,T,$,F=k+L,Q=k-L,K=Math.sqrt(Q*Q+4*N*N);return F>0?(G=.5*(F+K),$=1/G,de=k*$*L-N*$*N):F<0?de=.5*(F-K):(G=.5*K,de=-.5*K),Q>0?ge=Q+K:ge=Q-K,Math.abs(ge)>2*Math.abs(N)?($=-2*N/ge,T=1/Math.sqrt(1+$*$),ge=$*T):Math.abs(N)===0?(ge=1,T=0):($=-.5*ge/N,ge=1/Math.sqrt(1+$*$),T=$*ge),Q>0&&($=ge,ge=-T,T=$),{rt1:G,rt2:de,cs:ge,sn:T}}let Y=[],Z={},q={},X=[],j=new Ye,re=new Ye,pe=new Ye,Le=new Ye,Be=new le,ae=new B,be=new Ye,Ne=new DOMParser().parseFromString(e,"image/svg+xml");return p(Ne),i(Ne.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:Y,gradients:q,xml:Ne.documentElement}}static createFillMaterial(e){let n=e.userData.style;if(n.fill===void 0||n.fill==="none")return null;let i=e.color,s=null,r=cg.exec(n.fill);if(r){let o=e.userData.gradients&&e.userData.gradients[r[1]];s=cS(o,e)}let a=new yi({opacity:n.fillOpacity*(n.opacity||1),transparent:!0,side:Yn,depthWrite:!1});return s!==null?a.map=s:a.color=i,a}static createStrokeMaterial(e){let n=e.userData.style;return n.stroke===void 0||n.stroke==="none"?null:(cg.test(n.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new yi({color:new at().setStyle(n.stroke,Vo),opacity:n.strokeOpacity*(n.opacity||1),transparent:!0,side:Yn,depthWrite:!1}))}static createShapes(e){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),e.toShapes()}static getStrokeStyle(e,n,i,s,r){return e=e!==void 0?e:1,n=n!==void 0?n:"#000",i=i!==void 0?i:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:n,strokeWidth:e,strokeLineJoin:i,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(e,n,i,s){let r=[],a=[],o=[];if(t.pointsToStrokeWithBuffers(e,n,i,s,r,a,o)===0)return null;let l=new nn;return l.setAttribute("position",new vt(r,3)),l.setAttribute("normal",new vt(a,3)),l.setAttribute("uv",new vt(o,2)),l}static pointsToStrokeWithBuffers(e,n,i,s,r,a,o,l){let c=new le,h=new le,d=new le,u=new le,f=new le,p=new le,x=new le,g=new le,m=new le,S=new le,w=new le,v=new le,R=new le,A=new le,_=new le,b=new le,z=new le;i=i!==void 0?i:12,s=s!==void 0?s:.001,l=l!==void 0?l:0,e=ge(e);let P=e.length;if(P<2)return 0;let H=e[0].equals(e[P-1]),V,se=e[0],I,Y=n.strokeWidth/2,Z=1/(P-1),q=0,X,j,re,pe,Le=!1,Be=0,ae=l*3,be=l*2;Ne(e[0],e[1],c).multiplyScalar(Y),g.copy(e[0]).sub(c),m.copy(e[0]).add(c),S.copy(g),w.copy(m);for(let T=1;T<P;T++){V=e[T],T===P-1?H?I=e[1]:I=void 0:I=e[T+1];let $=c;if(Ne(se,V,$),d.copy($).multiplyScalar(Y),v.copy(V).sub(d),R.copy(V).add(d),X=q+Z,j=!1,I!==void 0){Ne(V,I,h),d.copy(h).multiplyScalar(Y),A.copy(V).sub(d),_.copy(V).add(d),re=!0,d.subVectors(I,se),$.dot(d)<0&&(re=!1),T===1&&(Le=re),d.subVectors(I,V),d.normalize();let F=Math.abs($.dot(d));if(F>Number.EPSILON){let Q=Y/F;d.multiplyScalar(-Q),u.subVectors(V,se),f.copy(u).setLength(Q).add(d),b.copy(f).negate();let K=f.length(),ue=u.length();u.divideScalar(ue),p.subVectors(I,V);let ce=p.length();if(p.divideScalar(ce),u.dot(b)<ue&&p.dot(b)<ce&&(j=!0),z.copy(f).add(V),b.add(V),j){let E=re?m:g,D=(z.x-E.x)*(b.y-E.y)-(z.y-E.y)*(b.x-E.x);(re&&D<0||!re&&D>0)&&b.copy(E)}switch(pe=!1,j?re?(_.copy(b),R.copy(b)):(A.copy(b),v.copy(b)):N(),n.strokeLineJoin){case"bevel":L(re,j,X);break;case"round":G(re,j),re?k(V,v,A,X,0):k(V,_,R,X,1);break;default:let E=Y*n.strokeMiterLimit/K;if(E<1)if(n.strokeLineJoin!=="miter-clip"){L(re,j,X);break}else G(re,j),re?(p.subVectors(z,v).multiplyScalar(E).add(v),x.subVectors(z,A).multiplyScalar(E).add(A),ee(v,X,0),ee(p,X,0),ee(V,X,.5),ee(V,X,.5),ee(p,X,0),ee(x,X,0),ee(V,X,.5),ee(x,X,0),ee(A,X,0)):(p.subVectors(z,R).multiplyScalar(E).add(R),x.subVectors(z,_).multiplyScalar(E).add(_),ee(R,X,1),ee(p,X,1),ee(V,X,.5),ee(V,X,.5),ee(p,X,1),ee(x,X,1),ee(V,X,.5),ee(x,X,1),ee(_,X,1));else j?(re?(ee(m,q,1),ee(g,q,0),ee(z,X,0),ee(m,q,1),ee(z,X,0),ee(b,X,1)):(ee(m,q,1),ee(g,q,0),ee(z,X,1),ee(g,q,0),ee(b,X,0),ee(z,X,1)),re?A.copy(z):_.copy(z)):re?(ee(v,X,0),ee(z,X,0),ee(V,X,.5),ee(V,X,.5),ee(z,X,0),ee(A,X,0)):(ee(R,X,1),ee(z,X,1),ee(V,X,.5),ee(V,X,.5),ee(z,X,1),ee(_,X,1)),pe=!0;break}}else N()}else N();!H&&T===P-1&&de(e[0],S,w,re,!0,q),q=X,se=V,g.copy(A),m.copy(_)}if(!H)de(V,v,R,re,!1,X);else if(j&&r){let T=z,$=b;Le!==re&&(T=b,$=z),re?(pe||Le)&&($.toArray(r,0),$.toArray(r,9),pe&&T.toArray(r,3)):(pe||!Le)&&($.toArray(r,3),$.toArray(r,9),pe&&T.toArray(r,0))}if(r){let T=[new le,new le,new le],$=l*3;for(let F=$;F<ae;F+=9)T[0].set(r[F],r[F+1]),T[1].set(r[F+3],r[F+4]),T[2].set(r[F+6],r[F+7]),Pi.area(T)<0&&(r[F+3]=T[0].x,r[F+4]=T[0].y)}return Be;function Ne(T,$,F){return F.subVectors($,T),F.set(-F.y,F.x).normalize()}function ee(T,$,F){r&&(r[ae]=T.x,r[ae+1]=T.y,r[ae+2]=0,a&&(a[ae]=0,a[ae+1]=0,a[ae+2]=1),ae+=3,o&&(o[be]=$,o[be+1]=F,be+=2)),Be+=3}function k(T,$,F,Q,K){c.copy($).sub(T).normalize(),h.copy(F).sub(T).normalize();let ue=Math.PI,ce=c.dot(h);Math.abs(ce)<1&&(ue=Math.abs(Math.acos(ce))),ue/=i,d.copy($);for(let E=0,D=i-1;E<D;E++)u.copy(d).rotateAround(T,ue),ee(d,Q,K),ee(u,Q,K),ee(T,Q,.5),d.copy(u);ee(d,Q,K),ee(F,Q,K),ee(T,Q,.5)}function N(){ee(m,q,1),ee(g,q,0),ee(v,X,0),ee(m,q,1),ee(v,X,0),ee(R,X,1)}function L(T,$,F){$?T?(ee(m,q,1),ee(g,q,0),ee(v,X,0),ee(m,q,1),ee(v,X,0),ee(b,X,1),ee(v,F,0),ee(A,F,0),ee(b,F,.5)):(ee(m,q,1),ee(g,q,0),ee(R,X,1),ee(g,q,0),ee(b,X,0),ee(R,X,1),ee(R,F,1),ee(b,F,0),ee(_,F,1)):T?(ee(v,F,0),ee(A,F,0),ee(V,F,.5)):(ee(R,F,1),ee(_,F,0),ee(V,F,.5))}function G(T,$){$&&(T?(ee(m,q,1),ee(g,q,0),ee(v,X,0),ee(m,q,1),ee(v,X,0),ee(b,X,1),ee(v,q,0),ee(V,X,.5),ee(b,X,1),ee(V,X,.5),ee(A,q,0),ee(b,X,1)):(ee(m,q,1),ee(g,q,0),ee(R,X,1),ee(g,q,0),ee(b,X,0),ee(R,X,1),ee(R,q,1),ee(b,X,0),ee(V,X,.5),ee(V,X,.5),ee(b,X,0),ee(_,q,1)))}function de(T,$,F,Q,K,ue){switch(n.strokeLineCap){case"round":K?k(T,F,$,ue,.5):k(T,$,F,ue,.5);break;case"square":if(K)c.subVectors($,T),h.set(c.y,-c.x),d.addVectors(c,h).add(T),u.subVectors(h,c).add(T),Q?(d.toArray(r,3),u.toArray(r,0),u.toArray(r,9)):(d.toArray(r,3),o[7]===1?u.toArray(r,9):d.toArray(r,9),u.toArray(r,0));else{c.subVectors(F,T),h.set(c.y,-c.x),d.addVectors(c,h).add(T),u.subVectors(h,c).add(T);let ce=r.length;Q?(d.toArray(r,ce-3),u.toArray(r,ce-6),u.toArray(r,ce-12)):(u.toArray(r,ce-6),d.toArray(r,ce-3),u.toArray(r,ce-12))}break;default:break}}function ge(T){let $=!1;for(let Q=1,K=T.length-1;Q<K;Q++)if(T[Q].distanceTo(T[Q+1])<s){$=!0;break}if(!$)return T;let F=[];F.push(T[0]);for(let Q=1,K=T.length-1;Q<K;Q++)T[Q].distanceTo(T[Q+1])>=s&&F.push(T[Q]);return F.push(T[T.length-1]),F}}},cg=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function cS(t,e,n=256){if(!t||!Array.isArray(t.stops)||t.stops.length===0)return null;let i=e.userData.transform,s=t.gradientUnits==="objectBoundingBox",r=null;if(s&&(r=hS(e,i),r===null))return null;function a(d,u,f){f.set(d,u,1),t.gradientTransform&&f.applyMatrix3(t.gradientTransform),s&&f.set(r.minX+f.x*r.width,r.minY+f.y*r.height,1),i&&f.applyMatrix3(i)}let o=document.createElement("canvas"),l;if(t.type==="linearGradient"){o.width=n,o.height=1;let d=o.getContext("2d"),u=d.createLinearGradient(0,0,n,0);hg(u,t.stops),d.fillStyle=u,d.fillRect(0,0,n,1);let f=new B,p=new B;a(t.x1,t.y1,f),a(t.x2,t.y2,p);let x=p.x-f.x,g=p.y-f.y,m=x*x+g*g||1e-20,S=x/m,w=g/m,v=-(S*f.x+w*f.y);l=new Ye().set(S,w,v,0,0,.5,0,0,1)}else{let d=t.cx,u=t.cy,f=t.fx,p=t.fy,x=t.r;if(t.gradientTransform){let b=new B;b.set(d,u,1).applyMatrix3(t.gradientTransform),d=b.x,u=b.y,b.set(f,p,1).applyMatrix3(t.gradientTransform),f=b.x,p=b.y}if(s&&(d=r.minX+d*r.width,u=r.minY+u*r.height,f=r.minX+f*r.width,p=r.minY+p*r.height,x=x*Math.sqrt((r.width*r.width+r.height*r.height)/2)),x<=0)return null;o.width=n,o.height=n;let g=o.getContext("2d"),m=d-x,S=u-x,w=2*x,v=n/w;g.setTransform(v,0,0,v,-m*v,-S*v);let R=g.createRadialGradient(f,p,0,d,u,x);hg(R,t.stops),g.fillStyle=R,g.fillRect(m,S,w,w);let A=i?i.clone().invert():new Ye;l=new Ye().set(1/w,0,-m/w,0,1/w,-S/w,0,0,1).multiply(A)}let c=new fo(o);c.colorSpace=Vo,c.flipY=!1,c.matrixAutoUpdate=!1,c.matrix=l;let h=t.spreadMethod==="reflect"?Kr:t.spreadMethod==="repeat"?Zr:si;return c.wrapS=h,c.wrapT=h,c}function hS(t,e){let n=e?e.clone().invert():null,i=new le,s=new aa;for(let r of t.subPaths)for(let a of r.getPoints())i.copy(a),n&&i.applyMatrix3(n),s.expandByPoint(i);return s.isEmpty()?null:{minX:s.min.x,minY:s.min.y,width:s.max.x-s.min.x,height:s.max.y-s.min.y}}function hg(t,e){let n=new at;for(let i of e){let s=i.color;if(i.opacity<1){n.setStyle(i.color,Vo);let r=/rgb\(([^)]+)\)/.exec(n.getStyle(Vo));r&&(s=`rgba(${r[1]},${i.opacity})`)}t.addColorStop(Math.max(0,Math.min(1,i.offset)),s)}}var tf={A:{vb:[14.32,28.64],body:["M4.01,24.53l-1.19,3.8c-.06.18-.22.3-.41.3H.43c-.29,0-.49-.28-.41-.55L5.13,11.64c.06-.18.22-.3.41-.3h3.02c.18,0,.35.12.4.29l5.33,16.45c.09.27-.12.56-.4.56h-2.19c-.18,0-.35-.12-.4-.29l-1.23-3.81c-.06-.18-.22-.29-.4-.29h-5.25c-.19,0-.35.12-.41.3ZM8.72,21.54c.29,0,.49-.28.4-.56-1.11-3.61-1.8-5.81-2.17-7.22h-.02c-.36,1.54-1.1,4.1-2.02,7.22-.08.27.12.55.41.55h3.4Z"],bail:{top:[7.16,0],bottom:[7.16,11.34],width:1.98}},B:{vb:[15.27,28.09],body:["M3.21,11.22c0-.23.19-.43.43-.43h6.1c3.6,0,5.06,2.1,5.06,4.4,0,1.59-.63,2.73-1.45,3.37-.24.19-.23.54.03.71.93.6,1.9,1.77,1.9,3.66,0,3.07-2.16,5.15-5.33,5.15H3.63c-.23,0-.43-.19-.43-.43V11.22ZM9.35,17.75c1.82,0,2.54-.85,2.54-2.22s-.9-2.17-2.39-2.17h-3c-.23,0-.43.19-.43.43v3.55c0,.23.19.43.43.43h2.84ZM6.09,25.12c0,.23.19.43.43.43h2.88c1.87,0,2.88-.9,2.88-2.67,0-1.55-.92-2.57-3.04-2.57h-2.73c-.23,0-.43.19-.43.43v4.4Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},C:{vb:[13.62,29.13],body:["M13.16,23.74c.28,0,.49.26.42.53-.77,2.85-2.86,4.87-6.4,4.87-4.84,0-7.18-3.87-7.18-8.8s2.39-8.97,7.32-8.97c3.73,0,5.72,2.28,6.3,4.97.06.26-.16.5-.42.5h-2.1c-.19,0-.35-.12-.4-.3-.45-1.4-1.41-2.57-3.49-2.57-2.99,0-4.19,3-4.19,6.27,0,3.07,1.08,6.32,4.28,6.32,2.1,0,2.95-1.37,3.39-2.54.06-.17.22-.28.4-.28h2.08Z"],bail:{top:[6.81,0],bottom:[6.81,11.34],width:1.98}},D:{vb:[16.59,28.09],body:["M3.18,11.22c0-.23.19-.43.43-.43h5.54c4.48,0,7.45,3.32,7.45,8.45s-2.88,8.85-7.56,8.85H3.6c-.23,0-.43-.19-.43-.43V11.22ZM6.1,25.02c0,.23.19.43.43.43h2.37c3.22,0,4.68-2.62,4.68-6.17,0-3.02-1.37-5.82-4.68-5.82h-2.37c-.23,0-.43.19-.43.43v11.15Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},E:{vb:[14.36,28.09],body:["M13.24,20.42h-6.69c-.23,0-.43.19-.43.43v4.15c0,.23.19.43.43.43h7.39c.26,0,.46.23.42.48l-.25,1.82c-.03.21-.21.37-.42.37H3.69c-.23,0-.43-.19-.43-.43V11.22c0-.23.19-.43.43-.43h9.88c.23,0,.43.19.43.43v1.85c0,.23-.19.43-.43.43h-7.03c-.23,0-.43.19-.43.43v3.4c0,.23.19.43.43.43h6.69c.23,0,.43.19.43.43v1.82c0,.23-.19.43-.43.43Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},F:{vb:[14.24,28.09],body:["M4.08,10.8h9.73c.23,0,.43.19.43.43v1.85c0,.23-.19.43-.43.43h-6.87c-.23,0-.43.19-.43.43v3.85c0,.23.19.43.43.43h6.37c.23,0,.43.19.43.43v1.85c0,.23-.19.43-.43.43h-6.37c-.23,0-.43.19-.43.43v6.35c0,.23-.19.43-.43.43h-2.01c-.23,0-.43-.19-.43-.43V11.22c0-.23.19-.43.43-.43Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},G:{vb:[14.02,29.16],body:["M13.6,28.88h-1.39c-.2,0-.38-.14-.42-.34-.08-.43-.14-.96-.18-1.59-.79,1.27-2.25,2.2-4.64,2.2-4.5,0-6.98-3.8-6.98-8.72,0-5.17,2.66-9.1,7.5-9.1,3.65,0,5.92,2.14,6.51,4.89.06.26-.16.5-.42.5h-2.09c-.18,0-.34-.12-.4-.29-.45-1.31-1.44-2.51-3.64-2.51-3.33,0-4.43,3.05-4.43,6.35s1.19,6.25,4.41,6.25,3.74-2.35,3.74-4.35v-.17h-3.31c-.23,0-.43-.19-.43-.43v-1.82c0-.23.19-.43.43-.43h5.74c.23,0,.43.19.43.43v8.7c0,.23-.19.43-.43.43Z"],bail:{top:[7.01,0],bottom:[7.01,11.34],width:1.98}},H:{vb:[15.62,28.09],body:["M3.3,10.8h2.08c.23,0,.43.19.43.43v6.07c0,.23.19.43.43.43h6.06c.23,0,.43-.19.43-.43v-6.07c0-.23.19-.43.43-.43h2.05c.23,0,.43.19.43.43v16.45c0,.23-.19.43-.43.43h-2.05c-.23,0-.43-.19-.43-.43v-6.85c0-.23-.19-.43-.43-.43h-6.06c-.23,0-.43.19-.43.43v6.85c0,.23-.19.43-.43.43h-2.08c-.23,0-.43-.19-.43-.43V11.22c0-.23.19-.43.43-.43Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},I:{vb:[6.14,28.68],body:["M4.53,11.81v16.45c0,.23-.19.43-.43.43h-2.08c-.23,0-.43-.19-.43-.43V11.81c0-.23.19-.43.43-.43h2.08c.23,0,.43.19.43.43Z","M0,11.38L6.14,11.38L6.14,14.31L0,14.31Z","M0,25.75L6.14,25.75L6.14,28.68L0,28.68Z"],bail:{top:[2.92,0],bottom:[2.92,11.34],width:1.98}},J:{vb:[11.05,28.64],body:["M8.47,11.35h2.15c.24,0,.43.19.43.43v10.87c0,3.32-2.55,5.99-5.78,5.99-2.12,0-4.13-.94-5.2-2.51-.12-.18-.06-.4.05-.58l1.32-1.35c.24-.24.5-.16.76.1.78.73,1.7,1.22,2.73,1.22,1.72,0,3.13-1.39,3.13-3.08v-10.67c0-.24.19-.43.41-.43Z"],bail:{top:[9.46,0],bottom:[9.46,11.34],width:1.98}},K:{vb:[15.54,28.12],body:["M6.13,27.69v-4.56c0-.1.03-.19.09-.27l1.52-1.87c.19-.23.55-.2.7.06l3.95,6.86c.08.13.22.21.37.21h2.34c.33,0,.53-.35.37-.64l-5.26-9.12c-.09-.15-.07-.34.04-.48l5.19-6.41c.22-.28.03-.69-.33-.69h-2.61c-.13,0-.25.06-.33.16l-5.29,6.54c-.25.31-.76.13-.76-.27v-6c0-.23-.19-.43-.43-.43h-2.03c-.23,0-.43.19-.43.43v16.49c0,.23.19.43.43.43h2.03c.23,0,.43-.19.43-.43Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},L:{vb:[13.75,28.09],body:["M13.73,25.77s0-.05-.01-.07c-.01-.03-.03-.06-.05-.09-.01-.02-.02-.04-.04-.06-.03-.03-.06-.05-.09-.07-.02-.01-.03-.02-.05-.03-.05-.02-.11-.04-.17-.04h-6.97c-.23,0-.43-.19-.43-.43v-13.77c0-.23-.19-.43-.43-.43h-2.08c-.23,0-.43.19-.43.43v16.45c0,.23.19.43.43.43h9.9c.23,0,.43-.19.43-.43v-1.82s-.01-.05-.01-.07Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},M:{vb:[18.32,28.1],body:["M17.9,10.81h-1.61c-.15,0-.3.08-.37.22l-4.88,8.84c-.11.2-.39.2-.5,0l-4.88-8.84c-.07-.14-.22-.22-.37-.22h-1.61c-.23,0-.43.19-.43.43v16.44c0,.23.19.43.43.43h2.07c.23,0,.43-.19.43-.43v-9.12c0-.15.2-.2.27-.07l3.63,6.59c.07.14.22.22.37.22h.69c.15,0,.3-.08.37-.22l3.63-6.59c.07-.13.27-.08.27.07v9.12c0,.23.19.43.43.43h2.07c.23,0,.43-.19.43-.43V11.24c0-.23-.19-.43-.43-.43Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},N:{vb:[15.48,28.1],body:["M3.03,11.24v16.44c0,.23.19.43.43.43h2.16c.23,0,.43-.19.43-.43v-10.46c0-.14.19-.2.26-.07l6.35,10.74c.08.13.22.21.37.21h2.04c.23,0,.43-.19.43-.43V11.24c0-.23-.19-.43-.43-.43h-2.2c-.23,0-.43.19-.43.43v9.54c0,.14-.19.2-.26.07l-5.86-9.83c-.08-.13-.22-.21-.37-.21h-2.49c-.23,0-.43.19-.43.43Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},O:{vb:[14.88,29.13],body:["M14.88,20.16c0,4.8-2.54,8.97-7.54,8.97S0,25.19,0,20.24s2.75-8.9,7.54-8.9c4.5,0,7.34,3.6,7.34,8.82ZM3.02,20.16c0,3.5,1.46,6.3,4.43,6.3,3.2,0,4.39-2.95,4.39-6.25s-1.35-6.2-4.43-6.2-4.39,2.67-4.39,6.15Z"],bail:{top:[7.44,0],bottom:[7.44,11.34],width:1.98}},P:{vb:[14.9,28.09],body:["M3.25,11.22c0-.23.19-.43.43-.43h5.83c3.22,0,5.4,2,5.4,5.25,0,3.62-2.43,5.37-5.49,5.37h-2.82c-.23,0-.43.19-.43.43v5.82c0,.23-.19.43-.43.43h-2.08c-.23,0-.43-.19-.43-.43V11.22ZM6.17,18.37c0,.23.19.43.43.43h2.5c1.76,0,2.86-.82,2.86-2.67s-1.21-2.7-2.77-2.7h-2.59c-.23,0-.43.19-.43.43v4.52Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},Q:{vb:[15.29,29.13],body:["M15.13,26.79l-1.54-1.29c.85-1.51,1.28-3.37,1.28-5.34,0-5.22-2.84-8.82-7.34-8.82-4.79,0-7.54,3.9-7.54,8.9s2.54,8.9,7.34,8.9c1.76,0,3.21-.53,4.36-1.41l1.56,1.31c.18.15.45.13.6-.05l1.33-1.59c.15-.18.13-.45-.05-.6ZM7.45,26.46c-2.97,0-4.43-2.8-4.43-6.3s1.33-6.15,4.39-6.15,4.43,2.77,4.43,6.2c0,1.22-.16,2.38-.53,3.37l-.89-.74c-.18-.15-.45-.13-.6.05l-1.33,1.59c-.15.18-.13.45.05.6l.99.83c-.57.35-1.26.55-2.08.55Z"],bail:{top:[7.64,0],bottom:[7.64,11.34],width:1.98}},R:{vb:[15.86,28.37],body:["M3.16,11.22c0-.24.19-.43.43-.43h5.13c3.43,0,6.07,1.27,6.07,5.15s-2.64,5.43-6.07,5.43h-2.21c-.24,0-.43.19-.43.43v6.15c0,.24-.19.43-.43.43h-2.07c-.24,0-.43-.19-.43-.43V11.22ZM8.42,18.91c2.26,0,3.49-.99,3.49-2.96s-1.23-2.69-3.49-2.69h-1.9c-.24,0-.43.19-.43.43v4.8c0,.24.19.43.43.43h1.9ZM9.14,20.33l1.46-1.27c.21-.18.6.02.73.26l4.48,8.21c.15.28-.05.63-.37.63h-2.31c-.16,0-.3-.09-.38-.23l-3.7-7.08c-.09-.18-.05-.39.1-.52Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},S:{vb:[11.8,29.48],body:["M.1,26.6l1.16-1.44c.16-.2.46-.22.65-.04,1.14,1.01,2.58,1.67,3.98,1.67,1.87,0,2.9-.89,2.9-2.26,0-1.44-1.07-1.9-2.58-2.57l-2.27-1.04c-1.64-.72-3.36-2.08-3.36-4.64,0-2.79,2.34-4.93,5.58-4.93,1.81,0,3.56.73,4.84,1.95.16.16.18.42.04.6l-.99,1.29c-.15.2-.44.22-.64.07-.96-.76-1.99-1.2-3.25-1.2-1.58,0-2.6.78-2.6,2.06,0,1.38,1.27,1.88,2.64,2.48l2.24.99c1.98.87,3.36,2.18,3.36,4.72,0,2.84-2.24,5.2-5.97,5.2-2.11,0-4.15-.82-5.7-2.27-.17-.16-.18-.43-.04-.61Z"],bail:{top:[5.9,0],bottom:[5.9,11.34],width:1.98}},T:{vb:[12.56,28.88],body:["M4.39,14.29H.43c-.23,0-.43-.19-.43-.43v-1.85c0-.23.19-.43.43-.43h11.71c.23,0,.43.19.43.43v1.85c0,.23-.19.43-.43.43h-3.97c-.23,0-.43.19-.43.43v13.75c0,.23-.19.43-.43.43h-2.08c-.23,0-.43-.19-.43-.43v-13.75c0-.23-.19-.43-.43-.43Z"],bail:{top:[6.28,0],bottom:[6.28,11.34],width:1.98}},U:{vb:[15.98,28.32],body:["M5.69,10.8c.23,0,.43.19.43.43v9.92c0,3.57,1.71,4.6,3.49,4.6,2.07,0,3.44-1.17,3.44-4.6v-9.92c0-.23.19-.43.43-.43h2.08c.23,0,.43.19.43.43v9.75c0,5.82-3.02,7.35-6.41,7.35s-6.37-1.62-6.37-7.25v-9.85c0-.23.19-.43.43-.43h2.08Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},V:{vb:[16.39,28.25],body:["M11.57,27.95l4.8-16.54c.08-.27-.13-.54-.41-.54h-2.11c-.19,0-.36.12-.41.31l-3.35,11.54c-.12.41-.7.41-.82,0l-3.35-11.54c-.05-.18-.22-.31-.41-.31h-2.11c-.28,0-.49.27-.41.54l4.8,16.54c.05.18.22.31.41.31h2.96c.19,0,.36-.12.41-.31Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},W:{vb:[19.86,28.4],body:["M19.47,11.11h-1.94c-.19,0-.36.15-.39.35l-1.55,9.59c-.02.15-.22.16-.26.01l-1.73-6.97-.66-2.68c-.05-.19-.2-.32-.38-.32h-1.83c-.18,0-.34.13-.38.32l-2.39,9.64c-.04.15-.23.14-.26-.01l-1.55-9.59c-.03-.2-.2-.35-.39-.35h-1.94c-.25,0-.43.24-.39.5l2.66,16.42c.03.2.2.35.39.35l2.15.02c.18,0,.34-.13.38-.31l2.51-10.13c.03-.14.22-.14.26,0l2.51,10.12c.05.19.2.32.38.32h2.16c.19,0,.36-.15.39-.35l2.65-16.44c.04-.26-.14-.5-.39-.5Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},X:{vb:[17.03,28.04],body:["M4.29,28.04h2.43c.16,0,.3-.08.38-.21l2.93-4.89c.17-.28.59-.28.76,0l2.93,4.89c.08.13.22.21.38.21h2.43c.34,0,.55-.36.38-.64l-4.65-7.76c-.08-.13-.08-.3,0-.43l4.69-7.82c.17-.28-.04-.64-.38-.64h-2.43c-.16,0-.3.08-.38.21l-2.97,4.95c-.17.28-.59.28-.76,0l-2.97-4.95c-.08-.13-.22-.21-.38-.21h-2.43c-.34,0-.55.36-.38.64l4.69,7.82c.08.13.08.3,0,.43l-4.65,7.76c-.17.28.04.64.38.64Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},Y:{vb:[16.88,28.12],body:["M13.62,10.98l-3.33,4.71c-.17.24-.52.24-.69,0l-3.33-4.71c-.08-.11-.21-.18-.35-.18h-2.49c-.34,0-.55.39-.35.67l5.34,7.55c.05.07.08.16.08.25v8.43c0,.23.19.43.43.43h2.03c.23,0,.43-.19.43-.43v-8.43c0-.09.03-.17.08-.25l5.34-7.55c.2-.28,0-.67-.35-.67h-2.49c-.14,0-.27.07-.35.18Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},Z:{vb:[12.45,28.88],body:["M12.03,25.92h-7.35c-.36,0-.56-.41-.34-.69l8.02-10.1c.06-.08.09-.17.09-.26v-2.85c0-.23-.19-.43-.43-.43H.43c-.24,0-.43.19-.43.43v2.11c0,.23.19.43.43.43h7.71c.36,0,.56.41.34.69L.09,25.81c-.06.08-.09.17-.09.26v2.39c0,.23.19.43.43.43h1.02s10.58,0,10.58,0c.24,0,.43-.19.43-.43v-2.11c0-.23-.19-.43-.43-.43Z"],bail:{top:[6.23,0],bottom:[6.23,11.34],width:1.98}}};var dg={yellow:[.98,.74,.4],champagne:[.93,.83,.7],rose:[.97,.69,.58]};function af(t,e=.2){let[n,i,s]=dg[t];return new To({color:new at().setRGB(n,i,s,ss),metalness:1,roughness:e,envMapIntensity:1})}function of(t,e){let[n,i,s]=dg[e];t.color.setRGB(n,i,s,ss)}var ug={"round-white":{shape:"round",w:3.8,h:3.8,color:[1,1,1],white:!0},"princess-white":{shape:"princess",w:4.4,h:4.4,color:[1,1,1],white:!0},"trillion-olive":{shape:"trillion",w:4.8,h:4.4,color:[.3,.33,.17],white:!1},"oval-olive":{shape:"oval",w:3.9,h:5,color:[.2,.27,.09],white:!1},"princess-navy":{shape:"emerald",w:4.6,h:4.6,color:[.03,.08,.2],white:!1},"baguette-navy":{shape:"baguette",w:2.4,h:5.2,color:[.03,.07,.19],white:!1}};function sf(t,e,n,i,s=0){let r=e/2,a=n/2;if(t==="round"||t==="oval")return Array.from({length:i},(h,d)=>{let u=(d+s)/i*Math.PI*2+Math.PI/2;return new le(Math.cos(u)*r,Math.sin(u)*a)});let o;if(t==="princess")o=[new le(0,a),new le(-r,0),new le(0,-a),new le(r,0)];else if(t==="emerald")o=[[0,1],[-1,0],[0,-1],[1,0]].flatMap(([d,u],f,p)=>{let x=new le(d*r,u*a),g=new le(p[(f+3)%4][0]*r,p[(f+3)%4][1]*a),m=new le(p[(f+1)%4][0]*r,p[(f+1)%4][1]*a);return[x.clone().lerp(g,.14),x.clone().lerp(m,.14)]});else if(t==="baguette")o=[new le(-r,a),new le(-r,-a),new le(r,-a),new le(r,a)];else{let h=[new le(0,-a),new le(r,a*.78),new le(-r,a*.78)];o=[];for(let d=0;d<3;d++){let u=h[d],f=h[(d+1)%3],p=u.clone().add(f).multiplyScalar(.5),x=p.clone().normalize().multiplyScalar(.12*e);for(let g=0;g<8;g++){let m=g/8;o.push(u.clone().lerp(f,m).add(x.clone().multiplyScalar(4*m*(1-m))))}}}let l=[0];for(let h=0;h<o.length;h++)l.push(l[h]+o[h].distanceTo(o[(h+1)%o.length]));let c=l[o.length];return Array.from({length:i},(h,d)=>{let u=(d+s)/i*c,f=0;for(;l[f+1]<u;)f++;return o[f].clone().lerp(o[(f+1)%o.length],(u-l[f])/(l[f+1]-l[f]))})}function uS(t,e,n){let i=t==="emerald"||t==="baguette",s=t==="round"||t==="oval"?16:t==="trillion"?18:i?24:16,r=Math.min(e,n),a=r*(i?.13:.16),o=r*(i?.38:.43),l=i?[[.62,a,0],[.82,a*.6,0],[1,0,0],[1,-.08,0],[.72,-o*.4,0],[.42,-o*.75,0],[.06,-o,0]]:[[.56,a,0],[.8,a*.55,.5],[1,0,0],[1,-.06,0],[.55,-o*.55,.5],[.02,-o,0]],c=l.map(([x,g,m])=>sf(t,e*x,n*x,s,m).map(S=>new B(S.x,S.y,g))),h=[],d=(x,g,m)=>h.push(x.x,x.y,x.z,g.x,g.y,g.z,m.x,m.y,m.z),u=c[0],f=new B(0,0,l[0][1]);for(let x=0;x<s;x++)d(f,u[x],u[(x+1)%s]);for(let x=0;x<c.length-1;x++){let g=c[x],m=c[x+1];for(let S=0;S<s;S++){let w=g[S],v=g[(S+1)%s],R=m[S],A=m[(S+1)%s];d(w,R,A),d(w,A,v)}}let p=new nn;return p.setAttribute("position",new vt(h,3)),p.computeVertexNormals(),p}function dS(t,e,n){return new In({uniforms:{envMap:{value:t},bgMap:{value:null},useBg:{value:0},bgColor:{value:new at(.95,.94,.91)},resolution:{value:new le(1,1)},gemColor:{value:new at().setRGB(e[0],e[1],e[2],ss)},white:{value:n?1:0},ior:{value:n?2.42:1.72},dispersion:{value:n?.05:.012}},vertexShader:`
      varying vec3 vWorld;
      varying vec3 vUp;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        vUp = normalize(mat3(modelMatrix) * vec3(0.0, 0.0, 1.0));
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      uniform samplerCube envMap;
      uniform sampler2D bgMap;
      uniform float useBg;
      uniform vec3 bgColor;
      uniform vec2 resolution;
      uniform vec3 gemColor;
      uniform float white;
      uniform float ior;
      uniform float dispersion;
      varying vec3 vWorld;
      varying vec3 vUp;
      vec3 env(vec3 d) { return textureCube(envMap, vec3(-d.x, d.y, d.z)).rgb; }
      // \uD30C\uBE4C\uB9AC\uC628\uC5D0\uC11C \uD55C \uBC88 \uBC18\uC0AC\uB3FC \uC55E\uC73C\uB85C \uB3CC\uC544\uC624\uB294 \uBE5B \u2014 \uAD74\uC808 \uBC29\uD5A5\uC744 \uBCF4\uC11D \uCD95 \uAE30\uC900\uC73C\uB85C \uB4A4\uC9D1\uB294\uB2E4
      vec3 inner(vec3 V, vec3 N, float eta) {
        vec3 T = refract(V, N, eta);
        if (dot(T, T) < 1e-4) T = reflect(V, N);
        return env(reflect(T, normalize(vUp + N * 0.35)));
      }
      // \uBA74 \uBC95\uC120\uB9CC\uD07C \uC5B4\uAE0B\uB09C \uC790\uB9AC\uC758 \uBC30\uACBD \u2014 \uBCF4\uC11D \uB108\uBA38 \uD53C\uBD80\uAC00 \uBA74\uB9C8\uB2E4 \uC870\uAC01\uB098 \uBE44\uCE5C\uB2E4
      vec3 behind(vec3 N, float k) {
        vec2 uv = gl_FragCoord.xy / resolution;
        vec2 off = (mat3(viewMatrix) * N).xy * k;
        return useBg > 0.5 ? texture2D(bgMap, clamp(uv - off, 0.001, 0.999)).rgb : bgColor;
      }
      void main() {
        vec3 N = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
        vec3 V = normalize(vWorld - cameraPosition);
        if (dot(N, V) > 0.0) N = -N;
        float cosT = clamp(dot(-V, N), 0.0, 1.0);
        float f0 = pow((ior - 1.0) / (ior + 1.0), 2.0);
        float F = f0 + (1.0 - f0) * pow(1.0 - cosT, 5.0);
        vec3 refl = env(reflect(V, N));
        vec3 fire = vec3(
          inner(V, N, 1.0 / (ior - dispersion)).r,
          inner(V, N, 1.0 / ior).g,
          inner(V, N, 1.0 / (ior + dispersion)).b
        );
        vec3 see = behind(N, 0.035);
        float spark = pow(max(max(fire.r, fire.g), fire.b), 2.2);
        vec3 col;
        if (white > 0.5) {
          // \uB2E4\uC774\uC544\uBAAC\uB4DC: \uBE44\uCE5C \uBC30\uACBD + \uAC15\uD55C \uB0B4\uBD80 \uBC18\uC9DD\uC784(\uBD84\uC0B0)
          col = see * 0.7 + fire * 0.5 + spark * 2.2 * fire;
        } else {
          // \uCEEC\uB7EC \uC2A4\uD1A4: \uBE44\uCE5C \uBC30\uACBD\uC744 \uBCF4\uC11D\uC0C9\uC73C\uB85C \uBB3C\uB4E4\uC774\uACE0, \uAC00\uC7A5\uC790\uB9AC\uC77C\uC218\uB85D \uC9D9\uAC8C
          vec3 tint = pow(gemColor, vec3(0.55 + (1.0 - cosT) * 0.9));
          col = see * tint * 1.1 + fire * gemColor * 0.8 + spark * mix(gemColor, vec3(1.0), 0.35) * 0.6;
        }
        col = col * (1.0 - F) + refl * F;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function fg(t,e,n,i){let s=e.clone().sub(t),r=s.length(),a=n/2;s.normalize();let o=Math.max(.2,i/2-a),l=Math.max(.01,r-2*o-n),c=[],h=10,d=a+o;for(let p=0;p<h;p++){let x=-Math.PI/2+p/h*Math.PI;c.push(new B(d+l+Math.cos(x)*o,0,Math.sin(x)*o))}for(let p=0;p<h;p++){let x=Math.PI/2+p/h*Math.PI;c.push(new B(d+Math.cos(x)*o,0,Math.sin(x)*o))}let u=new ra(new sr(c,!0,"centripetal"),40,a,8,!0),f=new St().makeBasis(new B(s.x,s.y,0),new B(-s.y,s.x,0),new B(0,0,1)).setPosition(t.x,t.y,0);return u.applyMatrix4(f),u}function fS(t,e,n){let i=t.distanceTo(e),s=new ir(n,n*.85,i,8,1,!0),r=new ai().setFromUnitVectors(new B(0,1,0),e.clone().sub(t).normalize());return s.applyQuaternion(r),s.translate((t.x+e.x)/2,(t.y+e.y)/2,(t.z+e.z)/2),s}function pg(t,e,n){let i=ug[t]??ug["round-white"],{shape:s,w:r,h:a}=i,o=new Hn,l=new kt(uS(s,r,a),dS(n,i.color,i.white)),c=Math.min(r,a),h=c*.16,d=c*.43,u=[],f=sf(s,r,a,64),p=Math.max(...f.map(_=>_.y)),x=[];s==="round"||s==="oval"?x=[45,135,225,315].map(_=>{let b=_*Math.PI/180;return new le(Math.cos(b)*r/2,Math.sin(b)*a/2)}):s==="princess"||s==="emerald"?x=[new le(0,a/2),new le(-r/2,0),new le(0,-a/2),new le(r/2,0)]:s==="trillion"&&(x=[new le(0,-a/2),new le(r/2,a*.39),new le(-r/2,a*.39)]);let g=.27;for(let _ of x){let b=_.clone().multiplyScalar(1+g/_.length()),z=new B(b.x,b.y,h*.55),P=new B(b.x*.35,b.y*.35,-d*.85);u.push(fS(P,z,g));let H=new or(g*1.15,10,8);H.translate(z.x,z.y,z.z),u.push(H)}if(s==="baguette")for(let _ of[1,-1]){let b=new Ns(r+.5,.55,h+d*.7);b.translate(0,_*(a/2+.1),(h-d*.7)/2),u.push(b)}let m=sf(s,r*.62,a*.62,32).map(_=>new B(_.x,_.y,-d*.55));u.push(new ra(new sr(m,!0),48,.18,6,!0));let S=Math.max(4.2,a*.95),w=new le(0,p-.25),v=new le(0,p-.25+S);u.push(fg(w,v,.85,2.3));let R=new kt(ef(u.map(_=>_.index?_.toNonIndexed():_).map(rf)),e);o.add(l,R);let A=v.y-.85-.5;return l.position.y=R.position.y=-A,{group:o,halfThickness:(h+d)/2+.2,length:A+a/2,width:r}}function rf(t){for(let e of Object.keys(t.attributes))e!=="position"&&e!=="normal"&&t.deleteAttribute(e);return t.attributes.normal||t.computeVertexNormals(),t}var pS=.405,nf=.85,mS=new Ho;function mg(t,e){let n=tf[t]??tf.A,i=pS,s=n.body.flatMap(m=>Ho.createShapes(mS.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${m}"/></svg>`).paths[0])),r=new Ao(s,{depth:nf/i-.75,bevelEnabled:!0,bevelThickness:.38,bevelSize:.2,bevelSegments:4,curveSegments:12});r.translate(0,0,-(nf/i-.75)/2),r.scale(i,-i,i),gS(r);let a=new le(n.bail.bottom[0]*i,-n.bail.bottom[1]*i),o=new le(n.bail.top[0]*i,-n.bail.top[1]*i).sub(a).multiplyScalar(.75).add(a),l=n.bail.width*i,c=fg(a,o,l,2.1),h=ef([rf(r.index?r.toNonIndexed():r),rf(c.toNonIndexed())]),d=o.clone().sub(a).normalize(),u=o.clone().sub(d.clone().multiplyScalar(l+.55));h.translate(-u.x,-u.y,0),r.computeBoundingBox();let f=r.boundingBox.getCenter(new B).sub(new B(u.x,u.y,0)),p=-Math.PI/2-Math.atan2(f.y,f.x);h.rotateZ(p),h.computeBoundingBox();let x=h.boundingBox,g=new Hn;return g.add(new kt(h,e)),{group:g,halfThickness:nf/2+.15,length:-x.min.y,width:x.max.x-x.min.x}}function gS(t){if(t.index){let e=t.index.array;for(let n=0;n<e.length;n+=3){let i=e[n+1];e[n+1]=e[n+2],e[n+2]=i}}else{let e=t.attributes.position.array;for(let n=0;n<e.length;n+=9)for(let i=0;i<3;i++){let s=e[n+3+i];e[n+3+i]=e[n+6+i],e[n+6+i]=s}}t.computeVertexNormals()}function gg(t){if(t==="box"){let n=new sa(.4,.1,4,4);return n.rotateZ(Math.PI/4),{geometry:n,pitch:.52,thickness:1}}let e=new sa(.42,.13,6,14);return e.scale(1.35,1,1),{geometry:e,pitch:.98,thickness:1.1}}var gh=2.2,_S=3.6;function _g(t=!1){let e=new ea,n=new or(10,32,16),i=[],s=n.attributes.position;for(let a=0;a<s.count;a++){let o=s.getY(a)/10,l=t?o>0?.06+o*.12:.05:o>0?.55+o*.4:.55+o*.3;i.push(l*1.03,l*.98,l*.9)}n.setAttribute("color",new vt(i,3)),e.add(new kt(n,new yi({side:xn,vertexColors:!0})));let r=(a,o,l,c,h,d)=>{let u=new kt(new ar(a,o),new yi({color:new at(d,d*.98,d*.94)}));u.position.set(l,c,h),u.lookAt(0,0,0),e.add(u)};if(t?(r(.8,5,-7,1.5,4,3),r(.8,5,7,1.5,3,3)):(r(6,4,0,8,1,4.5),r(1,7,-7,1.5,4,7),r(1,7,7,1.5,3,6),r(4,.8,0,4,-7,6),r(16,9,0,.8,9,2.6),r(16,1.2,0,-4.6,8.4,.7),r(9,.4,0,-2,-8,1.8)),r(.6,.6,2,3,8,14),r(.5,.5,-3,5,6,12),t)for(let a=0;a<14;a++){let o=a*2.39996,l=1-(a+.5)/7,c=Math.sqrt(Math.max(0,1-l*l))*9;r(.45,.45,Math.cos(o)*c,l*9,Math.sin(o)*c,10)}return e}function xS(){return new In({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{radii:{value:[27,20]},loop:{value:[0,0,29,22]},z0:{value:0},charms:{value:Array.from({length:5},()=>new B)},charmCount:{value:0},strength:{value:1}},vertexShader:`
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
      }`})}var lf=class{constructor(){this.v=new B(0,-1,0);this.vel=new B;this.init=!1}step(e,n){return this.init?(this.vel.addScaledVector(e.clone().sub(this.v),90*n).multiplyScalar(Math.max(0,1-11*n)),this.v.addScaledVector(this.vel,n).normalize(),this.v):(this.v.copy(e),this.init=!0,this.v)}},_h=class{constructor(e){this.scene=new ea;this.camera=new Rn(40,1,.01,10);this.wrist=new Hn;this.local=new Hn;this.chainMesh=null;this.chainPitch=1;this.charms=[];this.videoTex=null;this.selection=null;this.loopKey="";this.charmAngle=-Math.PI/2;this.charmAngleVel=0;this.charmPlaced=!1;this.placeFrames=0;this.renderer=new fh({canvas:e,antialias:!0,alpha:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=pn,this.renderer.toneMapping=Po,this.renderer.toneMappingExposure=1,this.renderer.setClearColor(0,0);let n=_g(),i=_g(!0),s=new fa(this.renderer);this.scene.environment=s.fromScene(n,.015).texture,s.dispose(),this.gemEnv=new pr(256,{type:Kn}),new Os(.1,50,this.gemEnv).update(this.renderer,i);for(let a of[n,i])a.traverse(o=>{o instanceof kt&&(o.geometry.dispose(),o.material.dispose())});this.chainMat=af("yellow",.17),this.charmMat=af("yellow",.07),this.wrist.matrixAutoUpdate=!1,this.local.scale.setScalar(.001),this.wrist.add(this.local),this.scene.add(this.wrist,this.camera);let r=new ir(1,1,130,48,1,!0);r.rotateX(Math.PI/2),r.translate(0,0,5),this.occluder=new kt(r,new yi({colorWrite:!1})),this.occluder.renderOrder=-1,this.shadow=new kt(r,xS()),this.shadow.renderOrder=2,this.local.add(this.occluder,this.shadow)}setSelection(e){let n=this.selection;this.selection={...e,charms:e.charms.map(i=>({...i}))},of(this.chainMat,e.metal),of(this.charmMat,e.metal),(!n||n.chain!==e.chain)&&this.buildChain(e.chain),(!n||JSON.stringify(n.charms)!==JSON.stringify(e.charms))&&this.buildCharms(e.charms)}buildChain(e){this.chainMesh&&(this.local.remove(this.chainMesh),this.chainMesh.geometry.dispose(),this.chainMesh.dispose());let n=gg(e);this.chainPitch=n.pitch,this.chainMesh=new co(n.geometry,this.chainMat,600),this.chainMesh.frustumCulled=!1,this.local.add(this.chainMesh),this.loopKey=""}buildCharms(e){for(let n of this.charms)this.local.remove(n.group),n.group.traverse(i=>{i instanceof kt&&(i.geometry.dispose(),i.material!==this.charmMat&&i.material.dispose())});this.charms=e.map(n=>{let i=n.kind==="letter"?mg(n.value,this.charmMat):pg(n.value,this.charmMat,this.gemEnv.texture);return i.group.matrixAutoUpdate=!1,this.local.add(i.group),{...i,spring:new lf}}),this.syncGems()}setVideo(e){this.videoTex?.dispose(),this.videoTex=null,e&&(this.videoTex=new ho(e),this.videoTex.colorSpace=pn),this.syncGems(),this.scene.background=this.videoTex,this.occluder.visible=this.shadow.visible=!!e}setSize(e,n,i){this.renderer.setPixelRatio(1),this.renderer.setSize(e,n,!1),this.camera.aspect=e/n,this.camera.fov=i?2*Math.atan(n/2/i)*180/Math.PI:32,this.camera.updateProjectionMatrix(),this.syncGems()}syncGems(){let e=this.renderer.domElement.width,n=this.renderer.domElement.height;for(let i of this.charms)i.group.traverse(s=>{if(!(s instanceof kt)||!(s.material instanceof In)||!s.material.uniforms.bgMap)return;let r=s.material.uniforms;r.bgMap.value=this.videoTex,r.useBg.value=this.videoTex?1:0,r.resolution.value.set(e,n)})}layout(e,n,i,s,r){if(!this.chainMesh)return;let a=new B(i.x,i.y,0),o=a.x*gh*.9,l=a.y*gh*.9,c=e+gh+.5,h=n+gh+.5,d=Math.max(-3,Math.min(3,i.z*3)),u=256,f=[],p=[0];for(let I=0;I<=u;I++){let Y=I/u*Math.PI*2;f.push(new B(o+c*Math.cos(Y),l+h*Math.sin(Y),d))}for(let I=1;I<=u;I++)p.push(p[I-1]+f[I].distanceTo(f[I-1]));let x=p[u],g=I=>{I=(I%x+x)%x;let Y=0,Z=u;for(;Z-Y>1;){let q=Y+Z>>1;p[q]<I?Y=q:Z=q}return(Y+(I-p[Y])/(p[Z]-p[Y]||1))/u*Math.PI*2},m=I=>new B(o+c*Math.cos(I),l+h*Math.sin(I),d),S=I=>new B(-c*Math.sin(I),h*Math.cos(I),0).normalize(),w=I=>new B(h*Math.cos(I),c*Math.sin(I),0).normalize(),v=new B(0,0,1),R=new St,A=[c,h,o,l,d].map(I=>I.toFixed(1)).join();if(A!==this.loopKey){this.loopKey=A;let I=Math.min(600,Math.round(x/this.chainPitch));for(let Y=0;Y<I;Y++){let Z=g(Y/I*x),q=S(Z),X=w(Z),j=Y%2?v:X;R.makeBasis(q,j,new B().crossVectors(q,j)).setPosition(m(Z)),this.chainMesh.setMatrixAt(Y,R)}this.chainMesh.count=I,this.chainMesh.instanceMatrix.needsUpdate=!0}let _=I=>w(I).dot(s)+.05*w(I).dot(i),b=this.charmAngle,z=-1/0;for(let I=0;I<72;I++){let Y=I/72*Math.PI*2,Z=_(Y);Z>z&&(z=Z,b=Y)}++this.placeFrames<5&&(this.charmPlaced=!1),this.charmPlaced?_(this.charmAngle)>z-.03&&(b=this.charmAngle):(this.charmAngle=b,this.charmAngleVel=0,this.charmPlaced=!0);let P=b-this.charmAngle;P=Math.atan2(Math.sin(P),Math.cos(P)),this.charmAngleVel+=(P*60-this.charmAngleVel*14)*r,this.charmAngle+=this.charmAngleVel*r;let H=p[Math.round((this.charmAngle%(2*Math.PI)+2*Math.PI)%(2*Math.PI)/(2*Math.PI)*u)],V=this.shadow.material.uniforms;V.radii.value=[e,n],V.loop.value=[o,l,c,h],V.z0.value=d;let se=this.charms.length;this.charms.forEach((I,Y)=>{let Z=g(H+(Y-(se-1)/2)*_S),q=m(Z),X=w(Z),j=i.dot(X),re=i.clone().addScaledVector(X,-j);re.length()<.3&&re.addScaledVector(v,-.3);let pe=Math.min(1,Math.max(0,(j+.15)/.5)),Le=I.spring.step(re.normalize().lerp(i,pe).normalize(),r),Be=X.clone().addScaledVector(Le,-X.dot(Le)).normalize(),ae=Le.clone().negate(),be=new B().crossVectors(ae,Be),Ne=(1-pe)*I.halfThickness+Y*.12;R.makeBasis(be,ae,Be).setPosition(q.addScaledVector(X,Ne)),I.group.matrix.copy(R),I.group.matrixWorldNeedsUpdate=!0,Y<5&&V.charms.value[Y].copy(q).addScaledVector(Le,I.length*.55).addScaledVector(X,-Ne)}),V.charmCount.value=Math.min(5,se)}updateAR(e,n,i){if(this.wrist.visible=!!e,!e){this.placeFrames=0,this.charmPlaced=!1;return}let s=new B(...e.across),r=new B(...e.normal),a=new B(...e.axis);this.wrist.matrix.makeBasis(s,r,a).setPosition(...e.position),this.wrist.matrixWorldNeedsUpdate=!0;let o=new B(...n),l=new B(o.dot(s),o.dot(r),o.dot(a)),c=new B(...e.position).negate().normalize(),h=new B(c.dot(s),c.dot(r),c.dot(a)),d=e.halfWidth*1e3,u=e.halfDepth*1e3;this.occluder.scale.set(d,u,1),this.shadow.scale.set(d+.06,u+.06,1),this.layout(d,u,l,h,i)}updateTurntable(e,n){this.wrist.visible=!0;let i=Math.sin(e*.4)*.38,r=new St().makeRotationY(i).multiply(new St().makeRotationX(-.62));r.setPosition(0,.006,-.135),this.wrist.matrix.copy(r),this.wrist.matrixWorldNeedsUpdate=!0;let a=new St().copy(r).invert(),o=new B(0,-1,0).transformDirection(a),l=new B(0,0,0).applyMatrix4(a).normalize();this.layout(26,20,o,l,n)}setAmbient(e){this.renderer.toneMappingExposure=Math.min(1.35,Math.max(.55,.45+e*1.25))}render(){this.renderer.render(this.scene,this.camera)}resetCamera(){this.camera.position.set(0,0,0),this.camera.lookAt(0,0,-1)}dispose(){this.buildCharms([]),this.chainMesh?.geometry.dispose(),this.chainMesh?.dispose(),this.occluder.geometry.dispose(),this.shadow.material.dispose(),this.chainMat.dispose(),this.charmMat.dispose(),this.scene.environment?.dispose(),this.gemEnv.dispose(),this.videoTex?.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}};var ba=typeof self<"u"?self:{};function Bt(t,e){t=t.split(".");for(var n,i=ba;t.length&&(n=t.shift());)t.length||e===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=e}function mr(){throw Error("Invalid UTF8")}function xg(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}var cf,vS,yf,Lh,xh=void 0,yS=typeof TextDecoder<"u",bS=typeof TextEncoder<"u";function U1(t){if(bS)t=(vS||(vS=new TextEncoder)).encode(t);else{let n=0,i=new Uint8Array(3*t.length);for(let s=0;s<t.length;s++){var e=t.charCodeAt(s);if(e<128)i[n++]=e;else{if(e<2048)i[n++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&s<t.length){let r=t.charCodeAt(++s);if(r>=56320&&r<=57343){e=1024*(e-55296)+r-56320+65536,i[n++]=e>>18|240,i[n++]=e>>12&63|128,i[n++]=e>>6&63|128,i[n++]=63&e|128;continue}s--}e=65533}i[n++]=e>>12|224,i[n++]=e>>6&63|128}i[n++]=63&e|128}}t=n===i.length?i:i.subarray(0,n)}return t}e:{for(hf=["CLOSURE_FLAGS"],vh=ba,yh=0;yh<hf.length;yh++)if((vh=vh[hf[yh]])==null){Lh=null;break e}Lh=vh}var hf,vh,yh,vg=Lh&&Lh[748402147];function yg(){var t=ba.navigator;return t&&(t=t.userAgent)?t:""}function jh(t){return jh[" "](t),t}yf=vg==null||vg,jh[" "]=function(){};var F1={},Yo=null;function MS(t){var e=t.length,n=3*e/4;n%3?n=Math.floor(n):"=.".indexOf(t[e-1])!=-1&&(n="=.".indexOf(t[e-2])!=-1?n-2:n-1);var i=new Uint8Array(n),s=0;return(function(r,a){function o(c){for(;l<r.length;){let h=r.charAt(l++),d=Yo[h];if(d!=null)return d;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}O1();for(var l=0;;){let c=o(-1),h=o(0),d=o(64),u=o(64);if(u===64&&c===-1)break;a(c<<2|h>>4),d!=64&&(a(h<<4&240|d>>2),u!=64&&a(d<<6&192|u))}})(t,function(r){i[s++]=r}),s!==n?i.subarray(0,s):i}function O1(){if(!Yo){Yo={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=t.concat(e[n].split(""));F1[n]=i;for(let s=0;s<i.length;s++){let r=i[s];Yo[r]===void 0&&(Yo[r]=s)}}}}var SS=typeof Uint8Array<"u",B1=!(yg().indexOf("Trident")!=-1||yg().indexOf("MSIE")!=-1)&&typeof btoa=="function",bg=/[-_.]/g,wS={"-":"+",_:"/",".":"="};function AS(t){return wS[t]||""}function k1(t){if(!B1)return MS(t);t=bg.test(t)?t.replace(bg,AS):t,t=atob(t);var e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function Zf(t){return SS&&t!=null&&t instanceof Uint8Array}var Ma={};function wr(){return TS||(TS=new Gi(null,Ma))}function Kf(t){z1(Ma);var e=t.h;return(e=e==null||Zf(e)?e:typeof e=="string"?k1(e):null)==null?e:t.h=e}var TS,Gi=class{i(){return new Uint8Array(Kf(this)||0)}constructor(t,e){if(z1(e),this.h=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};function z1(t){if(t!==Ma)throw Error("illegal external caller")}function G1(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}var ES=void 0;function Jo(t){return G1(t=Error(t),"warning"),t}function Sa(t,e){if(t!=null){var n=ES??(ES={}),i=n[t]||0;i>=e||(n[t]=i+1,G1(t=Error(),"incident"),(function(s){ba.setTimeout(()=>{throw s},0)})(t))}}function Tr(){return typeof BigInt=="function"}var Na=typeof Symbol=="function"&&typeof Symbol()=="symbol";function ys(t,e,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}var Xs,CS=ys("jas",void 0,!0),Mg=ys(void 0,"0di"),Wo=ys(void 0,"1oa"),Vi=ys(void 0,Symbol()),RS=ys(void 0,"0ub"),IS=ys(void 0,"0ubs"),bf=ys(void 0,"0ubsb"),PS=ys(void 0,"0actk"),V1=ys("m_m","jb",!0),H1={Va:{value:0,configurable:!0,writable:!0,enumerable:!1}},W1=Object.defineProperties,We=Na?CS:"Va",Sg=[];function sl(t,e){Na||We in t||W1(t,H1),t[We]|=e}function tn(t,e){Na||We in t||W1(t,H1),t[We]=e}function Da(t){return sl(t,34),t}function Qo(t){return sl(t,8192),t}function jf(t,e){return 2&e&&(t|=2),1|t}tn(Sg,7),Xs=Object.freeze(Sg);var X1={};function wa(t){return t!=null&&t[V1]===X1}function Ln(t,e){return e===void 0?t.i!==Ar&&!!(2&t.B[We]):!!(2&e)&&t.i!==Ar}var Ar={};function Jh(t,e){if(t!=null){if(typeof t=="string")t=t?new Gi(t,Ma):wr();else if(!(t instanceof Gi))if(Zf(t))t=t.length?new Gi(new Uint8Array(t),Ma):wr();else{if(!e)throw Error();t=void 0}}return t}var Nh=class{constructor(e,n,i){this.h=e,this.i=n,this.l=i}next(){var e=this.h.next();return e.done||(e.value=this.i.call(this.l,e.value)),e}[Symbol.iterator](){return this}};function q1(t,e,n){var i,s=128&e?0:-1,r=t.length;(i=!!r)&&(i=(i=t[r-1])!=null&&typeof i=="object"&&i.constructor===Object);var a=r+(i?-1:0);for(e=128&e?1:0;e<a;e++)n(e-s,t[e]);if(i){t=t[r-1];for(let o in t)!isNaN(o)&&n(+o,t[o])}}Object.freeze({});var $1={};function Ua(t){return 128&t?$1:void 0}function Qh(t){return t.hb=!0,t}var LS=Qh(t=>typeof t=="number"),wg=Qh(t=>typeof t=="string"),NS=Qh(t=>typeof t=="boolean"),eu=typeof ba.BigInt=="function"&&typeof ba.BigInt(0)=="bigint";function on(t){var e=t;if(wg(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(LS(e)&&!Number.isSafeInteger(e))throw Error(String(e));return eu?BigInt(t):t=NS(t)?t?"1":"0":wg(t)?t.trim()||"0":String(t)}var Mf=Qh(t=>eu?t>=US&&t<=OS:t[0]==="-"?Ag(t,DS):Ag(t,FS)),DS=Number.MIN_SAFE_INTEGER.toString(),US=eu?BigInt(Number.MIN_SAFE_INTEGER):void 0,FS=Number.MAX_SAFE_INTEGER.toString(),OS=eu?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Ag(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let n=0;n<t.length;n++){let i=t[n],s=e[n];if(i>s)return!1;if(i<s)return!0}}var Y1,BS=typeof Uint8Array.prototype.slice=="function",wt=0,Lt=0;function Sf(t){var e=t>>>0;wt=e,Lt=(t-e)/4294967296>>>0}function Er(t){if(t<0){Sf(-t);let[e,n]=ep(wt,Lt);wt=e>>>0,Lt=n>>>0}else Sf(t)}function Jf(t){var e=Y1||(Y1=new DataView(new ArrayBuffer(8)));e.setFloat32(0,+t,!0),Lt=0,wt=e.getUint32(0,!0)}function Z1(t,e){var n=4294967296*e+(t>>>0);return Number.isSafeInteger(n)?n:Aa(t,e)}function kS(t,e){return on(Tr()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):Aa(t,e))}function K1(t,e){return Tr()?on(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):on(Qf(t,e))}function Aa(t,e){if(t>>>=0,(e>>>=0)<=2097151)var n=""+(4294967296*e+t);else Tr()?n=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(n=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),n+=8147497*e,e*=2,t>=1e7&&(n+=t/1e7>>>0,t%=1e7),n>=1e7&&(e+=n/1e7>>>0,n%=1e7),n=e+Tg(n)+Tg(t));return n}function Tg(t){return t=String(t),"0000000".slice(t.length)+t}function Qf(t,e){if(2147483648&e)if(Tr())t=""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0));else{let[n,i]=ep(t,e);t="-"+Aa(n,i)}else t=Aa(t,e);return t}function rl(t){if(t.length<16)Er(Number(t));else if(Tr())t=BigInt(t),wt=Number(t&BigInt(4294967295))>>>0,Lt=Number(t>>BigInt(32)&BigInt(4294967295));else{let e=+(t[0]==="-");Lt=wt=0;let n=t.length;for(let i=e,s=(n-e)%6+e;s<=n;i=s,s+=6){let r=Number(t.slice(i,s));Lt*=1e6,(wt=1e6*wt+r)>=4294967296&&(Lt+=Math.trunc(wt/4294967296),Lt>>>=0,wt>>>=0)}if(e){let[i,s]=ep(wt,Lt);wt=i,Lt=s}}}function ep(t,e){return e=~e,t?t=1+~t:e+=1,[t,e]}function Ai(t){return Array.prototype.slice.call(t)}var yr=typeof BigInt=="function"?BigInt.asIntN:void 0,wf=typeof BigInt=="function"?BigInt.asUintN:void 0,Ti=Number.isSafeInteger,al=Number.isFinite,Hs=Math.trunc,zS=on(0);function j1(t){if(typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function Jn(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function Dh(t){if(typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}var GS=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Fa(t){switch(typeof t){case"bigint":return!0;case"number":return al(t);case"string":return GS.test(t);default:return!1}}function gs(t){if(t!=null){if(!al(t))throw Jo("enum");t|=0}return t}function Cr(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return al(t)?0|t:void 0}function J1(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return al(t)?t>>>0:void 0}function Q1(t,e){if(e??(e=1024),!Fa(t))throw Jo("int64");var n=typeof t;switch(e){case 512:switch(n){case"string":return Uh(t);case"bigint":return String(yr(64,t));default:return Af(t)}case 1024:switch(n){case"string":return n_(t);case"bigint":return on(yr(64,t));default:return on(Ti(t)?t:Af(t))}case 0:switch(n){case"string":return Uh(t);case"bigint":return on(yr(64,t));default:return tp(t)}default:return(function(i,s=`unexpected value ${i}!`){throw Error(s)})(e,"Unknown format requested type for int64")}}function e_(t){var e=t.length;return(t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807")?t:(rl(t),Qf(wt,Lt))}function t_(t){if(t[0]==="-")var e=!1;else e=(e=t.length)<20||e===20&&t<="18446744073709551615";return e?t:(rl(t),Aa(wt,Lt))}function tp(t){if(t=Hs(t),!Ti(t)){Er(t);var e=wt,n=Lt;(t=2147483648&n)&&(n=~n>>>0,(e=1+~e>>>0)==0&&(n=n+1>>>0)),t=typeof(e=Z1(e,n))=="number"?t?-e:e:t?"-"+e:e}return t}function Af(t){return t=Hs(t),Ti(t)?t=String(t):(Er(t),t=Qf(wt,Lt)),t}function Uh(t){var e=Hs(Number(t));return Ti(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),e_(t))}function n_(t){var e=Hs(Number(t));return Ti(e)?on(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),Tr()?on(yr(64,BigInt(t))):on(e_(t)))}function Fh(t){var e=typeof t;return t==null?t:e==="bigint"?on(yr(64,t)):Fa(t)?e==="string"?n_(t):on(Ti(t)?t:Af(t)):void 0}function np(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return String(yr(64,t));if(Fa(t)){if(e==="string")return Uh(t);if(e==="number")return tp(t)}}function VS(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return String(wf(64,t));if(Fa(t)){if(e==="string")return e=Hs(Number(t)),Ti(e)&&e>=0?t=String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),t=t_(t)),t;if(e==="number")return(function(n){return(n=Hs(n))>=0&&Ti(n)||(Er(n),n=Z1(wt,Lt)),n})(t)}}function i_(t){if(t==null||typeof t=="string"||t instanceof Gi)return t}function s_(t){if(typeof t!="string")throw Error();return t}function ps(t){if(t!=null&&typeof t!="string")throw Error();return t}function yn(t){return t==null||typeof t=="string"?t:void 0}function ip(t,e,n,i){return wa(t)?t:Array.isArray(t)?((i=(n=0|t[We])|32&i|2&i)!==n&&tn(t,i),new e(t)):(n?2&i?((t=e[Mg])||(Da((t=new e).B),t=e[Mg]=t),e=t):e=new e:e=void 0,e)}function HS(t,e,n){return e?Q1(t,1024):Fh(t)??(n?zS:void 0)}function WS(t){return t}var XS={},qS=(function(){try{return jh(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),Ko=class{constructor(){this.h=new Map}get(e){return this.h.get(e)}set(e,n){return this.h.set(e,n),this.size=this.h.size,this}delete(e){return e=this.h.delete(e),this.size=this.h.size,e}clear(){this.h.clear(),this.size=this.h.size}has(e){return this.h.has(e)}entries(){return this.h.entries()}keys(){return this.h.keys()}values(){return this.h.values()}forEach(e,n){return this.h.forEach(e,n)}[Symbol.iterator](){return this.entries()}},$S=qS?(Object.setPrototypeOf(Ko.prototype,Map.prototype),Object.defineProperties(Ko.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Ko):class extends Map{constructor(){super()}};function Eg(t){return t}function uf(t){if(2&t.N)throw Error("Cannot mutate an immutable Map")}var YS,xs=class extends $S{constructor(t,e,n=Eg,i=Eg){super(),this.N=0|t[We],this.O=e,this.ca=n,this.na=this.O?ZS:i;for(let s=0;s<t.length;s++){let r=t[s],a=n(r[0],!1,!0),o=r[1];e?o===void 0&&(o=null):o=i(r[1],!1,!0,void 0,void 0,this.N),super.set(a,o)}}fa(t){return Qo(Array.from(super.entries(),t))}clear(){uf(this),super.clear()}delete(t){return uf(this),super.delete(this.ca(t,!0,!1))}entries(){if(this.O){var t=super.keys();t=new Nh(t,KS,this)}else t=super.entries();return t}values(){if(this.O){var t=super.keys();t=new Nh(t,xs.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.O?super.forEach((n,i,s)=>{t.call(e,s.get(i),i,s)}):super.forEach(t,e)}set(t,e){return uf(this),(t=this.ca(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.na(e,!0,!0,this.O,!1,this.N))}fb(t){var e=this.ca(t[0],!1,!0);t=t[1],t=this.O?t===void 0?null:t:this.na(t,!1,!0,void 0,!1,this.N),super.set(e,t)}has(t){return super.has(this.ca(t,!1,!1))}get(t){t=this.ca(t,!1,!1);var e=super.get(t);if(e!==void 0){var n=this.O;return n?((n=this.na(e,!1,!0,n,this.Fa,this.N))!==e&&super.set(t,n),n):e}}[Symbol.iterator](){return this.entries()}};function ZS(t,e,n,i,s,r){return t=ip(t,i,n,r),s&&(t=rp(t)),t}function KS(t){return[t,this.get(t)]}function Cg(){return YS||(YS=new xs(Da([]),void 0,void 0,void 0,XS))}function tu(t){return Vi?t[Vi]:void 0}function Oh(t,e){for(let n in t)!isNaN(n)&&e(t,+n,t[n])}xs.prototype.toJSON=void 0;var jS,JS,QS,Tf=class{};function ew(t,e){e<100||Sa(IS,1)}function nu(t,e,n,i){var s=i!==void 0;i=!!i;var r,a=Vi;!s&&Na&&a&&(r=t[a])&&Oh(r,ew),a=[];var o=t.length;r=4294967295;var l=!1,c=!!(64&e),h=c?128&e?0:-1:void 0;if(!(1&e)){var d=o&&t[o-1];d!=null&&typeof d=="object"&&d.constructor===Object?r=--o:d=void 0,!c||128&e||s||(l=!0,r=(jS??WS)(r-h,h,t,d,void 0)+h)}e=void 0;for(var u=0;u<o;u++){let f=t[u];if(f!=null&&(f=n(f,i))!=null)if(c&&u>=r){let p=u-h;(e??(e={}))[p]=f}else a[u]=f}if(d)for(let f in d){if((o=d[f])==null||(o=n(o,i))==null)continue;let p;u=+f,c&&!Number.isNaN(u)&&(p=u+h)<r?a[p]=o:(e??(e={}))[f]=o}return e&&(l?a.push(e):a[r]=e),s&&(n=Vi)&&(t=tu(t))&&t instanceof Tf&&(a[n]=(function(f){var p=new Tf;return Oh(f,(x,g,m)=>{p[g]=Ai(m)}),p.h=f.h,p})(t)),a}function tw(t){return t[0]=el(t[0]),t[1]=el(t[1]),t}function el(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return Mf(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[We];return t.length===0&&1&e?void 0:nu(t,e,el)}if(wa(t))return r_(t);if(t instanceof Gi){if((e=t.h)==null)t="";else if(typeof e=="string")t=e;else{if(B1){for(var n="",i=0,s=e.length-10240;i<s;)n+=String.fromCharCode.apply(null,e.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?e.subarray(i):e),e=btoa(n)}else{n===void 0&&(n=0),O1(),n=F1[n],i=Array(Math.floor(e.length/3)),s=n[64]||"";let c=0,h=0;for(;c<e.length-2;c+=3){var r=e[c],a=e[c+1],o=e[c+2],l=n[r>>2];r=n[(3&r)<<4|a>>4],a=n[(15&a)<<2|o>>6],o=n[63&o],i[h++]=l+r+a+o}switch(l=0,o=s,e.length-c){case 2:o=n[(15&(l=e[c+1]))<<2]||s;case 1:e=e[c],i[h]=n[e>>2]+n[(3&e)<<4|l>>4]+o+s}e=i.join("")}t=t.h=e}return t}return t instanceof xs?t=t.size!==0?t.fa(tw):void 0:void 0}return t}function r_(t){return nu(t=t.B,0|t[We],el)}function br(t,e){return a_(t,e[0],e[1])}function a_(t,e,n,i=0){if(t==null){var s=32;n?(t=[n],s|=128):t=[],e&&(s=-16760833&s|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(s=0|t[We],yf&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(yf)throw Error("carr");Sa(PS,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&tn(t,s|i),t;if(n&&(s|=128,n!==t[0]))throw Error("mid");e:{s|=64;var r=(n=t).length;if(r){var a=r-1;let l=n[a];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((a-=e=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var o in l)(r=+o)<a&&(n[r+e]=l[o],delete l[o]);s=-16760833&s|(1023&a)<<14;break e}}if(e){if((o=Math.max(e,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&o)<<14}}}return tn(t,64|s|i),t}function nw(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var n=0|t[We];return t.length===0&&1&n?void 0:Rg(t,n,e)}if(wa(t))return Ig(t);if(t instanceof xs){if(2&(e=t.N))return t;if(!t.size)return;if(n=Da(t.fa()),t.O)for(t=0;t<n.length;t++){let i=n[t],s=i[1];s=s==null||typeof s!="object"?void 0:wa(s)?Ig(s):Array.isArray(s)?Rg(s,0|s[We],!!(32&e)):void 0,i[1]=s}return n}return t instanceof Gi?t:void 0}function Rg(t,e,n){return 2&e||(!n||4096&e||16&e?t=Oa(t,e,!1,n&&!(16&e)):(sl(t,34),4&e&&Object.freeze(t))),t}function sp(t,e,n){return t=new t.constructor(e),n&&(t.i=Ar),t.o=Ar,t}function Ig(t){var e=t.B,n=0|e[We];return Ln(t,n)?t:ap(t,e,n)?sp(t,e):Oa(e,n)}function Oa(t,e,n,i){return i??(i=!!(34&e)),t=nu(t,e,nw,i),i=32,n&&(i|=2),tn(t,e=16769217&e|i),t}function rp(t){var e=t.B,n=0|e[We];return Ln(t,n)?ap(t,e,n)?sp(t,e,!0):new t.constructor(Oa(e,n,!1)):t}function Ba(t){if(t.i!==Ar)return!1;var e=t.B;return sl(e=Oa(e,0|e[We]),2048),t.B=e,t.i=void 0,t.o=void 0,!0}function Rr(t){if(!Ba(t)&&Ln(t,0|t.B[We]))throw Error()}function qs(t,e){e===void 0&&(e=0|t[We]),32&e&&!(4096&e)&&tn(t,4096|e)}function ap(t,e,n){return!!(2&n)||!(!(32&n)||4096&n)&&(tn(e,2|n),t.i=Ar,!0)}var o_=on(0),zs={};function zt(t,e,n,i){if((e=Hi(t.B,e,void 0,i))!==null||n&&t.o!==Ar)return e}function Hi(t,e,n,i){if(e===-1)return null;var s=e+(n?0:-1),r=t.length-1;if(!(r<1+(n?0:-1))){if(s>=r){var a=t[r];if(a!=null&&typeof a=="object"&&a.constructor===Object){n=a[e];var o=!0}else{if(s!==r)return;n=a}}else n=t[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return o?a[e]=i:t[s]=i,i}return n}}function lt(t,e,n,i){Rr(t);var s=t.B;return en(s,0|s[We],e,n,i),t}function en(t,e,n,i,s){var r=n+(s?0:-1),a=t.length-1;if(a>=1+(s?0:-1)&&r>=a){let o=t[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[n]=i,e}return r<=a?(t[r]=i,e):(i!==void 0&&(n>=(a=(e??(e=0|t[We]))>>14&1023||536870912)?i!=null&&(t[a+(s?0:-1)]={[n]:i}):t[r]=i),e)}function l_(t,e){return wa(t=Hi(t.B,e))||Array.isArray(t)}function c_(t,e,n){return l_(t,e=f_(t,n)===e?e:-1)}function xr(t,e,n,i,s){var r=t.B,a=0|r[We];i=i&&i!==4?i!==1&&(t?Ln(t,a):2&a)?1:i:4,s=!!s||i===3,i===2&&Ba(t)&&(a=0|(r=t.B)[We]);var o=(t=op(r,e))===Xs?7:0|t[We],l=jf(o,a),c=!(4&l);if(c){let h=0,d=0;for(;h<t.length;h++){let u=n(t[h]);u!=null&&(t[d++]=u)}d<h&&(t.length=d),n=-513&l|4,l=n&=-1025,l&=-4097}return l!==o&&(tn(t,l),2&l&&Object.freeze(t)),h_(t,l,r,a,e,i,c,s)}function h_(t,e,n,i,s,r,a,o){var l=e,c=Ta(e);return c&&r===2&&(t=Ai(t),l=0,e=Mr(e,i),i=en(n,i,s,t),c=!1),c||(r===1||r===4&&(2&e||!(16&e)&&32&i)?((e|=!t.length||a&&!(4096&e)||32&i&&!(4096&e||16&e)?2:256)!==l&&tn(t,e),Object.freeze(t)):(o||(e|=16),e!==l&&tn(t,e))),2&e||!(4096&e||16&e)||qs(n,i),t}function op(t,e,n){return t=Hi(t,e,n),Array.isArray(t)?t:Xs}function Ta(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function u_(t){return Jh(t,!0)}function d_(t){t=Ai(t);for(let e=0;e<t.length;e++){let n=t[e]=Ai(t[e]);Array.isArray(n[1])&&(n[1]=Da(n[1]))}return Qo(t)}function ol(t,e,n,i){Rr(t),en(t=t.B,0|t[We],e,(i==="0"?Number(n)===0:n===i)?void 0:n)}function $s(t,e,n){if(2&e)throw Error();var i=Ua(e),s=op(t,n,i),r=s===Xs?7:0|s[We],a=jf(r,e);return(2&a||Ta(a)||16&a)&&(a===r||Ta(a)||tn(s,a),s=Ai(s),r=0,a=Mr(a,e),en(t,e,n,s,i)),(a&=-13)!==r&&tn(s,a),s}function f_(t,e){return cp(lp(t=t.B),t,void 0,e)}function lp(t){if(Na)return t[Wo]??(t[Wo]=new Map);if(Wo in t)return t[Wo];var e=new Map;return Object.defineProperty(t,Wo,{value:e}),e}function p_(t,e,n,i,s){var r=lp(t),a=cp(r,t,e,n,s);return a!==i&&(a&&(e=en(t,e,a,void 0,s)),r.set(n,i)),e}function cp(t,e,n,i,s){var r=t.get(i);if(r!=null)return r;r=0;for(let a=0;a<i.length;a++){let o=i[a];Hi(e,o,s)!=null&&(r!==0&&(n=en(e,n,r,void 0,s)),r=o)}return t.set(i,r),r}function hp(t,e,n){var i=0|t[We],s=Ua(i),r=Hi(t,n,s);if(wa(r)){if(!Ln(r))return Ba(r),r.B;var a=r.B}else Array.isArray(r)&&(a=r,2&i&&Da(a));if(a){let o=0|a[We];2&o&&(a=Oa(a,o))}return(a=br(a,e))!==r&&en(t,i,n,a,s),a}function iw(t,e,n,i,s){var r=!1;if(i=(function(a,o,l,c){return Hi(a,o,l,c)})(t,i,s,a=>{var o=ip(a,n,!1,e);return r=o!==a&&o!=null,o}),i!=null)return r&&!Ln(i)&&qs(t,e),i}function Et(t,e,n,i){var s=t.B,r=0|s[We];if((e=iw(s,r,e,n,i))==null)return e;if(!Ln(t,r=0|s[We])){let a=rp(e);a!==e&&(Ba(t)&&(r=0|(s=t.B)[We]),qs(s,r=en(s,r,n,e=a,i)))}return e}function m_(t,e,n,i,s,r,a,o){r=r&&r!==4?r!==1&&(t?Ln(t,n):2&n)?1:r:4,a=!!a||r===3;var l=!!o&&!(t?Ln(t,n):2&n);(r===2||l)&&t&&Ba(t)&&(n=0|(e=t.B)[We]);var c=(t=op(e,s))===Xs?7:0|t[We],h=jf(c,n);if(o=!(4&h)){var d=t,u=n;let f=!!(2&h);f&&(u|=2);let p=!f,x=!0,g=0,m=0;for(;g<d.length;g++){let S=ip(d[g],i,!1,u);if(S instanceof i){if(!f){let w=Ln(S);p&&(p=!w),x&&(x=w)}d[m++]=S}}m<g&&(d.length=m),h|=4,h=x?-4097&h:4096|h,h=p?8|h:-9&h}if(h!==c&&(tn(t,h),2&h&&Object.freeze(t)),l&&!(8&h||!t.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(Ta(h)&&(t=Ai(t),h=Mr(h,n),n=en(e,n,s,t)),i=t,l=h,c=0;c<i.length;c++)(d=i[c])!==(h=rp(d))&&(i[c]=h);l|=8,tn(t,h=l=i.length?4096|l:-4097&l)}return h_(t,h,e,n,s,r,o,a)}function Ir(t,e,n){var i=t.B;return m_(t,i,0|i[We],e,n,void 0,!1,!0)}function g_(t){return t==null&&(t=void 0),t}function Ke(t,e,n,i,s){return lt(t,n,i=g_(i),s),i&&!Ln(i)&&qs(t.B),t}function wi(t,e,n,i){e:{var s=i=g_(i);Rr(t);let r=t.B,a=0|r[We];if(s==null){let o=lp(r);if(cp(o,r,a,n)!==e)break e;o.set(n,0)}else a=p_(r,a,n,e);en(r,a,e,s)}return i&&!Ln(i)&&qs(t.B),t}function Ef(t,e,n){Rr(t);var i=t.B,s=0|i[We];if(n==null)en(i,s,e);else{var r=n===Xs?7:0|n[We],a=r,o=Ta(r),l=o||Object.isFrozen(n),c=!0,h=!0;for(let u=0;u<n.length;u++){var d=n[u];o||(d=Ln(d),c&&(c=!d),h&&(h=d))}o||(r=c?13:5,r=h?-4097&r:4096|r),l&&r===a||(n=Ai(n),a=0,r=Mr(r,s)),r!==a&&tn(n,r),s=en(i,s,e,n),2&r||!(4096&r||16&r)||qs(i,s)}return t}function Mr(t,e){return-273&(2&e?2|t:-3&t)}function tl(t,e,n,i){Rr(t);var s=t.B;t=m_(t,s,0|s[We],n,e,2,!0),i=i??new n,t.push(i),e=n=t===Xs?7:0|t[We],(i=Ln(i))?(n&=-9,t.length===1&&(n&=-4097)):n|=4096,n!==e&&tn(t,n),i||qs(s)}function di(t,e,n){return Cr(zt(t,e,n))}function Pn(t,e){return zt(t,e,void 0,Jn)??0}function Cf(t,e,n,i){return Et(t,e,n=f_(t,i)===n?n:-1,void 0)}function Rf(t,e){ol(t,3,e==null?e:Dh(e),!1)}function Wi(t,e,n){if(n!=null){if(typeof n!="number"||!al(n))throw Jo("int32");n|=0}lt(t,e,n)}function df(t,e,n){return lt(t,e,n==null?n:Q1(n))}function wh(t,e,n){return lt(t,e,n==null?n:(function(i){if(!Fa(i))throw Jo("uint64");switch(typeof i){case"string":var s=Hs(Number(i));return Ti(s)&&s>=0?i=on(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),i=Tr()?on(wf(64,BigInt(i))):on(t_(i))),i;case"bigint":return on(wf(64,i));default:return i>=0&&Ti(i)||((i=Hs(i))>=0&&Ti(i)?i=String(i):(Er(i),i=Aa(wt,Lt))),on(i)}})(n))}function Je(t,e,n){lt(t,e,n==null?n:j1(n))}function _a(t,e,n){ol(t,e,n==null?n:j1(n),0)}function Qn(t,e,n){ol(t,e,ps(n),"")}function Bh(t,e,n){{Rr(t);let a=t.B,o=0|a[We];if(n==null)en(a,o,e);else{var i=t=n===Xs?7:0|n[We],s=Ta(t),r=s||Object.isFrozen(n);for(s||(t=0),r||(n=Ai(n),i=0,t=Mr(t,o),r=!1),t|=5,t|=(4&t?512&t?512:1024&t?1024:0:void 0)??1024,s=0;s<n.length;s++){let l=n[s],c=s_(l);Object.is(l,c)||(r&&(n=Ai(n),i=0,t=Mr(t,o),r=!1),n[s]=c)}t!==i&&(r&&(n=Ai(n),t=Mr(t,o)),tn(n,t)),en(a,o,e,n)}}}function iu(t,e,n){Rr(t),xr(t,e,yn,2,!0).push(s_(n))}var ma=class{constructor(t,e,n){if(this.buffer=t,n&&!e)throw Error();this.h=e}};function su(t,e){if(typeof t=="string")return new ma(k1(t),e);if(Array.isArray(t))return new ma(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new ma(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new ma(t,!1);if(t.constructor===Gi)return e=Kf(t)||new Uint8Array(0),new ma(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new ma(t,!1);throw Error()}function up(t,e){var n=0,i=0,s=0,r=t.i,a=t.h;do{var o=r[a++];n|=(127&o)<<s,s+=7}while(s<32&&128&o);if(s>32)for(i|=(127&o)>>4,s=3;s<32&&128&o;s+=7)i|=(127&(o=r[a++]))<<s;if(Sr(t,a),!(128&o))return e(n>>>0,i>>>0);throw Error()}function dp(t){for(var e=0,n=t.h,i=n+10,s=t.i;n<i;){let r=s[n++];if(e|=r,!(128&r))return Sr(t,n),!!(127&e)}throw Error()}function vs(t){var e=t.i,n=t.h,i=e[n++],s=127&i;if(128&i&&(s|=(127&(i=e[n++]))<<7,128&i&&(s|=(127&(i=e[n++]))<<14,128&i&&(s|=(127&(i=e[n++]))<<21,128&i&&(s|=(i=e[n++])<<28,128&i&&128&e[n++]&&128&e[n++]&&128&e[n++]&&128&e[n++]&&128&e[n++])))))throw Error();return Sr(t,n),s}function Xi(t){return vs(t)>>>0}function kh(t){return up(t,K1)}function If(t){var e=t.i,n=t.h,i=e[n],s=e[n+1],r=e[n+2];return e=e[n+3],Sr(t,t.h+4),(i|s<<8|r<<16|e<<24)>>>0}function zh(t){var e=If(t);t=2*(e>>31)+1;var n=e>>>23&255;return e&=8388607,n==255?e?NaN:t*(1/0):n==0?1401298464324817e-60*t*e:t*Math.pow(2,n-150)*(e+8388608)}function sw(t){return vs(t)}function Sr(t,e){if(t.h=e,e>t.l)throw Error()}function __(t,e){if(e<0)throw Error();var n=t.h;if((e=n+e)>t.l)throw Error();return t.h=e,n}function x_(t,e){if(e==0)return wr();var n=__(t,e);return t.ga&&t.u?n=t.i.subarray(n,n+e):(t=t.i,n=n===(e=n+e)?new Uint8Array(0):BS?t.slice(n,e):new Uint8Array(t.subarray(n,e))),n.length==0?wr():new Gi(n,Ma)}var rw=class{constructor(t,e,n,i){this.i=null,this.u=!1,this.h=this.l=this.o=0,this.init(t,e,n,i)}init(t,e,n,{ga:i=!1,ma:s=!1}={}){this.ga=i,this.ma=s,t&&(t=su(t,this.ma),this.i=t.buffer,this.u=t.h,this.o=e||0,this.l=n!==void 0?this.o+n:this.i.length,this.h=this.o)}clear(){this.i=null,this.u=!1,this.h=this.l=this.o=0,this.ga=!1}},Pg=[],Ea=0;function v_(t,e,n,i){if(Gh.length){let s=Gh.pop();return s.A(i),s.h.init(t,e,n,i),s}return new aw(t,e,n,i)}function y_(t){t.h.clear(),t.l=-1,t.i=-1,Gh.length<100&&Gh.push(t)}function b_(t){var e=t.h;if(e.h==e.l)return!1;t.o=t.h.h;var n=Xi(t.h);if(e=n>>>3,!((n&=7)>=0&&n<=5)||e<1)throw Error();return t.l=e,t.i=n,!0}function Ah(t){try{switch(t.i){case 0:t.i!=0?Ah(t):dp(t.h);break;case 1:var e=t.h;Sr(e,e.h+8);break;case 2:if(t.i!=2)Ah(t);else{var n=Xi(t.h),i=t.h;Sr(i,i.h+n)}break;case 5:var s=t.h;Sr(s,s.h+4);break;case 3:M_();let r=t.l;try{for(;;){if(!b_(t))throw Error();if(t.i==4){if(t.l!=r)throw Error();break}Ah(t)}}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{Ea>0&&Ea--}break;default:throw Error()}}catch(r){throw r instanceof RangeError?new SyntaxError:r}}function M_(){if(Ea>=100)throw new SyntaxError;Ea++}function ll(t,e,n){var i=t.h.l,s=Xi(t.h),r=(s=t.h.h+s)-i;if(r<=0&&(t.h.l=s,n(e,t,void 0,void 0,void 0),r=s-t.h.h),r)throw Error();return t.h.h=s,t.h.l=i,e}function fp(t){var e=Xi(t.h),n=__(t=t.h,e);if(t=t.i,yS){var i,s=t;(i=cf)||(i=cf=new TextDecoder("utf-8",{fatal:!0})),e=n+e,s=n===0&&e===s.length?s:s.subarray(n,e);try{var r=i.decode(s)}catch(o){if(xh===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),xh=!0}catch{xh=!1}}throw!xh&&(cf=void 0),o}}else{e=(r=n)+e,n=[];let o,l=null;for(;r<e;){var a=t[r++];a<128?n.push(a):a<224?r>=e?mr():(o=t[r++],a<194||(192&o)!=128?(r--,mr()):n.push((31&a)<<6|63&o)):a<240?r>=e-1?mr():(o=t[r++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=t[r++]))!=128?(r--,mr()):n.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?r>=e-2?mr():(o=t[r++],(192&o)!=128||o-144+(a<<28)>>30||(192&(i=t[r++]))!=128||(192&(s=t[r++]))!=128?(r--,mr()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&s,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):mr(),n.length>=8192&&(l=xg(l,n),n.length=0)}r=xg(l,n)}return r}function pp(t){var e=Xi(t.h);return x_(t.h,e)}function cl(t,e,n){var i=Xi(t.h);for(i=t.h.h+i;t.h.h<i;)n.push(e(t.h))}var aw=class{constructor(t,e,n,i){if(Pg.length){let s=Pg.pop();s.init(t,e,n,i),t=s}else t=new rw(t,e,n,i);this.h=t,this.o=this.h.h,this.i=this.l=-1,this.A(i)}A({ra:t=!1}={}){this.ra=t}},Gh=[];function ow(t){return new Vh(4294967295&t,Math.floor(t/4294967296))}function Lg(t){return t?/^\d+$/.test(t)?(rl(t),new Vh(wt,Lt)):null:lw||(lw=new Vh(0,0))}var lw,Vh=class{constructor(t,e){this.i=t>>>0,this.h=e>>>0}};function cw(t){return new Hh(4294967295&t,Math.floor(t/4294967296))}function S_(t){return t?/^-?\d+$/.test(t)?(rl(t),new Hh(wt,Lt)):null:hw||(hw=new Hh(0,0))}var hw,Ng,Dg,Ug,ff,Fg,Xo,bh,Hh=class{constructor(t,e){this.i=t>>>0,this.h=e>>>0}};function w_(t,e,n){return typeof BigInt64Array<"u"?(Xo||(Xo=new BigInt64Array(1),bh=new Uint32Array(Xo.buffer),Xo[0]=BigInt(1),Fg=bh[0]===1),Xo[0]=t,new e(bh[t=Fg?0:1],bh[1-t])):(ff||(Ng=BigInt(Number.MIN_SAFE_INTEGER),Dg=BigInt(Number.MAX_SAFE_INTEGER),Ug=BigInt(4294967295),ff=BigInt(32)),t>=Ng&&t<=Dg?n(Number(t)):(t=BigInt.asUintN(64,t),new e(Number(t&Ug),Number(t>>ff))))}function _s(t,e,n){for(;n>0||e>127;)t.h.push(127&e|128),e=(e>>>7|n<<25)>>>0,n>>>=7;t.h.push(e)}function ka(t,e){for(;e>127;)t.h.push(127&e|128),e>>>=7;t.h.push(e)}function hl(t,e){if(e>=0)ka(t,e);else{for(let n=0;n<9;n++)t.h.push(127&e|128),e>>=7;t.h.push(1)}}function uw(t,e){rl(e),(function(n){var i=Lt>>31;n(wt<<1^i,(Lt<<1|wt>>>31)^i)})((n,i)=>{_s(t,n>>>0,i>>>0)})}function nl(t,e){t.h.push(e>>>0&255),t.h.push(e>>>8&255),t.h.push(e>>>16&255),t.h.push(e>>>24&255)}var dw=class{constructor(){this.h=[]}length(){return this.h.length}end(){var t=this.h;return this.h=[],t}};function Ca(t,e){e.length!==0&&(t.l.push(e),t.i+=e.length)}function Dn(t,e,n){ka(t.h,8*e+n)}function mp(t,e){return Dn(t,e,2),e=t.h.end(),Ca(t,e),e.push(t.i),e}function gp(t,e){var n=e.pop();for(n=t.i+t.h.length()-n;n>127;)e.push(127&n|128),n>>>=7,t.i++;e.push(n),t.i++}function A_(t,e,n){if(n!=null)switch(Dn(t,e,0),typeof n){case"number":t=t.h,Er(n),_s(t,wt,Lt);break;case"bigint":n=w_(n,Hh,cw),_s(t.h,n.i,n.h);break;default:n=S_(n),_s(t.h,n.i,n.h)}}function ul(t,e,n){Dn(t,e,2),ka(t.h,n.length),Ca(t,t.h.end()),Ca(t,n)}function Wh(t,e,n,i){n!=null&&(e=mp(t,e),i(n,t),gp(t,e))}var fw=class{constructor(){this.l=[],this.i=0,this.h=new dw}};function T_(t){typeof t=="string"&&S_(t)}function fi(){var t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}var _p=fi(),E_=fi(),xp=fi(),ru=fi(),vp=fi(),au=fi(),pw=fi(),mw=fi(),ou=fi(),gw=fi(),lu=fi(),yp=fi();function qi(t,e,n){var i=t.B;Vi&&Vi in i&&(i=i[Vi])&&delete i[e.h],e.i?e.u(t,e.i,e.h,n,e.l):e.u(t,e.h,n,e.l)}var Fe=class{constructor(t,e){this.B=a_(t,e,void 0,2048)}toJSON(){return r_(this)}u(){var t=aA,e=this.B,n=t.h,i=Vi;return Na&&i&&e[i]?.[n]!=null&&Sa(RS,3),t.i?t.o(this,t.i,t.h,t.l):t.o(this,t.h,t.defaultValue,t.l)}clone(){var t=this.B,e=0|t[We];return ap(this,t,e)?sp(this,t,!0):new this.constructor(Oa(t,e,!1))}};Fe.prototype[V1]=X1,Fe.prototype.toString=function(){return this.B.toString()};var za=class{constructor(t,e,n){this.h=t,this.i=e,t=_p,this.l=!!t&&n===t||!1}};function cu(t,e){return new za(t,e,_p)}function C_(t,e,n,i,s){Wh(t,n,L_(e,i),s)}var R_,I_,_w=cu(function(t,e,n,i,s){return t.i===2&&(ll(t,hp(e,i,n),s),!0)},C_),xw=cu(function(t,e,n,i,s){return t.i===2&&(ll(t,hp(e,i,n),s),!0)},C_),hu=Symbol(),uu=Symbol(),Pf=Symbol(),Og=Symbol(),Bg=Symbol();function Pr(t,e,n,i){var s=i[t];if(s)return s;(s={}).Ea=i,s.da=(function(d){switch(typeof d){case"boolean":return JS||(JS=[0,void 0,!0]);case"number":return d>0?void 0:d===0?QS||(QS=[0,void 0]):[-d,void 0];case"string":return[0,d];case"object":return d}})(i[0]);var r=i[1],a=1;r&&r.constructor===Object&&(s.ja=r,typeof(r=i[++a])=="function"&&r.length>0&&(s.wa=!0,R_??(R_=r),I_??(I_=i[a+1]),r=i[a+=2]));for(var o={};r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)o[r[l]]=r;r=i[++a]}for(l=1;r!==void 0;){let d;typeof r=="number"&&(l+=r,r=i[++a]);var c=void 0;if(r instanceof za?d=r:(d=_w,a--),d?.l){r=i[++a],c=i;var h=a;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++a])=="number"&&r<0&&(h-=r,r=i[++a]);l<h;l++){let u=o[l];c?n(s,l,d,c,u):e(s,l,d,u)}}return i[t]=s}function P_(t){return Array.isArray(t)?t[0]instanceof za?t:[xw,t]:[t,void 0]}function L_(t,e){return t instanceof Fe?t.B:Array.isArray(t)?br(t,e):void 0}function bp(t,e,n,i){var s=n.h;t[e]=i?(r,a,o)=>s(r,a,o,i):s}function Mp(t,e,n,i,s){var r,a,o=n.h;t[e]=(l,c,h)=>o(l,c,h,a||(a=Pr(uu,bp,Mp,i).da),r||(r=Sp(i)),s)}function Sp(t){var e=t[Pf];if(e!=null)return e;var n=Pr(uu,bp,Mp,t);return e=n.wa?(i,s)=>R_(i,s,n):(i,s)=>{e:{M_();try{for(;b_(s)&&s.i!=4;){let u=s.l,f=n[u];if(f==null){let p=n.ja;if(p){let x=p[u];if(x){let g=yw(x);g!=null&&(f=n[u]=g)}}}if(f==null||!f(s,i,u)){var r=s;let p=r.o;if(Ah(r),r.ra)var a=void 0;else{let x=r.h.h-p;r.h.h=p,a=x_(r.h,x)}r=void 0;var o=i,l=u,c=a;c&&((r=o[Vi]??(o[Vi]=new Tf))[l]??(r[l]=[])).push(c)}}let d=tu(i);d&&(d.h=n.Ea[Bg]);var h=!0;break e}catch(d){throw d instanceof RangeError?new SyntaxError:d}finally{Ea>0&&Ea--}h=void 0}return h},t[Pf]=e,t[Bg]=vw.bind(t),e}function vw(t,e,n,i){var s=this[uu],r=this[Pf],a=br(void 0,s.da),o=tu(t);if(o){var l=!1,c=s.ja;if(c){if(s=(h,d,u)=>{if(u.length!==0)if(c[d])for(let f of u){h=v_(f);try{l=!0,r(a,h)}finally{y_(h)}}else i?.(t,d,u)},e==null)Oh(o,s);else if(o!=null){let h=o[e];h&&s(o,e,h)}if(l){let h=0|t[We];if(2&h&&2048&h&&!n?.lb)throw Error();let d=Ua(h),u=(f,p)=>{if(Hi(t,f,d)!=null){if(n?.kb===1)return;throw Error()}p!=null&&(h=en(t,h,f,p,d)),delete o[f]};e==null?q1(a,0|a[We],(f,p)=>{u(f,p)}):u(e,Hi(a,e,d))}}}}function yw(t){var e=(t=P_(t))[0].h;if(t=t[1]){let n=Sp(t),i=Pr(uu,bp,Mp,t).da;return(s,r,a)=>e(s,r,a,i,n)}return e}function du(t,e,n){t[e]=n.i}function fu(t,e,n,i){var s,r,a=n.i;t[e]=(o,l,c)=>a(o,l,c,r||(r=Pr(hu,du,fu,i).da),s||(s=N_(i)))}function N_(t){var e=t[Og];if(!e){let n=Pr(hu,du,fu,t);e=(i,s)=>D_(i,s,n),t[Og]=e}return e}function D_(t,e,n){q1(t,0|t[We],(i,s)=>{if(s!=null){var r=(function(a,o){var l=a[o];if(l)return l;if((l=a.ja)&&(l=l[o])){var c=(l=P_(l))[0].i;if(l=l[1]){let h=N_(l),d=Pr(hu,du,fu,l).da;l=a.wa?I_(d,h):(u,f,p)=>c(u,f,p,d,h)}else l=c;return a[o]=l}})(n,i);r?r(e,s,i):i<500||Sa(bf,3)}}),(t=tu(t))&&Oh(t,(i,s,r)=>{for(Ca(e,e.h.end()),i=0;i<r.length;i++)Ca(e,Kf(r[i])||new Uint8Array(0))})}var bw=on(0);function bs(t,e,n){if(Array.isArray(e)){var i=0|e[We];if(4&i)return e;for(var s=0,r=0;s<e.length;s++){let a=t(e[s]);a!=null&&(e[r++]=a)}return r<s&&(e.length=r),t=1|i,n&&(t=-1537&t|4),t!==i&&tn(e,t),n&&2&t&&Object.freeze(e),e}}var U_=(t,e)=>{var n=new fw;D_(t.B,n,Pr(hu,du,fu,e)),Ca(n,n.h.end()),t=new Uint8Array(n.i);var i=(e=n.l).length,s=0;for(let r=0;r<i;r++){let a=e[r];t.set(a,s),s+=a.length}return n.l=[t],t};function Kt(t,e,n){return new za(t,e,n)}function Ms(t,e,n){return new za(t,e,n)}function cn(t,e,n){en(t,0|t[We],e,n,Ua(0|t[We]))}var Mw=cu(function(t,e,n,i,s){if(t.i!==2)return!1;if(t=Ai(t=ll(t,br([void 0,void 0],i),s)),s=Ua(i=0|e[We]),2&i)throw Error();var r=Hi(e,n,s);if(r instanceof xs)2&r.N?((r=r.fa()).push(t),en(e,i,n,r,s)):r.fb(t);else if(Array.isArray(r)){var a=0|r[We];8192&a||tn(r,a|=8192),2&a&&en(e,i,n,r=d_(r),s),r.push(t)}else en(e,i,n,Qo([t]),s);return!0},function(t,e,n,i,s){if(e instanceof xs)e.forEach((r,a)=>{Wh(t,n,br([a,r],i),s)});else if(Array.isArray(e)){for(let r=0;r<e.length;r++){let a=e[r];Array.isArray(a)&&Wh(t,n,br(a,i),s)}Qo(e)}});function F_(t,e,n){(e=Jn(e))!=null&&(Dn(t,n,5),t=t.h,Jf(e),nl(t,wt))}function wp(t,e,n){(e=np(e))!=null&&(T_(e),A_(t,n,e))}function O_(t,e,n){(e=Cr(e))!=null&&e!=null&&(Dn(t,n,0),hl(t.h,e))}function B_(t,e,n){(e=e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0)!=null&&(Dn(t,n,0),t.h.h.push(e?1:0))}function k_(t,e,n){(e=yn(e))!=null&&ul(t,n,U1(e))}function z_(t,e,n,i,s){Wh(t,n,L_(e,i),s)}function Ap(t,e,n){(e=i_(e))!=null&&ul(t,n,su(e,!0).buffer)}function G_(t,e,n){(e=J1(e))!=null&&e!=null&&(Dn(t,n,0),ka(t.h,e))}function V_(t,e,n){(e=Cr(e))!=null&&(e=parseInt(e,10),Dn(t,n,0),hl(t.h,e))}function H_(t,e,n){return(t.i===5||t.i===2)&&(e=$s(e,0|e[We],n),t.i==2?cl(t,zh,e):e.push(zh(t.h)),!0)}function W_(t,e,n){return t.i===0&&(cn(e,n,kh(t.h)),!0)}function X_(t,e,n){return(t.i===0||t.i===2)&&(e=$s(e,0|e[We],n),t.i==2?cl(t,vs,e):e.push(vs(t.h)),!0)}function q_(t,e,n){return t.i===2&&(cn(e,n,(t=pp(t))===wr()?void 0:t),!0)}var kg=Kt(function(t,e,n){if(t.i!==1)return!1;var i=t.h;t=If(i);var s=If(i);i=2*(s>>31)+1;var r=s>>>20&2047;return t=4294967296*(1048575&s)+t,cn(e,n,r==2047?t?NaN:i*(1/0):r==0?5e-324*i*t:i*Math.pow(2,r-1075)*(t+4503599627370496)),!0},function(t,e,n){(e=Jn(e))!=null&&(Dn(t,n,1),t=t.h,(n=Y1||(Y1=new DataView(new ArrayBuffer(8)))).setFloat64(0,+e,!0),wt=n.getUint32(0,!0),Lt=n.getUint32(4,!0),nl(t,wt),nl(t,Lt))},gw),$t=Kt(function(t,e,n){return t.i===5&&(cn(e,n,zh(t.h)),!0)},F_,ou),Sw=Ms(H_,function(t,e,n){if((e=bs(Jn,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(Dn(i,s,5),i=i.h,Jf(r),nl(i,wt))}},ou),Tp=Ms(H_,function(t,e,n){if((e=bs(Jn,e,!0))!=null&&e.length){Dn(t,n,2),ka(t.h,4*e.length);for(let i=0;i<e.length;i++)n=t.h,Jf(e[i]),nl(n,wt)}},ou),$_=Kt(function(t,e,n){return t.i===5&&(cn(e,n,(t=zh(t.h))===0?void 0:t),!0)},F_,ou),qo=Kt(function(t,e,n){return W_(t,e,n)},wp,au),Ot=Kt(function(t,e,n){return W_(t,e,n)},wp,au),ww=Ms(function(t,e,n){return t.i!==0&&t.i!==2?t=!1:(e=$s(e,0|e[We],n),t.i==2?cl(t,kh,e):e.push(kh(t.h)),t=!0),t},function(t,e,n){if((e=bs(np,e,!1))!=null)for(let i=0;i<e.length;i++)A_(t,n,e[i])},au),Th=Kt(function(t,e,n){return t.i!==0?e=!1:(cn(e,n,(t=kh(t.h))===bw?void 0:t),e=!0),e},wp,au),Xh=Kt(function(t,e,n){return t.i!==0?t=!1:(cn(e,n,up(t.h,kS)),t=!0),t},function(t,e,n){if((e=VS(e))!=null&&(typeof e=="string"&&Lg(e),e!=null))switch(Dn(t,n,0),typeof e){case"number":t=t.h,Er(e),_s(t,wt,Lt);break;case"bigint":n=w_(e,Vh,ow),_s(t.h,n.i,n.h);break;default:n=Lg(e),_s(t.h,n.i,n.h)}},pw),dt=Kt(function(t,e,n){return t.i===0&&(cn(e,n,vs(t.h)),!0)},O_,ru),zg=Ms(X_,function(t,e,n){if((e=bs(Cr,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(Dn(i,s,0),hl(i.h,r))}},ru),Ga=Ms(X_,function(t,e,n){if((e=bs(Cr,e,!0))!=null&&e.length){n=mp(t,n);for(let i=0;i<e.length;i++)hl(t.h,e[i]);gp(t,n)}},ru),vr=Kt(function(t,e,n){return t.i===0&&(cn(e,n,(t=vs(t.h))===0?void 0:t),!0)},O_,ru),nt=Kt(function(t,e,n){return t.i===0&&(cn(e,n,dp(t.h)),!0)},B_,E_),Vs=Kt(function(t,e,n){return t.i===0&&(cn(e,n,(t=dp(t.h))===!1?void 0:t),!0)},B_,E_),an=Ms(function(t,e,n){return t.i===2&&(t=fp(t),$s(e,0|e[We],n).push(t),!0)},function(t,e,n){if((e=bs(yn,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&ul(i,s,U1(r))}},xp),ds=Kt(function(t,e,n){return t.i===2&&(cn(e,n,(t=fp(t))===""?void 0:t),!0)},k_,xp),Ae=Kt(function(t,e,n){return t.i===2&&(cn(e,n,fp(t)),!0)},k_,xp),Ut=(function(t,e,n=_p){return new za(t,e,n)})(function(t,e,n,i,s){return t.i===2&&(i=br(void 0,i),$s(e,0|e[We],n).push(i),ll(t,i,s),!0)},function(t,e,n,i,s){if(Array.isArray(e)){for(let r=0;r<e.length;r++)z_(t,e[r],n,i,s);1&(t=0|e[We])||tn(e,1|t)}}),yt=cu(function(t,e,n,i,s,r){if(t.i!==2)return!1;var a=0|e[We];return p_(e,a,r,n,Ua(a)),ll(t,e=hp(e,i,n),s),!0},z_),xa=Kt(function(t,e,n){return t.i===2&&(cn(e,n,pp(t)),!0)},Ap,lu),Y_=Ms(function(t,e,n){return t.i===2&&(t=pp(t),$s(e,0|e[We],n).push(t),!0)},function(t,e,n){if((e=bs(i_,e,!1))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&ul(i,s,su(r,!0).buffer)}},lu),Z_=Kt(function(t,e,n){return t.i===0&&(cn(e,n,Xi(t.h)),!0)},G_,vp),Aw=Ms(function(t,e,n){return(t.i===0||t.i===2)&&(e=$s(e,0|e[We],n),t.i==2?cl(t,Xi,e):e.push(Xi(t.h)),!0)},function(t,e,n){if((e=bs(J1,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(Dn(i,s,0),ka(i.h,r))}},vp),Tw=Kt(function(t,e,n){return t.i===0&&(cn(e,n,(t=Xi(t.h))===0?void 0:t),!0)},G_,vp),He=Kt(function(t,e,n){return t.i===0&&(cn(e,n,vs(t.h)),!0)},V_,yp),Eh=Kt(function(t,e,n){return t.i===0&&(cn(e,n,(t=vs(t.h))===0?void 0:t),!0)},V_,yp),Ew=Kt(function(t,e,n){return t.i!==0?t=!1:(cn(e,n,(function(i){return up(i,(s,r)=>{var a=-(1&s);return K1(s=(s>>>1|r<<31)^a,r>>>1^a)})})(t.h)),t=!0),t},function(t,e,n){if((e=np(e))!=null&&(T_(e),e!=null))switch(Dn(t,n,0),typeof e){case"number":t=t.h,e=(n=e)<0,Sf(n=2*Math.abs(n)),n=wt;let i=Lt;e&&(n==0?i==0?i=n=4294967295:(i--,n=4294967295):n--),_s(t,wt=n,Lt=i);break;case"bigint":t=t.h,e=e<<BigInt(1)^e>>BigInt(63),wt=Number(BigInt.asUintN(32,e)),Lt=Number(BigInt.asUintN(32,e>>BigInt(32))),_s(t,wt,Lt);break;default:uw(t.h,e)}},mw),Lf=class{constructor(e,n){var i=ti;this.h=e,this.i=n,this.o=Et,this.u=Ke,this.defaultValue=void 0,this.l=i.ib!=null?$1:void 0}register(){jh(this)}};function $i(t,e){return new Lf(t,e)}function Ys(t,e){return(n,i)=>{e:{let r={ma:!0};i&&Object.assign(r,i),n=v_(n,void 0,void 0,r);try{let a=new t,o=a.B;Sp(e)(o,n);var s=a;break e}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{y_(n)}s=void 0}return s}}function Ep(t){return e=>U_(e,t)}function dl(t){return function(){return U_(this,t)}}var Cw=[0,xa,Y_,nt,Ae],Rw=[0,ds,[0,Eh,[0,Th,vr],Eh,-1,[0,He],Eh,-1],Kt(q_,Ap,lu)],pf,Gg=class extends Fe{constructor(t){super(t)}},Vg=[0,ds,Kt(q_,function(t,e,n){if(e!=null){if(e instanceof Fe){let i=e.mb;return void(i?(e=i(e),e!=null&&ul(t,n,su(e,!0).buffer)):Sa(bf,3))}if(Array.isArray(e))return void Sa(bf,3)}Ap(t,e,n)},lu)],Iw=[0,1,[0,12,dt,10,nt],[0,7,[0,dt,-1]]],Hg=globalThis.trustedTypes,Pw=class{constructor(t){this.h=t}toString(){return this.h+""}};function Wg(t){var e;return pf===void 0&&(pf=(function(){var n=null;if(!Hg)return n;try{let i=s=>s;n=Hg.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),t=(e=pf)?e.createScriptURL(t):t,new Pw(t)}function gr(t,...e){if(e.length===0)return Wg(t[0]);var n=t[0];for(let i=0;i<e.length;i++)n+=encodeURIComponent(e[i])+t[i+1];return Wg(n)}var K_=[0,dt,He,nt,-1,Ga,He,-1,nt,-1],j_=[0,He,-1,nt],J_=class extends Fe{constructor(t){super(t)}},Q_=[0,nt,Ae,nt,He,-1,Ms(function(t,e,n){return(t.i===0||t.i===2)&&(e=$s(e,0|e[We],n),t.i==2?cl(t,sw,e):e.push(vs(t.h)),!0)},function(t,e,n){if((e=bs(Cr,e,!0))!=null&&e.length){n=mp(t,n);for(let i=0;i<e.length;i++)hl(t.h,e[i]);gp(t,n)}},yp),Ae,-1,[0,nt,-1],He,nt,-1,j_],Lw=class extends Fe{constructor(t){super(t)}},Nw=class extends Fe{constructor(t){super(t)}},ex=class extends Fe{constructor(t){super(t)}h(){return l_(this,9)}},tx=[0,3,nt,-1,2,[0,[2],dt,yt,[0,Z_]],[0,He,nt,He,nt,He,4,[0,nt,Ae,-1,nt,dt,-1,nt],He,nt,-4,He,an,nt,an,nt,-1,dt,nt,-3,[0,nt,dt],[0,Ae,dt,-1],[0,nt],[0,nt,-1],[0,nt,dt,-1]],[0,[3,4],Ae,-1,yt,[0,dt],yt,[0,He,-2]],[0],Ae,nt],nx=[0,Ae,-2],Xg=class extends Fe{constructor(t){super(t)}},ix=[0],Dw=class extends Fe{constructor(t){super(t)}},sx=[0,dt,nt,1,nt,-4],ti=class extends Fe{constructor(t){super(t,2)}},ln={};ln[336783863]=[0,Ae,nt,-1,dt,[0,[1,2,3,4,5,6,7,8,9],yt,ix,yt,Q_,yt,nx,yt,sx,yt,K_,yt,[0,Ae,-2],yt,[0,Ae,He],yt,tx,yt,j_],[0,Ae],nt,[0,[1,3],[2,4],yt,[0,Ga],-1,yt,[0,an],-1,Ut,[0,Ae,-1]],Ae];var qg=[0,Th,-1,Vs,-3,Th,Ga,ds,vr,Th,-1,Vs,vr,Vs,-2,ds];function Gt(t,e){iu(t,3,e)}function bt(t,e){iu(t,4,e)}var zn=class extends Fe{constructor(t){super(t,500)}A(t){return Ke(this,0,7,t)}},jo=[-1,{}],$g=[0,Ae,1,jo],Yg=[0,Ae,an,jo];function pi(t,e){tl(t,1,zn,e)}function Xt(t,e){iu(t,10,e)}function Rt(t,e){iu(t,15,e)}var ni=class extends Fe{constructor(t){super(t,500)}A(t){return Ke(this,0,1001,t)}},rx=[-500,Ut,[-500,ds,-1,an,-3,[-2,ln,nt],Ut,Vg,vr,-1,$g,Yg,Ut,[0,ds,Vs],ds,qg,vr,an,987,an],4,Ut,[-500,Ae,-1,[-1,{}],998,Ae],Ut,[-500,Ae,an,-1,[-2,{},nt],997,an,-1],vr,Ut,[-500,Ae,an,jo,998,an],an,vr,$g,Yg,Ut,[0,ds,-1,jo],an,-2,qg,ds,-1,Vs,[0,Vs,Tw],978,jo,Ut,Vg];ni.prototype.h=dl(rx);var Uw=Ys(ni,rx),Fw=class extends Fe{constructor(t){super(t)}},ax=class extends Fe{constructor(t){super(t)}h(){return Ir(this,Fw,1)}},ox=[0,Ut,[0,dt,$t,Ae,-1]],pu=Ys(ax,ox),Ow=class extends Fe{constructor(t){super(t)}},Bw=class extends Fe{constructor(t){super(t)}},mf=class extends Fe{constructor(t){super(t)}l(){return Et(this,Ow,2)}h(){return Ir(this,Bw,5)}},lx=Ys(class extends Fe{constructor(t){super(t)}},[0,an,Ga,Tp,[0,He,[0,dt,-3],[0,$t,-3],[0,dt,-1,[0,Ut,[0,dt,-2]]],Ut,[0,$t,-1,Ae,$t]],Ae,-1,Ot,Ut,[0,dt,$t],an,Ot]),kw=class extends Fe{constructor(t){super(t)}},va=Ys(class extends Fe{constructor(t){super(t)}},[0,Ut,[0,$t,-4]]),zw=class extends Fe{constructor(t){super(t)}},fl=Ys(class extends Fe{constructor(t){super(t)}},[0,Ut,[0,$t,-4]]),Gw=class extends Fe{constructor(t){super(t)}},Vw=[0,dt,-1,Tp,He],cx=class extends Fe{constructor(t){super(t)}};cx.prototype.h=dl([0,$t,-4,Ot]);var Hw=class extends Fe{constructor(t){super(t)}},Ww=Ys(class extends Fe{constructor(t){super(t)}},[0,Ut,[0,1,dt,Ae,ox],Ot]),Xw=class extends Fe{constructor(t){super(t)}},qw=class extends Fe{constructor(t){super(t)}h(){var t=zt(this,1,void 0,u_);return t??wr()}},$w=class extends Fe{constructor(t){super(t)}},Ch=[1,2],Yw=Ys(class extends Fe{constructor(t){super(t)}},[0,Ut,[0,Ch,yt,[0,Tp],yt,[0,xa],dt,Ae],Ot]),Cp=class extends Fe{constructor(t){super(t)}},hx=[0,Ae,dt,$t,an,-1],Zg=class extends Fe{constructor(t){super(t)}},Zw=[0,nt,-1],qh=class extends Fe{constructor(t){super(t)}h(){return c_(this,2,ms)}l(){return Cf(this,ex,6,ms)}},ms=[1,2,3,4,5,6],$h=class extends Fe{constructor(t){super(t)}h(){return zt(this,1,void 0,u_)!=null}l(){return yn(zt(this,2))!=null}},qt=class extends Fe{constructor(t){super(t)}},ux=[0,xa,Ae,[0,dt,Ot,-1],[0,Xh,Ot]],Zt=[0,ux,nt,[0,ms,yt,sx,yt,Q_,yt,K_,yt,ix,yt,nx,yt,tx],He],Kw=Ep(Zt),mu=class extends Fe{constructor(t){super(t)}},Rp=[0,Zt,$t,-1,dt],jw=$i(502141897,mu);ln[502141897]=Rp;var Jw=Ys(class extends Fe{constructor(t){super(t)}},[0,[0,He,-1,Sw,Aw],Vw]),dx=class extends Fe{constructor(t){super(t)}},fx=class extends Fe{constructor(t){super(t)}},Nf=[0,Zt,$t,[0,Zt],nt],Qw=$i(508968150,fx);ln[508968150]=[0,Zt,Rp,Nf,$t,[0,[0,ux]]],ln[508968149]=Nf;var ga=class extends Fe{constructor(t){super(t)}l(){return Et(this,Cp,2)}h(){lt(this,2)}},px=[0,Zt,hx];ln[478825465]=px;var eA=class extends Fe{constructor(t){super(t)}},mx=class extends Fe{constructor(t){super(t)}},Ip=class extends Fe{constructor(t){super(t)}},Pp=class extends Fe{constructor(t){super(t)}},gx=class extends Fe{constructor(t){super(t)}},Kg=[0,Zt,[0,Zt],px,-1],_x=[0,Zt,$t,dt],Lp=[0,Zt,$t],xx=[0,Zt,_x,Lp,$t],tA=$i(479097054,gx);ln[479097054]=[0,Zt,xx,Kg],ln[463370452]=Kg,ln[464864288]=_x;var nA=$i(462713202,Pp);ln[462713202]=xx,ln[474472470]=Lp;var iA=class extends Fe{constructor(t){super(t)}},vx=class extends Fe{constructor(t){super(t)}},yx=class extends Fe{constructor(t){super(t)}},bx=class extends Fe{constructor(t){super(t)}},Np=[0,Zt,$t,-1,dt],Df=[0,Zt,$t,nt];bx.prototype.h=dl([0,Zt,Lp,[0,Zt],Rp,Nf,Np,Df]);var Mx=class extends Fe{constructor(t){super(t)}},sA=$i(456383383,Mx);ln[456383383]=[0,Zt,hx];var Sx=class extends Fe{constructor(t){super(t)}},rA=$i(476348187,Sx);ln[476348187]=[0,Zt,Zw];var wx=class extends Fe{constructor(t){super(t)}},jg=class extends Fe{constructor(t){super(t)}},Ax=[0,He,-1],aA=$i(458105876,class extends Fe{constructor(t){super(t)}h(){var t=this.B,e=0|t[We],n=Ln(this,e);return t=(function(i,s,r,a){var o=jg;!a&&Ba(i)&&(r=0|(s=i.B)[We]);var l=Hi(s,2);if(i=!1,l==null){if(a)return Cg();l=[]}else if(l.constructor===xs){if(!(2&l.N)||a)return l;l=l.fa()}else Array.isArray(l)?i=!!(2&l[We]):l=[];if(a){if(!l.length)return Cg();i||(i=!0,Da(l))}else i&&(i=!1,Qo(l),l=d_(l));return!i&&32&r&&sl(l,32),r=en(s,r,2,a=new xs(l,o,HS,void 0)),i||qs(s,r),a})(this,t,e,n),!n&&jg&&(t.Fa=!0),t}});ln[458105876]=[0,Ax,Mw,[!0,Ot,[0,Ae,-1,an]],[0,Ga,nt,He],nt];var Dp=class extends Fe{constructor(t){super(t)}},Tx=$i(458105758,Dp);ln[458105758]=[0,Zt,Ae,Ax];var oA=class extends Fe{constructor(t){super(t)}},lA=class extends Fe{constructor(t){super(t)}},cA=class extends Fe{constructor(t){super(t)}},hA=Ep([0,Ut,[0,Eh,Ut,[0,$_,-1],Vs]]),gf=class extends Fe{constructor(t){super(t)}},Jg=[0,$_,-1,Vs],uA=class extends Fe{constructor(t){super(t)}},Ex=class extends Fe{constructor(t){super(t)}},Uf=[1,2];Ex.prototype.h=dl([0,Uf,yt,Jg,yt,[0,Ut,Jg]]);var Cx=class extends Fe{constructor(t){super(t)}},dA=$i(443442058,Cx);ln[443442058]=[0,Zt,Ae,dt,$t,an,-1,nt,$t],ln[514774813]=Np;var Rx=class extends Fe{constructor(t){super(t)}},fA=$i(516587230,Rx);function Ff(t,e){return e=e?e.clone():new Cp,t.displayNamesLocale!==void 0?lt(e,1,ps(t.displayNamesLocale)):t.displayNamesLocale===void 0&&lt(e,1),t.maxResults!==void 0?Wi(e,2,t.maxResults):"maxResults"in t&&lt(e,2),t.scoreThreshold!==void 0?Je(e,3,t.scoreThreshold):"scoreThreshold"in t&&lt(e,3),t.categoryAllowlist!==void 0?Bh(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&lt(e,4),t.categoryDenylist!==void 0?Bh(e,5,t.categoryDenylist):"categoryDenylist"in t&&lt(e,5),e}function Ix(t){var e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function Up(t,e=-1,n=""){return{categories:t.map(i=>({index:di(i,1)??0??-1,score:Pn(i,2)??0,categoryName:yn(zt(i,3))??""??"",displayName:yn(zt(i,4))??""??""})),headIndex:e,headName:n}}function pA(t){var e={classifications:Ir(t,Hw,1).map(n=>Up(Et(n,ax,4)?.h()??[],di(n,2)??0,yn(zt(n,3))??""))};return(function(n){return n==null?n:typeof n=="bigint"?(Mf(n)?n=Number(n):(n=yr(64,n),n=Mf(n)?Number(n):String(n)),n):Fa(n)?typeof n=="number"?tp(n):Uh(n):void 0})(zt(t,2,void 0,Fh))!=null&&(e.timestampMs=Ix(zt(t,2,void 0,Fh)??o_)),e}function Px(t){var e=xr(t,3,Jn),n=xr(t,2,Cr),i=xr(t,1,yn),s=xr(t,9,yn),r={categories:[],keypoints:[]};for(let a=0;a<e.length;a++)r.categories.push({score:e[a],index:n[a]??-1,categoryName:i[a]??"",displayName:s[a]??""});if((e=Et(t,mf,4)?.l())&&(r.boundingBox={originX:di(e,1,zs)??0,originY:di(e,2,zs)??0,width:di(e,3,zs)??0,height:di(e,4,zs)??0,angle:0}),Et(t,mf,4)?.h().length)for(let a of Et(t,mf,4).h())r.keypoints.push({x:zt(a,1,zs,Jn)??0,y:zt(a,2,zs,Jn)??0,score:zt(a,4,zs,Jn)??0,label:yn(zt(a,3,zs))??""});return r}function pl(t){var e=[];for(let n of Ir(t,zw,1))t={x:Pn(n,1)??0,y:Pn(n,2)??0,z:Pn(n,3)??0,visibility:Pn(n,4)??0},zt(n,5,void 0,Jn)!=null&&(t.presence=Pn(n,5)??0),e.push(t);return e}function ya(t){var e=[];for(let n of Ir(t,kw,1))t={x:Pn(n,1)??0,y:Pn(n,2)??0,z:Pn(n,3)??0,visibility:Pn(n,4)??0},zt(n,5,void 0,Jn)!=null&&(t.presence=Pn(n,5)??0),e.push(t);return e}function Qg(t){return Array.from(t,e=>e>127?e-256:e)}function e1(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);var n=0,i=0,s=0;for(let r=0;r<t.length;r++)n+=t[r]*e[r],i+=t[r]*t[r],s+=e[r]*e[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}function _r(t,e,n){return n=`wasm${n?"_module":""}_internal`,Promise.resolve({wasmLoaderPath:`${e}/${t}_${n}.js`,wasmBinaryPath:`${e}/${t}_${n}.wasm`})}ln[516587230]=[0,Zt,Np,Df,$t],ln[518928384]=Df;var us=class{};function t1(t){return lt(new Of,1,gs(t))}us.forVisionTasks=function(t,e=!1){return _r("vision",t??gr``,e)},us.forLiteRtLmTextTasks=function(t,e=!1){return _r("litertlm_text",t??gr``,e)},us.forTextTasks=function(t,e=!1){return _r("text",t??gr``,e)},us.forRetrievalTasks=function(t,e=!1){return _r("retrieval",t??gr``,e)},us.forGenAiTasks=function(t,e=!1){return _r("genai",t??gr``,e)},us.forDecisionTasks=function(t,e=!1){return _r("decision",t??gr``,e)},us.forAudioTasks=function(t,e=!1){return _r("audio",t??gr``,e)};var Of=class extends Fe{constructor(t){super(t)}},mA=class extends Fe{constructor(t){super(t)}},n1=[0,He,2,Xh,-2,Ot,Ut,[0,He,Ot]],gA=class extends Fe{constructor(t){super(t)}},_A=class extends Fe{constructor(t){super(t)}};function Bf(t,e){return lt(t,1,gs(e))}function kf(t,e){return lt(t,2,gs(e))}var zf=class extends Fe{constructor(t){super(t)}},Yh=[3,4,5,6,7],xA=class extends Fe{constructor(t){super(t)}},Lx=class extends Fe{constructor(t){super(t)}};Lx.prototype.h=dl([0,[0,He,Ae,-3,He],[0,Yh,He,-1,yt,[0,He,Ae,Xh],yt,n1,yt,[0,1,n1],yt,[0,He],yt,[0,He,Ae,Xh]]]);var vA=class{constructor(){this.h=typeof AbortController<"u"}async send(t,e,n){var i=this.h?new AbortController:void 0,s=i&&t.la>0?setTimeout(()=>{i.abort()},t.la):void 0;try{let r=await fetch(t.url,{method:t.bb,headers:{...t.ab},...t.body&&{body:t.body},...t.withCredentials&&{credentials:"include"},signal:t.la&&i?i.signal:null});r.ok?e?.(await r.text()):n?.(r.status)}catch(r){r?.name==="AbortError"?n?.(408):n?.(0)}finally{clearTimeout(s)}}},yA=class extends Fe{constructor(t){super(t,37)}},i1=[-4,{},Iw,He,Rw],s1=[0,Ae,He,1,Ae,-1,He,1,He,1,Ot],r1=[0,He,Ae,-2],a1=[0,Ae,He],o1=[0,Ae,He],l1=[0,nt,-3],c1=[0,He,Ae,-1,Ot,dt,-1,Ae,-5,Ut,[0,Ae,-4],-1,nt,[0,nt,-3],He],bA=class extends Fe{constructor(t){super(t,19)}},MA=Ep([-19,{},[0,He,1,[0,Ae,-6,Ot,dt,Ae,-1,Ot],1,[0,Ae,1,Ae,-5],Ae,-1,[0,He,Ae,-8],[0,Ae,-3],[0,Ae,He,Ae,-2],[0,Ae,-1,He,Ae,-1,He,Ae,-1,[0,Ut,[0,Ae,-1],nt,Ae,-5],[0,He,nt,dt,-2]],Ot,[0,Ae,-3,Ot,dt,Ae,-1],[0,He,Ae,-1],[0,Ae,-9],[0,Ae,-6,He,Ae,1,Ae,nt,He,-1,nt,Ae,-2,He,Ae,He,Ae,dt,-1],1,[0,He],1,[0,Ae,-4],1,s1,[0,[1,2,3,4,5,6],yt,s1,yt,a1,yt,o1,yt,[0,He],yt,c1,yt,r1],a1,o1,c1,[0,[0,He,Ae,-1,Ot,dt,-1,Ae,-4,Ut,[0,Ae,-4],-1,1,l1],[0,He,Ae,-1,Ot,dt,-1,Ae,-4,l1]],r1,[0,Ae,[0,dt,-3,He],He,-2,[0,dt,-1],nt],4,[0,Ae,He,Ae,-1,Ot,He,Ae,-1,He,dt,-1]],He,Ut,[-37,{},qo,Ae,Ut,[0,Ae,-1],xa,1,xa,[0,an,-1,zg,ww,-1],Ae,[0,dt,Ae,-1],nt,dt,Ot,Ae,-1,Ew,Cw,qo,xa,He,zg,Ot,-1,[0,He,-1],Ae,nt,Ae,Ga,Ae,-1,kg,1,kg,i1,nt,[0,He,[0,$t,dt,-2],[0,$t]],[0,He,Ot]],qo,Y_,Ae,-1,qo,He,-1,[0,nt,-1,He,nt],[0,Ot,-1,Ae],[0,qo,nt,Ot],Ot,1,Z_,1,i1]),SA=class{constructor(t){this.i=[],this.o=new vA,this.l=t??"",this.h=setInterval(()=>{this.flush()},6e4)}close(){this.h!==void 0&&(clearInterval(this.h),this.h=void 0),this.flush()}flush(t,e){if(this.error)e?.("net-send-failed");else if(this.i.length===0)t?.();else{var n=this.i;this.i=[],n=(function(i){var s=new bA;return Ef(s=lt(s,2,gs(1786)),3,i)})(n),n=MA(n),this.o.send({url:"https://odml.pa.googleapis.com/v1/log",bb:"POST",la:1e4,body:n,gb:2,ab:{"Content-Type":"application/x-protobuf","x-goog-api-key":this.l},withCredentials:!1},()=>{t?.()},i=>{this.error=Error(`Logging failed with HTTP error: ${i}`),this.i=[],this.h!==void 0&&(clearInterval(this.h),this.h=void 0),e?.("net-send-failed",i)})}}},Zh=class{constructor(){this.ba=this.V=this.Y=this.S=this.W=this.U=this.R=0}};function Gf(t,e){var n=new Lx;n=Ke(n,0,1,t.C),n=Ke(n,0,2,e),e=lt(e=new yA,6,Jh(n=n.h(),!1)),(t=t.m).error||t.i.push(e)}function h1(t,e){var n={R:e.R-t.l.R,U:e.U-t.l.U,W:e.W-t.l.W,S:e.S-t.l.S,Y:e.Y-t.l.Y,V:e.V,ba:e.ba},i=kf(Bf(new zf,t.D),1);n=Nx(t,n),Gf(t,i=wi(i,4,Yh,n)),t.l=e}function Nx(t,e){var n=new mA;return t=wh(t=df(t=lt(n,1,gs(t.F)),7,e.S),5,e.V),t=wh(t,6,e.ba),e.W>0&&wh(t,4,e.Y/e.W),e.R!==0&&(n=df(n=t1(3),2,e.R),tl(t,8,Of,n)),e.U!==0&&(e=df(n=t1(4),2,e.U),tl(t,8,Of,e)),t}var wA=class{constructor(t,e,n){this.v=performance.now(),this.o=performance.now(),this.i=new Map,this.u=0,this.h=new Zh,this.l=new Zh,this.m=new SA(n),this.D=(function(i){switch(i){case"AudioClassifier":return 4;case"AudioEmbedder":return 5;case"TextClassifier":return 6;case"TextEmbedder":return 7;case"GestureRecognizer":return 8;case"HandDetector":return 9;case"HandLandmarker":return 10;case"ImageClassifier":return 11;case"ImageEmbedder":return 12;case"ImageSegmenter":return 13;case"ObjectDetector":return 14;case"FaceDetector":return 15;case"FaceLandmarker":return 16;case"InteractiveSegmenter":case"InteractiveSegmenterLegacy":return 18;case"HolisticLandmarker":return 20;case"LlmInference":return 21;case"LanguageDetector":return 22;case"PoseLandmarker":return 23;case"UniversalEmbedder":return 28;case"SemanticRetriever":return 29;case"DecisionMaker":return 30;case"TextSummarizer":return 26;case"TextProofreader":return 27;case"AudioTranscriber":return 31;case"TextToSpeech":return 32;default:return 0}})(t),this.F=(function(i){switch(i){case"IMAGE":return 11;case"VIDEO":return 12;case"LIVE_STREAM":return 13;case"AUDIO_CLIPS":return 14;case"AUDIO_STREAM":return 15;default:return 10}})(e),t=new xA,typeof navigator>"u"?e=0:(e=navigator.userAgent,e=/Android/i.test(e)?1:/iPhone|iPad|iPod/i.test(e)?2:/Windows/i.test(e)?5:/Macintosh/i.test(e)?4:/Linux/i.test(e)?3:0),t=lt(t,1,gs(e)),t=lt(t,2,ps("")),t=lt(t,3,ps("")),t=lt(t,4,ps("1.2.3")),t=lt(t,5,ps("")),this.C=lt(t,6,gs((function(){var i=globalThis.__HOST_ENVIRONMENT__;if(typeof i=="string")switch(i){case"ANDROID":return 1;case"IOS":return 2;case"PYTHON":return 3;case"WEB":break;case"FLUTTER":return 5;case"FLUTTER_WEB":return 6;default:return 0}return 4})()))}ya(){var t=new _A;t=wh(t=lt(t,1,gs(this.F)),3,performance.now()-this.v),Gf(this,t=wi(kf(Bf(new zf,this.D),0),3,Yh,t)),this.o=performance.now()}za(t){var e=this.i.get(t);if(e!==void 0&&(this.i.delete(t),t=performance.now()-e,++this.h.W,this.h.Y+=t,this.h.V=Math.max(this.h.V,t),this.u=Math.max(this.u,t),performance.now()>this.o+3e4)){for(let[n,i]of this.i.entries())t=n,i<e&&(this.h.S++,this.i.delete(t));e={...this.h,ba:performance.now()-this.o},this.h.V=0,this.o=performance.now(),h1(this,e)}}xa(){var t={...this.h,S:this.h.S+this.i.size,V:this.u,ba:performance.now()-this.v};h1(this,t);var e=new gA;e=Ke(e,0,2,t=Nx(this,t)),Gf(this,e=wi(t=kf(Bf(new zf,this.D),2),5,Yh,e))}close(){var t=this.m;typeof t.close=="function"?t.close():t.flush()}};function Fp(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function u1(t){if(typeof importScripts!="function"){let e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise((n,i)=>{e.addEventListener("load",()=>{n()},!1),e.addEventListener("error",s=>{i(s)},!1),document.body.appendChild(e)})}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;{let n=self.import;n?await n(t.toString()):await import(t.toString())}}}function Op(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function Ze(t,e,n){t.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(e=t.j.stringToNewUTF8(e)),t.j._free(e)}function Dx(t,e,n){if(!t.j.canvas)throw Error("No OpenGL canvas configured.");if(n?t.j._bindTextureToStream(n):t.j._bindTextureToCanvas(),!(n=t.j.canvas.getContext("webgl2")||t.j.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.j.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),t.j.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);var[i,s]=Op(e);return!t.l||i===t.j.canvas.width&&s===t.j.canvas.height||(t.j.canvas.width=i,t.j.canvas.height=s),[i,s]}function d1(t,e,n){t.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");var i=new Uint32Array(e.length);for(let s=0;s<e.length;s++)i[s]=t.j.stringToNewUTF8(e[s]);e=t.j._malloc(4*i.length),t.j.HEAPU32.set(i,e>>2),n(e);for(let s of i)t.j._free(s);t.j._free(e)}function ki(t,e,n){t.j.simpleListeners=t.j.simpleListeners||{},t.j.simpleListeners[e]=n}function Gs(t,e,n){var i=[];t.j.simpleListeners=t.j.simpleListeners||{},t.j.simpleListeners[e]=(s,r,a)=>{r?(n(i,a),i=[]):i.push(s)}}var Ux=class{constructor(t,e){this.l=!0,this.j=t,this.h=null,this.i=0,this.o=typeof this.j._addIntToInputStream=="function",e!==void 0?this.j.canvas=e:Fp()?this.j.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.j.canvas=document.createElement("canvas"))}async initializeGraph(t){var e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){var n=t.length,i=this.j._malloc(n);this.j.HEAPU8.set(t,i),e?this.j._changeBinaryGraph(n,i):this.j._changeTextGraph(n,i),this.j._free(i)}configureAudio(t,e,n,i,s){this.j._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Ze(this,i||"input_audio",r=>{Ze(this,s=s||"audio_header",a=>{this.j._configureAudio(r,a,t,e??0,n)})})}setAutoResizeCanvas(t){this.l=t}setAutoRenderToScreen(t){this.j._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.j.gpuOriginForWebTexturesIsBottomLeft=t}ka(t){ki(this,"__graph_config__",e=>{t(e)}),Ze(this,"__graph_config__",e=>{this.j._getGraphConfig(e,void 0)}),delete this.j.simpleListeners.__graph_config__}attachErrorListener(t){this.j.errorListener=t}attachEmptyPacketListener(t,e){this.j.emptyPacketListeners=this.j.emptyPacketListeners||{},this.j.emptyPacketListeners[t]=e}addAudioToStream(t,e,n){this.addAudioToStreamWithShape(t,0,0,e,n)}addAudioToStreamWithShape(t,e,n,i,s){var r=4*t.length;this.i!==r&&(this.h&&this.j._free(this.h),this.h=this.j._malloc(r),this.i=r),this.j.HEAPF32.set(t,this.h/4),Ze(this,i,a=>{this.j._addAudioToInputStream(this.h,e,n,a,s)})}addGpuBufferToStream(t,e,n){Ze(this,e,i=>{var[s,r]=Dx(this,t,i);this.j._addBoundTextureToStream(i,s,r,n)})}addBoolToStream(t,e,n){Ze(this,e,i=>{this.j._addBoolToInputStream(t,i,n)})}addDoubleToStream(t,e,n){Ze(this,e,i=>{this.j._addDoubleToInputStream(t,i,n)})}addFloatToStream(t,e,n){Ze(this,e,i=>{this.j._addFloatToInputStream(t,i,n)})}addIntToStream(t,e,n){Ze(this,e,i=>{this.j._addIntToInputStream(t,i,n)})}addUintToStream(t,e,n){Ze(this,e,i=>{this.j._addUintToInputStream(t,i,n)})}addStringToStream(t,e,n){Ze(this,e,i=>{Ze(this,t,s=>{this.j._addStringToInputStream(s,i,n)})})}addStringRecordToStream(t,e,n){Ze(this,e,i=>{d1(this,Object.keys(t),s=>{d1(this,Object.values(t),r=>{this.j._addFlatHashMapToInputStream(s,r,Object.keys(t).length,i,n)})})})}addProtoToStream(t,e,n,i){Ze(this,n,s=>{Ze(this,e,r=>{var a=this.j._malloc(t.length);this.j.HEAPU8.set(t,a),this.j._addProtoToInputStream(a,t.length,r,s,i),this.j._free(a)})})}addEmptyPacketToStream(t,e){Ze(this,t,n=>{this.j._addEmptyPacketToInputStream(n,e)})}addBoolVectorToStream(t,e,n){Ze(this,e,i=>{var s=this.j._allocateBoolVector(t.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of t)this.j._addBoolVectorEntry(s,r);this.j._addBoolVectorToInputStream(s,i,n)})}addDoubleVectorToStream(t,e,n){Ze(this,e,i=>{var s=this.j._allocateDoubleVector(t.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of t)this.j._addDoubleVectorEntry(s,r);this.j._addDoubleVectorToInputStream(s,i,n)})}addFloatVectorToStream(t,e,n){Ze(this,e,i=>{var s=this.j._allocateFloatVector(t.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of t)this.j._addFloatVectorEntry(s,r);this.j._addFloatVectorToInputStream(s,i,n)})}addIntVectorToStream(t,e,n){Ze(this,e,i=>{var s=this.j._allocateIntVector(t.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of t)this.j._addIntVectorEntry(s,r);this.j._addIntVectorToInputStream(s,i,n)})}addUintVectorToStream(t,e,n){Ze(this,e,i=>{var s=this.j._allocateUintVector(t.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of t)this.j._addUintVectorEntry(s,r);this.j._addUintVectorToInputStream(s,i,n)})}addStringVectorToStream(t,e,n){Ze(this,e,i=>{var s=this.j._allocateStringVector(t.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of t)Ze(this,r,a=>{this.j._addStringVectorEntry(s,a)});this.j._addStringVectorToInputStream(s,i,n)})}addBoolToInputSidePacket(t,e){Ze(this,e,n=>{this.j._addBoolToInputSidePacket(t,n)})}addDoubleToInputSidePacket(t,e){Ze(this,e,n=>{this.j._addDoubleToInputSidePacket(t,n)})}addFloatToInputSidePacket(t,e){Ze(this,e,n=>{this.j._addFloatToInputSidePacket(t,n)})}addIntToInputSidePacket(t,e){Ze(this,e,n=>{this.j._addIntToInputSidePacket(t,n)})}addUintToInputSidePacket(t,e){Ze(this,e,n=>{this.j._addUintToInputSidePacket(t,n)})}addStringToInputSidePacket(t,e){Ze(this,e,n=>{Ze(this,t,i=>{this.j._addStringToInputSidePacket(i,n)})})}addProtoToInputSidePacket(t,e,n){Ze(this,n,i=>{Ze(this,e,s=>{var r=this.j._malloc(t.length);this.j.HEAPU8.set(t,r),this.j._addProtoToInputSidePacket(r,t.length,s,i),this.j._free(r)})})}addBoolVectorToInputSidePacket(t,e){Ze(this,e,n=>{var i=this.j._allocateBoolVector(t.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of t)this.j._addBoolVectorEntry(i,s);this.j._addBoolVectorToInputSidePacket(i,n)})}addDoubleVectorToInputSidePacket(t,e){Ze(this,e,n=>{var i=this.j._allocateDoubleVector(t.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of t)this.j._addDoubleVectorEntry(i,s);this.j._addDoubleVectorToInputSidePacket(i,n)})}addFloatVectorToInputSidePacket(t,e){Ze(this,e,n=>{var i=this.j._allocateFloatVector(t.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of t)this.j._addFloatVectorEntry(i,s);this.j._addFloatVectorToInputSidePacket(i,n)})}addIntVectorToInputSidePacket(t,e){Ze(this,e,n=>{var i=this.j._allocateIntVector(t.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of t)this.j._addIntVectorEntry(i,s);this.j._addIntVectorToInputSidePacket(i,n)})}addUintVectorToInputSidePacket(t,e){Ze(this,e,n=>{var i=this.j._allocateUintVector(t.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of t)this.j._addUintVectorEntry(i,s);this.j._addUintVectorToInputSidePacket(i,n)})}addStringVectorToInputSidePacket(t,e){Ze(this,e,n=>{var i=this.j._allocateStringVector(t.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of t)Ze(this,s,r=>{this.j._addStringVectorEntry(i,r)});this.j._addStringVectorToInputSidePacket(i,n)})}attachBoolListener(t,e){ki(this,t,e),Ze(this,t,n=>{this.j._attachBoolListener(n)})}attachBoolVectorListener(t,e){Gs(this,t,e),Ze(this,t,n=>{this.j._attachBoolVectorListener(n)})}attachIntListener(t,e){ki(this,t,e),Ze(this,t,n=>{this.j._attachIntListener(n)})}attachIntVectorListener(t,e){Gs(this,t,e),Ze(this,t,n=>{this.j._attachIntVectorListener(n)})}attachUintListener(t,e){ki(this,t,e),Ze(this,t,n=>{this.j._attachUintListener(n)})}attachUintVectorListener(t,e){Gs(this,t,e),Ze(this,t,n=>{this.j._attachUintVectorListener(n)})}attachDoubleListener(t,e){ki(this,t,e),Ze(this,t,n=>{this.j._attachDoubleListener(n)})}attachDoubleVectorListener(t,e){Gs(this,t,e),Ze(this,t,n=>{this.j._attachDoubleVectorListener(n)})}attachFloatListener(t,e){ki(this,t,e),Ze(this,t,n=>{this.j._attachFloatListener(n)})}attachFloatVectorListener(t,e){Gs(this,t,e),Ze(this,t,n=>{this.j._attachFloatVectorListener(n)})}attachStringListener(t,e){ki(this,t,e),Ze(this,t,n=>{this.j._attachStringListener(n)})}attachStringVectorListener(t,e){Gs(this,t,e),Ze(this,t,n=>{this.j._attachStringVectorListener(n)})}attachProtoListener(t,e,n){ki(this,t,e),Ze(this,t,i=>{this.j._attachProtoListener(i,n||!1)})}attachProtoVectorListener(t,e,n){Gs(this,t,e),Ze(this,t,i=>{this.j._attachProtoVectorListener(i,n||!1)})}attachAudioListener(t,e,n){this.j._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),ki(this,t,(i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,s)}),Ze(this,t,i=>{this.j._attachAudioListener(i,n||!1)})}finishProcessing(){this.j._waitUntilIdle()}closeGraph(){this.j._closeGraph(),this.j.simpleListeners=void 0,this.j.emptyPacketListeners=void 0}};function Fx(t){return class extends t{get pa(){return this.j}Sa(){if(typeof this.pa._mediapipeLoggerGetEncodedApiKey=="function"){let e=this.pa._mediapipeLoggerGetEncodedApiKey();return this.pa._decodeBase64(e)}}}}function Ox(t){return class extends t{Za(){this.j._registerModelResourcesGraphService()}}}var AA=Fx(Ox(Ux)),TA=class extends AA{};async function EA(t,e,n,i){return t=await(async(s,r,a,o,l)=>{if(r&&await u1(r),!self.ModuleFactory||a&&(await u1(a),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,o)})(t,n.wasmLoaderPath,n.assetLoaderPath,e,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),(function(s,r){r=r.runningMode??"";var a=s.h.Sa();s.o=new wA(s.D(),r,a)})(t,i),await t.A(i),t}async function Rh(t,e,n,i){return EA(t,e,n,i)}function _f(t,e,n){try{t.h.j.FS_unlink(`/${n}`)}catch{}t.h.j.FS_createDataFile("/",n,e,!0,!1,!0),Vf(t,`/${n}`)}function Vf(t,e){var n=Et(t.baseOptions,$h,1)||new $h;typeof e=="string"?(lt(n,2,ps(e)),lt(n,1)):e instanceof Uint8Array&&(lt(n,1,Jh(e,!1)),lt(n,2)),Ke(t.baseOptions,0,1,n)}function f1(t){try{let e=t.L.length;if(e===1)throw Error(t.L[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.L.map(n=>n.message).join(", "))}finally{t.L=[]}}function ze(t,e){t.J=Math.max(t.J,e)}function gu(t,e){t.F=new zn,Qn(t.F,2,"PassThroughCalculator"),Gt(t.F,"free_memory"),bt(t.F,"free_memory_unused_out"),Xt(e,"free_memory"),pi(e,t.F)}function Ra(t,e){Gt(t.F,e),bt(t.F,e+"_unused_out")}function _u(t){t.h.addBoolToStream(!0,"free_memory",t.J)}var Kh=class{constructor(t){this.h=t,this.L=[],this.J=0,this.h.setAutoRenderToScreen(!1)}l(t,e=!0,n=!1,i=!1){if(e){let s=t.baseOptions||{};if(t.baseOptions?.modelAssetBuffer&&t.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(Et(this.baseOptions,$h,1)?.h()||Et(this.baseOptions,$h,1)?.l()||t.baseOptions?.modelAssetBuffer||t.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");(function(a,o,l=!1){var c=Et(a.baseOptions,qh,3);if(!c){var h=c=new qh,d=new Xg;wi(h,4,ms,d)}"delegate"in o&&(o.delegate==="GPU"?(o=c,h=new J_,wi(o,2,ms,h)):(o=c,h=new Xg,wi(o,4,ms,h))),l&&(l=c.l(),o=c.h()||l?.h()===!0,l=new ex,o?Ke(l,0,9,o=new Nw):Ke(l,0,8,o=new Lw),wi(c,6,ms,l)),Ke(a.baseOptions,0,3,c)})(this,s,i);let r=n?"model.litertlm":"model.dat";if(s.modelAssetPath)return fetch(s.modelAssetPath.toString()).then(a=>{if(a.ok)return a.arrayBuffer();throw Error(`Failed to fetch model: ${s.modelAssetPath} (${a.status})`)}).then(a=>{_f(this,new Uint8Array(a),r),this.u(),this.M()});if(s.modelAssetBuffer instanceof Uint8Array)n?_f(this,s.modelAssetBuffer,r):Vf(this,s.modelAssetBuffer);else if(s.modelAssetBuffer)return(async function(a){for(var o=[],l=0;;){let{done:c,value:h}=await a.read();if(c)break;o.push(h),l+=h.length}if(o.length===0)return new Uint8Array(0);if(o.length===1)return o[0];a=new Uint8Array(l),l=0;for(let c of o)a.set(c,l),l+=c.length;return a})(s.modelAssetBuffer).then(a=>{n?_f(this,a,r):Vf(this,a),this.u(),this.M()})}return this.u(),this.M(),Promise.resolve()}M(){}ka(){var t;if(this.h.ka(e=>{t=Uw(e)}),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){this.h.attachErrorListener((n,i)=>{this.L.push(Error(i))}),this.h.Za(),this.h.setGraph(t,e),this.o?.ya(),this.F=void 0,f1(this)}finishProcessing(t){this.h.finishProcessing(),f1(this),this.o&&t!==void 0&&this.o.za(t)}close(){this.F=void 0,this.o?.xa(),this.o?.close(),this.h.closeGraph()}};function Nn(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}Kh.prototype.close=Kh.prototype.close;var Hf=class{constructor(e,n,i,s){this.h=e,this.i=n,this.o=i,this.l=s}bind(){this.h.bindVertexArray(this.i)}close(){this.h.deleteVertexArray(this.i),this.h.deleteBuffer(this.o),this.h.deleteBuffer(this.l)}};function p1(t,e,n){var i=t.h;if(n=Nn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,e),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(t.i,n),n}function m1(t,e){var n=t.h,i=Nn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);var s=Nn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(t.G),n.vertexAttribPointer(t.G,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);var r=Nn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(t.L),n.vertexAttribPointer(t.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new Hf(n,i,s,r)}function Bp(t,e){if(t.h){if(e!==t.h)throw Error("Cannot change GL context once initialized")}else t.h=e}function ml(t,e,n,i){return Bp(t,e),t.i||(t.o(),t.J()),n?(t.m||(t.m=m1(t,!0)),n=t.m):(t.F||(t.F=m1(t,!1)),n=t.F),e.useProgram(t.i),n.bind(),t.l(),t=i(),n.h.bindVertexArray(null),t}function Ws(t,e,n){return Bp(t,e),t=Nn(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,n??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function xu(t,e,n){Bp(t,e),t.D||(t.D=Nn(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.D),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0)}function kp(t){t.h?.bindFramebuffer(t.h.FRAMEBUFFER,null)}var Lr=class{C(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}o(){var t=this.h;if(this.i=Nn(t.createProgram(),"Failed to create WebGL program"),this.ea=p1(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,t.VERTEX_SHADER),this.aa=p1(this,this.C(),t.FRAGMENT_SHADER),t.linkProgram(this.i),!t.getProgramParameter(this.i,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.i)}`);this.G=t.getAttribLocation(this.i,"aVertex"),this.L=t.getAttribLocation(this.i,"aTex")}J(){}l(){}close(){if(this.i){let t=this.h;t.deleteProgram(this.i),t.deleteShader(this.ea),t.deleteShader(this.aa)}this.D&&this.h.deleteFramebuffer(this.D),this.F&&this.F.close(),this.m&&this.m.close()}},CA=class extends Lr{C(){return`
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
 `}J(){var t=this.h;t.activeTexture(t.TEXTURE1),this.v=Ws(this,t,t.LINEAR),t.activeTexture(t.TEXTURE2),this.u=Ws(this,t,t.NEAREST)}o(){super.o();var t=this.h;this.P=Nn(t.getUniformLocation(this.i,"backgroundTexture"),"Uniform location"),this.Z=Nn(t.getUniformLocation(this.i,"colorMappingTexture"),"Uniform location"),this.M=Nn(t.getUniformLocation(this.i,"maskTexture"),"Uniform location")}l(){super.l();var t=this.h;t.uniform1i(this.M,0),t.uniform1i(this.P,1),t.uniform1i(this.Z,2)}close(){this.v&&this.h.deleteTexture(this.v),this.u&&this.h.deleteTexture(this.u),super.close()}},RA=class extends Lr{C(){return`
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
 `}J(){var t=this.h;t.activeTexture(t.TEXTURE1),this.u=Ws(this,t),t.activeTexture(t.TEXTURE2),this.v=Ws(this,t)}o(){super.o();var t=this.h;this.M=Nn(t.getUniformLocation(this.i,"defaultTexture"),"Uniform location"),this.P=Nn(t.getUniformLocation(this.i,"overlayTexture"),"Uniform location"),this.K=Nn(t.getUniformLocation(this.i,"maskTexture"),"Uniform location")}l(){super.l();var t=this.h;t.uniform1i(this.K,0),t.uniform1i(this.M,1),t.uniform1i(this.P,2)}close(){this.u&&this.h.deleteTexture(this.u),this.v&&this.h.deleteTexture(this.v),super.close()}};function fs(t,e){switch(e){case 0:return t.h.find(n=>n instanceof Uint8Array);case 1:return t.h.find(n=>n instanceof Float32Array);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function Wf(t){var e=fs(t,1);if(!e){if(e=fs(t,0))e=new Float32Array(e).map(i=>i/255);else{e=new Float32Array(t.width*t.height);let i=Ia(t);var n=zp(t);if(xu(n,i,Bx(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(t.width*t.height*4),i.readPixels(0,0,t.width,t.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<e.length;++s,r+=4)e[s]=n[r]}else i.readPixels(0,0,t.width,t.height,i.RED,i.FLOAT,e)}t.h.push(e)}return e}function Bx(t){var e=fs(t,2);if(!e){let n=Ia(t);e=zx(t);let i=Wf(t),s=kx(t);n.texImage2D(n.TEXTURE_2D,0,s,t.width,t.height,0,n.RED,n.FLOAT,i),Xf(t)}return e}function Ia(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.i||(t.i=Nn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.i}function kx(t){if(t=Ia(t),!Mh)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))Mh=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Mh=t.R16F}return Mh}function zp(t){return t.l||(t.l=new Lr),t.l}function zx(t){var e=Ia(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=fs(t,2);return n||(n=Ws(zp(t),e,t.o?e.LINEAR:e.NEAREST),t.h.push(n),t.u=!0),e.bindTexture(e.TEXTURE_2D,n),n}function Xf(t){t.i.bindTexture(t.i.TEXTURE_2D,null)}var Mh,Qt=class{constructor(t,e,n,i,s,r,a){this.h=t,this.o=e,this.u=n,this.canvas=i,this.l=s,this.width=r,this.height=a,this.u&&--g1===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Ua(){return!!fs(this,0)}ua(){return!!fs(this,1)}X(){return!!fs(this,2)}ta(){return(e=fs(t=this,0))||(e=Wf(t),e=new Uint8Array(e.map(n=>Math.round(255*n))),t.h.push(e)),e;var t,e}sa(){return Wf(this)}T(){return Bx(this)}clone(){var t=[];for(let e of this.h){let n;if(e instanceof Uint8Array)n=new Uint8Array(e);else if(e instanceof Float32Array)n=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{let i=Ia(this),s=zp(this);i.activeTexture(i.TEXTURE1),n=Ws(s,i,this.o?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=kx(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),xu(s,i,n),ml(s,i,!1,()=>{zx(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Xf(this)}),kp(s),Xf(this)}}t.push(n)}return new Qt(t,this.o,this.X(),this.canvas,this.l,this.width,this.height)}close(){this.u&&Ia(this).deleteTexture(fs(this,2)),g1=-1}};Qt.prototype.close=Qt.prototype.close,Qt.prototype.clone=Qt.prototype.clone,Qt.prototype.getAsWebGLTexture=Qt.prototype.T,Qt.prototype.getAsFloat32Array=Qt.prototype.sa,Qt.prototype.getAsUint8Array=Qt.prototype.ta,Qt.prototype.hasWebGLTexture=Qt.prototype.X,Qt.prototype.hasFloat32Array=Qt.prototype.ua,Qt.prototype.hasUint8Array=Qt.prototype.Ua;var g1=250,IA={color:"white",lineWidth:4,radius:6};function xf(t){return{...IA,fillColor:(t=t||{}).color,...t}}function hs(t,e){return t instanceof Function?t(e):t}function _1(t,e,n){return Math.max(Math.min(e,n),Math.min(Math.max(e,n),t))}function $o(t){if(!t.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return t.l}function il(t){if(!t.u)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return t.u}function x1(t,e,n){if(e.X())n(e.T());else{let i=e.ua()?e.sa():e.ta();t.o=t.o??new Lr;let s=il(t);n((t=new Qt([i],e.o,!1,s.canvas,t.o,e.width,e.height)).T()),t.close()}}function v1(t,e,n,i){var s=(function(o){return o.h||(o.h=new CA),o.h})(t),r=il(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;ml(s,r,!0,()=>{(function(l,c,h,d){var u=l.h;if(u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,c),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,l.v),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,h),l.K&&(function(f,p){if(f!==p)return!1;f=f.entries(),p=p.entries();for(let[x,g]of f){f=x;let m=g,S=p.next();if(S.done)return!1;let[w,v]=S.value;if(f!==w||m[0]!==v[0]||m[1]!==v[1]||m[2]!==v[2]||m[3]!==v[3])return!1}return!!p.next().done})(l.K,d))u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.u);else{l.K=d;let f=Array(1024).fill(0);d.forEach((p,x)=>{if(p.length!==4)throw Error(`Color at index ${x} is not a four-channel value.`);f[4*x]=p[0],f[4*x+1]=p[1],f[4*x+2]=p[2],f[4*x+3]=p[3]}),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.u),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,256,1,0,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(f))}})(s,e,a,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);var o=s.h;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)})}function y1(t,e,n,i){var s=il(t),r=(function(l){return l.i||(l.i=new RA),l.i})(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,o=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;ml(r,s,!0,()=>{var l=r.h;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,e),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,r.u),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,r.v),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(l=r.h).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)})}var Un=class{constructor(t,e){typeof CanvasRenderingContext2D<"u"&&t instanceof CanvasRenderingContext2D||t instanceof OffscreenCanvasRenderingContext2D?(this.l=t,this.u=e):this.u=t}Ma(t,e){if(t){var n=$o(this);e=xf(e),n.save();var i=n.canvas,s=0;for(let r of t)n.fillStyle=hs(e.fillColor,{index:s,from:r}),n.strokeStyle=hs(e.color,{index:s,from:r}),n.lineWidth=hs(e.lineWidth,{index:s,from:r}),(t=new Path2D).arc(r.x*i.width,r.y*i.height,hs(e.radius,{index:s,from:r}),0,2*Math.PI),n.fill(t),n.stroke(t),++s;n.restore()}}La(t,e,n){if(t&&e){var i=$o(this);n=xf(n),i.save();var s=i.canvas,r=0;for(let a of e){i.beginPath(),e=t[a.start];let o=t[a.end];e&&o&&(i.strokeStyle=hs(n.color,{index:r,from:e,to:o}),i.lineWidth=hs(n.lineWidth,{index:r,from:e,to:o}),i.moveTo(e.x*s.width,e.y*s.height),i.lineTo(o.x*s.width,o.y*s.height)),++r,i.stroke()}i.restore()}}Ia(t,e){var n=$o(this);e=xf(e),n.save(),n.beginPath(),n.lineWidth=hs(e.lineWidth,{}),n.strokeStyle=hs(e.color,{}),n.fillStyle=hs(e.fillColor,{}),n.moveTo(t.originX,t.originY),n.lineTo(t.originX+t.width,t.originY),n.lineTo(t.originX+t.width,t.originY+t.height),n.lineTo(t.originX,t.originY+t.height),n.lineTo(t.originX,t.originY),n.stroke(),n.fill(),n.restore()}Ja(t,e,n=[0,0,0,255]){this.l?(function(i,s,r,a){var o=il(i);x1(i,s,l=>{v1(i,l,r,a),(l=$o(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,n,e):v1(this,t.T(),n,e)}Ka(t,e,n){this.l?(function(i,s,r,a){var o=il(i);x1(i,s,l=>{y1(i,l,r,a),(l=$o(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,e,n):y1(this,t.T(),e,n)}close(){this.h?.close(),this.h=void 0,this.i?.close(),this.i=void 0,this.o?.close(),this.o=void 0}};function zi(t,e){switch(e){case 0:return t.h.find(n=>n instanceof ImageData);case 1:return t.h.find(n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function Gx(t){var e=zi(t,0);if(!e){e=Pa(t);let n=vu(t),i=new Uint8Array(t.width*t.height*4);xu(n,e,Ih(t)),e.readPixels(0,0,t.width,t.height,e.RGBA,e.UNSIGNED_BYTE,i),kp(n),e=new ImageData(new Uint8ClampedArray(i.buffer),t.width,t.height),t.h.push(e)}return e}function Ih(t){var e=zi(t,2);if(!e){let n=Pa(t);e=Ph(t);let i=zi(t,1)||Gx(t);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),Zo(t)}return e}function Pa(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.i||(t.i=Nn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.i}function vu(t){return t.l||(t.l=new Lr),t.l}function Ph(t){var e=Pa(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=zi(t,2);return n||(n=Ws(vu(t),e),t.h.push(n),t.o=!0),e.bindTexture(e.TEXTURE_2D,n),n}function Zo(t){t.i.bindTexture(t.i.TEXTURE_2D,null)}function b1(t){var e=Pa(t);return ml(vu(t),e,!0,()=>(function(n,i){var s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();var r=s.width,a=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=a,n})(t,()=>{if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),!(t.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return t.canvas.transferToImageBitmap()}))}Un.prototype.close=Un.prototype.close,Un.prototype.drawConfidenceMask=Un.prototype.Ka,Un.prototype.drawCategoryMask=Un.prototype.Ja,Un.prototype.drawBoundingBox=Un.prototype.Ia,Un.prototype.drawConnectors=Un.prototype.La,Un.prototype.drawLandmarks=Un.prototype.Ma,Un.lerp=function(t,e,n,i,s){return _1(i*(1-(t-e)/(n-e))+s*(1-(n-t)/(n-e)),i,s)},Un.clamp=_1;var vn=class{constructor(t,e,n,i,s,r,a){this.h=t,this.u=e,this.o=n,this.canvas=i,this.l=s,this.width=r,this.height=a,(this.u||this.o)&&--M1===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ta(){return!!zi(this,0)}va(){return!!zi(this,1)}X(){return!!zi(this,2)}Qa(){return Gx(this)}Pa(){var t=zi(this,1);return t||(Ih(this),Ph(this),t=b1(this),Zo(this),this.h.push(t),this.u=!0),t}T(){return Ih(this)}clone(){var t=[];for(let e of this.h){let n;if(e instanceof ImageData)n=new ImageData(e.data,this.width,this.height);else if(e instanceof WebGLTexture){let i=Pa(this),s=vu(this);i.activeTexture(i.TEXTURE1),n=Ws(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),xu(s,i,n),ml(s,i,!1,()=>{Ph(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Zo(this)}),kp(s),Zo(this)}else{if(!(e instanceof ImageBitmap))throw Error(`Type is not supported: ${e}`);Ih(this),Ph(this),n=b1(this),Zo(this)}t.push(n)}return new vn(t,this.va(),this.X(),this.canvas,this.l,this.width,this.height)}close(){this.u&&zi(this,1).close(),this.o&&Pa(this).deleteTexture(zi(this,2)),M1=-1}};vn.prototype.close=vn.prototype.close,vn.prototype.clone=vn.prototype.clone,vn.prototype.getAsWebGLTexture=vn.prototype.T,vn.prototype.getAsImageBitmap=vn.prototype.Pa,vn.prototype.getAsImageData=vn.prototype.Qa,vn.prototype.hasWebGLTexture=vn.prototype.X,vn.prototype.hasImageBitmap=vn.prototype.va,vn.prototype.hasImageData=vn.prototype.Ta;var M1=250;function Ei(...t){return t.map(([e,n])=>({start:e,end:n}))}var S1,PA=Ox((S1=Fx(Ux),class extends S1{get oa(){return this.j}Da(t,e,n){Ze(this,e,i=>{var[s,r]=Dx(this,t,i);this.oa._addBoundTextureAsImageToStream(i,s,r,n)})}ha(t,e){ki(this,t,e),Ze(this,t,n=>{this.oa._attachImageListener(n)})}ia(t,e){Gs(this,t,e),Ze(this,t,n=>{this.oa._attachImageVectorListener(n)})}})),Ci=class extends PA{};async function At(t,e,n){return Rh(t,n.canvas??(Fp()?void 0:document.createElement("canvas")),e,n)}function Vx(t,e,n,i){if(t.o&&i!==void 0){var s=Et(t.baseOptions,qh,3);s?.h()||s?.l()?.h()?(++(s=t.o).h.U,s.i.set(i,performance.now())):(++(s=t.o).h.R,s.i.set(i,performance.now()))}if(t.qa){if(s=new cx,n?.regionOfInterest){if(!t.Ca)throw Error("This task doesn't support region-of-interest.");let r=n.regionOfInterest;if(r.left>=r.right||r.top>=r.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(r.left<0||r.top<0||r.right>1||r.bottom>1)throw Error("Expected RectF values to be in [0,1].");Je(s,1,(r.left+r.right)/2),Je(s,2,(r.top+r.bottom)/2),Je(s,4,r.right-r.left),Je(s,3,r.bottom-r.top)}else Je(s,1,.5),Je(s,2,.5),Je(s,4,1),Je(s,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Je(s,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[r,a]=Op(e);n=Pn(s,4)*r/a,Je(s,4,Pn(s,3)*a/r),Je(s,3,n)}}t.h.addProtoToStream(s.h(),"mediapipe.NormalizedRect",t.qa,i)}t.h.Da(e,t.Ba,i??performance.now()),t.finishProcessing(i)}function Ri(t,e,n){if(t.K)throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");Vx(t,e,n,t.J+1)}function Yi(t,e,n,i){if(!t.K)throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");Vx(t,e,n,i)}function La(t,e,n,i){var s=e.data,r=e.width,a=r*(e=e.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==a)throw Error("Unsupported channel count: "+s.length/a);return t=new Qt([s],n,!1,t.h.j.canvas,t.ea,r,e),i?t.clone():t}var ei=class extends Kh{constructor(t,e,n,i){super(t),this.h=t,this.Ba=e,this.qa=n,this.Ca=i,this.ea=new Lr,this.K=!1}l(t,e=!0,n=!1,i=!1){if("runningMode"in t){var s=this.K=!!t.runningMode&&t.runningMode!=="IMAGE";lt(this.baseOptions,2,s==null?s:Dh(s))}if(t.canvas!==void 0&&this.h.j.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(t,e,n,i)}close(){this.ea.close(),super.close()}};ei.prototype.close=ei.prototype.close;var ci=class extends ei{constructor(t,e){super(new Ci(t,e),"image_in","norm_rect_in",!1),this.m={detections:[]},Ke(t=this.i=new mu,0,1,e=new qt),Je(this.i,2,.5),Je(this.i,3,.3)}D(){return"FaceDetector"}get baseOptions(){return Et(this.i,qt,1)}set baseOptions(t){Ke(this.i,0,1,t)}A(t){return"minDetectionConfidence"in t&&Je(this.i,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&Je(this.i,3,t.minSuppressionThreshold??.3),this.l(t)}H(t,e){return this.m={detections:[]},Ri(this,t,e),this.m}I(t,e,n){return this.m={detections:[]},Yi(this,t,n,e),this.m}u(){var t=new ni;Xt(t,"image_in"),Xt(t,"norm_rect_in"),Rt(t,"detections");var e=new ti;qi(e,jw,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Gt(n,"IMAGE:image_in"),Gt(n,"NORM_RECT:norm_rect_in"),bt(n,"DETECTIONS:detections"),n.A(e),pi(t,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=lx(r),this.m.detections.push(Px(i));ze(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};ci.prototype.detectForVideo=ci.prototype.I,ci.prototype.detect=ci.prototype.H,ci.prototype.setOptions=ci.prototype.A,ci.createFromModelPath=async function(t,e){return At(ci,t,{baseOptions:{modelAssetPath:e}})},ci.createFromModelBuffer=function(t,e){return At(ci,t,{baseOptions:{modelAssetBuffer:e}})},ci.createFromOptions=function(t,e){return At(ci,t,e)};var Gp=Ei([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Vp=Ei([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Hp=Ei([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),Hx=Ei([474,475],[475,476],[476,477],[477,474]),Wp=Ei([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Xp=Ei([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Wx=Ei([469,470],[470,471],[471,472],[472,469]),qp=Ei([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),Xx=[...Gp,...Vp,...Hp,...Wp,...Xp,...qp],qx=Ei([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function w1(t){t.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Tt=class extends ei{constructor(t,e){super(new Ci(t,e),"image_in","norm_rect",!1),this.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Ke(t=this.i=new fx,0,1,e=new qt),this.C=new dx,Ke(this.i,0,3,this.C),this.v=new mu,Ke(this.i,0,2,this.v),Wi(this.v,4,1),Je(this.v,2,.5),Je(this.C,2,.5),Je(this.i,4,.5)}D(){return"FaceLandmarker"}get baseOptions(){return Et(this.i,qt,1)}set baseOptions(t){Ke(this.i,0,1,t)}A(t){return"numFaces"in t&&Wi(this.v,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&Je(this.v,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&Je(this.i,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&Je(this.C,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.l(t)}H(t,e){return w1(this),Ri(this,t,e),this.m}I(t,e,n){return w1(this),Yi(this,t,n,e),this.m}u(){var t=new ni;Xt(t,"image_in"),Xt(t,"norm_rect"),Rt(t,"face_landmarks");var e=new ti;qi(e,Qw,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Gt(n,"IMAGE:image_in"),Gt(n,"NORM_RECT:norm_rect"),bt(n,"NORM_LANDMARKS:face_landmarks"),n.A(e),pi(t,n),this.h.attachProtoVectorListener("face_landmarks",(i,s)=>{for(let r of i)i=fl(r),this.m.faceLandmarks.push(pl(i));ze(this,s)}),this.h.attachEmptyPacketListener("face_landmarks",i=>{ze(this,i)}),this.outputFaceBlendshapes&&(Rt(t,"blendshapes"),bt(n,"BLENDSHAPES:blendshapes"),this.h.attachProtoVectorListener("blendshapes",(i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=pu(r),this.m.faceBlendshapes.push(Up(i.h()??[]));ze(this,s)}),this.h.attachEmptyPacketListener("blendshapes",i=>{ze(this,i)})),this.outputFacialTransformationMatrixes&&(Rt(t,"face_geometry"),bt(n,"FACE_GEOMETRY:face_geometry"),this.h.attachProtoVectorListener("face_geometry",(i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=Et(i=Jw(r),Gw,2))&&this.m.facialTransformationMatrixes.push({rows:di(i,1)??0??0,columns:di(i,2)??0??0,data:xr(i,3,Jn).slice()??[]});ze(this,s)}),this.h.attachEmptyPacketListener("face_geometry",i=>{ze(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Tt.prototype.detectForVideo=Tt.prototype.I,Tt.prototype.detect=Tt.prototype.H,Tt.prototype.setOptions=Tt.prototype.A,Tt.createFromModelPath=function(t,e){return At(Tt,t,{baseOptions:{modelAssetPath:e}})},Tt.createFromModelBuffer=function(t,e){return At(Tt,t,{baseOptions:{modelAssetBuffer:e}})},Tt.createFromOptions=function(t,e){return At(Tt,t,e)},Tt.FACE_LANDMARKS_LIPS=Gp,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS",Tt.FACE_LANDMARKS_LIPS),Tt.FACE_LANDMARKS_LEFT_EYE=Vp,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE",Tt.FACE_LANDMARKS_LEFT_EYE),Tt.FACE_LANDMARKS_LEFT_EYEBROW=Hp,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",Tt.FACE_LANDMARKS_LEFT_EYEBROW),Tt.FACE_LANDMARKS_LEFT_IRIS=Hx,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS",Tt.FACE_LANDMARKS_LEFT_IRIS),Tt.FACE_LANDMARKS_RIGHT_EYE=Wp,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE",Tt.FACE_LANDMARKS_RIGHT_EYE),Tt.FACE_LANDMARKS_RIGHT_EYEBROW=Xp,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",Tt.FACE_LANDMARKS_RIGHT_EYEBROW),Tt.FACE_LANDMARKS_RIGHT_IRIS=Wx,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS",Tt.FACE_LANDMARKS_RIGHT_IRIS),Tt.FACE_LANDMARKS_FACE_OVAL=qp,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL",Tt.FACE_LANDMARKS_FACE_OVAL),Tt.FACE_LANDMARKS_CONTOURS=Xx,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS",Tt.FACE_LANDMARKS_CONTOURS),Tt.FACE_LANDMARKS_TESSELATION=qx,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION",Tt.FACE_LANDMARKS_TESSELATION);var $p=Ei([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function A1(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function T1(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function E1(t,e=!0){var n=[];for(let s of t){var i=pu(s);t=[];for(let r of i.h())i=e&&di(r,1)!=null?di(r,1)??0:-1,t.push({score:Pn(r,2)??0,index:i,categoryName:yn(zt(r,3))??""??"",displayName:yn(zt(r,4))??""??""});n.push(t)}return n}var Fn=class extends ei{constructor(t,e){super(new Ci(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ke(t=this.m=new gx,0,1,e=new qt),this.v=new Pp,Ke(this.m,0,2,this.v),this.G=new Ip,Ke(this.v,0,3,this.G),this.C=new mx,Ke(this.v,0,2,this.C),this.i=new eA,Ke(this.m,0,3,this.i),Je(this.C,2,.5),Je(this.v,4,.5),Je(this.G,2,.5)}D(){return"GestureRecognizer"}get baseOptions(){return Et(this.m,qt,1)}set baseOptions(t){Ke(this.m,0,1,t)}A(t){if(Wi(this.C,3,t.numHands??1),"minHandDetectionConfidence"in t&&Je(this.C,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Je(this.v,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Je(this.G,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var e=new ga,n=e,i=Ff(t.cannedGesturesClassifierOptions,Et(this.i,ga,3)?.l());Ke(n,0,2,i),Ke(this.i,0,3,e)}else t.cannedGesturesClassifierOptions===void 0&&Et(this.i,ga,3)?.h();return t.customGesturesClassifierOptions?(Ke(n=e=new ga,0,2,i=Ff(t.customGesturesClassifierOptions,Et(this.i,ga,4)?.l())),Ke(this.i,0,4,e)):t.customGesturesClassifierOptions===void 0&&Et(this.i,ga,4)?.h(),this.l(t)}Xa(t,e){return A1(this),Ri(this,t,e),T1(this)}Ya(t,e,n){return A1(this),Yi(this,t,n,e),T1(this)}u(){var t=new ni;Xt(t,"image_in"),Xt(t,"norm_rect"),Rt(t,"hand_gestures"),Rt(t,"hand_landmarks"),Rt(t,"world_hand_landmarks"),Rt(t,"handedness");var e=new ti;qi(e,tA,this.m);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Gt(n,"IMAGE:image_in"),Gt(n,"NORM_RECT:norm_rect"),bt(n,"HAND_GESTURES:hand_gestures"),bt(n,"LANDMARKS:hand_landmarks"),bt(n,"WORLD_LANDMARKS:world_hand_landmarks"),bt(n,"HANDEDNESS:handedness"),n.A(e),pi(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=fl(r),this.landmarks.push(pl(i));ze(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{ze(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=va(r),this.worldLandmarks.push(ya(i));ze(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{ze(this,i)}),this.h.attachProtoVectorListener("hand_gestures",(i,s)=>{this.gestures.push(...E1(i,!1)),ze(this,s)}),this.h.attachEmptyPacketListener("hand_gestures",i=>{ze(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{this.handedness.push(...E1(i)),ze(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};function C1(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}Fn.prototype.recognizeForVideo=Fn.prototype.Ya,Fn.prototype.recognize=Fn.prototype.Xa,Fn.prototype.setOptions=Fn.prototype.A,Fn.createFromModelPath=function(t,e){return At(Fn,t,{baseOptions:{modelAssetPath:e}})},Fn.createFromModelBuffer=function(t,e){return At(Fn,t,{baseOptions:{modelAssetBuffer:e}})},Fn.createFromOptions=function(t,e){return At(Fn,t,e)},Fn.HAND_CONNECTIONS=$p,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS",Fn.HAND_CONNECTIONS);var En=class extends ei{constructor(t,e){super(new Ci(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ke(t=this.i=new Pp,0,1,e=new qt),this.v=new Ip,Ke(this.i,0,3,this.v),this.m=new mx,Ke(this.i,0,2,this.m),Wi(this.m,3,1),Je(this.m,2,.5),Je(this.v,2,.5),Je(this.i,4,.5)}D(){return"HandLandmarker"}get baseOptions(){return Et(this.i,qt,1)}set baseOptions(t){Ke(this.i,0,1,t)}A(t){return"numHands"in t&&Wi(this.m,3,t.numHands??1),"minHandDetectionConfidence"in t&&Je(this.m,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Je(this.i,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Je(this.v,2,t.minHandPresenceConfidence??.5),this.l(t)}H(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ri(this,t,e),C1(this)}I(t,e,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Yi(this,t,n,e),C1(this)}u(){var t=new ni;Xt(t,"image_in"),Xt(t,"norm_rect"),Rt(t,"hand_landmarks"),Rt(t,"world_hand_landmarks"),Rt(t,"handedness");var e=new ti;qi(e,nA,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Gt(n,"IMAGE:image_in"),Gt(n,"NORM_RECT:norm_rect"),bt(n,"LANDMARKS:hand_landmarks"),bt(n,"WORLD_LANDMARKS:world_hand_landmarks"),bt(n,"HANDEDNESS:handedness"),n.A(e),pi(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=fl(r),this.landmarks.push(pl(i));ze(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{ze(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=va(r),this.worldLandmarks.push(ya(i));ze(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{ze(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{var r=this.handedness,a=r.push,o=[];for(let l of i){i=pu(l);let c=[];for(let h of i.h())c.push({score:Pn(h,2)??0,index:di(h,1)??0??-1,categoryName:yn(zt(h,3))??""??"",displayName:yn(zt(h,4))??""??""});o.push(c)}a.call(r,...o),ze(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};En.prototype.detectForVideo=En.prototype.I,En.prototype.detect=En.prototype.H,En.prototype.setOptions=En.prototype.A,En.createFromModelPath=function(t,e){return At(En,t,{baseOptions:{modelAssetPath:e}})},En.createFromModelBuffer=function(t,e){return At(En,t,{baseOptions:{modelAssetBuffer:e}})},En.createFromOptions=function(t,e){return At(En,t,e)},En.HAND_CONNECTIONS=$p,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS",En.HAND_CONNECTIONS);var $x=Ei([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function R1(t){t.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function I1(t){try{if(!t.G)return t.i;t.G(t.i)}finally{_u(t)}}function Sh(t,e){t=fl(t),e.push(pl(t))}var xt=class extends ei{constructor(t,e){super(new Ci(t,e),"input_frames_image",null,!1),this.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Ke(t=this.m=new bx,0,1,e=new qt),this.Z=new Ip,Ke(this.m,0,2,this.Z),this.Aa=new iA,Ke(this.m,0,3,this.Aa),this.v=new mu,Ke(this.m,0,4,this.v),this.P=new dx,Ke(this.m,0,5,this.P),this.C=new vx,Ke(this.m,0,6,this.C),this.aa=new yx,Ke(this.m,0,7,this.aa),Je(this.v,2,.5),Je(this.v,3,.3),Je(this.P,2,.5),Je(this.C,2,.5),Je(this.C,3,.3),Je(this.aa,2,.5),Je(this.Z,2,.5)}D(){return"HolisticLandmarker"}get baseOptions(){return Et(this.m,qt,1)}set baseOptions(t){Ke(this.m,0,1,t)}A(t){return"minFaceDetectionConfidence"in t&&Je(this.v,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&Je(this.v,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&Je(this.P,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&Je(this.C,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&Je(this.C,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&Je(this.aa,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&Je(this.Z,2,t.minHandLandmarksConfidence??.5),this.l(t)}H(t,e,n){var i=typeof e!="function"?e:{};return this.G=typeof e=="function"?e:n,R1(this),Ri(this,t,i),I1(this)}I(t,e,n,i){var s=typeof n!="function"?n:{};return this.G=typeof n=="function"?n:i,R1(this),Yi(this,t,s,e),I1(this)}u(){var t=new ni;Xt(t,"input_frames_image"),Rt(t,"pose_landmarks"),Rt(t,"pose_world_landmarks"),Rt(t,"face_landmarks"),Rt(t,"left_hand_landmarks"),Rt(t,"left_hand_world_landmarks"),Rt(t,"right_hand_landmarks"),Rt(t,"right_hand_world_landmarks");var e=new ti,n=new Gg;Qn(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))lt(s,2,nu(r,0,el));else{if(!(typeof r=="string"||r instanceof Gi||Zf(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");ol(s,2,Jh(r,!1),wr())}})(n,this.m.h());var i=new zn;Qn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),tl(i,8,Gg,n),Gt(i,"IMAGE:input_frames_image"),bt(i,"POSE_LANDMARKS:pose_landmarks"),bt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),bt(i,"FACE_LANDMARKS:face_landmarks"),bt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),bt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),bt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),bt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.A(e),pi(t,i),gu(this,t),this.h.attachProtoListener("pose_landmarks",(s,r)=>{Sh(s,this.i.poseLandmarks),ze(this,r)}),this.h.attachEmptyPacketListener("pose_landmarks",s=>{ze(this,s)}),this.h.attachProtoListener("pose_world_landmarks",(s,r)=>{var a=this.i.poseWorldLandmarks;s=va(s),a.push(ya(s)),ze(this,r)}),this.h.attachEmptyPacketListener("pose_world_landmarks",s=>{ze(this,s)}),this.outputPoseSegmentationMasks&&(bt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Ra(this,"pose_segmentation_mask"),this.h.ha("pose_segmentation_mask",(s,r)=>{this.i.poseSegmentationMasks=[La(this,s,!0,!this.G)],ze(this,r)}),this.h.attachEmptyPacketListener("pose_segmentation_mask",s=>{this.i.poseSegmentationMasks=[],ze(this,s)})),this.h.attachProtoListener("face_landmarks",(s,r)=>{Sh(s,this.i.faceLandmarks),ze(this,r)}),this.h.attachEmptyPacketListener("face_landmarks",s=>{ze(this,s)}),this.outputFaceBlendshapes&&(Rt(t,"extra_blendshapes"),bt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.h.attachProtoListener("extra_blendshapes",(s,r)=>{var a=this.i.faceBlendshapes;this.outputFaceBlendshapes&&(s=pu(s),a.push(Up(s.h()??[]))),ze(this,r)}),this.h.attachEmptyPacketListener("extra_blendshapes",s=>{ze(this,s)})),this.h.attachProtoListener("left_hand_landmarks",(s,r)=>{Sh(s,this.i.leftHandLandmarks),ze(this,r)}),this.h.attachEmptyPacketListener("left_hand_landmarks",s=>{ze(this,s)}),this.h.attachProtoListener("left_hand_world_landmarks",(s,r)=>{var a=this.i.leftHandWorldLandmarks;s=va(s),a.push(ya(s)),ze(this,r)}),this.h.attachEmptyPacketListener("left_hand_world_landmarks",s=>{ze(this,s)}),this.h.attachProtoListener("right_hand_landmarks",(s,r)=>{Sh(s,this.i.rightHandLandmarks),ze(this,r)}),this.h.attachEmptyPacketListener("right_hand_landmarks",s=>{ze(this,s)}),this.h.attachProtoListener("right_hand_world_landmarks",(s,r)=>{var a=this.i.rightHandWorldLandmarks;s=va(s),a.push(ya(s)),ze(this,r)}),this.h.attachEmptyPacketListener("right_hand_world_landmarks",s=>{ze(this,s)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};xt.prototype.detectForVideo=xt.prototype.I,xt.prototype.detect=xt.prototype.H,xt.prototype.setOptions=xt.prototype.A,xt.createFromModelPath=function(t,e){return At(xt,t,{baseOptions:{modelAssetPath:e}})},xt.createFromModelBuffer=function(t,e){return At(xt,t,{baseOptions:{modelAssetBuffer:e}})},xt.createFromOptions=function(t,e){return At(xt,t,e)},xt.HAND_CONNECTIONS=$p,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS",xt.HAND_CONNECTIONS),xt.POSE_CONNECTIONS=$x,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS",xt.POSE_CONNECTIONS),xt.FACE_LANDMARKS_LIPS=Gp,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS",xt.FACE_LANDMARKS_LIPS),xt.FACE_LANDMARKS_LEFT_EYE=Vp,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE",xt.FACE_LANDMARKS_LEFT_EYE),xt.FACE_LANDMARKS_LEFT_EYEBROW=Hp,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",xt.FACE_LANDMARKS_LEFT_EYEBROW),xt.FACE_LANDMARKS_LEFT_IRIS=Hx,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS",xt.FACE_LANDMARKS_LEFT_IRIS),xt.FACE_LANDMARKS_RIGHT_EYE=Wp,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE",xt.FACE_LANDMARKS_RIGHT_EYE),xt.FACE_LANDMARKS_RIGHT_EYEBROW=Xp,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",xt.FACE_LANDMARKS_RIGHT_EYEBROW),xt.FACE_LANDMARKS_RIGHT_IRIS=Wx,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS",xt.FACE_LANDMARKS_RIGHT_IRIS),xt.FACE_LANDMARKS_FACE_OVAL=qp,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL",xt.FACE_LANDMARKS_FACE_OVAL),xt.FACE_LANDMARKS_CONTOURS=Xx,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS",xt.FACE_LANDMARKS_CONTOURS),xt.FACE_LANDMARKS_TESSELATION=qx,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION",xt.FACE_LANDMARKS_TESSELATION);var hi=class extends ei{constructor(t,e){super(new Ci(t,e),"input_image","norm_rect",!0),this.m={classifications:[]},Ke(t=this.i=new Mx,0,1,e=new qt)}D(){return"ImageClassifier"}get baseOptions(){return Et(this.i,qt,1)}set baseOptions(t){Ke(this.i,0,1,t)}A(t){return Ke(this.i,0,2,Ff(t,Et(this.i,Cp,2))),this.l(t)}Ga(t,e){return this.m={classifications:[]},Ri(this,t,e),this.m}Ha(t,e,n){return this.m={classifications:[]},Yi(this,t,n,e),this.m}u(){var t=new ni;Xt(t,"input_image"),Xt(t,"norm_rect"),Rt(t,"classifications");var e=new ti;qi(e,sA,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Gt(n,"IMAGE:input_image"),Gt(n,"NORM_RECT:norm_rect"),bt(n,"CLASSIFICATIONS:classifications"),n.A(e),pi(t,n),this.h.attachProtoListener("classifications",(i,s)=>{this.m=pA(Ww(i)),ze(this,s)}),this.h.attachEmptyPacketListener("classifications",i=>{ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};hi.prototype.classifyForVideo=hi.prototype.Ha,hi.prototype.classify=hi.prototype.Ga,hi.prototype.setOptions=hi.prototype.A,hi.createFromModelPath=function(t,e){return At(hi,t,{baseOptions:{modelAssetPath:e}})},hi.createFromModelBuffer=function(t,e){return At(hi,t,{baseOptions:{modelAssetBuffer:e}})},hi.createFromOptions=function(t,e){return At(hi,t,e)};var jn=class extends ei{constructor(t,e){super(new Ci(t,e),"image_in","norm_rect",!0),this.i=new Sx,this.embeddings={embeddings:[]},Ke(t=this.i,0,1,e=new qt)}D(){return"ImageEmbedder"}get baseOptions(){return Et(this.i,qt,1)}set baseOptions(t){Ke(this.i,0,1,t)}A(t){var e=this.i,n=Et(this.i,Zg,2);if(n=n?n.clone():new Zg,t.l2Normalize!==void 0){var i=t.l2Normalize;lt(n,1,i==null?i:Dh(i))}else"l2Normalize"in t&&lt(n,1);return t.quantize!==void 0?lt(n,2,(i=t.quantize)==null?i:Dh(i)):"quantize"in t&&lt(n,2),Ke(e,0,2,n),this.l(t)}Na(t,e){return Ri(this,t,e),this.embeddings}Oa(t,e,n){return Yi(this,t,n,e),this.embeddings}u(){var t=new ni;Xt(t,"image_in"),Xt(t,"norm_rect"),Rt(t,"embeddings_out");var e=new ti;qi(e,rA,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Gt(n,"IMAGE:image_in"),Gt(n,"NORM_RECT:norm_rect"),bt(n,"EMBEDDINGS:embeddings_out"),n.A(e),pi(t,n),this.h.attachProtoListener("embeddings_out",(i,s)=>{i=Yw(i),this.embeddings=(function(r){return{embeddings:Ir(r,$w,1).map(a=>{var o={headIndex:di(a,3)??0??-1,headName:yn(zt(a,4))??""??""};if(c_(a,1,Ch))a=xr(a=Cf(a,Xw,1,Ch),1,Jn),o.floatEmbedding=a.slice();else{let l=new Uint8Array(0);o.quantizedEmbedding=Cf(a,qw,2,Ch)?.h()?.i()??l}return o}),timestampMs:Ix(zt(r,2,void 0,Fh)??o_)}})(i),ze(this,s)}),this.h.attachEmptyPacketListener("embeddings_out",i=>{ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};jn.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=e1(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=e1(Qg(t.quantizedEmbedding),Qg(e.quantizedEmbedding))}return t},jn.prototype.embedForVideo=jn.prototype.Oa,jn.prototype.embed=jn.prototype.Na,jn.prototype.setOptions=jn.prototype.A,jn.createFromModelPath=function(t,e){return At(jn,t,{baseOptions:{modelAssetPath:e}})},jn.createFromModelBuffer=function(t,e){return At(jn,t,{baseOptions:{modelAssetBuffer:e}})},jn.createFromOptions=function(t,e){return At(jn,t,e)};var qf=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach(t=>{t.close()}),this.categoryMask?.close()}};function LA(t){var e=(function(n){return Ir(n,zn,1)})(t.ka()).filter(n=>(yn(zt(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));if(t.v=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(Et(e[0],ti,7)?.u()?.h()??new Map).forEach((n,i)=>{t.v[Number(i)]=yn(zt(n,1))??""})}function P1(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function L1(t){try{let e=new qf(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.m)return e;t.m(e)}finally{_u(t)}}qf.prototype.close=qf.prototype.close;var On=class extends ei{constructor(t,e){super(new Ci(t,e),"image_in","norm_rect",!1),this.v=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new Dp,this.C=new wx,Ke(this.i,0,3,this.C),Ke(t=this.i,0,1,e=new qt)}D(){return"ImageSegmenter"}get baseOptions(){return Et(this.i,qt,1)}set baseOptions(t){Ke(this.i,0,1,t)}A(t){return t.displayNamesLocale!==void 0?lt(this.i,2,ps(t.displayNamesLocale)):"displayNamesLocale"in t&&lt(this.i,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.l(t)}M(){LA(this)}segment(t,e,n){var i=typeof e!="function"?e:{};return this.m=typeof e=="function"?e:n,P1(this),Ri(this,t,i),L1(this)}cb(t,e,n,i){var s=typeof n!="function"?n:{};return this.m=typeof n=="function"?n:i,P1(this),Yi(this,t,s,e),L1(this)}Ra(){return this.v}u(){var t=new ni;Xt(t,"image_in"),Xt(t,"norm_rect");var e=new ti;qi(e,Tx,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Gt(n,"IMAGE:image_in"),Gt(n,"NORM_RECT:norm_rect"),n.A(e),pi(t,n),gu(this,t),this.outputConfidenceMasks&&(Rt(t,"confidence_masks"),bt(n,"CONFIDENCE_MASKS:confidence_masks"),Ra(this,"confidence_masks"),this.h.ia("confidence_masks",(i,s)=>{this.confidenceMasks=i.map(r=>La(this,r,!0,!this.m)),ze(this,s)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],ze(this,i)})),this.outputCategoryMask&&(Rt(t,"category_mask"),bt(n,"CATEGORY_MASK:category_mask"),Ra(this,"category_mask"),this.h.ha("category_mask",(i,s)=>{this.categoryMask=La(this,i,!1,!this.m),ze(this,s)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,ze(this,i)})),Rt(t,"quality_scores"),bt(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,s)=>{this.qualityScores=i,ze(this,s)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};On.prototype.getLabels=On.prototype.Ra,On.prototype.segmentForVideo=On.prototype.cb,On.prototype.segment=On.prototype.segment,On.prototype.setOptions=On.prototype.A,On.createFromModelPath=function(t,e){return At(On,t,{baseOptions:{modelAssetPath:e}})},On.createFromModelBuffer=function(t,e){return At(On,t,{baseOptions:{modelAssetBuffer:e}})},On.createFromOptions=function(t,e){return At(On,t,e)};var NA={0:0,1:1,2:2,3:3};function vf(){return Fp()?void 0:document.createElement("canvas")}var Bn=class extends Kh{constructor(t,e){super(new TA(t,e)),this.v=new Lr,this.delegate="CPU",this.i=0,this.baseOptions=new qt,this.C=this.m=0}D(){return"InteractiveSegmenter"}get j(){return this.h.j}A(t){return this.delegate=t.baseOptions?.delegate??"CPU",super.l(t)}eb(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e;if(this.m!==0&&(this.j._free(this.m),this.m=0),!(e=typeof ImageData<"u"&&t instanceof ImageData))if(typeof t!="object"||t===null)e=!1;else{e=t.data;var n=t.width,i=t.height;e=Number.isInteger(n)&&n>0&&Number.isInteger(i)&&i>0&&(e instanceof Uint8ClampedArray||e instanceof Uint8Array)}if(e)e=t.width,n=t.height,t=t.data;else{if([e,n]=Op(t),typeof OffscreenCanvas<"u")i=new OffscreenCanvas(e,n);else{if(typeof document>"u")throw Error("Canvas is not supported in this environment.");i=document.createElement("canvas")}if(i.width=e,i.height=n,!(i=i.getContext("2d")))throw Error("Canvas 2D context is not supported in this environment.");i.drawImage(t,0,0),t=i.getImageData(0,0,e,n).data}if(!t)throw Error("Unsupported image source or failed to extract image pixels.");i=(function({Wa:r,width:a,height:o}){if(a<=0||o<=0)throw Error(`Invalid image dimensions: ${a}x${o}. Dimensions must be positive.`);if(r%(a*o)!==0)throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${r} is not a multiple of the number of pixels (${a*o}).`);if((r/=a*o)!==4&&r!==3&&r!==1)throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${r}. Expected 1, 3, or 4.`);return r})({Wa:t.length,width:e,height:n});var s=this.j._malloc(t.length);if(this.j.HEAPU8.set(t,s),this.m=s,!this.j._interactive_segmenter_set_image(this.i,s,e,n,i))throw Error("Failed to set image on native engine.")}segment(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e=(function(c){c=c.map(({isCompleted:d,brushMode:u,point:f})=>{u=NA[u]??0,f=f.map(({x,y:g})=>{var m=new oA;return _a(m,1,x),_a(m,2,g),m});var p=new lA;return Rf(p,d),ol(p,1,gs(u),0),Ef(p,2,f),p});var h=new cA;return Ef(h,1,c),hA(h)})(t);t=this.j._malloc(e.length),this.j.HEAPU8.set(e,t);var n=this.j._malloc(12),i=n+4,s=n+8,r=0,a=this.C++;try{if(this.o)if(this.delegate==="GPU"){var o=this.o;++o.h.U,o.i.set(a,performance.now())}else{var l=this.o;++l.h.R,l.i.set(a,performance.now())}if((r=this.j._interactive_segmenter_segment(this.i,t,e.length,n,i,s))===0)throw Error("Segmentation failed.");this.o?.za(a);let c=this.j.HEAPU32[n/4],h=this.j.HEAPU32[i/4],d=new Float32Array(this.j.HEAPU8.buffer,r,this.j.HEAPU32[s/4]/4),u=new Float32Array(d);if(o=c*h,(u instanceof Uint8Array||u instanceof Float32Array)&&u.length!==o)throw Error("Unsupported channel count: "+u.length/o);return new Qt([u],!0,!1,this.h.j.canvas??void 0,this.v,c,h)}finally{t!==0&&this.j._free(t),n!==0&&this.j._free(n),r!==0&&this.j._free(r)}}u(){this.i!==0&&(this.o?.xa(),this.j._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.j._free(this.m),this.m=0);var t=new qh;if(this.delegate==="GPU"){var e=new J_;wi(t,2,ms,e)}else Wi(e=new Dw,1,4),wi(t,1,ms,e);if(Ke(this.baseOptions,0,3,t),t=Kw(this.baseOptions),e=this.j._malloc(t.length),this.j.HEAPU8.set(t,e),this.i=this.j._interactive_segmenter_create(e,t.length),this.j._free(e),this.i===0)throw Error("Failed to create native InteractiveSegmenter engine.");this.o?.ya()}close(){this.i!==0&&(this.j._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.j._free(this.m),this.m=0),this.v.close(),super.close()}};Bn.prototype.close=Bn.prototype.close,Bn.prototype.segment=Bn.prototype.segment,Bn.prototype.setImage=Bn.prototype.eb,Bn.prototype.setOptions=Bn.prototype.A,Bn.createFromModelPath=function(t,e){return Rh(Bn,vf(),t,{baseOptions:{modelAssetPath:e}})},Bn.createFromModelBuffer=function(t,e){return Rh(Bn,vf(),t,{baseOptions:{modelAssetBuffer:e}})},Bn.createFromOptions=function(t,e){var n=e.canvas??vf();return Rh(Bn,n,t,e)};var $f=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach(t=>{t.close()}),this.categoryMask?.close()}};$f.prototype.close=$f.prototype.close;var Bi=class extends ei{constructor(t,e){super(new Ci(t,e),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new Dp,this.v=new wx,Ke(this.i,0,3,this.v),Ke(t=this.i,0,1,e=new qt)}D(){return"InteractiveSegmenterLegacy"}get baseOptions(){return Et(this.i,qt,1)}set baseOptions(t){Ke(this.i,0,1,t)}A(t){return"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.l(t)}segment(t,e,n,i){var s=typeof n!="function"?n:{};if(this.m=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.J+1,i=new Ex,e.keypoint&&e.scribble)throw Error("Cannot provide both keypoint and scribble.");if(e.keypoint){var r=new gf;Rf(r,!0),_a(r,1,e.keypoint.x),_a(r,2,e.keypoint.y),wi(i,1,Uf,r)}else{if(!e.scribble)throw Error("Must provide either a keypoint or a scribble.");{let o=new uA;for(r of e.scribble)Rf(e=new gf,!0),_a(e,1,r.x),_a(e,2,r.y),tl(o,1,gf,e);wi(i,2,Uf,o)}}this.h.addProtoToStream(i.h(),"mediapipe.tasks.vision.interactive_segmenter_legacy.proto.RegionOfInterest","roi_in",n),Ri(this,t,s);e:{try{let o=new $f(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.m){var a=o;break e}this.m(o)}finally{_u(this)}a=void 0}return a}u(){var t=new ni;Xt(t,"image_in"),Xt(t,"roi_in"),Xt(t,"norm_rect_in");var e=new ti;qi(e,Tx,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.interactive_segmenter_legacy.InteractiveSegmenterLegacyGraph"),Gt(n,"IMAGE:image_in"),Gt(n,"ROI:roi_in"),Gt(n,"NORM_RECT:norm_rect_in"),n.A(e),pi(t,n),gu(this,t),this.outputConfidenceMasks&&(Rt(t,"confidence_masks"),bt(n,"CONFIDENCE_MASKS:confidence_masks"),Ra(this,"confidence_masks"),this.h.ia("confidence_masks",(i,s)=>{this.confidenceMasks=i.map(r=>La(this,r,!0,!this.m)),ze(this,s)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],ze(this,i)})),this.outputCategoryMask&&(Rt(t,"category_mask"),bt(n,"CATEGORY_MASK:category_mask"),Ra(this,"category_mask"),this.h.ha("category_mask",(i,s)=>{this.categoryMask=La(this,i,!1,!this.m),ze(this,s)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,ze(this,i)})),Rt(t,"quality_scores"),bt(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,s)=>{this.qualityScores=i,ze(this,s)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Bi.prototype.segment=Bi.prototype.segment,Bi.prototype.setOptions=Bi.prototype.A,Bi.createFromModelPath=function(t,e){return At(Bi,t,{baseOptions:{modelAssetPath:e}})},Bi.createFromModelBuffer=function(t,e){return At(Bi,t,{baseOptions:{modelAssetBuffer:e}})},Bi.createFromOptions=function(t,e){return At(Bi,t,e)};var ui=class extends ei{constructor(t,e){super(new Ci(t,e),"input_frame_gpu","norm_rect",!1),this.m={detections:[]},Ke(t=this.i=new Cx,0,1,e=new qt)}D(){return"ObjectDetector"}get baseOptions(){return Et(this.i,qt,1)}set baseOptions(t){Ke(this.i,0,1,t)}A(t){return t.displayNamesLocale!==void 0?lt(this.i,2,ps(t.displayNamesLocale)):"displayNamesLocale"in t&&lt(this.i,2),t.maxResults!==void 0?Wi(this.i,3,t.maxResults):"maxResults"in t&&lt(this.i,3),t.scoreThreshold!==void 0?Je(this.i,4,t.scoreThreshold):"scoreThreshold"in t&&lt(this.i,4),t.categoryAllowlist!==void 0?Bh(this.i,5,t.categoryAllowlist):"categoryAllowlist"in t&&lt(this.i,5),t.categoryDenylist!==void 0?Bh(this.i,6,t.categoryDenylist):"categoryDenylist"in t&&lt(this.i,6),this.l(t)}H(t,e){return this.m={detections:[]},Ri(this,t,e),this.m}I(t,e,n){return this.m={detections:[]},Yi(this,t,n,e),this.m}u(){var t=new ni;Xt(t,"input_frame_gpu"),Xt(t,"norm_rect"),Rt(t,"detections");var e=new ti;qi(e,dA,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Gt(n,"IMAGE:input_frame_gpu"),Gt(n,"NORM_RECT:norm_rect"),bt(n,"DETECTIONS:detections"),n.A(e),pi(t,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=lx(r),this.m.detections.push(Px(i));ze(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};ui.prototype.detectForVideo=ui.prototype.I,ui.prototype.detect=ui.prototype.H,ui.prototype.setOptions=ui.prototype.A,ui.createFromModelPath=async function(t,e){return At(ui,t,{baseOptions:{modelAssetPath:e}})},ui.createFromModelBuffer=function(t,e){return At(ui,t,{baseOptions:{modelAssetBuffer:e}})},ui.createFromOptions=function(t,e){return At(ui,t,e)};var Yf=class{constructor(t,e,n){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach(t=>{t.close()})}};function N1(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function D1(t){try{let e=new Yf(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.v)return e;t.v(e)}finally{_u(t)}}Yf.prototype.close=Yf.prototype.close;var kn=class extends ei{constructor(t,e){super(new Ci(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Ke(t=this.i=new Rx,0,1,e=new qt),this.C=new yx,Ke(this.i,0,3,this.C),this.m=new vx,Ke(this.i,0,2,this.m),Wi(this.m,4,1),Je(this.m,2,.5),Je(this.C,2,.5),Je(this.i,4,.5)}D(){return"PoseLandmarker"}get baseOptions(){return Et(this.i,qt,1)}set baseOptions(t){Ke(this.i,0,1,t)}A(t){return"numPoses"in t&&Wi(this.m,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&Je(this.m,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&Je(this.i,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&Je(this.C,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.l(t)}H(t,e,n){var i=typeof e!="function"?e:{};return this.v=typeof e=="function"?e:n,N1(this),Ri(this,t,i),D1(this)}I(t,e,n,i){var s=typeof n!="function"?n:{};return this.v=typeof n=="function"?n:i,N1(this),Yi(this,t,s,e),D1(this)}u(){var t=new ni;Xt(t,"image_in"),Xt(t,"norm_rect"),Rt(t,"normalized_landmarks"),Rt(t,"world_landmarks"),Rt(t,"segmentation_masks");var e=new ti;qi(e,fA,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Gt(n,"IMAGE:image_in"),Gt(n,"NORM_RECT:norm_rect"),bt(n,"NORM_LANDMARKS:normalized_landmarks"),bt(n,"WORLD_LANDMARKS:world_landmarks"),n.A(e),pi(t,n),gu(this,t),this.h.attachProtoVectorListener("normalized_landmarks",(i,s)=>{this.landmarks=[];for(let r of i)i=fl(r),this.landmarks.push(pl(i));ze(this,s)}),this.h.attachEmptyPacketListener("normalized_landmarks",i=>{this.landmarks=[],ze(this,i)}),this.h.attachProtoVectorListener("world_landmarks",(i,s)=>{this.worldLandmarks=[];for(let r of i)i=va(r),this.worldLandmarks.push(ya(i));ze(this,s)}),this.h.attachEmptyPacketListener("world_landmarks",i=>{this.worldLandmarks=[],ze(this,i)}),this.outputSegmentationMasks&&(bt(n,"SEGMENTATION_MASK:segmentation_masks"),Ra(this,"segmentation_masks"),this.h.ia("segmentation_masks",(i,s)=>{this.segmentationMasks=i.map(r=>La(this,r,!0,!this.v)),ze(this,s)}),this.h.attachEmptyPacketListener("segmentation_masks",i=>{this.segmentationMasks=[],ze(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};kn.prototype.detectForVideo=kn.prototype.I,kn.prototype.detect=kn.prototype.H,kn.prototype.setOptions=kn.prototype.A,kn.createFromModelPath=function(t,e){return At(kn,t,{baseOptions:{modelAssetPath:e}})},kn.createFromModelBuffer=function(t,e){return At(kn,t,{baseOptions:{modelAssetBuffer:e}})},kn.createFromOptions=function(t,e){return At(kn,t,e)},kn.POSE_CONNECTIONS=$x,Bt("module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS",kn.POSE_CONNECTIONS);var Yx=(t,e)=>1/(1+1/(2*Math.PI*t*e)),gl=class{constructor(e=1.2,n=.02,i=1){this.minCutoff=e;this.beta=n;this.dCutoff=i;this.x=null;this.dx=[];this.t=0}filter(e,n){if(!this.x||e.length!==this.x.length)return this.x=e.slice(),this.dx=e.map(()=>0),this.t=n,e.slice();let i=Math.max(.001,n-this.t);this.t=n;let s=Yx(this.dCutoff,i);for(let r=0;r<e.length;r++){let a=(e[r]-this.x[r])/i;this.dx[r]+=s*(a-this.dx[r]);let o=Yx(this.minCutoff+this.beta*Math.abs(this.dx[r]),i);this.x[r]+=o*(e[r]-this.x[r])}return this.x.slice()}reset(){this.x=null}};var DA="1.2.3";function UA(){let t=window.sp||{},e=typeof t.keepsakeTryonWasm=="string"?t.keepsakeTryonWasm:`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${DA}/wasm`,n=typeof t.keepsakeTryonModel=="string"?t.keepsakeTryonModel:"https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";return{wasm:e,model:n}}async function Zx(t,e,n){let i=await fetch(t);if(!i.ok||!i.body)throw Error(`${t}: ${i.status}`);let s=Number(i.headers.get("content-length"))||e,r=i.body.getReader(),a=[],o=0;for(;;){let{done:h,value:d}=await r.read();if(h)break;a.push(d),o+=d.length,n(Math.min(o,s))}let l=new Uint8Array(o),c=0;for(let h of a)l.set(h,c),c+=h.length;return l}var Va=null;function Jx(t){return Va||(Va=(async()=>{let{wasm:e,model:n}=UA(),i=await us.forVisionTasks(e),s={wasm:34e5,model:78e5},r={wasm:0,model:0},a=()=>t?.((r.wasm+r.model)/(s.wasm+s.model)),[,o]=await Promise.all([Zx(i.wasmBinaryPath,s.wasm,c=>{r.wasm=c,a()}).catch(()=>null),Zx(n,s.model,c=>{r.model=c,a()})]),l=c=>En.createFromOptions(i,{baseOptions:{modelAssetBuffer:o,delegate:c},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.6,minHandPresenceConfidence:.6,minTrackingConfidence:.5});try{return await l("GPU")}catch(c){return console.warn("[tryon] GPU \uC704\uC784 \uC2E4\uD328, CPU \uB85C \uC804\uD658",c),await l("CPU")}})(),Va.catch(()=>{Va=null}),Va)}var yu=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],FA=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],Mu=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Kx=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],OA=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],bu=t=>Mu(t,1/(Math.hypot(t[0],t[1],t[2])||1)),Yp=.062,jx=.35,BA=.1,kA=[[0,5],[0,9],[0,13],[0,17],[5,17],[5,9],[13,17]],Su=class{constructor(e){this.landmarker=e;this.posFilter=new gl(1.4,6);this.axesFilter=new gl(1.1,.6);this.lost=0;this.debug=null}reset(){this.lost=0,this.posFilter.reset(),this.axesFilter.reset()}update(e,n,i,s,r){let a;try{a=this.landmarker.detectForVideo(e,n)}catch{return null}let o=a.landmarks?.[0],l=a.worldLandmarks?.[0];if(!o||!l)return++this.lost>8&&(this.posFilter.reset(),this.axesFilter.reset()),null;this.lost=0,this.debug={lm:o,wl:l};let c=X=>[o[X].x*i,o[X].y*s],h=X=>[l[X].x,l[X].y,l[X].z],d=Yp/(Math.hypot(...yu(h(5),h(17)))||Yp),u=0;for(let[X,j]of kA){let re=Math.hypot(...yu(h(X),h(j)))*d;re>.02&&(u=Math.max(u,Math.hypot(c(X)[0]-c(j)[0],c(X)[1]-c(j)[1])/re))}if(!u)return null;let f=r/u;if(f<.06||f>2)return null;let p=(X,j)=>[(c(X)[0]-c(j)[0])/u,(c(X)[1]-c(j)[1])/u,(h(X)[2]-h(j)[2])*d*BA],x=bu(p(0,9)),g=Math.max(-jx,Math.min(jx,x[2])),m=Math.hypot(x[0],x[1])||1,S=Math.sqrt(1-g*g)/m;x=[x[0]*S,x[1]*S,g];let w=p(5,17),v=bu(yu(w,Mu(x,Kx(w,x)))),[R,A]=c(0),_=FA([(R-i/2)*f/r,(A-s/2)*f/r,f],Mu(x,.015)),b=X=>[X[0],-X[1],-X[2]],z=b(_),P=b(x),H=b(v),V=n/1e3,se=this.posFilter.filter(z,V),I=this.axesFilter.filter([...P,...H],V),Y=bu([I[0],I[1],I[2]]),Z=[I[3],I[4],I[5]];Z=bu(yu(Z,Mu(Y,Kx(Z,Y))));let q=Yp;return{position:se,across:Z,normal:OA(Y,Z),axis:Y,halfWidth:q*.5,halfDepth:q*.36}}};var wu={close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',flip:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><path d="M9.5 13.5a2.5 2.5 0 0 0 4.6 1.3M14.5 12.5a2.5 2.5 0 0 0-4.6-1.3"/><path d="M14.4 15.6l-.3-.8.8-.2M9.6 10.4l.3.8-.8.2"/></svg>'},zA=`
.sp-to,.sp-to *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
.sp-to{position:fixed;inset:0;z-index:2147482500;background:${Yt.pageBg};color:${Yt.text};font-size:12px;line-height:1.6;font-family:inherit;opacity:0;transition:opacity .35s ease;overscroll-behavior:contain;-webkit-user-select:none;user-select:none}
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
.sp-to-sub{margin:4px 0 22px;color:${Yt.textMuted};font-size:12px;word-break:keep-all}
.sp-to-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 0;border-top:1px solid ${dn.lightGrey}}
.sp-to-row>span{font-size:13px;white-space:nowrap}
.sp-to-row>span b{font-weight:400;color:${Yt.textMuted};margin-right:6px}
.sp-to-opts{display:flex;gap:16px;flex-wrap:wrap;justify-content:flex-end}
.sp-to-opt{font-size:12px;color:${Yt.textMuted};transition:color .2s}
.sp-to-opt.is-on{color:${Yt.text};font-weight:700}
.sp-to-opt:disabled{color:${Yt.filterInactive};cursor:default}
.sp-to-opt small{font-size:10px;margin-left:4px}
.sp-to-chips{display:flex;gap:8px}
.sp-to .sp-to-chip{width:26px;height:26px;border:1px solid #e0e0e0;padding:4px}
.sp-to-chip i{display:block;width:100%;height:100%}
.sp-to .sp-to-chip.is-on{border-color:${Yt.text}}
.sp-to-charms{font-size:12px;color:${Yt.textMuted};text-align:right;word-break:keep-all}
.sp-to .sp-to-cta{position:relative;display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:22px;padding:13px 25px;background:${Yt.cartBtnBg};border:1px solid ${Yt.cartBtnBg}!important;font-size:12px;letter-spacing:1px;overflow:hidden}
.sp-to-cta:active{border-color:${Yt.btnBorderHover}!important}
@media (hover:hover){.sp-to-cta:hover{border-color:${Yt.btnBorderHover}!important}}
.sp-to .sp-to-cta:disabled{cursor:default;color:${Yt.textMuted}}
.sp-to-progress{position:absolute;left:0;bottom:0;height:2px;background:${Yt.text};opacity:.35;transition:width .3s ease}
.sp-to-note{margin:12px 0 0;font-size:11px;color:${Yt.textMuted};text-align:center;word-break:keep-all}
.sp-to-error{margin:10px 0 0;font-size:11px;color:${Yt.text};text-align:center;word-break:keep-all}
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
.sp-to-actions .is-primary{background:${Yt.cartBtnBg}!important;border-color:${Yt.cartBtnBg}!important;color:${Yt.text}}
.sp-to-actions button:disabled{opacity:.5}
.sp-to-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .45s ease}
.sp-to-flash.is-on{opacity:.85;transition:none}
.sp-to-shot{position:absolute;inset:0;z-index:5;display:none;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px 24px calc(24px + env(safe-area-inset-bottom));background:rgba(20,19,16,.92)}
.sp-to-shot.is-show{display:flex}
.sp-to-shot img{max-width:100%;max-height:70vh;display:block;box-shadow:0 10px 40px rgba(0,0,0,.35)}
.sp-to-shot .sp-to-actions{width:100%;max-width:360px}
`,GA=700;function Qx(t){let e={...t.selection,charms:t.selection.charms.map(E=>({...E}))},n=document.createElement("style");n.textContent=zA,document.head.appendChild(n);let i=document.createElement("div");i.className="sp-to",i.dataset.step="intro",i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-label","\uBE0C\uB808\uC774\uC2AC\uB9BF \uCC29\uC6A9\uD574\uBCF4\uAE30");let s=(E="")=>t.metals.map(D=>`<button type="button" class="sp-to-chip${E}" data-metal="${D.key}" aria-label="${D.label}"><i style="background:${D.swatch}"></i></button>`).join(""),r=t.chains.map(E=>`<button type="button" class="sp-to-opt" data-chain="${E.key}">${E.label}</button>`).join("");i.innerHTML=`
    <div class="sp-to-intro">
      <div class="sp-to-top"><span></span><button type="button" data-act="close" aria-label="\uB2EB\uAE30">${wu.close}</button></div>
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
      <div class="sp-to-top"><button type="button" data-act="back" aria-label="\uC635\uC158\uC73C\uB85C \uB3CC\uC544\uAC00\uAE30">${wu.back}</button><div class="sp-to-top-right"><button type="button" data-act="flip" aria-label="\uCE74\uBA54\uB77C \uC804\uD658">${wu.flip}</button><button type="button" data-act="close" aria-label="\uB2EB\uAE30">${wu.close}</button></div></div>
      <div class="sp-to-viewport"></div>
      <p class="sp-to-hint">\uBC18\uB300\uCABD \uC190\uBAA9\uC744 \uD654\uBA74 \uAC00\uC6B4\uB370\uC5D0<br>\uBE44\uCDB0 \uC8FC\uC138\uC694</p>
      <div class="sp-to-flash"></div>
      <div class="sp-to-dock">
        <div class="sp-to-tools"><div>${s()}</div><button type="button" class="sp-to-shutter" data-act="shot" aria-label="\uC0AC\uC9C4 \uCC0D\uAE30"><i></i></button><div>${r}</div></div>
        <div class="sp-to-actions"><button type="button" data-act="view">\uC0C1\uD488 \uD398\uC774\uC9C0</button><button type="button" class="is-primary" data-act="cart">\uC7A5\uBC14\uAD6C\uB2C8\uC5D0 \uB2F4\uAE30</button></div>
      </div>
      <div class="sp-to-shot"><img alt="\uCC29\uC6A9 \uC0AC\uC9C4"><div class="sp-to-actions"><button type="button" data-act="retake">\uB2E4\uC2DC \uCC0D\uAE30</button><button type="button" class="is-primary" data-act="save">\uC800\uC7A5 \xB7 \uACF5\uC720</button></div></div>
    </div>`,document.body.appendChild(i);let a=E=>i.querySelector(E);a(".sp-to-charms").textContent=t.charmText||"\uD39C\uB358\uD2B8 \uC5C6\uC774 \uCCB4\uC778\uB9CC";let o=document.documentElement.style.overflow;document.documentElement.style.overflow="hidden",requestAnimationFrame(()=>i.classList.add("is-show"));let l=document.createElement("canvas"),c;try{c=new _h(l)}catch(E){console.warn("[tryon] WebGL \uCD08\uAE30\uD654 \uC2E4\uD328",E),a(".sp-to-stage").innerHTML='<p class="sp-to-note" style="padding-top:40%">\uC774 \uAE30\uAE30\uC5D0\uC11C\uB294 3D \uBBF8\uB9AC\uBCF4\uAE30\uB97C \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC544\uC694.</p>',a('[data-act="start"]').disabled=!0;let D=()=>{i.remove(),n.remove(),document.documentElement.style.overflow=o,t.onClose(e)};return i.addEventListener("click",ne=>{ne.target.closest('[data-act="close"]')&&D()}),D}c.setSelection(e);function h(){i.querySelectorAll("[data-metal]").forEach(E=>E.classList.toggle("is-on",E.dataset.metal===e.metal)),i.querySelectorAll("[data-chain]").forEach(E=>E.classList.toggle("is-on",E.dataset.chain===e.chain)),a('[data-act="cart"]').disabled=!e.charms.some(E=>E.kind==="letter")}h();let d=0,u=performance.now(),f=u;function p(){let E=a(".sp-to-stage").getBoundingClientRect(),D=Math.min(2,window.devicePixelRatio||1);c.setSize(Math.round(E.width*D),Math.round(E.height*D)),c.resetCamera()}function x(E){let D=Math.min(.05,(E-u)/1e3);u=E,c.updateTurntable((E-f)/1e3,D),c.render(),d=requestAnimationFrame(x)}function g(){a(".sp-to-stage").appendChild(l),c.setVideo(null),p(),cancelAnimationFrame(d),u=performance.now(),d=requestAnimationFrame(x)}g();let m=a(".sp-to-progress"),S=a('[data-act="start"]'),w=a(".sp-to-error"),v=Jx(E=>{m.style.width=`${Math.round(E*100)}%`}),R=S.querySelector("span"),A=!1;v.then(()=>{A=!0,m.style.width="100%",setTimeout(()=>{m.style.opacity="0"},300),S.disabled=!1,R.textContent="\uCE74\uBA54\uB77C\uB85C \uCC29\uC6A9\uD574\uBCF4\uAE30"},E=>{console.warn("[tryon] \uC190 \uC778\uC2DD \uBAA8\uB378 \uB85C\uB4DC \uC2E4\uD328",E),R.textContent="\uCC29\uC6A9 \uC900\uBE44\uC5D0 \uC2E4\uD328\uD588\uC5B4\uC694",w.textContent="\uB124\uD2B8\uC6CC\uD06C \uC0C1\uD0DC\uB97C \uD655\uC778\uD55C \uB4A4 \uCC3D\uC744 \uB2EB\uACE0 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.",w.hidden=!1});let _=null,b="environment",z=null,P=null,H=0,V=!1,se=0,I=0,Y=0,Z=[0,-1,0],q=null,X=document.createElement("canvas");X.width=X.height=12;let j=X.getContext("2d",{willReadFrequently:!0});function re(){if(!q){Z=[0,-1,0];return}let E=q.beta*Math.PI/180,D=q.gamma*Math.PI/180,ne=[Math.sin(D)*Math.cos(E),-Math.sin(E),-Math.cos(E)*Math.cos(D)],U=(screen.orientation?.angle??0)*Math.PI/180;U&&(ne=[ne[0]*Math.cos(U)+ne[1]*Math.sin(U),-ne[0]*Math.sin(U)+ne[1]*Math.cos(U),ne[2]]),b==="user"&&(ne=[-ne[0],ne[1],-ne[2]]),Z=Z.map((je,it)=>je+(ne[it]-je)*.25);let et=Math.hypot(...Z)||1;Z=Z.map(je=>je/et)}let pe=E=>{E.beta==null||E.gamma==null||(q={beta:E.beta,gamma:E.gamma})};function Le(){if(!P||!j)return;j.drawImage(P,0,0,12,12);let E=j.getImageData(0,0,12,12).data,D=0;for(let ne=0;ne<E.length;ne+=4)D+=.2126*E[ne]+.7152*E[ne+1]+.0722*E[ne+2];c.setAmbient(D/(E.length/4)/255)}function Be(){if(!V||!P||!z)return;let E=performance.now(),D=Math.min(.05,(E-(Y||E))/1e3);Y=E;let ne=P.videoWidth,U=P.videoHeight;if(ne&&U){let et=VA(ne,U);(l.width!==ne||l.height!==U)&&c.setSize(ne,U,et),re();let je=z.update(P,E,ne,U,et);je&&(se=E),a(".sp-to-hint").classList.toggle("is-hide",E-se<GA),c.updateAR(je,Z,D),I++%15===0&&Le(),c.render()}ae()}function ae(){!V||!P||("requestVideoFrameCallback"in P?H=P.requestVideoFrameCallback(Be):H=requestAnimationFrame(Be))}async function be(){if(!A)return;w.hidden=!0,S.disabled=!0;let E=S.querySelector("span");E.textContent="\uCE74\uBA54\uB77C \uC900\uBE44 \uC911\u2026";let D=window.DeviceOrientationEvent,ne=D?.requestPermission?D.requestPermission().catch(()=>"denied"):Promise.resolve("granted");try{if(!navigator.mediaDevices?.getUserMedia)throw Object.assign(Error("unsupported"),{name:"NotSupportedError"});await Ne(),await ne==="granted"&&window.addEventListener("deviceorientation",pe),E.textContent="\uCC29\uC6A9 \uC900\uBE44 \uC911\u2026";let U=await v;z=new Su(U),window.sp.tryonDebug={tracker:z,scene:c},cancelAnimationFrame(d),a(".sp-to-viewport").appendChild(l),c.setVideo(P),c.camera.position.set(0,0,0),c.camera.rotation.set(0,0,0),i.dataset.step="cam",se=0,V=!0,ae()}catch(U){console.warn("[tryon] \uCE74\uBA54\uB77C \uC2DC\uC791 \uC2E4\uD328",U),ee();let et=U.name;w.textContent=et==="NotAllowedError"?"\uCE74\uBA54\uB77C \uAD8C\uD55C\uC774 \uAEBC\uC838 \uC788\uC5B4\uC694. \uBE0C\uB77C\uC6B0\uC800 \uC124\uC815\uC5D0\uC11C \uCE74\uBA54\uB77C\uB97C \uD5C8\uC6A9\uD574 \uC8FC\uC138\uC694.":et==="NotSupportedError"?"\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 \uCE74\uBA54\uB77C\uB97C \uC4F8 \uC218 \uC5C6\uC5B4\uC694. Safari \uB098 Chrome \uC5D0\uC11C \uC5F4\uC5B4 \uC8FC\uC138\uC694.":"\uCE74\uBA54\uB77C\uB97C \uC2DC\uC791\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.",w.hidden=!1}finally{S.disabled=!A,E.textContent=A?"\uCE74\uBA54\uB77C\uB85C \uCC29\uC6A9\uD574\uBCF4\uAE30":"\uB85C\uB529 \uC911\uC785\uB2C8\uB2E4. \uC7A0\uC2DC\uB9CC \uAE30\uB2E4\uB824 \uC8FC\uC138\uC694"}}async function Ne(){ee(),_=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:b,width:{ideal:1280},height:{ideal:720}}}),P=document.createElement("video"),P.muted=!0,P.playsInline=!0,P.setAttribute("playsinline",""),P.srcObject=_,await P.play(),P.videoWidth||await new Promise(E=>P.addEventListener("loadedmetadata",E,{once:!0})),a(".sp-to-cam").classList.toggle("is-front",b==="user")}function ee(){V=!1,P&&"cancelVideoFrameCallback"in P&&P.cancelVideoFrameCallback(H),cancelAnimationFrame(H),_?.getTracks().forEach(E=>E.stop()),_=null,P&&(P.srcObject=null,P=null)}function k(){ee(),i.dataset.step="intro",a(".sp-to-shot").classList.remove("is-show"),g()}function N(){c.render();let E=l.width,D=l.height,ne=l.getBoundingClientRect(),U=Math.max(ne.width/E,ne.height/D),et=ne.width/U,je=ne.height/U,it=document.createElement("canvas");it.width=Math.round(et),it.height=Math.round(je);let ve=it.getContext("2d");b==="user"&&(ve.translate(it.width,0),ve.scale(-1,1)),ve.drawImage(l,(E-et)/2,(D-je)/2,et,je,0,0,it.width,it.height),ve.setTransform(1,0,0,1,0,0);let pt=Math.round(it.width*.022);return ve.font=`${pt}px Mada, sans-serif`,ve.fillStyle="rgba(255,255,255,.78)",ve.letterSpacing=`${pt*.18}px`,ve.fillText("KEEPSAKE STUDIO",pt*1.6,it.height-pt*1.8),new Promise(Xe=>it.toBlob(Xe,"image/jpeg",.92))}let L=null,G="";async function de(){let E=a(".sp-to-flash");E.classList.add("is-on"),requestAnimationFrame(()=>requestAnimationFrame(()=>E.classList.remove("is-on"))),L=await N(),L&&(G&&URL.revokeObjectURL(G),G=URL.createObjectURL(L),a(".sp-to-shot img").src=G,a(".sp-to-shot").classList.add("is-show"))}async function ge(){if(!L)return;let E=new File([L],"keepsake-try-on.jpg",{type:"image/jpeg"}),D=navigator;if(D.share&&D.canShare?.({files:[E]}))try{await D.share({files:[E]});return}catch(U){if(U.name==="AbortError")return}let ne=document.createElement("a");ne.href=G,ne.download=E.name,document.body.appendChild(ne),ne.click(),ne.remove()}let T=!1;async function $(E){if(T)return;T=!0;let D=E.textContent;E.disabled=!0,E.textContent="\uB2F4\uB294 \uC911\u2026";try{ce(),await t.onCart(e)}finally{T=!1,E.disabled=!1,E.textContent=D}}i.addEventListener("click",E=>{let D=E.target.closest("[data-act],[data-metal],[data-chain]");if(!D)return;if(D.dataset.metal){e={...e,metal:D.dataset.metal},c.setSelection(e),h();return}if(D.dataset.chain){e={...e,chain:D.dataset.chain},c.setSelection(e),h();return}let ne=D.dataset.act;ne==="close"?ce():ne==="start"?be():ne==="back"?k():ne==="flip"?(b=b==="user"?"environment":"user",V=!1,Ne().then(()=>{c.setVideo(P),z?.reset(),V=!0,ae()}).catch(()=>k())):ne==="shot"?de():ne==="retake"?a(".sp-to-shot").classList.remove("is-show"):ne==="save"?ge():ne==="view"?(ce(),t.onView(e)):ne==="cart"&&$(D)});let F=()=>{i.dataset.step==="cam"&&(document.hidden?ee():Ne().then(()=>{c.setVideo(P),V=!0,ae()}).catch(()=>k()))};document.addEventListener("visibilitychange",F);let Q=()=>{i.dataset.step==="intro"&&p()};window.addEventListener("resize",Q),history.pushState({spTryOn:!0},"");let K=()=>ce(!0);window.addEventListener("popstate",K);let ue=!1;function ce(E=!1){ue||(ue=!0,ee(),cancelAnimationFrame(d),window.removeEventListener("deviceorientation",pe),window.removeEventListener("popstate",K),window.removeEventListener("resize",Q),document.removeEventListener("visibilitychange",F),!E&&history.state?.spTryOn&&history.back(),G&&URL.revokeObjectURL(G),c?.dispose(),i.classList.remove("is-show"),setTimeout(()=>{i.remove(),n.remove(),document.documentElement.style.overflow=o,am()},350),t.onClose(e))}return()=>ce()}function VA(t,e){let n=Number(window.sp?.keepsakeTryonFocal);return(n>0?n:.74)*Math.max(t,e)}window.sp||(window.sp={});window.sp.keepsakeTryon={open:Qx};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
