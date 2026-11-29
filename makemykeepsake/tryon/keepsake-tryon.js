"use strict";(()=>{var Mn={white:"#FCFBF9",ivory:"#F2EEE2",lightIvory:"#FAF7F1",sand:"#E7E1D1",beige:"#C9C2B0",lightGrey:"#E8E6E1",grey:"#B6B3AC",midGrey:"#928F88",taupe:"#8B8469",deepGrey:"#6D6A63",black:"#1F1E1A",lightSage:"#9DA07E",sage:"#868A6F",deepSage:"#5D6756",burgundy:"#33070B"},sv={pageBg:Mn.white,selection:Mn.ivory,text:Mn.black,textMuted:`${Mn.black}b3`,accent:Mn.sand,headerMenu:Mn.black,headerMenuInverse:Mn.white,filterInactive:Mn.grey,navGray:Mn.deepGrey,sectionNavActive:Mn.deepSage,tooltipBg:Mn.ivory,tooltipText:Mn.deepGrey,reviewStar:Mn.taupe,cartBtnBg:Mn.ivory,btnBorderHover:Mn.midGrey,mobileMenuBg:Mn.lightIvory},je={...sv};function rv(){return window.innerWidth<=768}function am(){if(!rv())return;let e=window.scrollY,t=document.documentElement.scrollHeight-window.innerHeight,n=e+1<=t?e+1:e-1;n<0||(window.scrollTo(0,n),requestAnimationFrame(()=>window.scrollTo(0,e)))}var Bm=0,od=1,km=2;var Io=1,zm=2,oa=3,Bs=0,_n=1,Yn=2,cr=0,la=1,ld=2,cd=3,hd=4,Gm=5;var hr=100,Vm=101,Hm=102,Wm=103,Xm=104,qm=200,$m=201,Ym=202,Zm=203,ud=204,dd=205,Km=206,jm=207,Jm=208,Qm=209,t0=210,e0=211,n0=212,i0=213,s0=214,Wl=0,Xl=1,ql=2,Yr=3,$l=4,Yl=5,Zl=6,Kl=7,fd=0,r0=1,a0=2,Ui=0,pd=1,md=2,gd=3,_d=4,xd=5,vd=6,Po=7;var yd=300,ur=301,ca=302,wc=303,Ac=304,Zr=1e3,si=1001,Kr=1002,pn=1003,o0=1004;var Lo=1005;var gn=1006,Tc=1007;var os=1008;var Zn=1009,bd=1010,Md=1011,ha=1012,Ec=1013,Mi=1014,li=1015,Kn=1016,Cc=1017,Rc=1018,dr=1020,Sd=35902,wd=35899,Ad=1021,Td=1022,Si=1023,is=1026,ls=1027,Ic=1028,Pc=1029,ks=1030,Lc=1031;var Nc=1033,No=33776,Do=33777,Uo=33778,Fo=33779,Dc=35840,Uc=35841,Fc=35842,Oc=35843,Bc=36196,kc=37492,zc=37496,Gc=37488,Vc=37489,Oo=37490,Hc=37491,Wc=37808,Xc=37809,qc=37810,$c=37811,Yc=37812,Zc=37813,Kc=37814,jc=37815,Jc=37816,Qc=37817,th=37818,eh=37819,nh=37820,ih=37821,sh=36492,rh=36494,ah=36495,oh=36283,lh=36284,Bo=36285,ch=36286;var to=2300,jl=2301,Vl=2302,Ku=2303,ju=2400,Ju=2401,Qu=2402;var l0=3200;var hh=0,c0=1,cs="",fn="srgb",ss="srgb-linear",eo="linear",Ie="srgb";var Hl=7680;var h0=519,u0=512,d0=513,f0=514,Ed=515,p0=516,m0=517,Cd=518,Rd=519,g0=35044;var Id="300 es",ri=2e3,no=2001;function av(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ov(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function io(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function _0(){let e=io("canvas");return e.style.display="block",e}var om={},jr=null;function Pd(...e){let t="THREE."+e.shift();jr?jr("log",t,...e):console.log(t,...e)}function x0(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ee(...e){e=x0(e);let t="THREE."+e.shift();if(jr)jr("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function se(...e){e=x0(e);let t="THREE."+e.shift();if(jr)jr("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ja(...e){let t=e.join(" ");t in om||(om[t]=!0,ee(...e))}function v0(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var y0={[Wl]:Wl,[ql]:Zl,[$l]:$l,[Yr]:Yl,[Xl]:Xl,[Zl]:ql,[Kl]:Kl,[Yl]:Yr},Li=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tu=Math.PI/180,Jl=180/Math.PI;function ua(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[e&255]+Sn[e>>8&255]+Sn[e>>16&255]+Sn[e>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[n&63|128]+Sn[n>>8&255]+"-"+Sn[n>>16&255]+Sn[n>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function fe(e,t,n){return Math.max(t,Math.min(n,e))}function lv(e,t){return(e%t+t)%t}function Eu(e,t,n){return(1-n)*e+n*t}function b0(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Ld(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cv(e,t){if(t.constructor===Float32Array)return e;let n=Ld(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function hv(e,t){if(t.constructor===Float32Array)return e;let n=Ld(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var Bd=class Bd{constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=fe(this.x,t.x,n.x),this.y=fe(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=fe(this.x,t,n),this.y=fe(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bd.prototype.isVector2=!0;var ct=Bd,ai=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*x;g<0&&(u=-u,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let S=Math.acos(g),w=Math.sin(S);m=Math.sin(m*S)/w,o=Math.sin(o*S)/w,l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+x*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+x*o;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[n]=o*p+h*d+l*f-c*u,t[n+1]=l*p+h*u+c*d-o*f,t[n+2]=c*p+h*f+o*u-l*d,t[n+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],d=n[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kd=class kd{constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(lm.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(lm.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*n-r*s),d=2*(r*i-a*n);return this.x=n+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=fe(this.x,t.x,n.x),this.y=fe(this.y,t.y,n.y),this.z=fe(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=fe(this.x,t,n),this.y=fe(this.y,t,n),this.z=fe(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Cu.copy(this).projectOnVector(t),this.sub(Cu)}reflect(t){return this.sub(Cu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kd.prototype.isVector3=!0;var B=kd,Cu=new B,lm=new ai,zd=class zd{constructor(t,n,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,l,c)}set(t,n,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],S=s[1],w=s[4],v=s[7],E=s[2],A=s[5],_=s[8];return r[0]=a*x+o*S+l*E,r[3]=a*g+o*w+l*A,r[6]=a*m+o*v+l*_,r[1]=c*x+h*S+d*E,r[4]=c*g+h*w+d*A,r[7]=c*m+h*v+d*_,r[2]=u*x+f*S+p*E,r[5]=u*g+f*w+p*A,r[8]=u*m+f*v+p*_,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return n*a*h-n*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=n*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=u*x,t[4]=(h*n-s*l)*x,t[5]=(s*r-o*n)*x,t[6]=f*x,t[7]=(i*l-c*n)*x,t[8]=(a*n-i*r)*x,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(t,n){return ja("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ru.makeScale(t,n)),this}rotate(t){return ja("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ru.makeRotation(-t)),this}translate(t,n){return ja("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ru.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zd.prototype.isMatrix3=!0;var Yt=zd,Ru=new Yt,cm=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hm=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uv(){let e={enabled:!0,workingColorSpace:ss,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(s.r=$r(s.r),s.g=$r(s.g),s.b=$r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[ss]:{primaries:t,whitePoint:i,transfer:eo,toXYZ:cm,fromXYZ:hm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:cm,fromXYZ:hm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),e}var ge=uv();function ns(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function $r(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Nr,Ql=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Nr===void 0&&(Nr=io("canvas")),Nr.width=t.width,Nr.height=t.height;let s=Nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Nr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=io("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ns(n[i]/255)*255):n[i]=ns(n[i]);return{data:n,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dv=0,Jr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=ua(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Iu(s[a].image)):r.push(Iu(s[a]))}else r=Iu(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function Iu(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Ql.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var fv=0,Pu=new B,An=class e extends Li{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=si,s=si,r=gn,a=os,o=Si,l=Zn,c=e.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=ua(),this.name="",this.source=new Jr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pu).x}get height(){return this.source.getSize(Pu).y}get depth(){return this.source.getSize(Pu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){ee(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){ee(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zr:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case Kr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zr:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case Kr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=yd;An.DEFAULT_ANISOTROPY=1;var Gd=class Gd{constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let w=(c+1)/2,v=(f+1)/2,E=(m+1)/2,A=(h+u)/4,_=(d+x)/4,y=(p+g)/4;return w>v&&w>E?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=A/i,r=_/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=A/s,r=y/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=_/r,s=y/r),this.set(i,s,r,n),this}let S=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(d-x)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=fe(this.x,t.x,n.x),this.y=fe(this.y,t.y,n.y),this.z=fe(this.z,t.z,n.z),this.w=fe(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=fe(this.x,t,n),this.y=fe(this.y,t,n),this.z=fe(this.z,t,n),this.w=fe(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gd.prototype.isVector4=!0;var He=Gd,tc=class extends Li{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new He(0,0,t,n),this.scissorTest=!1,this.viewport=new He(0,0,t,n),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:t,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new Jr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends tc{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},so=class extends An{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ec=class extends An{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Sc=class Sc{constructor(t,n,i,s,r,a,o,l,c,h,d,u,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,l,c,h,d,u,f,p,x,g)}set(t,n,i,s,r,a,o,l,c,h,d,u,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sc().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Dr.setFromMatrixColumn(t,0).length(),r=1/Dr.setFromMatrixColumn(t,1).length(),a=1/Dr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;n[0]=l*h,n[4]=-l*d,n[8]=c,n[1]=f+p*c,n[5]=u-x*c,n[9]=-o*l,n[2]=x-u*c,n[6]=p+f*c,n[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;n[0]=u+x*o,n[4]=p*o-f,n[8]=a*c,n[1]=a*d,n[5]=a*h,n[9]=-o,n[2]=f*o-p,n[6]=x+u*o,n[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;n[0]=u-x*o,n[4]=-a*d,n[8]=p+f*o,n[1]=f+p*o,n[5]=a*h,n[9]=x-u*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;n[0]=l*h,n[4]=p*c-f,n[8]=u*c+x,n[1]=l*d,n[5]=x*c+u,n[9]=f*c-p,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;n[0]=l*h,n[4]=x-u*d,n[8]=p*d+f,n[1]=d,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=f*d+p,n[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;n[0]=l*h,n[4]=-d,n[8]=c*h,n[1]=u*d+x,n[5]=a*h,n[9]=f*d-p,n[2]=p*d-f,n[6]=o*h,n[10]=x*d+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pv,t,mv)}lookAt(t,n,i){let s=this.elements;return Gn.subVectors(t,n),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),As.crossVectors(i,Gn),As.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),As.crossVectors(i,Gn)),As.normalize(),vl.crossVectors(Gn,As),s[0]=As.x,s[4]=vl.x,s[8]=Gn.x,s[1]=As.y,s[5]=vl.y,s[9]=Gn.y,s[2]=As.z,s[6]=vl.z,s[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],S=i[3],w=i[7],v=i[11],E=i[15],A=s[0],_=s[4],y=s[8],z=s[12],N=s[1],G=s[5],X=s[9],Z=s[13],R=s[2],K=s[6],nt=s[10],$=s[14],q=s[3],Q=s[7],at=s[11],dt=s[15];return r[0]=a*A+o*N+l*R+c*q,r[4]=a*_+o*G+l*K+c*Q,r[8]=a*y+o*X+l*nt+c*at,r[12]=a*z+o*Z+l*$+c*dt,r[1]=h*A+d*N+u*R+f*q,r[5]=h*_+d*G+u*K+f*Q,r[9]=h*y+d*X+u*nt+f*at,r[13]=h*z+d*Z+u*$+f*dt,r[2]=p*A+x*N+g*R+m*q,r[6]=p*_+x*G+g*K+m*Q,r[10]=p*y+x*X+g*nt+m*at,r[14]=p*z+x*Z+g*$+m*dt,r[3]=S*A+w*N+v*R+E*q,r[7]=S*_+w*G+v*K+E*Q,r[11]=S*y+w*X+v*nt+E*at,r[15]=S*z+w*Z+v*$+E*dt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],S=l*f-c*u,w=o*f-c*d,v=o*u-l*d,E=a*f-c*h,A=a*u-l*h,_=a*d-o*h;return n*(x*S-g*w+m*v)-i*(p*S-g*E+m*A)+s*(p*w-x*E+m*_)-r*(p*v-x*A+g*_)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return n*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],S=n*o-i*a,w=n*l-s*a,v=n*c-r*a,E=i*l-s*o,A=i*c-r*o,_=s*c-r*l,y=h*x-d*p,z=h*g-u*p,N=h*m-f*p,G=d*g-u*x,X=d*m-f*x,Z=u*m-f*g,R=S*Z-w*X+v*G+E*N-A*z+_*y;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/R;return t[0]=(o*Z-l*X+c*G)*K,t[1]=(s*X-i*Z-r*G)*K,t[2]=(x*_-g*A+m*E)*K,t[3]=(u*A-d*_-f*E)*K,t[4]=(l*N-a*Z-c*z)*K,t[5]=(n*Z-s*N+r*z)*K,t[6]=(g*v-p*_-m*w)*K,t[7]=(h*_-u*v+f*w)*K,t[8]=(a*X-o*N+c*y)*K,t[9]=(i*N-n*X-r*y)*K,t[10]=(p*A-x*v+m*S)*K,t[11]=(d*v-h*A-f*S)*K,t[12]=(o*z-a*G-l*y)*K,t[13]=(n*G-i*z+s*y)*K,t[14]=(x*w-p*E-g*S)*K,t[15]=(h*E-d*w+u*S)*K,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,x=a*h,g=a*d,m=o*d,S=l*c,w=l*h,v=l*d,E=i.x,A=i.y,_=i.z;return s[0]=(1-(x+m))*E,s[1]=(f+v)*E,s[2]=(p-w)*E,s[3]=0,s[4]=(f-v)*A,s[5]=(1-(u+m))*A,s[6]=(g+S)*A,s[7]=0,s[8]=(p+w)*_,s[9]=(g-S)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=Dr.set(s[0],s[1],s[2]).length(),o=Dr.set(s[4],s[5],s[6]).length(),l=Dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gi.copy(this);let c=1/a,h=1/o,d=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=d,gi.elements[9]*=d,gi.elements[10]*=d,n.setFromRotationMatrix(gi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,n,i,s,r,a,o=ri,l=!1){let c=this.elements,h=2*r/(n-t),d=2*r/(i-s),u=(n+t)/(n-t),f=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ri)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===no)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,r,a,o=ri,l=!1){let c=this.elements,h=2/(n-t),d=2/(i-s),u=-(n+t)/(n-t),f=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ri)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===no)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}};Sc.prototype.isMatrix4=!0;var Me=Sc,Dr=new B,gi=new Me,pv=new B(0,0,0),mv=new B(1,1,1),As=new B,vl=new B,Gn=new B,um=new Me,dm=new ai,rs=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return um.makeRotationFromQuaternion(t),this.setFromRotationMatrix(um,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return dm.setFromEuler(this),this.setFromQuaternion(dm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rs.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gv=0,fm=new B,Ur=new ai,Ki=new Me,yl=new B,Wa=new B,_v=new B,xv=new ai,pm=new B(1,0,0),mm=new B(0,1,0),gm=new B(0,0,1),_m={type:"added"},vv={type:"removed"},Fr={type:"childadded",child:null},Lu={type:"childremoved",child:null},oi=class e extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=ua(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new rs,i=new ai,s=new B(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Yt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Ur.setFromAxisAngle(t,n),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(t,n){return Ur.setFromAxisAngle(t,n),this.quaternion.premultiply(Ur),this}rotateX(t){return this.rotateOnAxis(pm,t)}rotateY(t){return this.rotateOnAxis(mm,t)}rotateZ(t){return this.rotateOnAxis(gm,t)}translateOnAxis(t,n){return fm.copy(t).applyQuaternion(this.quaternion),this.position.add(fm.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(pm,t)}translateY(t){return this.translateOnAxis(mm,t)}translateZ(t){return this.translateOnAxis(gm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?yl.copy(t):yl.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Wa,yl,this.up):Ki.lookAt(yl,Wa,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(Ki),this.quaternion.premultiply(Ur.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_m),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(vv),Lu.child=t,this.dispatchEvent(Lu),Lu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_m),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,t,_v),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,xv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(n){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};oi.DEFAULT_UP=new B(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},yv={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=n.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Hn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},M0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},bl={h:0,s:0,l:0};function Nu(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ae=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=ge.workingColorSpace){return this.r=t,this.g=n,this.b=i,ge.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=ge.workingColorSpace){if(t=lv(t,1),n=fe(n,0,1),i=fe(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=Nu(a,r,t+1/3),this.g=Nu(a,r,t),this.b=Nu(a,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,n=fn){function i(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=fn){let i=M0[t.toLowerCase()];return i!==void 0?this.setHex(i,n):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return ge.workingToColorSpace(wn.copy(this),t),Math.round(fe(wn.r*255,0,255))*65536+Math.round(fe(wn.g*255,0,255))*256+Math.round(fe(wn.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ge.workingColorSpace){ge.workingToColorSpace(wn.copy(this),n);let i=wn.r,s=wn.g,r=wn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=ge.workingColorSpace){return ge.workingToColorSpace(wn.copy(this),n),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=fn){ge.workingToColorSpace(wn.copy(this),t);let n=wn.r,i=wn.g,s=wn.b;return t!==fn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Ts),this.setHSL(Ts.h+t,Ts.s+n,Ts.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Ts),t.getHSL(bl);let i=Eu(Ts.h,bl.h,n),s=Eu(Ts.s,bl.s,n),r=Eu(Ts.l,bl.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new ae;ae.NAMES=M0;var ta=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},_i=new B,ji=new B,Du=new B,Ji=new B,Or=new B,Br=new B,xm=new B,Uu=new B,Fu=new B,Ou=new B,Bu=new He,ku=new He,zu=new He,Is=class e{constructor(t=new B,n=new B,i=new B){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),_i.subVectors(t,n),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){_i.subVectors(s,n),ji.subVectors(i,n),Du.subVectors(t,n);let a=_i.dot(_i),o=_i.dot(ji),l=_i.dot(Du),c=ji.dot(ji),h=ji.dot(Du),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(t,n,i,s,r,a,o,l){return this.getBarycoord(t,n,i,s,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(a,Ji.y),l.addScaledVector(o,Ji.z),l)}static getInterpolatedAttribute(t,n,i,s,r,a){return Bu.setScalar(0),ku.setScalar(0),zu.setScalar(0),Bu.fromBufferAttribute(t,n),ku.fromBufferAttribute(t,i),zu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Bu,r.x),a.addScaledVector(ku,r.y),a.addScaledVector(zu,r.z),a}static isFrontFacing(t,n,i,s){return _i.subVectors(i,n),ji.subVectors(t,n),_i.cross(ji).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),_i.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,a,o;Or.subVectors(s,i),Br.subVectors(r,i),Uu.subVectors(t,i);let l=Or.dot(Uu),c=Br.dot(Uu);if(l<=0&&c<=0)return n.copy(i);Fu.subVectors(t,s);let h=Or.dot(Fu),d=Br.dot(Fu);if(h>=0&&d<=h)return n.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),n.copy(i).addScaledVector(Or,a);Ou.subVectors(t,r);let f=Or.dot(Ou),p=Br.dot(Ou);if(p>=0&&f<=p)return n.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),n.copy(i).addScaledVector(Br,o);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return xm.subVectors(r,s),o=(d-h)/(d-h+(f-p)),n.copy(s).addScaledVector(xm,o);let m=1/(g+x+u);return a=x*m,o=u*m,n.copy(i).addScaledVector(Or,a).addScaledVector(Br,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ni=class{constructor(t=new B(1/0,1/0,1/0),n=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(xi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(xi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=xi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ml.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ml.copy(i.boundingBox)),Ml.applyMatrix4(t.matrixWorld),this.union(Ml)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xa),Sl.subVectors(this.max,Xa),kr.subVectors(t.a,Xa),zr.subVectors(t.b,Xa),Gr.subVectors(t.c,Xa),Es.subVectors(zr,kr),Cs.subVectors(Gr,zr),Js.subVectors(kr,Gr);let n=[0,-Es.z,Es.y,0,-Cs.z,Cs.y,0,-Js.z,Js.y,Es.z,0,-Es.x,Cs.z,0,-Cs.x,Js.z,0,-Js.x,-Es.y,Es.x,0,-Cs.y,Cs.x,0,-Js.y,Js.x,0];return!Gu(n,kr,zr,Gr,Sl)||(n=[1,0,0,0,1,0,0,0,1],!Gu(n,kr,zr,Gr,Sl))?!1:(wl.crossVectors(Es,Cs),n=[wl.x,wl.y,wl.z],Gu(n,kr,zr,Gr,Sl))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new B,new B,new B,new B,new B,new B,new B,new B],xi=new B,Ml=new Ni,kr=new B,zr=new B,Gr=new B,Es=new B,Cs=new B,Js=new B,Xa=new B,Sl=new B,wl=new B,Qs=new B;function Gu(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Qs.fromArray(e,r);let o=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=t.dot(Qs),c=n.dot(Qs),h=i.dot(Qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Je=new B,Al=new ct,bv=0,Wn=class extends Li{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bv++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=g0,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?Ld(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Al.fromBufferAttribute(this,n),Al.applyMatrix3(t),this.setXY(n,Al.x,Al.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Je.fromBufferAttribute(this,n),Je.applyMatrix3(t),this.setXYZ(n,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Je.fromBufferAttribute(this,n),Je.applyMatrix4(t),this.setXYZ(n,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Je.fromBufferAttribute(this,n),Je.applyNormalMatrix(t),this.setXYZ(n,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Je.fromBufferAttribute(this,n),Je.transformDirection(t),this.setXYZ(n,Je.x,Je.y,Je.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):cv(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):hv(t,this.array)}};var ao=class extends Wn{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var oo=class extends Wn{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var xe=class extends Wn{constructor(t,n,i){super(new Float32Array(t),n,i)}},Mv=new Ni,qa=new B,Vu=new B,Ps=class{constructor(t=new B,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):Mv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qa.subVectors(t,this.center);let n=qa.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(qa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qa.copy(t.center).add(Vu)),this.expandByPoint(qa.copy(t.center).sub(Vu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sv=0,ii=new Me,Hu=new oi,Vr=new B,Vn=new Ni,$a=new Ni,dn=new B,nn=class e extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=ua(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(av(t)?oo:ao)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,n,i){return ii.makeTranslation(t,n,i),this.applyMatrix4(ii),this}scale(t,n,i){return ii.makeScale(t,n,i),this.applyMatrix4(ii),this}lookAt(t){return Hu.lookAt(t),Hu.updateMatrix(),this.applyMatrix4(Hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];$a.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(Vn.min,$a.min),Vn.expandByPoint(dn),dn.addVectors(Vn.max,$a.max),Vn.expandByPoint(dn)):(Vn.expandByPoint($a.min),Vn.expandByPoint($a.max))}Vn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(dn));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)dn.fromBufferAttribute(o,c),l&&(Vr.fromBufferAttribute(t,c),dn.add(Vr)),s=Math.max(s,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Wn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new B,l[z]=new B;let h=new B,d=new B,u=new B,f=new ct,p=new ct,x=new ct,g=new B,m=new B;function S(z,N,G){c[z]=c[N]=c[G]=1,h.fromBufferAttribute(i,z),d.fromBufferAttribute(i,N),u.fromBufferAttribute(i,G),f.fromBufferAttribute(r,z),p.fromBufferAttribute(r,N),x.fromBufferAttribute(r,G),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let X=1/(p.x*x.y-x.x*p.y);isFinite(X)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(X),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(X),o[z].add(g),o[N].add(g),o[G].add(g),l[z].add(m),l[N].add(m),l[G].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let z=0,N=w.length;z<N;++z){let G=w[z],X=G.start,Z=G.count;for(let R=X,K=X+Z;R<K;R+=3)S(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let v=new B,E=new B,A=new B,_=new B;function y(z){A.fromBufferAttribute(s,z),_.copy(A);let N=o[z];v.copy(N),v.sub(A.multiplyScalar(A.dot(N))).normalize(),E.crossVectors(_,N);let X=E.dot(l[z])<0?-1:1;a.setXYZW(z,v.x,v.y,v.z,X)}for(let z=0,N=i.count;z<N;++z)c[z]&&y(z);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Wn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,x),a.fromBufferAttribute(n,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=n.count;u<f;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)dn.fromBufferAttribute(t,n),dn.normalize(),t.setXYZ(n,dn.x,dn.y,dn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new Wn(u,h,d)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wu=new B,wv=new B,Av=new Yt,vi=class{constructor(t=new B(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Wu.subVectors(i,n).cross(wv.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(Wu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||Av.getNormalMatrix(t),s=this.coplanarPoint(Wu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Tv=0,Ls=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=ua(),this.name="",this.type="Material",this.blending=la,this.side=Bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ud,this.blendDst=dd,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=h0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hl,this.stencilZFail=Hl,this.stencilZPass=Hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){ee(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){ee(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new vi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ct().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ts=new B,Xu=new B,Tl=new B,El=new B,nc=class{constructor(t=new B,n=new B(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=ts.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,n),ts.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Xu.copy(t).add(n).multiplyScalar(.5),Tl.copy(n).sub(t).normalize(),El.copy(this.origin).sub(Xu);let r=t.distanceTo(n)*.5,a=-this.direction.dot(Tl),o=El.dot(this.direction),l=-El.dot(Tl),c=El.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Xu).addScaledVector(Tl,u),f}intersectSphere(t,n){if(t.radius<0)return null;ts.subVectors(t.center,this.origin);let i=ts.dot(this.direction),s=ts.dot(ts)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,n,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=n.x-a.x,x=n.y-a.y,g=n.z-a.z,m=i.x-a.x,S=i.y-a.y,w=i.z-a.z,v=Math.abs(l),E=Math.abs(c),A=Math.abs(h),_,y,z,N,G,X,Z,R,K,nt,$,q;if(v>=E&&v>=A?(z=l,X=d,K=p,q=m,l>=0?(_=c,y=h,N=u,G=f,Z=x,R=g,nt=S,$=w):(_=h,y=c,N=f,G=u,Z=g,R=x,nt=w,$=S)):E>=A?(z=c,X=u,K=x,q=S,c>=0?(_=h,y=l,N=f,G=d,Z=g,R=p,nt=w,$=m):(_=l,y=h,N=d,G=f,Z=p,R=g,nt=m,$=w)):(z=h,X=f,K=g,q=w,h>=0?(_=l,y=c,N=d,G=u,Z=p,R=x,nt=m,$=S):(_=c,y=l,N=u,G=d,Z=x,R=p,nt=S,$=m)),z===0)return null;let Q=_/z,at=y/z,dt=1/z,Pt=N-Q*X,Bt=G-at*X,ot=Z-Q*K,bt=R-at*K,Nt=nt-Q*q,st=$-at*q,k=Nt*bt-st*ot,P=Pt*st-Bt*Nt,L=ot*Bt-bt*Pt;if(s){if(k<0||P<0||L<0)return null}else if((k<0||P<0||L<0)&&(k>0||P>0||L>0))return null;let V=k+P+L;if(V===0)return null;let ut=dt*(k*X+P*K+L*q);return(V>0?ut<0:ut>0)?null:this.at(ut/V,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yi=class extends Ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vm=new Me,tr=new nc,Cl=new Ps,ym=new B,Rl=new B,Il=new B,Pl=new B,qu=new B,Ll=new B,bm=new B,Nl=new B,We=class extends oi{constructor(t=new nn,n=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ll.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(qu.fromBufferAttribute(d,t),a?Ll.addScaledVector(qu,h):Ll.addScaledVector(qu.sub(n),h))}n.add(Ll)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(r),tr.copy(t.ray).recast(t.near),!(Cl.containsPoint(tr.origin)===!1&&(tr.intersectSphere(Cl,ym)===null||tr.origin.distanceToSquared(ym)>(t.far-t.near)**2))&&(vm.copy(r).invert(),tr.copy(t.ray).applyMatrix4(vm),!(i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,tr)))}_computeIntersections(t,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),w=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=S,E=w;v<E;v+=3){let A=o.getX(v),_=o.getX(v+1),y=o.getX(v+2);s=Dl(this,m,t,i,c,h,d,A,_,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let S=o.getX(g),w=o.getX(g+1),v=o.getX(g+2);s=Dl(this,a,t,i,c,h,d,S,w,v),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=S,E=w;v<E;v+=3){let A=v,_=v+1,y=v+2;s=Dl(this,m,t,i,c,h,d,A,_,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let S=g,w=g+1,v=g+2;s=Dl(this,a,t,i,c,h,d,S,w,v),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function Ev(e,t,n,i,s,r,a,o){let l;if(t.side===_n?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Bs,o),l===null)return null;Nl.copy(o),Nl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Nl);return c<n.near||c>n.far?null:{distance:c,point:Nl.clone(),object:e}}function Dl(e,t,n,i,s,r,a,o,l,c){e.getVertexPosition(o,Rl),e.getVertexPosition(l,Il),e.getVertexPosition(c,Pl);let h=Ev(e,t,n,i,Rl,Il,Pl,bm);if(h){let d=new B;Is.getBarycoord(bm,Rl,Il,Pl,d),s&&(h.uv=Is.getInterpolatedAttribute(s,o,l,c,d,new ct)),r&&(h.uv1=Is.getInterpolatedAttribute(r,o,l,c,d,new ct)),a&&(h.normal=Is.getInterpolatedAttribute(a,o,l,c,d,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};Is.getNormal(Rl,Il,Pl,u.normal),h.face=u,h.barycoord=d}return h}var lo=class extends An{constructor(t=null,n=1,i=1,s,r,a,o,l,c=pn,h=pn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ea=class extends Wn{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hr=new Me,Mm=new Me,Ul=[],Sm=new Ni,Cv=new Me,Ya=new We,Za=new Ps,co=class extends We{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new ea(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Cv)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Hr),Sm.copy(t.boundingBox).applyMatrix4(Hr),this.boundingBox.union(Sm)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Hr),Za.copy(t.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Za)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,n){let i=this.matrixWorld,s=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(i),t.ray.intersectsSphere(Za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hr),Mm.multiplyMatrices(i,Hr),Ya.matrixWorld=Mm,Ya.raycast(t,Ul);for(let a=0,o=Ul.length;a<o;a++){let l=Ul[a];l.instanceId=r,l.object=this,n.push(l)}Ul.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new lo(new Float32Array(s*this.count),s,this.count,Ic,li));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},er=new Ps,Rv=new ct(.5,.5),Fl=new B,nr=class{constructor(t=new vi,n=new vi,i=new vi,s=new vi,r=new vi,a=new vi){this.planes=[t,n,i,s,r,a]}set(t,n,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=ri,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],S=r[12],w=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,m-p,E-S).normalize(),s[1].setComponents(c+a,f+h,m+p,E+S).normalize(),s[2].setComponents(c+o,f+d,m+x,E+w).normalize(),s[3].setComponents(c-o,f-d,m-x,E-w).normalize(),i)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,f-u,m-g,E-v).normalize();else if(s[4].setComponents(c-l,f-u,m-g,E-v).normalize(),n===ri)s[5].setComponents(c+l,f+u,m+g,E+v).normalize();else if(n===no)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(t){er.center.set(0,0,0);let n=Rv.distanceTo(t.center);return er.radius=.7071067811865476+n,er.applyMatrix4(t.matrixWorld),this.intersectsSphere(er)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Fl.x=s.normal.x>0?t.max.x:t.min.x,Fl.y=s.normal.y>0?t.max.y:t.min.y,Fl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wm=new Me,ic=class e{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let r=n[s];wm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new nr),i[s].setFromProjectionMatrix(wm,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new nr),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}};var ho=class extends An{constructor(t,n,i,s,r=gn,a=gn,o,l,c){super(t,n,i,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function d(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var uo=class extends An{constructor(t=[],n=ur,i,s,r,a,o,l,c,h){super(t,n,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fo=class extends An{constructor(t,n,i,s,r,a,o,l,c){super(t,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var as=class extends An{constructor(t,n,i=Mi,s,r,a,o=pn,l=pn,c,h=is,d=1){if(h!==is&&h!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:n,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},po=class extends as{constructor(t,n=Mi,i=ur,s,r,a=pn,o=pn,l,c=is){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,n,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mo=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ns=class e extends nn{constructor(t=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,n,t,a,r,0),p("z","y","x",1,-1,i,n,-t,a,r,1),p("x","z","y",1,1,t,i,n,s,a,2),p("x","z","y",1,-1,t,i,-n,s,a,3),p("x","y","z",1,-1,t,n,i,s,r,4),p("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(d,2));function p(x,g,m,S,w,v,E,A,_,y,z){let N=v/_,G=E/y,X=v/2,Z=E/2,R=A/2,K=_+1,nt=y+1,$=0,q=0,Q=new B;for(let at=0;at<nt;at++){let dt=at*G-Z;for(let Pt=0;Pt<K;Pt++){let Bt=Pt*N-X;Q[x]=Bt*S,Q[g]=dt*w,Q[m]=R,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[m]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(Pt/_),d.push(1-at/y),$+=1}}for(let at=0;at<y;at++)for(let dt=0;dt<_;dt++){let Pt=u+dt+K*at,Bt=u+dt+K*(at+1),ot=u+(dt+1)+K*(at+1),bt=u+(dt+1)+K*at;l.push(Pt,Bt,bt),l.push(Bt,ot,bt),q+=6}o.addGroup(f,q,z),f+=q,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ir=class e extends nn{constructor(t=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],g=i/2,m=0;S(),a===!1&&(t>0&&w(!0),n>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(f,2));function S(){let v=new B,E=new B,A=0,_=(n-t)/i;for(let y=0;y<=r;y++){let z=[],N=y/r,G=N*(n-t)+t;for(let X=0;X<=s;X++){let Z=X/s,R=Z*l+o,K=Math.sin(R),nt=Math.cos(R);E.x=G*K,E.y=-N*i+g,E.z=G*nt,d.push(E.x,E.y,E.z),v.set(K,_,nt).normalize(),u.push(v.x,v.y,v.z),f.push(Z,1-N),z.push(p++)}x.push(z)}for(let y=0;y<s;y++)for(let z=0;z<r;z++){let N=x[z][y],G=x[z+1][y],X=x[z+1][y+1],Z=x[z][y+1];(t>0||z!==0)&&(h.push(N,G,Z),A+=3),(n>0||z!==r-1)&&(h.push(G,X,Z),A+=3)}c.addGroup(m,A,0),m+=A}function w(v){let E=p,A=new ct,_=new B,y=0,z=v===!0?t:n,N=v===!0?1:-1;for(let X=1;X<=s;X++)d.push(0,g*N,0),u.push(0,N,0),f.push(.5,.5),p++;let G=p;for(let X=0;X<=s;X++){let R=X/s*l+o,K=Math.cos(R),nt=Math.sin(R);_.x=z*nt,_.y=g*N,_.z=z*K,d.push(_.x,_.y,_.z),u.push(0,N,0),A.x=K*.5+.5,A.y=nt*.5*N+.5,f.push(A.x,A.y),p++}for(let X=0;X<s;X++){let Z=E+X,R=G+X;v===!0?h.push(R,R+1,Z):h.push(R+1,R,Z),y+=3}c.addGroup(m,y,v===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,n){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=n||(a.isVector2?new ct:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new B,s=[],r=[],a=[],o=new B,l=new Me;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(fe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(n===!0){let f=Math.acos(fe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},na=class extends qn{constructor(t=0,n=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,n=new ct){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sc=class extends na{constructor(t,n,i,s,r,a){super(t,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nd(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var Am=new B,Tm=new B,$u=new Nd,Yu=new Nd,Zu=new Nd,sr=class extends qn{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new B){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Tm.subVectors(s[0],s[1]).add(s[0]),c=Tm);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Am.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Am),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),$u.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,g),Yu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,g),Zu.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&($u.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Yu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Zu.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set($u.calc(l),Yu.calc(l),Zu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Em(e,t,n,i,s){let r=(i-t)*.5,a=(s-n)*.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function Iv(e,t){let n=1-e;return n*n*t}function Pv(e,t){return 2*(1-e)*e*t}function Lv(e,t){return e*e*t}function Ja(e,t,n,i){return Iv(e,t)+Pv(e,n)+Lv(e,i)}function Nv(e,t){let n=1-e;return n*n*n*t}function Dv(e,t){let n=1-e;return 3*n*n*e*t}function Uv(e,t){return 3*(1-e)*e*e*t}function Fv(e,t){return e*e*e*t}function Qa(e,t,n,i,s){return Nv(e,t)+Dv(e,n)+Uv(e,i)+Fv(e,s)}var go=class extends qn{constructor(t=new ct,n=new ct,i=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new ct){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qa(t,s.x,r.x,a.x,o.x),Qa(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rc=class extends qn{constructor(t=new B,n=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new B){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qa(t,s.x,r.x,a.x,o.x),Qa(t,s.y,r.y,a.y,o.y),Qa(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_o=class extends qn{constructor(t=new ct,n=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new ct){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new ct){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ac=class extends qn{constructor(t=new B,n=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new B){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new B){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends qn{constructor(t=new ct,n=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new ct){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Ja(t,s.x,r.x,a.x),Ja(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends qn{constructor(t=new B,n=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new B){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Ja(t,s.x,r.x,a.x),Ja(t,s.y,r.y,a.y),Ja(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new ct){let i=n,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Em(o,l.x,c.x,h.x,d.x),Em(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new ct().fromArray(s))}return this}},oc=Object.freeze({__proto__:null,ArcCurve:sc,CatmullRomCurve3:sr,CubicBezierCurve:go,CubicBezierCurve3:rc,EllipseCurve:na,LineCurve:_o,LineCurve3:ac,QuadraticBezierCurve:xo,QuadraticBezierCurve3:vo,SplineCurve:yo}),lc=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oc[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new oc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Di=class extends lc{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new _o(this.currentPoint.clone(),new ct(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let r=new xo(this.currentPoint.clone(),new ct(t,n),new ct(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,r,a){let o=new go(this.currentPoint.clone(),new ct(t,n),new ct(i,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new yo(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,n+l,i,s,r,a),this}absarc(t,n,i,s,r,a){return this.absellipse(t,n,i,i,s,r,a),this}ellipse(t,n,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,n+h,i,s,r,a,o,l),this}absellipse(t,n,i,s,r,a,o,l){let c=new na(t,n,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bo=class extends Di{constructor(t){super(t),this.uuid=ua(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new Di().fromJSON(s))}return this}};function Ov(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=S0(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Vv(e,t,r,n)),e.length>80*n){o=e[0],l=e[1];let h=o,d=l;for(let u=n;u<s;u+=n){let f=e[u],p=e[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Mo(r,a,n,o,l,c,0),a}function S0(e,t,n,i,s){let r;if(s===Qv(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=Cm(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=Cm(a/i|0,e[a],e[a+1],r);return r&&ia(r,r.next)&&(wo(r),r=r.next),r}function rr(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(ia(n,n.next)||Ve(n.prev,n,n.next)===0)){if(wo(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Mo(e,t,n,i,s,r,a){if(!e)return;!a&&r&&$v(e,i,s,r);let o=e;for(;e.prev!==e.next;){let l=e.prev,c=e.next;if(r?kv(e,i,s,r):Bv(e)){t.push(l.i,e.i,c.i),wo(e),e=c.next,o=c.next;continue}if(e=c,e===o){a?a===1?(e=zv(rr(e),t),Mo(e,t,n,i,s,r,2)):a===2&&Gv(e,t,n,i,s,r):Mo(rr(e),t,n,i,s,r,1);break}}}function Bv(e){let t=e.prev,n=e,i=e.next;if(Ve(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Ka(s,o,r,l,a,c,p.x,p.y)&&Ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function kv(e,t,n,i){let s=e.prev,r=e,a=e.next;if(Ve(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),x=Math.max(o,l,c),g=Math.max(h,d,u),m=td(f,p,t,n,i),S=td(x,g,t,n,i),w=e.prevZ,v=e.nextZ;for(;w&&w.z>=m&&v&&v.z<=S;){if(w.x>=f&&w.x<=x&&w.y>=p&&w.y<=g&&w!==s&&w!==a&&Ka(o,h,l,d,c,u,w.x,w.y)&&Ve(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Ka(o,h,l,d,c,u,v.x,v.y)&&Ve(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=m;){if(w.x>=f&&w.x<=x&&w.y>=p&&w.y<=g&&w!==s&&w!==a&&Ka(o,h,l,d,c,u,w.x,w.y)&&Ve(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Ka(o,h,l,d,c,u,v.x,v.y)&&Ve(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function zv(e,t){let n=e;do{let i=n.prev,s=n.next.next;!ia(i,s)&&A0(i,n,n.next,s)&&So(i,s)&&So(s,i)&&(t.push(i.i,n.i,s.i),wo(n),wo(n.next),n=e=s),n=n.next}while(n!==e);return rr(n)}function Gv(e,t,n,i,s,r){let a=e;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Kv(a,o)){let l=T0(a,o);a=rr(a,a.next),l=rr(l,l.next),Mo(a,t,n,i,s,r,0),Mo(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function Vv(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=S0(e,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Zv(c))}s.sort(Hv);for(let r=0;r<s.length;r++)n=Wv(s[r],n);return n}function Hv(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function Wv(e,t){let n=Xv(e,t);if(!n)return t;let i=T0(n,e);return rr(i,i.next),rr(n,n.next)}function Xv(e,t){let n=t,i=e.x,s=e.y,r=-1/0,a;if(ia(e,n))return n;do{if(ia(e,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r&&(r=d,a=n.x<n.next.x?n:n.next,d===i))return a}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&w0(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);So(n,e)&&(d<h||d===h&&(n.x>a.x||n.x===a.x&&qv(a,n)))&&(a=n,h=d)}n=n.next}while(n!==o);return a}function qv(e,t){return Ve(e.prev,e,t.prev)<0&&Ve(t.next,e,e.next)<0}function $v(e,t,n,i){let s=e;do s.z===0&&(s.z=td(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Yv(s)}function Yv(e){let t,n=1;do{let i=e,s;e=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:e=s,s.prevZ=r,r=s;i=a}r.nextZ=null,n*=2}while(t>1);return e}function td(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Zv(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function w0(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Ka(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&w0(e,t,n,i,s,r,a,o)}function Kv(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!jv(e,t)&&(So(e,t)&&So(t,e)&&Jv(e,t)&&(Ve(e.prev,e,t.prev)||Ve(e,t.prev,t))||ia(e,t)&&Ve(e.prev,e,e.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ia(e,t){return e.x===t.x&&e.y===t.y}function A0(e,t,n,i){let s=Bl(Ve(e,t,n)),r=Bl(Ve(e,t,i)),a=Bl(Ve(n,i,e)),o=Bl(Ve(n,i,t));return!!(s!==r&&a!==o||s===0&&Ol(e,n,t)||r===0&&Ol(e,i,t)||a===0&&Ol(n,e,i)||o===0&&Ol(n,t,i))}function Ol(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Bl(e){return e>0?1:e<0?-1:0}function jv(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&A0(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function So(e,t){return Ve(e.prev,e,e.next)<0?Ve(e,t,e.next)>=0&&Ve(e,e.prev,t)>=0:Ve(e,t,e.prev)<0||Ve(e,e.next,t)<0}function Jv(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function T0(e,t){let n=ed(e.i,e.x,e.y),i=ed(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Cm(e,t,n,i){let s=ed(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function wo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ed(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qv(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}var nd=class{static triangulate(t,n,i=2){return Ov(t,n,i)}},Pi=class e{static area(t){let n=t.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],r=[];Rm(t),Im(i,t);let a=t.length;n.forEach(Rm);for(let l=0;l<n.length;l++)s.push(a),a+=n[l].length,Im(i,n[l]);let o=nd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Rm(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Im(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Ao=class e extends nn{constructor(t=new bo([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new xe(s,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,d=n.depth!==void 0?n.depth:1,u=n.bevelEnabled!==void 0?n.bevelEnabled:!0,f=n.bevelThickness!==void 0?n.bevelThickness:.2,p=n.bevelSize!==void 0?n.bevelSize:f-.1,x=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,m=n.extrudePath,S=n.UVGenerator!==void 0?n.UVGenerator:ty,w,v=!1,E,A,_,y;if(m){w=m.getSpacedPoints(h),v=!0,u=!1;let T=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,T),A=new B,_=new B,y=new B}u||(g=0,f=0,p=0,x=0);let z=o.extractPoints(c),N=z.shape,G=z.holes;if(!Pi.isClockWise(N)){N=N.reverse();for(let T=0,Y=G.length;T<Y;T++){let D=G[T];Pi.isClockWise(D)&&(G[T]=D.reverse())}}function Z(T){let D=10000000000000001e-36,et=T[0];for(let j=1;j<=T.length;j++){let H=j%T.length,J=T[H],I=J.x-et.x,F=J.y-et.y,gt=I*I+F*F,U=Math.max(Math.abs(J.x),Math.abs(J.y),Math.abs(et.x),Math.abs(et.y)),Qt=D*U*U;if(gt<=Qt){T.splice(H,1),j--;continue}et=J}}Z(N),G.forEach(Z);let R=G.length,K=N;for(let T=0;T<R;T++){let Y=G[T];N=N.concat(Y)}function nt(T,Y,D){return Y||se("ExtrudeGeometry: vec does not exist"),T.clone().addScaledVector(Y,D)}let $=N.length;function q(T,Y,D){let et,j,H,J=T.x-Y.x,I=T.y-Y.y,F=D.x-T.x,gt=D.y-T.y,U=J*J+I*I,Qt=J*gt-I*F;if(Math.abs(Qt)>Number.EPSILON){let te=Math.sqrt(U),oe=Math.sqrt(F*F+gt*gt),vt=Y.x-I/te,Ee=Y.y+J/te,qt=D.x-gt/oe,ie=D.y+F/oe,C=((qt-vt)*gt-(ie-Ee)*F)/(J*gt-I*F);et=vt+J*C-T.x,j=Ee+I*C-T.y;let b=et*et+j*j;if(b<=2)return new ct(et,j);H=Math.sqrt(b/2)}else{let te=!1;J>Number.EPSILON?F>Number.EPSILON&&(te=!0):J<-Number.EPSILON?F<-Number.EPSILON&&(te=!0):Math.sign(I)===Math.sign(gt)&&(te=!0),te?(et=-I,j=J,H=Math.sqrt(U)):(et=J,j=I,H=Math.sqrt(U/2))}return new ct(et/H,j/H)}let Q=[];for(let T=0,Y=K.length,D=Y-1,et=T+1;T<Y;T++,D++,et++)D===Y&&(D=0),et===Y&&(et=0),Q[T]=q(K[T],K[D],K[et]);let at=[],dt,Pt=Q.concat();for(let T=0,Y=R;T<Y;T++){let D=G[T];dt=[];for(let et=0,j=D.length,H=j-1,J=et+1;et<j;et++,H++,J++)H===j&&(H=0),J===j&&(J=0),dt[et]=q(D[et],D[H],D[J]);at.push(dt),Pt=Pt.concat(dt)}let Bt;if(g===0)Bt=Pi.triangulateShape(K,G);else{let T=[],Y=[];for(let D=0;D<g;D++){let et=D/g,j=f*Math.cos(et*Math.PI/2),H=p*Math.sin(et*Math.PI/2)+x;for(let J=0,I=K.length;J<I;J++){let F=nt(K[J],Q[J],H);P(F.x,F.y,-j),et===0&&T.push(F)}for(let J=0,I=R;J<I;J++){let F=G[J];dt=at[J];let gt=[];for(let U=0,Qt=F.length;U<Qt;U++){let te=nt(F[U],dt[U],H);P(te.x,te.y,-j),et===0&&gt.push(te)}et===0&&Y.push(gt)}}Bt=Pi.triangulateShape(T,Y)}let ot=Bt.length,bt=p+x;for(let T=0;T<$;T++){let Y=u?nt(N[T],Pt[T],bt):N[T];v?(_.copy(E.normals[0]).multiplyScalar(Y.x),A.copy(E.binormals[0]).multiplyScalar(Y.y),y.copy(w[0]).add(_).add(A),P(y.x,y.y,y.z)):P(Y.x,Y.y,0)}for(let T=1;T<=h;T++)for(let Y=0;Y<$;Y++){let D=u?nt(N[Y],Pt[Y],bt):N[Y];v?(_.copy(E.normals[T]).multiplyScalar(D.x),A.copy(E.binormals[T]).multiplyScalar(D.y),y.copy(w[T]).add(_).add(A),P(y.x,y.y,y.z)):P(D.x,D.y,d/h*T)}for(let T=g-1;T>=0;T--){let Y=T/g,D=f*Math.cos(Y*Math.PI/2),et=p*Math.sin(Y*Math.PI/2)+x;for(let j=0,H=K.length;j<H;j++){let J=nt(K[j],Q[j],et);P(J.x,J.y,d+D)}for(let j=0,H=G.length;j<H;j++){let J=G[j];dt=at[j];for(let I=0,F=J.length;I<F;I++){let gt=nt(J[I],dt[I],et);v?P(gt.x,gt.y+w[h-1].y,w[h-1].x+D):P(gt.x,gt.y,d+D)}}}Nt(),st();function Nt(){let T=s.length/3;if(u){let Y=0,D=$*Y;for(let et=0;et<ot;et++){let j=Bt[et];L(j[2]+D,j[1]+D,j[0]+D)}Y=h+g*2,D=$*Y;for(let et=0;et<ot;et++){let j=Bt[et];L(j[0]+D,j[1]+D,j[2]+D)}}else{for(let Y=0;Y<ot;Y++){let D=Bt[Y];L(D[2],D[1],D[0])}for(let Y=0;Y<ot;Y++){let D=Bt[Y];L(D[0]+$*h,D[1]+$*h,D[2]+$*h)}}i.addGroup(T,s.length/3-T,0)}function st(){let T=s.length/3,Y=0;k(K,Y),Y+=K.length;for(let D=0,et=G.length;D<et;D++){let j=G[D];k(j,Y),Y+=j.length}i.addGroup(T,s.length/3-T,1)}function k(T,Y){let D=T.length;for(;--D>=0;){let et=D,j=D-1;j<0&&(j=T.length-1);for(let H=0,J=h+g*2;H<J;H++){let I=$*H,F=$*(H+1),gt=Y+et+I,U=Y+j+I,Qt=Y+j+F,te=Y+et+F;V(gt,U,Qt,te)}}}function P(T,Y,D){l.push(T),l.push(Y),l.push(D)}function L(T,Y,D){ut(T),ut(Y),ut(D);let et=s.length/3,j=S.generateTopUV(i,s,et-3,et-2,et-1);mt(j[0]),mt(j[1]),mt(j[2])}function V(T,Y,D,et){ut(T),ut(Y),ut(et),ut(Y),ut(D),ut(et);let j=s.length/3,H=S.generateSideWallUV(i,s,j-6,j-3,j-2,j-1);mt(H[0]),mt(H[1]),mt(H[3]),mt(H[1]),mt(H[2]),mt(H[3])}function ut(T){s.push(l[T*3+0]),s.push(l[T*3+1]),s.push(l[T*3+2])}function mt(T){r.push(T.x),r.push(T.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return ey(n,i,t)}static fromJSON(t,n){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=n[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new oc[s.type]().fromJSON(s)),new e(i,t.options)}},ty={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,a),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-d),new ct(u,1-p),new ct(x,1-m)]:[new ct(o,1-l),new ct(h,1-d),new ct(f,1-p),new ct(g,1-m)]}};function ey(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var ar=class e extends nn{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=n/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let S=m*u-a;for(let w=0;w<c;w++){let v=w*d-r;p.push(v,-S,0),x.push(0,0,1),g.push(w/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let w=S+c*m,v=S+c*(m+1),E=S+1+c*(m+1),A=S+1+c*m;f.push(w,v,A),f.push(v,E,A)}this.setIndex(f),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var or=class e extends nn{constructor(t=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new B,u=new B,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let S=[],w=m/i,v=a+w*o,E=t*Math.cos(v),A=Math.sqrt(t*t-E*E),_=0;m===0&&a===0?_=.5/n:m===i&&l===Math.PI&&(_=-.5/n);for(let y=0;y<=n;y++){let z=y/n,N=s+z*r;d.x=-A*Math.cos(N),d.y=E,d.z=A*Math.sin(N),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(z+_,1-w),S.push(c++)}h.push(S)}for(let m=0;m<i;m++)for(let S=0;S<n;S++){let w=h[m][S+1],v=h[m][S],E=h[m+1][S],A=h[m+1][S+1];(m!==0||a>0)&&f.push(w,v,A),(m!==i-1||l<Math.PI)&&f.push(v,E,A)}this.setIndex(f),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var sa=class e extends nn{constructor(t=1,n=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new B,f=new B,p=new B;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let m=0;m<=s;m++){let S=m/s*r;f.x=(t+n*Math.cos(g))*Math.cos(S),f.y=(t+n*Math.cos(g))*Math.sin(S),f.z=n*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(S),u.y=t*Math.sin(S),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,S=(s+1)*(x-1)+g-1,w=(s+1)*(x-1)+g,v=(s+1)*x+g;l.push(m,S,v),l.push(S,w,v)}this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ra=class e extends nn{constructor(t=new vo(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),n=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(n,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new ct,h=new B,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(f,2));function x(){for(let w=0;w<n;w++)g(w);g(r===!1?n:0),S(),m()}function g(w){h=t.getPointAt(w/n,h);let v=a.normals[w],E=a.binormals[w];for(let A=0;A<=s;A++){let _=A/s*Math.PI*2,y=Math.sin(_),z=-Math.cos(_);l.x=z*v.x+y*E.x,l.y=z*v.y+y*E.y,l.z=z*v.z+y*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let w=1;w<=n;w++)for(let v=1;v<=s;v++){let E=(s+1)*(w-1)+(v-1),A=(s+1)*w+(v-1),_=(s+1)*w+v,y=(s+1)*(w-1)+v;p.push(E,A,y),p.push(A,_,y)}}function S(){for(let w=0;w<=n;w++)for(let v=0;v<=s;v++)c.x=w/n,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new e(new oc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function fr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Pm(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(Pm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Tn(e){let t={};for(let n=0;n<e.length;n++){let i=fr(e[n]);for(let s in i)t[s]=i[s]}return t}function Pm(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ny(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Dd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var E0={clone:fr,merge:Tn},iy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iy,this.fragmentShader=sy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=ny(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new ae().setHex(s.value);break;case"v2":this.uniforms[i].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new He().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Me().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},cc=class extends Dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},To=class extends Ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hh,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var hc=class extends Ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uc=class extends Ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Wr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function kl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ds=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],t<s)break e}a=n.length;break n}if(!(t>=r)){let o=n[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],t>=r)break e}a=i,i=0;break n}break t}for(;i<a;){let o=i+a>>>1;t<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dc=class extends Ds{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ju,endingEnd:ju}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ju:r=t,o=2*n-i;break;case Qu:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ju:a=t,l=2*i-n;break;case Qu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-n)/(s-n),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,S=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,w=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+S*a[c+E]+w*a[l+E]+v*a[d+E];return r}},fc=class extends Ds{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-n)/(s-n),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},pc=class extends Ds{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mc=class extends Ds{interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-n)/(s-n),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*u+p*2,S=d[m],w=d[m+1],v=t*u+p*2,E=h[v],A=h[v+1],_=ay(i,n,S,E,s);r[p]=C0(_,x,w,A,g)}return r}};function C0(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function ry(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function ay(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=C0(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=ry(r,t,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $n=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wr(n,this.TimeBufferType),this.values=Wr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Wr(t.times,Array),values:Wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),kl(t.settings)&&(i.settings={inTangents:Wr(t.settings.inTangents,Array),outTangents:Wr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new mc(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case to:n=this.InterpolantFactoryMethodDiscrete;break;case jl:n=this.InterpolantFactoryMethodLinear;break;case Vl:n=this.InterpolantFactoryMethodSmooth;break;case Ku:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ee("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return jl;case this.InterpolantFactoryMethodSmooth:return Vl;case this.InterpolantFactoryMethodBezier:return Ku}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;kl(this.settings)&&(Lm(this.settings.inTangents,t),Lm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;kl(this.settings)&&(Nm(this.settings.inTangents,t),Nm(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){se("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ov(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let x=n[d+p];if(x!==n[u+p]||x!==n[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)n[u+f]=n[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,kl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lm(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Nm(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=jl;var Us=class extends $n{constructor(t,n,i){super(t,n,i)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=to;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends $n{constructor(t,n,i,s){super(t,n,i,s)}};gc.prototype.ValueTypeName="color";var _c=class extends $n{constructor(t,n,i,s){super(t,n,i,s)}};_c.prototype.ValueTypeName="number";var xc=class extends Ds{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let h=c+o;c!==h;c+=4)ai.slerpFlat(r,0,a,c-o,a,c,l);return r}},Eo=class extends $n{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new xc(this.times,this.values,this.getValueSize(),t)}};Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends $n{constructor(t,n,i){super(t,n,i)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=to;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends $n{constructor(t,n,i,s){super(t,n,i,s)}};vc.prototype.ValueTypeName="vector";var id={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Dm(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Dm(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Dm(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var yc=class{constructor(t,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},R0=new yc,lr=class{constructor(t){this.manager=t!==void 0?t:R0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var es={},sd=class extends Error{constructor(t,n){super(t),this.response=n}},Co=class extends lr{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,n,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=id.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{n&&n(r),this.manager.itemEnd(t)},0);return}if(es[t]!==void 0){es[t].push({onLoad:n,onProgress:i,onError:s});return}es[t]=[],es[t].push({onLoad:n,onProgress:i,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ee("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=es[t],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,x=0,g=new ReadableStream({start(m){S();function S(){d.read().then(({done:w,value:v})=>{if(w)m.close();else{x+=v.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let A=0,_=h.length;A<_;A++){let y=h[A];y.onProgress&&y.onProgress(E)}m.enqueue(v),S()}},w=>{m.error(w)})}}});return new Response(g)}else throw new sd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{id.add(`file:${t}`,c);let h=es[t];delete es[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=es[t];if(h===void 0)throw this.manager.itemError(t),c;delete es[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var zl=new B,Gl=new ai,Ii=new B,Ro=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zl,Gl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,Gl,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(zl,Gl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,Gl,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Rs=new B,Um=new ct,Fm=new ct,Rn=class extends Ro{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Jl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jl*2*Math.atan(Math.tan(Tu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,n){return this.getViewBounds(t,Um,Fm),n.subVectors(Fm,Um)}setViewOffset(t,n,i,s,r,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Tu*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var bc=class extends Ro{constructor(t=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var Xr=-90,qr=1,Os=class extends oi{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Xr,qr,t,n);s.layers=this.layers,this.add(s);let r=new Rn(Xr,qr,t,n);r.layers=this.layers,this.add(r);let a=new Rn(Xr,qr,t,n);a.layers=this.layers,this.add(a);let o=new Rn(Xr,qr,t,n);o.layers=this.layers,this.add(o);let l=new Rn(Xr,qr,t,n);l.layers=this.layers,this.add(l);let c=new Rn(Xr,qr,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(t===ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===no)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Mc=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ud="\\[\\]\\.:\\/",oy=new RegExp("["+Ud+"]","g"),Fd="[^"+Ud+"]",ly="[^"+Ud.replace("\\.","")+"]",cy=/((?:WC+[\/:])*)/.source.replace("WC",Fd),hy=/(WCOD+)?/.source.replace("WCOD",ly),uy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fd),dy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fd),fy=new RegExp("^"+cy+hy+uy+dy+"$"),py=["material","materials","bones","map"],rd=class{constructor(t,n,i){let s=i||Fe.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Fe=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(oy,"")}static parseTrackName(t){let n=fy.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);py.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=n.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=rd;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XA=new Float32Array(1);var Vd=class Vd{constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let r=this.elements;return r[0]=t,r[2]=n,r[1]=i,r[3]=s,this}};Vd.prototype.isMatrix2=!0;var ad=Vd,Om=new ct,aa=class{constructor(t=new ct(1/0,1/0),n=new ct(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Om.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Om).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var bi=class{constructor(){this.type="ShapePath",this.color=new ae,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,n){return this.currentPath=new Di,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,n),this}lineTo(t,n){return this.currentPath.lineTo(t,n),this}quadraticCurveTo(t,n,i,s){return this.currentPath.quadraticCurveTo(t,n,i,s),this}bezierCurveTo(t,n,i,s,r,a){return this.currentPath.bezierCurveTo(t,n,i,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,d=c.length;for(let u=0,f=d-1;u<d;f=u++){let p=c[u],x=c[f];p.y>l.y!=x.y>l.y&&l.x<(x.x-p.x)*(l.y-p.y)/(x.y-p.y)+p.x&&(h=!h)}return h}function n(l,c){let h=c.getCenter(new ct);if(t(h,l))return h;let d=h.y,u=[],f=l.length;for(let p=0;p<f;p++){let x=l[p],g=l[(p+1)%f];if(x.y>d!=g.y>d){let m=x.x+(d-x.y)*(g.x-x.x)/(g.y-x.y);u.push(m)}}return u.length>1&&(u.sort((p,x)=>p-x),h.x=(u[0]+u[1])/2),h}let i=this.userData.style&&this.userData.style.fillRule||"nonzero";i!=="nonzero"&&i!=="evenodd"&&(ee('Fill-rule "'+i+'" is not supported, falling back to "nonzero".'),i="nonzero");let s=i==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Pi.area(c);if(h===0)continue;let d=new aa;for(let u=0;u<c.length;u++)d.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:n(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new bo;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new Di;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function Od(e,t,n,i){let s=my(i);switch(n){case Ad:return e*t;case Ic:return e*t/s.components*s.byteLength;case Pc:return e*t/s.components*s.byteLength;case ks:return e*t*2/s.components*s.byteLength;case Lc:return e*t*2/s.components*s.byteLength;case Td:return e*t*3/s.components*s.byteLength;case Si:return e*t*4/s.components*s.byteLength;case Nc:return e*t*4/s.components*s.byteLength;case No:case Do:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Uo:case Fo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Uc:case Oc:return Math.max(e,16)*Math.max(t,8)/4;case Dc:case Fc:return Math.max(e,8)*Math.max(t,8)/2;case Bc:case kc:case Gc:case Vc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case zc:case Oo:case Hc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case qc:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case $c:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case jc:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case th:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case eh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ih:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case sh:case rh:case ah:return Math.ceil(e/4)*Math.ceil(t/4)*16;case oh:case lh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Bo:case ch:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function my(e){switch(e){case Zn:case bd:return{byteLength:1,components:1};case ha:case Md:case Kn:return{byteLength:2,components:1};case Cc:case Rc:return{byteLength:2,components:4};case Mi:case Ec:case li:return{byteLength:4,components:1};case Sd:case wd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function j0(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Sy(e){let t=new WeakMap;function n(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=e.SHORT;else if(c instanceof Uint32Array)f=e.UNSIGNED_INT;else if(c instanceof Int32Array)f=e.INT;else if(c instanceof Int8Array)f=e.BYTE;else if(c instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];e.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var wy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ay=`#ifdef USE_ALPHAHASH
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
#endif`,Ty=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ey=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ry=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Iy=`#ifdef USE_AOMAP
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
#endif`,Py=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ly=`#ifdef USE_BATCHING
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
#endif`,Ny=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Oy=`#ifdef USE_IRIDESCENCE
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
#endif`,By=`#ifdef USE_BUMPMAP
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
#endif`,ky=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$y=`#define PI 3.141592653589793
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
} // validated`,Yy=`vec3 transformedNormal = objectNormal;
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
#endif`,Zy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ky=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qy="gl_FragColor = linearToOutputTexel( gl_FragColor );",t2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e2=`#ifdef USE_ENVMAP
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
#endif`,n2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,i2=`#ifdef USE_ENVMAP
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
#endif`,s2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r2=`#ifdef USE_ENVMAP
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
#endif`,a2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h2=`#ifdef USE_GRADIENTMAP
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
}`,u2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,m2=`#ifdef USE_ENVMAP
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
#endif`,g2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y2=`PhysicalMaterial material;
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
#endif`,b2=`uniform sampler2D dfgLUT;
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
}`,M2=`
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
#endif`,S2=`#if defined( RE_IndirectDiffuse )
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
#endif`,w2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,T2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N2=`#if defined( USE_POINTS_UV )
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
#endif`,D2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O2=`#if defined( USE_MORPHCOLORS )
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
#endif`,B2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k2=`#ifdef USE_MORPHTARGETS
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
#endif`,z2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,q2=`#ifdef USE_NORMALMAP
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
#endif`,$2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l3=`float getShadowMask() {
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
}`,c3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h3=`#ifdef USE_SKINNING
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
#endif`,u3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d3=`#ifdef USE_SKINNING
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
#endif`,f3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_3=`#ifdef USE_TRANSMISSION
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
#endif`,x3=`#ifdef USE_TRANSMISSION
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
#endif`,v3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w3=`uniform sampler2D t2D;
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
}`,A3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T3=`uniform float backgroundBlurriness;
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
}`,E3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R3=`#include <common>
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
}`,I3=`#if DEPTH_PACKING == 3200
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
}`,P3=`#define DISTANCE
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
}`,L3=`#define DISTANCE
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
}`,N3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U3=`uniform float scale;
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
}`,F3=`uniform vec3 diffuse;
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
}`,O3=`#include <common>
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
}`,B3=`uniform vec3 diffuse;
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
}`,k3=`#define LAMBERT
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
}`,z3=`#define LAMBERT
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
}`,G3=`#define MATCAP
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
}`,V3=`#define MATCAP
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
}`,H3=`#define NORMAL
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
}`,W3=`#define NORMAL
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
}`,X3=`#define PHONG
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
}`,q3=`#define PHONG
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
}`,$3=`#define STANDARD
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
}`,Y3=`#define STANDARD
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
}`,Z3=`#define TOON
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
}`,K3=`#define TOON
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
}`,j3=`uniform float size;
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
}`,J3=`uniform vec3 diffuse;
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
}`,Q3=`#include <common>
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
}`,eb=`uniform float rotation;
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
}`,nb=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:wy,alphahash_pars_fragment:Ay,alphamap_fragment:Ty,alphamap_pars_fragment:Ey,alphatest_fragment:Cy,alphatest_pars_fragment:Ry,aomap_fragment:Iy,aomap_pars_fragment:Py,batching_pars_vertex:Ly,batching_vertex:Ny,begin_vertex:Dy,beginnormal_vertex:Uy,bsdfs:Fy,iridescence_fragment:Oy,bumpmap_pars_fragment:By,clipping_planes_fragment:ky,clipping_planes_pars_fragment:zy,clipping_planes_pars_vertex:Gy,clipping_planes_vertex:Vy,color_fragment:Hy,color_pars_fragment:Wy,color_pars_vertex:Xy,color_vertex:qy,common:$y,defaultnormal_vertex:Yy,displacementmap_pars_vertex:Zy,displacementmap_vertex:Ky,emissivemap_fragment:jy,emissivemap_pars_fragment:Jy,colorspace_fragment:Qy,colorspace_pars_fragment:t2,envmap_fragment:e2,envmap_common_pars_fragment:n2,envmap_pars_fragment:i2,envmap_pars_vertex:s2,envmap_physical_pars_fragment:m2,envmap_vertex:r2,fog_vertex:a2,fog_pars_vertex:o2,fog_fragment:l2,fog_pars_fragment:c2,gradientmap_pars_fragment:h2,lightmap_pars_fragment:u2,lights_lambert_fragment:d2,lights_lambert_pars_fragment:f2,lights_pars_begin:p2,lights_toon_fragment:g2,lights_toon_pars_fragment:_2,lights_phong_fragment:x2,lights_phong_pars_fragment:v2,lights_physical_fragment:y2,lights_physical_pars_fragment:b2,lights_fragment_begin:M2,lights_fragment_maps:S2,lights_fragment_end:w2,lightprobes_pars_fragment:A2,logdepthbuf_fragment:T2,logdepthbuf_pars_fragment:E2,logdepthbuf_pars_vertex:C2,logdepthbuf_vertex:R2,map_fragment:I2,map_pars_fragment:P2,map_particle_fragment:L2,map_particle_pars_fragment:N2,metalnessmap_fragment:D2,metalnessmap_pars_fragment:U2,morphinstance_vertex:F2,morphcolor_vertex:O2,morphnormal_vertex:B2,morphtarget_pars_vertex:k2,morphtarget_vertex:z2,normal_fragment_begin:G2,normal_fragment_maps:V2,normal_pars_fragment:H2,normal_pars_vertex:W2,normal_vertex:X2,normalmap_pars_fragment:q2,clearcoat_normal_fragment_begin:$2,clearcoat_normal_fragment_maps:Y2,clearcoat_pars_fragment:Z2,iridescence_pars_fragment:K2,opaque_fragment:j2,packing:J2,premultiplied_alpha_fragment:Q2,project_vertex:t3,dithering_fragment:e3,dithering_pars_fragment:n3,roughnessmap_fragment:i3,roughnessmap_pars_fragment:s3,shadowmap_pars_fragment:r3,shadowmap_pars_vertex:a3,shadowmap_vertex:o3,shadowmask_pars_fragment:l3,skinbase_vertex:c3,skinning_pars_vertex:h3,skinning_vertex:u3,skinnormal_vertex:d3,specularmap_fragment:f3,specularmap_pars_fragment:p3,tonemapping_fragment:m3,tonemapping_pars_fragment:g3,transmission_fragment:_3,transmission_pars_fragment:x3,uv_pars_fragment:v3,uv_pars_vertex:y3,uv_vertex:b3,worldpos_vertex:M3,background_vert:S3,background_frag:w3,backgroundCube_vert:A3,backgroundCube_frag:T3,cube_vert:E3,cube_frag:C3,depth_vert:R3,depth_frag:I3,distance_vert:P3,distance_frag:L3,equirect_vert:N3,equirect_frag:D3,linedashed_vert:U3,linedashed_frag:F3,meshbasic_vert:O3,meshbasic_frag:B3,meshlambert_vert:k3,meshlambert_frag:z3,meshmatcap_vert:G3,meshmatcap_frag:V3,meshnormal_vert:H3,meshnormal_frag:W3,meshphong_vert:X3,meshphong_frag:q3,meshphysical_vert:$3,meshphysical_frag:Y3,meshtoon_vert:Z3,meshtoon_frag:K3,points_vert:j3,points_frag:J3,shadow_vert:Q3,shadow_frag:tb,sprite_vert:eb,sprite_frag:nb},Ut={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Oi={basic:{uniforms:Tn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Tn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Tn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Tn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Tn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ae(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Tn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Tn([Ut.points,Ut.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Tn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Tn([Ut.common,Ut.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Tn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Tn([Ut.sprite,Ut.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:Tn([Ut.common,Ut.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:Tn([Ut.lights,Ut.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Oi.physical={uniforms:Tn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var uh={r:0,b:0,g:0},ib=new Me,J0=new Yt;J0.set(-1,0,0,0,1,0,0,0,1);function sb(e,t,n,i,s,r){let a=new ae(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let v=S.backgroundBlurriness>0;w=t.get(w,v)}return w}function p(S){let w=!1,v=f(S);v===null?g(a,o):v&&v.isColor&&(g(v,1),w=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(e.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function x(S,w){let v=f(w);v&&v.isCubeTexture?(c===void 0&&(c=new We(new Ns(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:fr(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ib.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(J0),c.material.toneMapped=ge.getTransfer(v.colorSpace)!==Ie,(h!==v||d!==v.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=e.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new We(new ar(2,2),new Dn({name:"BackgroundMaterial",uniforms:fr(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ge.getTransfer(v.colorSpace)!==Ie,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=e.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function g(S,w){S.getRGB(uh,Dd(e)),n.buffers.color.setClear(uh.r,uh.g,uh.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),o=w,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,g(a,o)},render:p,addToRenderList:x,dispose:m}}function rb(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(G,X,Z,R,K){let nt=!1,$=d(G,R,Z,X);r!==$&&(r=$,c(r.object)),nt=f(G,R,Z,K),nt&&p(G,R,Z,K),K!==null&&t.update(K,e.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,v(G,X,Z,R),K!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return e.createVertexArray()}function c(G){return e.bindVertexArray(G)}function h(G){return e.deleteVertexArray(G)}function d(G,X,Z,R){let K=R.wireframe===!0,nt=i[X.id];nt===void 0&&(nt={},i[X.id]=nt);let $=G.isInstancedMesh===!0?G.id:0,q=nt[$];q===void 0&&(q={},nt[$]=q);let Q=q[Z.id];Q===void 0&&(Q={},q[Z.id]=Q);let at=Q[K];return at===void 0&&(at=u(l()),Q[K]=at),at}function u(G){let X=[],Z=[],R=[];for(let K=0;K<n;K++)X[K]=0,Z[K]=0,R[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:Z,attributeDivisors:R,object:G,attributes:{},index:null}}function f(G,X,Z,R){let K=r.attributes,nt=X.attributes,$=0,q=Z.getAttributes();for(let Q in q)if(q[Q].location>=0){let dt=K[Q],Pt=nt[Q];if(Pt===void 0&&(Q==="instanceMatrix"&&G.instanceMatrix&&(Pt=G.instanceMatrix),Q==="instanceColor"&&G.instanceColor&&(Pt=G.instanceColor)),dt===void 0||dt.attribute!==Pt||Pt&&dt.data!==Pt.data)return!0;$++}return r.attributesNum!==$||r.index!==R}function p(G,X,Z,R){let K={},nt=X.attributes,$=0,q=Z.getAttributes();for(let Q in q)if(q[Q].location>=0){let dt=nt[Q];dt===void 0&&(Q==="instanceMatrix"&&G.instanceMatrix&&(dt=G.instanceMatrix),Q==="instanceColor"&&G.instanceColor&&(dt=G.instanceColor));let Pt={};Pt.attribute=dt,dt&&dt.data&&(Pt.data=dt.data),K[Q]=Pt,$++}r.attributes=K,r.attributesNum=$,r.index=R}function x(){let G=r.newAttributes;for(let X=0,Z=G.length;X<Z;X++)G[X]=0}function g(G){m(G,0)}function m(G,X){let Z=r.newAttributes,R=r.enabledAttributes,K=r.attributeDivisors;Z[G]=1,R[G]===0&&(e.enableVertexAttribArray(G),R[G]=1),K[G]!==X&&(e.vertexAttribDivisor(G,X),K[G]=X)}function S(){let G=r.newAttributes,X=r.enabledAttributes;for(let Z=0,R=X.length;Z<R;Z++)X[Z]!==G[Z]&&(e.disableVertexAttribArray(Z),X[Z]=0)}function w(G,X,Z,R,K,nt,$){$===!0?e.vertexAttribIPointer(G,X,Z,K,nt):e.vertexAttribPointer(G,X,Z,R,K,nt)}function v(G,X,Z,R){x();let K=R.attributes,nt=Z.getAttributes(),$=X.defaultAttributeValues;for(let q in nt){let Q=nt[q];if(Q.location>=0){let at=K[q];if(at===void 0&&(q==="instanceMatrix"&&G.instanceMatrix&&(at=G.instanceMatrix),q==="instanceColor"&&G.instanceColor&&(at=G.instanceColor)),at!==void 0){let dt=at.normalized,Pt=at.itemSize,Bt=t.get(at);if(Bt===void 0)continue;let ot=Bt.buffer,bt=Bt.type,Nt=Bt.bytesPerElement,st=bt===e.INT||bt===e.UNSIGNED_INT||at.gpuType===Ec;if(at.isInterleavedBufferAttribute){let k=at.data,P=k.isInterleavedBuffer===!0?k.stride:k.itemSize,L=at.offset;if(k.isInstancedInterleavedBuffer||k.isInstancedBufferAttribute){for(let V=0;V<Q.locationSize;V++)m(Q.location+V,k.meshPerAttribute);G.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let V=0;V<Q.locationSize;V++)g(Q.location+V);e.bindBuffer(e.ARRAY_BUFFER,ot);for(let V=0;V<Q.locationSize;V++)w(Q.location+V,Pt/Q.locationSize,bt,dt,P*Nt,(L+Pt/Q.locationSize*V)*Nt,st)}else{if(at.isInstancedBufferAttribute){for(let k=0;k<Q.locationSize;k++)m(Q.location+k,at.meshPerAttribute);G.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let k=0;k<Q.locationSize;k++)g(Q.location+k);e.bindBuffer(e.ARRAY_BUFFER,ot);for(let k=0;k<Q.locationSize;k++)w(Q.location+k,Pt/Q.locationSize,bt,dt,Pt*Nt,Pt/Q.locationSize*k*Nt,st)}}else if($!==void 0){let dt=$[q];if(dt!==void 0)switch(dt.length){case 2:e.vertexAttrib2fv(Q.location,dt);break;case 3:e.vertexAttrib3fv(Q.location,dt);break;case 4:e.vertexAttrib4fv(Q.location,dt);break;default:e.vertexAttrib1fv(Q.location,dt)}}}}S()}function E(){z();for(let G in i){let X=i[G];for(let Z in X){let R=X[Z];for(let K in R){let nt=R[K];for(let $ in nt)h(nt[$].object),delete nt[$];delete R[K]}}delete i[G]}}function A(G){if(i[G.id]===void 0)return;let X=i[G.id];for(let Z in X){let R=X[Z];for(let K in R){let nt=R[K];for(let $ in nt)h(nt[$].object),delete nt[$];delete R[K]}}delete i[G.id]}function _(G){for(let X in i){let Z=i[X];for(let R in Z){let K=Z[R];if(K[G.id]===void 0)continue;let nt=K[G.id];for(let $ in nt)h(nt[$].object),delete nt[$];delete K[G.id]}}}function y(G){for(let X in i){let Z=i[X],R=G.isInstancedMesh===!0?G.id:0,K=Z[R];if(K!==void 0){for(let nt in K){let $=K[nt];for(let q in $)h($[q].object),delete $[q];delete K[nt]}delete Z[R],Object.keys(Z).length===0&&delete i[X]}}}function z(){N(),a=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:N,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function ab(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){h!==0&&(e.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ob(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Si&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let y=_===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Zn&&_!==li&&!y&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:v,maxSamples:E,samples:A}}function lb(e){let t=this,n=null,i=0,s=!1,r=!1,a=new vi,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=e.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let S=r?0:i,w=S*4,v=m.clippingState||null;l.value=v,v=h(p,u,w,f);for(let E=0;E!==w;++E)v[E]=n[E];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,v=f;w!==x;++w,v+=4)a.copy(d[w]).applyMatrix4(S,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var pr=class extends Xn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new uo(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ns(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:cr});r.uniforms.tEquirect.value=n;let a=new We(s,r),o=n.minFilter;return n.minFilter===os&&(n.minFilter=gn),new Os(1,10,this).update(t,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,s);t.setRenderTarget(r)}},I0=256,cb=3,hb=20,Q0=256,tg=16,ub=3,db=new B,fb=new ae,fa=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Os(1,10,null),this._boxMesh=new We(new Ns(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=db}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(fb));let g=new Os(i,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=L0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(I0,b0(t))}_fromTexture(t,n){t.mapping===ur||t.mapping===ca?this._setSize(t.image.length===0?I0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=P0(t,!1,!1),i=Math.log2(t)-cb;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=P0(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=n;let a=t.width>>n;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===ur||t.mapping===ca?(this._cubemapMaterial===null&&(this._cubemapMaterial=N0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=L0()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pb(),this._integrationMaterial=mb());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/tg);for(let a=0;a<=i;a++){let o=e.lodToRoughness(a,i);if(a>i-ub)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(Q0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=gb());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function P0(e,t,n){return new pr(e,{minFilter:os,generateMipmaps:t,type:Kn,colorSpace:ss,depthBuffer:n})}function Go(e,t,n){return new Dn({name:e,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:n,side:_n,blending:cr,depthTest:!1,depthWrite:!1})}function pb(){return Go("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function mb(){return Go("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tg}},`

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
	`)}function gb(){return Go("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hb}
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
	`)}function _b(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===wc||f===Ac)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new pr(p.height);return x.fromEquirectangularTexture(e,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===wc||f===Ac,x=f===ur||f===ca;if(p||x){let g=n.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new fa(e)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{let S=u.image;return p&&S&&S.height>0||x&&S&&l(S)?(i===null&&(i=new fa(e)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===wc?u.mapping=ur:f===Ac&&(u.mapping=ca),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=n.get(f);p!==void 0&&(n.delete(f),p.dispose())}function d(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function xb(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&ja("WebGLRenderer: "+i+" extension not supported."),s}}}function vb(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],e.ARRAY_BUFFER)}function d(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let S=x!==null?x.array.length:g.array.length/3-1,w=g.count>=65535?oo:ao,v=new w(Math.ceil(S/3)*6,1),E=v.array;if(x!==null){let _=x.array;m=x.version;for(let y=0,z=0;y<S;y+=3){let N=_[y+0],G=_[y+1],X=_[y+2];E[z++]=N,E[z++]=G,E[z++]=G,E[z++]=X,E[z++]=X,E[z++]=N}}else{m=g.version;for(let _=0,y=0;_<S;_+=3){let z=_+0,N=_+1,G=_+2;E[y++]=z,E[y++]=N,E[y++]=N,E[y++]=G,E[y++]=G,E[y++]=z}}v.version=m;let A=r.get(p);A&&t.remove(A),r.set(p,v)}function u(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function yb(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){e.drawElements(i,u,r,d*a),n.update(u,i,1)}function c(d,u,f){f!==0&&(e.drawElementsInstanced(i,u,r,d*a,f),n.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function bb(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:se("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Mb(e,t,n){let i=new WeakMap,s=new He;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let z=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let v=o.attributes.position.count*w,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let A=new Float32Array(v*E*4*d),_=new so(A,v,E,d);_.type=li,_.needsUpdate=!0;let y=w*4;for(let N=0;N<d;N++){let G=g[N],X=m[N],Z=S[N],R=v*E*4*N;for(let K=0;K<G.count;K++){let nt=K*y;f===!0&&(s.fromBufferAttribute(G,K),A[R+nt+0]=s.x,A[R+nt+1]=s.y,A[R+nt+2]=s.z,A[R+nt+3]=0),p===!0&&(s.fromBufferAttribute(X,K),A[R+nt+4]=s.x,A[R+nt+5]=s.y,A[R+nt+6]=s.z,A[R+nt+7]=0),x===!0&&(s.fromBufferAttribute(Z,K),A[R+nt+8]=s.x,A[R+nt+9]=s.y,A[R+nt+10]=s.z,A[R+nt+11]=Z.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new ct(v,E)},i.set(o,u),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",p),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function Sb(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:o}}var wb={[pd]:"LINEAR_TONE_MAPPING",[md]:"REINHARD_TONE_MAPPING",[gd]:"CINEON_TONE_MAPPING",[_d]:"ACES_FILMIC_TONE_MAPPING",[vd]:"AGX_TONE_MAPPING",[Po]:"NEUTRAL_TONE_MAPPING",[xd]:"CUSTOM_TONE_MAPPING"};function Ab(e,t,n,i,s,r){let a=new Xn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new nn;h.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xe([0,2,0,0,2,0],2));let d=new cc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new We(h,d),f=new bc(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,S=null,w=[],v=!1;this.setSize=function(E,A){a.setSize(E,A),o!==null&&o.setSize(E,A),l!==null&&l.setSize(E,A);for(let _=0;_<w.length;_++){let y=w[_];y.setSize&&y.setSize(E,A)}},this.setEffects=function(E){w=E,v=w.length>0&&w[0].isRenderPass===!0;let A=a.width,_=a.height;w.length>0&&o===null&&(o=new Xn(A,_,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(A,_,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&w.some(z=>z.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new as(A,_),r===!0&&(c.format=ls,c.type=dr)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let z=0;z<w.length;z++){let N=w[z];N.setSize&&N.setSize(A,_),y&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(E,A){if(g||E.toneMapping===Ui&&w.length===0)return!1;if(S=A,A!==null){let _=A.width,y=A.height;(a.width!==_||a.height!==y)&&this.setSize(_,y)}return v===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=Ui,!0},this.hasRenderPass=function(){return v},this.end=function(E,A){E.toneMapping=m,g=!0;let _=a,y=o;for(let z=0;z<w.length;z++){let N=w[z];N.enabled!==!1&&(N.render(E,y,_,A),N.needsSwap!==!1&&(_=y,y=y===o?l:o))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,d.defines={},ge.getTransfer(p)===Ie&&(d.defines.SRGB_TRANSFER="");let z=wb[x];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(S),E.render(u,f),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var eg=new An,ng=new as(1,1),ig=new po(1),sg=new so,rg=new ec,ag=new uo,D0=[],U0=[],F0=new Float32Array(16),O0=new Float32Array(9),B0=new Float32Array(4);function pa(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=D0[s];if(r===void 0&&(r=new Float32Array(s),D0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function sn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function rn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function ph(e,t){let n=U0[t];n===void 0&&(n=new Int32Array(t),U0[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Tb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Eb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2fv(this.addr,t),rn(n,t)}}function Cb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(sn(n,t))return;e.uniform3fv(this.addr,t),rn(n,t)}}function Rb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4fv(this.addr,t),rn(n,t)}}function Ib(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(sn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),rn(n,t)}else{if(sn(n,i))return;B0.set(i),e.uniformMatrix2fv(this.addr,!1,B0),rn(n,i)}}function Pb(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(sn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),rn(n,t)}else{if(sn(n,i))return;O0.set(i),e.uniformMatrix3fv(this.addr,!1,O0),rn(n,i)}}function Lb(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(sn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),rn(n,t)}else{if(sn(n,i))return;F0.set(i),e.uniformMatrix4fv(this.addr,!1,F0),rn(n,i)}}function Nb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Db(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2iv(this.addr,t),rn(n,t)}}function Ub(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sn(n,t))return;e.uniform3iv(this.addr,t),rn(n,t)}}function Fb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4iv(this.addr,t),rn(n,t)}}function Ob(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Bb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2uiv(this.addr,t),rn(n,t)}}function kb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sn(n,t))return;e.uniform3uiv(this.addr,t),rn(n,t)}}function zb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4uiv(this.addr,t),rn(n,t)}}function mh(e){return e.version===0&&(e.compareFunction=Rd,e.needsUpdate=!0),e}function Gb(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?r=mh(ng):r=eg,n.setTexture2D(t||r,s)}function Vb(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||rg,s)}function Hb(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=mh(ig):r=ag,n.setTextureCube(t||r,s)}function Wb(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||sg,s)}function Xb(e){switch(e){case 5126:return Tb;case 35664:return Eb;case 35665:return Cb;case 35666:return Rb;case 35674:return Ib;case 35675:return Pb;case 35676:return Lb;case 5124:case 35670:return Nb;case 35667:case 35671:return Db;case 35668:case 35672:return Ub;case 35669:case 35673:return Fb;case 5125:return Ob;case 36294:return Bb;case 36295:return kb;case 36296:return zb;case 35678:case 36198:case 36298:case 36306:case 35682:return Gb;case 35679:case 36299:case 36307:return Vb;case 35680:case 36300:case 36308:case 36293:return Hb;case 36289:case 36303:case 36311:case 36292:return Wb}}function qb(e,t){e.uniform1fv(this.addr,t)}function $b(e,t){let n=pa(t,this.size,2);e.uniform2fv(this.addr,n)}function Yb(e,t){let n=pa(t,this.size,3);e.uniform3fv(this.addr,n)}function Zb(e,t){let n=pa(t,this.size,4);e.uniform4fv(this.addr,n)}function Kb(e,t){let n=pa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function jb(e,t){let n=pa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Jb(e,t){let n=pa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Qb(e,t){e.uniform1iv(this.addr,t)}function tM(e,t){e.uniform2iv(this.addr,t)}function eM(e,t){e.uniform3iv(this.addr,t)}function nM(e,t){e.uniform4iv(this.addr,t)}function iM(e,t){e.uniform1uiv(this.addr,t)}function sM(e,t){e.uniform2uiv(this.addr,t)}function rM(e,t){e.uniform3uiv(this.addr,t)}function aM(e,t){e.uniform4uiv(this.addr,t)}function oM(e,t,n){let i=this.cache,s=t.length,r=ph(n,s);sn(i,r)||(e.uniform1iv(this.addr,r),rn(i,r));let a;this.type===e.SAMPLER_2D_SHADOW?a=mh(ng):a=eg;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function lM(e,t,n){let i=this.cache,s=t.length,r=ph(n,s);sn(i,r)||(e.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)n.setTexture3D(t[a]||rg,r[a])}function cM(e,t,n){let i=this.cache,s=t.length,r=ph(n,s);sn(i,r)||(e.uniform1iv(this.addr,r),rn(i,r));let a;this.type===e.SAMPLER_CUBE_SHADOW?a=mh(ig):a=ag;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function hM(e,t,n){let i=this.cache,s=t.length,r=ph(n,s);sn(i,r)||(e.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||sg,r[a])}function uM(e){switch(e){case 5126:return qb;case 35664:return $b;case 35665:return Yb;case 35666:return Zb;case 35674:return Kb;case 35675:return jb;case 35676:return Jb;case 5124:case 35670:return Qb;case 35667:case 35671:return tM;case 35668:case 35672:return eM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return sM;case 36295:return rM;case 36296:return aM;case 35678:case 36198:case 36298:case 36306:case 35682:return oM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return hM}}var Xd=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Xb(n.type)}},qd=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=uM(n.type)}},$d=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,n[o.id],i)}}},Hd=/(\w+)(\])?(\[|\.)?/g;function k0(e,t){e.seq.push(t),e.map[t.id]=t}function dM(e,t,n){let i=e.name,s=i.length;for(Hd.lastIndex=0;;){let r=Hd.exec(i),a=Hd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){k0(n,c===void 0?new Xd(o,e,t):new qd(o,e,t));break}else{let d=n.map[o];d===void 0&&(d=new $d(o),k0(n,d)),n=d}}}var da=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(n,a),l=t.getUniformLocation(n,o.name);dM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in n&&i.push(a)}return i}};function z0(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var fM=37297,pM=0;function mM(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var G0=new Yt;function gM(e){ge._getMatrix(G0,ge.workingColorSpace,e);let t=`mat3( ${G0.elements.map(n=>n.toFixed(4))} )`;switch(ge.getTransfer(e)){case eo:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function V0(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+mM(e.getShaderSource(t),o)}else return r}function _M(e,t){let n=gM(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xM={[pd]:"Linear",[md]:"Reinhard",[gd]:"Cineon",[_d]:"ACESFilmic",[vd]:"AgX",[Po]:"Neutral",[xd]:"Custom"};function vM(e,t){let n=xM[t];return n===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var dh=new B;function yM(){ge.getLuminanceCoefficients(dh);let e=dh.x.toFixed(4),t=dh.y.toFixed(4),n=dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bM(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function MM(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function SM(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function zo(e){return e!==""}function H0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function W0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yd(e){return e.replace(wM,AM)}function AM(e,t){let n=ue[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yd(n)}var TM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function X0(e){return e.replace(TM,EM)}function EM(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function q0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var CM={[Io]:"SHADOWMAP_TYPE_PCF",[oa]:"SHADOWMAP_TYPE_VSM"};function RM(e){return CM[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var IM={[ca]:"ENVMAP_MODE_REFRACTION"};function PM(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":IM[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var LM={[fd]:"ENVMAP_BLENDING_MULTIPLY",[r0]:"ENVMAP_BLENDING_MIX",[a0]:"ENVMAP_BLENDING_ADD"};function NM(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":LM[e.combine]||"ENVMAP_BLENDING_NONE"}function DM(e,t,n,i){let s=e.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=RM(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=PM(n),d=NM(n),u=bM(n),f=MM(r),p=s.createProgram(),x,g,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(zo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(zo).join(`
`),g.length>0&&(g+=`
`)):(x=[q0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),g=[q0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ui?"#define TONE_MAPPING":"",n.toneMapping!==Ui?ue.tonemapping_pars_fragment:"",n.toneMapping!==Ui?vM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,_M("linearToOutputTexel",n.outputColorSpace),yM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(zo).join(`
`)),a=Yd(a),a=H0(a,n),a=W0(a,n),o=Yd(o),o=H0(o,n),o=W0(o,n),a=X0(a),o=X0(o),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",n.glslVersion===Id?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=m+x+a,w=m+g+o,v=z0(s,s.VERTEX_SHADER,S),E=z0(s,s.FRAGMENT_SHADER,w);s.attachShader(p,v),s.attachShader(p,E),n.index0AttributeName!==void 0?s.bindAttribLocation(p,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(N){if(e.debug.checkShaderErrors){let G=s.getProgramInfoLog(p)||"",X=s.getShaderInfoLog(v)||"",Z=s.getShaderInfoLog(E)||"",R=G.trim(),K=X.trim(),nt=Z.trim(),$=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if($=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,p,v,E);else{let Q=V0(s,v,"vertex"),at=V0(s,E,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+R+`
`+Q+`
`+at)}else R!==""?ee("WebGLProgram: Program Info Log:",R):(K===""||nt==="")&&(q=!1);q&&(N.diagnostics={runnable:$,programLog:R,vertexShader:{log:K,prefix:x},fragmentShader:{log:nt,prefix:g}})}s.deleteShader(v),s.deleteShader(E),_=new da(s,p),y=SM(s,p)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let z=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(p,fM)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=E,this}var UM=0,Zd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Kd(t),n.set(t,i)),i}},Kd=class{constructor(t){this.id=UM++,this.code=t,this.usedTimes=0}};function FM(e){return e===ks||e===Oo||e===Bo}function OM(e,t,n,i,s,r){let a=new ro,o=new Zd,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,y,z,N,G,X){let Z=N.fog,R=G.geometry,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?N.environment:null,nt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,$=t.get(_.envMap||K,nt),q=u[_.type],Q=i.precision;_.precision!==null&&(Q=i.getMaxPrecision(_.precision),Q!==_.precision&&ee("WebGLProgram.getParameters:",_.precision,"not supported, using",Q,"instead."));let at=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,dt=at!==void 0?at.length:0,Pt=0;R.morphAttributes.position!==void 0&&(Pt=1),R.morphAttributes.normal!==void 0&&(Pt=2),R.morphAttributes.color!==void 0&&(Pt=3);let Bt,ot,bt,Nt;if(q){let Dt=Oi[q];Bt=Dt.vertexShader,ot=Dt.fragmentShader}else{Bt=_.vertexShader,ot=_.fragmentShader;let Dt=o.getVertexShaderStage(_),Pe=o.getFragmentShaderStage(_);o.update(_,Dt,Pe),bt=Dt.id,Nt=Pe.id}let st=e.getRenderTarget(),k=e.state.buffers.depth.getReversed(),P=G.isInstancedMesh===!0,L=G.isBatchedMesh===!0,V=!!_.map,ut=!!_.matcap,mt=!!$,T=mt&&$.isPMREMTexture===!0,Y=!!_.aoMap,D=!!_.lightMap,et=!!_.bumpMap&&_.wireframe===!1,j=!!_.normalMap,H=!!_.displacementMap,J=!!_.emissiveMap,I=!!_.metalnessMap,F=!!_.roughnessMap,gt=_.anisotropy>0,U=_.clearcoat>0,Qt=_.diffuseRoughness>0,te=_.dispersion>0,oe=_.retroreflectivity>0,vt=_.iridescence>0,Ee=_.sheen>0,qt=_.transmission>0,ie=gt&&!!_.anisotropyMap,C=U&&!!_.clearcoatMap,b=U&&!!_.clearcoatNormalMap,tt=U&&!!_.clearcoatRoughnessMap,yt=Qt&&!!_.diffuseRoughnessMap,xt=vt&&!!_.iridescenceMap,wt=vt&&!!_.iridescenceThicknessMap,Et=Ee&&!!_.sheenColorMap,ft=Ee&&!!_.sheenRoughnessMap,pt=!!_.specularMap,Ct=!!_.specularColorMap,O=!!_.specularIntensityMap,_t=qt&&!!_.transmissionMap,ht=qt&&!!_.thicknessMap,Rt=!!_.gradientMap,St=!!_.alphaMap,Tt=_.alphaTest>0,$t=!!_.alphaHash,he=!!_.extensions,Mt=Ui;_.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Mt=e.toneMapping);let Jt=T?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,ce={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:Bt,fragmentShader:ot,defines:_.defines,customVertexShaderID:bt,customFragmentShaderID:Nt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Q,batching:L,batchingColor:L&&G._colorsTexture!==null,instancing:P,instancingColor:P&&G.instanceColor!==null,instancingMorph:P&&G.morphTexture!==null,outputColorSpace:st===null?e.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:V,matcap:ut,envMap:mt,envMapMode:mt&&$.mapping,envMapPMREM:T,envMapMaxLod:T?Jt.length-1:null,envMapSize:T?Jt[0].width:null,aoMap:Y,lightMap:D,bumpMap:et,normalMap:j,displacementMap:H,emissiveMap:J,normalMapObjectSpace:j&&_.normalMapType===c0,normalMapTangentSpace:j&&_.normalMapType===hh,packedNormalMap:j&&_.normalMapType===hh&&FM(_.normalMap.format),metalnessMap:I,roughnessMap:F,anisotropy:gt,anisotropyMap:ie,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:tt,diffuseRoughness:Qt,diffuseRoughnessMap:yt,dispersion:te,retroreflection:oe,iridescence:vt,iridescenceMap:xt,iridescenceThicknessMap:wt,sheen:Ee,sheenColorMap:Et,sheenRoughnessMap:ft,specularMap:pt,specularColorMap:Ct,specularIntensityMap:O,transmission:qt,transmissionMap:_t,thicknessMap:ht,gradientMap:Rt,opaque:_.transparent===!1&&_.blending===la&&_.alphaToCoverage===!1,alphaMap:St,alphaTest:Tt,alphaHash:$t,combine:_.combine,mapUv:V&&f(_.map.channel),aoMapUv:Y&&f(_.aoMap.channel),lightMapUv:D&&f(_.lightMap.channel),bumpMapUv:et&&f(_.bumpMap.channel),normalMapUv:j&&f(_.normalMap.channel),displacementMapUv:H&&f(_.displacementMap.channel),emissiveMapUv:J&&f(_.emissiveMap.channel),metalnessMapUv:I&&f(_.metalnessMap.channel),roughnessMapUv:F&&f(_.roughnessMap.channel),anisotropyMapUv:ie&&f(_.anisotropyMap.channel),clearcoatMapUv:C&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ft&&f(_.sheenRoughnessMap.channel),specularMapUv:pt&&f(_.specularMap.channel),specularColorMapUv:Ct&&f(_.specularColorMap.channel),specularIntensityMapUv:O&&f(_.specularIntensityMap.channel),transmissionMapUv:_t&&f(_.transmissionMap.channel),thicknessMapUv:ht&&f(_.thicknessMap.channel),alphaMapUv:St&&f(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(j||gt),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!R.attributes.uv&&(V||St),fog:!!Z,useFog:_.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&j===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:k,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Pt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:X.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&z.length>0,shadowMapType:e.shadowMap.type,toneMapping:Mt,decodeVideoTexture:V&&_.map.isVideoTexture===!0&&ge.getTransfer(_.map.colorSpace)===Ie,decodeVideoTextureEmissive:J&&_.emissiveMap.isVideoTexture===!0&&ge.getTransfer(_.emissiveMap.colorSpace)===Ie,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Yn,flipSided:_.side===_n,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:he&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&_.extensions.multiDraw===!0||L)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function x(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let z in _.defines)y.push(z),y.push(_.defines[z]);return _.isRawShaderMaterial===!1&&(g(y,_),m(y,_),y.push(e.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function g(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function m(_,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){let y=u[_.type],z;if(y){let N=Oi[y];z=E0.clone(N.uniforms)}else z=_.uniforms;return z}function w(_,y){let z=h.get(y);return z!==void 0?++z.usedTimes:(z=new DM(e,y,_,s),c.push(z),h.set(y,z)),z}function v(_){if(--_.usedTimes===0){let y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:S,acquireProgram:w,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:A}}function BM(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);return o===void 0&&(o={},e.set(a,o)),o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function kM(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function $0(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Y0(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,g,m){let S=e[t];return S===void 0?(S={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},e[t]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=p,S.materialVariant=a(u),S.groupOrder=x,S.renderOrder=u.renderOrder,S.z=g,S.group=m),t++,S}function l(u,f,p,x,g,m,S){S.reversedDepth===!0&&(g=-g);let w=o(u,f,p,x,g,m);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):n.push(w)}function c(u,f,p,x,g,m){let S=o(u,f,p,x,g,m);p.transmission>0?i.unshift(S):p.transparent===!0?s.unshift(S):n.unshift(S)}function h(u,f){n.length>1&&n.sort(u||kM),i.length>1&&i.sort(f||$0),s.length>1&&s.sort(f||$0)}function d(){for(let u=t,f=e.length;u<f;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function zM(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;return r===void 0?(a=new Y0,e.set(i,[a])):s>=r.length?(a=new Y0,r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function GM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new B,color:new ae};break;case"SpotLight":n={position:new B,direction:new B,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new B,color:new ae,distance:0,decay:0};break;case"HemisphereLight":n={direction:new B,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":n={color:new ae,position:new B,halfWidth:new B,halfHeight:new B};break}return e[t.id]=n,n}}}function VM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var HM=0;function WM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function XM(e){let t=new GM,n=VM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new Me,a=new Me;function o(c){let h=0,d=0,u=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,S=0,w=0,v=0,E=0,A=0,_=0,y=0,z=0,N=0;c.sort(WM);for(let X=0,Z=c.length;X<Z;X++){let R=c[X],K=R.color,nt=R.intensity,$=R.distance,q=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ks?q=R.shadow.map.texture:q=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=K.r*nt,d+=K.g*nt,u+=K.b*nt;else if(R.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(R.sh.coefficients[Q],nt);N++}else if(R.isSunLight){let Q=t.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let at=R.shadow,dt=n.get(R);dt.shadowIntensity=at.intensity,dt.shadowBias=at.bias,dt.shadowNormalBias=at.normalBias,dt.shadowRadius=at.radius,dt.shadowMapSize.copy(at.mapSize).multiply(at.getFrameExtents()),i.sunShadow[p]=dt,i.sunShadowMap[p]=q;let Pt=at.getViewportCount();for(let Bt=0;Bt<Pt;Bt++)i.sunShadowMatrix[x+Bt]=at.getMatrix(Bt),i.sunShadowCascade[x+Bt]=at._cascadeData[Bt];x+=Pt,p++}i.sun[f]=Q,f++}else if(R.isDirectionalLight){let Q=t.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let at=R.shadow,dt=n.get(R);dt.shadowIntensity=at.intensity,dt.shadowBias=at.bias,dt.shadowNormalBias=at.normalBias,dt.shadowRadius=at.radius,dt.shadowMapSize=at.mapSize,i.directionalShadow[g]=dt,i.directionalShadowMap[g]=q,i.directionalShadowMatrix[g]=R.shadow.matrix,E++}i.directional[g]=Q,g++}else if(R.isSpotLight){let Q=t.get(R);Q.position.setFromMatrixPosition(R.matrixWorld),Q.color.copy(K).multiplyScalar(nt),Q.distance=$,Q.coneCos=Math.cos(R.angle),Q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Q.decay=R.decay,i.spot[S]=Q;let at=R.shadow;if(R.map&&(i.spotLightMap[y]=R.map,y++,at.updateMatrices(R),R.castShadow&&z++),i.spotLightMatrix[S]=at.matrix,R.castShadow){let dt=n.get(R);dt.shadowIntensity=at.intensity,dt.shadowBias=at.bias,dt.shadowNormalBias=at.normalBias,dt.shadowRadius=at.radius,dt.shadowMapSize=at.mapSize,i.spotShadow[S]=dt,i.spotShadowMap[S]=q,_++}S++}else if(R.isRectAreaLight){let Q=t.get(R);Q.color.copy(K).multiplyScalar(nt),Q.halfWidth.set(R.width*.5,0,0),Q.halfHeight.set(0,R.height*.5,0),i.rectArea[w]=Q,w++}else if(R.isPointLight){let Q=t.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),Q.distance=R.distance,Q.decay=R.decay,R.castShadow){let at=R.shadow,dt=n.get(R);dt.shadowIntensity=at.intensity,dt.shadowBias=at.bias,dt.shadowNormalBias=at.normalBias,dt.shadowRadius=at.radius,dt.shadowMapSize=at.mapSize,dt.shadowCameraNear=at.camera.near,dt.shadowCameraFar=at.camera.far,i.pointShadow[m]=dt,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=R.shadow.matrix,A++}i.point[m]=Q,m++}else if(R.isHemisphereLight){let Q=t.get(R);Q.skyColor.copy(R.color).multiplyScalar(nt),Q.groundColor.copy(R.groundColor).multiplyScalar(nt),i.hemi[v]=Q,v++}}w>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let G=i.hash;(G.sunLength!==f||G.directionalLength!==g||G.pointLength!==m||G.spotLength!==S||G.rectAreaLength!==w||G.hemiLength!==v||G.numSunShadows!==p||G.numDirectionalShadows!==E||G.numPointShadows!==A||G.numSpotShadows!==_||G.numSpotMaps!==y||G.numLightProbes!==N)&&(i.sun.length=f,i.directional.length=g,i.spot.length=S,i.rectArea.length=w,i.point.length=m,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+y-z,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=N,G.sunLength=f,G.directionalLength=g,G.pointLength=m,G.spotLength=S,G.rectAreaLength=w,G.hemiLength=v,G.numSunShadows=p,G.numDirectionalShadows=E,G.numPointShadows=A,G.numSpotShadows=_,G.numSpotMaps=y,G.numLightProbes=N,i.version=HM++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let S=0,w=c.length;S<w;S++){let v=c[S];if(v.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(m),d++}else if(v.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(v.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Z0(e){let t=new XM(e),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):n.push(d)}function o(d){i.push(d)}function l(){t.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function qM(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Z0(e),t.set(s,[o])):r>=a.length?(o=new Z0(e),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var $M=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YM=`uniform sampler2D shadow_pass;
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
}`,ZM=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],KM=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],K0=new Me,ko=new B,Wd=new B;function jM(e,t,n){let i=new nr,s=new ct,r=new ct,a=new He,o=new hc,l=new uc,c={},h=n.maxTextureSize,d={[Bs]:_n,[_n]:Bs,[Yn]:Yn},u=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:$M,fragmentShader:YM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new nn;p.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new We(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Io;let m=this.type;this.render=function(A,_,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===zm&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Io);let z=e.getRenderTarget(),N=e.getActiveCubeFace(),G=e.getActiveMipmapLevel(),X=e.state;X.setBlending(cr),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let Z=m!==this.type;Z&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(K=>K.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,K=A.length;R<K;R++){let nt=A[R],$=nt.shadow;if($===void 0){ee("WebGLShadowMap:",nt,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let q=$.getFrameExtents();s.multiply(q),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,$.mapSize.y=r.y));let Q=e.state.buffers.depth.getReversed();if($.camera._reversedDepth=Q,$.map===null||Z===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===oa){if(nt.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Xn(s.x,s.y,{format:ks,type:Kn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),$.map.texture.name=nt.name+".shadowMap",$.map.depthTexture=new as(s.x,s.y,li),$.map.depthTexture.name=nt.name+".shadowMapDepth",$.map.depthTexture.format=is,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=pn,$.map.depthTexture.magFilter=pn}else nt.isPointLight?($.map=new pr(s.x),$.map.depthTexture=new po(s.x,Mi)):($.map=new Xn(s.x,s.y),$.map.depthTexture=new as(s.x,s.y,Mi)),$.map.depthTexture.name=nt.name+".shadowMap",$.map.depthTexture.format=is,this.type===Io?($.map.depthTexture.compareFunction=Q?Cd:Ed,$.map.depthTexture.minFilter=gn,$.map.depthTexture.magFilter=gn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=pn,$.map.depthTexture.magFilter=pn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let at=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();nt.isPointLight!==!0&&$.updateMatrices(nt,y);let dt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:y.layers;for(let Pt=0;Pt<at;Pt++){let Bt=$.getCamera(Pt);if(nt.isPointLight){let ot=$.camera,bt=$.matrix,Nt=nt.distance||ot.far;Nt!==ot.far&&(ot.far=Nt,ot.updateProjectionMatrix()),ko.setFromMatrixPosition(nt.matrixWorld),ot.position.copy(ko),Wd.copy(ot.position),Wd.add(ZM[Pt]),ot.up.copy(KM[Pt]),ot.lookAt(Wd),ot.updateMatrixWorld(),bt.makeTranslation(-ko.x,-ko.y,-ko.z),K0.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),$._frustum.setFromProjectionMatrix(K0,ot.coordinateSystem,ot.reversedDepth)}if($.map.isWebGLCubeRenderTarget)e.setRenderTarget($.map,Pt),e.clear();else{Pt===0&&(e.setRenderTarget($.map),e.clear());let ot=$.getViewport(Pt);a.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),X.viewport(a)}i=$.getFrustum(Pt),v(_,y,Bt,nt,dt,this.type)}$.isPointLightShadow!==!0&&this.type===oa&&S($,y),$.needsUpdate=!1}m=this.type,g.needsUpdate=!1,e.setRenderTarget(z,N,G)};function S(A,_){let y=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new Xn(s.x,s.y,{format:ks,type:Kn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(_,null,y,u,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(_,null,y,f,x,null)}function w(A,_,y,z){let N=null,G=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(G!==void 0)N=G;else if(N=y.isPointLight===!0?l:o,e.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let X=N.uuid,Z=_.uuid,R=c[X];R===void 0&&(R={},c[X]=R);let K=R[Z];K===void 0&&(K=N.clone(),R[Z]=K,_.addEventListener("dispose",E)),N=K}if(N.visible=_.visible,N.wireframe=_.wireframe,z===oa?N.side=_.shadowSide!==null?_.shadowSide:_.side:N.side=_.shadowSide!==null?_.shadowSide:d[_.side],N.alphaMap=_.alphaMap,N.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,N.map=_.map,N.clipShadows=_.clipShadows,N.clippingPlanes=_.clippingPlanes,N.clipIntersection=_.clipIntersection,N.displacementMap=_.displacementMap,N.displacementScale=_.displacementScale,N.displacementBias=_.displacementBias,N.wireframeLinewidth=_.wireframeLinewidth,N.linewidth=_.linewidth,y.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let X=e.properties.get(N);X.light=y}return N}function v(A,_,y,z,N,G){if(A.visible===!1)return;if(A.layers.test(N)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&G===oa)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);let R=t.update(A),K=A.material;if(Array.isArray(K)){let nt=R.groups;for(let $=0,q=nt.length;$<q;$++){let Q=nt[$],at=K[Q.materialIndex];if(at&&at.visible){let dt=w(A,at,z,G);A.onBeforeShadow(e,A,_,y,R,dt,Q),e.renderBufferDirect(y,null,R,dt,A,Q),A.onAfterShadow(e,A,_,y,R,dt,Q)}}}else if(K.visible){let nt=w(A,K,z,G);A.onBeforeShadow(e,A,_,y,R,nt,null),e.renderBufferDirect(y,null,R,nt,A,null),A.onAfterShadow(e,A,_,y,R,nt,null)}}let Z=A.children;for(let R=0,K=Z.length;R<K;R++)v(Z[R],_,y,z,N,G)}function E(A){A.target.removeEventListener("dispose",E);for(let y in c){let z=c[y],N=A.target.uuid;N in z&&(z[N].dispose(),delete z[N])}}}function JM(e,t){function n(){let O=!1,_t=new He,ht=null,Rt=new He(0,0,0,0);return{setMask:function(St){ht!==St&&!O&&(e.colorMask(St,St,St,St),ht=St)},setLocked:function(St){O=St},setClear:function(St,Tt,$t,he,Mt){Mt===!0&&(St*=he,Tt*=he,$t*=he),_t.set(St,Tt,$t,he),Rt.equals(_t)===!1&&(e.clearColor(St,Tt,$t,he),Rt.copy(_t))},reset:function(){O=!1,ht=null,Rt.set(-1,0,0,0)}}}function i(){let O=!1,_t=!1,ht=null,Rt=null,St=null;return{setReversed:function(Tt){if(_t!==Tt){let $t=t.get("EXT_clip_control");Tt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),_t=Tt;let he=St;St=null,this.setClear(he)}},getReversed:function(){return _t},setTest:function(Tt){Tt?k(e.DEPTH_TEST):P(e.DEPTH_TEST)},setMask:function(Tt){ht!==Tt&&!O&&(e.depthMask(Tt),ht=Tt)},setFunc:function(Tt){if(_t&&(Tt=y0[Tt]),Rt!==Tt){switch(Tt){case Wl:e.depthFunc(e.NEVER);break;case Xl:e.depthFunc(e.ALWAYS);break;case ql:e.depthFunc(e.LESS);break;case Yr:e.depthFunc(e.LEQUAL);break;case $l:e.depthFunc(e.EQUAL);break;case Yl:e.depthFunc(e.GEQUAL);break;case Zl:e.depthFunc(e.GREATER);break;case Kl:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Rt=Tt}},setLocked:function(Tt){O=Tt},setClear:function(Tt){St!==Tt&&(St=Tt,_t&&(Tt=1-Tt),e.clearDepth(Tt))},reset:function(){O=!1,ht=null,Rt=null,St=null,_t=!1}}}function s(){let O=!1,_t=null,ht=null,Rt=null,St=null,Tt=null,$t=null,he=null,Mt=null;return{setTest:function(Jt){O||(Jt?k(e.STENCIL_TEST):P(e.STENCIL_TEST))},setMask:function(Jt){_t!==Jt&&!O&&(e.stencilMask(Jt),_t=Jt)},setFunc:function(Jt,ce,Dt){(ht!==Jt||Rt!==ce||St!==Dt)&&(e.stencilFunc(Jt,ce,Dt),ht=Jt,Rt=ce,St=Dt)},setOp:function(Jt,ce,Dt){(Tt!==Jt||$t!==ce||he!==Dt)&&(e.stencilOp(Jt,ce,Dt),Tt=Jt,$t=ce,he=Dt)},setLocked:function(Jt){O=Jt},setClear:function(Jt){Mt!==Jt&&(e.clearStencil(Jt),Mt=Jt)},reset:function(){O=!1,_t=null,ht=null,Rt=null,St=null,Tt=null,$t=null,he=null,Mt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,S=null,w=null,v=null,E=null,A=null,_=null,y=new ae(0,0,0),z=0,N=!1,G=null,X=null,Z=null,R=null,K=null,nt=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,q=0,Q=e.getParameter(e.VERSION);Q.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(Q)[1]),$=q>=1):Q.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),$=q>=2);let at=null,dt={},Pt=e.getParameter(e.SCISSOR_BOX),Bt=e.getParameter(e.VIEWPORT),ot=new He().fromArray(Pt),bt=new He().fromArray(Bt);function Nt(O,_t,ht,Rt){let St=new Uint8Array(4),Tt=e.createTexture();e.bindTexture(O,Tt),e.texParameteri(O,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(O,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let $t=0;$t<ht;$t++)O===e.TEXTURE_3D||O===e.TEXTURE_2D_ARRAY?e.texImage3D(_t,0,e.RGBA,1,1,Rt,0,e.RGBA,e.UNSIGNED_BYTE,St):e.texImage2D(_t+$t,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,St);return Tt}let st={};st[e.TEXTURE_2D]=Nt(e.TEXTURE_2D,e.TEXTURE_2D,1),st[e.TEXTURE_CUBE_MAP]=Nt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[e.TEXTURE_2D_ARRAY]=Nt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),st[e.TEXTURE_3D]=Nt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),k(e.DEPTH_TEST),a.setFunc(Yr),et(!1),j(od),k(e.CULL_FACE),Y(cr);function k(O){h[O]!==!0&&(e.enable(O),h[O]=!0)}function P(O){h[O]!==!1&&(e.disable(O),h[O]=!1)}function L(O,_t){return u[O]!==_t?(e.bindFramebuffer(O,_t),u[O]=_t,O===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=_t),O===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=_t),!0):!1}function V(O,_t){let ht=p,Rt=!1;if(O){ht=f.get(_t),ht===void 0&&(ht=[],f.set(_t,ht));let St=O.textures;if(ht.length!==St.length||ht[0]!==e.COLOR_ATTACHMENT0){for(let Tt=0,$t=St.length;Tt<$t;Tt++)ht[Tt]=e.COLOR_ATTACHMENT0+Tt;ht.length=St.length,Rt=!0}}else ht[0]!==e.BACK&&(ht[0]=e.BACK,Rt=!0);Rt&&e.drawBuffers(ht)}function ut(O){return x!==O?(e.useProgram(O),x=O,!0):!1}let mt={[hr]:e.FUNC_ADD,[Vm]:e.FUNC_SUBTRACT,[Hm]:e.FUNC_REVERSE_SUBTRACT};mt[Wm]=e.MIN,mt[Xm]=e.MAX;let T={[qm]:e.ZERO,[$m]:e.ONE,[Ym]:e.SRC_COLOR,[ud]:e.SRC_ALPHA,[t0]:e.SRC_ALPHA_SATURATE,[Jm]:e.DST_COLOR,[Km]:e.DST_ALPHA,[Zm]:e.ONE_MINUS_SRC_COLOR,[dd]:e.ONE_MINUS_SRC_ALPHA,[Qm]:e.ONE_MINUS_DST_COLOR,[jm]:e.ONE_MINUS_DST_ALPHA,[e0]:e.CONSTANT_COLOR,[n0]:e.ONE_MINUS_CONSTANT_COLOR,[i0]:e.CONSTANT_ALPHA,[s0]:e.ONE_MINUS_CONSTANT_ALPHA};function Y(O,_t,ht,Rt,St,Tt,$t,he,Mt,Jt){if(O===cr){g===!0&&(P(e.BLEND),g=!1);return}if(g===!1&&(k(e.BLEND),g=!0),O!==Gm){if(O!==m||Jt!==N){if((S!==hr||E!==hr)&&(e.blendEquation(e.FUNC_ADD),S=hr,E=hr),Jt)switch(O){case la:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ld:e.blendFunc(e.ONE,e.ONE);break;case cd:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case hd:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:se("WebGLState: Invalid blending: ",O);break}else switch(O){case la:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ld:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case cd:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hd:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",O);break}w=null,v=null,A=null,_=null,y.set(0,0,0),z=0,m=O,N=Jt}return}St=St||_t,Tt=Tt||ht,$t=$t||Rt,(_t!==S||St!==E)&&(e.blendEquationSeparate(mt[_t],mt[St]),S=_t,E=St),(ht!==w||Rt!==v||Tt!==A||$t!==_)&&(e.blendFuncSeparate(T[ht],T[Rt],T[Tt],T[$t]),w=ht,v=Rt,A=Tt,_=$t),(he.equals(y)===!1||Mt!==z)&&(e.blendColor(he.r,he.g,he.b,Mt),y.copy(he),z=Mt),m=O,N=!1}function D(O,_t){O.side===Yn?P(e.CULL_FACE):k(e.CULL_FACE);let ht=O.side===_n;_t&&(ht=!ht),et(ht),O.blending===la&&O.transparent===!1?Y(cr):Y(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Rt=O.stencilWrite;o.setTest(Rt),Rt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),J(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?k(e.SAMPLE_ALPHA_TO_COVERAGE):P(e.SAMPLE_ALPHA_TO_COVERAGE)}function et(O){G!==O&&(O?e.frontFace(e.CW):e.frontFace(e.CCW),G=O)}function j(O){O!==Bm?(k(e.CULL_FACE),O!==X&&(O===od?e.cullFace(e.BACK):O===km?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):P(e.CULL_FACE),X=O}function H(O){O!==Z&&($&&e.lineWidth(O),Z=O)}function J(O,_t,ht){O?(k(e.POLYGON_OFFSET_FILL),(R!==_t||K!==ht)&&(R=_t,K=ht,a.getReversed()&&(_t=-_t,ht=-ht),e.polygonOffset(_t,ht))):P(e.POLYGON_OFFSET_FILL)}function I(O){O?k(e.SCISSOR_TEST):P(e.SCISSOR_TEST)}function F(O){O===void 0&&(O=e.TEXTURE0+nt-1),at!==O&&(e.activeTexture(O),at=O)}function gt(O,_t,ht){ht===void 0&&(at===null?ht=e.TEXTURE0+nt-1:ht=at);let Rt=dt[ht];Rt===void 0&&(Rt={type:void 0,texture:void 0},dt[ht]=Rt),(Rt.type!==O||Rt.texture!==_t)&&(at!==ht&&(e.activeTexture(ht),at=ht),e.bindTexture(O,_t||st[O]),Rt.type=O,Rt.texture=_t)}function U(){let O=dt[at];O!==void 0&&O.type!==void 0&&(e.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Qt(){try{e.compressedTexImage2D(...arguments)}catch(O){se("WebGLState:",O)}}function te(){try{e.compressedTexImage3D(...arguments)}catch(O){se("WebGLState:",O)}}function oe(){try{e.texSubImage2D(...arguments)}catch(O){se("WebGLState:",O)}}function vt(){try{e.texSubImage3D(...arguments)}catch(O){se("WebGLState:",O)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(O){se("WebGLState:",O)}}function qt(){try{e.compressedTexSubImage3D(...arguments)}catch(O){se("WebGLState:",O)}}function ie(){try{e.texStorage2D(...arguments)}catch(O){se("WebGLState:",O)}}function C(){try{e.texStorage3D(...arguments)}catch(O){se("WebGLState:",O)}}function b(){try{e.texImage2D(...arguments)}catch(O){se("WebGLState:",O)}}function tt(){try{e.texImage3D(...arguments)}catch(O){se("WebGLState:",O)}}function yt(O){return d[O]!==void 0?d[O]:e.getParameter(O)}function xt(O,_t){d[O]!==_t&&(e.pixelStorei(O,_t),d[O]=_t)}function wt(O){ot.equals(O)===!1&&(e.scissor(O.x,O.y,O.z,O.w),ot.copy(O))}function Et(O){bt.equals(O)===!1&&(e.viewport(O.x,O.y,O.z,O.w),bt.copy(O))}function ft(O,_t){let ht=c.get(_t);ht===void 0&&(ht=new WeakMap,c.set(_t,ht));let Rt=ht.get(O);Rt===void 0&&(Rt=e.getUniformBlockIndex(_t,O.name),e.uniformBlockBinding(_t,Rt,Rt),ht.set(O,Rt))}function pt(O,_t,ht){let St=c.get(_t).get(O);l[St]!==ht&&(e.bindBufferBase(e.UNIFORM_BUFFER,St,ht),l[St]=ht)}function Ct(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},at=null,dt={},u={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,S=null,w=null,v=null,E=null,A=null,_=null,y=new ae(0,0,0),z=0,N=!1,G=null,X=null,Z=null,R=null,K=null,ot.set(0,0,e.canvas.width,e.canvas.height),bt.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:k,disable:P,bindFramebuffer:L,drawBuffers:V,useProgram:ut,setBlending:Y,setMaterial:D,setFlipSided:et,setCullFace:j,setLineWidth:H,setPolygonOffset:J,setScissorTest:I,activeTexture:F,bindTexture:gt,unbindTexture:U,compressedTexImage2D:Qt,compressedTexImage3D:te,texImage2D:b,texImage3D:tt,pixelStorei:xt,getParameter:yt,updateUBOMapping:ft,uniformBlockBinding:pt,texStorage2D:ie,texStorage3D:C,texSubImage2D:oe,texSubImage3D:vt,compressedTexSubImage2D:Ee,compressedTexSubImage3D:qt,scissor:wt,viewport:Et,reset:Ct}}function QM(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return g?new OffscreenCanvas(C,b):io("canvas")}function S(C,b,tt){let yt=1,xt=ie(C);if((xt.width>tt||xt.height>tt)&&(yt=tt/Math.max(xt.width,xt.height)),yt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let wt=Math.floor(yt*xt.width),Et=Math.floor(yt*xt.height);u===void 0&&(u=m(wt,Et));let ft=b?m(wt,Et):u;return ft.width=wt,ft.height=Et,ft.getContext("2d").drawImage(C,0,0,wt,Et),ee("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+wt+"x"+Et+")."),ft}else return"data"in C&&ee("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),C;return C}function w(C){return C.generateMipmaps}function v(C){e.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(C,b,tt,yt,xt,wt=!1){if(C!==null){if(e[C]!==void 0)return e[C];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Et;yt&&(Et=t.get("EXT_texture_norm16"),Et||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=b;if(b===e.RED&&(tt===e.FLOAT&&(ft=e.R32F),tt===e.HALF_FLOAT&&(ft=e.R16F),tt===e.UNSIGNED_BYTE&&(ft=e.R8),tt===e.UNSIGNED_SHORT&&Et&&(ft=Et.R16_EXT),tt===e.SHORT&&Et&&(ft=Et.R16_SNORM_EXT)),b===e.RED_INTEGER&&(tt===e.UNSIGNED_BYTE&&(ft=e.R8UI),tt===e.UNSIGNED_SHORT&&(ft=e.R16UI),tt===e.UNSIGNED_INT&&(ft=e.R32UI),tt===e.BYTE&&(ft=e.R8I),tt===e.SHORT&&(ft=e.R16I),tt===e.INT&&(ft=e.R32I)),b===e.RG&&(tt===e.FLOAT&&(ft=e.RG32F),tt===e.HALF_FLOAT&&(ft=e.RG16F),tt===e.UNSIGNED_BYTE&&(ft=e.RG8),tt===e.UNSIGNED_SHORT&&Et&&(ft=Et.RG16_EXT),tt===e.SHORT&&Et&&(ft=Et.RG16_SNORM_EXT)),b===e.RG_INTEGER&&(tt===e.UNSIGNED_BYTE&&(ft=e.RG8UI),tt===e.UNSIGNED_SHORT&&(ft=e.RG16UI),tt===e.UNSIGNED_INT&&(ft=e.RG32UI),tt===e.BYTE&&(ft=e.RG8I),tt===e.SHORT&&(ft=e.RG16I),tt===e.INT&&(ft=e.RG32I)),b===e.RGB_INTEGER&&(tt===e.UNSIGNED_BYTE&&(ft=e.RGB8UI),tt===e.UNSIGNED_SHORT&&(ft=e.RGB16UI),tt===e.UNSIGNED_INT&&(ft=e.RGB32UI),tt===e.BYTE&&(ft=e.RGB8I),tt===e.SHORT&&(ft=e.RGB16I),tt===e.INT&&(ft=e.RGB32I)),b===e.RGBA_INTEGER&&(tt===e.UNSIGNED_BYTE&&(ft=e.RGBA8UI),tt===e.UNSIGNED_SHORT&&(ft=e.RGBA16UI),tt===e.UNSIGNED_INT&&(ft=e.RGBA32UI),tt===e.BYTE&&(ft=e.RGBA8I),tt===e.SHORT&&(ft=e.RGBA16I),tt===e.INT&&(ft=e.RGBA32I)),b===e.RGB&&(tt===e.UNSIGNED_SHORT&&Et&&(ft=Et.RGB16_EXT),tt===e.SHORT&&Et&&(ft=Et.RGB16_SNORM_EXT),tt===e.UNSIGNED_INT_5_9_9_9_REV&&(ft=e.RGB9_E5),tt===e.UNSIGNED_INT_10F_11F_11F_REV&&(ft=e.R11F_G11F_B10F)),b===e.RGBA){let pt=wt?eo:ge.getTransfer(xt);tt===e.FLOAT&&(ft=e.RGBA32F),tt===e.HALF_FLOAT&&(ft=e.RGBA16F),tt===e.UNSIGNED_BYTE&&(ft=pt===Ie?e.SRGB8_ALPHA8:e.RGBA8),tt===e.UNSIGNED_SHORT&&Et&&(ft=Et.RGBA16_EXT),tt===e.SHORT&&Et&&(ft=Et.RGBA16_SNORM_EXT),tt===e.UNSIGNED_SHORT_4_4_4_4&&(ft=e.RGBA4),tt===e.UNSIGNED_SHORT_5_5_5_1&&(ft=e.RGB5_A1)}return(ft===e.R16F||ft===e.R32F||ft===e.RG16F||ft===e.RG32F||ft===e.RGBA16F||ft===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function _(C,b){let tt;return C?b===null||b===Mi||b===dr?tt=e.DEPTH24_STENCIL8:b===li?tt=e.DEPTH32F_STENCIL8:b===ha&&(tt=e.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Mi||b===dr?tt=e.DEPTH_COMPONENT24:b===li?tt=e.DEPTH_COMPONENT32F:b===ha&&(tt=e.DEPTH_COMPONENT16),tt}function y(C,b){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==pn&&C.minFilter!==gn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function z(C){let b=new WeakRef(C);i.get(C).__ref=b,p.add(b),x.register(C,b,b)}function N(C){let b=i.get(C).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function G(C){Z(C.target)}function X(C){R(C.target)}function Z(C){C.removeEventListener("dispose",G),N(C),nt(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function R(C){C.removeEventListener("dispose",X),N(C),q(C)}function K(){for(let C of p){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?R(b):Z(b))}p.clear(),d.clear()}function nt(C){let b=i.get(C);if(b.__webglInit===void 0)return;let tt=C.source,yt=f.get(tt);if(yt){let xt=yt[b.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&$(C),Object.keys(yt).length===0&&f.delete(tt)}i.remove(C)}function $(C){let b=i.get(C);e.deleteTexture(b.__webglTexture);let tt=C.source,yt=f.get(tt);delete yt[b.__cacheKey],a.memory.textures--}function q(C){let b=i.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let tt=C.depthTexture;if(tt&&tt.renderTarget===C&&Z(tt),C.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(b.__webglFramebuffer[xt]))for(let wt=0;wt<b.__webglFramebuffer[xt].length;wt++)e.deleteFramebuffer(b.__webglFramebuffer[xt][wt]);else e.deleteFramebuffer(b.__webglFramebuffer[xt]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[xt])}else{if(Array.isArray(b.__webglFramebuffer))for(let xt=0;xt<b.__webglFramebuffer.length;xt++)e.deleteFramebuffer(b.__webglFramebuffer[xt]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let xt=0;xt<b.__webglColorRenderbuffer.length;xt++)b.__webglColorRenderbuffer[xt]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[xt]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let yt=C.textures;for(let xt=0,wt=yt.length;xt<wt;xt++){let Et=i.get(yt[xt]);Et.__webglTexture&&(e.deleteTexture(Et.__webglTexture),a.memory.textures--),i.remove(yt[xt])}i.remove(C)}let Q=0;function at(){Q=0}function dt(){return Q}function Pt(C){Q=C}function Bt(){let C=Q;return C>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,C}function ot(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function bt(C,b){let tt=i.get(C);if(C.isVideoTexture&&Ee(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&tt.__version!==C.version){let yt=C.image;if(yt===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{D(tt,C,b);return}}else C.isExternalTexture&&(tt.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,tt.__webglTexture,e.TEXTURE0+b)}function Nt(C,b){let tt=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&tt.__version!==C.version){D(tt,C,b);return}else C.isExternalTexture&&(tt.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,tt.__webglTexture,e.TEXTURE0+b)}function st(C,b){let tt=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&tt.__version!==C.version){D(tt,C,b);return}n.bindTexture(e.TEXTURE_3D,tt.__webglTexture,e.TEXTURE0+b)}function k(C,b){let tt=i.get(C);if(C.version>0&&tt.__version!==C.version){et(tt,C,b);return}n.bindTexture(e.TEXTURE_CUBE_MAP,tt.__webglTexture,e.TEXTURE0+b)}let P={[Zr]:e.REPEAT,[si]:e.CLAMP_TO_EDGE,[Kr]:e.MIRRORED_REPEAT},L={[pn]:e.NEAREST,[o0]:e.NEAREST_MIPMAP_NEAREST,[Lo]:e.NEAREST_MIPMAP_LINEAR,[gn]:e.LINEAR,[Tc]:e.LINEAR_MIPMAP_NEAREST,[os]:e.LINEAR_MIPMAP_LINEAR},V={[u0]:e.NEVER,[Rd]:e.ALWAYS,[d0]:e.LESS,[Ed]:e.LEQUAL,[f0]:e.EQUAL,[Cd]:e.GEQUAL,[p0]:e.GREATER,[m0]:e.NOTEQUAL};function ut(C,b){if(b.type===li&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===gn||b.magFilter===Tc||b.magFilter===Lo||b.magFilter===os||b.minFilter===gn||b.minFilter===Tc||b.minFilter===Lo||b.minFilter===os)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,P[b.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,P[b.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,P[b.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,L[b.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,L[b.minFilter]),b.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,V[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===pn||b.minFilter!==Lo&&b.minFilter!==os||b.type===li&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function mt(C,b){let tt=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",G),z(b));let yt=b.source,xt=f.get(yt);xt===void 0&&(xt={},f.set(yt,xt));let wt=ot(b);if(wt!==C.__cacheKey){xt[wt]===void 0&&(xt[wt]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,tt=!0),xt[wt].usedTimes++;let Et=xt[C.__cacheKey];Et!==void 0&&(xt[C.__cacheKey].usedTimes--,Et.usedTimes===0&&$(b)),C.__cacheKey=wt,C.__webglTexture=xt[wt].texture}return tt}function T(C,b,tt){return Math.floor(Math.floor(C/tt)/b)}function Y(C,b,tt,yt){let wt=C.updateRanges;if(wt.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,tt,yt,b.data);else{wt.sort((O,_t)=>O.start-_t.start);let Et=0;for(let O=1;O<wt.length;O++){let _t=wt[Et],ht=wt[O],Rt=_t.start+_t.count,St=T(ht.start,b.width,4),Tt=T(_t.start,b.width,4);ht.start<=Rt+1&&St===Tt&&T(ht.start+ht.count-1,b.width,4)===St?_t.count=Math.max(_t.count,ht.start+ht.count-_t.start):(++Et,wt[Et]=ht)}wt.length=Et+1;let ft=n.getParameter(e.UNPACK_ROW_LENGTH),pt=n.getParameter(e.UNPACK_SKIP_PIXELS),Ct=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let O=0,_t=wt.length;O<_t;O++){let ht=wt[O],Rt=Math.floor(ht.start/4),St=Math.ceil(ht.count/4),Tt=Rt%b.width,$t=Math.floor(Rt/b.width),he=St,Mt=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Tt),n.pixelStorei(e.UNPACK_SKIP_ROWS,$t),n.texSubImage2D(e.TEXTURE_2D,0,Tt,$t,he,Mt,tt,yt,b.data)}C.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,ft),n.pixelStorei(e.UNPACK_SKIP_PIXELS,pt),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ct)}}function D(C,b,tt){let yt=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(yt=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(yt=e.TEXTURE_3D);let xt=mt(C,b),wt=b.source;n.bindTexture(yt,C.__webglTexture,e.TEXTURE0+tt);let Et=i.get(wt);if(wt.version!==Et.__version||xt===!0){if(n.activeTexture(e.TEXTURE0+tt),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Mt=ge.getPrimaries(ge.workingColorSpace),Jt=b.colorSpace===cs?null:ge.getPrimaries(b.colorSpace),ce=b.colorSpace===cs||Mt===Jt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let pt=S(b.image,!1,s.maxTextureSize);pt=qt(b,pt);let Ct=r.convert(b.format,b.colorSpace),O=r.convert(b.type),_t=A(b.internalFormat,Ct,O,b.normalized,b.colorSpace,b.isVideoTexture);ut(yt,b);let ht,Rt=b.mipmaps,St=b.isVideoTexture!==!0,Tt=Et.__version===void 0||xt===!0,$t=wt.dataReady,he=y(b,pt);if(b.isDepthTexture)_t=_(b.format===ls,b.type),Tt&&(St?n.texStorage2D(e.TEXTURE_2D,1,_t,pt.width,pt.height):n.texImage2D(e.TEXTURE_2D,0,_t,pt.width,pt.height,0,Ct,O,null));else if(b.isDataTexture)if(Rt.length>0){St&&Tt&&n.texStorage2D(e.TEXTURE_2D,he,_t,Rt[0].width,Rt[0].height);for(let Mt=0,Jt=Rt.length;Mt<Jt;Mt++)ht=Rt[Mt],St?$t&&n.texSubImage2D(e.TEXTURE_2D,Mt,0,0,ht.width,ht.height,Ct,O,ht.data):n.texImage2D(e.TEXTURE_2D,Mt,_t,ht.width,ht.height,0,Ct,O,ht.data);b.generateMipmaps=!1}else St?(Tt&&n.texStorage2D(e.TEXTURE_2D,he,_t,pt.width,pt.height),$t&&Y(b,pt,Ct,O)):n.texImage2D(e.TEXTURE_2D,0,_t,pt.width,pt.height,0,Ct,O,pt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){St&&Tt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,he,_t,Rt[0].width,Rt[0].height,pt.depth);for(let Mt=0,Jt=Rt.length;Mt<Jt;Mt++)if(ht=Rt[Mt],b.format!==Si)if(Ct!==null)if(St){if($t)if(b.layerUpdates.size>0){let ce=Od(ht.width,ht.height,b.format,b.type);for(let Dt of b.layerUpdates){let Pe=ht.data.subarray(Dt*ce/ht.data.BYTES_PER_ELEMENT,(Dt+1)*ce/ht.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Mt,0,0,Dt,ht.width,ht.height,1,Ct,Pe)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Mt,0,0,0,ht.width,ht.height,pt.depth,Ct,ht.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Mt,_t,ht.width,ht.height,pt.depth,0,ht.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?$t&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,Mt,0,0,0,ht.width,ht.height,pt.depth,Ct,O,ht.data):n.texImage3D(e.TEXTURE_2D_ARRAY,Mt,_t,ht.width,ht.height,pt.depth,0,Ct,O,ht.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{St&&Tt&&n.texStorage2D(e.TEXTURE_2D,he,_t,Rt[0].width,Rt[0].height);for(let Mt=0,Jt=Rt.length;Mt<Jt;Mt++)ht=Rt[Mt],b.format!==Si?Ct!==null?St?$t&&n.compressedTexSubImage2D(e.TEXTURE_2D,Mt,0,0,ht.width,ht.height,Ct,ht.data):n.compressedTexImage2D(e.TEXTURE_2D,Mt,_t,ht.width,ht.height,0,ht.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?$t&&n.texSubImage2D(e.TEXTURE_2D,Mt,0,0,ht.width,ht.height,Ct,O,ht.data):n.texImage2D(e.TEXTURE_2D,Mt,_t,ht.width,ht.height,0,Ct,O,ht.data)}else if(b.isDataArrayTexture)if(St){if(Tt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,he,_t,pt.width,pt.height,pt.depth),$t)if(b.layerUpdates.size>0){let Mt=Od(pt.width,pt.height,b.format,b.type);for(let Jt of b.layerUpdates){let ce=pt.data.subarray(Jt*Mt/pt.data.BYTES_PER_ELEMENT,(Jt+1)*Mt/pt.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Jt,pt.width,pt.height,1,Ct,O,ce)}b.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Ct,O,pt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,_t,pt.width,pt.height,pt.depth,0,Ct,O,pt.data);else if(b.isData3DTexture)St?(Tt&&n.texStorage3D(e.TEXTURE_3D,he,_t,pt.width,pt.height,pt.depth),$t&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Ct,O,pt.data)):n.texImage3D(e.TEXTURE_3D,0,_t,pt.width,pt.height,pt.depth,0,Ct,O,pt.data);else if(b.isFramebufferTexture){if(Tt)if(St)n.texStorage2D(e.TEXTURE_2D,he,_t,pt.width,pt.height);else{let Mt=pt.width,Jt=pt.height;for(let ce=0;ce<he;ce++)n.texImage2D(e.TEXTURE_2D,ce,_t,Mt,Jt,0,Ct,O,null),Mt>>=1,Jt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in e){let Mt=e.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),pt.parentNode!==Mt){Mt.appendChild(pt),d.add(b),Mt.onpaint=Jt=>{let ce=Jt.changedElements;for(let Dt of d)ce.includes(Dt.image)&&(Dt.needsUpdate=!0)},Mt.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,pt);else{let ce=e.RGBA,Dt=e.RGBA,Pe=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,ce,Dt,Pe,pt)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(St&&Tt){let Mt=ie(Rt[0]);n.texStorage2D(e.TEXTURE_2D,he,_t,Mt.width,Mt.height)}for(let Mt=0,Jt=Rt.length;Mt<Jt;Mt++)ht=Rt[Mt],St?$t&&n.texSubImage2D(e.TEXTURE_2D,Mt,0,0,Ct,O,ht):n.texImage2D(e.TEXTURE_2D,Mt,_t,Ct,O,ht);b.generateMipmaps=!1}else if(St){if(Tt){let Mt=ie(pt);n.texStorage2D(e.TEXTURE_2D,he,_t,Mt.width,Mt.height)}$t&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Ct,O,pt)}else n.texImage2D(e.TEXTURE_2D,0,_t,Ct,O,pt);w(b)&&b.mipmapsAutoUpdate===!0&&v(yt),Et.__version=wt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function et(C,b,tt){if(b.image.length!==6)return;let yt=mt(C,b),xt=b.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+tt);let wt=i.get(xt);if(xt.version!==wt.__version||yt===!0){n.activeTexture(e.TEXTURE0+tt);let Et=ge.getPrimaries(ge.workingColorSpace),ft=b.colorSpace===cs?null:ge.getPrimaries(b.colorSpace),pt=b.colorSpace===cs||Et===ft?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Ct=b.isCompressedTexture||b.image[0].isCompressedTexture,O=b.image[0]&&b.image[0].isDataTexture,_t=[];for(let Dt=0;Dt<6;Dt++)!Ct&&!O?_t[Dt]=S(b.image[Dt],!0,s.maxCubemapSize):_t[Dt]=O?b.image[Dt].image:b.image[Dt],_t[Dt]=qt(b,_t[Dt]);let ht=_t[0],Rt=r.convert(b.format,b.colorSpace),St=r.convert(b.type),Tt=A(b.internalFormat,Rt,St,b.normalized,b.colorSpace),$t=b.isVideoTexture!==!0,he=wt.__version===void 0||yt===!0,Mt=xt.dataReady,Jt=y(b,ht);ut(e.TEXTURE_CUBE_MAP,b);let ce;if(b.isDepthTexture){if(Tt=_(b.format===ls,b.type),he)if($t)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Tt,ht.width,ht.height);else for(let Dt=0;Dt<6;Dt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Tt,ht.width,ht.height,0,Rt,St,null)}else if(Ct){$t&&he&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Jt,Tt,ht.width,ht.height);for(let Dt=0;Dt<6;Dt++){ce=_t[Dt].mipmaps;for(let Pe=0;Pe<ce.length;Pe++){let hn=ce[Pe];b.format!==Si?Rt!==null?$t?Mt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Pe,0,0,hn.width,hn.height,Rt,hn.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Pe,Tt,hn.width,hn.height,0,hn.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?Mt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Pe,0,0,hn.width,hn.height,Rt,St,hn.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Pe,Tt,hn.width,hn.height,0,Rt,St,hn.data)}}}else{if(ce=b.mipmaps,$t&&he){ce.length>0&&Jt++;let Dt=ie(_t[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Jt,Tt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(O){$t?Mt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,_t[Dt].width,_t[Dt].height,Rt,St,_t[Dt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Tt,_t[Dt].width,_t[Dt].height,0,Rt,St,_t[Dt].data);for(let Pe=0;Pe<ce.length;Pe++){let Ss=ce[Pe].image[Dt].image;$t?Mt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Pe+1,0,0,Ss.width,Ss.height,Rt,St,Ss.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Pe+1,Tt,Ss.width,Ss.height,0,Rt,St,Ss.data)}}else{$t?Mt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,Rt,St,_t[Dt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Tt,Rt,St,_t[Dt]);for(let Pe=0;Pe<ce.length;Pe++){let hn=ce[Pe];$t?Mt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Pe+1,0,0,Rt,St,hn.image[Dt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Pe+1,Tt,Rt,St,hn.image[Dt])}}}w(b)&&b.mipmapsAutoUpdate===!0&&v(e.TEXTURE_CUBE_MAP),wt.__version=xt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function j(C,b,tt,yt,xt,wt){let Et=r.convert(tt.format,tt.colorSpace),ft=r.convert(tt.type),pt=A(tt.internalFormat,Et,ft,tt.normalized,tt.colorSpace),Ct=i.get(b),O=i.get(tt);if(O.__renderTarget=b,!Ct.__hasExternalTextures){let _t=Math.max(1,b.width>>wt),ht=Math.max(1,b.height>>wt);xt===e.TEXTURE_3D||xt===e.TEXTURE_2D_ARRAY?n.texImage3D(xt,wt,pt,_t,ht,b.depth,0,Et,ft,null):n.texImage2D(xt,wt,pt,_t,ht,0,Et,ft,null)}n.bindFramebuffer(e.FRAMEBUFFER,C),vt(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,yt,xt,O.__webglTexture,0,oe(b)):(xt===e.TEXTURE_2D||xt>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,yt,xt,O.__webglTexture,wt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function H(C,b,tt){if(e.bindRenderbuffer(e.RENDERBUFFER,C),b.depthBuffer){let yt=b.depthTexture,xt=yt&&yt.isDepthTexture?yt.type:null,wt=_(b.stencilBuffer,xt),Et=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;vt(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe(b),wt,b.width,b.height):tt?e.renderbufferStorageMultisample(e.RENDERBUFFER,oe(b),wt,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,wt,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Et,e.RENDERBUFFER,C)}else{let yt=b.textures;for(let xt=0;xt<yt.length;xt++){let wt=yt[xt],Et=r.convert(wt.format,wt.colorSpace),ft=r.convert(wt.type),pt=A(wt.internalFormat,Et,ft,wt.normalized,wt.colorSpace);vt(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe(b),pt,b.width,b.height):tt?e.renderbufferStorageMultisample(e.RENDERBUFFER,oe(b),pt,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,pt,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function J(C,b,tt){let yt=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=i.get(b.depthTexture);xt.__renderTarget=b;let wt=yt?b.depthTexture.image[0]:b.depthTexture.image;(!xt.__webglTexture||wt.width!==b.width||wt.height!==b.height)&&(wt.width=b.width,wt.height=b.height,b.depthTexture.needsUpdate=!0),yt?k(b.depthTexture,0):bt(b.depthTexture,0);let Et=xt.__webglTexture,ft=oe(b),pt=yt?e.TEXTURE_CUBE_MAP_POSITIVE_X+tt:e.TEXTURE_2D,Ct=b.depthTexture.format===ls?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===is)vt(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ct,pt,Et,0,ft):e.framebufferTexture2D(e.FRAMEBUFFER,Ct,pt,Et,0);else if(b.depthTexture.format===ls)vt(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ct,pt,Et,0,ft):e.framebufferTexture2D(e.FRAMEBUFFER,Ct,pt,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function I(C){let b=i.get(C),tt=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let yt=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),yt){let xt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,yt.removeEventListener("dispose",xt)};yt.addEventListener("dispose",xt),b.__depthDisposeCallback=xt}b.__boundDepthTexture=yt}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(tt)for(let yt=0;yt<6;yt++)J(b.__webglFramebuffer[yt],C,yt);else C.texture.mipmaps.length>0?J(b.__webglFramebuffer[0],C,0):J(b.__webglFramebuffer,C,0);else if(tt){b.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[yt]),b.__webglDepthbuffer[yt]===void 0)b.__webglDepthbuffer[yt]=e.createRenderbuffer(),H(b.__webglDepthbuffer[yt],C,!1);else{let xt=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,wt=b.__webglDepthbuffer[yt];e.bindRenderbuffer(e.RENDERBUFFER,wt),e.framebufferRenderbuffer(e.FRAMEBUFFER,xt,e.RENDERBUFFER,wt)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),H(b.__webglDepthbuffer,C,!1);else{let xt=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,wt=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,wt),e.framebufferRenderbuffer(e.FRAMEBUFFER,xt,e.RENDERBUFFER,wt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function F(C,b,tt){let yt=i.get(C);b!==void 0&&j(yt.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),tt!==void 0&&I(C)}function gt(C){let b=C.texture,tt=i.get(C),yt=i.get(b);C.addEventListener("dispose",X),z(C);let xt=C.textures,wt=C.isWebGLCubeRenderTarget===!0,Et=xt.length>1;if(Et||(yt.__webglTexture===void 0&&(yt.__webglTexture=e.createTexture()),yt.__version=b.version,a.memory.textures++),wt){tt.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(b.mipmaps.length>0){tt.__webglFramebuffer[ft]=[];for(let pt=0;pt<b.mipmaps.length;pt++)tt.__webglFramebuffer[ft][pt]=e.createFramebuffer()}else tt.__webglFramebuffer[ft]=e.createFramebuffer()}else{if(b.mipmaps.length>0){tt.__webglFramebuffer=[];for(let ft=0;ft<b.mipmaps.length;ft++)tt.__webglFramebuffer[ft]=e.createFramebuffer()}else tt.__webglFramebuffer=e.createFramebuffer();if(Et)for(let ft=0,pt=xt.length;ft<pt;ft++){let Ct=i.get(xt[ft]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=e.createTexture(),a.memory.textures++)}if(C.samples>0&&vt(C)===!1){tt.__webglMultisampledFramebuffer=e.createFramebuffer(),tt.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let ft=0;ft<xt.length;ft++){let pt=xt[ft];tt.__webglColorRenderbuffer[ft]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,tt.__webglColorRenderbuffer[ft]);let Ct=r.convert(pt.format,pt.colorSpace),O=r.convert(pt.type),_t=A(pt.internalFormat,Ct,O,pt.normalized,pt.colorSpace,C.isXRRenderTarget===!0),ht=oe(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,ht,_t,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ft,e.RENDERBUFFER,tt.__webglColorRenderbuffer[ft])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(tt.__webglDepthRenderbuffer=e.createRenderbuffer(),H(tt.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(wt){n.bindTexture(e.TEXTURE_CUBE_MAP,yt.__webglTexture),ut(e.TEXTURE_CUBE_MAP,b);for(let ft=0;ft<6;ft++)if(b.mipmaps.length>0)for(let pt=0;pt<b.mipmaps.length;pt++)j(tt.__webglFramebuffer[ft][pt],C,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ft,pt);else j(tt.__webglFramebuffer[ft],C,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);w(b)?v(e.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}else if(Et){for(let ft=0,pt=xt.length;ft<pt;ft++){let Ct=xt[ft],O=i.get(Ct),_t=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_t=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(_t,O.__webglTexture),ut(_t,Ct),j(tt.__webglFramebuffer,C,Ct,e.COLOR_ATTACHMENT0+ft,_t,0),w(Ct)&&v(_t)}n.unbindTexture()}else{let ft=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ft,yt.__webglTexture),ut(ft,b),b.mipmaps.length>0)for(let pt=0;pt<b.mipmaps.length;pt++)j(tt.__webglFramebuffer[pt],C,b,e.COLOR_ATTACHMENT0,ft,pt);else j(tt.__webglFramebuffer,C,b,e.COLOR_ATTACHMENT0,ft,0);w(b)?v(ft):b.mipmaps.length>0&&e.texParameteri(ft,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&I(C)}function U(C){let b=C.textures;for(let tt=0,yt=b.length;tt<yt;tt++){let xt=b[tt];if(w(xt)&&xt.mipmapsAutoUpdate===!0){let wt=E(C),Et=i.get(xt).__webglTexture;n.bindTexture(wt,Et),v(wt),n.unbindTexture()}}}let Qt=[];function te(C){if(C.samples>0){if(vt(C)===!1){let b=C.textures,tt=C.width,yt=C.height,xt=e.COLOR_BUFFER_BIT,wt=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Et=i.get(C),ft=b.length>1;if(ft)for(let Ct=0;Ct<b.length;Ct++)n.bindFramebuffer(e.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ct,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Et.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ct,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Ct=0;Ct<b.length;Ct++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(xt|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(xt|=e.STENCIL_BUFFER_BIT)),ft){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Et.__webglColorRenderbuffer[Ct]);let O=i.get(b[Ct]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,O,0)}e.blitFramebuffer(0,0,tt,yt,0,0,tt,yt,xt,e.NEAREST),l===!0&&(Qt.length=0,Qt.push(e.COLOR_ATTACHMENT0+Ct),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Qt.push(wt),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Qt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ft)for(let Ct=0;Ct<b.length;Ct++){n.bindFramebuffer(e.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ct,e.RENDERBUFFER,Et.__webglColorRenderbuffer[Ct]);let O=i.get(b[Ct]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Et.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ct,e.TEXTURE_2D,O,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function oe(C){return Math.min(s.maxSamples,C.samples)}function vt(C){let b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ee(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function qt(C,b){let tt=C.colorSpace,yt=C.format,xt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||tt!==ss&&tt!==cs&&(ge.getTransfer(tt)===Ie?(yt!==Si||xt!==Zn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",tt)),b}function ie(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=at,this.getTextureUnits=dt,this.setTextureUnits=Pt,this.setTexture2D=bt,this.setTexture2DArray=Nt,this.setTexture3D=st,this.setTextureCube=k,this.rebindTextures=F,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=I,this.setupFrameBufferTexture=j,this.useMultisampledRTT=vt,this.dispose=K}function tS(e,t){function n(i,s=cs){let r,a=ge.getTransfer(s);if(i===Zn)return e.UNSIGNED_BYTE;if(i===Cc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Rc)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Sd)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===wd)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===bd)return e.BYTE;if(i===Md)return e.SHORT;if(i===ha)return e.UNSIGNED_SHORT;if(i===Ec)return e.INT;if(i===Mi)return e.UNSIGNED_INT;if(i===li)return e.FLOAT;if(i===Kn)return e.HALF_FLOAT;if(i===Ad)return e.ALPHA;if(i===Td)return e.RGB;if(i===Si)return e.RGBA;if(i===is)return e.DEPTH_COMPONENT;if(i===ls)return e.DEPTH_STENCIL;if(i===Ic)return e.RED;if(i===Pc)return e.RED_INTEGER;if(i===ks)return e.RG;if(i===Lc)return e.RG_INTEGER;if(i===Nc)return e.RGBA_INTEGER;if(i===No||i===Do||i===Uo||i===Fo)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dc||i===Uc||i===Fc||i===Oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bc||i===kc||i===zc||i===Gc||i===Vc||i===Oo||i===Hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bc||i===kc)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gc)return r.COMPRESSED_R11_EAC;if(i===Vc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Oo)return r.COMPRESSED_RG11_EAC;if(i===Hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wc||i===Xc||i===qc||i===$c||i===Yc||i===Zc||i===Kc||i===jc||i===Jc||i===Qc||i===th||i===eh||i===nh||i===ih)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$c)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===th)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===eh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ih)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sh||i===rh||i===ah)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===sh)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===oh||i===lh||i===Bo||i===ch)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===oh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var eS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nS=`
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

}`,jd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new mo(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Dn({vertexShader:eS,fragmentShader:nS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new We(new ar(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jd=class extends Li{constructor(t,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new jd,m={},S=n.getContextAttributes(),w=null,v=null,E=[],A=[],_=new ct,y=null,z=null,N=new Rn;N.viewport=new He;let G=new Rn;G.viewport=new He;let X=[N,G],Z=new Mc,R=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let bt=E[ot];return bt===void 0&&(bt=new Qr,E[ot]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(ot){let bt=E[ot];return bt===void 0&&(bt=new Qr,E[ot]=bt),bt.getGripSpace()},this.getHand=function(ot){let bt=E[ot];return bt===void 0&&(bt=new Qr,E[ot]=bt),bt.getHandSpace()};function nt(ot){let bt=A.indexOf(ot.inputSource);if(bt===-1)return;let Nt=E[bt];Nt!==void 0&&(Nt.update(ot.inputSource,ot.frame,c||a),Nt.dispatchEvent({type:ot.type,data:ot.inputSource}))}function $(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",q);for(let ot=0;ot<E.length;ot++){let bt=A[ot];bt!==null&&(A[ot]=null,E[ot].disconnect(bt))}R=null,K=null,g.reset();for(let ot in m)delete m[ot];if(t.setRenderTarget(w),f=null,u=null,d=null,s=null,v=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(_.width,_.height,!1),z!==null){let ot=z.camera;ot.fov=z.fov,ot.zoom=z.zoom,ot.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,i.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){o=ot,i.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,n)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",$),s.addEventListener("inputsourceschange",q),S.xrCompatible!==!0&&await n.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Nt=null,st=null,k=null;S.depth&&(k=S.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Nt=S.stencil?ls:is,st=S.stencil?dr:Mi);let P={colorFormat:n.RGBA8,depthFormat:k,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(P),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Xn(u.textureWidth,u.textureHeight,{format:Si,type:Zn,depthTexture:new as(u.textureWidth,u.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,Nt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Nt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,Nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Xn(f.framebufferWidth,f.framebufferHeight,{format:Si,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(ot){for(let bt=0;bt<ot.removed.length;bt++){let Nt=ot.removed[bt],st=A.indexOf(Nt);st>=0&&(A[st]=null,E[st].disconnect(Nt))}for(let bt=0;bt<ot.added.length;bt++){let Nt=ot.added[bt],st=A.indexOf(Nt);if(st===-1){for(let P=0;P<E.length;P++)if(P>=A.length){A.push(Nt),st=P;break}else if(A[P]===null){A[P]=Nt,st=P;break}if(st===-1)break}let k=E[st];k&&k.connect(Nt)}}function Q(ot,bt){bt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(bt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let bt=ot.near,Nt=ot.far;g.texture!==null&&(g.depthNear>0&&(bt=g.depthNear),g.depthFar>0&&(Nt=g.depthFar)),Z.near=G.near=N.near=bt,Z.far=G.far=N.far=Nt,(R!==Z.near||K!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),R=Z.near,K=Z.far),Z.layers.mask=ot.layers.mask|6,N.layers.mask=Z.layers.mask&-5,G.layers.mask=Z.layers.mask&-3;let st=ot.parent,k=Z.cameras;Q(Z,st);for(let P=0;P<k.length;P++)Q(k[P],st);Z.projectionMatrix.copy(N.projectionMatrix),Z.projectionMatrixInverse.copy(N.projectionMatrixInverse),z===null&&ot.isPerspectiveCamera&&(z={camera:ot,fov:ot.fov,zoom:ot.zoom}),at(ot,Z,st)};function at(ot,bt,Nt){Nt===null?ot.matrix.copy(bt.matrixWorld):(ot.matrix.copy(Nt.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(bt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(bt.projectionMatrix),ot.projectionMatrixInverse.copy(bt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=Jl*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ot){l=ot,u!==null&&(u.fixedFoveation=ot),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ot)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(Z)},this.getCameraTexture=function(ot){return m[ot]};let dt=null;function Pt(ot,bt){if(h=bt.getViewerPose(c||a),p=bt,h!==null){let Nt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let st=!1;Nt.length!==Z.cameras.length&&(Z.cameras.length=0,st=!0);for(let V=0;V<Nt.length;V++){let ut=Nt[V],mt=null;if(f!==null)mt=f.getViewport(ut);else{let Y=d.getViewSubImage(u,ut);mt=Y.viewport,V===0&&(t.setRenderTargetTextures(v,Y.colorTexture,Y.depthStencilTexture),t.setRenderTarget(v))}let T=X[V];T===void 0&&(T=new Rn,T.layers.enable(V),T.viewport=new He,X[V]=T),T.matrix.fromArray(ut.transform.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale),T.projectionMatrix.fromArray(ut.projectionMatrix),T.projectionMatrixInverse.copy(T.projectionMatrix).invert(),T.viewport.set(mt.x,mt.y,mt.width,mt.height),V===0&&(Z.matrix.copy(T.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),st===!0&&Z.cameras.push(T)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let V=d.getDepthInformation(Nt[0]);V&&V.isValid&&V.texture&&g.init(V,s.renderState)}if(k&&k.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let V=0;V<Nt.length;V++){let ut=Nt[V].camera;if(ut){let mt=m[ut];mt||(mt=new mo,m[ut]=mt);let T=d.getCameraImage(ut);mt.sourceTexture=T}}}}for(let Nt=0;Nt<E.length;Nt++){let st=A[Nt],k=E[Nt];st!==null&&k!==void 0&&k.update(st,bt,c||a)}dt&&dt(ot,bt),bt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:bt}),p=null}let Bt=new j0;Bt.setAnimationLoop(Pt),this.setAnimationLoop=function(ot){dt=ot},this.dispose=function(){}}},iS=new Me,og=new Yt;og.set(-1,0,0,0,1,0,0,0,1);function sS(e,t){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Dd(e)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,w,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,S,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===_n&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===_n&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S=t.get(m),w=S.envMap,v=S.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(iS.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(og),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,S,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=w*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,S){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let S=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function rS(e,t,n,i){let s={},r={};function a(S,w){let v=w.program;i.uniformBlockBinding(S,v,s[S.id])}function o(S,w){let v=s[S.id];v===void 0&&(p(S),v=l(S),s[S.id]=v,S.addEventListener("dispose",g));let E=w.program;i.updateUBOMapping(S,E);let A=t.render.frame;r[S.id]!==A&&(c(S),r[S.id]=A)}function l(S){let w=e.createBuffer(),v=S.__size,E=S.usage;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,v,E),e.bindBuffer(e.UNIFORM_BUFFER,null),w}function c(S){let w=s[S.id],v=S.uniforms,E=S.__cache;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let A=0,_=v.length;A<_;A++){let y=v[A];if(Array.isArray(y))for(let z=0,N=y.length;z<N;z++)h(y[z],A,z,E);else h(y,A,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(S,w,v,E){if(u(S,w,v,E)===!0){let A=S.__offset,_=S.value;if(Array.isArray(_)){let y=0;for(let z=0;z<_.length;z++){let N=_[z],G=x(N,!0);d(N,S.__data,y),y+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,S.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,S.__data)}}function d(S,w,v){typeof S=="number"||typeof S=="boolean"?w[v]=S:S.isMatrix3?(w[v]=S.elements[0],w[v+1]=S.elements[1],w[v+2]=S.elements[2],w[v+3]=0,w[v+4]=S.elements[3],w[v+5]=S.elements[4],w[v+6]=S.elements[5],w[v+7]=0,w[v+8]=S.elements[6],w[v+9]=S.elements[7],w[v+10]=S.elements[8],w[v+11]=0):ArrayBuffer.isView(S)?w.set(S.subarray(0,w.length-v),v):S.toArray(w,v)}function u(S,w,v,E){let A=S.value,_=w+"_"+v;if(Array.isArray(A)){E[_]===void 0&&(E[_]=[]);let y=E[_],z=!1;for(let N=0;N<A.length;N++)f(A[N],y,N)===!0&&(z=!0);return z}return f(A,E,_)}function f(S,w,v){if(w[v]===void 0)return typeof S=="number"||typeof S=="boolean"?w[v]=S:ArrayBuffer.isView(S)?w[v]=S.slice():w[v]=S.clone(),!0;{let E=w[v];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return w[v]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(E.equals(S)===!1)return E.copy(S),!0}}return!1}function p(S){let w=S.uniforms,v=0,E=16;for(let _=0,y=w.length;_<y;_++){let z=Array.isArray(w[_])?w[_]:[w[_]];for(let N=0,G=z.length;N<G;N++){let X=z[N],Z=Array.isArray(X.value)?X.value:[X.value],R=Array.isArray(w[_])||Array.isArray(X.value),K=v;for(let $=0,q=Z.length;$<q;$++){let Q=Z[$],at=x(Q,R),dt=v%E,Pt=dt%at.boundary,Bt=dt+Pt;v+=Pt,Bt!==0&&E-Bt<at.storage&&(v+=E-Bt),$===0&&(K=v),v+=at.storage}let nt=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new nt((v-K)/Float32Array.BYTES_PER_ELEMENT),X.__offset=K}}let A=v%E;return A>0&&(v+=E-A),S.__size=v,S.__cache={},this}function x(S,w){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=16,v.storage=48):S.isMatrix4?(v.boundary=16,v.storage=64):S.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(v.boundary=16,v.storage=S.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",S),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(S){let w=S.target;w.removeEventListener("dispose",g),e.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let S in s)e.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}var aS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function oS(){return Fi===null&&(Fi=new lo(aS,16,16,ks,Kn),Fi.name="DFG_LUT",Fi.minFilter=gn,Fi.magFilter=gn,Fi.wrapS=si,Fi.wrapT=si,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var fh=class{constructor(t={}){let{canvas:n=_0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Zn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,g=new Set([Nc,Lc,Pc]),m=new Set([Zn,Mi,ha,dr,Cc,Rc]),S=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,A=null,_=[],y=[],z=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,G=!1,X=null,Z=null,R=null,K=null;this._outputColorSpace=fn;let nt=0,$=0,q=null,Q=-1,at=null,dt=new He,Pt=new He,Bt=null,ot=new ae(0),bt=0,Nt=n.width,st=n.height,k=1,P=null,L=null,V=new He(0,0,Nt,st),ut=new He(0,0,Nt,st),mt=!1,T=new nr,Y=new ic,D=!1,et=!1,j=new Me,H=new B,J=new He,I={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},F=!1;function gt(){return q===null?k:1}let U=i;function Qt(M,W){return n.getContext(M,W)}let te,oe,vt,Ee,qt,ie,C,b,tt,yt,xt,wt,Et,ft,pt,Ct,O,_t,ht,Rt,St,Tt,$t;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",Jt,!1),n.addEventListener("webglcontextrestored",ce,!1),n.addEventListener("webglcontextcreationerror",Dt,!1),U===null){let W="webgl2";if(U=Qt(W,M),U===null)throw Qt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(M){throw n.removeEventListener("webglcontextlost",Jt,!1),n.removeEventListener("webglcontextrestored",ce,!1),n.removeEventListener("webglcontextcreationerror",Dt,!1),se("WebGLRenderer: "+M.message),M}function he(){te=new xb(U),te.init(),St=new tS(U,te),oe=new ob(U,te,t,St),vt=new JM(U,te),oe.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),Z=U.createFramebuffer(),R=U.createFramebuffer(),K=U.createFramebuffer(),Ee=new bb(U),qt=new BM,ie=new QM(U,te,vt,qt,oe,St,Ee),C=new _b(N),b=new Sy(U),Tt=new rb(U,b),tt=new vb(U,b,Ee,Tt),yt=new Sb(U,tt,b,Tt,Ee),_t=new Mb(U,oe,ie),pt=new lb(qt),xt=new OM(N,C,te,oe,Tt,pt),wt=new sS(N,qt),Et=new zM,ft=new qM(te),O=new sb(N,C,vt,yt,p,l),Ct=new jM(N,yt,oe),$t=new rS(U,Ee,oe,vt),ht=new ab(U,te,Ee),Rt=new yb(U,te,Ee),Ee.programs=xt.programs,N.capabilities=oe,N.extensions=te,N.properties=qt,N.renderLists=Et,N.shadowMap=Ct,N.state=vt,N.info=Ee}x!==Zn&&(z=new Ab(x,n.width,n.height,o,s,r));let Mt=new Jd(N,U);this.xr=Mt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=te.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=te.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(M){M!==void 0&&(k=M,this.setSize(Nt,st,!1))},this.getSize=function(M){return M.set(Nt,st)},this.setSize=function(M,W,lt=!0){if(Mt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}Nt=M,st=W,n.width=Math.floor(M*k),n.height=Math.floor(W*k),lt===!0&&(n.style.width=M+"px",n.style.height=W+"px"),z!==null&&z.setSize(n.width,n.height),this.setViewport(0,0,M,W)},this.getDrawingBufferSize=function(M){return M.set(Nt*k,st*k).floor()},this.setDrawingBufferSize=function(M,W,lt){Nt=M,st=W,k=lt,n.width=Math.floor(M*lt),n.height=Math.floor(W*lt),this.setViewport(0,0,M,W)},this.setEffects=function(M){if(x===Zn){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let W=0;W<M.length;W++)if(M[W].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(dt)},this.getViewport=function(M){return M.copy(V)},this.setViewport=function(M,W,lt,it){M.isVector4?V.set(M.x,M.y,M.z,M.w):V.set(M,W,lt,it),vt.viewport(dt.copy(V).multiplyScalar(gt()).round())},this.getScissor=function(M){return M.copy(ut)},this.setScissor=function(M,W,lt,it){M.isVector4?ut.set(M.x,M.y,M.z,M.w):ut.set(M,W,lt,it),vt.scissor(Pt.copy(ut).multiplyScalar(gt()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(M){vt.setScissorTest(mt=M)},this.setOpaqueSort=function(M){P=M},this.setTransparentSort=function(M){L=M},this.getClearColor=function(M){return M.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(M=!0,W=!0,lt=!0){let it=0;if(M){let rt=!1;if(q!==null){let Lt=q.texture.format;rt=g.has(Lt)}if(rt){let Lt=q.texture.type,kt=m.has(Lt),It=O.getClearColor(),Ot=O.getClearAlpha(),Xt=It.r,re=It.g,pe=It.b;kt?(S[0]=Xt,S[1]=re,S[2]=pe,S[3]=Ot,U.clearBufferuiv(U.COLOR,0,S)):(w[0]=Xt,w[1]=re,w[2]=pe,w[3]=Ot,U.clearBufferiv(U.COLOR,0,w))}else it|=U.COLOR_BUFFER_BIT}W&&(it|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(it|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&U.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),X=M},this.dispose=function(){n.removeEventListener("webglcontextlost",Jt,!1),n.removeEventListener("webglcontextrestored",ce,!1),n.removeEventListener("webglcontextcreationerror",Dt,!1),O.dispose(),Et.dispose(),ft.dispose(),ie.dispose(),qt.dispose(),C.dispose(),yt.dispose(),tt.dispose(),Tt.dispose(),$t.dispose(),xt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Kp),Mt.removeEventListener("sessionend",jp),Zs.stop()};function Jt(M){M.preventDefault(),Pd("WebGLRenderer: Context Lost."),G=!0}function ce(){Pd("WebGLRenderer: Context Restored."),G=!1;let M=Ee.autoReset,W=Ct.enabled,lt=Ct.autoUpdate,it=Ct.needsUpdate,rt=Ct.type;he(),Ee.autoReset=M,Ct.enabled=W,Ct.autoUpdate=lt,Ct.needsUpdate=it,Ct.type=rt}function Dt(M){se("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Pe(M){let W=M.target;W.removeEventListener("dispose",Pe),hn(W)}function hn(M){Ss(M),qt.remove(M)}function Ss(M){let W=qt.get(M).programs;W!==void 0&&(W.forEach(function(lt){xt.releaseProgram(lt)}),M.isShaderMaterial&&xt.releaseShaderCache(M))}this.renderBufferDirect=function(M,W,lt,it,rt,Lt){W===null&&(W=I);let kt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,It=ev(M,W,lt,it,rt);vt.setMaterial(it,kt);let Ot=lt.index,Xt=1;if(it.wireframe===!0){if(Ot=tt.getWireframeAttribute(lt),Ot===void 0)return;Xt=2}let re=lt.drawRange,pe=lt.attributes.position,Gt=re.start*Xt,me=(re.start+re.count)*Xt;Lt!==null&&(Gt=Math.max(Gt,Lt.start*Xt),me=Math.min(me,(Lt.start+Lt.count)*Xt)),Ot!==null?(Gt=Math.max(Gt,0),me=Math.min(me,Ot.count)):pe!=null&&(Gt=Math.max(Gt,0),me=Math.min(me,pe.count));let Ke=me-Gt;if(Ke<0||Ke===1/0)return;Tt.setup(rt,it,It,lt,Ot);let De,Ne=ht;if(Ot!==null&&(De=b.get(Ot),Ne=Rt,Ne.setIndex(De)),rt.isMesh)it.wireframe===!0?(vt.setLineWidth(it.wireframeLinewidth*gt()),Ne.setMode(U.LINES)):Ne.setMode(U.TRIANGLES);else if(rt.isLine){let yn=it.linewidth;yn===void 0&&(yn=1),vt.setLineWidth(yn*gt()),rt.isLineSegments?Ne.setMode(U.LINES):rt.isLineLoop?Ne.setMode(U.LINE_LOOP):Ne.setMode(U.LINE_STRIP)}else rt.isPoints?Ne.setMode(U.POINTS):rt.isSprite&&Ne.setMode(U.TRIANGLES);if(rt.isBatchedMesh)if(te.get("WEBGL_multi_draw"))Ne.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let yn=rt._multiDrawStarts,Vt=rt._multiDrawCounts,Cn=rt._multiDrawCount,Ce=Ot?b.get(Ot).bytesPerElement:1,Ks=qt.get(it).currentProgram.getUniforms();for(let bn=0;bn<Cn;bn++)Ks.setValue(U,"_gl_DrawID",bn),Ne.render(yn[bn]/Ce,Vt[bn])}else if(rt.isInstancedMesh)Ne.renderInstances(Gt,Ke,rt.count);else if(lt.isInstancedBufferGeometry){let yn=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Vt=Math.min(lt.instanceCount,yn);Ne.renderInstances(Gt,Ke,Vt)}else Ne.render(Gt,Ke)};function Zp(M,W,lt,it){X!==null&&M.isNodeMaterial&&X.setObject(it,M),D===!0&&pt.setState(M,lt,!1),M.transparent===!0&&M.side===Yn&&M.forceSinglePass===!1?(M.side=_n,M.needsUpdate=!0,Ha(M,W,it),M.side=Bs,M.needsUpdate=!0,Ha(M,W,it),M.side=Yn):Ha(M,W,it)}this.compile=function(M,W,lt=null){lt===null&&(lt=M),X!==null&&X.renderStart(M,W,lt),A=ft.get(lt),A.init(W),y.push(A),lt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(W.layers)&&(A.pushLight(rt),rt.castShadow&&A.pushShadow(rt))}),M!==lt&&M.traverseVisible(function(rt){rt.isLight&&rt.layers.test(W.layers)&&(A.pushLight(rt),rt.castShadow&&A.pushShadow(rt))}),A.setupLights(),X!==null&&X.updateLights(A.state.lightsArray),et=this.localClippingEnabled,D=pt.init(this.clippingPlanes,et),D===!0&&pt.setGlobalState(this.clippingPlanes,W),X!==null&&Ct.render(A.state.shadowsArray,lt,W);let it=new Set;return M.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Lt=rt.material;if(Lt)if(Array.isArray(Lt))for(let kt=0;kt<Lt.length;kt++){let It=Lt[kt];Zp(It,lt,W,rt),it.add(It)}else Zp(Lt,lt,W,rt),it.add(Lt)}),A=y.pop(),X!==null&&X.renderEnd(),it},this.compileAsync=function(M,W,lt=null){let it=this.compile(M,W,lt);return new Promise(rt=>{function Lt(){if(it.forEach(function(kt){let Ot=qt.get(kt).currentProgram;(Ot===void 0||Ot.isReady())&&it.delete(kt)}),it.size===0){rt(M);return}setTimeout(Lt,10)}te.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let wu=null;function Qx(M){wu&&wu(M)}function Kp(){Zs.stop()}function jp(){Zs.start()}let Zs=new j0;Zs.setAnimationLoop(Qx),typeof self<"u"&&Zs.setContext(self),this.setAnimationLoop=function(M){wu=M,Mt.setAnimationLoop(M),M===null?Zs.stop():Zs.start()},Mt.addEventListener("sessionstart",Kp),Mt.addEventListener("sessionend",jp),this.render=function(M,W){if(W!==void 0&&W.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;X!==null&&X.renderStart(M,W);let lt=Mt.enabled===!0&&Mt.isPresenting===!0,it=z!==null&&(q===null||lt)&&z.begin(N,q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(W),W=Mt.getCamera()),M.isScene===!0&&M.onBeforeRender(N,M,W,q),A=ft.get(M,y.length),A.init(W),A.state.textureUnits=ie.getTextureUnits(),y.push(A),j.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Y.setFromArrayCamera(W):T.setFromProjectionMatrix(j,ri,W.reversedDepth),et=this.localClippingEnabled,D=pt.init(this.clippingPlanes,et),E=Et.get(M,_.length),E.init(),_.push(E),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let kt=N.xr.getDepthSensingMesh();kt!==null&&Au(kt,W,-1/0,N.sortObjects)}Au(M,W,0,N.sortObjects),E.finish(),X!==null&&X.updateLights(A.state.lightsArray),N.sortObjects===!0&&E.sort(P,L),F=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,F&&O.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),D===!0&&pt.beginShadows();let rt=A.state.shadowsArray;if(Ct.render(rt,M,W),D===!0&&pt.endShadows(),(it&&z.hasRenderPass())===!1){let kt=E.opaque,It=E.transmissive;if(A.setupLights(),W.isArrayCamera){let Ot=W.cameras;if(It.length>0)for(let Xt=0,re=Ot.length;Xt<re;Xt++){let pe=Ot[Xt];Qp(kt,It,M,pe)}F&&O.render(M);for(let Xt=0,re=Ot.length;Xt<re;Xt++){let pe=Ot[Xt];Jp(E,M,pe,pe.viewport)}}else It.length>0&&Qp(kt,It,M,W),F&&O.render(M),Jp(E,M,W)}q!==null&&$===0&&(ie.updateMultisampleRenderTarget(q),ie.updateRenderTargetMipmap(q)),it&&z.end(N),M.isScene===!0&&M.onAfterRender(N,M,W),Tt.resetDefaultState(),Q=-1,at=null,y.pop(),y.length>0?(A=y[y.length-1],ie.setTextureUnits(A.state.textureUnits),D===!0&&pt.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,X!==null&&X.renderEnd()};function Au(M,W,lt,it){if(M.visible===!1)return;if(M.layers.test(W.layers)){if(M.isGroup)lt=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(W);else if(M.isLight)A.pushLight(M),M.castShadow&&A.pushShadow(M);else if(M.isSprite){let kt=W.isArrayCamera?Y:T;if(!M.frustumCulled||M.intersectsFrustum(kt)){it&&J.setFromMatrixPosition(M.matrixWorld).applyMatrix4(j);let It=yt.update(M),Ot=M.material;Ot.visible&&E.push(M,It,Ot,lt,J.z,null,W)}}else if(M.isMesh||M.isLine||M.isPoints){let kt=W.isArrayCamera?Y:T;if(!M.frustumCulled||M.intersectsFrustum(kt)){let It=yt.update(M),Ot=M.material;if(it&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),J.copy(M.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),J.copy(It.boundingSphere.center)),J.applyMatrix4(M.matrixWorld).applyMatrix4(j)),Array.isArray(Ot)){let Xt=It.groups;for(let re=0,pe=Xt.length;re<pe;re++){let Gt=Xt[re],me=Ot[Gt.materialIndex];me&&me.visible&&E.push(M,It,me,lt,J.z,Gt,W)}}else Ot.visible&&E.push(M,It,Ot,lt,J.z,null,W)}}}let Lt=M.children;for(let kt=0,It=Lt.length;kt<It;kt++)Au(Lt[kt],W,lt,it)}function Jp(M,W,lt,it){let{opaque:rt,transmissive:Lt,transparent:kt}=M;A.setupLightsView(lt),D===!0&&pt.setGlobalState(N.clippingPlanes,lt),it&&vt.viewport(dt.copy(it)),rt.length>0&&_l(rt,W,lt),Lt.length>0&&_l(Lt,W,lt),kt.length>0&&_l(kt,W,lt),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Qp(M,W,lt,it){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[it.id]===void 0){let Gt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[it.id]=new Xn(1,1,{generateMipmaps:!0,type:Gt?Kn:Zn,minFilter:os,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Lt=A.state.transmissionRenderTarget[it.id],kt=it.viewport||dt;Lt.setSize(kt.z*N.transmissionResolutionScale,kt.w*N.transmissionResolutionScale);let It=N.getRenderTarget(),Ot=N.getActiveCubeFace(),Xt=N.getActiveMipmapLevel();N.setRenderTarget(Lt),N.getClearColor(ot),bt=N.getClearAlpha(),bt<1&&N.setClearColor(16777215,.5),N.clear(),F&&O.render(lt);let re=N.toneMapping;N.toneMapping=Ui;let pe=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),A.setupLightsView(it),D===!0&&pt.setGlobalState(N.clippingPlanes,it),_l(M,lt,it),ie.updateMultisampleRenderTarget(Lt),ie.updateRenderTargetMipmap(Lt),te.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let me=0,Ke=W.length;me<Ke;me++){let De=W[me],{object:Ne,geometry:yn,material:Vt,group:Cn}=De;if(Vt.side===Yn&&Ne.layers.test(it.layers)){let Ce=Vt.side;Vt.side=_n,Vt.needsUpdate=!0,tm(Ne,lt,it,yn,Vt,Cn),Vt.side=Ce,Vt.needsUpdate=!0,Gt=!0}}Gt===!0&&(ie.updateMultisampleRenderTarget(Lt),ie.updateRenderTargetMipmap(Lt))}N.setRenderTarget(It,Ot,Xt),N.setClearColor(ot,bt),pe!==void 0&&(it.viewport=pe),N.toneMapping=re}function _l(M,W,lt){let it=W.isScene===!0?W.overrideMaterial:null;for(let rt=0,Lt=M.length;rt<Lt;rt++){let kt=M[rt],{object:It,geometry:Ot,group:Xt}=kt,re=kt.material;re.allowOverride===!0&&it!==null&&(re=it),It.layers.test(lt.layers)&&tm(It,W,lt,Ot,re,Xt)}}function tm(M,W,lt,it,rt,Lt){X!==null&&rt.isNodeMaterial&&X.setObject(M,rt),M.onBeforeRender(N,W,lt,it,rt,Lt),M.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),rt.onBeforeRender(N,W,lt,it,M,Lt),rt.transparent===!0&&rt.side===Yn&&rt.forceSinglePass===!1?(rt.side=_n,rt.needsUpdate=!0,N.renderBufferDirect(lt,W,it,rt,M,Lt),rt.side=Bs,rt.needsUpdate=!0,N.renderBufferDirect(lt,W,it,rt,M,Lt),rt.side=Yn):N.renderBufferDirect(lt,W,it,rt,M,Lt),M.onAfterRender(N,W,lt,it,rt,Lt)}function em(M){let W=0;for(let lt of M)lt.texture!==null&&W++;return W}function Ha(M,W,lt){W.isScene!==!0&&(W=I);let it=qt.get(M),rt=A.state.lights,Lt=A.state.shadowsArray,kt=rt.state.version,It=xt.getParameters(M,rt.state,Lt,W,lt,A.state.lightProbeGridArray),Ot=xt.getProgramCacheKey(It),Xt=it.programs;it.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?W.environment:null,it.fog=W.fog;let re=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;it.envMap=C.get(M.envMap||it.environment,re),it.envMapRotation=it.environment!==null&&M.envMap===null?W.environmentRotation:M.envMapRotation,Xt===void 0&&(M.addEventListener("dispose",Pe),Xt=new Map,it.programs=Xt,it.programVariants=new Map);let pe=Xt.get(Ot);if(pe!==void 0){if(it.currentProgram===pe&&it.lightsStateVersion===kt)return im(M,It),pe}else It.uniforms=xt.getUniforms(M),X!==null&&M.isNodeMaterial&&X.build(M,lt,It),M.onBeforeCompile(It,N),pe=xt.acquireProgram(It,Ot),Xt.set(Ot,pe),it.uniforms=It.uniforms;let Gt=it.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Gt.clippingPlanes=pt.uniform),im(M,It),it.needsLights=iv(M),it.lightsStateVersion=kt,it.needsLights&&(Gt.ambientLightColor.value=rt.state.ambient,Gt.lightProbe.value=rt.state.probe,Gt.sunLights.value=rt.state.sun,Gt.sunLightShadows.value=rt.state.sunShadow,Gt.directionalLights.value=rt.state.directional,Gt.directionalLightShadows.value=rt.state.directionalShadow,Gt.spotLights.value=rt.state.spot,Gt.spotLightShadows.value=rt.state.spotShadow,Gt.rectAreaLights.value=rt.state.rectArea,Gt.ltc_1.value=rt.state.rectAreaLTC1,Gt.ltc_2.value=rt.state.rectAreaLTC2,Gt.pointLights.value=rt.state.point,Gt.pointLightShadows.value=rt.state.pointShadow,Gt.hemisphereLights.value=rt.state.hemi,Gt.sunShadowMatrix.value=rt.state.sunShadowMatrix,Gt.sunShadowCascade.value=rt.state.sunShadowCascade,Gt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Gt.spotLightMatrix.value=rt.state.spotLightMatrix,Gt.spotLightMap.value=rt.state.spotLightMap,Gt.pointShadowMatrix.value=rt.state.pointShadowMatrix),it.numLightProbeGrids=em(A.state.lightProbeGridArray),it.currentProgram=pe,it.uniformsList=null,pe}function tv(M,W,lt,it,rt){let Lt=qt.get(M),kt=Lt.currentProgram.id+","+it+","+rt,It=Lt.programVariants.get(kt);return It===void 0?(It=Ha(M,W,lt),Lt.programVariants.set(kt,It)):(Lt.currentProgram=It,Lt.uniformsList=null,Lt.outputColorSpace=it,Lt.toneMapping=rt),It}function nm(M){if(M.uniformsList===null){let W=M.currentProgram.getUniforms();M.uniformsList=da.seqWithValue(W.seq,M.uniforms)}return M.uniformsList}function im(M,W){let lt=qt.get(M);lt.outputColorSpace=W.outputColorSpace,lt.batching=W.batching,lt.batchingColor=W.batchingColor,lt.instancing=W.instancing,lt.instancingColor=W.instancingColor,lt.instancingMorph=W.instancingMorph,lt.skinning=W.skinning,lt.morphTargets=W.morphTargets,lt.morphNormals=W.morphNormals,lt.morphColors=W.morphColors,lt.morphTargetsCount=W.morphTargetsCount,lt.numClippingPlanes=W.numClippingPlanes,lt.numIntersection=W.numClipIntersection,lt.vertexAlphas=W.vertexAlphas,lt.vertexTangents=W.vertexTangents,lt.toneMapping=W.toneMapping}function ev(M,W,lt,it,rt){W.isScene!==!0&&(W=I),ie.resetTextureUnits();let Lt=W.fog,kt=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?W.environment:null,It=q===null?N.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ge.workingColorSpace,Ot=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,Xt=C.get(it.envMap||kt,Ot),re=it.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pe=!!lt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Gt=!!lt.morphAttributes.position,me=!!lt.morphAttributes.normal,Ke=!!lt.morphAttributes.color,De=Ui;it.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(De=N.toneMapping);let Ne=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,yn=Ne!==void 0?Ne.length:0,Vt=qt.get(it),Cn=A.state.lights;if(D===!0&&(et===!0||M!==at)){let Ge=M===at&&it.id===Q;pt.setState(it,M,Ge)}let Ce=!1,Ks=!1;it.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==Cn.state.version||rt.isBatchedMesh&&Vt.batching===!1||!rt.isBatchedMesh&&Vt.batching===!0||rt.isBatchedMesh&&Vt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&Vt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&Vt.instancing===!1||!rt.isInstancedMesh&&Vt.instancing===!0||rt.isSkinnedMesh&&Vt.skinning===!1||!rt.isSkinnedMesh&&Vt.skinning===!0||rt.isInstancedMesh&&Vt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Vt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Vt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Vt.instancingMorph===!1&&rt.morphTexture!==null||Vt.envMap!==Xt||it.fog===!0&&Vt.fog!==Lt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==pt.numPlanes||Vt.numIntersection!==pt.numIntersection)||Vt.vertexAlphas!==re||Vt.vertexTangents!==pe||Vt.morphTargets!==Gt||Vt.morphNormals!==me||Vt.morphColors!==Ke||Vt.morphTargetsCount!==yn||Vt.numLightProbeGrids!==em(A.state.lightProbeGridArray)?Ce=!0:(Vt.outputColorSpace!==It||Vt.toneMapping!==De)&&(Ks=!0):(Ce=!0,Vt.__version=it.version);let bn=Vt.currentProgram;(Ce===!0||Ks===!0)&&(bn=Ks===!0?tv(it,W,rt,It,De):Ha(it,W,rt),X&&it.isNodeMaterial&&X.onUpdateProgram(it,bn,Vt));let xl=!1,ws=!1,js=!1,be=bn.getUniforms(),mn=Vt.uniforms;if(vt.useProgram(bn.program)&&(xl=!0,ws=!0,js=!0),it.id!==Q&&(Q=it.id,ws=!0),xl||at!==M){vt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),be.setValue(U,"projectionMatrix",M.projectionMatrix),be.setValue(U,"viewMatrix",M.matrixWorldInverse);let un=be.map.cameraPosition;un!==void 0&&un.setValue(U,H.setFromMatrixPosition(M.matrixWorld)),oe.logarithmicDepthBuffer&&be.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&be.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),at!==M&&(at=M,ws=!0,js=!0)}if(Vt.needsLights&&(Cn.state.sunShadowMap.length>0&&be.setValue(U,"sunShadowMap",Cn.state.sunShadowMap,ie),Cn.state.directionalShadowMap.length>0&&be.setValue(U,"directionalShadowMap",Cn.state.directionalShadowMap,ie),Cn.state.spotShadowMap.length>0&&be.setValue(U,"spotShadowMap",Cn.state.spotShadowMap,ie),Cn.state.pointShadowMap.length>0&&be.setValue(U,"pointShadowMap",Cn.state.pointShadowMap,ie)),rt.isSkinnedMesh){be.setOptional(U,rt,"bindMatrix"),be.setOptional(U,rt,"bindMatrixInverse");let Ge=rt.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),be.setValue(U,"boneTexture",Ge.boneTexture,ie))}rt.isBatchedMesh&&(be.setOptional(U,rt,"batchingTexture"),be.setValue(U,"batchingTexture",rt._matricesTexture,ie),be.setOptional(U,rt,"batchingIdTexture"),be.setValue(U,"batchingIdTexture",rt._indirectTexture,ie),be.setOptional(U,rt,"batchingColorTexture"),rt._colorsTexture!==null&&be.setValue(U,"batchingColorTexture",rt._colorsTexture,ie));let mi=lt.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&_t.update(rt,lt,bn),(ws||Vt.receiveShadow!==rt.receiveShadow)&&(Vt.receiveShadow=rt.receiveShadow,be.setValue(U,"receiveShadow",rt.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&W.environment!==null&&(mn.envMapIntensity.value=W.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=oS()),ws){if(be.setValue(U,"toneMappingExposure",N.toneMappingExposure),Vt.needsLights&&nv(mn,js),Lt&&it.fog===!0&&wt.refreshFogUniforms(mn,Lt),wt.refreshMaterialUniforms(mn,it,k,st,A.state.transmissionRenderTarget[M.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Ge=v,un=0;for(let Zi of A.state.lightProbeGridArray)Zi.texture!==null&&(Ge.textures[un]=Zi.texture,Ge.min[un]=Zi.boundingBox.min,Ge.max[un]=Zi.boundingBox.max,Ge.resolution[un]=Zi.resolution,un++);for(let Zi in Ge)Ge[Zi].length=un;mn.probesSH.value=Ge.textures,mn.probesMin.value=Ge.min,mn.probesMax.value=Ge.max,mn.probesResolution.value=Ge.resolution}da.upload(U,nm(Vt),mn,ie)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(da.upload(U,nm(Vt),mn,ie),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&be.setValue(U,"center",rt.center),be.setValue(U,"modelViewMatrix",rt.modelViewMatrix),be.setValue(U,"normalMatrix",rt.normalMatrix),be.setValue(U,"modelMatrix",rt.matrixWorld),it.uniformsGroups!==void 0){let Ge=it.uniformsGroups;for(let un=0,Zi=Ge.length;un<Zi;un++){let rm=Ge[un];$t.update(rm,bn),$t.bind(rm,bn)}}return bn}function nv(M,W){M.ambientLightColor.needsUpdate=W,M.lightProbe.needsUpdate=W,M.sunLights.needsUpdate=W,M.sunLightShadows.needsUpdate=W,M.directionalLights.needsUpdate=W,M.directionalLightShadows.needsUpdate=W,M.pointLights.needsUpdate=W,M.pointLightShadows.needsUpdate=W,M.spotLights.needsUpdate=W,M.spotLightShadows.needsUpdate=W,M.rectAreaLights.needsUpdate=W,M.hemisphereLights.needsUpdate=W}function iv(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(M,W,lt){let it=qt.get(M);it.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),qt.get(M.texture).__webglTexture=W,qt.get(M.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:lt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,W){let lt=qt.get(M);lt.__webglFramebuffer=W,lt.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(M,W=0,lt=0){q=M,nt=W,$=lt;let it=null,rt=!1,Lt=!1;if(M){let It=qt.get(M);if(It.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(U.FRAMEBUFFER,It.__webglFramebuffer),dt.copy(M.viewport),Pt.copy(M.scissor),Bt=M.scissorTest,vt.viewport(dt),vt.scissor(Pt),vt.setScissorTest(Bt),Q=-1;return}else if(It.__webglFramebuffer===void 0)ie.setupRenderTarget(M);else if(It.__hasExternalTextures)ie.rebindTextures(M,qt.get(M.texture).__webglTexture,qt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let re=M.depthTexture;if(It.__boundDepthTexture!==re){if(re!==null&&qt.has(re)&&(M.width!==re.image.width||M.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(M)}}let Ot=M.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Lt=!0);let Xt=qt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Xt[W])?it=Xt[W][lt]:it=Xt[W],rt=!0):M.samples>0&&ie.useMultisampledRTT(M)===!1?it=qt.get(M).__webglMultisampledFramebuffer:Array.isArray(Xt)?it=Xt[lt]:it=Xt,dt.copy(M.viewport),Pt.copy(M.scissor),Bt=M.scissorTest}else dt.copy(V).multiplyScalar(k).floor(),Pt.copy(ut).multiplyScalar(k).floor(),Bt=mt;if(lt!==0&&(it=Z),vt.bindFramebuffer(U.FRAMEBUFFER,it)&&vt.drawBuffers(M,it),vt.viewport(dt),vt.scissor(Pt),vt.setScissorTest(Bt),rt){let It=qt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,It.__webglTexture,lt)}else if(Lt){let It=W;for(let Ot=0;Ot<M.textures.length;Ot++){let Xt=qt.get(M.textures[Ot]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ot,Xt.__webglTexture,lt,It)}}else if(M!==null&&lt!==0){let It=qt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,It.__webglTexture,lt)}Q=-1};function sm(M){let W=qt.get(M);return(W.__readFormat!==M.format||W.__readType!==M.type)&&(W.__readFormat=M.format,W.__readType=M.type,W.__formatReadable=oe.textureFormatReadable(M.format),W.__typeReadable=oe.textureTypeReadable(M.type)),W}this.readRenderTargetPixels=function(M,W,lt,it,rt,Lt,kt,It=0){if(!(M&&M.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=qt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&kt!==void 0&&(Ot=Ot[kt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){vt.bindFramebuffer(U.FRAMEBUFFER,Ot);try{let Xt=M.textures[It],re=Xt.format,pe=Xt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+It);let Gt=sm(Xt);if(Gt.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=M.width-it&&lt>=0&&lt<=M.height-rt&&U.readPixels(W,lt,it,rt,St.convert(re),St.convert(pe),Lt)}finally{let Xt=q!==null?qt.get(q).__webglFramebuffer:null;vt.bindFramebuffer(U.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(M,W,lt,it,rt,Lt,kt,It=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=qt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&kt!==void 0&&(Ot=Ot[kt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(W>=0&&W<=M.width-it&&lt>=0&&lt<=M.height-rt){vt.bindFramebuffer(U.FRAMEBUFFER,Ot);let Xt=M.textures[It],re=Xt.format,pe=Xt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+It);let Gt=sm(Xt);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,me),U.bufferData(U.PIXEL_PACK_BUFFER,Lt.byteLength,U.STREAM_READ),U.readPixels(W,lt,it,rt,St.convert(re),St.convert(pe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Ke=q!==null?qt.get(q).__webglFramebuffer:null;vt.bindFramebuffer(U.FRAMEBUFFER,Ke);let De=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await v0(U,De,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,me),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Lt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(me),U.deleteSync(De),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,W=null,lt=0){let it=Math.pow(2,-lt),rt=Math.floor(M.image.width*it),Lt=Math.floor(M.image.height*it),kt=W!==null?W.x:0,It=W!==null?W.y:0;ie.setTexture2D(M,0),U.copyTexSubImage2D(U.TEXTURE_2D,lt,0,0,kt,It,rt,Lt),vt.unbindTexture()},this.copyTextureToTexture=function(M,W,lt=null,it=null,rt=0,Lt=0){let kt,It,Ot,Xt,re,pe,Gt,me,Ke,De=M.isCompressedTexture?M.mipmaps[Lt]:M.image;if(lt!==null)kt=lt.max.x-lt.min.x,It=lt.max.y-lt.min.y,Ot=lt.isBox3?lt.max.z-lt.min.z:1,Xt=lt.min.x,re=lt.min.y,pe=lt.isBox3?lt.min.z:0;else{let be=Math.pow(2,-rt);kt=Math.floor(De.width*be),It=Math.floor(De.height*be),M.isDataArrayTexture?Ot=De.depth:M.isData3DTexture?Ot=Math.floor(De.depth*be):Ot=1,Xt=0,re=0,pe=0}it!==null?(Gt=it.x,me=it.y,Ke=it.z):(Gt=0,me=0,Ke=0);let Ne=St.convert(W.format),yn=St.convert(W.type),Vt;W.isData3DTexture?(ie.setTexture3D(W,0),Vt=U.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ie.setTexture2DArray(W,0),Vt=U.TEXTURE_2D_ARRAY):(ie.setTexture2D(W,0),Vt=U.TEXTURE_2D),vt.activeTexture(U.TEXTURE0),vt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,W.flipY),vt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),vt.pixelStorei(U.UNPACK_ALIGNMENT,W.unpackAlignment);let Cn=vt.getParameter(U.UNPACK_ROW_LENGTH),Ce=vt.getParameter(U.UNPACK_IMAGE_HEIGHT),Ks=vt.getParameter(U.UNPACK_SKIP_PIXELS),bn=vt.getParameter(U.UNPACK_SKIP_ROWS),xl=vt.getParameter(U.UNPACK_SKIP_IMAGES);vt.pixelStorei(U.UNPACK_ROW_LENGTH,De.width),vt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,De.height),vt.pixelStorei(U.UNPACK_SKIP_PIXELS,Xt),vt.pixelStorei(U.UNPACK_SKIP_ROWS,re),vt.pixelStorei(U.UNPACK_SKIP_IMAGES,pe);let ws=M.isDataArrayTexture||M.isData3DTexture,js=W.isDataArrayTexture||W.isData3DTexture;if(M.isDepthTexture){let be=qt.get(M),mn=qt.get(W),mi=qt.get(be.__renderTarget),Ge=qt.get(mn.__renderTarget);vt.bindFramebuffer(U.READ_FRAMEBUFFER,mi.__webglFramebuffer),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let un=0;un<Ot;un++)ws&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qt.get(M).__webglTexture,rt,pe+un),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qt.get(W).__webglTexture,Lt,Ke+un)),U.blitFramebuffer(Xt,re,Xt+kt,re+It,Gt,me,Gt+kt,me+It,U.DEPTH_BUFFER_BIT,U.NEAREST);vt.bindFramebuffer(U.READ_FRAMEBUFFER,null),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(rt!==0||M.isRenderTargetTexture||qt.has(M)){let be=qt.get(M),mn=qt.get(W);vt.bindFramebuffer(U.READ_FRAMEBUFFER,R),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,K);for(let mi=0;mi<Ot;mi++)ws?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,be.__webglTexture,rt,pe+mi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,be.__webglTexture,rt),js?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mn.__webglTexture,Lt,Ke+mi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mn.__webglTexture,Lt),rt!==0?U.blitFramebuffer(Xt,re,Xt+kt,re+It,Gt,me,Gt+kt,me+It,U.COLOR_BUFFER_BIT,U.NEAREST):js?U.copyTexSubImage3D(Vt,Lt,Gt,me,Ke+mi,Xt,re,kt,It):U.copyTexSubImage2D(Vt,Lt,Gt,me,Xt,re,kt,It);vt.bindFramebuffer(U.READ_FRAMEBUFFER,null),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else js?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Vt,Lt,Gt,me,Ke,kt,It,Ot,Ne,yn,De.data):W.isCompressedArrayTexture?U.compressedTexSubImage3D(Vt,Lt,Gt,me,Ke,kt,It,Ot,Ne,De.data):U.texSubImage3D(Vt,Lt,Gt,me,Ke,kt,It,Ot,Ne,yn,De):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Lt,Gt,me,kt,It,Ne,yn,De.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Lt,Gt,me,De.width,De.height,Ne,De.data):U.texSubImage2D(U.TEXTURE_2D,Lt,Gt,me,kt,It,Ne,yn,De);vt.pixelStorei(U.UNPACK_ROW_LENGTH,Cn),vt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ce),vt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ks),vt.pixelStorei(U.UNPACK_SKIP_ROWS,bn),vt.pixelStorei(U.UNPACK_SKIP_IMAGES,xl),Lt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&U.generateMipmap(Vt),vt.unbindTexture()},this.initRenderTarget=function(M){qt.get(M).__webglFramebuffer===void 0&&ie.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?ie.setTextureCube(M,0):M.isData3DTexture?ie.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?ie.setTexture2DArray(M,0):ie.setTexture2D(M,0),vt.unbindTexture()},this.resetState=function(){nt=0,$=0,q=null,vt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),n.unpackColorSpace=ge._getUnpackColorSpace()}};function Qd(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},o=e[0].morphTargetsRelative,l=new nn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<e.length;++h){let d=e[h],u=0,f=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==e[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(n)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(n){let h=0,d=[];for(let u=0;u<e.length;++u){let f=e[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=e[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=lg(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);let p=lg(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function lg(e){let t,n,i,s=-1,r=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=h.itemSize),n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let a=new t(r),o=new Wn(a,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let d=l/n;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<n;p++){let x=h.getComponent(u,p);o.setComponent(u+d,p,x)}}else a.set(h.array,l);l+=h.count*n}return s!==void 0&&(o.gpuType=s),o}var Vo=fn,Ho=class e extends lr{constructor(t){super(t),this.defaultDPI=90,this.defaultUnit="px"}load(t,n,i,s){let r=this,a=new Co(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{n(r.parse(o))}catch(l){s?s(l):console.error(l),r.manager.itemError(t)}},i,s)}parse(t){let n=this;function i(k,P){if(k.nodeType!==1)return;k.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let L=E(k),V=!1,ut=null;switch(k.nodeName){case"svg":P=x(k,P);break;case"style":r(k);break;case"g":P=x(k,P);break;case"path":P=x(k,P),k.hasAttribute("d")&&(ut=s(k));break;case"rect":P=x(k,P),ut=l(k);break;case"polygon":P=x(k,P),ut=c(k);break;case"polyline":P=x(k,P),ut=h(k);break;case"circle":P=x(k,P),ut=d(k);break;case"ellipse":P=x(k,P),ut=u(k);break;case"line":P=x(k,P),ut=f(k);break;case"defs":V=!0;break;case"use":P=x(k,P);let Y=(k.getAttributeNS("http://www.w3.org/1999/xlink","href")||k.getAttribute("href")||"").substring(1),D=k.viewportElement.getElementById(Y);D?i(D,P):console.warn("SVGLoader: 'use node' references non-existent node id: "+Y);break;default:}if(ut){P.fill!==void 0&&P.fill!=="none"&&!P.fill.startsWith("url")&&ut.color.setStyle(P.fill,Vo),y(ut,bt),K.push(ut);let T=Object.assign({},P);T.strokeWidth=P.strokeWidth*Z(bt),ut.userData={node:k,style:T,transform:bt.clone(),gradients:$}}let mt=k.childNodes;for(let T=0;T<mt.length;T++){let Y=mt[T];V&&Y.nodeName!=="style"&&Y.nodeName!=="defs"||i(Y,P)}L&&(q.pop(),q.length>0?bt.copy(q[q.length-1]):bt.identity())}function s(k){let P=new bi,L=new ct,V=new ct,ut=new ct,mt=!1,T=k.getAttribute("d");if(T===""||T==="none")return null;let Y=T.match(/[a-df-z][^a-df-z]*/ig);for(let D=0,et=Y.length;D<et;D++){let j=Y[D],H=j.charAt(0),J=j.slice(1).trim();mt===!0&&(H!=="M"&&H!=="m"&&H!=="Z"&&H!=="z"&&P.moveTo(ut.x,ut.y),mt=!1);let I;switch(H){case"M":I=m(J);for(let F=0,gt=I.length;F<gt;F+=2)L.x=I[F+0],L.y=I[F+1],V.x=L.x,V.y=L.y,F===0?P.moveTo(L.x,L.y):P.lineTo(L.x,L.y),F===0&&ut.copy(L);break;case"H":I=m(J);for(let F=0,gt=I.length;F<gt;F++)L.x=I[F],V.x=L.x,V.y=L.y,P.lineTo(L.x,L.y);break;case"V":I=m(J);for(let F=0,gt=I.length;F<gt;F++)L.y=I[F],V.x=L.x,V.y=L.y,P.lineTo(L.x,L.y);break;case"L":I=m(J);for(let F=0,gt=I.length;F<gt;F+=2)L.x=I[F+0],L.y=I[F+1],V.x=L.x,V.y=L.y,P.lineTo(L.x,L.y);break;case"C":I=m(J);for(let F=0,gt=I.length;F<gt;F+=6)P.bezierCurveTo(I[F+0],I[F+1],I[F+2],I[F+3],I[F+4],I[F+5]),V.x=I[F+2],V.y=I[F+3],L.x=I[F+4],L.y=I[F+5];break;case"S":I=m(J);for(let F=0,gt=I.length;F<gt;F+=4)P.bezierCurveTo(g(L.x,V.x),g(L.y,V.y),I[F+0],I[F+1],I[F+2],I[F+3]),V.x=I[F+0],V.y=I[F+1],L.x=I[F+2],L.y=I[F+3];break;case"Q":I=m(J);for(let F=0,gt=I.length;F<gt;F+=4)P.quadraticCurveTo(I[F+0],I[F+1],I[F+2],I[F+3]),V.x=I[F+0],V.y=I[F+1],L.x=I[F+2],L.y=I[F+3];break;case"T":I=m(J);for(let F=0,gt=I.length;F<gt;F+=2){let U=g(L.x,V.x),Qt=g(L.y,V.y);P.quadraticCurveTo(U,Qt,I[F+0],I[F+1]),V.x=U,V.y=Qt,L.x=I[F+0],L.y=I[F+1]}break;case"A":I=m(J,[3,4],7);for(let F=0,gt=I.length;F<gt;F+=7){if(I[F+5]==L.x&&I[F+6]==L.y)continue;let U=L.clone();L.x=I[F+5],L.y=I[F+6],V.x=L.x,V.y=L.y,a(P,I[F],I[F+1],I[F+2],I[F+3],I[F+4],U,L)}break;case"m":I=m(J);for(let F=0,gt=I.length;F<gt;F+=2)L.x+=I[F+0],L.y+=I[F+1],V.x=L.x,V.y=L.y,F===0?P.moveTo(L.x,L.y):P.lineTo(L.x,L.y),F===0&&ut.copy(L);break;case"h":I=m(J);for(let F=0,gt=I.length;F<gt;F++)L.x+=I[F],V.x=L.x,V.y=L.y,P.lineTo(L.x,L.y);break;case"v":I=m(J);for(let F=0,gt=I.length;F<gt;F++)L.y+=I[F],V.x=L.x,V.y=L.y,P.lineTo(L.x,L.y);break;case"l":I=m(J);for(let F=0,gt=I.length;F<gt;F+=2)L.x+=I[F+0],L.y+=I[F+1],V.x=L.x,V.y=L.y,P.lineTo(L.x,L.y);break;case"c":I=m(J);for(let F=0,gt=I.length;F<gt;F+=6)P.bezierCurveTo(L.x+I[F+0],L.y+I[F+1],L.x+I[F+2],L.y+I[F+3],L.x+I[F+4],L.y+I[F+5]),V.x=L.x+I[F+2],V.y=L.y+I[F+3],L.x+=I[F+4],L.y+=I[F+5];break;case"s":I=m(J);for(let F=0,gt=I.length;F<gt;F+=4)P.bezierCurveTo(g(L.x,V.x),g(L.y,V.y),L.x+I[F+0],L.y+I[F+1],L.x+I[F+2],L.y+I[F+3]),V.x=L.x+I[F+0],V.y=L.y+I[F+1],L.x+=I[F+2],L.y+=I[F+3];break;case"q":I=m(J);for(let F=0,gt=I.length;F<gt;F+=4)P.quadraticCurveTo(L.x+I[F+0],L.y+I[F+1],L.x+I[F+2],L.y+I[F+3]),V.x=L.x+I[F+0],V.y=L.y+I[F+1],L.x+=I[F+2],L.y+=I[F+3];break;case"t":I=m(J);for(let F=0,gt=I.length;F<gt;F+=2){let U=g(L.x,V.x),Qt=g(L.y,V.y);P.quadraticCurveTo(U,Qt,L.x+I[F+0],L.y+I[F+1]),V.x=U,V.y=Qt,L.x=L.x+I[F+0],L.y=L.y+I[F+1]}break;case"a":I=m(J,[3,4],7);for(let F=0,gt=I.length;F<gt;F+=7){if(I[F+5]==0&&I[F+6]==0)continue;let U=L.clone();L.x+=I[F+5],L.y+=I[F+6],V.x=L.x,V.y=L.y,a(P,I[F],I[F+1],I[F+2],I[F+3],I[F+4],U,L)}break;case"Z":case"z":P.currentPath.autoClose=!0,P.currentPath.curves.length>0&&(L.copy(ut),P.currentPath.currentPoint.copy(L),mt=!0);break;default:console.warn(j)}}return P}function r(k){if(!(!k.sheet||!k.sheet.cssRules||!k.sheet.cssRules.length))for(let P=0;P<k.sheet.cssRules.length;P++){let L=k.sheet.cssRules[P];if(L.type!==1)continue;let V=L.selectorText.split(/,/gm).filter(Boolean).map(mt=>mt.trim()),ut={};for(let mt=0;mt<L.style.length;mt++){let T=L.style[mt];ut[T]=L.style.getPropertyValue(T)}for(let mt=0;mt<V.length;mt++)nt[V[mt]]=Object.assign(nt[V[mt]]||{},ut)}}function a(k,P,L,V,ut,mt,T,Y){if(P==0||L==0){k.lineTo(Y.x,Y.y);return}V=V*Math.PI/180,P=Math.abs(P),L=Math.abs(L);let D=(T.x-Y.x)/2,et=(T.y-Y.y)/2,j=Math.cos(V)*D+Math.sin(V)*et,H=-Math.sin(V)*D+Math.cos(V)*et,J=P*P,I=L*L,F=j*j,gt=H*H,U=F/J+gt/I;if(U>1){let tt=Math.sqrt(U);P=tt*P,L=tt*L,J=P*P,I=L*L}let Qt=J*gt+I*F,te=(J*I-Qt)/Qt,oe=Math.sqrt(Math.max(0,te));ut===mt&&(oe=-oe);let vt=oe*P*H/L,Ee=-oe*L*j/P,qt=Math.cos(V)*vt-Math.sin(V)*Ee+(T.x+Y.x)/2,ie=Math.sin(V)*vt+Math.cos(V)*Ee+(T.y+Y.y)/2,C=o(1,0,(j-vt)/P,(H-Ee)/L),b=o((j-vt)/P,(H-Ee)/L,(-j-vt)/P,(-H-Ee)/L)%(Math.PI*2);k.currentPath.absellipse(qt,ie,P,L,C,C+b,mt===0,V)}function o(k,P,L,V){let ut=k*L+P*V,mt=Math.sqrt(k*k+P*P)*Math.sqrt(L*L+V*V),T=Math.acos(Math.max(-1,Math.min(1,ut/mt)));return k*V-P*L<0&&(T=-T),T}function l(k){let P=v(k.getAttribute("x")||0),L=v(k.getAttribute("y")||0),V=v(k.getAttribute("rx")||k.getAttribute("ry")||0),ut=v(k.getAttribute("ry")||k.getAttribute("rx")||0),mt=v(k.getAttribute("width")),T=v(k.getAttribute("height")),Y=1-.551915024494,D=new bi;return D.moveTo(P+V,L),D.lineTo(P+mt-V,L),(V!==0||ut!==0)&&D.bezierCurveTo(P+mt-V*Y,L,P+mt,L+ut*Y,P+mt,L+ut),D.lineTo(P+mt,L+T-ut),(V!==0||ut!==0)&&D.bezierCurveTo(P+mt,L+T-ut*Y,P+mt-V*Y,L+T,P+mt-V,L+T),D.lineTo(P+V,L+T),(V!==0||ut!==0)&&D.bezierCurveTo(P+V*Y,L+T,P,L+T-ut*Y,P,L+T-ut),D.lineTo(P,L+ut),(V!==0||ut!==0)&&D.bezierCurveTo(P,L+ut*Y,P+V*Y,L,P+V,L),D}function c(k){function P(mt,T,Y){let D=v(T),et=v(Y);ut===0?V.moveTo(D,et):V.lineTo(D,et),ut++}let L=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:,|\s)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,V=new bi,ut=0;return k.getAttribute("points").replace(L,P),V.currentPath.autoClose=!0,V}function h(k){function P(mt,T,Y){let D=v(T),et=v(Y);ut===0?V.moveTo(D,et):V.lineTo(D,et),ut++}let L=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:,|\s)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,V=new bi,ut=0;return k.getAttribute("points").replace(L,P),V.currentPath.autoClose=!1,V}function d(k){let P=v(k.getAttribute("cx")||0),L=v(k.getAttribute("cy")||0),V=v(k.getAttribute("r")||0),ut=new Di;ut.absarc(P,L,V,0,Math.PI*2);let mt=new bi;return mt.subPaths.push(ut),mt}function u(k){let P=v(k.getAttribute("cx")||0),L=v(k.getAttribute("cy")||0),V=v(k.getAttribute("rx")||0),ut=v(k.getAttribute("ry")||0),mt=new Di;mt.absellipse(P,L,V,ut,0,Math.PI*2);let T=new bi;return T.subPaths.push(mt),T}function f(k){let P=v(k.getAttribute("x1")||0),L=v(k.getAttribute("y1")||0),V=v(k.getAttribute("x2")||0),ut=v(k.getAttribute("y2")||0),mt=new bi;return mt.moveTo(P,L),mt.lineTo(V,ut),mt.currentPath.autoClose=!1,mt}function p(k){let P="http://www.w3.org/1999/xlink",L=k.querySelectorAll("linearGradient, radialGradient"),V=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],ut={};for(let T of L){let Y=T.getAttribute("id");if(!Y)continue;let D={type:T.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},et=T.getAttributeNS(P,"href")||T.getAttribute("href")||"";et.startsWith("#")&&(D.href=et.substring(1));for(let H of V)T.hasAttribute(H)&&(D.attrs[H]=T.getAttribute(H));let j=T.querySelectorAll("stop");if(j.length>0){D.stops=[];for(let H of j){let J=H.getAttribute("stop-color");!J&&H.style&&(J=H.style["stop-color"]),J||(J="#000");let I=H.getAttribute("stop-opacity");(I===null||I==="")&&H.style&&(I=H.style["stop-opacity"]),I=I===null||I===""||I===void 0?1:Math.max(0,Math.min(1,parseFloat(I)));let F=Math.max(0,Math.min(1,parseFloat(H.getAttribute("offset")||"0")));D.stops.push({offset:F,color:J,opacity:I})}}ut[Y]=D}function mt(T,Y){let D=ut[T];if(!D||Y.has(T))return D;if(Y.add(T),D.href&&ut[D.href]){let et=mt(D.href,Y);if(et){D.stops||(D.stops=et.stops);for(let j in et.attrs)j in D.attrs||(D.attrs[j]=et.attrs[j])}}return D}for(let T in ut)mt(T,new Set);for(let T in ut){let H=function(J){return typeof J!="string"?0:J.endsWith("%")?parseFloat(J)/100:v(J)},Y=ut[T],D=Y.attrs,et=D.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",j={type:Y.type,gradientUnits:et,spreadMethod:D.spreadMethod==="reflect"||D.spreadMethod==="repeat"?D.spreadMethod:"pad",gradientTransform:null,stops:(Y.stops||[]).slice().sort((J,I)=>J.offset-I.offset)};if(D.gradientTransform&&(j.gradientTransform=new Yt,_(D.gradientTransform,j.gradientTransform)),Y.type==="linearGradient")j.x1=D.x1!==void 0?H(D.x1):0,j.y1=D.y1!==void 0?H(D.y1):0,j.x2=D.x2!==void 0?H(D.x2):et==="objectBoundingBox"?1:0,j.y2=D.y2!==void 0?H(D.y2):0;else{let J=et==="objectBoundingBox"?.5:0,I=et==="objectBoundingBox"?.5:0;j.cx=D.cx!==void 0?H(D.cx):J,j.cy=D.cy!==void 0?H(D.cy):J,j.r=D.r!==void 0?H(D.r):I,j.fx=D.fx!==void 0?H(D.fx):j.cx,j.fy=D.fy!==void 0?H(D.fy):j.cy}$[T]=j}}function x(k,P){P=Object.assign({},P);let L={};if(k.hasAttribute("class")){let T=k.getAttribute("class").split(/\s/).filter(Boolean).map(Y=>Y.trim());for(let Y=0;Y<T.length;Y++)L=Object.assign(L,nt["."+T[Y]])}k.hasAttribute("id")&&(L=Object.assign(L,nt["#"+k.getAttribute("id")]));function V(T,Y,D){D===void 0&&(D=function(j){return j}),k.hasAttribute(T)&&(P[Y]=D(k.getAttribute(T))),L[T]&&(P[Y]=D(L[T])),k.style&&k.style[T]!==""&&(P[Y]=D(k.style[T]))}function ut(T){return Math.max(0,Math.min(1,v(T)))}function mt(T){return Math.max(0,v(T))}return V("fill","fill"),V("fill-opacity","fillOpacity",ut),V("fill-rule","fillRule"),V("opacity","opacity",ut),V("stroke","stroke"),V("stroke-opacity","strokeOpacity",ut),V("stroke-width","strokeWidth",mt),V("stroke-linejoin","strokeLineJoin"),V("stroke-linecap","strokeLineCap"),V("stroke-miterlimit","strokeMiterLimit",mt),V("visibility","visibility"),P}function g(k,P){return k-(P-k)}function m(k,P,L){if(typeof k!="string")throw new TypeError("Invalid input: "+typeof k);let V={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},ut=0,mt=1,T=2,Y=3,D=ut,et=!0,j="",H="",J=[];function I(Qt,te,oe){let vt=new SyntaxError('Unexpected character "'+Qt+'" at index '+te+".");throw vt.partial=oe,vt}function F(){j!==""&&(H===""?J.push(Number(j)):J.push(Number(j)*Math.pow(10,Number(H)))),j="",H=""}let gt,U=k.length;for(let Qt=0;Qt<U;Qt++){if(gt=k[Qt],Array.isArray(P)&&P.includes(J.length%L)&&V.FLAGS.test(gt)){D=mt,j=gt,F();continue}if(D===ut){if(V.WHITESPACE.test(gt))continue;if(V.DIGIT.test(gt)||V.SIGN.test(gt)){D=mt,j=gt;continue}if(V.POINT.test(gt)){D=T,j=gt;continue}V.COMMA.test(gt)&&(et&&I(gt,Qt,J),et=!0)}if(D===mt){if(V.DIGIT.test(gt)){j+=gt;continue}if(V.POINT.test(gt)){j+=gt,D=T;continue}if(V.EXP.test(gt)){D=Y;continue}V.SIGN.test(gt)&&j.length===1&&V.SIGN.test(j[0])&&I(gt,Qt,J)}if(D===T){if(V.DIGIT.test(gt)){j+=gt;continue}if(V.EXP.test(gt)){D=Y;continue}V.POINT.test(gt)&&j[j.length-1]==="."&&I(gt,Qt,J)}if(D===Y){if(V.DIGIT.test(gt)){H+=gt;continue}if(V.SIGN.test(gt)){if(H===""){H+=gt;continue}H.length===1&&V.SIGN.test(H)&&I(gt,Qt,J)}}V.WHITESPACE.test(gt)?(F(),D=ut,et=!1):V.COMMA.test(gt)?(F(),D=ut,et=!0):V.SIGN.test(gt)?(F(),D=mt,j=gt):V.POINT.test(gt)?(F(),D=T,j=gt):I(gt,Qt,J)}return F(),J}let S=["mm","cm","in","pt","pc","px"],w={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function v(k){let P="px";if(typeof k=="string"||k instanceof String)for(let V=0,ut=S.length;V<ut;V++){let mt=S[V];if(k.endsWith(mt)){P=mt,k=k.substring(0,k.length-mt.length);break}}let L;return P==="px"&&n.defaultUnit!=="px"?L=w.in[n.defaultUnit]/n.defaultDPI:(L=w[P][n.defaultUnit],L<0&&(L=w[P].in*n.defaultDPI)),L*parseFloat(k)}function E(k){if(!(k.hasAttribute("transform")||k.nodeName==="use"&&(k.hasAttribute("x")||k.hasAttribute("y"))))return null;let P=A(k);return q.length>0&&P.premultiply(q[q.length-1]),bt.copy(P),q.push(P),P}function A(k){let P=new Yt;if(k.nodeName==="use"&&(k.hasAttribute("x")||k.hasAttribute("y"))){let L=v(k.getAttribute("x")||0),V=v(k.getAttribute("y")||0);P.makeTranslation(L,V)}return k.hasAttribute("transform")&&_(k.getAttribute("transform"),P),P}function _(k,P){let L=Q,V=k.split(")");for(let ut=V.length-1;ut>=0;ut--){let mt=V[ut].trim();if(mt==="")continue;let T=mt.indexOf("("),Y=mt.length;if(T>0&&T<Y){let D=mt.slice(0,T),et=m(mt.slice(T+1));switch(L.identity(),D){case"translate":if(et.length>=1){let j=et[0],H=0;et.length>=2&&(H=et[1]),L.makeTranslation(j,H)}break;case"rotate":if(et.length>=1){let j=0,H=0,J=0;j=et[0]*Math.PI/180,et.length>=3&&(H=et[1],J=et[2]),at.makeTranslation(-H,-J),dt.makeRotation(j),Pt.multiplyMatrices(dt,at),at.makeTranslation(H,J),L.multiplyMatrices(at,Pt)}break;case"scale":if(et.length>=1){let j=et[0],H=j;et.length>=2&&(H=et[1]),L.makeScale(j,H)}break;case"skewX":et.length===1&&L.set(1,Math.tan(et[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":et.length===1&&L.set(1,0,0,Math.tan(et[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":et.length===6&&L.set(et[0],et[2],et[4],et[1],et[3],et[5],0,0,1);break}P.premultiply(L)}}return P}function y(k,P){function L(T){ot.set(T.x,T.y,1).applyMatrix3(P),T.set(ot.x,ot.y)}function V(T){let Y=T.xRadius,D=T.yRadius,et=Math.cos(T.aRotation),j=Math.sin(T.aRotation),H=new B(Y*et,Y*j,0),J=new B(-D*j,D*et,0),I=H.applyMatrix3(P),F=J.applyMatrix3(P),gt=Q.set(I.x,F.x,0,I.y,F.y,0,0,0,1),U=at.copy(gt).invert(),oe=dt.copy(U).transpose().multiply(U).elements,vt=R(oe[0],oe[1],oe[4]),Ee=Math.sqrt(vt.rt1),qt=Math.sqrt(vt.rt2);if(T.xRadius=1/Ee,T.yRadius=1/qt,T.aRotation=Math.atan2(vt.sn,vt.cs),!((T.aEndAngle-T.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let C=at.set(Ee,0,0,0,qt,0,0,0,1),b=dt.set(vt.cs,vt.sn,0,-vt.sn,vt.cs,0,0,0,1),tt=C.multiply(b).multiply(gt),yt=xt=>{let{x:wt,y:Et}=new B(Math.cos(xt),Math.sin(xt),0).applyMatrix3(tt);return Math.atan2(Et,wt)};T.aStartAngle=yt(T.aStartAngle),T.aEndAngle=yt(T.aEndAngle),z(P)&&(T.aClockwise=!T.aClockwise)}}function ut(T){let Y=G(P),D=X(P);T.xRadius*=Y,T.yRadius*=D;let et=Y>Number.EPSILON?Math.atan2(P.elements[1],P.elements[0]):Math.atan2(-P.elements[3],P.elements[4]);T.aRotation+=et,z(P)&&(T.aStartAngle*=-1,T.aEndAngle*=-1,T.aClockwise=!T.aClockwise)}let mt=k.subPaths;for(let T=0,Y=mt.length;T<Y;T++){let et=mt[T].curves;for(let j=0;j<et.length;j++){let H=et[j];H.isLineCurve?(L(H.v1),L(H.v2)):H.isCubicBezierCurve?(L(H.v0),L(H.v1),L(H.v2),L(H.v3)):H.isQuadraticBezierCurve?(L(H.v0),L(H.v1),L(H.v2)):H.isEllipseCurve&&(Bt.set(H.aX,H.aY),L(Bt),H.aX=Bt.x,H.aY=Bt.y,N(P)?V(H):ut(H))}}}function z(k){let P=k.elements;return P[0]*P[4]-P[1]*P[3]<0}function N(k){let P=k.elements,L=P[0]*P[3]+P[1]*P[4];if(L===0)return!1;let V=G(k),ut=X(k);return Math.abs(L/(V*ut))>Number.EPSILON}function G(k){let P=k.elements;return Math.sqrt(P[0]*P[0]+P[1]*P[1])}function X(k){let P=k.elements;return Math.sqrt(P[3]*P[3]+P[4]*P[4])}function Z(k){let P=k.elements,L=P[0]*P[4]-P[1]*P[3];return Math.sqrt(Math.abs(L))}function R(k,P,L){let V,ut,mt,T,Y,D=k+L,et=k-L,j=Math.sqrt(et*et+4*P*P);return D>0?(V=.5*(D+j),Y=1/V,ut=k*Y*L-P*Y*P):D<0?ut=.5*(D-j):(V=.5*j,ut=-.5*j),et>0?mt=et+j:mt=et-j,Math.abs(mt)>2*Math.abs(P)?(Y=-2*P/mt,T=1/Math.sqrt(1+Y*Y),mt=Y*T):Math.abs(P)===0?(mt=1,T=0):(Y=-.5*mt/P,mt=1/Math.sqrt(1+Y*Y),T=Y*mt),et>0&&(Y=mt,mt=-T,T=Y),{rt1:V,rt2:ut,cs:mt,sn:T}}let K=[],nt={},$={},q=[],Q=new Yt,at=new Yt,dt=new Yt,Pt=new Yt,Bt=new ct,ot=new B,bt=new Yt,Nt=new DOMParser().parseFromString(t,"image/svg+xml");return p(Nt),i(Nt.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:K,gradients:$,xml:Nt.documentElement}}static createFillMaterial(t){let n=t.userData.style;if(n.fill===void 0||n.fill==="none")return null;let i=t.color,s=null,r=cg.exec(n.fill);if(r){let o=t.userData.gradients&&t.userData.gradients[r[1]];s=lS(o,t)}let a=new yi({opacity:n.fillOpacity*(n.opacity||1),transparent:!0,side:Yn,depthWrite:!1});return s!==null?a.map=s:a.color=i,a}static createStrokeMaterial(t){let n=t.userData.style;return n.stroke===void 0||n.stroke==="none"?null:(cg.test(n.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new yi({color:new ae().setStyle(n.stroke,Vo),opacity:n.strokeOpacity*(n.opacity||1),transparent:!0,side:Yn,depthWrite:!1}))}static createShapes(t){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),t.toShapes()}static getStrokeStyle(t,n,i,s,r){return t=t!==void 0?t:1,n=n!==void 0?n:"#000",i=i!==void 0?i:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:n,strokeWidth:t,strokeLineJoin:i,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(t,n,i,s){let r=[],a=[],o=[];if(e.pointsToStrokeWithBuffers(t,n,i,s,r,a,o)===0)return null;let l=new nn;return l.setAttribute("position",new xe(r,3)),l.setAttribute("normal",new xe(a,3)),l.setAttribute("uv",new xe(o,2)),l}static pointsToStrokeWithBuffers(t,n,i,s,r,a,o,l){let c=new ct,h=new ct,d=new ct,u=new ct,f=new ct,p=new ct,x=new ct,g=new ct,m=new ct,S=new ct,w=new ct,v=new ct,E=new ct,A=new ct,_=new ct,y=new ct,z=new ct;i=i!==void 0?i:12,s=s!==void 0?s:.001,l=l!==void 0?l:0,t=mt(t);let N=t.length;if(N<2)return 0;let G=t[0].equals(t[N-1]),X,Z=t[0],R,K=n.strokeWidth/2,nt=1/(N-1),$=0,q,Q,at,dt,Pt=!1,Bt=0,ot=l*3,bt=l*2;Nt(t[0],t[1],c).multiplyScalar(K),g.copy(t[0]).sub(c),m.copy(t[0]).add(c),S.copy(g),w.copy(m);for(let T=1;T<N;T++){X=t[T],T===N-1?G?R=t[1]:R=void 0:R=t[T+1];let Y=c;if(Nt(Z,X,Y),d.copy(Y).multiplyScalar(K),v.copy(X).sub(d),E.copy(X).add(d),q=$+nt,Q=!1,R!==void 0){Nt(X,R,h),d.copy(h).multiplyScalar(K),A.copy(X).sub(d),_.copy(X).add(d),at=!0,d.subVectors(R,Z),Y.dot(d)<0&&(at=!1),T===1&&(Pt=at),d.subVectors(R,X),d.normalize();let D=Math.abs(Y.dot(d));if(D>Number.EPSILON){let et=K/D;d.multiplyScalar(-et),u.subVectors(X,Z),f.copy(u).setLength(et).add(d),y.copy(f).negate();let j=f.length(),H=u.length();u.divideScalar(H),p.subVectors(R,X);let J=p.length();if(p.divideScalar(J),u.dot(y)<H&&p.dot(y)<J&&(Q=!0),z.copy(f).add(X),y.add(X),Q){let I=at?m:g,F=(z.x-I.x)*(y.y-I.y)-(z.y-I.y)*(y.x-I.x);(at&&F<0||!at&&F>0)&&y.copy(I)}switch(dt=!1,Q?at?(_.copy(y),E.copy(y)):(A.copy(y),v.copy(y)):P(),n.strokeLineJoin){case"bevel":L(at,Q,q);break;case"round":V(at,Q),at?k(X,v,A,q,0):k(X,_,E,q,1);break;default:let I=K*n.strokeMiterLimit/j;if(I<1)if(n.strokeLineJoin!=="miter-clip"){L(at,Q,q);break}else V(at,Q),at?(p.subVectors(z,v).multiplyScalar(I).add(v),x.subVectors(z,A).multiplyScalar(I).add(A),st(v,q,0),st(p,q,0),st(X,q,.5),st(X,q,.5),st(p,q,0),st(x,q,0),st(X,q,.5),st(x,q,0),st(A,q,0)):(p.subVectors(z,E).multiplyScalar(I).add(E),x.subVectors(z,_).multiplyScalar(I).add(_),st(E,q,1),st(p,q,1),st(X,q,.5),st(X,q,.5),st(p,q,1),st(x,q,1),st(X,q,.5),st(x,q,1),st(_,q,1));else Q?(at?(st(m,$,1),st(g,$,0),st(z,q,0),st(m,$,1),st(z,q,0),st(y,q,1)):(st(m,$,1),st(g,$,0),st(z,q,1),st(g,$,0),st(y,q,0),st(z,q,1)),at?A.copy(z):_.copy(z)):at?(st(v,q,0),st(z,q,0),st(X,q,.5),st(X,q,.5),st(z,q,0),st(A,q,0)):(st(E,q,1),st(z,q,1),st(X,q,.5),st(X,q,.5),st(z,q,1),st(_,q,1)),dt=!0;break}}else P()}else P();!G&&T===N-1&&ut(t[0],S,w,at,!0,$),$=q,Z=X,g.copy(A),m.copy(_)}if(!G)ut(X,v,E,at,!1,q);else if(Q&&r){let T=z,Y=y;Pt!==at&&(T=y,Y=z),at?(dt||Pt)&&(Y.toArray(r,0),Y.toArray(r,9),dt&&T.toArray(r,3)):(dt||!Pt)&&(Y.toArray(r,3),Y.toArray(r,9),dt&&T.toArray(r,0))}if(r){let T=[new ct,new ct,new ct],Y=l*3;for(let D=Y;D<ot;D+=9)T[0].set(r[D],r[D+1]),T[1].set(r[D+3],r[D+4]),T[2].set(r[D+6],r[D+7]),Pi.area(T)<0&&(r[D+3]=T[0].x,r[D+4]=T[0].y)}return Bt;function Nt(T,Y,D){return D.subVectors(Y,T),D.set(-D.y,D.x).normalize()}function st(T,Y,D){r&&(r[ot]=T.x,r[ot+1]=T.y,r[ot+2]=0,a&&(a[ot]=0,a[ot+1]=0,a[ot+2]=1),ot+=3,o&&(o[bt]=Y,o[bt+1]=D,bt+=2)),Bt+=3}function k(T,Y,D,et,j){c.copy(Y).sub(T).normalize(),h.copy(D).sub(T).normalize();let H=Math.PI,J=c.dot(h);Math.abs(J)<1&&(H=Math.abs(Math.acos(J))),H/=i,d.copy(Y);for(let I=0,F=i-1;I<F;I++)u.copy(d).rotateAround(T,H),st(d,et,j),st(u,et,j),st(T,et,.5),d.copy(u);st(d,et,j),st(D,et,j),st(T,et,.5)}function P(){st(m,$,1),st(g,$,0),st(v,q,0),st(m,$,1),st(v,q,0),st(E,q,1)}function L(T,Y,D){Y?T?(st(m,$,1),st(g,$,0),st(v,q,0),st(m,$,1),st(v,q,0),st(y,q,1),st(v,D,0),st(A,D,0),st(y,D,.5)):(st(m,$,1),st(g,$,0),st(E,q,1),st(g,$,0),st(y,q,0),st(E,q,1),st(E,D,1),st(y,D,0),st(_,D,1)):T?(st(v,D,0),st(A,D,0),st(X,D,.5)):(st(E,D,1),st(_,D,0),st(X,D,.5))}function V(T,Y){Y&&(T?(st(m,$,1),st(g,$,0),st(v,q,0),st(m,$,1),st(v,q,0),st(y,q,1),st(v,$,0),st(X,q,.5),st(y,q,1),st(X,q,.5),st(A,$,0),st(y,q,1)):(st(m,$,1),st(g,$,0),st(E,q,1),st(g,$,0),st(y,q,0),st(E,q,1),st(E,$,1),st(y,q,0),st(X,q,.5),st(X,q,.5),st(y,q,0),st(_,$,1)))}function ut(T,Y,D,et,j,H){switch(n.strokeLineCap){case"round":j?k(T,D,Y,H,.5):k(T,Y,D,H,.5);break;case"square":if(j)c.subVectors(Y,T),h.set(c.y,-c.x),d.addVectors(c,h).add(T),u.subVectors(h,c).add(T),et?(d.toArray(r,3),u.toArray(r,0),u.toArray(r,9)):(d.toArray(r,3),o[7]===1?u.toArray(r,9):d.toArray(r,9),u.toArray(r,0));else{c.subVectors(D,T),h.set(c.y,-c.x),d.addVectors(c,h).add(T),u.subVectors(h,c).add(T);let J=r.length;et?(d.toArray(r,J-3),u.toArray(r,J-6),u.toArray(r,J-12)):(u.toArray(r,J-6),d.toArray(r,J-3),u.toArray(r,J-12))}break;default:break}}function mt(T){let Y=!1;for(let et=1,j=T.length-1;et<j;et++)if(T[et].distanceTo(T[et+1])<s){Y=!0;break}if(!Y)return T;let D=[];D.push(T[0]);for(let et=1,j=T.length-1;et<j;et++)T[et].distanceTo(T[et+1])>=s&&D.push(T[et]);return D.push(T[T.length-1]),D}}},cg=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function lS(e,t,n=256){if(!e||!Array.isArray(e.stops)||e.stops.length===0)return null;let i=t.userData.transform,s=e.gradientUnits==="objectBoundingBox",r=null;if(s&&(r=cS(t,i),r===null))return null;function a(d,u,f){f.set(d,u,1),e.gradientTransform&&f.applyMatrix3(e.gradientTransform),s&&f.set(r.minX+f.x*r.width,r.minY+f.y*r.height,1),i&&f.applyMatrix3(i)}let o=document.createElement("canvas"),l;if(e.type==="linearGradient"){o.width=n,o.height=1;let d=o.getContext("2d"),u=d.createLinearGradient(0,0,n,0);hg(u,e.stops),d.fillStyle=u,d.fillRect(0,0,n,1);let f=new B,p=new B;a(e.x1,e.y1,f),a(e.x2,e.y2,p);let x=p.x-f.x,g=p.y-f.y,m=x*x+g*g||1e-20,S=x/m,w=g/m,v=-(S*f.x+w*f.y);l=new Yt().set(S,w,v,0,0,.5,0,0,1)}else{let d=e.cx,u=e.cy,f=e.fx,p=e.fy,x=e.r;if(e.gradientTransform){let y=new B;y.set(d,u,1).applyMatrix3(e.gradientTransform),d=y.x,u=y.y,y.set(f,p,1).applyMatrix3(e.gradientTransform),f=y.x,p=y.y}if(s&&(d=r.minX+d*r.width,u=r.minY+u*r.height,f=r.minX+f*r.width,p=r.minY+p*r.height,x=x*Math.sqrt((r.width*r.width+r.height*r.height)/2)),x<=0)return null;o.width=n,o.height=n;let g=o.getContext("2d"),m=d-x,S=u-x,w=2*x,v=n/w;g.setTransform(v,0,0,v,-m*v,-S*v);let E=g.createRadialGradient(f,p,0,d,u,x);hg(E,e.stops),g.fillStyle=E,g.fillRect(m,S,w,w);let A=i?i.clone().invert():new Yt;l=new Yt().set(1/w,0,-m/w,0,1/w,-S/w,0,0,1).multiply(A)}let c=new fo(o);c.colorSpace=Vo,c.flipY=!1,c.matrixAutoUpdate=!1,c.matrix=l;let h=e.spreadMethod==="reflect"?Kr:e.spreadMethod==="repeat"?Zr:si;return c.wrapS=h,c.wrapT=h,c}function cS(e,t){let n=t?t.clone().invert():null,i=new ct,s=new aa;for(let r of e.subPaths)for(let a of r.getPoints())i.copy(a),n&&i.applyMatrix3(n),s.expandByPoint(i);return s.isEmpty()?null:{minX:s.min.x,minY:s.min.y,width:s.max.x-s.min.x,height:s.max.y-s.min.y}}function hg(e,t){let n=new ae;for(let i of t){let s=i.color;if(i.opacity<1){n.setStyle(i.color,Vo);let r=/rgb\(([^)]+)\)/.exec(n.getStyle(Vo));r&&(s=`rgba(${r[1]},${i.opacity})`)}e.addColorStop(Math.max(0,Math.min(1,i.offset)),s)}}var tf={A:{vb:[14.32,28.64],body:["M4.01,24.53l-1.19,3.8c-.06.18-.22.3-.41.3H.43c-.29,0-.49-.28-.41-.55L5.13,11.64c.06-.18.22-.3.41-.3h3.02c.18,0,.35.12.4.29l5.33,16.45c.09.27-.12.56-.4.56h-2.19c-.18,0-.35-.12-.4-.29l-1.23-3.81c-.06-.18-.22-.29-.4-.29h-5.25c-.19,0-.35.12-.41.3ZM8.72,21.54c.29,0,.49-.28.4-.56-1.11-3.61-1.8-5.81-2.17-7.22h-.02c-.36,1.54-1.1,4.1-2.02,7.22-.08.27.12.55.41.55h3.4Z"],bail:{top:[7.16,0],bottom:[7.16,11.34],width:1.98}},B:{vb:[15.27,28.09],body:["M3.21,11.22c0-.23.19-.43.43-.43h6.1c3.6,0,5.06,2.1,5.06,4.4,0,1.59-.63,2.73-1.45,3.37-.24.19-.23.54.03.71.93.6,1.9,1.77,1.9,3.66,0,3.07-2.16,5.15-5.33,5.15H3.63c-.23,0-.43-.19-.43-.43V11.22ZM9.35,17.75c1.82,0,2.54-.85,2.54-2.22s-.9-2.17-2.39-2.17h-3c-.23,0-.43.19-.43.43v3.55c0,.23.19.43.43.43h2.84ZM6.09,25.12c0,.23.19.43.43.43h2.88c1.87,0,2.88-.9,2.88-2.67,0-1.55-.92-2.57-3.04-2.57h-2.73c-.23,0-.43.19-.43.43v4.4Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},C:{vb:[13.62,29.13],body:["M13.16,23.74c.28,0,.49.26.42.53-.77,2.85-2.86,4.87-6.4,4.87-4.84,0-7.18-3.87-7.18-8.8s2.39-8.97,7.32-8.97c3.73,0,5.72,2.28,6.3,4.97.06.26-.16.5-.42.5h-2.1c-.19,0-.35-.12-.4-.3-.45-1.4-1.41-2.57-3.49-2.57-2.99,0-4.19,3-4.19,6.27,0,3.07,1.08,6.32,4.28,6.32,2.1,0,2.95-1.37,3.39-2.54.06-.17.22-.28.4-.28h2.08Z"],bail:{top:[6.81,0],bottom:[6.81,11.34],width:1.98}},D:{vb:[16.59,28.09],body:["M3.18,11.22c0-.23.19-.43.43-.43h5.54c4.48,0,7.45,3.32,7.45,8.45s-2.88,8.85-7.56,8.85H3.6c-.23,0-.43-.19-.43-.43V11.22ZM6.1,25.02c0,.23.19.43.43.43h2.37c3.22,0,4.68-2.62,4.68-6.17,0-3.02-1.37-5.82-4.68-5.82h-2.37c-.23,0-.43.19-.43.43v11.15Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},E:{vb:[14.36,28.09],body:["M13.24,20.42h-6.69c-.23,0-.43.19-.43.43v4.15c0,.23.19.43.43.43h7.39c.26,0,.46.23.42.48l-.25,1.82c-.03.21-.21.37-.42.37H3.69c-.23,0-.43-.19-.43-.43V11.22c0-.23.19-.43.43-.43h9.88c.23,0,.43.19.43.43v1.85c0,.23-.19.43-.43.43h-7.03c-.23,0-.43.19-.43.43v3.4c0,.23.19.43.43.43h6.69c.23,0,.43.19.43.43v1.82c0,.23-.19.43-.43.43Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},F:{vb:[14.24,28.09],body:["M4.08,10.8h9.73c.23,0,.43.19.43.43v1.85c0,.23-.19.43-.43.43h-6.87c-.23,0-.43.19-.43.43v3.85c0,.23.19.43.43.43h6.37c.23,0,.43.19.43.43v1.85c0,.23-.19.43-.43.43h-6.37c-.23,0-.43.19-.43.43v6.35c0,.23-.19.43-.43.43h-2.01c-.23,0-.43-.19-.43-.43V11.22c0-.23.19-.43.43-.43Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},G:{vb:[14.02,29.16],body:["M13.6,28.88h-1.39c-.2,0-.38-.14-.42-.34-.08-.43-.14-.96-.18-1.59-.79,1.27-2.25,2.2-4.64,2.2-4.5,0-6.98-3.8-6.98-8.72,0-5.17,2.66-9.1,7.5-9.1,3.65,0,5.92,2.14,6.51,4.89.06.26-.16.5-.42.5h-2.09c-.18,0-.34-.12-.4-.29-.45-1.31-1.44-2.51-3.64-2.51-3.33,0-4.43,3.05-4.43,6.35s1.19,6.25,4.41,6.25,3.74-2.35,3.74-4.35v-.17h-3.31c-.23,0-.43-.19-.43-.43v-1.82c0-.23.19-.43.43-.43h5.74c.23,0,.43.19.43.43v8.7c0,.23-.19.43-.43.43Z"],bail:{top:[7.01,0],bottom:[7.01,11.34],width:1.98}},H:{vb:[15.62,28.09],body:["M3.3,10.8h2.08c.23,0,.43.19.43.43v6.07c0,.23.19.43.43.43h6.06c.23,0,.43-.19.43-.43v-6.07c0-.23.19-.43.43-.43h2.05c.23,0,.43.19.43.43v16.45c0,.23-.19.43-.43.43h-2.05c-.23,0-.43-.19-.43-.43v-6.85c0-.23-.19-.43-.43-.43h-6.06c-.23,0-.43.19-.43.43v6.85c0,.23-.19.43-.43.43h-2.08c-.23,0-.43-.19-.43-.43V11.22c0-.23.19-.43.43-.43Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},I:{vb:[6.14,28.68],body:["M4.53,11.81v16.45c0,.23-.19.43-.43.43h-2.08c-.23,0-.43-.19-.43-.43V11.81c0-.23.19-.43.43-.43h2.08c.23,0,.43.19.43.43Z","M0,11.38L6.14,11.38L6.14,14.31L0,14.31Z","M0,25.75L6.14,25.75L6.14,28.68L0,28.68Z"],bail:{top:[2.92,0],bottom:[2.92,11.34],width:1.98}},J:{vb:[11.05,28.64],body:["M8.47,11.35h2.15c.24,0,.43.19.43.43v10.87c0,3.32-2.55,5.99-5.78,5.99-2.12,0-4.13-.94-5.2-2.51-.12-.18-.06-.4.05-.58l1.32-1.35c.24-.24.5-.16.76.1.78.73,1.7,1.22,2.73,1.22,1.72,0,3.13-1.39,3.13-3.08v-10.67c0-.24.19-.43.41-.43Z"],bail:{top:[9.46,0],bottom:[9.46,11.34],width:1.98}},K:{vb:[15.54,28.12],body:["M6.13,27.69v-4.56c0-.1.03-.19.09-.27l1.52-1.87c.19-.23.55-.2.7.06l3.95,6.86c.08.13.22.21.37.21h2.34c.33,0,.53-.35.37-.64l-5.26-9.12c-.09-.15-.07-.34.04-.48l5.19-6.41c.22-.28.03-.69-.33-.69h-2.61c-.13,0-.25.06-.33.16l-5.29,6.54c-.25.31-.76.13-.76-.27v-6c0-.23-.19-.43-.43-.43h-2.03c-.23,0-.43.19-.43.43v16.49c0,.23.19.43.43.43h2.03c.23,0,.43-.19.43-.43Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},L:{vb:[13.75,28.09],body:["M13.73,25.77s0-.05-.01-.07c-.01-.03-.03-.06-.05-.09-.01-.02-.02-.04-.04-.06-.03-.03-.06-.05-.09-.07-.02-.01-.03-.02-.05-.03-.05-.02-.11-.04-.17-.04h-6.97c-.23,0-.43-.19-.43-.43v-13.77c0-.23-.19-.43-.43-.43h-2.08c-.23,0-.43.19-.43.43v16.45c0,.23.19.43.43.43h9.9c.23,0,.43-.19.43-.43v-1.82s-.01-.05-.01-.07Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},M:{vb:[18.32,28.1],body:["M17.9,10.81h-1.61c-.15,0-.3.08-.37.22l-4.88,8.84c-.11.2-.39.2-.5,0l-4.88-8.84c-.07-.14-.22-.22-.37-.22h-1.61c-.23,0-.43.19-.43.43v16.44c0,.23.19.43.43.43h2.07c.23,0,.43-.19.43-.43v-9.12c0-.15.2-.2.27-.07l3.63,6.59c.07.14.22.22.37.22h.69c.15,0,.3-.08.37-.22l3.63-6.59c.07-.13.27-.08.27.07v9.12c0,.23.19.43.43.43h2.07c.23,0,.43-.19.43-.43V11.24c0-.23-.19-.43-.43-.43Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},N:{vb:[15.48,28.1],body:["M3.03,11.24v16.44c0,.23.19.43.43.43h2.16c.23,0,.43-.19.43-.43v-10.46c0-.14.19-.2.26-.07l6.35,10.74c.08.13.22.21.37.21h2.04c.23,0,.43-.19.43-.43V11.24c0-.23-.19-.43-.43-.43h-2.2c-.23,0-.43.19-.43.43v9.54c0,.14-.19.2-.26.07l-5.86-9.83c-.08-.13-.22-.21-.37-.21h-2.49c-.23,0-.43.19-.43.43Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},O:{vb:[14.88,29.13],body:["M14.88,20.16c0,4.8-2.54,8.97-7.54,8.97S0,25.19,0,20.24s2.75-8.9,7.54-8.9c4.5,0,7.34,3.6,7.34,8.82ZM3.02,20.16c0,3.5,1.46,6.3,4.43,6.3,3.2,0,4.39-2.95,4.39-6.25s-1.35-6.2-4.43-6.2-4.39,2.67-4.39,6.15Z"],bail:{top:[7.44,0],bottom:[7.44,11.34],width:1.98}},P:{vb:[14.9,28.09],body:["M3.25,11.22c0-.23.19-.43.43-.43h5.83c3.22,0,5.4,2,5.4,5.25,0,3.62-2.43,5.37-5.49,5.37h-2.82c-.23,0-.43.19-.43.43v5.82c0,.23-.19.43-.43.43h-2.08c-.23,0-.43-.19-.43-.43V11.22ZM6.17,18.37c0,.23.19.43.43.43h2.5c1.76,0,2.86-.82,2.86-2.67s-1.21-2.7-2.77-2.7h-2.59c-.23,0-.43.19-.43.43v4.52Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},Q:{vb:[15.29,29.13],body:["M15.13,26.79l-1.54-1.29c.85-1.51,1.28-3.37,1.28-5.34,0-5.22-2.84-8.82-7.34-8.82-4.79,0-7.54,3.9-7.54,8.9s2.54,8.9,7.34,8.9c1.76,0,3.21-.53,4.36-1.41l1.56,1.31c.18.15.45.13.6-.05l1.33-1.59c.15-.18.13-.45-.05-.6ZM7.45,26.46c-2.97,0-4.43-2.8-4.43-6.3s1.33-6.15,4.39-6.15,4.43,2.77,4.43,6.2c0,1.22-.16,2.38-.53,3.37l-.89-.74c-.18-.15-.45-.13-.6.05l-1.33,1.59c-.15.18-.13.45.05.6l.99.83c-.57.35-1.26.55-2.08.55Z"],bail:{top:[7.64,0],bottom:[7.64,11.34],width:1.98}},R:{vb:[15.86,28.37],body:["M3.16,11.22c0-.24.19-.43.43-.43h5.13c3.43,0,6.07,1.27,6.07,5.15s-2.64,5.43-6.07,5.43h-2.21c-.24,0-.43.19-.43.43v6.15c0,.24-.19.43-.43.43h-2.07c-.24,0-.43-.19-.43-.43V11.22ZM8.42,18.91c2.26,0,3.49-.99,3.49-2.96s-1.23-2.69-3.49-2.69h-1.9c-.24,0-.43.19-.43.43v4.8c0,.24.19.43.43.43h1.9ZM9.14,20.33l1.46-1.27c.21-.18.6.02.73.26l4.48,8.21c.15.28-.05.63-.37.63h-2.31c-.16,0-.3-.09-.38-.23l-3.7-7.08c-.09-.18-.05-.39.1-.52Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},S:{vb:[11.8,29.48],body:["M.1,26.6l1.16-1.44c.16-.2.46-.22.65-.04,1.14,1.01,2.58,1.67,3.98,1.67,1.87,0,2.9-.89,2.9-2.26,0-1.44-1.07-1.9-2.58-2.57l-2.27-1.04c-1.64-.72-3.36-2.08-3.36-4.64,0-2.79,2.34-4.93,5.58-4.93,1.81,0,3.56.73,4.84,1.95.16.16.18.42.04.6l-.99,1.29c-.15.2-.44.22-.64.07-.96-.76-1.99-1.2-3.25-1.2-1.58,0-2.6.78-2.6,2.06,0,1.38,1.27,1.88,2.64,2.48l2.24.99c1.98.87,3.36,2.18,3.36,4.72,0,2.84-2.24,5.2-5.97,5.2-2.11,0-4.15-.82-5.7-2.27-.17-.16-.18-.43-.04-.61Z"],bail:{top:[5.9,0],bottom:[5.9,11.34],width:1.98}},T:{vb:[12.56,28.88],body:["M4.39,14.29H.43c-.23,0-.43-.19-.43-.43v-1.85c0-.23.19-.43.43-.43h11.71c.23,0,.43.19.43.43v1.85c0,.23-.19.43-.43.43h-3.97c-.23,0-.43.19-.43.43v13.75c0,.23-.19.43-.43.43h-2.08c-.23,0-.43-.19-.43-.43v-13.75c0-.23-.19-.43-.43-.43Z"],bail:{top:[6.28,0],bottom:[6.28,11.34],width:1.98}},U:{vb:[15.98,28.32],body:["M5.69,10.8c.23,0,.43.19.43.43v9.92c0,3.57,1.71,4.6,3.49,4.6,2.07,0,3.44-1.17,3.44-4.6v-9.92c0-.23.19-.43.43-.43h2.08c.23,0,.43.19.43.43v9.75c0,5.82-3.02,7.35-6.41,7.35s-6.37-1.62-6.37-7.25v-9.85c0-.23.19-.43.43-.43h2.08Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},V:{vb:[16.39,28.25],body:["M11.57,27.95l4.8-16.54c.08-.27-.13-.54-.41-.54h-2.11c-.19,0-.36.12-.41.31l-3.35,11.54c-.12.41-.7.41-.82,0l-3.35-11.54c-.05-.18-.22-.31-.41-.31h-2.11c-.28,0-.49.27-.41.54l4.8,16.54c.05.18.22.31.41.31h2.96c.19,0,.36-.12.41-.31Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},W:{vb:[19.86,28.4],body:["M19.47,11.11h-1.94c-.19,0-.36.15-.39.35l-1.55,9.59c-.02.15-.22.16-.26.01l-1.73-6.97-.66-2.68c-.05-.19-.2-.32-.38-.32h-1.83c-.18,0-.34.13-.38.32l-2.39,9.64c-.04.15-.23.14-.26-.01l-1.55-9.59c-.03-.2-.2-.35-.39-.35h-1.94c-.25,0-.43.24-.39.5l2.66,16.42c.03.2.2.35.39.35l2.15.02c.18,0,.34-.13.38-.31l2.51-10.13c.03-.14.22-.14.26,0l2.51,10.12c.05.19.2.32.38.32h2.16c.19,0,.36-.15.39-.35l2.65-16.44c.04-.26-.14-.5-.39-.5Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},X:{vb:[17.03,28.04],body:["M4.29,28.04h2.43c.16,0,.3-.08.38-.21l2.93-4.89c.17-.28.59-.28.76,0l2.93,4.89c.08.13.22.21.38.21h2.43c.34,0,.55-.36.38-.64l-4.65-7.76c-.08-.13-.08-.3,0-.43l4.69-7.82c.17-.28-.04-.64-.38-.64h-2.43c-.16,0-.3.08-.38.21l-2.97,4.95c-.17.28-.59.28-.76,0l-2.97-4.95c-.08-.13-.22-.21-.38-.21h-2.43c-.34,0-.55.36-.38.64l4.69,7.82c.08.13.08.3,0,.43l-4.65,7.76c-.17.28.04.64.38.64Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},Y:{vb:[16.88,28.12],body:["M13.62,10.98l-3.33,4.71c-.17.24-.52.24-.69,0l-3.33-4.71c-.08-.11-.21-.18-.35-.18h-2.49c-.34,0-.55.39-.35.67l5.34,7.55c.05.07.08.16.08.25v8.43c0,.23.19.43.43.43h2.03c.23,0,.43-.19.43-.43v-8.43c0-.09.03-.17.08-.25l5.34-7.55c.2-.28,0-.67-.35-.67h-2.49c-.14,0-.27.07-.35.18Z"],bail:{top:[.66,.08],bottom:[4.54,10.73],width:1.98}},Z:{vb:[12.45,28.88],body:["M12.03,25.92h-7.35c-.36,0-.56-.41-.34-.69l8.02-10.1c.06-.08.09-.17.09-.26v-2.85c0-.23-.19-.43-.43-.43H.43c-.24,0-.43.19-.43.43v2.11c0,.23.19.43.43.43h7.71c.36,0,.56.41.34.69L.09,25.81c-.06.08-.09.17-.09.26v2.39c0,.23.19.43.43.43h1.02s10.58,0,10.58,0c.24,0,.43-.19.43-.43v-2.11c0-.23-.19-.43-.43-.43Z"],bail:{top:[6.23,0],bottom:[6.23,11.34],width:1.98}}};var dg={yellow:[.98,.74,.4],champagne:[.93,.83,.7],rose:[.97,.69,.58]};function rf(e,t=.2){let[n,i,s]=dg[e];return new To({color:new ae().setRGB(n,i,s,ss),metalness:1,roughness:t,envMapIntensity:1})}function af(e,t){let[n,i,s]=dg[t];e.color.setRGB(n,i,s,ss)}var ug={"round-white":{shape:"round",w:3.8,h:3.8,color:[1,1,1],white:!0},"princess-white":{shape:"princess",w:4.4,h:4.4,color:[1,1,1],white:!0},"trillion-olive":{shape:"trillion",w:4.8,h:4.4,color:[.3,.33,.17],white:!1},"oval-olive":{shape:"oval",w:3.9,h:5,color:[.2,.27,.09],white:!1},"princess-navy":{shape:"emerald",w:4.6,h:4.6,color:[.03,.08,.2],white:!1},"baguette-navy":{shape:"baguette",w:2.4,h:5.2,color:[.03,.07,.19],white:!1}};function nf(e,t,n,i,s=0){let r=t/2,a=n/2;if(e==="round"||e==="oval")return Array.from({length:i},(h,d)=>{let u=(d+s)/i*Math.PI*2+Math.PI/2;return new ct(Math.cos(u)*r,Math.sin(u)*a)});let o;if(e==="princess")o=[new ct(0,a),new ct(-r,0),new ct(0,-a),new ct(r,0)];else if(e==="emerald")o=[[0,1],[-1,0],[0,-1],[1,0]].flatMap(([d,u],f,p)=>{let x=new ct(d*r,u*a),g=new ct(p[(f+3)%4][0]*r,p[(f+3)%4][1]*a),m=new ct(p[(f+1)%4][0]*r,p[(f+1)%4][1]*a);return[x.clone().lerp(g,.14),x.clone().lerp(m,.14)]});else if(e==="baguette")o=[new ct(-r,a),new ct(-r,-a),new ct(r,-a),new ct(r,a)];else{let h=[new ct(0,-a),new ct(r,a*.78),new ct(-r,a*.78)];o=[];for(let d=0;d<3;d++){let u=h[d],f=h[(d+1)%3],p=u.clone().add(f).multiplyScalar(.5),x=p.clone().normalize().multiplyScalar(.12*t);for(let g=0;g<8;g++){let m=g/8;o.push(u.clone().lerp(f,m).add(x.clone().multiplyScalar(4*m*(1-m))))}}}let l=[0];for(let h=0;h<o.length;h++)l.push(l[h]+o[h].distanceTo(o[(h+1)%o.length]));let c=l[o.length];return Array.from({length:i},(h,d)=>{let u=(d+s)/i*c,f=0;for(;l[f+1]<u;)f++;return o[f].clone().lerp(o[(f+1)%o.length],(u-l[f])/(l[f+1]-l[f]))})}function hS(e,t,n){let i=e==="emerald"||e==="baguette",s=e==="round"||e==="oval"?16:e==="trillion"?18:i?24:16,r=Math.min(t,n),a=r*(i?.13:.16),o=r*(i?.38:.43),l=i?[[.62,a,0],[.82,a*.6,0],[1,0,0],[1,-.08,0],[.72,-o*.4,0],[.42,-o*.75,0],[.06,-o,0]]:[[.56,a,0],[.8,a*.55,.5],[1,0,0],[1,-.06,0],[.55,-o*.55,.5],[.02,-o,0]],c=l.map(([x,g,m])=>nf(e,t*x,n*x,s,m).map(S=>new B(S.x,S.y,g))),h=[],d=(x,g,m)=>h.push(x.x,x.y,x.z,g.x,g.y,g.z,m.x,m.y,m.z),u=c[0],f=new B(0,0,l[0][1]);for(let x=0;x<s;x++)d(f,u[x],u[(x+1)%s]);for(let x=0;x<c.length-1;x++){let g=c[x],m=c[x+1];for(let S=0;S<s;S++){let w=g[S],v=g[(S+1)%s],E=m[S],A=m[(S+1)%s];d(w,E,A),d(w,A,v)}}let p=new nn;return p.setAttribute("position",new xe(h,3)),p.computeVertexNormals(),p}function uS(e,t,n){return new Dn({uniforms:{envMap:{value:e},gemColor:{value:new ae().setRGB(t[0],t[1],t[2],ss)},ior:{value:n?2.42:1.72},dispersion:{value:n?.045:.012},brightness:{value:n?1.15:1.6},exposure:{value:1}},vertexShader:`
      varying vec3 vWorld;
      varying vec3 vUp;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        vUp = normalize(mat3(modelMatrix) * vec3(0.0, 0.0, 1.0));
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      uniform samplerCube envMap;
      uniform vec3 gemColor;
      uniform float ior;
      uniform float dispersion;
      uniform float brightness;
      uniform float exposure;
      varying vec3 vWorld;
      varying vec3 vUp;
      vec3 env(vec3 d) { return textureCube(envMap, vec3(-d.x, d.y, d.z)).rgb; }
      // \uD30C\uBE4C\uB9AC\uC628\uC5D0\uC11C \uD55C \uBC88 \uBC18\uC0AC\uB3FC \uC55E\uC73C\uB85C \uB3CC\uC544\uC624\uB294 \uBE5B \u2014 \uAD74\uC808 \uBC29\uD5A5\uC744 \uBCF4\uC11D \uCD95 \uAE30\uC900\uC73C\uB85C \uB4A4\uC9D1\uB294\uB2E4
      vec3 inner(vec3 V, vec3 N, float eta) {
        vec3 T = refract(V, N, eta);
        if (dot(T, T) < 1e-4) T = reflect(V, N);
        vec3 back = reflect(T, normalize(vUp + N * 0.35));
        return env(back);
      }
      void main() {
        vec3 N = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
        vec3 V = normalize(vWorld - cameraPosition);
        if (dot(N, V) > 0.0) N = -N;
        float cosT = clamp(dot(-V, N), 0.0, 1.0);
        float f0 = pow((ior - 1.0) / (ior + 1.0), 2.0);
        float F = f0 + (1.0 - f0) * pow(1.0 - cosT, 5.0);
        vec3 refl = env(reflect(V, N));
        vec3 body = vec3(
          inner(V, N, 1.0 / (ior - dispersion)).r,
          inner(V, N, 1.0 / ior).g,
          inner(V, N, 1.0 / (ior + dispersion)).b
        );
        // \uCEEC\uB7EC \uC2A4\uD1A4\uC740 \uB450\uAED8\uB9CC\uD07C \uC0C9\uC774 \uC9D9\uC5B4\uC9C4\uB2E4 (\uAC00\uC7A5\uC790\uB9AC\uAC00 \uB354 \uC9D9\uC74C)
        vec3 tint = pow(gemColor, vec3(1.0 + (1.0 - cosT) * 1.2));
        vec3 col = body * tint * brightness * (1.0 - F) + refl * F;
        gl_FragColor = vec4(col * exposure, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function fg(e,t,n,i){let s=t.clone().sub(e),r=s.length(),a=n/2;s.normalize();let o=Math.max(.2,i/2-a),l=Math.max(.01,r-2*o-n),c=[],h=10,d=a+o;for(let p=0;p<h;p++){let x=-Math.PI/2+p/h*Math.PI;c.push(new B(d+l+Math.cos(x)*o,0,Math.sin(x)*o))}for(let p=0;p<h;p++){let x=Math.PI/2+p/h*Math.PI;c.push(new B(d+Math.cos(x)*o,0,Math.sin(x)*o))}let u=new ra(new sr(c,!0,"centripetal"),40,a,8,!0),f=new Me().makeBasis(new B(s.x,s.y,0),new B(-s.y,s.x,0),new B(0,0,1)).setPosition(e.x,e.y,0);return u.applyMatrix4(f),u}function dS(e,t,n){let i=e.distanceTo(t),s=new ir(n,n*.85,i,8,1,!0),r=new ai().setFromUnitVectors(new B(0,1,0),t.clone().sub(e).normalize());return s.applyQuaternion(r),s.translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2),s}function pg(e,t,n){let i=ug[e]??ug["round-white"],{shape:s,w:r,h:a}=i,o=new Hn,l=new We(hS(s,r,a),uS(n,i.color,i.white)),c=Math.min(r,a),h=c*.16,d=c*.43,u=[],f=nf(s,r,a,64),p=Math.max(...f.map(_=>_.y)),x=[];s==="round"||s==="oval"?x=[45,135,225,315].map(_=>{let y=_*Math.PI/180;return new ct(Math.cos(y)*r/2,Math.sin(y)*a/2)}):s==="princess"||s==="emerald"?x=[new ct(0,a/2),new ct(-r/2,0),new ct(0,-a/2),new ct(r/2,0)]:s==="trillion"&&(x=[new ct(0,-a/2),new ct(r/2,a*.39),new ct(-r/2,a*.39)]);let g=.27;for(let _ of x){let y=_.clone().multiplyScalar(1+g/_.length()),z=new B(y.x,y.y,h*.55),N=new B(y.x*.35,y.y*.35,-d*.85);u.push(dS(N,z,g));let G=new or(g*1.15,10,8);G.translate(z.x,z.y,z.z),u.push(G)}if(s==="baguette")for(let _ of[1,-1]){let y=new Ns(r+.5,.55,h+d*.7);y.translate(0,_*(a/2+.1),(h-d*.7)/2),u.push(y)}let m=nf(s,r*.62,a*.62,32).map(_=>new B(_.x,_.y,-d*.55));u.push(new ra(new sr(m,!0),48,.18,6,!0));let S=Math.max(5.2,a*1.2),w=new ct(0,p-.25),v=new ct(0,p-.25+S);u.push(fg(w,v,.85,2.3));let E=new We(Qd(u.map(_=>_.index?_.toNonIndexed():_).map(sf)),t);o.add(l,E);let A=v.y-.85-.5;return l.position.y=E.position.y=-A,{group:o,halfThickness:(h+d)/2+.2,length:A+a/2,width:r}}function sf(e){for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&e.deleteAttribute(t);return e.attributes.normal||e.computeVertexNormals(),e}var fS=.405,ef=.85,pS=new Ho;function mg(e,t){let n=tf[e]??tf.A,i=fS,s=n.body.flatMap(m=>Ho.createShapes(pS.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${m}"/></svg>`).paths[0])),r=new Ao(s,{depth:ef/i-.5,bevelEnabled:!0,bevelThickness:.25,bevelSize:.17,bevelSegments:3,curveSegments:10});r.translate(0,0,-(ef/i-.5)/2),r.scale(i,-i,i),mS(r);let a=new ct(n.bail.top[0]*i,-n.bail.top[1]*i),o=new ct(n.bail.bottom[0]*i,-n.bail.bottom[1]*i),l=n.bail.width*i,c=fg(o,a,l,2.1),h=Qd([sf(r.index?r.toNonIndexed():r),sf(c.toNonIndexed())]),d=a.clone().sub(o).normalize(),u=a.clone().sub(d.clone().multiplyScalar(l+.55));h.translate(-u.x,-u.y,0),r.computeBoundingBox();let f=r.boundingBox.getCenter(new B).sub(new B(u.x,u.y,0)),p=-Math.PI/2-Math.atan2(f.y,f.x);h.rotateZ(p),h.computeBoundingBox();let x=h.boundingBox,g=new Hn;return g.add(new We(h,t)),{group:g,halfThickness:ef/2+.15,length:-x.min.y,width:x.max.x-x.min.x}}function mS(e){if(e.index){let t=e.index.array;for(let n=0;n<t.length;n+=3){let i=t[n+1];t[n+1]=t[n+2],t[n+2]=i}}else{let t=e.attributes.position.array;for(let n=0;n<t.length;n+=9)for(let i=0;i<3;i++){let s=t[n+3+i];t[n+3+i]=t[n+6+i],t[n+6+i]=s}}e.computeVertexNormals()}function gg(e){if(e==="box"){let n=new sa(.4,.1,4,4);return n.rotateZ(Math.PI/4),{geometry:n,pitch:.52,thickness:1}}let t=new sa(.42,.13,6,14);return t.scale(1.35,1,1),{geometry:t,pitch:.98,thickness:1.1}}var gh=2.2,gS=3.6;function _S(){let e=new ta,t=new or(10,32,16),n=[],i=t.attributes.position;for(let r=0;r<i.count;r++){let a=i.getY(r)/10,o=a>0?.42+a*.5:.42+a*.32;n.push(o*1.02,o*.97,o*.9)}t.setAttribute("color",new xe(n,3)),e.add(new We(t,new yi({side:_n,vertexColors:!0})));let s=(r,a,o,l,c,h)=>{let d=new We(new ar(r,a),new yi({color:new ae(h,h*.98,h*.94)}));d.position.set(o,l,c),d.lookAt(0,0,0),e.add(d)};return s(6,4,0,8,1,3.2),s(1.2,7,-7,1.5,4,5),s(1.2,7,7,1.5,3,4),s(4,1,0,4,-7,4),s(.6,.6,2,3,8,14),s(.5,.5,-3,5,6,12),e}function xS(){return new Dn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{radii:{value:[27,20]},loop:{value:[0,0,29,22]},z0:{value:0},charms:{value:Array.from({length:5},()=>new B)},charmCount:{value:0},strength:{value:1}},vertexShader:`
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
      }`})}var of=class{constructor(){this.v=new B(0,-1,0);this.vel=new B;this.init=!1}step(t,n){return this.init?(this.vel.addScaledVector(t.clone().sub(this.v),90*n).multiplyScalar(Math.max(0,1-11*n)),this.v.addScaledVector(this.vel,n).normalize(),this.v):(this.v.copy(t),this.init=!0,this.v)}},_h=class{constructor(t){this.scene=new ta;this.camera=new Rn(40,1,.01,10);this.wrist=new Hn;this.local=new Hn;this.chainMesh=null;this.chainPitch=1;this.charms=[];this.videoTex=null;this.selection=null;this.loopKey="";this.charmAngle=-Math.PI/2;this.charmAngleVel=0;this.charmPlaced=!1;this.renderer=new fh({canvas:t,antialias:!0,alpha:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=fn,this.renderer.toneMapping=Po,this.renderer.toneMappingExposure=1,this.renderer.setClearColor(0,0);let n=_S(),i=new fa(this.renderer);this.scene.environment=i.fromScene(n,.015).texture,i.dispose(),this.gemEnv=new pr(256,{type:Kn}),new Os(.1,50,this.gemEnv).update(this.renderer,n),n.traverse(r=>{r instanceof We&&(r.geometry.dispose(),r.material.dispose())}),this.chainMat=rf("yellow",.26),this.charmMat=rf("yellow",.16),this.wrist.matrixAutoUpdate=!1,this.local.scale.setScalar(.001),this.wrist.add(this.local),this.scene.add(this.wrist,this.camera);let s=new ir(1,1,130,48,1,!0);s.rotateX(Math.PI/2),s.translate(0,0,5),this.occluder=new We(s,new yi({colorWrite:!1})),this.occluder.renderOrder=-1,this.shadow=new We(s,xS()),this.shadow.renderOrder=2,this.local.add(this.occluder,this.shadow)}setSelection(t){let n=this.selection;this.selection={...t,charms:t.charms.map(i=>({...i}))},af(this.chainMat,t.metal),af(this.charmMat,t.metal),(!n||n.chain!==t.chain)&&this.buildChain(t.chain),(!n||JSON.stringify(n.charms)!==JSON.stringify(t.charms))&&this.buildCharms(t.charms)}buildChain(t){this.chainMesh&&(this.local.remove(this.chainMesh),this.chainMesh.geometry.dispose(),this.chainMesh.dispose());let n=gg(t);this.chainPitch=n.pitch,this.chainMesh=new co(n.geometry,this.chainMat,600),this.chainMesh.frustumCulled=!1,this.local.add(this.chainMesh),this.loopKey=""}buildCharms(t){for(let n of this.charms)this.local.remove(n.group),n.group.traverse(i=>{i instanceof We&&(i.geometry.dispose(),i.material!==this.charmMat&&i.material.dispose())});this.charms=t.map(n=>{let i=n.kind==="letter"?mg(n.value,this.charmMat):pg(n.value,this.charmMat,this.gemEnv.texture);return i.group.matrixAutoUpdate=!1,this.local.add(i.group),{...i,spring:new of}})}setVideo(t){this.videoTex?.dispose(),this.videoTex=null,t&&(this.videoTex=new ho(t),this.videoTex.colorSpace=fn),this.scene.background=this.videoTex,this.occluder.visible=this.shadow.visible=!!t}setSize(t,n,i){this.renderer.setPixelRatio(1),this.renderer.setSize(t,n,!1),this.camera.aspect=t/n,this.camera.fov=i?2*Math.atan(n/2/i)*180/Math.PI:32,this.camera.updateProjectionMatrix()}layout(t,n,i,s,r){if(!this.chainMesh)return;let a=new B(i.x,i.y,0),o=a.x*gh*.9,l=a.y*gh*.9,c=t+gh+.5,h=n+gh+.5,d=Math.max(-3,Math.min(3,i.z*3)),u=256,f=[],p=[0];for(let Z=0;Z<=u;Z++){let R=Z/u*Math.PI*2;f.push(new B(o+c*Math.cos(R),l+h*Math.sin(R),d))}for(let Z=1;Z<=u;Z++)p.push(p[Z-1]+f[Z].distanceTo(f[Z-1]));let x=p[u],g=Z=>{Z=(Z%x+x)%x;let R=0,K=u;for(;K-R>1;){let nt=R+K>>1;p[nt]<Z?R=nt:K=nt}return(R+(Z-p[R])/(p[K]-p[R]||1))/u*Math.PI*2},m=Z=>new B(o+c*Math.cos(Z),l+h*Math.sin(Z),d),S=Z=>new B(-c*Math.sin(Z),h*Math.cos(Z),0).normalize(),w=Z=>new B(h*Math.cos(Z),c*Math.sin(Z),0).normalize(),v=new B(0,0,1),E=new Me,A=[c,h,o,l,d].map(Z=>Z.toFixed(1)).join();if(A!==this.loopKey){this.loopKey=A;let Z=Math.min(600,Math.round(x/this.chainPitch));for(let R=0;R<Z;R++){let K=g(R/Z*x),nt=S(K),$=w(K),q=R%2?v:$;E.makeBasis(nt,q,new B().crossVectors(nt,q)).setPosition(m(K)),this.chainMesh.setMatrixAt(R,E)}this.chainMesh.count=Z,this.chainMesh.instanceMatrix.needsUpdate=!0}let _=this.charmAngle,y=-1/0;for(let Z=0;Z<72;Z++){let R=Z/72*Math.PI*2,K=w(R),nt=K.dot(s)+.15*K.dot(i);nt>y&&(y=nt,_=R)}this.charmPlaced||(this.charmAngle=_,this.charmAngleVel=0,this.charmPlaced=!0);let z=_-this.charmAngle;z=Math.atan2(Math.sin(z),Math.cos(z)),this.charmAngleVel+=(z*30-this.charmAngleVel*9)*r,this.charmAngle+=this.charmAngleVel*r;let N=p[Math.round((this.charmAngle%(2*Math.PI)+2*Math.PI)%(2*Math.PI)/(2*Math.PI)*u)],G=this.shadow.material.uniforms;G.radii.value=[t,n],G.loop.value=[o,l,c,h],G.z0.value=d;let X=this.charms.length;this.charms.forEach((Z,R)=>{let K=g(N+(R-(X-1)/2)*gS),nt=m(K),$=w(K),q=i.dot($),Q=i.clone().addScaledVector($,-q);Q.length()<.3&&Q.addScaledVector(v,-.3);let at=Math.min(1,Math.max(0,(q+.15)/.5)),dt=Z.spring.step(Q.normalize().lerp(i,at).normalize(),r),Pt=$.clone().addScaledVector(dt,-$.dot(dt)).normalize(),Bt=dt.clone().negate(),ot=new B().crossVectors(Bt,Pt),bt=(1-at)*Z.halfThickness+R*.12;E.makeBasis(ot,Bt,Pt).setPosition(nt.addScaledVector($,bt)),Z.group.matrix.copy(E),Z.group.matrixWorldNeedsUpdate=!0,R<5&&G.charms.value[R].copy(nt).addScaledVector(dt,Z.length*.55).addScaledVector($,-bt)}),G.charmCount.value=Math.min(5,X)}updateAR(t,n,i){if(this.wrist.visible=!!t,!t)return;let s=new B(...t.across),r=new B(...t.normal),a=new B(...t.axis);this.wrist.matrix.makeBasis(s,r,a).setPosition(...t.position),this.wrist.matrixWorldNeedsUpdate=!0;let o=new B(...n),l=new B(o.dot(s),o.dot(r),o.dot(a)),c=new B(...t.position).negate().normalize(),h=new B(c.dot(s),c.dot(r),c.dot(a)),d=t.halfWidth*1e3,u=t.halfDepth*1e3;this.occluder.scale.set(d,u,1),this.shadow.scale.set(d+.06,u+.06,1),this.layout(d,u,l,h,i)}updateTurntable(t,n){this.wrist.visible=!0;let i=Math.sin(t*.4)*.38,r=new Me().makeRotationY(i).multiply(new Me().makeRotationX(-.62));r.setPosition(0,.006,-.135),this.wrist.matrix.copy(r),this.wrist.matrixWorldNeedsUpdate=!0;let a=new Me().copy(r).invert(),o=new B(0,-1,0).transformDirection(a),l=new B(0,0,0).applyMatrix4(a).normalize();this.layout(26,20,o,l,n)}setAmbient(t){this.renderer.toneMappingExposure=Math.min(1.35,Math.max(.55,.45+t*1.25))}render(){this.renderer.render(this.scene,this.camera)}resetCamera(){this.camera.position.set(0,0,0),this.camera.lookAt(0,0,-1)}dispose(){this.buildCharms([]),this.chainMesh?.geometry.dispose(),this.chainMesh?.dispose(),this.occluder.geometry.dispose(),this.shadow.material.dispose(),this.chainMat.dispose(),this.charmMat.dispose(),this.scene.environment?.dispose(),this.gemEnv.dispose(),this.videoTex?.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}};var ba=typeof self<"u"?self:{};function Be(e,t){e=e.split(".");for(var n,i=ba;e.length&&(n=e.shift());)e.length||t===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=t}function mr(){throw Error("Invalid UTF8")}function _g(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}var lf,vS,vf,Lh,xh=void 0,yS=typeof TextDecoder<"u",bS=typeof TextEncoder<"u";function D1(e){if(bS)e=(vS||(vS=new TextEncoder)).encode(e);else{let n=0,i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(t<128)i[n++]=t;else{if(t<2048)i[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<e.length){let r=e.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}t:{for(cf=["CLOSURE_FLAGS"],vh=ba,yh=0;yh<cf.length;yh++)if((vh=vh[cf[yh]])==null){Lh=null;break t}Lh=vh}var cf,vh,yh,xg=Lh&&Lh[748402147];function vg(){var e=ba.navigator;return e&&(e=e.userAgent)?e:""}function jh(e){return jh[" "](e),e}vf=xg==null||xg,jh[" "]=function(){};var U1={},Yo=null;function MS(e){var t=e.length,n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);var i=new Uint8Array(n),s=0;return(function(r,a){function o(c){for(;l<r.length;){let h=r.charAt(l++),d=Yo[h];if(d!=null)return d;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}F1();for(var l=0;;){let c=o(-1),h=o(0),d=o(64),u=o(64);if(u===64&&c===-1)break;a(c<<2|h>>4),d!=64&&(a(h<<4&240|d>>2),u!=64&&a(d<<6&192|u))}})(e,function(r){i[s++]=r}),s!==n?i.subarray(0,s):i}function F1(){if(!Yo){Yo={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=e.concat(t[n].split(""));U1[n]=i;for(let s=0;s<i.length;s++){let r=i[s];Yo[r]===void 0&&(Yo[r]=s)}}}}var SS=typeof Uint8Array<"u",O1=!(vg().indexOf("Trident")!=-1||vg().indexOf("MSIE")!=-1)&&typeof btoa=="function",yg=/[-_.]/g,wS={"-":"+",_:"/",".":"="};function AS(e){return wS[e]||""}function B1(e){if(!O1)return MS(e);e=yg.test(e)?e.replace(yg,AS):e,e=atob(e);var t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Yf(e){return SS&&e!=null&&e instanceof Uint8Array}var Ma={};function wr(){return TS||(TS=new Gi(null,Ma))}function Zf(e){k1(Ma);var t=e.h;return(t=t==null||Yf(t)?t:typeof t=="string"?B1(t):null)==null?t:e.h=t}var TS,Gi=class{i(){return new Uint8Array(Zf(this)||0)}constructor(e,t){if(k1(t),this.h=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}};function k1(e){if(e!==Ma)throw Error("illegal external caller")}function z1(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}var ES=void 0;function Jo(e){return z1(e=Error(e),"warning"),e}function Sa(e,t){if(e!=null){var n=ES??(ES={}),i=n[e]||0;i>=t||(n[e]=i+1,z1(e=Error(),"incident"),(function(s){ba.setTimeout(()=>{throw s},0)})(e))}}function Tr(){return typeof BigInt=="function"}var Na=typeof Symbol=="function"&&typeof Symbol()=="symbol";function ys(e,t,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t}var Xs,CS=ys("jas",void 0,!0),bg=ys(void 0,"0di"),Wo=ys(void 0,"1oa"),Vi=ys(void 0,Symbol()),RS=ys(void 0,"0ub"),IS=ys(void 0,"0ubs"),yf=ys(void 0,"0ubsb"),PS=ys(void 0,"0actk"),G1=ys("m_m","jb",!0),V1={Va:{value:0,configurable:!0,writable:!0,enumerable:!1}},H1=Object.defineProperties,Wt=Na?CS:"Va",Mg=[];function sl(e,t){Na||Wt in e||H1(e,V1),e[Wt]|=t}function en(e,t){Na||Wt in e||H1(e,V1),e[Wt]=t}function Da(e){return sl(e,34),e}function Qo(e){return sl(e,8192),e}function Kf(e,t){return 2&t&&(e|=2),1|e}en(Mg,7),Xs=Object.freeze(Mg);var W1={};function wa(e){return e!=null&&e[G1]===W1}function Pn(e,t){return t===void 0?e.i!==Ar&&!!(2&e.B[Wt]):!!(2&t)&&e.i!==Ar}var Ar={};function Jh(e,t){if(e!=null){if(typeof e=="string")e=e?new Gi(e,Ma):wr();else if(!(e instanceof Gi))if(Yf(e))e=e.length?new Gi(new Uint8Array(e),Ma):wr();else{if(!t)throw Error();e=void 0}}return e}var Nh=class{constructor(t,n,i){this.h=t,this.i=n,this.l=i}next(){var t=this.h.next();return t.done||(t.value=this.i.call(this.l,t.value)),t}[Symbol.iterator](){return this}};function X1(e,t,n){var i,s=128&t?0:-1,r=e.length;(i=!!r)&&(i=(i=e[r-1])!=null&&typeof i=="object"&&i.constructor===Object);var a=r+(i?-1:0);for(t=128&t?1:0;t<a;t++)n(t-s,e[t]);if(i){e=e[r-1];for(let o in e)!isNaN(o)&&n(+o,e[o])}}Object.freeze({});var q1={};function Ua(e){return 128&e?q1:void 0}function Qh(e){return e.hb=!0,e}var LS=Qh(e=>typeof e=="number"),Sg=Qh(e=>typeof e=="string"),NS=Qh(e=>typeof e=="boolean"),tu=typeof ba.BigInt=="function"&&typeof ba.BigInt(0)=="bigint";function on(e){var t=e;if(Sg(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(LS(t)&&!Number.isSafeInteger(t))throw Error(String(t));return tu?BigInt(e):e=NS(e)?e?"1":"0":Sg(e)?e.trim()||"0":String(e)}var bf=Qh(e=>tu?e>=US&&e<=OS:e[0]==="-"?wg(e,DS):wg(e,FS)),DS=Number.MIN_SAFE_INTEGER.toString(),US=tu?BigInt(Number.MIN_SAFE_INTEGER):void 0,FS=Number.MAX_SAFE_INTEGER.toString(),OS=tu?BigInt(Number.MAX_SAFE_INTEGER):void 0;function wg(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){let i=e[n],s=t[n];if(i>s)return!1;if(i<s)return!0}}var $1,BS=typeof Uint8Array.prototype.slice=="function",Se=0,Le=0;function Mf(e){var t=e>>>0;Se=t,Le=(e-t)/4294967296>>>0}function Er(e){if(e<0){Mf(-e);let[t,n]=Qf(Se,Le);Se=t>>>0,Le=n>>>0}else Mf(e)}function jf(e){var t=$1||($1=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+e,!0),Le=0,Se=t.getUint32(0,!0)}function Y1(e,t){var n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:Aa(e,t)}function kS(e,t){return on(Tr()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(e>>>0)):Aa(e,t))}function Z1(e,t){return Tr()?on(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(e)))):on(Jf(e,t))}function Aa(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=""+(4294967296*t+e);else Tr()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+Ag(n)+Ag(e));return n}function Ag(e){return e=String(e),"0000000".slice(e.length)+e}function Jf(e,t){if(2147483648&t)if(Tr())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{let[n,i]=Qf(e,t);e="-"+Aa(n,i)}else e=Aa(e,t);return e}function rl(e){if(e.length<16)Er(Number(e));else if(Tr())e=BigInt(e),Se=Number(e&BigInt(4294967295))>>>0,Le=Number(e>>BigInt(32)&BigInt(4294967295));else{let t=+(e[0]==="-");Le=Se=0;let n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){let r=Number(e.slice(i,s));Le*=1e6,(Se=1e6*Se+r)>=4294967296&&(Le+=Math.trunc(Se/4294967296),Le>>>=0,Se>>>=0)}if(t){let[i,s]=Qf(Se,Le);Se=i,Le=s}}}function Qf(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function Ai(e){return Array.prototype.slice.call(e)}var yr=typeof BigInt=="function"?BigInt.asIntN:void 0,Sf=typeof BigInt=="function"?BigInt.asUintN:void 0,Ti=Number.isSafeInteger,al=Number.isFinite,Hs=Math.trunc,zS=on(0);function K1(e){if(typeof e!="number")throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);return e}function Jn(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function Dh(e){if(typeof e!="boolean"){var t=typeof e;throw Error(`Expected boolean but got ${t!="object"?t:e?Array.isArray(e)?"array":t:"null"}: ${e}`)}return e}var GS=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Fa(e){switch(typeof e){case"bigint":return!0;case"number":return al(e);case"string":return GS.test(e);default:return!1}}function gs(e){if(e!=null){if(!al(e))throw Jo("enum");e|=0}return e}function Cr(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return al(e)?0|e:void 0}function j1(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return al(e)?e>>>0:void 0}function J1(e,t){if(t??(t=1024),!Fa(e))throw Jo("int64");var n=typeof e;switch(t){case 512:switch(n){case"string":return Uh(e);case"bigint":return String(yr(64,e));default:return wf(e)}case 1024:switch(n){case"string":return e_(e);case"bigint":return on(yr(64,e));default:return on(Ti(e)?e:wf(e))}case 0:switch(n){case"string":return Uh(e);case"bigint":return on(yr(64,e));default:return tp(e)}default:return(function(i,s=`unexpected value ${i}!`){throw Error(s)})(t,"Unknown format requested type for int64")}}function Q1(e){var t=e.length;return(e[0]==="-"?t<20||t===20&&e<="-9223372036854775808":t<19||t===19&&e<="9223372036854775807")?e:(rl(e),Jf(Se,Le))}function t_(e){if(e[0]==="-")var t=!1;else t=(t=e.length)<20||t===20&&e<="18446744073709551615";return t?e:(rl(e),Aa(Se,Le))}function tp(e){if(e=Hs(e),!Ti(e)){Er(e);var t=Se,n=Le;(e=2147483648&n)&&(n=~n>>>0,(t=1+~t>>>0)==0&&(n=n+1>>>0)),e=typeof(t=Y1(t,n))=="number"?e?-t:t:e?"-"+t:t}return e}function wf(e){return e=Hs(e),Ti(e)?e=String(e):(Er(e),e=Jf(Se,Le)),e}function Uh(e){var t=Hs(Number(e));return Ti(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),Q1(e))}function e_(e){var t=Hs(Number(e));return Ti(t)?on(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),Tr()?on(yr(64,BigInt(e))):on(Q1(e)))}function Fh(e){var t=typeof e;return e==null?e:t==="bigint"?on(yr(64,e)):Fa(e)?t==="string"?e_(e):on(Ti(e)?e:wf(e)):void 0}function ep(e){if(e==null)return e;var t=typeof e;if(t==="bigint")return String(yr(64,e));if(Fa(e)){if(t==="string")return Uh(e);if(t==="number")return tp(e)}}function VS(e){if(e==null)return e;var t=typeof e;if(t==="bigint")return String(Sf(64,e));if(Fa(e)){if(t==="string")return t=Hs(Number(e)),Ti(t)&&t>=0?e=String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),e=t_(e)),e;if(t==="number")return(function(n){return(n=Hs(n))>=0&&Ti(n)||(Er(n),n=Y1(Se,Le)),n})(e)}}function n_(e){if(e==null||typeof e=="string"||e instanceof Gi)return e}function i_(e){if(typeof e!="string")throw Error();return e}function ps(e){if(e!=null&&typeof e!="string")throw Error();return e}function vn(e){return e==null||typeof e=="string"?e:void 0}function np(e,t,n,i){return wa(e)?e:Array.isArray(e)?((i=(n=0|e[Wt])|32&i|2&i)!==n&&en(e,i),new t(e)):(n?2&i?((e=t[bg])||(Da((e=new t).B),e=t[bg]=e),t=e):t=new t:t=void 0,t)}function HS(e,t,n){return t?J1(e,1024):Fh(e)??(n?zS:void 0)}function WS(e){return e}var XS={},qS=(function(){try{return jh(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),Ko=class{constructor(){this.h=new Map}get(t){return this.h.get(t)}set(t,n){return this.h.set(t,n),this.size=this.h.size,this}delete(t){return t=this.h.delete(t),this.size=this.h.size,t}clear(){this.h.clear(),this.size=this.h.size}has(t){return this.h.has(t)}entries(){return this.h.entries()}keys(){return this.h.keys()}values(){return this.h.values()}forEach(t,n){return this.h.forEach(t,n)}[Symbol.iterator](){return this.entries()}},$S=qS?(Object.setPrototypeOf(Ko.prototype,Map.prototype),Object.defineProperties(Ko.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Ko):class extends Map{constructor(){super()}};function Tg(e){return e}function hf(e){if(2&e.N)throw Error("Cannot mutate an immutable Map")}var YS,xs=class extends $S{constructor(e,t,n=Tg,i=Tg){super(),this.N=0|e[Wt],this.O=t,this.ca=n,this.na=this.O?ZS:i;for(let s=0;s<e.length;s++){let r=e[s],a=n(r[0],!1,!0),o=r[1];t?o===void 0&&(o=null):o=i(r[1],!1,!0,void 0,void 0,this.N),super.set(a,o)}}fa(e){return Qo(Array.from(super.entries(),e))}clear(){hf(this),super.clear()}delete(e){return hf(this),super.delete(this.ca(e,!0,!1))}entries(){if(this.O){var e=super.keys();e=new Nh(e,KS,this)}else e=super.entries();return e}values(){if(this.O){var e=super.keys();e=new Nh(e,xs.prototype.get,this)}else e=super.values();return e}forEach(e,t){this.O?super.forEach((n,i,s)=>{e.call(t,s.get(i),i,s)}):super.forEach(e,t)}set(e,t){return hf(this),(e=this.ca(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.na(t,!0,!0,this.O,!1,this.N))}fb(e){var t=this.ca(e[0],!1,!0);e=e[1],e=this.O?e===void 0?null:e:this.na(e,!1,!0,void 0,!1,this.N),super.set(t,e)}has(e){return super.has(this.ca(e,!1,!1))}get(e){e=this.ca(e,!1,!1);var t=super.get(e);if(t!==void 0){var n=this.O;return n?((n=this.na(t,!1,!0,n,this.Fa,this.N))!==t&&super.set(e,n),n):t}}[Symbol.iterator](){return this.entries()}};function ZS(e,t,n,i,s,r){return e=np(e,i,n,r),s&&(e=sp(e)),e}function KS(e){return[e,this.get(e)]}function Eg(){return YS||(YS=new xs(Da([]),void 0,void 0,void 0,XS))}function eu(e){return Vi?e[Vi]:void 0}function Oh(e,t){for(let n in e)!isNaN(n)&&t(e,+n,e[n])}xs.prototype.toJSON=void 0;var jS,JS,QS,Af=class{};function tw(e,t){t<100||Sa(IS,1)}function nu(e,t,n,i){var s=i!==void 0;i=!!i;var r,a=Vi;!s&&Na&&a&&(r=e[a])&&Oh(r,tw),a=[];var o=e.length;r=4294967295;var l=!1,c=!!(64&t),h=c?128&t?0:-1:void 0;if(!(1&t)){var d=o&&e[o-1];d!=null&&typeof d=="object"&&d.constructor===Object?r=--o:d=void 0,!c||128&t||s||(l=!0,r=(jS??WS)(r-h,h,e,d,void 0)+h)}t=void 0;for(var u=0;u<o;u++){let f=e[u];if(f!=null&&(f=n(f,i))!=null)if(c&&u>=r){let p=u-h;(t??(t={}))[p]=f}else a[u]=f}if(d)for(let f in d){if((o=d[f])==null||(o=n(o,i))==null)continue;let p;u=+f,c&&!Number.isNaN(u)&&(p=u+h)<r?a[p]=o:(t??(t={}))[f]=o}return t&&(l?a.push(t):a[r]=t),s&&(n=Vi)&&(e=eu(e))&&e instanceof Af&&(a[n]=(function(f){var p=new Af;return Oh(f,(x,g,m)=>{p[g]=Ai(m)}),p.h=f.h,p})(e)),a}function ew(e){return e[0]=tl(e[0]),e[1]=tl(e[1]),e}function tl(e){switch(typeof e){case"number":return Number.isFinite(e)?e:""+e;case"bigint":return bf(e)?Number(e):""+e;case"boolean":return e?1:0;case"object":if(Array.isArray(e)){var t=0|e[Wt];return e.length===0&&1&t?void 0:nu(e,t,tl)}if(wa(e))return s_(e);if(e instanceof Gi){if((t=e.h)==null)e="";else if(typeof t=="string")e=t;else{if(O1){for(var n="",i=0,s=t.length-10240;i<s;)n+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(n)}else{n===void 0&&(n=0),F1(),n=U1[n],i=Array(Math.floor(t.length/3)),s=n[64]||"";let c=0,h=0;for(;c<t.length-2;c+=3){var r=t[c],a=t[c+1],o=t[c+2],l=n[r>>2];r=n[(3&r)<<4|a>>4],a=n[(15&a)<<2|o>>6],o=n[63&o],i[h++]=l+r+a+o}switch(l=0,o=s,t.length-c){case 2:o=n[(15&(l=t[c+1]))<<2]||s;case 1:t=t[c],i[h]=n[t>>2]+n[(3&t)<<4|l>>4]+o+s}t=i.join("")}e=e.h=t}return e}return e instanceof xs?e=e.size!==0?e.fa(ew):void 0:void 0}return e}function s_(e){return nu(e=e.B,0|e[Wt],tl)}function br(e,t){return r_(e,t[0],t[1])}function r_(e,t,n,i=0){if(e==null){var s=32;n?(e=[n],s|=128):e=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(s=0|e[Wt],vf&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(vf)throw Error("carr");Sa(PS,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&en(e,s|i),e;if(n&&(s|=128,n!==e[0]))throw Error("mid");t:{s|=64;var r=(n=e).length;if(r){var a=r-1;let l=n[a];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((a-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var o in l)(r=+o)<a&&(n[r+t]=l[o],delete l[o]);s=-16760833&s|(1023&a)<<14;break t}}if(t){if((o=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&o)<<14}}}return en(e,64|s|i),e}function nw(e,t){if(typeof e!="object")return e;if(Array.isArray(e)){var n=0|e[Wt];return e.length===0&&1&n?void 0:Cg(e,n,t)}if(wa(e))return Rg(e);if(e instanceof xs){if(2&(t=e.N))return e;if(!e.size)return;if(n=Da(e.fa()),e.O)for(e=0;e<n.length;e++){let i=n[e],s=i[1];s=s==null||typeof s!="object"?void 0:wa(s)?Rg(s):Array.isArray(s)?Cg(s,0|s[Wt],!!(32&t)):void 0,i[1]=s}return n}return e instanceof Gi?e:void 0}function Cg(e,t,n){return 2&t||(!n||4096&t||16&t?e=Oa(e,t,!1,n&&!(16&t)):(sl(e,34),4&t&&Object.freeze(e))),e}function ip(e,t,n){return e=new e.constructor(t),n&&(e.i=Ar),e.o=Ar,e}function Rg(e){var t=e.B,n=0|t[Wt];return Pn(e,n)?e:rp(e,t,n)?ip(e,t):Oa(t,n)}function Oa(e,t,n,i){return i??(i=!!(34&t)),e=nu(e,t,nw,i),i=32,n&&(i|=2),en(e,t=16769217&t|i),e}function sp(e){var t=e.B,n=0|t[Wt];return Pn(e,n)?rp(e,t,n)?ip(e,t,!0):new e.constructor(Oa(t,n,!1)):e}function Ba(e){if(e.i!==Ar)return!1;var t=e.B;return sl(t=Oa(t,0|t[Wt]),2048),e.B=t,e.i=void 0,e.o=void 0,!0}function Rr(e){if(!Ba(e)&&Pn(e,0|e.B[Wt]))throw Error()}function qs(e,t){t===void 0&&(t=0|e[Wt]),32&t&&!(4096&t)&&en(e,4096|t)}function rp(e,t,n){return!!(2&n)||!(!(32&n)||4096&n)&&(en(t,2|n),e.i=Ar,!0)}var a_=on(0),zs={};function ke(e,t,n,i){if((t=Hi(e.B,t,void 0,i))!==null||n&&e.o!==Ar)return t}function Hi(e,t,n,i){if(t===-1)return null;var s=t+(n?0:-1),r=e.length-1;if(!(r<1+(n?0:-1))){if(s>=r){var a=e[r];if(a!=null&&typeof a=="object"&&a.constructor===Object){n=a[t];var o=!0}else{if(s!==r)return;n=a}}else n=e[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return o?a[t]=i:e[s]=i,i}return n}}function le(e,t,n,i){Rr(e);var s=e.B;return tn(s,0|s[Wt],t,n,i),e}function tn(e,t,n,i,s){var r=n+(s?0:-1),a=e.length-1;if(a>=1+(s?0:-1)&&r>=a){let o=e[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[n]=i,t}return r<=a?(e[r]=i,t):(i!==void 0&&(n>=(a=(t??(t=0|e[Wt]))>>14&1023||536870912)?i!=null&&(e[a+(s?0:-1)]={[n]:i}):e[r]=i),t)}function o_(e,t){return wa(e=Hi(e.B,t))||Array.isArray(e)}function l_(e,t,n){return o_(e,t=d_(e,n)===t?t:-1)}function xr(e,t,n,i,s){var r=e.B,a=0|r[Wt];i=i&&i!==4?i!==1&&(e?Pn(e,a):2&a)?1:i:4,s=!!s||i===3,i===2&&Ba(e)&&(a=0|(r=e.B)[Wt]);var o=(e=ap(r,t))===Xs?7:0|e[Wt],l=Kf(o,a),c=!(4&l);if(c){let h=0,d=0;for(;h<e.length;h++){let u=n(e[h]);u!=null&&(e[d++]=u)}d<h&&(e.length=d),n=-513&l|4,l=n&=-1025,l&=-4097}return l!==o&&(en(e,l),2&l&&Object.freeze(e)),c_(e,l,r,a,t,i,c,s)}function c_(e,t,n,i,s,r,a,o){var l=t,c=Ta(t);return c&&r===2&&(e=Ai(e),l=0,t=Mr(t,i),i=tn(n,i,s,e),c=!1),c||(r===1||r===4&&(2&t||!(16&t)&&32&i)?((t|=!e.length||a&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==l&&en(e,t),Object.freeze(e)):(o||(t|=16),t!==l&&en(e,t))),2&t||!(4096&t||16&t)||qs(n,i),e}function ap(e,t,n){return e=Hi(e,t,n),Array.isArray(e)?e:Xs}function Ta(e){return!!(2&e)&&!!(4&e)||!!(256&e)}function h_(e){return Jh(e,!0)}function u_(e){e=Ai(e);for(let t=0;t<e.length;t++){let n=e[t]=Ai(e[t]);Array.isArray(n[1])&&(n[1]=Da(n[1]))}return Qo(e)}function ol(e,t,n,i){Rr(e),tn(e=e.B,0|e[Wt],t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function $s(e,t,n){if(2&t)throw Error();var i=Ua(t),s=ap(e,n,i),r=s===Xs?7:0|s[Wt],a=Kf(r,t);return(2&a||Ta(a)||16&a)&&(a===r||Ta(a)||en(s,a),s=Ai(s),r=0,a=Mr(a,t),tn(e,t,n,s,i)),(a&=-13)!==r&&en(s,a),s}function d_(e,t){return lp(op(e=e.B),e,void 0,t)}function op(e){if(Na)return e[Wo]??(e[Wo]=new Map);if(Wo in e)return e[Wo];var t=new Map;return Object.defineProperty(e,Wo,{value:t}),t}function f_(e,t,n,i,s){var r=op(e),a=lp(r,e,t,n,s);return a!==i&&(a&&(t=tn(e,t,a,void 0,s)),r.set(n,i)),t}function lp(e,t,n,i,s){var r=e.get(i);if(r!=null)return r;r=0;for(let a=0;a<i.length;a++){let o=i[a];Hi(t,o,s)!=null&&(r!==0&&(n=tn(t,n,r,void 0,s)),r=o)}return e.set(i,r),r}function cp(e,t,n){var i=0|e[Wt],s=Ua(i),r=Hi(e,n,s);if(wa(r)){if(!Pn(r))return Ba(r),r.B;var a=r.B}else Array.isArray(r)&&(a=r,2&i&&Da(a));if(a){let o=0|a[Wt];2&o&&(a=Oa(a,o))}return(a=br(a,t))!==r&&tn(e,i,n,a,s),a}function iw(e,t,n,i,s){var r=!1;if(i=(function(a,o,l,c){return Hi(a,o,l,c)})(e,i,s,a=>{var o=np(a,n,!1,t);return r=o!==a&&o!=null,o}),i!=null)return r&&!Pn(i)&&qs(e,t),i}function Te(e,t,n,i){var s=e.B,r=0|s[Wt];if((t=iw(s,r,t,n,i))==null)return t;if(!Pn(e,r=0|s[Wt])){let a=sp(t);a!==t&&(Ba(e)&&(r=0|(s=e.B)[Wt]),qs(s,r=tn(s,r,n,t=a,i)))}return t}function p_(e,t,n,i,s,r,a,o){r=r&&r!==4?r!==1&&(e?Pn(e,n):2&n)?1:r:4,a=!!a||r===3;var l=!!o&&!(e?Pn(e,n):2&n);(r===2||l)&&e&&Ba(e)&&(n=0|(t=e.B)[Wt]);var c=(e=ap(t,s))===Xs?7:0|e[Wt],h=Kf(c,n);if(o=!(4&h)){var d=e,u=n;let f=!!(2&h);f&&(u|=2);let p=!f,x=!0,g=0,m=0;for(;g<d.length;g++){let S=np(d[g],i,!1,u);if(S instanceof i){if(!f){let w=Pn(S);p&&(p=!w),x&&(x=w)}d[m++]=S}}m<g&&(d.length=m),h|=4,h=x?-4097&h:4096|h,h=p?8|h:-9&h}if(h!==c&&(en(e,h),2&h&&Object.freeze(e)),l&&!(8&h||!e.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(Ta(h)&&(e=Ai(e),h=Mr(h,n),n=tn(t,n,s,e)),i=e,l=h,c=0;c<i.length;c++)(d=i[c])!==(h=sp(d))&&(i[c]=h);l|=8,en(e,h=l=i.length?4096|l:-4097&l)}return c_(e,h,t,n,s,r,o,a)}function Ir(e,t,n){var i=e.B;return p_(e,i,0|i[Wt],t,n,void 0,!1,!0)}function m_(e){return e==null&&(e=void 0),e}function Kt(e,t,n,i,s){return le(e,n,i=m_(i),s),i&&!Pn(i)&&qs(e.B),e}function wi(e,t,n,i){t:{var s=i=m_(i);Rr(e);let r=e.B,a=0|r[Wt];if(s==null){let o=op(r);if(lp(o,r,a,n)!==t)break t;o.set(n,0)}else a=f_(r,a,n,t);tn(r,a,t,s)}return i&&!Pn(i)&&qs(e.B),e}function Tf(e,t,n){Rr(e);var i=e.B,s=0|i[Wt];if(n==null)tn(i,s,t);else{var r=n===Xs?7:0|n[Wt],a=r,o=Ta(r),l=o||Object.isFrozen(n),c=!0,h=!0;for(let u=0;u<n.length;u++){var d=n[u];o||(d=Pn(d),c&&(c=!d),h&&(h=d))}o||(r=c?13:5,r=h?-4097&r:4096|r),l&&r===a||(n=Ai(n),a=0,r=Mr(r,s)),r!==a&&en(n,r),s=tn(i,s,t,n),2&r||!(4096&r||16&r)||qs(i,s)}return e}function Mr(e,t){return-273&(2&t?2|e:-3&e)}function el(e,t,n,i){Rr(e);var s=e.B;e=p_(e,s,0|s[Wt],n,t,2,!0),i=i??new n,e.push(i),t=n=e===Xs?7:0|e[Wt],(i=Pn(i))?(n&=-9,e.length===1&&(n&=-4097)):n|=4096,n!==t&&en(e,n),i||qs(s)}function di(e,t,n){return Cr(ke(e,t,n))}function In(e,t){return ke(e,t,void 0,Jn)??0}function Ef(e,t,n,i){return Te(e,t,n=d_(e,i)===n?n:-1,void 0)}function Cf(e,t){ol(e,3,t==null?t:Dh(t),!1)}function Wi(e,t,n){if(n!=null){if(typeof n!="number"||!al(n))throw Jo("int32");n|=0}le(e,t,n)}function uf(e,t,n){return le(e,t,n==null?n:J1(n))}function wh(e,t,n){return le(e,t,n==null?n:(function(i){if(!Fa(i))throw Jo("uint64");switch(typeof i){case"string":var s=Hs(Number(i));return Ti(s)&&s>=0?i=on(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),i=Tr()?on(Sf(64,BigInt(i))):on(t_(i))),i;case"bigint":return on(Sf(64,i));default:return i>=0&&Ti(i)||((i=Hs(i))>=0&&Ti(i)?i=String(i):(Er(i),i=Aa(Se,Le))),on(i)}})(n))}function jt(e,t,n){le(e,t,n==null?n:K1(n))}function _a(e,t,n){ol(e,t,n==null?n:K1(n),0)}function Qn(e,t,n){ol(e,t,ps(n),"")}function Bh(e,t,n){{Rr(e);let a=e.B,o=0|a[Wt];if(n==null)tn(a,o,t);else{var i=e=n===Xs?7:0|n[Wt],s=Ta(e),r=s||Object.isFrozen(n);for(s||(e=0),r||(n=Ai(n),i=0,e=Mr(e,o),r=!1),e|=5,e|=(4&e?512&e?512:1024&e?1024:0:void 0)??1024,s=0;s<n.length;s++){let l=n[s],c=i_(l);Object.is(l,c)||(r&&(n=Ai(n),i=0,e=Mr(e,o),r=!1),n[s]=c)}e!==i&&(r&&(n=Ai(n),e=Mr(e,o)),en(n,e)),tn(a,o,t,n)}}}function iu(e,t,n){Rr(e),xr(e,t,vn,2,!0).push(i_(n))}var ma=class{constructor(e,t,n){if(this.buffer=e,n&&!t)throw Error();this.h=t}};function su(e,t){if(typeof e=="string")return new ma(B1(e),t);if(Array.isArray(e))return new ma(new Uint8Array(e),t);if(e.constructor===Uint8Array)return new ma(e,!1);if(e.constructor===ArrayBuffer)return e=new Uint8Array(e),new ma(e,!1);if(e.constructor===Gi)return t=Zf(e)||new Uint8Array(0),new ma(t,!0,e);if(e instanceof Uint8Array)return e=e.constructor===Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),new ma(e,!1);throw Error()}function hp(e,t){var n=0,i=0,s=0,r=e.i,a=e.h;do{var o=r[a++];n|=(127&o)<<s,s+=7}while(s<32&&128&o);if(s>32)for(i|=(127&o)>>4,s=3;s<32&&128&o;s+=7)i|=(127&(o=r[a++]))<<s;if(Sr(e,a),!(128&o))return t(n>>>0,i>>>0);throw Error()}function up(e){for(var t=0,n=e.h,i=n+10,s=e.i;n<i;){let r=s[n++];if(t|=r,!(128&r))return Sr(e,n),!!(127&t)}throw Error()}function vs(e){var t=e.i,n=e.h,i=t[n++],s=127&i;if(128&i&&(s|=(127&(i=t[n++]))<<7,128&i&&(s|=(127&(i=t[n++]))<<14,128&i&&(s|=(127&(i=t[n++]))<<21,128&i&&(s|=(i=t[n++])<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw Error();return Sr(e,n),s}function Xi(e){return vs(e)>>>0}function kh(e){return hp(e,Z1)}function Rf(e){var t=e.i,n=e.h,i=t[n],s=t[n+1],r=t[n+2];return t=t[n+3],Sr(e,e.h+4),(i|s<<8|r<<16|t<<24)>>>0}function zh(e){var t=Rf(e);e=2*(t>>31)+1;var n=t>>>23&255;return t&=8388607,n==255?t?NaN:e*(1/0):n==0?1401298464324817e-60*e*t:e*Math.pow(2,n-150)*(t+8388608)}function sw(e){return vs(e)}function Sr(e,t){if(e.h=t,t>e.l)throw Error()}function g_(e,t){if(t<0)throw Error();var n=e.h;if((t=n+t)>e.l)throw Error();return e.h=t,n}function __(e,t){if(t==0)return wr();var n=g_(e,t);return e.ga&&e.u?n=e.i.subarray(n,n+t):(e=e.i,n=n===(t=n+t)?new Uint8Array(0):BS?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?wr():new Gi(n,Ma)}var rw=class{constructor(e,t,n,i){this.i=null,this.u=!1,this.h=this.l=this.o=0,this.init(e,t,n,i)}init(e,t,n,{ga:i=!1,ma:s=!1}={}){this.ga=i,this.ma=s,e&&(e=su(e,this.ma),this.i=e.buffer,this.u=e.h,this.o=t||0,this.l=n!==void 0?this.o+n:this.i.length,this.h=this.o)}clear(){this.i=null,this.u=!1,this.h=this.l=this.o=0,this.ga=!1}},Ig=[],Ea=0;function x_(e,t,n,i){if(Gh.length){let s=Gh.pop();return s.A(i),s.h.init(e,t,n,i),s}return new aw(e,t,n,i)}function v_(e){e.h.clear(),e.l=-1,e.i=-1,Gh.length<100&&Gh.push(e)}function y_(e){var t=e.h;if(t.h==t.l)return!1;e.o=e.h.h;var n=Xi(e.h);if(t=n>>>3,!((n&=7)>=0&&n<=5)||t<1)throw Error();return e.l=t,e.i=n,!0}function Ah(e){try{switch(e.i){case 0:e.i!=0?Ah(e):up(e.h);break;case 1:var t=e.h;Sr(t,t.h+8);break;case 2:if(e.i!=2)Ah(e);else{var n=Xi(e.h),i=e.h;Sr(i,i.h+n)}break;case 5:var s=e.h;Sr(s,s.h+4);break;case 3:b_();let r=e.l;try{for(;;){if(!y_(e))throw Error();if(e.i==4){if(e.l!=r)throw Error();break}Ah(e)}}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{Ea>0&&Ea--}break;default:throw Error()}}catch(r){throw r instanceof RangeError?new SyntaxError:r}}function b_(){if(Ea>=100)throw new SyntaxError;Ea++}function ll(e,t,n){var i=e.h.l,s=Xi(e.h),r=(s=e.h.h+s)-i;if(r<=0&&(e.h.l=s,n(t,e,void 0,void 0,void 0),r=s-e.h.h),r)throw Error();return e.h.h=s,e.h.l=i,t}function dp(e){var t=Xi(e.h),n=g_(e=e.h,t);if(e=e.i,yS){var i,s=e;(i=lf)||(i=lf=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(o){if(xh===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),xh=!0}catch{xh=!1}}throw!xh&&(lf=void 0),o}}else{t=(r=n)+t,n=[];let o,l=null;for(;r<t;){var a=e[r++];a<128?n.push(a):a<224?r>=t?mr():(o=e[r++],a<194||(192&o)!=128?(r--,mr()):n.push((31&a)<<6|63&o)):a<240?r>=t-1?mr():(o=e[r++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=e[r++]))!=128?(r--,mr()):n.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?r>=t-2?mr():(o=e[r++],(192&o)!=128||o-144+(a<<28)>>30||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,mr()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&s,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):mr(),n.length>=8192&&(l=_g(l,n),n.length=0)}r=_g(l,n)}return r}function fp(e){var t=Xi(e.h);return __(e.h,t)}function cl(e,t,n){var i=Xi(e.h);for(i=e.h.h+i;e.h.h<i;)n.push(t(e.h))}var aw=class{constructor(e,t,n,i){if(Ig.length){let s=Ig.pop();s.init(e,t,n,i),e=s}else e=new rw(e,t,n,i);this.h=e,this.o=this.h.h,this.i=this.l=-1,this.A(i)}A({ra:e=!1}={}){this.ra=e}},Gh=[];function ow(e){return new Vh(4294967295&e,Math.floor(e/4294967296))}function Pg(e){return e?/^\d+$/.test(e)?(rl(e),new Vh(Se,Le)):null:lw||(lw=new Vh(0,0))}var lw,Vh=class{constructor(e,t){this.i=e>>>0,this.h=t>>>0}};function cw(e){return new Hh(4294967295&e,Math.floor(e/4294967296))}function M_(e){return e?/^-?\d+$/.test(e)?(rl(e),new Hh(Se,Le)):null:hw||(hw=new Hh(0,0))}var hw,Lg,Ng,Dg,df,Ug,Xo,bh,Hh=class{constructor(e,t){this.i=e>>>0,this.h=t>>>0}};function S_(e,t,n){return typeof BigInt64Array<"u"?(Xo||(Xo=new BigInt64Array(1),bh=new Uint32Array(Xo.buffer),Xo[0]=BigInt(1),Ug=bh[0]===1),Xo[0]=e,new t(bh[e=Ug?0:1],bh[1-e])):(df||(Lg=BigInt(Number.MIN_SAFE_INTEGER),Ng=BigInt(Number.MAX_SAFE_INTEGER),Dg=BigInt(4294967295),df=BigInt(32)),e>=Lg&&e<=Ng?n(Number(e)):(e=BigInt.asUintN(64,e),new t(Number(e&Dg),Number(e>>df))))}function _s(e,t,n){for(;n>0||t>127;)e.h.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.h.push(t)}function ka(e,t){for(;t>127;)e.h.push(127&t|128),t>>>=7;e.h.push(t)}function hl(e,t){if(t>=0)ka(e,t);else{for(let n=0;n<9;n++)e.h.push(127&t|128),t>>=7;e.h.push(1)}}function uw(e,t){rl(t),(function(n){var i=Le>>31;n(Se<<1^i,(Le<<1|Se>>>31)^i)})((n,i)=>{_s(e,n>>>0,i>>>0)})}function nl(e,t){e.h.push(t>>>0&255),e.h.push(t>>>8&255),e.h.push(t>>>16&255),e.h.push(t>>>24&255)}var dw=class{constructor(){this.h=[]}length(){return this.h.length}end(){var e=this.h;return this.h=[],e}};function Ca(e,t){t.length!==0&&(e.l.push(t),e.i+=t.length)}function Nn(e,t,n){ka(e.h,8*t+n)}function pp(e,t){return Nn(e,t,2),t=e.h.end(),Ca(e,t),t.push(e.i),t}function mp(e,t){var n=t.pop();for(n=e.i+e.h.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.i++;t.push(n),e.i++}function w_(e,t,n){if(n!=null)switch(Nn(e,t,0),typeof n){case"number":e=e.h,Er(n),_s(e,Se,Le);break;case"bigint":n=S_(n,Hh,cw),_s(e.h,n.i,n.h);break;default:n=M_(n),_s(e.h,n.i,n.h)}}function ul(e,t,n){Nn(e,t,2),ka(e.h,n.length),Ca(e,e.h.end()),Ca(e,n)}function Wh(e,t,n,i){n!=null&&(t=pp(e,t),i(n,e),mp(e,t))}var fw=class{constructor(){this.l=[],this.i=0,this.h=new dw}};function A_(e){typeof e=="string"&&M_(e)}function fi(){var e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}var gp=fi(),T_=fi(),_p=fi(),ru=fi(),xp=fi(),au=fi(),pw=fi(),mw=fi(),ou=fi(),gw=fi(),lu=fi(),vp=fi();function qi(e,t,n){var i=e.B;Vi&&Vi in i&&(i=i[Vi])&&delete i[t.h],t.i?t.u(e,t.i,t.h,n,t.l):t.u(e,t.h,n,t.l)}var Ft=class{constructor(e,t){this.B=r_(e,t,void 0,2048)}toJSON(){return s_(this)}u(){var e=aA,t=this.B,n=e.h,i=Vi;return Na&&i&&t[i]?.[n]!=null&&Sa(RS,3),e.i?e.o(this,e.i,e.h,e.l):e.o(this,e.h,e.defaultValue,e.l)}clone(){var e=this.B,t=0|e[Wt];return rp(this,e,t)?ip(this,e,!0):new this.constructor(Oa(e,t,!1))}};Ft.prototype[G1]=W1,Ft.prototype.toString=function(){return this.B.toString()};var za=class{constructor(e,t,n){this.h=e,this.i=t,e=gp,this.l=!!e&&n===e||!1}};function cu(e,t){return new za(e,t,gp)}function E_(e,t,n,i,s){Wh(e,n,P_(t,i),s)}var C_,R_,_w=cu(function(e,t,n,i,s){return e.i===2&&(ll(e,cp(t,i,n),s),!0)},E_),xw=cu(function(e,t,n,i,s){return e.i===2&&(ll(e,cp(t,i,n),s),!0)},E_),hu=Symbol(),uu=Symbol(),If=Symbol(),Fg=Symbol(),Og=Symbol();function Pr(e,t,n,i){var s=i[e];if(s)return s;(s={}).Ea=i,s.da=(function(d){switch(typeof d){case"boolean":return JS||(JS=[0,void 0,!0]);case"number":return d>0?void 0:d===0?QS||(QS=[0,void 0]):[-d,void 0];case"string":return[0,d];case"object":return d}})(i[0]);var r=i[1],a=1;r&&r.constructor===Object&&(s.ja=r,typeof(r=i[++a])=="function"&&r.length>0&&(s.wa=!0,C_??(C_=r),R_??(R_=i[a+1]),r=i[a+=2]));for(var o={};r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)o[r[l]]=r;r=i[++a]}for(l=1;r!==void 0;){let d;typeof r=="number"&&(l+=r,r=i[++a]);var c=void 0;if(r instanceof za?d=r:(d=_w,a--),d?.l){r=i[++a],c=i;var h=a;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++a])=="number"&&r<0&&(h-=r,r=i[++a]);l<h;l++){let u=o[l];c?n(s,l,d,c,u):t(s,l,d,u)}}return i[e]=s}function I_(e){return Array.isArray(e)?e[0]instanceof za?e:[xw,e]:[e,void 0]}function P_(e,t){return e instanceof Ft?e.B:Array.isArray(e)?br(e,t):void 0}function yp(e,t,n,i){var s=n.h;e[t]=i?(r,a,o)=>s(r,a,o,i):s}function bp(e,t,n,i,s){var r,a,o=n.h;e[t]=(l,c,h)=>o(l,c,h,a||(a=Pr(uu,yp,bp,i).da),r||(r=Mp(i)),s)}function Mp(e){var t=e[If];if(t!=null)return t;var n=Pr(uu,yp,bp,e);return t=n.wa?(i,s)=>C_(i,s,n):(i,s)=>{t:{b_();try{for(;y_(s)&&s.i!=4;){let u=s.l,f=n[u];if(f==null){let p=n.ja;if(p){let x=p[u];if(x){let g=yw(x);g!=null&&(f=n[u]=g)}}}if(f==null||!f(s,i,u)){var r=s;let p=r.o;if(Ah(r),r.ra)var a=void 0;else{let x=r.h.h-p;r.h.h=p,a=__(r.h,x)}r=void 0;var o=i,l=u,c=a;c&&((r=o[Vi]??(o[Vi]=new Af))[l]??(r[l]=[])).push(c)}}let d=eu(i);d&&(d.h=n.Ea[Og]);var h=!0;break t}catch(d){throw d instanceof RangeError?new SyntaxError:d}finally{Ea>0&&Ea--}h=void 0}return h},e[If]=t,e[Og]=vw.bind(e),t}function vw(e,t,n,i){var s=this[uu],r=this[If],a=br(void 0,s.da),o=eu(e);if(o){var l=!1,c=s.ja;if(c){if(s=(h,d,u)=>{if(u.length!==0)if(c[d])for(let f of u){h=x_(f);try{l=!0,r(a,h)}finally{v_(h)}}else i?.(e,d,u)},t==null)Oh(o,s);else if(o!=null){let h=o[t];h&&s(o,t,h)}if(l){let h=0|e[Wt];if(2&h&&2048&h&&!n?.lb)throw Error();let d=Ua(h),u=(f,p)=>{if(Hi(e,f,d)!=null){if(n?.kb===1)return;throw Error()}p!=null&&(h=tn(e,h,f,p,d)),delete o[f]};t==null?X1(a,0|a[Wt],(f,p)=>{u(f,p)}):u(t,Hi(a,t,d))}}}}function yw(e){var t=(e=I_(e))[0].h;if(e=e[1]){let n=Mp(e),i=Pr(uu,yp,bp,e).da;return(s,r,a)=>t(s,r,a,i,n)}return t}function du(e,t,n){e[t]=n.i}function fu(e,t,n,i){var s,r,a=n.i;e[t]=(o,l,c)=>a(o,l,c,r||(r=Pr(hu,du,fu,i).da),s||(s=L_(i)))}function L_(e){var t=e[Fg];if(!t){let n=Pr(hu,du,fu,e);t=(i,s)=>N_(i,s,n),e[Fg]=t}return t}function N_(e,t,n){X1(e,0|e[Wt],(i,s)=>{if(s!=null){var r=(function(a,o){var l=a[o];if(l)return l;if((l=a.ja)&&(l=l[o])){var c=(l=I_(l))[0].i;if(l=l[1]){let h=L_(l),d=Pr(hu,du,fu,l).da;l=a.wa?R_(d,h):(u,f,p)=>c(u,f,p,d,h)}else l=c;return a[o]=l}})(n,i);r?r(t,s,i):i<500||Sa(yf,3)}}),(e=eu(e))&&Oh(e,(i,s,r)=>{for(Ca(t,t.h.end()),i=0;i<r.length;i++)Ca(t,Zf(r[i])||new Uint8Array(0))})}var bw=on(0);function bs(e,t,n){if(Array.isArray(t)){var i=0|t[Wt];if(4&i)return t;for(var s=0,r=0;s<t.length;s++){let a=e(t[s]);a!=null&&(t[r++]=a)}return r<s&&(t.length=r),e=1|i,n&&(e=-1537&e|4),e!==i&&en(t,e),n&&2&e&&Object.freeze(t),t}}var D_=(e,t)=>{var n=new fw;N_(e.B,n,Pr(hu,du,fu,t)),Ca(n,n.h.end()),e=new Uint8Array(n.i);var i=(t=n.l).length,s=0;for(let r=0;r<i;r++){let a=t[r];e.set(a,s),s+=a.length}return n.l=[e],e};function Ze(e,t,n){return new za(e,t,n)}function Ms(e,t,n){return new za(e,t,n)}function cn(e,t,n){tn(e,0|e[Wt],t,n,Ua(0|e[Wt]))}var Mw=cu(function(e,t,n,i,s){if(e.i!==2)return!1;if(e=Ai(e=ll(e,br([void 0,void 0],i),s)),s=Ua(i=0|t[Wt]),2&i)throw Error();var r=Hi(t,n,s);if(r instanceof xs)2&r.N?((r=r.fa()).push(e),tn(t,i,n,r,s)):r.fb(e);else if(Array.isArray(r)){var a=0|r[Wt];8192&a||en(r,a|=8192),2&a&&tn(t,i,n,r=u_(r),s),r.push(e)}else tn(t,i,n,Qo([e]),s);return!0},function(e,t,n,i,s){if(t instanceof xs)t.forEach((r,a)=>{Wh(e,n,br([a,r],i),s)});else if(Array.isArray(t)){for(let r=0;r<t.length;r++){let a=t[r];Array.isArray(a)&&Wh(e,n,br(a,i),s)}Qo(t)}});function U_(e,t,n){(t=Jn(t))!=null&&(Nn(e,n,5),e=e.h,jf(t),nl(e,Se))}function Sp(e,t,n){(t=ep(t))!=null&&(A_(t),w_(e,n,t))}function F_(e,t,n){(t=Cr(t))!=null&&t!=null&&(Nn(e,n,0),hl(e.h,t))}function O_(e,t,n){(t=t==null||typeof t=="boolean"?t:typeof t=="number"?!!t:void 0)!=null&&(Nn(e,n,0),e.h.h.push(t?1:0))}function B_(e,t,n){(t=vn(t))!=null&&ul(e,n,D1(t))}function k_(e,t,n,i,s){Wh(e,n,P_(t,i),s)}function wp(e,t,n){(t=n_(t))!=null&&ul(e,n,su(t,!0).buffer)}function z_(e,t,n){(t=j1(t))!=null&&t!=null&&(Nn(e,n,0),ka(e.h,t))}function G_(e,t,n){(t=Cr(t))!=null&&(t=parseInt(t,10),Nn(e,n,0),hl(e.h,t))}function V_(e,t,n){return(e.i===5||e.i===2)&&(t=$s(t,0|t[Wt],n),e.i==2?cl(e,zh,t):t.push(zh(e.h)),!0)}function H_(e,t,n){return e.i===0&&(cn(t,n,kh(e.h)),!0)}function W_(e,t,n){return(e.i===0||e.i===2)&&(t=$s(t,0|t[Wt],n),e.i==2?cl(e,vs,t):t.push(vs(e.h)),!0)}function X_(e,t,n){return e.i===2&&(cn(t,n,(e=fp(e))===wr()?void 0:e),!0)}var Bg=Ze(function(e,t,n){if(e.i!==1)return!1;var i=e.h;e=Rf(i);var s=Rf(i);i=2*(s>>31)+1;var r=s>>>20&2047;return e=4294967296*(1048575&s)+e,cn(t,n,r==2047?e?NaN:i*(1/0):r==0?5e-324*i*e:i*Math.pow(2,r-1075)*(e+4503599627370496)),!0},function(e,t,n){(t=Jn(t))!=null&&(Nn(e,n,1),e=e.h,(n=$1||($1=new DataView(new ArrayBuffer(8)))).setFloat64(0,+t,!0),Se=n.getUint32(0,!0),Le=n.getUint32(4,!0),nl(e,Se),nl(e,Le))},gw),$e=Ze(function(e,t,n){return e.i===5&&(cn(t,n,zh(e.h)),!0)},U_,ou),Sw=Ms(V_,function(e,t,n){if((t=bs(Jn,t,!0))!=null)for(let a=0;a<t.length;a++){var i=e,s=n,r=t[a];r!=null&&(Nn(i,s,5),i=i.h,jf(r),nl(i,Se))}},ou),Ap=Ms(V_,function(e,t,n){if((t=bs(Jn,t,!0))!=null&&t.length){Nn(e,n,2),ka(e.h,4*t.length);for(let i=0;i<t.length;i++)n=e.h,jf(t[i]),nl(n,Se)}},ou),q_=Ze(function(e,t,n){return e.i===5&&(cn(t,n,(e=zh(e.h))===0?void 0:e),!0)},U_,ou),qo=Ze(function(e,t,n){return H_(e,t,n)},Sp,au),Oe=Ze(function(e,t,n){return H_(e,t,n)},Sp,au),ww=Ms(function(e,t,n){return e.i!==0&&e.i!==2?e=!1:(t=$s(t,0|t[Wt],n),e.i==2?cl(e,kh,t):t.push(kh(e.h)),e=!0),e},function(e,t,n){if((t=bs(ep,t,!1))!=null)for(let i=0;i<t.length;i++)w_(e,n,t[i])},au),Th=Ze(function(e,t,n){return e.i!==0?t=!1:(cn(t,n,(e=kh(e.h))===bw?void 0:e),t=!0),t},Sp,au),Xh=Ze(function(e,t,n){return e.i!==0?e=!1:(cn(t,n,hp(e.h,kS)),e=!0),e},function(e,t,n){if((t=VS(t))!=null&&(typeof t=="string"&&Pg(t),t!=null))switch(Nn(e,n,0),typeof t){case"number":e=e.h,Er(t),_s(e,Se,Le);break;case"bigint":n=S_(t,Vh,ow),_s(e.h,n.i,n.h);break;default:n=Pg(t),_s(e.h,n.i,n.h)}},pw),de=Ze(function(e,t,n){return e.i===0&&(cn(t,n,vs(e.h)),!0)},F_,ru),kg=Ms(W_,function(e,t,n){if((t=bs(Cr,t,!0))!=null)for(let a=0;a<t.length;a++){var i=e,s=n,r=t[a];r!=null&&(Nn(i,s,0),hl(i.h,r))}},ru),Ga=Ms(W_,function(e,t,n){if((t=bs(Cr,t,!0))!=null&&t.length){n=pp(e,n);for(let i=0;i<t.length;i++)hl(e.h,t[i]);mp(e,n)}},ru),vr=Ze(function(e,t,n){return e.i===0&&(cn(t,n,(e=vs(e.h))===0?void 0:e),!0)},F_,ru),ne=Ze(function(e,t,n){return e.i===0&&(cn(t,n,up(e.h)),!0)},O_,T_),Vs=Ze(function(e,t,n){return e.i===0&&(cn(t,n,(e=up(e.h))===!1?void 0:e),!0)},O_,T_),an=Ms(function(e,t,n){return e.i===2&&(e=dp(e),$s(t,0|t[Wt],n).push(e),!0)},function(e,t,n){if((t=bs(vn,t,!0))!=null)for(let a=0;a<t.length;a++){var i=e,s=n,r=t[a];r!=null&&ul(i,s,D1(r))}},_p),ds=Ze(function(e,t,n){return e.i===2&&(cn(t,n,(e=dp(e))===""?void 0:e),!0)},B_,_p),At=Ze(function(e,t,n){return e.i===2&&(cn(t,n,dp(e)),!0)},B_,_p),Ue=(function(e,t,n=gp){return new za(e,t,n)})(function(e,t,n,i,s){return e.i===2&&(i=br(void 0,i),$s(t,0|t[Wt],n).push(i),ll(e,i,s),!0)},function(e,t,n,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)k_(e,t[r],n,i,s);1&(e=0|t[Wt])||en(t,1|e)}}),ve=cu(function(e,t,n,i,s,r){if(e.i!==2)return!1;var a=0|t[Wt];return f_(t,a,r,n,Ua(a)),ll(e,t=cp(t,i,n),s),!0},k_),xa=Ze(function(e,t,n){return e.i===2&&(cn(t,n,fp(e)),!0)},wp,lu),$_=Ms(function(e,t,n){return e.i===2&&(e=fp(e),$s(t,0|t[Wt],n).push(e),!0)},function(e,t,n){if((t=bs(n_,t,!1))!=null)for(let a=0;a<t.length;a++){var i=e,s=n,r=t[a];r!=null&&ul(i,s,su(r,!0).buffer)}},lu),Y_=Ze(function(e,t,n){return e.i===0&&(cn(t,n,Xi(e.h)),!0)},z_,xp),Aw=Ms(function(e,t,n){return(e.i===0||e.i===2)&&(t=$s(t,0|t[Wt],n),e.i==2?cl(e,Xi,t):t.push(Xi(e.h)),!0)},function(e,t,n){if((t=bs(j1,t,!0))!=null)for(let a=0;a<t.length;a++){var i=e,s=n,r=t[a];r!=null&&(Nn(i,s,0),ka(i.h,r))}},xp),Tw=Ze(function(e,t,n){return e.i===0&&(cn(t,n,(e=Xi(e.h))===0?void 0:e),!0)},z_,xp),Ht=Ze(function(e,t,n){return e.i===0&&(cn(t,n,vs(e.h)),!0)},G_,vp),Eh=Ze(function(e,t,n){return e.i===0&&(cn(t,n,(e=vs(e.h))===0?void 0:e),!0)},G_,vp),Ew=Ze(function(e,t,n){return e.i!==0?e=!1:(cn(t,n,(function(i){return hp(i,(s,r)=>{var a=-(1&s);return Z1(s=(s>>>1|r<<31)^a,r>>>1^a)})})(e.h)),e=!0),e},function(e,t,n){if((t=ep(t))!=null&&(A_(t),t!=null))switch(Nn(e,n,0),typeof t){case"number":e=e.h,t=(n=t)<0,Mf(n=2*Math.abs(n)),n=Se;let i=Le;t&&(n==0?i==0?i=n=4294967295:(i--,n=4294967295):n--),_s(e,Se=n,Le=i);break;case"bigint":e=e.h,t=t<<BigInt(1)^t>>BigInt(63),Se=Number(BigInt.asUintN(32,t)),Le=Number(BigInt.asUintN(32,t>>BigInt(32))),_s(e,Se,Le);break;default:uw(e.h,t)}},mw),Pf=class{constructor(t,n){var i=ei;this.h=t,this.i=n,this.o=Te,this.u=Kt,this.defaultValue=void 0,this.l=i.ib!=null?q1:void 0}register(){jh(this)}};function $i(e,t){return new Pf(e,t)}function Ys(e,t){return(n,i)=>{t:{let r={ma:!0};i&&Object.assign(r,i),n=x_(n,void 0,void 0,r);try{let a=new e,o=a.B;Mp(t)(o,n);var s=a;break t}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{v_(n)}s=void 0}return s}}function Tp(e){return t=>D_(t,e)}function dl(e){return function(){return D_(this,e)}}var Cw=[0,xa,$_,ne,At],Rw=[0,ds,[0,Eh,[0,Th,vr],Eh,-1,[0,Ht],Eh,-1],Ze(X_,wp,lu)],ff,zg=class extends Ft{constructor(e){super(e)}},Gg=[0,ds,Ze(X_,function(e,t,n){if(t!=null){if(t instanceof Ft){let i=t.mb;return void(i?(t=i(t),t!=null&&ul(e,n,su(t,!0).buffer)):Sa(yf,3))}if(Array.isArray(t))return void Sa(yf,3)}wp(e,t,n)},lu)],Iw=[0,1,[0,12,de,10,ne],[0,7,[0,de,-1]]],Vg=globalThis.trustedTypes,Pw=class{constructor(e){this.h=e}toString(){return this.h+""}};function Hg(e){var t;return ff===void 0&&(ff=(function(){var n=null;if(!Vg)return n;try{let i=s=>s;n=Vg.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),e=(t=ff)?t.createScriptURL(e):e,new Pw(e)}function gr(e,...t){if(t.length===0)return Hg(e[0]);var n=e[0];for(let i=0;i<t.length;i++)n+=encodeURIComponent(t[i])+e[i+1];return Hg(n)}var Z_=[0,de,Ht,ne,-1,Ga,Ht,-1,ne,-1],K_=[0,Ht,-1,ne],j_=class extends Ft{constructor(e){super(e)}},J_=[0,ne,At,ne,Ht,-1,Ms(function(e,t,n){return(e.i===0||e.i===2)&&(t=$s(t,0|t[Wt],n),e.i==2?cl(e,sw,t):t.push(vs(e.h)),!0)},function(e,t,n){if((t=bs(Cr,t,!0))!=null&&t.length){n=pp(e,n);for(let i=0;i<t.length;i++)hl(e.h,t[i]);mp(e,n)}},vp),At,-1,[0,ne,-1],Ht,ne,-1,K_],Lw=class extends Ft{constructor(e){super(e)}},Nw=class extends Ft{constructor(e){super(e)}},Q_=class extends Ft{constructor(e){super(e)}h(){return o_(this,9)}},tx=[0,3,ne,-1,2,[0,[2],de,ve,[0,Y_]],[0,Ht,ne,Ht,ne,Ht,4,[0,ne,At,-1,ne,de,-1,ne],Ht,ne,-4,Ht,an,ne,an,ne,-1,de,ne,-3,[0,ne,de],[0,At,de,-1],[0,ne],[0,ne,-1],[0,ne,de,-1]],[0,[3,4],At,-1,ve,[0,de],ve,[0,Ht,-2]],[0],At,ne],ex=[0,At,-2],Wg=class extends Ft{constructor(e){super(e)}},nx=[0],Dw=class extends Ft{constructor(e){super(e)}},ix=[0,de,ne,1,ne,-4],ei=class extends Ft{constructor(e){super(e,2)}},ln={};ln[336783863]=[0,At,ne,-1,de,[0,[1,2,3,4,5,6,7,8,9],ve,nx,ve,J_,ve,ex,ve,ix,ve,Z_,ve,[0,At,-2],ve,[0,At,Ht],ve,tx,ve,K_],[0,At],ne,[0,[1,3],[2,4],ve,[0,Ga],-1,ve,[0,an],-1,Ue,[0,At,-1]],At];var Xg=[0,Th,-1,Vs,-3,Th,Ga,ds,vr,Th,-1,Vs,vr,Vs,-2,ds];function ze(e,t){iu(e,3,t)}function ye(e,t){iu(e,4,t)}var zn=class extends Ft{constructor(e){super(e,500)}A(e){return Kt(this,0,7,e)}},jo=[-1,{}],qg=[0,At,1,jo],$g=[0,At,an,jo];function pi(e,t){el(e,1,zn,t)}function Xe(e,t){iu(e,10,t)}function Re(e,t){iu(e,15,t)}var ni=class extends Ft{constructor(e){super(e,500)}A(e){return Kt(this,0,1001,e)}},sx=[-500,Ue,[-500,ds,-1,an,-3,[-2,ln,ne],Ue,Gg,vr,-1,qg,$g,Ue,[0,ds,Vs],ds,Xg,vr,an,987,an],4,Ue,[-500,At,-1,[-1,{}],998,At],Ue,[-500,At,an,-1,[-2,{},ne],997,an,-1],vr,Ue,[-500,At,an,jo,998,an],an,vr,qg,$g,Ue,[0,ds,-1,jo],an,-2,Xg,ds,-1,Vs,[0,Vs,Tw],978,jo,Ue,Gg];ni.prototype.h=dl(sx);var Uw=Ys(ni,sx),Fw=class extends Ft{constructor(e){super(e)}},rx=class extends Ft{constructor(e){super(e)}h(){return Ir(this,Fw,1)}},ax=[0,Ue,[0,de,$e,At,-1]],pu=Ys(rx,ax),Ow=class extends Ft{constructor(e){super(e)}},Bw=class extends Ft{constructor(e){super(e)}},pf=class extends Ft{constructor(e){super(e)}l(){return Te(this,Ow,2)}h(){return Ir(this,Bw,5)}},ox=Ys(class extends Ft{constructor(e){super(e)}},[0,an,Ga,Ap,[0,Ht,[0,de,-3],[0,$e,-3],[0,de,-1,[0,Ue,[0,de,-2]]],Ue,[0,$e,-1,At,$e]],At,-1,Oe,Ue,[0,de,$e],an,Oe]),kw=class extends Ft{constructor(e){super(e)}},va=Ys(class extends Ft{constructor(e){super(e)}},[0,Ue,[0,$e,-4]]),zw=class extends Ft{constructor(e){super(e)}},fl=Ys(class extends Ft{constructor(e){super(e)}},[0,Ue,[0,$e,-4]]),Gw=class extends Ft{constructor(e){super(e)}},Vw=[0,de,-1,Ap,Ht],lx=class extends Ft{constructor(e){super(e)}};lx.prototype.h=dl([0,$e,-4,Oe]);var Hw=class extends Ft{constructor(e){super(e)}},Ww=Ys(class extends Ft{constructor(e){super(e)}},[0,Ue,[0,1,de,At,ax],Oe]),Xw=class extends Ft{constructor(e){super(e)}},qw=class extends Ft{constructor(e){super(e)}h(){var e=ke(this,1,void 0,h_);return e??wr()}},$w=class extends Ft{constructor(e){super(e)}},Ch=[1,2],Yw=Ys(class extends Ft{constructor(e){super(e)}},[0,Ue,[0,Ch,ve,[0,Ap],ve,[0,xa],de,At],Oe]),Ep=class extends Ft{constructor(e){super(e)}},cx=[0,At,de,$e,an,-1],Yg=class extends Ft{constructor(e){super(e)}},Zw=[0,ne,-1],qh=class extends Ft{constructor(e){super(e)}h(){return l_(this,2,ms)}l(){return Ef(this,Q_,6,ms)}},ms=[1,2,3,4,5,6],$h=class extends Ft{constructor(e){super(e)}h(){return ke(this,1,void 0,h_)!=null}l(){return vn(ke(this,2))!=null}},qe=class extends Ft{constructor(e){super(e)}},hx=[0,xa,At,[0,de,Oe,-1],[0,Xh,Oe]],Ye=[0,hx,ne,[0,ms,ve,ix,ve,J_,ve,Z_,ve,nx,ve,ex,ve,tx],Ht],Kw=Tp(Ye),mu=class extends Ft{constructor(e){super(e)}},Cp=[0,Ye,$e,-1,de],jw=$i(502141897,mu);ln[502141897]=Cp;var Jw=Ys(class extends Ft{constructor(e){super(e)}},[0,[0,Ht,-1,Sw,Aw],Vw]),ux=class extends Ft{constructor(e){super(e)}},dx=class extends Ft{constructor(e){super(e)}},Lf=[0,Ye,$e,[0,Ye],ne],Qw=$i(508968150,dx);ln[508968150]=[0,Ye,Cp,Lf,$e,[0,[0,hx]]],ln[508968149]=Lf;var ga=class extends Ft{constructor(e){super(e)}l(){return Te(this,Ep,2)}h(){le(this,2)}},fx=[0,Ye,cx];ln[478825465]=fx;var tA=class extends Ft{constructor(e){super(e)}},px=class extends Ft{constructor(e){super(e)}},Rp=class extends Ft{constructor(e){super(e)}},Ip=class extends Ft{constructor(e){super(e)}},mx=class extends Ft{constructor(e){super(e)}},Zg=[0,Ye,[0,Ye],fx,-1],gx=[0,Ye,$e,de],Pp=[0,Ye,$e],_x=[0,Ye,gx,Pp,$e],eA=$i(479097054,mx);ln[479097054]=[0,Ye,_x,Zg],ln[463370452]=Zg,ln[464864288]=gx;var nA=$i(462713202,Ip);ln[462713202]=_x,ln[474472470]=Pp;var iA=class extends Ft{constructor(e){super(e)}},xx=class extends Ft{constructor(e){super(e)}},vx=class extends Ft{constructor(e){super(e)}},yx=class extends Ft{constructor(e){super(e)}},Lp=[0,Ye,$e,-1,de],Nf=[0,Ye,$e,ne];yx.prototype.h=dl([0,Ye,Pp,[0,Ye],Cp,Lf,Lp,Nf]);var bx=class extends Ft{constructor(e){super(e)}},sA=$i(456383383,bx);ln[456383383]=[0,Ye,cx];var Mx=class extends Ft{constructor(e){super(e)}},rA=$i(476348187,Mx);ln[476348187]=[0,Ye,Zw];var Sx=class extends Ft{constructor(e){super(e)}},Kg=class extends Ft{constructor(e){super(e)}},wx=[0,Ht,-1],aA=$i(458105876,class extends Ft{constructor(e){super(e)}h(){var e=this.B,t=0|e[Wt],n=Pn(this,t);return e=(function(i,s,r,a){var o=Kg;!a&&Ba(i)&&(r=0|(s=i.B)[Wt]);var l=Hi(s,2);if(i=!1,l==null){if(a)return Eg();l=[]}else if(l.constructor===xs){if(!(2&l.N)||a)return l;l=l.fa()}else Array.isArray(l)?i=!!(2&l[Wt]):l=[];if(a){if(!l.length)return Eg();i||(i=!0,Da(l))}else i&&(i=!1,Qo(l),l=u_(l));return!i&&32&r&&sl(l,32),r=tn(s,r,2,a=new xs(l,o,HS,void 0)),i||qs(s,r),a})(this,e,t,n),!n&&Kg&&(e.Fa=!0),e}});ln[458105876]=[0,wx,Mw,[!0,Oe,[0,At,-1,an]],[0,Ga,ne,Ht],ne];var Np=class extends Ft{constructor(e){super(e)}},Ax=$i(458105758,Np);ln[458105758]=[0,Ye,At,wx];var oA=class extends Ft{constructor(e){super(e)}},lA=class extends Ft{constructor(e){super(e)}},cA=class extends Ft{constructor(e){super(e)}},hA=Tp([0,Ue,[0,Eh,Ue,[0,q_,-1],Vs]]),mf=class extends Ft{constructor(e){super(e)}},jg=[0,q_,-1,Vs],uA=class extends Ft{constructor(e){super(e)}},Tx=class extends Ft{constructor(e){super(e)}},Df=[1,2];Tx.prototype.h=dl([0,Df,ve,jg,ve,[0,Ue,jg]]);var Ex=class extends Ft{constructor(e){super(e)}},dA=$i(443442058,Ex);ln[443442058]=[0,Ye,At,de,$e,an,-1,ne,$e],ln[514774813]=Lp;var Cx=class extends Ft{constructor(e){super(e)}},fA=$i(516587230,Cx);function Uf(e,t){return t=t?t.clone():new Ep,e.displayNamesLocale!==void 0?le(t,1,ps(e.displayNamesLocale)):e.displayNamesLocale===void 0&&le(t,1),e.maxResults!==void 0?Wi(t,2,e.maxResults):"maxResults"in e&&le(t,2),e.scoreThreshold!==void 0?jt(t,3,e.scoreThreshold):"scoreThreshold"in e&&le(t,3),e.categoryAllowlist!==void 0?Bh(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&le(t,4),e.categoryDenylist!==void 0?Bh(t,5,e.categoryDenylist):"categoryDenylist"in e&&le(t,5),t}function Rx(e){var t=Number(e);return Number.isSafeInteger(t)?t:String(e)}function Dp(e,t=-1,n=""){return{categories:e.map(i=>({index:di(i,1)??0??-1,score:In(i,2)??0,categoryName:vn(ke(i,3))??""??"",displayName:vn(ke(i,4))??""??""})),headIndex:t,headName:n}}function pA(e){var t={classifications:Ir(e,Hw,1).map(n=>Dp(Te(n,rx,4)?.h()??[],di(n,2)??0,vn(ke(n,3))??""))};return(function(n){return n==null?n:typeof n=="bigint"?(bf(n)?n=Number(n):(n=yr(64,n),n=bf(n)?Number(n):String(n)),n):Fa(n)?typeof n=="number"?tp(n):Uh(n):void 0})(ke(e,2,void 0,Fh))!=null&&(t.timestampMs=Rx(ke(e,2,void 0,Fh)??a_)),t}function Ix(e){var t=xr(e,3,Jn),n=xr(e,2,Cr),i=xr(e,1,vn),s=xr(e,9,vn),r={categories:[],keypoints:[]};for(let a=0;a<t.length;a++)r.categories.push({score:t[a],index:n[a]??-1,categoryName:i[a]??"",displayName:s[a]??""});if((t=Te(e,pf,4)?.l())&&(r.boundingBox={originX:di(t,1,zs)??0,originY:di(t,2,zs)??0,width:di(t,3,zs)??0,height:di(t,4,zs)??0,angle:0}),Te(e,pf,4)?.h().length)for(let a of Te(e,pf,4).h())r.keypoints.push({x:ke(a,1,zs,Jn)??0,y:ke(a,2,zs,Jn)??0,score:ke(a,4,zs,Jn)??0,label:vn(ke(a,3,zs))??""});return r}function pl(e){var t=[];for(let n of Ir(e,zw,1))e={x:In(n,1)??0,y:In(n,2)??0,z:In(n,3)??0,visibility:In(n,4)??0},ke(n,5,void 0,Jn)!=null&&(e.presence=In(n,5)??0),t.push(e);return t}function ya(e){var t=[];for(let n of Ir(e,kw,1))e={x:In(n,1)??0,y:In(n,2)??0,z:In(n,3)??0,visibility:In(n,4)??0},ke(n,5,void 0,Jn)!=null&&(e.presence=In(n,5)??0),t.push(e);return t}function Jg(e){return Array.from(e,t=>t>127?t-256:t)}function Qg(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);var n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}function _r(e,t,n){return n=`wasm${n?"_module":""}_internal`,Promise.resolve({wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`})}ln[516587230]=[0,Ye,Lp,Nf,$e],ln[518928384]=Nf;var us=class{};function t1(e){return le(new Ff,1,gs(e))}us.forVisionTasks=function(e,t=!1){return _r("vision",e??gr``,t)},us.forLiteRtLmTextTasks=function(e,t=!1){return _r("litertlm_text",e??gr``,t)},us.forTextTasks=function(e,t=!1){return _r("text",e??gr``,t)},us.forRetrievalTasks=function(e,t=!1){return _r("retrieval",e??gr``,t)},us.forGenAiTasks=function(e,t=!1){return _r("genai",e??gr``,t)},us.forDecisionTasks=function(e,t=!1){return _r("decision",e??gr``,t)},us.forAudioTasks=function(e,t=!1){return _r("audio",e??gr``,t)};var Ff=class extends Ft{constructor(e){super(e)}},mA=class extends Ft{constructor(e){super(e)}},e1=[0,Ht,2,Xh,-2,Oe,Ue,[0,Ht,Oe]],gA=class extends Ft{constructor(e){super(e)}},_A=class extends Ft{constructor(e){super(e)}};function Of(e,t){return le(e,1,gs(t))}function Bf(e,t){return le(e,2,gs(t))}var kf=class extends Ft{constructor(e){super(e)}},Yh=[3,4,5,6,7],xA=class extends Ft{constructor(e){super(e)}},Px=class extends Ft{constructor(e){super(e)}};Px.prototype.h=dl([0,[0,Ht,At,-3,Ht],[0,Yh,Ht,-1,ve,[0,Ht,At,Xh],ve,e1,ve,[0,1,e1],ve,[0,Ht],ve,[0,Ht,At,Xh]]]);var vA=class{constructor(){this.h=typeof AbortController<"u"}async send(e,t,n){var i=this.h?new AbortController:void 0,s=i&&e.la>0?setTimeout(()=>{i.abort()},e.la):void 0;try{let r=await fetch(e.url,{method:e.bb,headers:{...e.ab},...e.body&&{body:e.body},...e.withCredentials&&{credentials:"include"},signal:e.la&&i?i.signal:null});r.ok?t?.(await r.text()):n?.(r.status)}catch(r){r?.name==="AbortError"?n?.(408):n?.(0)}finally{clearTimeout(s)}}},yA=class extends Ft{constructor(e){super(e,37)}},n1=[-4,{},Iw,Ht,Rw],i1=[0,At,Ht,1,At,-1,Ht,1,Ht,1,Oe],s1=[0,Ht,At,-2],r1=[0,At,Ht],a1=[0,At,Ht],o1=[0,ne,-3],l1=[0,Ht,At,-1,Oe,de,-1,At,-5,Ue,[0,At,-4],-1,ne,[0,ne,-3],Ht],bA=class extends Ft{constructor(e){super(e,19)}},MA=Tp([-19,{},[0,Ht,1,[0,At,-6,Oe,de,At,-1,Oe],1,[0,At,1,At,-5],At,-1,[0,Ht,At,-8],[0,At,-3],[0,At,Ht,At,-2],[0,At,-1,Ht,At,-1,Ht,At,-1,[0,Ue,[0,At,-1],ne,At,-5],[0,Ht,ne,de,-2]],Oe,[0,At,-3,Oe,de,At,-1],[0,Ht,At,-1],[0,At,-9],[0,At,-6,Ht,At,1,At,ne,Ht,-1,ne,At,-2,Ht,At,Ht,At,de,-1],1,[0,Ht],1,[0,At,-4],1,i1,[0,[1,2,3,4,5,6],ve,i1,ve,r1,ve,a1,ve,[0,Ht],ve,l1,ve,s1],r1,a1,l1,[0,[0,Ht,At,-1,Oe,de,-1,At,-4,Ue,[0,At,-4],-1,1,o1],[0,Ht,At,-1,Oe,de,-1,At,-4,o1]],s1,[0,At,[0,de,-3,Ht],Ht,-2,[0,de,-1],ne],4,[0,At,Ht,At,-1,Oe,Ht,At,-1,Ht,de,-1]],Ht,Ue,[-37,{},qo,At,Ue,[0,At,-1],xa,1,xa,[0,an,-1,kg,ww,-1],At,[0,de,At,-1],ne,de,Oe,At,-1,Ew,Cw,qo,xa,Ht,kg,Oe,-1,[0,Ht,-1],At,ne,At,Ga,At,-1,Bg,1,Bg,n1,ne,[0,Ht,[0,$e,de,-2],[0,$e]],[0,Ht,Oe]],qo,$_,At,-1,qo,Ht,-1,[0,ne,-1,Ht,ne],[0,Oe,-1,At],[0,qo,ne,Oe],Oe,1,Y_,1,n1]),SA=class{constructor(e){this.i=[],this.o=new vA,this.l=e??"",this.h=setInterval(()=>{this.flush()},6e4)}close(){this.h!==void 0&&(clearInterval(this.h),this.h=void 0),this.flush()}flush(e,t){if(this.error)t?.("net-send-failed");else if(this.i.length===0)e?.();else{var n=this.i;this.i=[],n=(function(i){var s=new bA;return Tf(s=le(s,2,gs(1786)),3,i)})(n),n=MA(n),this.o.send({url:"https://odml.pa.googleapis.com/v1/log",bb:"POST",la:1e4,body:n,gb:2,ab:{"Content-Type":"application/x-protobuf","x-goog-api-key":this.l},withCredentials:!1},()=>{e?.()},i=>{this.error=Error(`Logging failed with HTTP error: ${i}`),this.i=[],this.h!==void 0&&(clearInterval(this.h),this.h=void 0),t?.("net-send-failed",i)})}}},Zh=class{constructor(){this.ba=this.V=this.Y=this.S=this.W=this.U=this.R=0}};function zf(e,t){var n=new Px;n=Kt(n,0,1,e.C),n=Kt(n,0,2,t),t=le(t=new yA,6,Jh(n=n.h(),!1)),(e=e.m).error||e.i.push(t)}function c1(e,t){var n={R:t.R-e.l.R,U:t.U-e.l.U,W:t.W-e.l.W,S:t.S-e.l.S,Y:t.Y-e.l.Y,V:t.V,ba:t.ba},i=Bf(Of(new kf,e.D),1);n=Lx(e,n),zf(e,i=wi(i,4,Yh,n)),e.l=t}function Lx(e,t){var n=new mA;return e=wh(e=uf(e=le(n,1,gs(e.F)),7,t.S),5,t.V),e=wh(e,6,t.ba),t.W>0&&wh(e,4,t.Y/t.W),t.R!==0&&(n=uf(n=t1(3),2,t.R),el(e,8,Ff,n)),t.U!==0&&(t=uf(n=t1(4),2,t.U),el(e,8,Ff,t)),e}var wA=class{constructor(e,t,n){this.v=performance.now(),this.o=performance.now(),this.i=new Map,this.u=0,this.h=new Zh,this.l=new Zh,this.m=new SA(n),this.D=(function(i){switch(i){case"AudioClassifier":return 4;case"AudioEmbedder":return 5;case"TextClassifier":return 6;case"TextEmbedder":return 7;case"GestureRecognizer":return 8;case"HandDetector":return 9;case"HandLandmarker":return 10;case"ImageClassifier":return 11;case"ImageEmbedder":return 12;case"ImageSegmenter":return 13;case"ObjectDetector":return 14;case"FaceDetector":return 15;case"FaceLandmarker":return 16;case"InteractiveSegmenter":case"InteractiveSegmenterLegacy":return 18;case"HolisticLandmarker":return 20;case"LlmInference":return 21;case"LanguageDetector":return 22;case"PoseLandmarker":return 23;case"UniversalEmbedder":return 28;case"SemanticRetriever":return 29;case"DecisionMaker":return 30;case"TextSummarizer":return 26;case"TextProofreader":return 27;case"AudioTranscriber":return 31;case"TextToSpeech":return 32;default:return 0}})(e),this.F=(function(i){switch(i){case"IMAGE":return 11;case"VIDEO":return 12;case"LIVE_STREAM":return 13;case"AUDIO_CLIPS":return 14;case"AUDIO_STREAM":return 15;default:return 10}})(t),e=new xA,typeof navigator>"u"?t=0:(t=navigator.userAgent,t=/Android/i.test(t)?1:/iPhone|iPad|iPod/i.test(t)?2:/Windows/i.test(t)?5:/Macintosh/i.test(t)?4:/Linux/i.test(t)?3:0),e=le(e,1,gs(t)),e=le(e,2,ps("")),e=le(e,3,ps("")),e=le(e,4,ps("1.2.3")),e=le(e,5,ps("")),this.C=le(e,6,gs((function(){var i=globalThis.__HOST_ENVIRONMENT__;if(typeof i=="string")switch(i){case"ANDROID":return 1;case"IOS":return 2;case"PYTHON":return 3;case"WEB":break;case"FLUTTER":return 5;case"FLUTTER_WEB":return 6;default:return 0}return 4})()))}ya(){var e=new _A;e=wh(e=le(e,1,gs(this.F)),3,performance.now()-this.v),zf(this,e=wi(Bf(Of(new kf,this.D),0),3,Yh,e)),this.o=performance.now()}za(e){var t=this.i.get(e);if(t!==void 0&&(this.i.delete(e),e=performance.now()-t,++this.h.W,this.h.Y+=e,this.h.V=Math.max(this.h.V,e),this.u=Math.max(this.u,e),performance.now()>this.o+3e4)){for(let[n,i]of this.i.entries())e=n,i<t&&(this.h.S++,this.i.delete(e));t={...this.h,ba:performance.now()-this.o},this.h.V=0,this.o=performance.now(),c1(this,t)}}xa(){var e={...this.h,S:this.h.S+this.i.size,V:this.u,ba:performance.now()-this.v};c1(this,e);var t=new gA;t=Kt(t,0,2,e=Lx(this,e)),zf(this,t=wi(e=Bf(Of(new kf,this.D),2),5,Yh,t))}close(){var e=this.m;typeof e.close=="function"?e.close():e.flush()}};function Up(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function h1(e){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise((n,i)=>{t.addEventListener("load",()=>{n()},!1),t.addEventListener("error",s=>{i(s)},!1),document.body.appendChild(t)})}try{importScripts(e.toString())}catch(t){if(!(t instanceof TypeError))throw t;{let n=self.import;n?await n(e.toString()):await import(e.toString())}}}function Fp(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function Zt(e,t,n){e.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.j.stringToNewUTF8(t)),e.j._free(t)}function Nx(e,t,n){if(!e.j.canvas)throw Error("No OpenGL canvas configured.");if(n?e.j._bindTextureToStream(n):e.j._bindTextureToCanvas(),!(n=e.j.canvas.getContext("webgl2")||e.j.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.j.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.j.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);var[i,s]=Fp(t);return!e.l||i===e.j.canvas.width&&s===e.j.canvas.height||(e.j.canvas.width=i,e.j.canvas.height=s),[i,s]}function u1(e,t,n){e.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");var i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.j.stringToNewUTF8(t[s]);t=e.j._malloc(4*i.length),e.j.HEAPU32.set(i,t>>2),n(t);for(let s of i)e.j._free(s);e.j._free(t)}function ki(e,t,n){e.j.simpleListeners=e.j.simpleListeners||{},e.j.simpleListeners[t]=n}function Gs(e,t,n){var i=[];e.j.simpleListeners=e.j.simpleListeners||{},e.j.simpleListeners[t]=(s,r,a)=>{r?(n(i,a),i=[]):i.push(s)}}var Dx=class{constructor(e,t){this.l=!0,this.j=e,this.h=null,this.i=0,this.o=typeof this.j._addIntToInputStream=="function",t!==void 0?this.j.canvas=t:Up()?this.j.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.j.canvas=document.createElement("canvas"))}async initializeGraph(e){var t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){var n=e.length,i=this.j._malloc(n);this.j.HEAPU8.set(e,i),t?this.j._changeBinaryGraph(n,i):this.j._changeTextGraph(n,i),this.j._free(i)}configureAudio(e,t,n,i,s){this.j._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Zt(this,i||"input_audio",r=>{Zt(this,s=s||"audio_header",a=>{this.j._configureAudio(r,a,e,t??0,n)})})}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.j._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.j.gpuOriginForWebTexturesIsBottomLeft=e}ka(e){ki(this,"__graph_config__",t=>{e(t)}),Zt(this,"__graph_config__",t=>{this.j._getGraphConfig(t,void 0)}),delete this.j.simpleListeners.__graph_config__}attachErrorListener(e){this.j.errorListener=e}attachEmptyPacketListener(e,t){this.j.emptyPacketListeners=this.j.emptyPacketListeners||{},this.j.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){var r=4*e.length;this.i!==r&&(this.h&&this.j._free(this.h),this.h=this.j._malloc(r),this.i=r),this.j.HEAPF32.set(e,this.h/4),Zt(this,i,a=>{this.j._addAudioToInputStream(this.h,t,n,a,s)})}addGpuBufferToStream(e,t,n){Zt(this,t,i=>{var[s,r]=Nx(this,e,i);this.j._addBoundTextureToStream(i,s,r,n)})}addBoolToStream(e,t,n){Zt(this,t,i=>{this.j._addBoolToInputStream(e,i,n)})}addDoubleToStream(e,t,n){Zt(this,t,i=>{this.j._addDoubleToInputStream(e,i,n)})}addFloatToStream(e,t,n){Zt(this,t,i=>{this.j._addFloatToInputStream(e,i,n)})}addIntToStream(e,t,n){Zt(this,t,i=>{this.j._addIntToInputStream(e,i,n)})}addUintToStream(e,t,n){Zt(this,t,i=>{this.j._addUintToInputStream(e,i,n)})}addStringToStream(e,t,n){Zt(this,t,i=>{Zt(this,e,s=>{this.j._addStringToInputStream(s,i,n)})})}addStringRecordToStream(e,t,n){Zt(this,t,i=>{u1(this,Object.keys(e),s=>{u1(this,Object.values(e),r=>{this.j._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)})})})}addProtoToStream(e,t,n,i){Zt(this,n,s=>{Zt(this,t,r=>{var a=this.j._malloc(e.length);this.j.HEAPU8.set(e,a),this.j._addProtoToInputStream(a,e.length,r,s,i),this.j._free(a)})})}addEmptyPacketToStream(e,t){Zt(this,e,n=>{this.j._addEmptyPacketToInputStream(n,t)})}addBoolVectorToStream(e,t,n){Zt(this,t,i=>{var s=this.j._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of e)this.j._addBoolVectorEntry(s,r);this.j._addBoolVectorToInputStream(s,i,n)})}addDoubleVectorToStream(e,t,n){Zt(this,t,i=>{var s=this.j._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of e)this.j._addDoubleVectorEntry(s,r);this.j._addDoubleVectorToInputStream(s,i,n)})}addFloatVectorToStream(e,t,n){Zt(this,t,i=>{var s=this.j._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of e)this.j._addFloatVectorEntry(s,r);this.j._addFloatVectorToInputStream(s,i,n)})}addIntVectorToStream(e,t,n){Zt(this,t,i=>{var s=this.j._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of e)this.j._addIntVectorEntry(s,r);this.j._addIntVectorToInputStream(s,i,n)})}addUintVectorToStream(e,t,n){Zt(this,t,i=>{var s=this.j._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of e)this.j._addUintVectorEntry(s,r);this.j._addUintVectorToInputStream(s,i,n)})}addStringVectorToStream(e,t,n){Zt(this,t,i=>{var s=this.j._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of e)Zt(this,r,a=>{this.j._addStringVectorEntry(s,a)});this.j._addStringVectorToInputStream(s,i,n)})}addBoolToInputSidePacket(e,t){Zt(this,t,n=>{this.j._addBoolToInputSidePacket(e,n)})}addDoubleToInputSidePacket(e,t){Zt(this,t,n=>{this.j._addDoubleToInputSidePacket(e,n)})}addFloatToInputSidePacket(e,t){Zt(this,t,n=>{this.j._addFloatToInputSidePacket(e,n)})}addIntToInputSidePacket(e,t){Zt(this,t,n=>{this.j._addIntToInputSidePacket(e,n)})}addUintToInputSidePacket(e,t){Zt(this,t,n=>{this.j._addUintToInputSidePacket(e,n)})}addStringToInputSidePacket(e,t){Zt(this,t,n=>{Zt(this,e,i=>{this.j._addStringToInputSidePacket(i,n)})})}addProtoToInputSidePacket(e,t,n){Zt(this,n,i=>{Zt(this,t,s=>{var r=this.j._malloc(e.length);this.j.HEAPU8.set(e,r),this.j._addProtoToInputSidePacket(r,e.length,s,i),this.j._free(r)})})}addBoolVectorToInputSidePacket(e,t){Zt(this,t,n=>{var i=this.j._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of e)this.j._addBoolVectorEntry(i,s);this.j._addBoolVectorToInputSidePacket(i,n)})}addDoubleVectorToInputSidePacket(e,t){Zt(this,t,n=>{var i=this.j._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of e)this.j._addDoubleVectorEntry(i,s);this.j._addDoubleVectorToInputSidePacket(i,n)})}addFloatVectorToInputSidePacket(e,t){Zt(this,t,n=>{var i=this.j._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of e)this.j._addFloatVectorEntry(i,s);this.j._addFloatVectorToInputSidePacket(i,n)})}addIntVectorToInputSidePacket(e,t){Zt(this,t,n=>{var i=this.j._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of e)this.j._addIntVectorEntry(i,s);this.j._addIntVectorToInputSidePacket(i,n)})}addUintVectorToInputSidePacket(e,t){Zt(this,t,n=>{var i=this.j._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of e)this.j._addUintVectorEntry(i,s);this.j._addUintVectorToInputSidePacket(i,n)})}addStringVectorToInputSidePacket(e,t){Zt(this,t,n=>{var i=this.j._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of e)Zt(this,s,r=>{this.j._addStringVectorEntry(i,r)});this.j._addStringVectorToInputSidePacket(i,n)})}attachBoolListener(e,t){ki(this,e,t),Zt(this,e,n=>{this.j._attachBoolListener(n)})}attachBoolVectorListener(e,t){Gs(this,e,t),Zt(this,e,n=>{this.j._attachBoolVectorListener(n)})}attachIntListener(e,t){ki(this,e,t),Zt(this,e,n=>{this.j._attachIntListener(n)})}attachIntVectorListener(e,t){Gs(this,e,t),Zt(this,e,n=>{this.j._attachIntVectorListener(n)})}attachUintListener(e,t){ki(this,e,t),Zt(this,e,n=>{this.j._attachUintListener(n)})}attachUintVectorListener(e,t){Gs(this,e,t),Zt(this,e,n=>{this.j._attachUintVectorListener(n)})}attachDoubleListener(e,t){ki(this,e,t),Zt(this,e,n=>{this.j._attachDoubleListener(n)})}attachDoubleVectorListener(e,t){Gs(this,e,t),Zt(this,e,n=>{this.j._attachDoubleVectorListener(n)})}attachFloatListener(e,t){ki(this,e,t),Zt(this,e,n=>{this.j._attachFloatListener(n)})}attachFloatVectorListener(e,t){Gs(this,e,t),Zt(this,e,n=>{this.j._attachFloatVectorListener(n)})}attachStringListener(e,t){ki(this,e,t),Zt(this,e,n=>{this.j._attachStringListener(n)})}attachStringVectorListener(e,t){Gs(this,e,t),Zt(this,e,n=>{this.j._attachStringVectorListener(n)})}attachProtoListener(e,t,n){ki(this,e,t),Zt(this,e,i=>{this.j._attachProtoListener(i,n||!1)})}attachProtoVectorListener(e,t,n){Gs(this,e,t),Zt(this,e,i=>{this.j._attachProtoVectorListener(i,n||!1)})}attachAudioListener(e,t,n){this.j._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),ki(this,e,(i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)}),Zt(this,e,i=>{this.j._attachAudioListener(i,n||!1)})}finishProcessing(){this.j._waitUntilIdle()}closeGraph(){this.j._closeGraph(),this.j.simpleListeners=void 0,this.j.emptyPacketListeners=void 0}};function Ux(e){return class extends e{get pa(){return this.j}Sa(){if(typeof this.pa._mediapipeLoggerGetEncodedApiKey=="function"){let t=this.pa._mediapipeLoggerGetEncodedApiKey();return this.pa._decodeBase64(t)}}}}function Fx(e){return class extends e{Za(){this.j._registerModelResourcesGraphService()}}}var AA=Ux(Fx(Dx)),TA=class extends AA{};async function EA(e,t,n,i){return e=await(async(s,r,a,o,l)=>{if(r&&await h1(r),!self.ModuleFactory||a&&(await h1(a),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,o)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),(function(s,r){r=r.runningMode??"";var a=s.h.Sa();s.o=new wA(s.D(),r,a)})(e,i),await e.A(i),e}async function Rh(e,t,n,i){return EA(e,t,n,i)}function gf(e,t,n){try{e.h.j.FS_unlink(`/${n}`)}catch{}e.h.j.FS_createDataFile("/",n,t,!0,!1,!0),Gf(e,`/${n}`)}function Gf(e,t){var n=Te(e.baseOptions,$h,1)||new $h;typeof t=="string"?(le(n,2,ps(t)),le(n,1)):t instanceof Uint8Array&&(le(n,1,Jh(t,!1)),le(n,2)),Kt(e.baseOptions,0,1,n)}function d1(e){try{let t=e.L.length;if(t===1)throw Error(e.L[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.L.map(n=>n.message).join(", "))}finally{e.L=[]}}function zt(e,t){e.J=Math.max(e.J,t)}function gu(e,t){e.F=new zn,Qn(e.F,2,"PassThroughCalculator"),ze(e.F,"free_memory"),ye(e.F,"free_memory_unused_out"),Xe(t,"free_memory"),pi(t,e.F)}function Ra(e,t){ze(e.F,t),ye(e.F,t+"_unused_out")}function _u(e){e.h.addBoolToStream(!0,"free_memory",e.J)}var Kh=class{constructor(e){this.h=e,this.L=[],this.J=0,this.h.setAutoRenderToScreen(!1)}l(e,t=!0,n=!1,i=!1){if(t){let s=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(Te(this.baseOptions,$h,1)?.h()||Te(this.baseOptions,$h,1)?.l()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");(function(a,o,l=!1){var c=Te(a.baseOptions,qh,3);if(!c){var h=c=new qh,d=new Wg;wi(h,4,ms,d)}"delegate"in o&&(o.delegate==="GPU"?(o=c,h=new j_,wi(o,2,ms,h)):(o=c,h=new Wg,wi(o,4,ms,h))),l&&(l=c.l(),o=c.h()||l?.h()===!0,l=new Q_,o?Kt(l,0,9,o=new Nw):Kt(l,0,8,o=new Lw),wi(c,6,ms,l)),Kt(a.baseOptions,0,3,c)})(this,s,i);let r=n?"model.litertlm":"model.dat";if(s.modelAssetPath)return fetch(s.modelAssetPath.toString()).then(a=>{if(a.ok)return a.arrayBuffer();throw Error(`Failed to fetch model: ${s.modelAssetPath} (${a.status})`)}).then(a=>{gf(this,new Uint8Array(a),r),this.u(),this.M()});if(s.modelAssetBuffer instanceof Uint8Array)n?gf(this,s.modelAssetBuffer,r):Gf(this,s.modelAssetBuffer);else if(s.modelAssetBuffer)return(async function(a){for(var o=[],l=0;;){let{done:c,value:h}=await a.read();if(c)break;o.push(h),l+=h.length}if(o.length===0)return new Uint8Array(0);if(o.length===1)return o[0];a=new Uint8Array(l),l=0;for(let c of o)a.set(c,l),l+=c.length;return a})(s.modelAssetBuffer).then(a=>{n?gf(this,a,r):Gf(this,a),this.u(),this.M()})}return this.u(),this.M(),Promise.resolve()}M(){}ka(){var e;if(this.h.ka(t=>{e=Uw(t)}),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.h.attachErrorListener((n,i)=>{this.L.push(Error(i))}),this.h.Za(),this.h.setGraph(e,t),this.o?.ya(),this.F=void 0,d1(this)}finishProcessing(e){this.h.finishProcessing(),d1(this),this.o&&e!==void 0&&this.o.za(e)}close(){this.F=void 0,this.o?.xa(),this.o?.close(),this.h.closeGraph()}};function Ln(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}Kh.prototype.close=Kh.prototype.close;var Vf=class{constructor(t,n,i,s){this.h=t,this.i=n,this.o=i,this.l=s}bind(){this.h.bindVertexArray(this.i)}close(){this.h.deleteVertexArray(this.i),this.h.deleteBuffer(this.o),this.h.deleteBuffer(this.l)}};function f1(e,t,n){var i=e.h;if(n=Ln(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.i,n),n}function p1(e,t){var n=e.h,i=Ln(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);var s=Ln(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.G),n.vertexAttribPointer(e.G,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);var r=Ln(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.L),n.vertexAttribPointer(e.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new Vf(n,i,s,r)}function Op(e,t){if(e.h){if(t!==e.h)throw Error("Cannot change GL context once initialized")}else e.h=t}function ml(e,t,n,i){return Op(e,t),e.i||(e.o(),e.J()),n?(e.m||(e.m=p1(e,!0)),n=e.m):(e.F||(e.F=p1(e,!1)),n=e.F),t.useProgram(e.i),n.bind(),e.l(),e=i(),n.h.bindVertexArray(null),e}function Ws(e,t,n){return Op(e,t),e=Ln(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function xu(e,t,n){Op(e,t),e.D||(e.D=Ln(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.D),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function Bp(e){e.h?.bindFramebuffer(e.h.FRAMEBUFFER,null)}var Lr=class{C(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}o(){var e=this.h;if(this.i=Ln(e.createProgram(),"Failed to create WebGL program"),this.ea=f1(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.aa=f1(this,this.C(),e.FRAGMENT_SHADER),e.linkProgram(this.i),!e.getProgramParameter(this.i,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.i)}`);this.G=e.getAttribLocation(this.i,"aVertex"),this.L=e.getAttribLocation(this.i,"aTex")}J(){}l(){}close(){if(this.i){let e=this.h;e.deleteProgram(this.i),e.deleteShader(this.ea),e.deleteShader(this.aa)}this.D&&this.h.deleteFramebuffer(this.D),this.F&&this.F.close(),this.m&&this.m.close()}},CA=class extends Lr{C(){return`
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
 `}J(){var e=this.h;e.activeTexture(e.TEXTURE1),this.v=Ws(this,e,e.LINEAR),e.activeTexture(e.TEXTURE2),this.u=Ws(this,e,e.NEAREST)}o(){super.o();var e=this.h;this.P=Ln(e.getUniformLocation(this.i,"backgroundTexture"),"Uniform location"),this.Z=Ln(e.getUniformLocation(this.i,"colorMappingTexture"),"Uniform location"),this.M=Ln(e.getUniformLocation(this.i,"maskTexture"),"Uniform location")}l(){super.l();var e=this.h;e.uniform1i(this.M,0),e.uniform1i(this.P,1),e.uniform1i(this.Z,2)}close(){this.v&&this.h.deleteTexture(this.v),this.u&&this.h.deleteTexture(this.u),super.close()}},RA=class extends Lr{C(){return`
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
 `}J(){var e=this.h;e.activeTexture(e.TEXTURE1),this.u=Ws(this,e),e.activeTexture(e.TEXTURE2),this.v=Ws(this,e)}o(){super.o();var e=this.h;this.M=Ln(e.getUniformLocation(this.i,"defaultTexture"),"Uniform location"),this.P=Ln(e.getUniformLocation(this.i,"overlayTexture"),"Uniform location"),this.K=Ln(e.getUniformLocation(this.i,"maskTexture"),"Uniform location")}l(){super.l();var e=this.h;e.uniform1i(this.K,0),e.uniform1i(this.M,1),e.uniform1i(this.P,2)}close(){this.u&&this.h.deleteTexture(this.u),this.v&&this.h.deleteTexture(this.v),super.close()}};function fs(e,t){switch(t){case 0:return e.h.find(n=>n instanceof Uint8Array);case 1:return e.h.find(n=>n instanceof Float32Array);case 2:return e.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${t}`)}}function Hf(e){var t=fs(e,1);if(!t){if(t=fs(e,0))t=new Float32Array(t).map(i=>i/255);else{t=new Float32Array(e.width*e.height);let i=Ia(e);var n=kp(e);if(xu(n,i,Ox(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.h.push(t)}return t}function Ox(e){var t=fs(e,2);if(!t){let n=Ia(e);t=kx(e);let i=Hf(e),s=Bx(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),Wf(e)}return t}function Ia(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.i||(e.i=Ln(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.i}function Bx(e){if(e=Ia(e),!Mh)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))Mh=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Mh=e.R16F}return Mh}function kp(e){return e.l||(e.l=new Lr),e.l}function kx(e){var t=Ia(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);var n=fs(e,2);return n||(n=Ws(kp(e),t,e.o?t.LINEAR:t.NEAREST),e.h.push(n),e.u=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Wf(e){e.i.bindTexture(e.i.TEXTURE_2D,null)}var Mh,Qe=class{constructor(e,t,n,i,s,r,a){this.h=e,this.o=t,this.u=n,this.canvas=i,this.l=s,this.width=r,this.height=a,this.u&&--m1===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Ua(){return!!fs(this,0)}ua(){return!!fs(this,1)}X(){return!!fs(this,2)}ta(){return(t=fs(e=this,0))||(t=Hf(e),t=new Uint8Array(t.map(n=>Math.round(255*n))),e.h.push(t)),t;var e,t}sa(){return Hf(this)}T(){return Ox(this)}clone(){var e=[];for(let t of this.h){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let i=Ia(this),s=kp(this);i.activeTexture(i.TEXTURE1),n=Ws(s,i,this.o?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=Bx(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),xu(s,i,n),ml(s,i,!1,()=>{kx(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Wf(this)}),Bp(s),Wf(this)}}e.push(n)}return new Qe(e,this.o,this.X(),this.canvas,this.l,this.width,this.height)}close(){this.u&&Ia(this).deleteTexture(fs(this,2)),m1=-1}};Qe.prototype.close=Qe.prototype.close,Qe.prototype.clone=Qe.prototype.clone,Qe.prototype.getAsWebGLTexture=Qe.prototype.T,Qe.prototype.getAsFloat32Array=Qe.prototype.sa,Qe.prototype.getAsUint8Array=Qe.prototype.ta,Qe.prototype.hasWebGLTexture=Qe.prototype.X,Qe.prototype.hasFloat32Array=Qe.prototype.ua,Qe.prototype.hasUint8Array=Qe.prototype.Ua;var m1=250,IA={color:"white",lineWidth:4,radius:6};function _f(e){return{...IA,fillColor:(e=e||{}).color,...e}}function hs(e,t){return e instanceof Function?e(t):e}function g1(e,t,n){return Math.max(Math.min(t,n),Math.min(Math.max(t,n),e))}function $o(e){if(!e.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return e.l}function il(e){if(!e.u)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return e.u}function _1(e,t,n){if(t.X())n(t.T());else{let i=t.ua()?t.sa():t.ta();e.o=e.o??new Lr;let s=il(e);n((e=new Qe([i],t.o,!1,s.canvas,e.o,t.width,t.height)).T()),e.close()}}function x1(e,t,n,i){var s=(function(o){return o.h||(o.h=new CA),o.h})(e),r=il(e),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;ml(s,r,!0,()=>{(function(l,c,h,d){var u=l.h;if(u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,c),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,l.v),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,h),l.K&&(function(f,p){if(f!==p)return!1;f=f.entries(),p=p.entries();for(let[x,g]of f){f=x;let m=g,S=p.next();if(S.done)return!1;let[w,v]=S.value;if(f!==w||m[0]!==v[0]||m[1]!==v[1]||m[2]!==v[2]||m[3]!==v[3])return!1}return!!p.next().done})(l.K,d))u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.u);else{l.K=d;let f=Array(1024).fill(0);d.forEach((p,x)=>{if(p.length!==4)throw Error(`Color at index ${x} is not a four-channel value.`);f[4*x]=p[0],f[4*x+1]=p[1],f[4*x+2]=p[2],f[4*x+3]=p[3]}),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.u),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,256,1,0,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(f))}})(s,t,a,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);var o=s.h;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)})}function v1(e,t,n,i){var s=il(e),r=(function(l){return l.i||(l.i=new RA),l.i})(e),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,o=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;ml(r,s,!0,()=>{var l=r.h;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,t),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,r.u),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,r.v),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(l=r.h).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)})}var Un=class{constructor(e,t){typeof CanvasRenderingContext2D<"u"&&e instanceof CanvasRenderingContext2D||e instanceof OffscreenCanvasRenderingContext2D?(this.l=e,this.u=t):this.u=e}Ma(e,t){if(e){var n=$o(this);t=_f(t),n.save();var i=n.canvas,s=0;for(let r of e)n.fillStyle=hs(t.fillColor,{index:s,from:r}),n.strokeStyle=hs(t.color,{index:s,from:r}),n.lineWidth=hs(t.lineWidth,{index:s,from:r}),(e=new Path2D).arc(r.x*i.width,r.y*i.height,hs(t.radius,{index:s,from:r}),0,2*Math.PI),n.fill(e),n.stroke(e),++s;n.restore()}}La(e,t,n){if(e&&t){var i=$o(this);n=_f(n),i.save();var s=i.canvas,r=0;for(let a of t){i.beginPath(),t=e[a.start];let o=e[a.end];t&&o&&(i.strokeStyle=hs(n.color,{index:r,from:t,to:o}),i.lineWidth=hs(n.lineWidth,{index:r,from:t,to:o}),i.moveTo(t.x*s.width,t.y*s.height),i.lineTo(o.x*s.width,o.y*s.height)),++r,i.stroke()}i.restore()}}Ia(e,t){var n=$o(this);t=_f(t),n.save(),n.beginPath(),n.lineWidth=hs(t.lineWidth,{}),n.strokeStyle=hs(t.color,{}),n.fillStyle=hs(t.fillColor,{}),n.moveTo(e.originX,e.originY),n.lineTo(e.originX+e.width,e.originY),n.lineTo(e.originX+e.width,e.originY+e.height),n.lineTo(e.originX,e.originY+e.height),n.lineTo(e.originX,e.originY),n.stroke(),n.fill(),n.restore()}Ja(e,t,n=[0,0,0,255]){this.l?(function(i,s,r,a){var o=il(i);_1(i,s,l=>{x1(i,l,r,a),(l=$o(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,e,n,t):x1(this,e.T(),n,t)}Ka(e,t,n){this.l?(function(i,s,r,a){var o=il(i);_1(i,s,l=>{v1(i,l,r,a),(l=$o(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,e,t,n):v1(this,e.T(),t,n)}close(){this.h?.close(),this.h=void 0,this.i?.close(),this.i=void 0,this.o?.close(),this.o=void 0}};function zi(e,t){switch(t){case 0:return e.h.find(n=>n instanceof ImageData);case 1:return e.h.find(n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap);case 2:return e.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${t}`)}}function zx(e){var t=zi(e,0);if(!t){t=Pa(e);let n=vu(e),i=new Uint8Array(e.width*e.height*4);xu(n,t,Ih(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,i),Bp(n),t=new ImageData(new Uint8ClampedArray(i.buffer),e.width,e.height),e.h.push(t)}return t}function Ih(e){var t=zi(e,2);if(!t){let n=Pa(e);t=Ph(e);let i=zi(e,1)||zx(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),Zo(e)}return t}function Pa(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.i||(e.i=Ln(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.i}function vu(e){return e.l||(e.l=new Lr),e.l}function Ph(e){var t=Pa(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);var n=zi(e,2);return n||(n=Ws(vu(e),t),e.h.push(n),e.o=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Zo(e){e.i.bindTexture(e.i.TEXTURE_2D,null)}function y1(e){var t=Pa(e);return ml(vu(e),t,!0,()=>(function(n,i){var s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();var r=s.width,a=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=a,n})(e,()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return e.canvas.transferToImageBitmap()}))}Un.prototype.close=Un.prototype.close,Un.prototype.drawConfidenceMask=Un.prototype.Ka,Un.prototype.drawCategoryMask=Un.prototype.Ja,Un.prototype.drawBoundingBox=Un.prototype.Ia,Un.prototype.drawConnectors=Un.prototype.La,Un.prototype.drawLandmarks=Un.prototype.Ma,Un.lerp=function(e,t,n,i,s){return g1(i*(1-(e-t)/(n-t))+s*(1-(n-e)/(n-t)),i,s)},Un.clamp=g1;var xn=class{constructor(e,t,n,i,s,r,a){this.h=e,this.u=t,this.o=n,this.canvas=i,this.l=s,this.width=r,this.height=a,(this.u||this.o)&&--b1===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ta(){return!!zi(this,0)}va(){return!!zi(this,1)}X(){return!!zi(this,2)}Qa(){return zx(this)}Pa(){var e=zi(this,1);return e||(Ih(this),Ph(this),e=y1(this),Zo(this),this.h.push(e),this.u=!0),e}T(){return Ih(this)}clone(){var e=[];for(let t of this.h){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let i=Pa(this),s=vu(this);i.activeTexture(i.TEXTURE1),n=Ws(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),xu(s,i,n),ml(s,i,!1,()=>{Ph(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Zo(this)}),Bp(s),Zo(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);Ih(this),Ph(this),n=y1(this),Zo(this)}e.push(n)}return new xn(e,this.va(),this.X(),this.canvas,this.l,this.width,this.height)}close(){this.u&&zi(this,1).close(),this.o&&Pa(this).deleteTexture(zi(this,2)),b1=-1}};xn.prototype.close=xn.prototype.close,xn.prototype.clone=xn.prototype.clone,xn.prototype.getAsWebGLTexture=xn.prototype.T,xn.prototype.getAsImageBitmap=xn.prototype.Pa,xn.prototype.getAsImageData=xn.prototype.Qa,xn.prototype.hasWebGLTexture=xn.prototype.X,xn.prototype.hasImageBitmap=xn.prototype.va,xn.prototype.hasImageData=xn.prototype.Ta;var b1=250;function Ei(...e){return e.map(([t,n])=>({start:t,end:n}))}var M1,PA=Fx((M1=Ux(Dx),class extends M1{get oa(){return this.j}Da(e,t,n){Zt(this,t,i=>{var[s,r]=Nx(this,e,i);this.oa._addBoundTextureAsImageToStream(i,s,r,n)})}ha(e,t){ki(this,e,t),Zt(this,e,n=>{this.oa._attachImageListener(n)})}ia(e,t){Gs(this,e,t),Zt(this,e,n=>{this.oa._attachImageVectorListener(n)})}})),Ci=class extends PA{};async function we(e,t,n){return Rh(e,n.canvas??(Up()?void 0:document.createElement("canvas")),t,n)}function Gx(e,t,n,i){if(e.o&&i!==void 0){var s=Te(e.baseOptions,qh,3);s?.h()||s?.l()?.h()?(++(s=e.o).h.U,s.i.set(i,performance.now())):(++(s=e.o).h.R,s.i.set(i,performance.now()))}if(e.qa){if(s=new lx,n?.regionOfInterest){if(!e.Ca)throw Error("This task doesn't support region-of-interest.");let r=n.regionOfInterest;if(r.left>=r.right||r.top>=r.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(r.left<0||r.top<0||r.right>1||r.bottom>1)throw Error("Expected RectF values to be in [0,1].");jt(s,1,(r.left+r.right)/2),jt(s,2,(r.top+r.bottom)/2),jt(s,4,r.right-r.left),jt(s,3,r.bottom-r.top)}else jt(s,1,.5),jt(s,2,.5),jt(s,4,1),jt(s,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(jt(s,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[r,a]=Fp(t);n=In(s,4)*r/a,jt(s,4,In(s,3)*a/r),jt(s,3,n)}}e.h.addProtoToStream(s.h(),"mediapipe.NormalizedRect",e.qa,i)}e.h.Da(t,e.Ba,i??performance.now()),e.finishProcessing(i)}function Ri(e,t,n){if(e.K)throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");Gx(e,t,n,e.J+1)}function Yi(e,t,n,i){if(!e.K)throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");Gx(e,t,n,i)}function La(e,t,n,i){var s=t.data,r=t.width,a=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==a)throw Error("Unsupported channel count: "+s.length/a);return e=new Qe([s],n,!1,e.h.j.canvas,e.ea,r,t),i?e.clone():e}var ti=class extends Kh{constructor(e,t,n,i){super(e),this.h=e,this.Ba=t,this.qa=n,this.Ca=i,this.ea=new Lr,this.K=!1}l(e,t=!0,n=!1,i=!1){if("runningMode"in e){var s=this.K=!!e.runningMode&&e.runningMode!=="IMAGE";le(this.baseOptions,2,s==null?s:Dh(s))}if(e.canvas!==void 0&&this.h.j.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t,n,i)}close(){this.ea.close(),super.close()}};ti.prototype.close=ti.prototype.close;var ci=class extends ti{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect_in",!1),this.m={detections:[]},Kt(e=this.i=new mu,0,1,t=new qe),jt(this.i,2,.5),jt(this.i,3,.3)}D(){return"FaceDetector"}get baseOptions(){return Te(this.i,qe,1)}set baseOptions(e){Kt(this.i,0,1,e)}A(e){return"minDetectionConfidence"in e&&jt(this.i,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&jt(this.i,3,e.minSuppressionThreshold??.3),this.l(e)}H(e,t){return this.m={detections:[]},Ri(this,e,t),this.m}I(e,t,n){return this.m={detections:[]},Yi(this,e,n,t),this.m}u(){var e=new ni;Xe(e,"image_in"),Xe(e,"norm_rect_in"),Re(e,"detections");var t=new ei;qi(t,jw,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),ze(n,"IMAGE:image_in"),ze(n,"NORM_RECT:norm_rect_in"),ye(n,"DETECTIONS:detections"),n.A(t),pi(e,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=ox(r),this.m.detections.push(Ix(i));zt(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{zt(this,i)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};ci.prototype.detectForVideo=ci.prototype.I,ci.prototype.detect=ci.prototype.H,ci.prototype.setOptions=ci.prototype.A,ci.createFromModelPath=async function(e,t){return we(ci,e,{baseOptions:{modelAssetPath:t}})},ci.createFromModelBuffer=function(e,t){return we(ci,e,{baseOptions:{modelAssetBuffer:t}})},ci.createFromOptions=function(e,t){return we(ci,e,t)};var zp=Ei([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Gp=Ei([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Vp=Ei([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),Vx=Ei([474,475],[475,476],[476,477],[477,474]),Hp=Ei([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Wp=Ei([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Hx=Ei([469,470],[470,471],[471,472],[472,469]),Xp=Ei([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),Wx=[...zp,...Gp,...Vp,...Hp,...Wp,...Xp],Xx=Ei([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function S1(e){e.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Ae=class extends ti{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect",!1),this.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Kt(e=this.i=new dx,0,1,t=new qe),this.C=new ux,Kt(this.i,0,3,this.C),this.v=new mu,Kt(this.i,0,2,this.v),Wi(this.v,4,1),jt(this.v,2,.5),jt(this.C,2,.5),jt(this.i,4,.5)}D(){return"FaceLandmarker"}get baseOptions(){return Te(this.i,qe,1)}set baseOptions(e){Kt(this.i,0,1,e)}A(e){return"numFaces"in e&&Wi(this.v,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&jt(this.v,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&jt(this.i,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&jt(this.C,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}H(e,t){return S1(this),Ri(this,e,t),this.m}I(e,t,n){return S1(this),Yi(this,e,n,t),this.m}u(){var e=new ni;Xe(e,"image_in"),Xe(e,"norm_rect"),Re(e,"face_landmarks");var t=new ei;qi(t,Qw,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),ze(n,"IMAGE:image_in"),ze(n,"NORM_RECT:norm_rect"),ye(n,"NORM_LANDMARKS:face_landmarks"),n.A(t),pi(e,n),this.h.attachProtoVectorListener("face_landmarks",(i,s)=>{for(let r of i)i=fl(r),this.m.faceLandmarks.push(pl(i));zt(this,s)}),this.h.attachEmptyPacketListener("face_landmarks",i=>{zt(this,i)}),this.outputFaceBlendshapes&&(Re(e,"blendshapes"),ye(n,"BLENDSHAPES:blendshapes"),this.h.attachProtoVectorListener("blendshapes",(i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=pu(r),this.m.faceBlendshapes.push(Dp(i.h()??[]));zt(this,s)}),this.h.attachEmptyPacketListener("blendshapes",i=>{zt(this,i)})),this.outputFacialTransformationMatrixes&&(Re(e,"face_geometry"),ye(n,"FACE_GEOMETRY:face_geometry"),this.h.attachProtoVectorListener("face_geometry",(i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=Te(i=Jw(r),Gw,2))&&this.m.facialTransformationMatrixes.push({rows:di(i,1)??0??0,columns:di(i,2)??0??0,data:xr(i,3,Jn).slice()??[]});zt(this,s)}),this.h.attachEmptyPacketListener("face_geometry",i=>{zt(this,i)})),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};Ae.prototype.detectForVideo=Ae.prototype.I,Ae.prototype.detect=Ae.prototype.H,Ae.prototype.setOptions=Ae.prototype.A,Ae.createFromModelPath=function(e,t){return we(Ae,e,{baseOptions:{modelAssetPath:t}})},Ae.createFromModelBuffer=function(e,t){return we(Ae,e,{baseOptions:{modelAssetBuffer:t}})},Ae.createFromOptions=function(e,t){return we(Ae,e,t)},Ae.FACE_LANDMARKS_LIPS=zp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS",Ae.FACE_LANDMARKS_LIPS),Ae.FACE_LANDMARKS_LEFT_EYE=Gp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE",Ae.FACE_LANDMARKS_LEFT_EYE),Ae.FACE_LANDMARKS_LEFT_EYEBROW=Vp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",Ae.FACE_LANDMARKS_LEFT_EYEBROW),Ae.FACE_LANDMARKS_LEFT_IRIS=Vx,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS",Ae.FACE_LANDMARKS_LEFT_IRIS),Ae.FACE_LANDMARKS_RIGHT_EYE=Hp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE",Ae.FACE_LANDMARKS_RIGHT_EYE),Ae.FACE_LANDMARKS_RIGHT_EYEBROW=Wp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",Ae.FACE_LANDMARKS_RIGHT_EYEBROW),Ae.FACE_LANDMARKS_RIGHT_IRIS=Hx,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS",Ae.FACE_LANDMARKS_RIGHT_IRIS),Ae.FACE_LANDMARKS_FACE_OVAL=Xp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL",Ae.FACE_LANDMARKS_FACE_OVAL),Ae.FACE_LANDMARKS_CONTOURS=Wx,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS",Ae.FACE_LANDMARKS_CONTOURS),Ae.FACE_LANDMARKS_TESSELATION=Xx,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION",Ae.FACE_LANDMARKS_TESSELATION);var qp=Ei([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function w1(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function A1(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function T1(e,t=!0){var n=[];for(let s of e){var i=pu(s);e=[];for(let r of i.h())i=t&&di(r,1)!=null?di(r,1)??0:-1,e.push({score:In(r,2)??0,index:i,categoryName:vn(ke(r,3))??""??"",displayName:vn(ke(r,4))??""??""});n.push(e)}return n}var Fn=class extends ti{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Kt(e=this.m=new mx,0,1,t=new qe),this.v=new Ip,Kt(this.m,0,2,this.v),this.G=new Rp,Kt(this.v,0,3,this.G),this.C=new px,Kt(this.v,0,2,this.C),this.i=new tA,Kt(this.m,0,3,this.i),jt(this.C,2,.5),jt(this.v,4,.5),jt(this.G,2,.5)}D(){return"GestureRecognizer"}get baseOptions(){return Te(this.m,qe,1)}set baseOptions(e){Kt(this.m,0,1,e)}A(e){if(Wi(this.C,3,e.numHands??1),"minHandDetectionConfidence"in e&&jt(this.C,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&jt(this.v,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&jt(this.G,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new ga,n=t,i=Uf(e.cannedGesturesClassifierOptions,Te(this.i,ga,3)?.l());Kt(n,0,2,i),Kt(this.i,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&Te(this.i,ga,3)?.h();return e.customGesturesClassifierOptions?(Kt(n=t=new ga,0,2,i=Uf(e.customGesturesClassifierOptions,Te(this.i,ga,4)?.l())),Kt(this.i,0,4,t)):e.customGesturesClassifierOptions===void 0&&Te(this.i,ga,4)?.h(),this.l(e)}Xa(e,t){return w1(this),Ri(this,e,t),A1(this)}Ya(e,t,n){return w1(this),Yi(this,e,n,t),A1(this)}u(){var e=new ni;Xe(e,"image_in"),Xe(e,"norm_rect"),Re(e,"hand_gestures"),Re(e,"hand_landmarks"),Re(e,"world_hand_landmarks"),Re(e,"handedness");var t=new ei;qi(t,eA,this.m);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),ze(n,"IMAGE:image_in"),ze(n,"NORM_RECT:norm_rect"),ye(n,"HAND_GESTURES:hand_gestures"),ye(n,"LANDMARKS:hand_landmarks"),ye(n,"WORLD_LANDMARKS:world_hand_landmarks"),ye(n,"HANDEDNESS:handedness"),n.A(t),pi(e,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=fl(r),this.landmarks.push(pl(i));zt(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{zt(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=va(r),this.worldLandmarks.push(ya(i));zt(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{zt(this,i)}),this.h.attachProtoVectorListener("hand_gestures",(i,s)=>{this.gestures.push(...T1(i,!1)),zt(this,s)}),this.h.attachEmptyPacketListener("hand_gestures",i=>{zt(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{this.handedness.push(...T1(i)),zt(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{zt(this,i)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};function E1(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}Fn.prototype.recognizeForVideo=Fn.prototype.Ya,Fn.prototype.recognize=Fn.prototype.Xa,Fn.prototype.setOptions=Fn.prototype.A,Fn.createFromModelPath=function(e,t){return we(Fn,e,{baseOptions:{modelAssetPath:t}})},Fn.createFromModelBuffer=function(e,t){return we(Fn,e,{baseOptions:{modelAssetBuffer:t}})},Fn.createFromOptions=function(e,t){return we(Fn,e,t)},Fn.HAND_CONNECTIONS=qp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS",Fn.HAND_CONNECTIONS);var En=class extends ti{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Kt(e=this.i=new Ip,0,1,t=new qe),this.v=new Rp,Kt(this.i,0,3,this.v),this.m=new px,Kt(this.i,0,2,this.m),Wi(this.m,3,1),jt(this.m,2,.5),jt(this.v,2,.5),jt(this.i,4,.5)}D(){return"HandLandmarker"}get baseOptions(){return Te(this.i,qe,1)}set baseOptions(e){Kt(this.i,0,1,e)}A(e){return"numHands"in e&&Wi(this.m,3,e.numHands??1),"minHandDetectionConfidence"in e&&jt(this.m,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&jt(this.i,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&jt(this.v,2,e.minHandPresenceConfidence??.5),this.l(e)}H(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ri(this,e,t),E1(this)}I(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Yi(this,e,n,t),E1(this)}u(){var e=new ni;Xe(e,"image_in"),Xe(e,"norm_rect"),Re(e,"hand_landmarks"),Re(e,"world_hand_landmarks"),Re(e,"handedness");var t=new ei;qi(t,nA,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),ze(n,"IMAGE:image_in"),ze(n,"NORM_RECT:norm_rect"),ye(n,"LANDMARKS:hand_landmarks"),ye(n,"WORLD_LANDMARKS:world_hand_landmarks"),ye(n,"HANDEDNESS:handedness"),n.A(t),pi(e,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=fl(r),this.landmarks.push(pl(i));zt(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{zt(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=va(r),this.worldLandmarks.push(ya(i));zt(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{zt(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{var r=this.handedness,a=r.push,o=[];for(let l of i){i=pu(l);let c=[];for(let h of i.h())c.push({score:In(h,2)??0,index:di(h,1)??0??-1,categoryName:vn(ke(h,3))??""??"",displayName:vn(ke(h,4))??""??""});o.push(c)}a.call(r,...o),zt(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{zt(this,i)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};En.prototype.detectForVideo=En.prototype.I,En.prototype.detect=En.prototype.H,En.prototype.setOptions=En.prototype.A,En.createFromModelPath=function(e,t){return we(En,e,{baseOptions:{modelAssetPath:t}})},En.createFromModelBuffer=function(e,t){return we(En,e,{baseOptions:{modelAssetBuffer:t}})},En.createFromOptions=function(e,t){return we(En,e,t)},En.HAND_CONNECTIONS=qp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS",En.HAND_CONNECTIONS);var qx=Ei([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function C1(e){e.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function R1(e){try{if(!e.G)return e.i;e.G(e.i)}finally{_u(e)}}function Sh(e,t){e=fl(e),t.push(pl(e))}var _e=class extends ti{constructor(e,t){super(new Ci(e,t),"input_frames_image",null,!1),this.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Kt(e=this.m=new yx,0,1,t=new qe),this.Z=new Rp,Kt(this.m,0,2,this.Z),this.Aa=new iA,Kt(this.m,0,3,this.Aa),this.v=new mu,Kt(this.m,0,4,this.v),this.P=new ux,Kt(this.m,0,5,this.P),this.C=new xx,Kt(this.m,0,6,this.C),this.aa=new vx,Kt(this.m,0,7,this.aa),jt(this.v,2,.5),jt(this.v,3,.3),jt(this.P,2,.5),jt(this.C,2,.5),jt(this.C,3,.3),jt(this.aa,2,.5),jt(this.Z,2,.5)}D(){return"HolisticLandmarker"}get baseOptions(){return Te(this.m,qe,1)}set baseOptions(e){Kt(this.m,0,1,e)}A(e){return"minFaceDetectionConfidence"in e&&jt(this.v,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&jt(this.v,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&jt(this.P,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&jt(this.C,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&jt(this.C,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&jt(this.aa,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&jt(this.Z,2,e.minHandLandmarksConfidence??.5),this.l(e)}H(e,t,n){var i=typeof t!="function"?t:{};return this.G=typeof t=="function"?t:n,C1(this),Ri(this,e,i),R1(this)}I(e,t,n,i){var s=typeof n!="function"?n:{};return this.G=typeof n=="function"?n:i,C1(this),Yi(this,e,s,t),R1(this)}u(){var e=new ni;Xe(e,"input_frames_image"),Re(e,"pose_landmarks"),Re(e,"pose_world_landmarks"),Re(e,"face_landmarks"),Re(e,"left_hand_landmarks"),Re(e,"left_hand_world_landmarks"),Re(e,"right_hand_landmarks"),Re(e,"right_hand_world_landmarks");var t=new ei,n=new zg;Qn(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))le(s,2,nu(r,0,tl));else{if(!(typeof r=="string"||r instanceof Gi||Yf(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");ol(s,2,Jh(r,!1),wr())}})(n,this.m.h());var i=new zn;Qn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),el(i,8,zg,n),ze(i,"IMAGE:input_frames_image"),ye(i,"POSE_LANDMARKS:pose_landmarks"),ye(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),ye(i,"FACE_LANDMARKS:face_landmarks"),ye(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),ye(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),ye(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),ye(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.A(t),pi(e,i),gu(this,e),this.h.attachProtoListener("pose_landmarks",(s,r)=>{Sh(s,this.i.poseLandmarks),zt(this,r)}),this.h.attachEmptyPacketListener("pose_landmarks",s=>{zt(this,s)}),this.h.attachProtoListener("pose_world_landmarks",(s,r)=>{var a=this.i.poseWorldLandmarks;s=va(s),a.push(ya(s)),zt(this,r)}),this.h.attachEmptyPacketListener("pose_world_landmarks",s=>{zt(this,s)}),this.outputPoseSegmentationMasks&&(ye(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Ra(this,"pose_segmentation_mask"),this.h.ha("pose_segmentation_mask",(s,r)=>{this.i.poseSegmentationMasks=[La(this,s,!0,!this.G)],zt(this,r)}),this.h.attachEmptyPacketListener("pose_segmentation_mask",s=>{this.i.poseSegmentationMasks=[],zt(this,s)})),this.h.attachProtoListener("face_landmarks",(s,r)=>{Sh(s,this.i.faceLandmarks),zt(this,r)}),this.h.attachEmptyPacketListener("face_landmarks",s=>{zt(this,s)}),this.outputFaceBlendshapes&&(Re(e,"extra_blendshapes"),ye(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.h.attachProtoListener("extra_blendshapes",(s,r)=>{var a=this.i.faceBlendshapes;this.outputFaceBlendshapes&&(s=pu(s),a.push(Dp(s.h()??[]))),zt(this,r)}),this.h.attachEmptyPacketListener("extra_blendshapes",s=>{zt(this,s)})),this.h.attachProtoListener("left_hand_landmarks",(s,r)=>{Sh(s,this.i.leftHandLandmarks),zt(this,r)}),this.h.attachEmptyPacketListener("left_hand_landmarks",s=>{zt(this,s)}),this.h.attachProtoListener("left_hand_world_landmarks",(s,r)=>{var a=this.i.leftHandWorldLandmarks;s=va(s),a.push(ya(s)),zt(this,r)}),this.h.attachEmptyPacketListener("left_hand_world_landmarks",s=>{zt(this,s)}),this.h.attachProtoListener("right_hand_landmarks",(s,r)=>{Sh(s,this.i.rightHandLandmarks),zt(this,r)}),this.h.attachEmptyPacketListener("right_hand_landmarks",s=>{zt(this,s)}),this.h.attachProtoListener("right_hand_world_landmarks",(s,r)=>{var a=this.i.rightHandWorldLandmarks;s=va(s),a.push(ya(s)),zt(this,r)}),this.h.attachEmptyPacketListener("right_hand_world_landmarks",s=>{zt(this,s)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};_e.prototype.detectForVideo=_e.prototype.I,_e.prototype.detect=_e.prototype.H,_e.prototype.setOptions=_e.prototype.A,_e.createFromModelPath=function(e,t){return we(_e,e,{baseOptions:{modelAssetPath:t}})},_e.createFromModelBuffer=function(e,t){return we(_e,e,{baseOptions:{modelAssetBuffer:t}})},_e.createFromOptions=function(e,t){return we(_e,e,t)},_e.HAND_CONNECTIONS=qp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS",_e.HAND_CONNECTIONS),_e.POSE_CONNECTIONS=qx,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS",_e.POSE_CONNECTIONS),_e.FACE_LANDMARKS_LIPS=zp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS",_e.FACE_LANDMARKS_LIPS),_e.FACE_LANDMARKS_LEFT_EYE=Gp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE",_e.FACE_LANDMARKS_LEFT_EYE),_e.FACE_LANDMARKS_LEFT_EYEBROW=Vp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",_e.FACE_LANDMARKS_LEFT_EYEBROW),_e.FACE_LANDMARKS_LEFT_IRIS=Vx,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS",_e.FACE_LANDMARKS_LEFT_IRIS),_e.FACE_LANDMARKS_RIGHT_EYE=Hp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE",_e.FACE_LANDMARKS_RIGHT_EYE),_e.FACE_LANDMARKS_RIGHT_EYEBROW=Wp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",_e.FACE_LANDMARKS_RIGHT_EYEBROW),_e.FACE_LANDMARKS_RIGHT_IRIS=Hx,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS",_e.FACE_LANDMARKS_RIGHT_IRIS),_e.FACE_LANDMARKS_FACE_OVAL=Xp,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL",_e.FACE_LANDMARKS_FACE_OVAL),_e.FACE_LANDMARKS_CONTOURS=Wx,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS",_e.FACE_LANDMARKS_CONTOURS),_e.FACE_LANDMARKS_TESSELATION=Xx,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION",_e.FACE_LANDMARKS_TESSELATION);var hi=class extends ti{constructor(e,t){super(new Ci(e,t),"input_image","norm_rect",!0),this.m={classifications:[]},Kt(e=this.i=new bx,0,1,t=new qe)}D(){return"ImageClassifier"}get baseOptions(){return Te(this.i,qe,1)}set baseOptions(e){Kt(this.i,0,1,e)}A(e){return Kt(this.i,0,2,Uf(e,Te(this.i,Ep,2))),this.l(e)}Ga(e,t){return this.m={classifications:[]},Ri(this,e,t),this.m}Ha(e,t,n){return this.m={classifications:[]},Yi(this,e,n,t),this.m}u(){var e=new ni;Xe(e,"input_image"),Xe(e,"norm_rect"),Re(e,"classifications");var t=new ei;qi(t,sA,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),ze(n,"IMAGE:input_image"),ze(n,"NORM_RECT:norm_rect"),ye(n,"CLASSIFICATIONS:classifications"),n.A(t),pi(e,n),this.h.attachProtoListener("classifications",(i,s)=>{this.m=pA(Ww(i)),zt(this,s)}),this.h.attachEmptyPacketListener("classifications",i=>{zt(this,i)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};hi.prototype.classifyForVideo=hi.prototype.Ha,hi.prototype.classify=hi.prototype.Ga,hi.prototype.setOptions=hi.prototype.A,hi.createFromModelPath=function(e,t){return we(hi,e,{baseOptions:{modelAssetPath:t}})},hi.createFromModelBuffer=function(e,t){return we(hi,e,{baseOptions:{modelAssetBuffer:t}})},hi.createFromOptions=function(e,t){return we(hi,e,t)};var jn=class extends ti{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect",!0),this.i=new Mx,this.embeddings={embeddings:[]},Kt(e=this.i,0,1,t=new qe)}D(){return"ImageEmbedder"}get baseOptions(){return Te(this.i,qe,1)}set baseOptions(e){Kt(this.i,0,1,e)}A(e){var t=this.i,n=Te(this.i,Yg,2);if(n=n?n.clone():new Yg,e.l2Normalize!==void 0){var i=e.l2Normalize;le(n,1,i==null?i:Dh(i))}else"l2Normalize"in e&&le(n,1);return e.quantize!==void 0?le(n,2,(i=e.quantize)==null?i:Dh(i)):"quantize"in e&&le(n,2),Kt(t,0,2,n),this.l(e)}Na(e,t){return Ri(this,e,t),this.embeddings}Oa(e,t,n){return Yi(this,e,n,t),this.embeddings}u(){var e=new ni;Xe(e,"image_in"),Xe(e,"norm_rect"),Re(e,"embeddings_out");var t=new ei;qi(t,rA,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),ze(n,"IMAGE:image_in"),ze(n,"NORM_RECT:norm_rect"),ye(n,"EMBEDDINGS:embeddings_out"),n.A(t),pi(e,n),this.h.attachProtoListener("embeddings_out",(i,s)=>{i=Yw(i),this.embeddings=(function(r){return{embeddings:Ir(r,$w,1).map(a=>{var o={headIndex:di(a,3)??0??-1,headName:vn(ke(a,4))??""??""};if(l_(a,1,Ch))a=xr(a=Ef(a,Xw,1,Ch),1,Jn),o.floatEmbedding=a.slice();else{let l=new Uint8Array(0);o.quantizedEmbedding=Ef(a,qw,2,Ch)?.h()?.i()??l}return o}),timestampMs:Rx(ke(r,2,void 0,Fh)??a_)}})(i),zt(this,s)}),this.h.attachEmptyPacketListener("embeddings_out",i=>{zt(this,i)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};jn.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=Qg(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=Qg(Jg(e.quantizedEmbedding),Jg(t.quantizedEmbedding))}return e},jn.prototype.embedForVideo=jn.prototype.Oa,jn.prototype.embed=jn.prototype.Na,jn.prototype.setOptions=jn.prototype.A,jn.createFromModelPath=function(e,t){return we(jn,e,{baseOptions:{modelAssetPath:t}})},jn.createFromModelBuffer=function(e,t){return we(jn,e,{baseOptions:{modelAssetBuffer:t}})},jn.createFromOptions=function(e,t){return we(jn,e,t)};var Xf=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach(e=>{e.close()}),this.categoryMask?.close()}};function LA(e){var t=(function(n){return Ir(n,zn,1)})(e.ka()).filter(n=>(vn(ke(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));if(e.v=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(Te(t[0],ei,7)?.u()?.h()??new Map).forEach((n,i)=>{e.v[Number(i)]=vn(ke(n,1))??""})}function I1(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function P1(e){try{let t=new Xf(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.m)return t;e.m(t)}finally{_u(e)}}Xf.prototype.close=Xf.prototype.close;var On=class extends ti{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect",!1),this.v=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new Np,this.C=new Sx,Kt(this.i,0,3,this.C),Kt(e=this.i,0,1,t=new qe)}D(){return"ImageSegmenter"}get baseOptions(){return Te(this.i,qe,1)}set baseOptions(e){Kt(this.i,0,1,e)}A(e){return e.displayNamesLocale!==void 0?le(this.i,2,ps(e.displayNamesLocale)):"displayNamesLocale"in e&&le(this.i,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}M(){LA(this)}segment(e,t,n){var i=typeof t!="function"?t:{};return this.m=typeof t=="function"?t:n,I1(this),Ri(this,e,i),P1(this)}cb(e,t,n,i){var s=typeof n!="function"?n:{};return this.m=typeof n=="function"?n:i,I1(this),Yi(this,e,s,t),P1(this)}Ra(){return this.v}u(){var e=new ni;Xe(e,"image_in"),Xe(e,"norm_rect");var t=new ei;qi(t,Ax,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),ze(n,"IMAGE:image_in"),ze(n,"NORM_RECT:norm_rect"),n.A(t),pi(e,n),gu(this,e),this.outputConfidenceMasks&&(Re(e,"confidence_masks"),ye(n,"CONFIDENCE_MASKS:confidence_masks"),Ra(this,"confidence_masks"),this.h.ia("confidence_masks",(i,s)=>{this.confidenceMasks=i.map(r=>La(this,r,!0,!this.m)),zt(this,s)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],zt(this,i)})),this.outputCategoryMask&&(Re(e,"category_mask"),ye(n,"CATEGORY_MASK:category_mask"),Ra(this,"category_mask"),this.h.ha("category_mask",(i,s)=>{this.categoryMask=La(this,i,!1,!this.m),zt(this,s)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,zt(this,i)})),Re(e,"quality_scores"),ye(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,s)=>{this.qualityScores=i,zt(this,s)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,zt(this,i)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};On.prototype.getLabels=On.prototype.Ra,On.prototype.segmentForVideo=On.prototype.cb,On.prototype.segment=On.prototype.segment,On.prototype.setOptions=On.prototype.A,On.createFromModelPath=function(e,t){return we(On,e,{baseOptions:{modelAssetPath:t}})},On.createFromModelBuffer=function(e,t){return we(On,e,{baseOptions:{modelAssetBuffer:t}})},On.createFromOptions=function(e,t){return we(On,e,t)};var NA={0:0,1:1,2:2,3:3};function xf(){return Up()?void 0:document.createElement("canvas")}var Bn=class extends Kh{constructor(e,t){super(new TA(e,t)),this.v=new Lr,this.delegate="CPU",this.i=0,this.baseOptions=new qe,this.C=this.m=0}D(){return"InteractiveSegmenter"}get j(){return this.h.j}A(e){return this.delegate=e.baseOptions?.delegate??"CPU",super.l(e)}eb(e){if(this.i===0)throw Error("Segmenter is not initialized.");var t;if(this.m!==0&&(this.j._free(this.m),this.m=0),!(t=typeof ImageData<"u"&&e instanceof ImageData))if(typeof e!="object"||e===null)t=!1;else{t=e.data;var n=e.width,i=e.height;t=Number.isInteger(n)&&n>0&&Number.isInteger(i)&&i>0&&(t instanceof Uint8ClampedArray||t instanceof Uint8Array)}if(t)t=e.width,n=e.height,e=e.data;else{if([t,n]=Fp(e),typeof OffscreenCanvas<"u")i=new OffscreenCanvas(t,n);else{if(typeof document>"u")throw Error("Canvas is not supported in this environment.");i=document.createElement("canvas")}if(i.width=t,i.height=n,!(i=i.getContext("2d")))throw Error("Canvas 2D context is not supported in this environment.");i.drawImage(e,0,0),e=i.getImageData(0,0,t,n).data}if(!e)throw Error("Unsupported image source or failed to extract image pixels.");i=(function({Wa:r,width:a,height:o}){if(a<=0||o<=0)throw Error(`Invalid image dimensions: ${a}x${o}. Dimensions must be positive.`);if(r%(a*o)!==0)throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${r} is not a multiple of the number of pixels (${a*o}).`);if((r/=a*o)!==4&&r!==3&&r!==1)throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${r}. Expected 1, 3, or 4.`);return r})({Wa:e.length,width:t,height:n});var s=this.j._malloc(e.length);if(this.j.HEAPU8.set(e,s),this.m=s,!this.j._interactive_segmenter_set_image(this.i,s,t,n,i))throw Error("Failed to set image on native engine.")}segment(e){if(this.i===0)throw Error("Segmenter is not initialized.");var t=(function(c){c=c.map(({isCompleted:d,brushMode:u,point:f})=>{u=NA[u]??0,f=f.map(({x,y:g})=>{var m=new oA;return _a(m,1,x),_a(m,2,g),m});var p=new lA;return Cf(p,d),ol(p,1,gs(u),0),Tf(p,2,f),p});var h=new cA;return Tf(h,1,c),hA(h)})(e);e=this.j._malloc(t.length),this.j.HEAPU8.set(t,e);var n=this.j._malloc(12),i=n+4,s=n+8,r=0,a=this.C++;try{if(this.o)if(this.delegate==="GPU"){var o=this.o;++o.h.U,o.i.set(a,performance.now())}else{var l=this.o;++l.h.R,l.i.set(a,performance.now())}if((r=this.j._interactive_segmenter_segment(this.i,e,t.length,n,i,s))===0)throw Error("Segmentation failed.");this.o?.za(a);let c=this.j.HEAPU32[n/4],h=this.j.HEAPU32[i/4],d=new Float32Array(this.j.HEAPU8.buffer,r,this.j.HEAPU32[s/4]/4),u=new Float32Array(d);if(o=c*h,(u instanceof Uint8Array||u instanceof Float32Array)&&u.length!==o)throw Error("Unsupported channel count: "+u.length/o);return new Qe([u],!0,!1,this.h.j.canvas??void 0,this.v,c,h)}finally{e!==0&&this.j._free(e),n!==0&&this.j._free(n),r!==0&&this.j._free(r)}}u(){this.i!==0&&(this.o?.xa(),this.j._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.j._free(this.m),this.m=0);var e=new qh;if(this.delegate==="GPU"){var t=new j_;wi(e,2,ms,t)}else Wi(t=new Dw,1,4),wi(e,1,ms,t);if(Kt(this.baseOptions,0,3,e),e=Kw(this.baseOptions),t=this.j._malloc(e.length),this.j.HEAPU8.set(e,t),this.i=this.j._interactive_segmenter_create(t,e.length),this.j._free(t),this.i===0)throw Error("Failed to create native InteractiveSegmenter engine.");this.o?.ya()}close(){this.i!==0&&(this.j._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.j._free(this.m),this.m=0),this.v.close(),super.close()}};Bn.prototype.close=Bn.prototype.close,Bn.prototype.segment=Bn.prototype.segment,Bn.prototype.setImage=Bn.prototype.eb,Bn.prototype.setOptions=Bn.prototype.A,Bn.createFromModelPath=function(e,t){return Rh(Bn,xf(),e,{baseOptions:{modelAssetPath:t}})},Bn.createFromModelBuffer=function(e,t){return Rh(Bn,xf(),e,{baseOptions:{modelAssetBuffer:t}})},Bn.createFromOptions=function(e,t){var n=t.canvas??xf();return Rh(Bn,n,e,t)};var qf=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach(e=>{e.close()}),this.categoryMask?.close()}};qf.prototype.close=qf.prototype.close;var Bi=class extends ti{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new Np,this.v=new Sx,Kt(this.i,0,3,this.v),Kt(e=this.i,0,1,t=new qe)}D(){return"InteractiveSegmenterLegacy"}get baseOptions(){return Te(this.i,qe,1)}set baseOptions(e){Kt(this.i,0,1,e)}A(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,i){var s=typeof n!="function"?n:{};if(this.m=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.J+1,i=new Tx,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new mf;Cf(r,!0),_a(r,1,t.keypoint.x),_a(r,2,t.keypoint.y),wi(i,1,Df,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{let o=new uA;for(r of t.scribble)Cf(t=new mf,!0),_a(t,1,r.x),_a(t,2,r.y),el(o,1,mf,t);wi(i,2,Df,o)}}this.h.addProtoToStream(i.h(),"mediapipe.tasks.vision.interactive_segmenter_legacy.proto.RegionOfInterest","roi_in",n),Ri(this,e,s);t:{try{let o=new qf(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.m){var a=o;break t}this.m(o)}finally{_u(this)}a=void 0}return a}u(){var e=new ni;Xe(e,"image_in"),Xe(e,"roi_in"),Xe(e,"norm_rect_in");var t=new ei;qi(t,Ax,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.interactive_segmenter_legacy.InteractiveSegmenterLegacyGraph"),ze(n,"IMAGE:image_in"),ze(n,"ROI:roi_in"),ze(n,"NORM_RECT:norm_rect_in"),n.A(t),pi(e,n),gu(this,e),this.outputConfidenceMasks&&(Re(e,"confidence_masks"),ye(n,"CONFIDENCE_MASKS:confidence_masks"),Ra(this,"confidence_masks"),this.h.ia("confidence_masks",(i,s)=>{this.confidenceMasks=i.map(r=>La(this,r,!0,!this.m)),zt(this,s)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],zt(this,i)})),this.outputCategoryMask&&(Re(e,"category_mask"),ye(n,"CATEGORY_MASK:category_mask"),Ra(this,"category_mask"),this.h.ha("category_mask",(i,s)=>{this.categoryMask=La(this,i,!1,!this.m),zt(this,s)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,zt(this,i)})),Re(e,"quality_scores"),ye(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,s)=>{this.qualityScores=i,zt(this,s)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,zt(this,i)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};Bi.prototype.segment=Bi.prototype.segment,Bi.prototype.setOptions=Bi.prototype.A,Bi.createFromModelPath=function(e,t){return we(Bi,e,{baseOptions:{modelAssetPath:t}})},Bi.createFromModelBuffer=function(e,t){return we(Bi,e,{baseOptions:{modelAssetBuffer:t}})},Bi.createFromOptions=function(e,t){return we(Bi,e,t)};var ui=class extends ti{constructor(e,t){super(new Ci(e,t),"input_frame_gpu","norm_rect",!1),this.m={detections:[]},Kt(e=this.i=new Ex,0,1,t=new qe)}D(){return"ObjectDetector"}get baseOptions(){return Te(this.i,qe,1)}set baseOptions(e){Kt(this.i,0,1,e)}A(e){return e.displayNamesLocale!==void 0?le(this.i,2,ps(e.displayNamesLocale)):"displayNamesLocale"in e&&le(this.i,2),e.maxResults!==void 0?Wi(this.i,3,e.maxResults):"maxResults"in e&&le(this.i,3),e.scoreThreshold!==void 0?jt(this.i,4,e.scoreThreshold):"scoreThreshold"in e&&le(this.i,4),e.categoryAllowlist!==void 0?Bh(this.i,5,e.categoryAllowlist):"categoryAllowlist"in e&&le(this.i,5),e.categoryDenylist!==void 0?Bh(this.i,6,e.categoryDenylist):"categoryDenylist"in e&&le(this.i,6),this.l(e)}H(e,t){return this.m={detections:[]},Ri(this,e,t),this.m}I(e,t,n){return this.m={detections:[]},Yi(this,e,n,t),this.m}u(){var e=new ni;Xe(e,"input_frame_gpu"),Xe(e,"norm_rect"),Re(e,"detections");var t=new ei;qi(t,dA,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),ze(n,"IMAGE:input_frame_gpu"),ze(n,"NORM_RECT:norm_rect"),ye(n,"DETECTIONS:detections"),n.A(t),pi(e,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=ox(r),this.m.detections.push(Ix(i));zt(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{zt(this,i)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};ui.prototype.detectForVideo=ui.prototype.I,ui.prototype.detect=ui.prototype.H,ui.prototype.setOptions=ui.prototype.A,ui.createFromModelPath=async function(e,t){return we(ui,e,{baseOptions:{modelAssetPath:t}})},ui.createFromModelBuffer=function(e,t){return we(ui,e,{baseOptions:{modelAssetBuffer:t}})},ui.createFromOptions=function(e,t){return we(ui,e,t)};var $f=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach(e=>{e.close()})}};function L1(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function N1(e){try{let t=new $f(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.v)return t;e.v(t)}finally{_u(e)}}$f.prototype.close=$f.prototype.close;var kn=class extends ti{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Kt(e=this.i=new Cx,0,1,t=new qe),this.C=new vx,Kt(this.i,0,3,this.C),this.m=new xx,Kt(this.i,0,2,this.m),Wi(this.m,4,1),jt(this.m,2,.5),jt(this.C,2,.5),jt(this.i,4,.5)}D(){return"PoseLandmarker"}get baseOptions(){return Te(this.i,qe,1)}set baseOptions(e){Kt(this.i,0,1,e)}A(e){return"numPoses"in e&&Wi(this.m,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&jt(this.m,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&jt(this.i,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&jt(this.C,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}H(e,t,n){var i=typeof t!="function"?t:{};return this.v=typeof t=="function"?t:n,L1(this),Ri(this,e,i),N1(this)}I(e,t,n,i){var s=typeof n!="function"?n:{};return this.v=typeof n=="function"?n:i,L1(this),Yi(this,e,s,t),N1(this)}u(){var e=new ni;Xe(e,"image_in"),Xe(e,"norm_rect"),Re(e,"normalized_landmarks"),Re(e,"world_landmarks"),Re(e,"segmentation_masks");var t=new ei;qi(t,fA,this.i);var n=new zn;Qn(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),ze(n,"IMAGE:image_in"),ze(n,"NORM_RECT:norm_rect"),ye(n,"NORM_LANDMARKS:normalized_landmarks"),ye(n,"WORLD_LANDMARKS:world_landmarks"),n.A(t),pi(e,n),gu(this,e),this.h.attachProtoVectorListener("normalized_landmarks",(i,s)=>{this.landmarks=[];for(let r of i)i=fl(r),this.landmarks.push(pl(i));zt(this,s)}),this.h.attachEmptyPacketListener("normalized_landmarks",i=>{this.landmarks=[],zt(this,i)}),this.h.attachProtoVectorListener("world_landmarks",(i,s)=>{this.worldLandmarks=[];for(let r of i)i=va(r),this.worldLandmarks.push(ya(i));zt(this,s)}),this.h.attachEmptyPacketListener("world_landmarks",i=>{this.worldLandmarks=[],zt(this,i)}),this.outputSegmentationMasks&&(ye(n,"SEGMENTATION_MASK:segmentation_masks"),Ra(this,"segmentation_masks"),this.h.ia("segmentation_masks",(i,s)=>{this.segmentationMasks=i.map(r=>La(this,r,!0,!this.v)),zt(this,s)}),this.h.attachEmptyPacketListener("segmentation_masks",i=>{this.segmentationMasks=[],zt(this,i)})),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};kn.prototype.detectForVideo=kn.prototype.I,kn.prototype.detect=kn.prototype.H,kn.prototype.setOptions=kn.prototype.A,kn.createFromModelPath=function(e,t){return we(kn,e,{baseOptions:{modelAssetPath:t}})},kn.createFromModelBuffer=function(e,t){return we(kn,e,{baseOptions:{modelAssetBuffer:t}})},kn.createFromOptions=function(e,t){return we(kn,e,t)},kn.POSE_CONNECTIONS=qx,Be("module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS",kn.POSE_CONNECTIONS);var $x=(e,t)=>1/(1+1/(2*Math.PI*e*t)),gl=class{constructor(t=1.2,n=.02,i=1){this.minCutoff=t;this.beta=n;this.dCutoff=i;this.x=null;this.dx=[];this.t=0}filter(t,n){if(!this.x||t.length!==this.x.length)return this.x=t.slice(),this.dx=t.map(()=>0),this.t=n,t.slice();let i=Math.max(.001,n-this.t);this.t=n;let s=$x(this.dCutoff,i);for(let r=0;r<t.length;r++){let a=(t[r]-this.x[r])/i;this.dx[r]+=s*(a-this.dx[r]);let o=$x(this.minCutoff+this.beta*Math.abs(this.dx[r]),i);this.x[r]+=o*(t[r]-this.x[r])}return this.x.slice()}reset(){this.x=null}};var DA="1.2.3";function UA(){let e=window.sp||{},t=typeof e.keepsakeTryonWasm=="string"?e.keepsakeTryonWasm:`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${DA}/wasm`,n=typeof e.keepsakeTryonModel=="string"?e.keepsakeTryonModel:"https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";return{wasm:t,model:n}}async function Yx(e,t,n){let i=await fetch(e);if(!i.ok||!i.body)throw Error(`${e}: ${i.status}`);let s=Number(i.headers.get("content-length"))||t,r=i.body.getReader(),a=[],o=0;for(;;){let{done:h,value:d}=await r.read();if(h)break;a.push(d),o+=d.length,n(Math.min(o,s))}let l=new Uint8Array(o),c=0;for(let h of a)l.set(h,c),c+=h.length;return l}var Va=null;function jx(e){return Va||(Va=(async()=>{let{wasm:t,model:n}=UA(),i=await us.forVisionTasks(t),s={wasm:34e5,model:78e5},r={wasm:0,model:0},a=()=>e?.((r.wasm+r.model)/(s.wasm+s.model)),[,o]=await Promise.all([Yx(i.wasmBinaryPath,s.wasm,c=>{r.wasm=c,a()}).catch(()=>null),Yx(n,s.model,c=>{r.model=c,a()})]),l=c=>En.createFromOptions(i,{baseOptions:{modelAssetBuffer:o,delegate:c},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.6,minHandPresenceConfidence:.6,minTrackingConfidence:.5});try{return await l("GPU")}catch(c){return console.warn("[tryon] GPU \uC704\uC784 \uC2E4\uD328, CPU \uB85C \uC804\uD658",c),await l("CPU")}})(),Va.catch(()=>{Va=null}),Va)}var yu=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],FA=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Mu=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Zx=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],OA=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],bu=e=>Mu(e,1/(Math.hypot(e[0],e[1],e[2])||1)),$p=.062,Kx=.35,BA=.1,kA=[[0,5],[0,9],[0,13],[0,17],[5,17],[5,9],[13,17]],Su=class{constructor(t){this.landmarker=t;this.posFilter=new gl(1.4,6);this.axesFilter=new gl(1.1,.6);this.lost=0;this.debug=null}reset(){this.lost=0,this.posFilter.reset(),this.axesFilter.reset()}update(t,n,i,s,r){let a;try{a=this.landmarker.detectForVideo(t,n)}catch{return null}let o=a.landmarks?.[0],l=a.worldLandmarks?.[0];if(!o||!l)return++this.lost>8&&(this.posFilter.reset(),this.axesFilter.reset()),null;this.lost=0,this.debug={lm:o,wl:l};let c=q=>[o[q].x*i,o[q].y*s],h=q=>[l[q].x,l[q].y,l[q].z],d=$p/(Math.hypot(...yu(h(5),h(17)))||$p),u=0;for(let[q,Q]of kA){let at=Math.hypot(...yu(h(q),h(Q)))*d;at>.02&&(u=Math.max(u,Math.hypot(c(q)[0]-c(Q)[0],c(q)[1]-c(Q)[1])/at))}if(!u)return null;let f=r/u;if(f<.06||f>2)return null;let p=(q,Q)=>[(c(q)[0]-c(Q)[0])/u,(c(q)[1]-c(Q)[1])/u,(h(q)[2]-h(Q)[2])*d*BA],x=bu(p(0,9)),g=Math.max(-Kx,Math.min(Kx,x[2])),m=Math.hypot(x[0],x[1])||1,S=Math.sqrt(1-g*g)/m;x=[x[0]*S,x[1]*S,g];let w=p(5,17),v=bu(yu(w,Mu(x,Zx(w,x)))),[E,A]=c(0),_=FA([(E-i/2)*f/r,(A-s/2)*f/r,f],Mu(x,.015)),y=q=>[q[0],-q[1],-q[2]],z=y(_),N=y(x),G=y(v),X=n/1e3,Z=this.posFilter.filter(z,X),R=this.axesFilter.filter([...N,...G],X),K=bu([R[0],R[1],R[2]]),nt=[R[3],R[4],R[5]];nt=bu(yu(nt,Mu(K,Zx(nt,K))));let $=$p;return{position:Z,across:nt,normal:OA(K,nt),axis:K,halfWidth:$*.4,halfDepth:$*.29}}};var Yp={close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',flip:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><path d="M9.5 13.5a2.5 2.5 0 0 0 4.6 1.3M14.5 12.5a2.5 2.5 0 0 0-4.6-1.3"/><path d="M14.4 15.6l-.3-.8.8-.2M9.6 10.4l.3.8-.8.2"/></svg>'},zA=`
.sp-to,.sp-to *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
.sp-to{position:fixed;inset:0;z-index:2147482500;background:${je.pageBg};color:${je.text};font-size:12px;line-height:1.6;font-family:inherit;opacity:0;transition:opacity .35s ease;overscroll-behavior:contain;-webkit-user-select:none;user-select:none}
.sp-to.is-show{opacity:1}
.sp-to button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
.sp-to svg{width:22px;height:22px;display:block}
.sp-to-label{font-family:Mada,sans-serif;font-size:10px;letter-spacing:1.6px;text-transform:uppercase}
.sp-to-intro{position:absolute;inset:0;display:flex;flex-direction:column;overflow-y:auto}
.sp-to-top{display:flex;align-items:center;justify-content:space-between;height:52px;padding:0 10px;flex:none}
.sp-to-top button{width:40px;height:40px;display:flex;align-items:center;justify-content:center}
.sp-to-stage{position:relative;flex:none;height:min(42vh,400px);margin:0 auto;width:100%;max-width:520px}
.sp-to-stage:after{content:"";position:absolute;left:24%;right:24%;bottom:12%;height:14px;border-radius:50%;background:radial-gradient(closest-side,rgba(31,30,26,.13),transparent);pointer-events:none}
.sp-to-stage canvas{position:absolute;inset:0;width:100%;height:100%}
.sp-to-panel{width:100%;max-width:520px;margin:0 auto;padding:8px 24px calc(28px + env(safe-area-inset-bottom))}
.sp-to-title{margin:0;font-family:Mada,sans-serif;font-size:17.6px;font-weight:400;line-height:1.5}
.sp-to-sub{margin:4px 0 22px;color:${je.textMuted};font-size:12px;word-break:keep-all}
.sp-to-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 0;border-top:1px solid ${je.selection}}
.sp-to-row>span{font-size:13px;white-space:nowrap}
.sp-to-row>span b{font-weight:400;color:${je.textMuted};margin-right:6px}
.sp-to-opts{display:flex;gap:16px;flex-wrap:wrap;justify-content:flex-end}
.sp-to-opt{font-size:12px;color:${je.textMuted};transition:color .2s}
.sp-to-opt.is-on{color:#000;font-weight:700}
.sp-to-opt:disabled{color:${je.filterInactive};cursor:default}
.sp-to-opt small{font-size:10px;margin-left:4px}
.sp-to-chips{display:flex;gap:8px}
.sp-to .sp-to-chip{width:26px;height:26px;border:1px solid #e0e0e0;padding:4px}
.sp-to-chip i{display:block;width:100%;height:100%}
.sp-to .sp-to-chip.is-on{border-color:${je.text}}
.sp-to-charms{font-size:12px;color:${je.textMuted};text-align:right;word-break:keep-all}
.sp-to .sp-to-cta{position:relative;display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:22px;padding:13px 25px;background:${je.cartBtnBg};border:1px solid ${je.cartBtnBg}!important;font-size:12px;letter-spacing:1px;overflow:hidden}
.sp-to-cta:active{border-color:${je.btnBorderHover}!important}
@media (hover:hover){.sp-to-cta:hover{border-color:${je.btnBorderHover}!important}}
.sp-to-cta:disabled{opacity:.55}
.sp-to-progress{position:absolute;left:0;bottom:0;height:2px;background:${je.text};opacity:.35;transition:width .3s ease}
.sp-to-note{margin:12px 0 0;font-size:11px;color:${je.textMuted};text-align:center;word-break:keep-all}
.sp-to-error{margin:10px 0 0;font-size:11px;color:${je.text};text-align:center;word-break:keep-all}
.sp-to-cam{position:absolute;inset:0;background:#000;display:none;color:#fff}
.sp-to[data-step="cam"] .sp-to-cam{display:block}
.sp-to[data-step="cam"] .sp-to-intro{visibility:hidden}
.sp-to-cam canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.sp-to-cam.is-front canvas{transform:scaleX(-1)}
.sp-to-cam .sp-to-top{position:absolute;left:0;right:0;top:env(safe-area-inset-top);z-index:2}
.sp-to-cam .sp-to-top button{filter:drop-shadow(0 1px 3px rgba(0,0,0,.35))}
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
.sp-to-actions .is-primary{background:${je.cartBtnBg}!important;border-color:${je.cartBtnBg}!important;color:${je.text}}
.sp-to-actions button:disabled{opacity:.5}
.sp-to-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .45s ease}
.sp-to-flash.is-on{opacity:.85;transition:none}
.sp-to-shot{position:absolute;inset:0;z-index:5;display:none;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px 24px calc(24px + env(safe-area-inset-bottom));background:rgba(20,19,16,.92)}
.sp-to-shot.is-show{display:flex}
.sp-to-shot img{max-width:100%;max-height:70vh;display:block;box-shadow:0 10px 40px rgba(0,0,0,.35)}
.sp-to-shot .sp-to-actions{width:100%;max-width:360px}
`,GA=700;function Jx(e){let t={...e.selection,charms:e.selection.charms.map(H=>({...H}))},n=document.createElement("style");n.textContent=zA,document.head.appendChild(n);let i=document.createElement("div");i.className="sp-to",i.dataset.step="intro",i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-label","\uBE0C\uB808\uC774\uC2AC\uB9BF \uCC29\uC6A9\uD574\uBCF4\uAE30");let s=(H="")=>e.metals.map(J=>`<button type="button" class="sp-to-chip${H}" data-metal="${J.key}" aria-label="${J.label}"><i style="background:${J.swatch}"></i></button>`).join(""),r=e.chains.map(H=>`<button type="button" class="sp-to-opt" data-chain="${H.key}">${H.label}</button>`).join("");i.innerHTML=`
    <div class="sp-to-intro">
      <div class="sp-to-top"><span style="width:40px"></span><span class="sp-to-label">Try On</span><button type="button" data-act="close" aria-label="\uB2EB\uAE30">${Yp.close}</button></div>
      <div class="sp-to-stage"></div>
      <div class="sp-to-panel">
        <h2 class="sp-to-title">\uCC29\uC6A9\uD574\uBCF4\uAE30</h2>
        <p class="sp-to-sub">\uCE74\uBA54\uB77C\uB85C \uC190\uBAA9\uC744 \uBE44\uCD94\uBA74 \uAD6C\uC131\uD55C \uBE0C\uB808\uC774\uC2AC\uB9BF\uC774 \uC2E4\uC81C \uD06C\uAE30\uB85C \uAC78\uB824\uC694.</p>
        <div class="sp-to-row"><span><b>01</b>\uC81C\uD488</span><div class="sp-to-opts"><button type="button" class="sp-to-opt is-on">\uBE0C\uB808\uC774\uC2AC\uB9BF</button><button type="button" class="sp-to-opt" disabled>\uB124\uD06C\uB9AC\uC2A4<small>\uC900\uBE44 \uC911</small></button></div></div>
        <div class="sp-to-row"><span><b>02</b>\uCCB4\uC778</span><div class="sp-to-opts">${r}</div></div>
        <div class="sp-to-row"><span><b>03</b>\uCEEC\uB7EC</span><div class="sp-to-chips">${s()}</div></div>
        <div class="sp-to-row"><span><b>04</b>\uD39C\uB358\uD2B8</span><div class="sp-to-charms"></div></div>
        <button type="button" class="sp-to-cta" data-act="start"><span>\uCE74\uBA54\uB77C\uB85C \uCC29\uC6A9\uD574\uBCF4\uAE30</span><i class="sp-to-progress" style="width:0"></i></button>
        <p class="sp-to-error" hidden></p>
        <p class="sp-to-note">\uCE74\uBA54\uB77C \uC601\uC0C1\uC740 \uC774 \uAE30\uAE30 \uC548\uC5D0\uC11C\uB9CC \uCC98\uB9AC\uB418\uBA70 \uC800\uC7A5\uB418\uAC70\uB098 \uC804\uC1A1\uB418\uC9C0 \uC54A\uC544\uC694.</p>
      </div>
    </div>
    <div class="sp-to-cam">
      <div class="sp-to-top"><button type="button" data-act="back" aria-label="\uC635\uC158\uC73C\uB85C \uB3CC\uC544\uAC00\uAE30">${Yp.back}</button><span class="sp-to-label">Try On</span><button type="button" data-act="flip" aria-label="\uCE74\uBA54\uB77C \uC804\uD658">${Yp.flip}</button></div>
      <div class="sp-to-viewport"></div>
      <p class="sp-to-hint">\uBC18\uB300\uCABD \uC190\uBAA9\uC744 \uD654\uBA74 \uAC00\uC6B4\uB370\uC5D0<br>\uBE44\uCDB0 \uC8FC\uC138\uC694</p>
      <div class="sp-to-flash"></div>
      <div class="sp-to-dock">
        <div class="sp-to-tools"><div>${s()}</div><button type="button" class="sp-to-shutter" data-act="shot" aria-label="\uC0AC\uC9C4 \uCC0D\uAE30"><i></i></button><div>${r}</div></div>
        <div class="sp-to-actions"><button type="button" data-act="view">\uC0C1\uD488 \uD398\uC774\uC9C0</button><button type="button" class="is-primary" data-act="cart">\uC7A5\uBC14\uAD6C\uB2C8\uC5D0 \uB2F4\uAE30</button></div>
      </div>
      <div class="sp-to-shot"><img alt="\uCC29\uC6A9 \uC0AC\uC9C4"><div class="sp-to-actions"><button type="button" data-act="retake">\uB2E4\uC2DC \uCC0D\uAE30</button><button type="button" class="is-primary" data-act="save">\uC800\uC7A5 \xB7 \uACF5\uC720</button></div></div>
    </div>`,document.body.appendChild(i);let a=H=>i.querySelector(H);a(".sp-to-charms").textContent=e.charmText||"\uD39C\uB358\uD2B8 \uC5C6\uC774 \uCCB4\uC778\uB9CC";let o=document.documentElement.style.overflow;document.documentElement.style.overflow="hidden",requestAnimationFrame(()=>i.classList.add("is-show"));let l=document.createElement("canvas"),c;try{c=new _h(l)}catch(H){console.warn("[tryon] WebGL \uCD08\uAE30\uD654 \uC2E4\uD328",H),a(".sp-to-stage").innerHTML='<p class="sp-to-note" style="padding-top:40%">\uC774 \uAE30\uAE30\uC5D0\uC11C\uB294 3D \uBBF8\uB9AC\uBCF4\uAE30\uB97C \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC544\uC694.</p>',a('[data-act="start"]').disabled=!0;let J=()=>{i.remove(),n.remove(),document.documentElement.style.overflow=o,e.onClose(t)};return i.addEventListener("click",I=>{I.target.closest('[data-act="close"]')&&J()}),J}c.setSelection(t);function h(){i.querySelectorAll("[data-metal]").forEach(H=>H.classList.toggle("is-on",H.dataset.metal===t.metal)),i.querySelectorAll("[data-chain]").forEach(H=>H.classList.toggle("is-on",H.dataset.chain===t.chain)),a('[data-act="cart"]').disabled=!t.charms.some(H=>H.kind==="letter")}h();let d=0,u=performance.now(),f=u;function p(){let H=a(".sp-to-stage").getBoundingClientRect(),J=Math.min(2,window.devicePixelRatio||1);c.setSize(Math.round(H.width*J),Math.round(H.height*J)),c.resetCamera()}function x(H){let J=Math.min(.05,(H-u)/1e3);u=H,c.updateTurntable((H-f)/1e3,J),c.render(),d=requestAnimationFrame(x)}function g(){a(".sp-to-stage").appendChild(l),c.setVideo(null),p(),cancelAnimationFrame(d),u=performance.now(),d=requestAnimationFrame(x)}g();let m=a(".sp-to-progress"),S=a('[data-act="start"]'),w=a(".sp-to-error"),v=jx(H=>{m.style.width=`${Math.round(H*100)}%`});v.then(()=>{m.style.width="100%",setTimeout(()=>{m.style.opacity="0"},300)},H=>console.warn("[tryon] \uC190 \uC778\uC2DD \uBAA8\uB378 \uB85C\uB4DC \uC2E4\uD328",H));let E=null,A="environment",_=null,y=null,z=0,N=!1,G=0,X=0,Z=0,R=[0,-1,0],K=null,nt=document.createElement("canvas");nt.width=nt.height=12;let $=nt.getContext("2d",{willReadFrequently:!0});function q(){if(!K){R=[0,-1,0];return}let H=K.beta*Math.PI/180,J=K.gamma*Math.PI/180,I=[Math.sin(J)*Math.cos(H),-Math.sin(H),-Math.cos(H)*Math.cos(J)],F=(screen.orientation?.angle??0)*Math.PI/180;F&&(I=[I[0]*Math.cos(F)+I[1]*Math.sin(F),-I[0]*Math.sin(F)+I[1]*Math.cos(F),I[2]]),A==="user"&&(I=[-I[0],I[1],-I[2]]),R=R.map((U,Qt)=>U+(I[Qt]-U)*.25);let gt=Math.hypot(...R)||1;R=R.map(U=>U/gt)}let Q=H=>{H.beta==null||H.gamma==null||(K={beta:H.beta,gamma:H.gamma})};function at(){if(!y||!$)return;$.drawImage(y,0,0,12,12);let H=$.getImageData(0,0,12,12).data,J=0;for(let I=0;I<H.length;I+=4)J+=.2126*H[I]+.7152*H[I+1]+.0722*H[I+2];c.setAmbient(J/(H.length/4)/255)}function dt(){if(!N||!y||!_)return;let H=performance.now(),J=Math.min(.05,(H-(Z||H))/1e3);Z=H;let I=y.videoWidth,F=y.videoHeight;if(I&&F){let gt=VA(I,F);(l.width!==I||l.height!==F)&&c.setSize(I,F,gt),q();let U=_.update(y,H,I,F,gt);U&&(G=H),a(".sp-to-hint").classList.toggle("is-hide",H-G<GA),c.updateAR(U,R,J),X++%15===0&&at(),c.render()}Pt()}function Pt(){!N||!y||("requestVideoFrameCallback"in y?z=y.requestVideoFrameCallback(dt):z=requestAnimationFrame(dt))}async function Bt(){w.hidden=!0,S.disabled=!0;let H=S.querySelector("span");H.textContent="\uCE74\uBA54\uB77C \uC900\uBE44 \uC911\u2026";let J=window.DeviceOrientationEvent,I=J?.requestPermission?J.requestPermission().catch(()=>"denied"):Promise.resolve("granted");try{if(!navigator.mediaDevices?.getUserMedia)throw Object.assign(Error("unsupported"),{name:"NotSupportedError"});await ot(),await I==="granted"&&window.addEventListener("deviceorientation",Q),H.textContent="\uCC29\uC6A9 \uC900\uBE44 \uC911\u2026";let F=await v;_=new Su(F),window.sp.tryonDebug={tracker:_,scene:c},cancelAnimationFrame(d),a(".sp-to-viewport").appendChild(l),c.setVideo(y),c.camera.position.set(0,0,0),c.camera.rotation.set(0,0,0),i.dataset.step="cam",G=0,N=!0,Pt()}catch(F){console.warn("[tryon] \uCE74\uBA54\uB77C \uC2DC\uC791 \uC2E4\uD328",F),bt();let gt=F.name;w.textContent=gt==="NotAllowedError"?"\uCE74\uBA54\uB77C \uAD8C\uD55C\uC774 \uAEBC\uC838 \uC788\uC5B4\uC694. \uBE0C\uB77C\uC6B0\uC800 \uC124\uC815\uC5D0\uC11C \uCE74\uBA54\uB77C\uB97C \uD5C8\uC6A9\uD574 \uC8FC\uC138\uC694.":gt==="NotSupportedError"?"\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 \uCE74\uBA54\uB77C\uB97C \uC4F8 \uC218 \uC5C6\uC5B4\uC694. Safari \uB098 Chrome \uC5D0\uC11C \uC5F4\uC5B4 \uC8FC\uC138\uC694.":"\uCE74\uBA54\uB77C\uB97C \uC2DC\uC791\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.",w.hidden=!1}finally{S.disabled=!1,H.textContent="\uCE74\uBA54\uB77C\uB85C \uCC29\uC6A9\uD574\uBCF4\uAE30"}}async function ot(){bt(),E=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:A,width:{ideal:1280},height:{ideal:720}}}),y=document.createElement("video"),y.muted=!0,y.playsInline=!0,y.setAttribute("playsinline",""),y.srcObject=E,await y.play(),y.videoWidth||await new Promise(H=>y.addEventListener("loadedmetadata",H,{once:!0})),a(".sp-to-cam").classList.toggle("is-front",A==="user")}function bt(){N=!1,y&&"cancelVideoFrameCallback"in y&&y.cancelVideoFrameCallback(z),cancelAnimationFrame(z),E?.getTracks().forEach(H=>H.stop()),E=null,y&&(y.srcObject=null,y=null)}function Nt(){bt(),i.dataset.step="intro",a(".sp-to-shot").classList.remove("is-show"),g()}function st(){c.render();let H=l.width,J=l.height,I=l.getBoundingClientRect(),F=Math.max(I.width/H,I.height/J),gt=I.width/F,U=I.height/F,Qt=document.createElement("canvas");Qt.width=Math.round(gt),Qt.height=Math.round(U);let te=Qt.getContext("2d");A==="user"&&(te.translate(Qt.width,0),te.scale(-1,1)),te.drawImage(l,(H-gt)/2,(J-U)/2,gt,U,0,0,Qt.width,Qt.height),te.setTransform(1,0,0,1,0,0);let oe=Math.round(Qt.width*.022);return te.font=`${oe}px Mada, sans-serif`,te.fillStyle="rgba(255,255,255,.78)",te.letterSpacing=`${oe*.18}px`,te.fillText("KEEPSAKE STUDIO",oe*1.6,Qt.height-oe*1.8),new Promise(vt=>Qt.toBlob(vt,"image/jpeg",.92))}let k=null,P="";async function L(){let H=a(".sp-to-flash");H.classList.add("is-on"),requestAnimationFrame(()=>requestAnimationFrame(()=>H.classList.remove("is-on"))),k=await st(),k&&(P&&URL.revokeObjectURL(P),P=URL.createObjectURL(k),a(".sp-to-shot img").src=P,a(".sp-to-shot").classList.add("is-show"))}async function V(){if(!k)return;let H=new File([k],"keepsake-try-on.jpg",{type:"image/jpeg"}),J=navigator;if(J.share&&J.canShare?.({files:[H]}))try{await J.share({files:[H]});return}catch(F){if(F.name==="AbortError")return}let I=document.createElement("a");I.href=P,I.download=H.name,document.body.appendChild(I),I.click(),I.remove()}let ut=!1;async function mt(H){if(ut)return;ut=!0;let J=H.textContent;H.disabled=!0,H.textContent="\uB2F4\uB294 \uC911\u2026";try{j(),await e.onCart(t)}finally{ut=!1,H.disabled=!1,H.textContent=J}}i.addEventListener("click",H=>{let J=H.target.closest("[data-act],[data-metal],[data-chain]");if(!J)return;if(J.dataset.metal){t={...t,metal:J.dataset.metal},c.setSelection(t),h();return}if(J.dataset.chain){t={...t,chain:J.dataset.chain},c.setSelection(t),h();return}let I=J.dataset.act;I==="close"?j():I==="start"?Bt():I==="back"?Nt():I==="flip"?(A=A==="user"?"environment":"user",N=!1,ot().then(()=>{c.setVideo(y),_?.reset(),N=!0,Pt()}).catch(()=>Nt())):I==="shot"?L():I==="retake"?a(".sp-to-shot").classList.remove("is-show"):I==="save"?V():I==="view"?(j(),e.onView(t)):I==="cart"&&mt(J)});let T=()=>{i.dataset.step==="cam"&&(document.hidden?bt():ot().then(()=>{c.setVideo(y),N=!0,Pt()}).catch(()=>Nt()))};document.addEventListener("visibilitychange",T);let Y=()=>{i.dataset.step==="intro"&&p()};window.addEventListener("resize",Y),history.pushState({spTryOn:!0},"");let D=()=>j(!0);window.addEventListener("popstate",D);let et=!1;function j(H=!1){et||(et=!0,bt(),cancelAnimationFrame(d),window.removeEventListener("deviceorientation",Q),window.removeEventListener("popstate",D),window.removeEventListener("resize",Y),document.removeEventListener("visibilitychange",T),!H&&history.state?.spTryOn&&history.back(),P&&URL.revokeObjectURL(P),c?.dispose(),i.classList.remove("is-show"),setTimeout(()=>{i.remove(),n.remove(),document.documentElement.style.overflow=o,am()},350),e.onClose(t))}return()=>j()}function VA(e,t){let n=Number(window.sp?.keepsakeTryonFocal);return(n>0?n:.74)*Math.max(e,t)}window.sp||(window.sp={});window.sp.keepsakeTryon={open:Jx};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
