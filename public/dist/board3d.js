(()=>{var fp=Object.create;var Gh=Object.defineProperty;var up=Object.getOwnPropertyDescriptor;var dp=Object.getOwnPropertyNames;var pp=Object.getPrototypeOf,mp=Object.prototype.hasOwnProperty;var gp=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var xp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of dp(t))!mp.call(i,s)&&s!==e&&Gh(i,s,{get:()=>t[s],enumerable:!(n=up(t,s))||n.enumerable});return i};var _p=(i,t,e)=>(e=i!=null?fp(pp(i)):{},xp(t||!i||!i.__esModule?Gh(e,"default",{value:i,enumerable:!0}):e,i));var qu=gp((Xu,il)=>{(function(i,t){typeof il=="object"&&il.exports?il.exports=t():i.JGMoney=t()})(typeof self!="undefined"?self:Xu,function(){"use strict";var i=function(r){return String(Math.abs(Math.round(r))).replace(/\B(?=(\d{3})+(?!\d))/g,",")};function t(r){if(r==="USD")return{usd:!0,fmt:function(a){return(a<0?"\u2212":"")+"$"+i(a)},signed:function(a){return(a>0?"+":a<0?"\u2212":"")+"$"+i(a)},list:function(a){return a.map(function(l){return(l<0?"\u2212":"")+"$"+i(l)}).join("\uFF0F")},signedList:function(a){return a.map(this.signed).join("\uFF0F")}};var o=function(a){return(a>0?"+":a<0?"\u2212":"\xB1")+Math.abs(a)};return{usd:!1,fmt:function(a){return a+"\u4E07\u5186"},signed:function(a){return o(a)+"\u4E07\u5186"},list:function(a){return a.join("\uFF0F")+"\u4E07\u5186"},signedList:function(a){return a.map(o).join("\uFF0F")+"\u4E07\u5186"}}}var e=[[1,3],[4,7],[8,10]],n=function(r){return r<=e[0][1]?0:r<=e[1][1]?1:2},s=function(r){return e[r][0]+"\u301C"+e[r][1]};return{make:t,usd:t("USD"),yen:t("JPY"),PAY_ROLLS:e,bandOf:n,rollText:s}})});var Mf=0,y0=1,Sf=2;var bo=1,hc=2,lr=3,mi=0,In=1,Pn=2,bs=0,hr=1,b0=2,v0=3,M0=4,Ef=5;var vs=100,Tf=101,wf=102,Af=103,Rf=104,Cf=200,If=201,Pf=202,Lf=203,S0=204,E0=205,Nf=206,Df=207,Uf=208,Ff=209,Of=210,Bf=211,zf=212,Hf=213,Gf=214,Aa=0,Ra=1,Ca=2,Ks=3,Ia=4,Pa=5,La=6,Na=7,fc=0,Vf=1,kf=2,gi=0,T0=1,w0=2,A0=3,Ms=4,R0=5,C0=6,I0=7;var P0=300,Ss=301,fr=302,uc=303,dc=304,Da=1e3,hi=1001,Ua=1002,dn=1003,Wf=1004;var vo=1005;var Rn=1006,pc=1007;var Oi=1008;var On=1009,L0=1010,N0=1011,ur=1012,mc=1013,ii=1014,Zn=1015,si=1016,gc=1017,xc=1018,Es=1020,D0=35902,U0=35899,F0=1021,O0=1022,ri=1023,Li=1026,Bi=1027,_c=1028,yc=1029,cs=1030,bc=1031;var vc=1033,Mo=33776,So=33777,Eo=33778,To=33779,Mc=35840,Sc=35841,Ec=35842,Tc=35843,wc=36196,Ac=37492,Rc=37496,Cc=37488,Ic=37489,wo=37490,Pc=37491,Lc=37808,Nc=37809,Dc=37810,Uc=37811,Fc=37812,Oc=37813,Bc=37814,zc=37815,Hc=37816,Gc=37817,Vc=37818,kc=37819,Wc=37820,Xc=37821,qc=36492,Yc=36494,Zc=36495,Jc=36283,Kc=36284,Ao=36285,$c=36286;var Xr=2300,Fa=2301,Ta=2302,a0=2303,c0=2400,l0=2401,h0=2402;var Xf=3200;var Ro=0,qf=1,zi="",Mn="srgb",qr="srgb-linear",Yr="linear",Pe="srgb";var wa=7680;var Yf=519,Zf=512,Jf=513,Kf=514,B0=515,$f=516,jf=517,z0=518,H0=519,Qf=35044;var G0="300 es",Yn=2e3,$s=2001;function yp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function bp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tu(){let i=Zr("canvas");return i.style.display="block",i}var Vh={},js=null;function V0(...i){let t="THREE."+i.shift();js?js("log",t,...i):console.log(t,...i)}function eu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function re(...i){i=eu(i);let t="THREE."+i.shift();if(js)js("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function oe(...i){i=eu(i);let t="THREE."+i.shift();if(js)js("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Vr(...i){let t=i.join(" ");t in Vh||(Vh[t]=!0,re(...i))}function nu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var iu={[Aa]:Aa,[Ca]:La,[Ia]:Ia,[Ks]:Pa,[Ra]:Ra,[La]:Ca,[Na]:Na,[Pa]:Ks},ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fl=Math.PI/180,Oa=180/Math.PI;function dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function vp(i,t){return(i%t+t)%t}function Ol(i,t,e){return(1-e)*i+e*t}function su(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function k0(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mp(i,t){if(t.constructor===Float32Array)return i;let e=k0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Sp(i,t){if(t.constructor===Float32Array)return i;let e=k0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var J0=class J0{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};J0.prototype.isVector2=!0;var Rt=J0,Dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],m=r[o+1],d=r[o+2],x=r[o+3];if(f!==x||l!==u||c!==m||h!==d){let p=l*u+c*m+h*d+f*x;p<0&&(u=-u,m=-m,d=-d,x=-x,p=-p);let g=1-a;if(p<.9995){let y=Math.acos(p),v=Math.sin(y);g=Math.sin(g*y)/v,a=Math.sin(a*y)/v,l=l*g+u*a,c=c*g+m*a,h=h*g+d*a,f=f*g+x*a}else{l=l*g+u*a,c=c*g+m*a,h=h*g+d*a,f=f*g+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],m=r[o+2],d=r[o+3];return t[e]=a*d+h*f+l*m-c*u,t[e+1]=l*d+h*u+c*f-a*m,t[e+2]=c*d+h*m+a*u-l*f,t[e+3]=h*d-a*f-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),m=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*m*d,this._y=c*m*f-u*h*d,this._z=c*h*d+u*m*f,this._w=c*h*f-u*m*d;break;case"YXZ":this._x=u*h*f+c*m*d,this._y=c*m*f-u*h*d,this._z=c*h*d-u*m*f,this._w=c*h*f+u*m*d;break;case"ZXY":this._x=u*h*f-c*m*d,this._y=c*m*f+u*h*d,this._z=c*h*d+u*m*f,this._w=c*h*f-u*m*d;break;case"ZYX":this._x=u*h*f-c*m*d,this._y=c*m*f+u*h*d,this._z=c*h*d-u*m*f,this._w=c*h*f+u*m*d;break;case"YZX":this._x=u*h*f+c*m*d,this._y=c*m*f+u*h*d,this._z=c*h*d-u*m*f,this._w=c*h*f-u*m*d;break;case"XZY":this._x=u*h*f-c*m*d,this._y=c*m*f-u*h*d,this._z=c*h*d+u*m*f,this._w=c*h*f+u*m*d;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K0=class K0{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bl.copy(this).projectOnVector(t),this.sub(Bl)}reflect(t){return this.sub(Bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};K0.prototype.isVector3=!0;var H=K0,Bl=new H,kh=new Dn,$0=class $0{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],m=n[5],d=n[8],x=s[0],p=s[3],g=s[6],y=s[1],v=s[4],_=s[7],M=s[2],S=s[5],b=s[8];return r[0]=o*x+a*y+l*M,r[3]=o*p+a*v+l*S,r[6]=o*g+a*_+l*b,r[1]=c*x+h*y+f*M,r[4]=c*p+h*v+f*S,r[7]=c*g+h*_+f*b,r[2]=u*x+m*y+d*M,r[5]=u*p+m*v+d*S,r[8]=u*g+m*_+d*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,m=c*r-o*l,d=e*f+n*u+s*m;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zl.makeScale(t,e)),this}rotate(t){return Vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zl.makeRotation(-t)),this}translate(t,e){return Vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};$0.prototype.isMatrix3=!0;var ce=$0,zl=new ce,Wh=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ep(){let i={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qr]:{primaries:t,whitePoint:n,transfer:Yr,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var Te=Ep();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Us,Ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=Zr("canvas")),Us.width=t.width,Us.height=t.height;let s=Us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tp=0,Qs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Hl(s[o].image)):r.push(Hl(s[o]))}else r=Hl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Hl(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}var wp=0,Gl=new H,Cn=class i extends ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,s=hi,r=Rn,o=Oi,a=ri,l=On,c=i.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=dr(),this.name="",this.source=new Qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gl).x}get height(){return this.source.getSize(Gl).y}get depth(){return this.source.getSize(Gl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==P0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Da:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Da:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=P0;Cn.DEFAULT_ANISOTROPY=1;var j0=class j0{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],d=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(d-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(d+p)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(m+1)/2,M=(g+1)/2,S=(h+u)/4,b=(f+x)/4,E=(d+p)/4;return v>_&&v>M?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=b/n):_>M?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=E/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=b/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-d)*(p-d)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-d)/y,this.y=(f-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};j0.prototype.isVector4=!0;var Ze=j0,za=class extends ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends za{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jr=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var lc=class lc{constructor(t,e,n,s,r,o,a,l,c,h,f,u,m,d,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,m,d,x,p)}set(t,e,n,s,r,o,a,l,c,h,f,u,m,d,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=m,g[7]=d,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),o=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,m=o*f,d=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+d*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=d+m*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,m=l*f,d=c*h,x=c*f;e[0]=u+x*a,e[4]=d*a-m,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-d,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,m=l*f,d=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=d+m*a,e[1]=m+d*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,m=o*f,d=a*h,x=a*f;e[0]=l*h,e[4]=d*c-m,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=m*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,m=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=d*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*f+d,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,m=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=m*f-d,e[2]=d*f-m,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ap,t,Rp)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Ji.crossVectors(n,Hn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Ji.crossVectors(n,Hn)),Ji.normalize(),na.crossVectors(Hn,Ji),s[0]=Ji.x,s[4]=na.x,s[8]=Hn.x,s[1]=Ji.y,s[5]=na.y,s[9]=Hn.y,s[2]=Ji.z,s[6]=na.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],m=n[13],d=n[2],x=n[6],p=n[10],g=n[14],y=n[3],v=n[7],_=n[11],M=n[15],S=s[0],b=s[4],E=s[8],C=s[12],T=s[1],I=s[5],P=s[9],z=s[13],F=s[2],Y=s[6],$=s[10],X=s[14],lt=s[3],st=s[7],U=s[11],O=s[15];return r[0]=o*S+a*T+l*F+c*lt,r[4]=o*b+a*I+l*Y+c*st,r[8]=o*E+a*P+l*$+c*U,r[12]=o*C+a*z+l*X+c*O,r[1]=h*S+f*T+u*F+m*lt,r[5]=h*b+f*I+u*Y+m*st,r[9]=h*E+f*P+u*$+m*U,r[13]=h*C+f*z+u*X+m*O,r[2]=d*S+x*T+p*F+g*lt,r[6]=d*b+x*I+p*Y+g*st,r[10]=d*E+x*P+p*$+g*U,r[14]=d*C+x*z+p*X+g*O,r[3]=y*S+v*T+_*F+M*lt,r[7]=y*b+v*I+_*Y+M*st,r[11]=y*E+v*P+_*$+M*U,r[15]=y*C+v*z+_*X+M*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],d=t[3],x=t[7],p=t[11],g=t[15],y=l*m-c*u,v=a*m-c*f,_=a*u-l*f,M=o*m-c*h,S=o*u-l*h,b=o*f-a*h;return e*(x*y-p*v+g*_)-n*(d*y-p*M+g*S)+s*(d*v-x*M+g*b)-r*(d*_-x*S+p*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],d=t[12],x=t[13],p=t[14],g=t[15],y=e*a-n*o,v=e*l-s*o,_=e*c-r*o,M=n*l-s*a,S=n*c-r*a,b=s*c-r*l,E=h*x-f*d,C=h*p-u*d,T=h*g-m*d,I=f*p-u*x,P=f*g-m*x,z=u*g-m*p,F=y*z-v*P+_*I+M*T-S*C+b*E;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/F;return t[0]=(a*z-l*P+c*I)*Y,t[1]=(s*P-n*z-r*I)*Y,t[2]=(x*b-p*S+g*M)*Y,t[3]=(u*S-f*b-m*M)*Y,t[4]=(l*T-o*z-c*C)*Y,t[5]=(e*z-s*T+r*C)*Y,t[6]=(p*_-d*b-g*v)*Y,t[7]=(h*b-u*_+m*v)*Y,t[8]=(o*P-a*T+c*E)*Y,t[9]=(n*T-e*P-r*E)*Y,t[10]=(d*S-x*_+g*y)*Y,t[11]=(f*_-h*S-m*y)*Y,t[12]=(a*C-o*I-l*E)*Y,t[13]=(e*I-n*C+s*E)*Y,t[14]=(x*v-d*M-p*y)*Y,t[15]=(h*M-f*v+u*y)*Y,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,m=r*h,d=r*f,x=o*h,p=o*f,g=a*f,y=l*c,v=l*h,_=l*f,M=n.x,S=n.y,b=n.z;return s[0]=(1-(x+g))*M,s[1]=(m+_)*M,s[2]=(d-v)*M,s[3]=0,s[4]=(m-_)*S,s[5]=(1-(u+g))*S,s[6]=(p+y)*S,s[7]=0,s[8]=(d+v)*b,s[9]=(p-y)*b,s[10]=(1-(u+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Fs.set(s[0],s[1],s[2]).length(),a=Fs.set(s[4],s[5],s[6]).length(),l=Fs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),jn.copy(this);let c=1/o,h=1/a,f=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=f,jn.elements[9]*=f,jn.elements[10]*=f,e.setFromRotationMatrix(jn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Yn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),d,x;if(l)d=r/(o-r),x=o*r/(o-r);else if(a===Yn)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===$s)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Yn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),d,x;if(l)d=1/(o-r),x=o/(o-r);else if(a===Yn)d=-2/(o-r),x=-(o+r)/(o-r);else if(a===$s)d=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};lc.prototype.isMatrix4=!0;var ge=lc,Fs=new H,jn=new ge,Ap=new H(0,0,0),Rp=new H(1,1,1),Ji=new H,na=new H,Hn=new H,qh=new ge,Yh=new Dn,Un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-be(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yh.setFromEuler(this),this.setFromQuaternion(Yh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cp=0,Zh=new H,Os=new Dn,wi=new ge,ia=new H,Ur=new H,Ip=new H,Pp=new Dn,Jh=new H(1,0,0),Kh=new H(0,1,0),$h=new H(0,0,1),jh={type:"added"},Lp={type:"removed"},Bs={type:"childadded",child:null},Vl={type:"childremoved",child:null},Sn=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Un,n=new Dn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new ce}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(Jh,t)}rotateY(t){return this.rotateOnAxis(Kh,t)}rotateZ(t){return this.rotateOnAxis($h,t)}translateOnAxis(t,e){return Zh.copy(t).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jh,t)}translateY(t){return this.translateOnAxis(Kh,t)}translateZ(t){return this.translateOnAxis($h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ia.copy(t):ia.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Ur,ia,this.up):wi.lookAt(ia,Ur,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(wi),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lp),Vl.child=t,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,Ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),m=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Sn.DEFAULT_UP=new H(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ne=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Np={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,d=.005;c.inputState.pinching&&u>m+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Np)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},sa={h:0,s:0,l:0};function kl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=vp(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=kl(o,r,t+1/3),this.g=kl(o,r,t),this.b=kl(o,r,t-1/3)}return Te.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=ru[t.toLowerCase()];return n!==void 0?this.setHex(n,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return Te.workingToColorSpace(vn.copy(this),t),Math.round(be(vn.r*255,0,255))*65536+Math.round(be(vn.g*255,0,255))*256+Math.round(be(vn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Mn){Te.workingToColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(sa);let n=Ol(Ki.h,sa.h,e),s=Ol(Ki.s,sa.s,e),r=Ol(Ki.l,sa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new kt;kt.NAMES=ru;var Kr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xs=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new H,Ai=new H,Wl=new H,Ri=new H,zs=new H,Hs=new H,Qh=new H,Xl=new H,ql=new H,Yl=new H,Zl=new Ze,Jl=new Ze,Kl=new Ze,ts=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),Ai.subVectors(n,e),Wl.subVectors(t,e);let o=Qn.dot(Qn),a=Qn.dot(Ai),l=Qn.dot(Wl),c=Ai.dot(Ai),h=Ai.dot(Wl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*l-a*h)*u,d=(o*h-a*l)*u;return r.set(1-m-d,d,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Zl.setScalar(0),Jl.setScalar(0),Kl.setScalar(0),Zl.fromBufferAttribute(t,e),Jl.fromBufferAttribute(t,n),Kl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Zl,r.x),o.addScaledVector(Jl,r.y),o.addScaledVector(Kl,r.z),o}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),Ai.subVectors(t,e),Qn.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Qn.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;zs.subVectors(s,n),Hs.subVectors(r,n),Xl.subVectors(t,n);let l=zs.dot(Xl),c=Hs.dot(Xl);if(l<=0&&c<=0)return e.copy(n);ql.subVectors(t,s);let h=zs.dot(ql),f=Hs.dot(ql);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(zs,o);Yl.subVectors(t,r);let m=zs.dot(Yl),d=Hs.dot(Yl);if(d>=0&&m<=d)return e.copy(r);let x=m*c-l*d;if(x<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Hs,a);let p=h*d-m*f;if(p<=0&&f-h>=0&&m-d>=0)return Qh.subVectors(r,s),a=(f-h)/(f-h+(m-d)),e.copy(s).addScaledVector(Qh,a);let g=1/(p+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(zs,o).addScaledVector(Hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ra.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)),ra.applyMatrix4(t.matrixWorld),this.union(ra)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fr),oa.subVectors(this.max,Fr),Gs.subVectors(t.a,Fr),Vs.subVectors(t.b,Fr),ks.subVectors(t.c,Fr),$i.subVectors(Vs,Gs),ji.subVectors(ks,Vs),ds.subVectors(Gs,ks);let e=[0,-$i.z,$i.y,0,-ji.z,ji.y,0,-ds.z,ds.y,$i.z,0,-$i.x,ji.z,0,-ji.x,ds.z,0,-ds.x,-$i.y,$i.x,0,-ji.y,ji.x,0,-ds.y,ds.x,0];return!$l(e,Gs,Vs,ks,oa)||(e=[1,0,0,0,1,0,0,0,1],!$l(e,Gs,Vs,ks,oa))?!1:(aa.crossVectors($i,ji),e=[aa.x,aa.y,aa.z],$l(e,Gs,Vs,ks,oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new H,new H,new H,new H,new H,new H,new H,new H],ti=new H,ra=new Fn,Gs=new H,Vs=new H,ks=new H,$i=new H,ji=new H,ds=new H,Fr=new H,oa=new H,aa=new H,ps=new H;function $l(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ps.fromArray(i,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var sn=new H,ca=new Rt,Dp=0,Oe=class extends ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qf,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=t!==void 0?k0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ca.fromBufferAttribute(this,e),ca.applyMatrix3(t),this.setXY(e,ca.x,ca.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Mp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sp(t,this.array)}};var $r=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var jr=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Up=new Fn,Or=new H,jl=new H,di=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Up.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(jl)),this.expandByPoint(Or.copy(t.center).sub(jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fp=0,qn=new ge,Ql=new Sn,Ws=new H,Gn=new Fn,Br=new Fn,un=new H,ye=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yp(t)?jr:$r)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return Ql.lookAt(t),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(Gn.min,Br.min),Gn.expandByPoint(un),un.addVectors(Gn.max,Br.max),Gn.expandByPoint(un)):(Gn.expandByPoint(Br.min),Gn.expandByPoint(Br.max))}Gn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(un));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)un.fromBufferAttribute(a,c),l&&(Ws.fromBufferAttribute(t,c),un.add(Ws)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new H,l[C]=new H;let h=new H,f=new H,u=new H,m=new Rt,d=new Rt,x=new Rt,p=new H,g=new H;function y(C,T,I){c[C]=c[T]=c[I]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,I),m.fromBufferAttribute(r,C),d.fromBufferAttribute(r,T),x.fromBufferAttribute(r,I),f.sub(h),u.sub(h),d.sub(m),x.sub(m);let P=1/(d.x*x.y-x.x*d.y);isFinite(P)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(P),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-x.x).multiplyScalar(P),a[C].add(p),a[T].add(p),a[I].add(p),l[C].add(g),l[T].add(g),l[I].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,T=v.length;C<T;++C){let I=v[C],P=I.start,z=I.count;for(let F=P,Y=P+z;F<Y;F+=3)y(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let _=new H,M=new H,S=new H,b=new H;function E(C){S.fromBufferAttribute(s,C),b.copy(S);let T=a[C];_.copy(T),_.sub(S.multiplyScalar(S.dot(T))).normalize(),M.crossVectors(b,T);let P=M.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,P)}for(let C=0,T=n.count;C<T;++C)c[C]&&E(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,f=new H;if(t)for(let u=0,m=t.count;u<m;u+=3){let d=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),m=0,d=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let g=0;g<h;g++)u[d++]=c[m++]}return new Oe(u,h,f)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var t0=new H,Op=new H,Bp=new ce,Vn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=t0.subVectors(n,e).cross(Op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(t0),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bp.getNormalMatrix(t),s=this.coplanarPoint(t0).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zp=0,Ni=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=hr,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=S0,this.blendDst=E0,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wa,this.stencilZFail=wa,this.stencilZPass=wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ii=new H,e0=new H,la=new H,ha=new H,Qr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){e0.copy(t).add(e).multiplyScalar(.5),la.copy(e).sub(t).normalize(),ha.copy(this.origin).sub(e0);let r=t.distanceTo(e)*.5,o=-this.direction.dot(la),a=ha.dot(this.direction),l=-ha.dot(la),c=ha.lengthSq(),h=Math.abs(1-o*o),f,u,m,d;if(h>0)if(f=o*l-a,u=o*a-l,d=r*h,f>=0)if(u>=-d)if(u<=d){let x=1/h;f*=x,u*=x,m=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(e0).addScaledVector(la,u),m}intersectSphere(t,e){if(t.radius<0)return null;Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,m=t.z-o.z,d=e.x-o.x,x=e.y-o.y,p=e.z-o.z,g=n.x-o.x,y=n.y-o.y,v=n.z-o.z,_=Math.abs(l),M=Math.abs(c),S=Math.abs(h),b,E,C,T,I,P,z,F,Y,$,X,lt;if(_>=M&&_>=S?(C=l,P=f,Y=d,lt=g,l>=0?(b=c,E=h,T=u,I=m,z=x,F=p,$=y,X=v):(b=h,E=c,T=m,I=u,z=p,F=x,$=v,X=y)):M>=S?(C=c,P=u,Y=x,lt=y,c>=0?(b=h,E=l,T=m,I=f,z=p,F=d,$=v,X=g):(b=l,E=h,T=f,I=m,z=d,F=p,$=g,X=v)):(C=h,P=m,Y=p,lt=v,h>=0?(b=l,E=c,T=f,I=u,z=d,F=x,$=g,X=y):(b=c,E=l,T=u,I=f,z=x,F=d,$=y,X=g)),C===0)return null;let st=b/C,U=E/C,O=1/C,W=T-st*P,Z=I-U*P,B=z-st*Y,G=F-U*Y,J=$-st*lt,Q=X-U*lt,tt=J*G-Q*B,mt=W*Q-Z*J,Pt=B*Z-G*W;if(s){if(tt<0||mt<0||Pt<0)return null}else if((tt<0||mt<0||Pt<0)&&(tt>0||mt>0||Pt>0))return null;let xt=tt+mt+Pt;if(xt===0)return null;let Vt=O*(tt*P+mt*Y+Pt*lt);return(xt>0?Vt<0:Vt>0)?null:this.at(Vt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ei=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},tf=new ge,ms=new Qr,fa=new di,ef=new H,ua=new H,da=new H,pa=new H,n0=new H,ma=new H,nf=new H,ga=new H,te=class extends Sn{constructor(t=new ye,e=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(n0.fromBufferAttribute(f,t),o?ma.addScaledVector(n0,h):ma.addScaledVector(n0.sub(e),h))}e.add(ma)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(fa.containsPoint(ms.origin)===!1&&(ms.intersectSphere(fa,ef)===null||ms.origin.distanceToSquared(ef)>(t.far-t.near)**2))&&(tf.copy(r).invert(),ms.copy(t.ray).applyMatrix4(tf),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,x=u.length;d<x;d++){let p=u[d],g=o[p.materialIndex],y=Math.max(p.start,m.start),v=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,M=v;_<M;_+=3){let S=a.getX(_),b=a.getX(_+1),E=a.getX(_+2);s=xa(this,g,t,n,c,h,f,S,b,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=d,g=x;p<g;p+=3){let y=a.getX(p),v=a.getX(p+1),_=a.getX(p+2);s=xa(this,o,t,n,c,h,f,y,v,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,x=u.length;d<x;d++){let p=u[d],g=o[p.materialIndex],y=Math.max(p.start,m.start),v=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,M=v;_<M;_+=3){let S=_,b=_+1,E=_+2;s=xa(this,g,t,n,c,h,f,S,b,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=d,g=x;p<g;p+=3){let y=p,v=p+1,_=p+2;s=xa(this,o,t,n,c,h,f,y,v,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Hp(i,t,e,n,s,r,o,a){let l;if(t.side===In?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===mi,a),l===null)return null;ga.copy(a),ga.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ga);return c<e.near||c>e.far?null:{distance:c,point:ga.clone(),object:i}}function xa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ua),i.getVertexPosition(l,da),i.getVertexPosition(c,pa);let h=Hp(i,t,e,n,ua,da,pa,nf);if(h){let f=new H;ts.getBarycoord(nf,ua,da,pa,f),s&&(h.uv=ts.getInterpolatedAttribute(s,a,l,c,f,new Rt)),r&&(h.uv1=ts.getInterpolatedAttribute(r,a,l,c,f,new Rt)),o&&(h.normal=ts.getInterpolatedAttribute(o,a,l,c,f,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new H,materialIndex:0};ts.getNormal(ua,da,pa,u.normal),h.face=u,h.barycoord=f}return h}var to=class extends Cn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=dn,h=dn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nr=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xs=new ge,sf=new ge,_a=[],rf=new Fn,Gp=new ge,zr=new te,Hr=new di,es=class extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),rf.copy(t.boundingBox).applyMatrix4(Xs),this.boundingBox.union(rf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),Hr.copy(t.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),t.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),sf.multiplyMatrices(n,Xs),zr.matrixWorld=sf,zr.raycast(t,_a);for(let o=0,a=_a.length;o<a;o++){let l=_a[o];l.instanceId=r,l.object=this,e.push(l)}_a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new to(new Float32Array(s*this.count),s,this.count,_c,Zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gs=new di,Vp=new Rt(.5,.5),ya=new H,ns=class{constructor(t=new Vn,e=new Vn,n=new Vn,s=new Vn,r=new Vn,o=new Vn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],d=r[8],x=r[9],p=r[10],g=r[11],y=r[12],v=r[13],_=r[14],M=r[15];if(s[0].setComponents(c-o,m-h,g-d,M-y).normalize(),s[1].setComponents(c+o,m+h,g+d,M+y).normalize(),s[2].setComponents(c+a,m+f,g+x,M+v).normalize(),s[3].setComponents(c-a,m-f,g-x,M-v).normalize(),n)s[4].setComponents(l,u,p,_).normalize(),s[5].setComponents(c-l,m-u,g-p,M-_).normalize();else if(s[4].setComponents(c-l,m-u,g-p,M-_).normalize(),e===Yn)s[5].setComponents(c+l,m+u,g+p,M+_).normalize();else if(e===$s)s[5].setComponents(l,u,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=Vp.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ya.x=s.normal.x>0?t.max.x:t.min.x,ya.y=s.normal.y>0?t.max.y:t.min.y,ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},of=new ge,Ga=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];of.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ns),n[s].setFromProjectionMatrix(of,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var eo=class extends Cn{constructor(t=[],e=Ss,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},is=class extends Cn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends Cn{constructor(t,e,n=ii,s,r,o,a=dn,l=dn,c,h=Li,f=1){if(h!==Li&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},no=class extends Di{constructor(t,e=ii,n=Ss,s,r,o=dn,a=dn,l,c=Li){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},io=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xe=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,m=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(f,2));function d(x,p,g,y,v,_,M,S,b,E,C){let T=_/b,I=M/E,P=_/2,z=M/2,F=S/2,Y=b+1,$=E+1,X=0,lt=0,st=new H;for(let U=0;U<$;U++){let O=U*I-z;for(let W=0;W<Y;W++){let Z=W*T-P;st[x]=Z*y,st[p]=O*v,st[g]=F,c.push(st.x,st.y,st.z),st[x]=0,st[p]=0,st[g]=S>0?1:-1,h.push(st.x,st.y,st.z),f.push(W/b),f.push(1-U/E),X+=1}}for(let U=0;U<E;U++)for(let O=0;O<b;O++){let W=u+O+Y*U,Z=u+O+Y*(U+1),B=u+(O+1)+Y*(U+1),G=u+(O+1)+Y*U;l.push(W,Z,G),l.push(Z,B,G),lt+=6}a.addGroup(m,lt,C),m+=lt,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},so=class i extends ye{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,m=2*f+u,d=n*2+r,x=s+1,p=new H,g=new H;for(let y=0;y<=d;y++){let v=0,_=0,M=0,S=0;if(y<=n){let C=y/n,T=C*Math.PI/2;_=-h-t*Math.cos(T),M=t*Math.sin(T),S=-t*Math.cos(T),v=C*f}else if(y<=n+r){let C=(y-n)/r;_=-h+C*e,M=t,S=0,v=f+C*u}else{let C=(y-n-r)/n,T=C*Math.PI/2;_=h+t*Math.sin(T),M=t*Math.cos(T),S=t*Math.sin(T),v=f+u+C*f}let b=Math.max(0,Math.min(1,v/m)),E=0;y===0?E=.5/s:y===d&&(E=-.5/s);for(let C=0;C<=s;C++){let T=C/s,I=T*Math.PI*2,P=Math.sin(I),z=Math.cos(I);g.x=-M*z,g.y=_,g.z=M*P,a.push(g.x,g.y,g.z),p.set(-M*z,S,M*P),p.normalize(),l.push(p.x,p.y,p.z),c.push(T+E,b)}if(y>0){let C=(y-1)*x;for(let T=0;T<s;T++){let I=C+T,P=C+T+1,z=y*x+T,F=y*x+T+1;o.push(I,P,z),o.push(P,F,z)}}}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Ie=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],d=0,x=[],p=n/2,g=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(m,2));function y(){let _=new H,M=new H,S=0,b=(e-t)/n;for(let E=0;E<=r;E++){let C=[],T=E/r,I=T*(e-t)+t;for(let P=0;P<=s;P++){let z=P/s,F=z*l+a,Y=Math.sin(F),$=Math.cos(F);M.x=I*Y,M.y=-T*n+p,M.z=I*$,f.push(M.x,M.y,M.z),_.set(Y,b,$).normalize(),u.push(_.x,_.y,_.z),m.push(z,1-T),C.push(d++)}x.push(C)}for(let E=0;E<s;E++)for(let C=0;C<r;C++){let T=x[C][E],I=x[C+1][E],P=x[C+1][E+1],z=x[C][E+1];(t>0||C!==0)&&(h.push(T,I,z),S+=3),(e>0||C!==r-1)&&(h.push(I,P,z),S+=3)}c.addGroup(g,S,0),g+=S}function v(_){let M=d,S=new Rt,b=new H,E=0,C=_===!0?t:e,T=_===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,p*T,0),u.push(0,T,0),m.push(.5,.5),d++;let I=d;for(let P=0;P<=s;P++){let F=P/s*l+a,Y=Math.cos(F),$=Math.sin(F);b.x=C*$,b.y=p*T,b.z=C*Y,f.push(b.x,b.y,b.z),u.push(0,T,0),S.x=Y*.5+.5,S.y=$*.5*T+.5,m.push(S.x,S.y),d++}for(let P=0;P<s;P++){let z=M+P,F=I+P;_===!0?h.push(F,F+1,z):h.push(F+1,F,z),E+=3}c.addGroup(g,E,_===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ui=class i extends Ie{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Va=class i extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new H,_=new H,M=new H;for(let S=0;S<e.length;S+=3)m(e[S+0],v),m(e[S+1],_),m(e[S+2],M),l(v,_,M,y)}function l(y,v,_,M){let S=M+1,b=[];for(let E=0;E<=S;E++){b[E]=[];let C=y.clone().lerp(_,E/S),T=v.clone().lerp(_,E/S),I=S-E;for(let P=0;P<=I;P++)P===0&&E===S?b[E][P]=C:b[E][P]=C.clone().lerp(T,P/I)}for(let E=0;E<S;E++)for(let C=0;C<2*(S-E)-1;C++){let T=Math.floor(C/2);C%2===0?(u(b[E][T+1]),u(b[E+1][T]),u(b[E][T])):(u(b[E][T+1]),u(b[E+1][T+1]),u(b[E+1][T]))}}function c(y){let v=new H;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let y=new H;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=p(y)/2/Math.PI+.5,M=g(y)/Math.PI+.5;o.push(_,1-M)}d(),f()}function f(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],M=o[y+4],S=Math.max(v,_,M),b=Math.min(v,_,M);S>.9&&b<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function m(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function d(){let y=new H,v=new H,_=new H,M=new H,S=new Rt,b=new Rt,E=new Rt;for(let C=0,T=0;C<r.length;C+=9,T+=6){y.set(r[C+0],r[C+1],r[C+2]),v.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),S.set(o[T+0],o[T+1]),b.set(o[T+2],o[T+3]),E.set(o[T+4],o[T+5]),M.copy(y).add(v).add(_).divideScalar(3);let I=p(M);x(S,T+0,y,I),x(b,T+2,v,I),x(E,T+4,_,I)}}function x(y,v,_,M){M<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=M/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(o-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Rt:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new ge;for(let m=0;m<=t;m++){let d=m/t;s[m]=this.getTangentAt(d,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(be(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,d))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(be(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],m*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ir=class extends Wn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*h-m*f+this.aX,c=u*f+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ka=class extends ir{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function W0(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,m*=h,s(o,a,u,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var af=new H,cf=new H,i0=new W0,s0=new W0,r0=new W0,sr=class extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(cf.subVectors(s[0],s[1]).add(s[0]),c=cf);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(af.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=af),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(u),m),p=Math.pow(u.distanceToSquared(h),m);x<1e-4&&(x=1),d<1e-4&&(d=x),p<1e-4&&(p=x),i0.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,d,x,p),s0.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,d,x,p),r0.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,d,x,p)}else this.curveType==="catmullrom"&&(i0.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),s0.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),r0.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(i0.calc(l),s0.calc(l),r0.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function kp(i,t){let e=1-i;return e*e*t}function Wp(i,t){return 2*(1-i)*i*t}function Xp(i,t){return i*i*t}function kr(i,t,e,n){return kp(i,t)+Wp(i,e)+Xp(i,n)}function qp(i,t){let e=1-i;return e*e*e*t}function Yp(i,t){let e=1-i;return 3*e*e*i*t}function Zp(i,t){return 3*(1-i)*i*i*t}function Jp(i,t){return i*i*i*t}function Wr(i,t,e,n,s){return qp(i,t)+Yp(i,e)+Zp(i,n)+Jp(i,s)}var ro=class extends Wn{constructor(t=new Rt,e=new Rt,n=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(t,s.x,r.x,o.x,a.x),Wr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wa=class extends Wn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(t,s.x,r.x,o.x,a.x),Wr(t,s.y,r.y,o.y,a.y),Wr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oo=class extends Wn{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends Wn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends Wn{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(kr(t,s.x,r.x,o.x),kr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends Wn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(kr(t,s.x,r.x,o.x),kr(t,s.y,r.y,o.y),kr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(lf(a,l.x,c.x,h.x,f.x),lf(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}},f0=Object.freeze({__proto__:null,ArcCurve:ka,CatmullRomCurve3:sr,CubicBezierCurve:ro,CubicBezierCurve3:Wa,EllipseCurve:ir,LineCurve:oo,LineCurve3:Xa,QuadraticBezierCurve:ao,QuadraticBezierCurve3:qa,SplineCurve:co}),Ya=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new f0[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new f0[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fi=class extends Ya{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new oo(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ao(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ro(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s),new Rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new co(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ir(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},We=class extends Fi{constructor(t){super(t),this.uuid=dr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Fi().fromJSON(s))}return this}};function Kp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ou(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=em(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let m=i[u],d=i[u+1];m<a&&(a=m),d<l&&(l=d),m>h&&(h=m),d>f&&(f=d)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return lo(r,o,e,a,l,c,0),o}function ou(i,t,e,n,s){let r;if(s===um(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=hf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=hf(o/n|0,i[o],i[o+1],r);return r&&rr(r,r.next)&&(fo(r),r=r.next),r}function _s(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(rr(e,e.next)||Ke(e.prev,e,e.next)===0)){if(fo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function lo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&om(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?jp(i,n,s,r):$p(i)){t.push(l.i,i.i,c.i),fo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Qp(_s(i),t),lo(i,t,e,n,s,r,2)):o===2&&tm(i,t,e,n,s,r):lo(_s(i),t,e,n,s,r,1);break}}}function $p(i){let t=i.prev,e=i,n=i.next;if(Ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),m=Math.max(a,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=u&&d.y>=f&&d.y<=m&&Gr(s,a,r,l,o,c,d.x,d.y)&&Ke(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function jp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,m=Math.min(a,l,c),d=Math.min(h,f,u),x=Math.max(a,l,c),p=Math.max(h,f,u),g=u0(m,d,t,e,n),y=u0(x,p,t,e,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=g&&_&&_.z<=y;){if(v.x>=m&&v.x<=x&&v.y>=d&&v.y<=p&&v!==s&&v!==o&&Gr(a,h,l,f,c,u,v.x,v.y)&&Ke(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=m&&_.x<=x&&_.y>=d&&_.y<=p&&_!==s&&_!==o&&Gr(a,h,l,f,c,u,_.x,_.y)&&Ke(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=g;){if(v.x>=m&&v.x<=x&&v.y>=d&&v.y<=p&&v!==s&&v!==o&&Gr(a,h,l,f,c,u,v.x,v.y)&&Ke(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=m&&_.x<=x&&_.y>=d&&_.y<=p&&_!==s&&_!==o&&Gr(a,h,l,f,c,u,_.x,_.y)&&Ke(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Qp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!rr(n,s)&&cu(n,e,e.next,s)&&ho(n,s)&&ho(s,n)&&(t.push(n.i,e.i,s.i),fo(e),fo(e.next),e=i=s),e=e.next}while(e!==i);return _s(e)}function tm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lm(o,a)){let l=lu(o,a);o=_s(o,o.next),l=_s(l,l.next),lo(o,t,e,n,s,r,0),lo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function em(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=ou(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(cm(c))}s.sort(nm);for(let r=0;r<s.length;r++)e=im(s[r],e);return e}function nm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function im(i,t){let e=sm(i,t);if(!e)return t;let n=lu(e,i);return _s(n,n.next),_s(e,e.next)}function sm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(rr(i,e))return e;do{if(rr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&au(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);ho(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&rm(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function rm(i,t){return Ke(i.prev,i,t.prev)<0&&Ke(t.next,i,i.next)<0}function om(i,t,e,n){let s=i;do s.z===0&&(s.z=u0(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,am(s)}function am(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function u0(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function cm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function au(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Gr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&au(i,t,e,n,s,r,o,a)}function lm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hm(i,t)&&(ho(i,t)&&ho(t,i)&&fm(i,t)&&(Ke(i.prev,i,t.prev)||Ke(i,t.prev,t))||rr(i,t)&&Ke(i.prev,i,i.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function rr(i,t){return i.x===t.x&&i.y===t.y}function cu(i,t,e,n){let s=va(Ke(i,t,e)),r=va(Ke(i,t,n)),o=va(Ke(e,n,i)),a=va(Ke(e,n,t));return!!(s!==r&&o!==a||s===0&&ba(i,e,t)||r===0&&ba(i,n,t)||o===0&&ba(e,i,n)||a===0&&ba(e,t,n))}function ba(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function va(i){return i>0?1:i<0?-1:0}function hm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&cu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ho(i,t){return Ke(i.prev,i,i.next)<0?Ke(i,t,i.next)>=0&&Ke(i,i.prev,t)>=0:Ke(i,t,i.prev)<0||Ke(i,i.next,t)<0}function fm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function lu(i,t){let e=d0(i.i,i.x,i.y),n=d0(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hf(i,t,e,n){let s=d0(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function d0(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function um(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var p0=class{static triangulate(t,e,n=2){return Kp(t,e,n)}},fi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ff(t),uf(n,t);let o=t.length;e.forEach(ff);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,uf(n,e[l]);let a=p0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ff(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function uf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var rn=class i extends ye{constructor(t=new We([new Rt(.5,.5),new Rt(-.5,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:m-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:dm,v,_=!1,M,S,b,E;if(g){v=g.getSpacedPoints(h),_=!0,u=!1;let at=g.isCatmullRomCurve3?g.closed:!1;M=g.computeFrenetFrames(h,at),S=new H,b=new H,E=new H}u||(p=0,m=0,d=0,x=0);let C=a.extractPoints(c),T=C.shape,I=C.holes;if(!fi.isClockWise(T)){T=T.reverse();for(let at=0,yt=I.length;at<yt;at++){let bt=I[at];fi.isClockWise(bt)&&(I[at]=bt.reverse())}}function z(at){let bt=10000000000000001e-36,Ot=at[0];for(let St=1;St<=at.length;St++){let ne=St%at.length,zt=at[ne],ue=zt.x-Ot.x,pe=zt.y-Ot.y,Me=ue*ue+pe*pe,q=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(Ot.x),Math.abs(Ot.y)),qe=bt*q*q;if(Me<=qe){at.splice(ne,1),St--;continue}Ot=zt}}z(T),I.forEach(z);let F=I.length,Y=T;for(let at=0;at<F;at++){let yt=I[at];T=T.concat(yt)}function $(at,yt,bt){return yt||oe("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(yt,bt)}let X=T.length;function lt(at,yt,bt){let Ot,St,ne,zt=at.x-yt.x,ue=at.y-yt.y,pe=bt.x-at.x,Me=bt.y-at.y,q=zt*zt+ue*ue,qe=zt*Me-ue*pe;if(Math.abs(qe)>Number.EPSILON){let me=Math.sqrt(q),Re=Math.sqrt(pe*pe+Me*Me),Lt=yt.x-ue/me,Ye=yt.y+zt/me,jt=bt.x-Me/Re,ie=bt.y+pe/Re,D=((jt-Lt)*Me-(ie-Ye)*pe)/(zt*Me-ue*pe);Ot=Lt+zt*D-at.x,St=Ye+ue*D-at.y;let A=Ot*Ot+St*St;if(A<=2)return new Rt(Ot,St);ne=Math.sqrt(A/2)}else{let me=!1;zt>Number.EPSILON?pe>Number.EPSILON&&(me=!0):zt<-Number.EPSILON?pe<-Number.EPSILON&&(me=!0):Math.sign(ue)===Math.sign(Me)&&(me=!0),me?(Ot=-ue,St=zt,ne=Math.sqrt(q)):(Ot=zt,St=ue,ne=Math.sqrt(q/2))}return new Rt(Ot/ne,St/ne)}let st=[];for(let at=0,yt=Y.length,bt=yt-1,Ot=at+1;at<yt;at++,bt++,Ot++)bt===yt&&(bt=0),Ot===yt&&(Ot=0),st[at]=lt(Y[at],Y[bt],Y[Ot]);let U=[],O,W=st.concat();for(let at=0,yt=F;at<yt;at++){let bt=I[at];O=[];for(let Ot=0,St=bt.length,ne=St-1,zt=Ot+1;Ot<St;Ot++,ne++,zt++)ne===St&&(ne=0),zt===St&&(zt=0),O[Ot]=lt(bt[Ot],bt[ne],bt[zt]);U.push(O),W=W.concat(O)}let Z;if(p===0)Z=fi.triangulateShape(Y,I);else{let at=[],yt=[];for(let bt=0;bt<p;bt++){let Ot=bt/p,St=m*Math.cos(Ot*Math.PI/2),ne=d*Math.sin(Ot*Math.PI/2)+x;for(let zt=0,ue=Y.length;zt<ue;zt++){let pe=$(Y[zt],st[zt],ne);mt(pe.x,pe.y,-St),Ot===0&&at.push(pe)}for(let zt=0,ue=F;zt<ue;zt++){let pe=I[zt];O=U[zt];let Me=[];for(let q=0,qe=pe.length;q<qe;q++){let me=$(pe[q],O[q],ne);mt(me.x,me.y,-St),Ot===0&&Me.push(me)}Ot===0&&yt.push(Me)}}Z=fi.triangulateShape(at,yt)}let B=Z.length,G=d+x;for(let at=0;at<X;at++){let yt=u?$(T[at],W[at],G):T[at];_?(b.copy(M.normals[0]).multiplyScalar(yt.x),S.copy(M.binormals[0]).multiplyScalar(yt.y),E.copy(v[0]).add(b).add(S),mt(E.x,E.y,E.z)):mt(yt.x,yt.y,0)}for(let at=1;at<=h;at++)for(let yt=0;yt<X;yt++){let bt=u?$(T[yt],W[yt],G):T[yt];_?(b.copy(M.normals[at]).multiplyScalar(bt.x),S.copy(M.binormals[at]).multiplyScalar(bt.y),E.copy(v[at]).add(b).add(S),mt(E.x,E.y,E.z)):mt(bt.x,bt.y,f/h*at)}for(let at=p-1;at>=0;at--){let yt=at/p,bt=m*Math.cos(yt*Math.PI/2),Ot=d*Math.sin(yt*Math.PI/2)+x;for(let St=0,ne=Y.length;St<ne;St++){let zt=$(Y[St],st[St],Ot);mt(zt.x,zt.y,f+bt)}for(let St=0,ne=I.length;St<ne;St++){let zt=I[St];O=U[St];for(let ue=0,pe=zt.length;ue<pe;ue++){let Me=$(zt[ue],O[ue],Ot);_?mt(Me.x,Me.y+v[h-1].y,v[h-1].x+bt):mt(Me.x,Me.y,f+bt)}}}J(),Q();function J(){let at=s.length/3;if(u){let yt=0,bt=X*yt;for(let Ot=0;Ot<B;Ot++){let St=Z[Ot];Pt(St[2]+bt,St[1]+bt,St[0]+bt)}yt=h+p*2,bt=X*yt;for(let Ot=0;Ot<B;Ot++){let St=Z[Ot];Pt(St[0]+bt,St[1]+bt,St[2]+bt)}}else{for(let yt=0;yt<B;yt++){let bt=Z[yt];Pt(bt[2],bt[1],bt[0])}for(let yt=0;yt<B;yt++){let bt=Z[yt];Pt(bt[0]+X*h,bt[1]+X*h,bt[2]+X*h)}}n.addGroup(at,s.length/3-at,0)}function Q(){let at=s.length/3,yt=0;tt(Y,yt),yt+=Y.length;for(let bt=0,Ot=I.length;bt<Ot;bt++){let St=I[bt];tt(St,yt),yt+=St.length}n.addGroup(at,s.length/3-at,1)}function tt(at,yt){let bt=at.length;for(;--bt>=0;){let Ot=bt,St=bt-1;St<0&&(St=at.length-1);for(let ne=0,zt=h+p*2;ne<zt;ne++){let ue=X*ne,pe=X*(ne+1),Me=yt+Ot+ue,q=yt+St+ue,qe=yt+St+pe,me=yt+Ot+pe;xt(Me,q,qe,me)}}}function mt(at,yt,bt){l.push(at),l.push(yt),l.push(bt)}function Pt(at,yt,bt){Vt(at),Vt(yt),Vt(bt);let Ot=s.length/3,St=y.generateTopUV(n,s,Ot-3,Ot-2,Ot-1);Gt(St[0]),Gt(St[1]),Gt(St[2])}function xt(at,yt,bt,Ot){Vt(at),Vt(yt),Vt(Ot),Vt(yt),Vt(bt),Vt(Ot);let St=s.length/3,ne=y.generateSideWallUV(n,s,St-6,St-3,St-2,St-1);Gt(ne[0]),Gt(ne[1]),Gt(ne[3]),Gt(ne[1]),Gt(ne[2]),Gt(ne[3])}function Vt(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function Gt(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return pm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new f0[s.type]().fromJSON(s)),new i(n,t.options)}},dm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Rt(r,o),new Rt(a,l),new Rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],m=t[s*3+1],d=t[s*3+2],x=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Rt(o,1-l),new Rt(c,1-f),new Rt(u,1-d),new Rt(x,1-g)]:[new Rt(a,1-l),new Rt(h,1-f),new Rt(m,1-d),new Rt(p,1-g)]}};function pm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var En=class i extends Va{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ni=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,m=[],d=[],x=[],p=[];for(let g=0;g<h;g++){let y=g*u-o;for(let v=0;v<c;v++){let _=v*f-r;d.push(_,-y,0),x.push(0,0,1),p.push(v/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let v=y+c*g,_=y+c*(g+1),M=y+1+c*(g+1),S=y+1+c*g;m.push(v,_,S),m.push(_,M,S)}this.setIndex(m),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},or=class i extends ye{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,m=new H,d=new Rt;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let g=r+p/n*o;m.x=f*Math.cos(g),m.y=f*Math.sin(g),l.push(m.x,m.y,m.z),c.push(0,0,1),d.x=(m.x/e+1)/2,d.y=(m.y/e+1)/2,h.push(d.x,d.y)}f+=u}for(let x=0;x<s;x++){let p=x*(n+1);for(let g=0;g<n;g++){let y=g+p,v=y,_=y+n+1,M=y+n+2,S=y+1;a.push(v,_,S),a.push(_,M,S)}}this.setIndex(a),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ar=class i extends ye{constructor(t=new We([new Rt(0,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(r,3)),this.setAttribute("uv",new Kt(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),m=u.shape,d=u.holes;fi.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,g=d.length;p<g;p++){let y=d[p];fi.isClockWise(y)===!0&&(d[p]=y.reverse())}let x=fi.triangulateShape(m,d);for(let p=0,g=d.length;p<g;p++){let y=d[p];m=m.concat(y)}for(let p=0,g=m.length;p<g;p++){let y=m[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,g=x.length;p<g;p++){let y=x[p],v=y[0]+f,_=y[1]+f,M=y[2]+f;n.push(v,_,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return mm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function mm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var $e=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new H,u=new H,m=[],d=[],x=[],p=[];for(let g=0;g<=n;g++){let y=[],v=g/n,_=o+v*a,M=t*Math.cos(_),S=Math.sqrt(t*t-M*M),b=0;g===0&&o===0?b=.5/e:g===n&&l===Math.PI&&(b=-.5/e);for(let E=0;E<=e;E++){let C=E/e,T=s+C*r;f.x=-S*Math.cos(T),f.y=M,f.z=S*Math.sin(T),d.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(C+b,1-v),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let v=h[g][y+1],_=h[g][y],M=h[g+1][y],S=h[g+1][y+1];(g!==0||o>0)&&m.push(v,_,S),(g!==n-1||l<Math.PI)&&m.push(_,M,S)}this.setIndex(m),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(df(s))s.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(df(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Tn(i){let t={};for(let e=0;e<i.length;e++){let n=Ts(i[e]);for(let s in n)t[s]=n[s]}return t}function df(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function X0(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var hu={clone:Ts,merge:Tn},xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=_m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=gm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Za=class extends pi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},De=class extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var uo=class extends Ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=fc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ja=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ma(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$a=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:c0,endingEnd:c0}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case l0:r=t,a=2*e-n;break;case h0:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case l0:o=t,l=2*n-e;break;case h0:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,d=(n-e)/(s-e),x=d*d,p=x*d,g=-u*p+2*u*x-u*d,y=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*d+1,v=(-1-m)*p+(1.5+m)*x+.5*d,_=m*p-m*x;for(let M=0;M!==a;++M)r[M]=g*o[h+M]+y*o[c+M]+v*o[l+M]+_*o[f+M];return r}},ja=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Qa=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},tc=class extends ss{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-e)/(s-e),x=1-d;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*d;return r}let u=a*2,m=t-1;for(let d=0;d!==a;++d){let x=o[c+d],p=o[l+d],g=m*u+d*2,y=f[g],v=f[g+1],_=t*u+d*2,M=h[_],S=h[_+1],b=bm(n,e,y,M,s);r[d]=fu(b,x,v,S,p)}return r}};function fu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ym(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function bm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=fu(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ym(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qs(e,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qs(t.times,Array),values:qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ma(t.settings)&&(n.settings={inTangents:qs(t.settings.inTangents,Array),outTangents:qs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new tc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case Fa:e=this.InterpolantFactoryMethodLinear;break;case Ta:e=this.InterpolantFactoryMethodSmooth;break;case a0:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return re("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return Ta;case this.InterpolantFactoryMethodBezier:return a0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ma(this.settings)&&(pf(this.settings.inTangents,t),pf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ma(this.settings)&&(mf(this.settings.inTangents,t),mf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){oe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&bp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ta,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,m=f+n;for(let d=0;d!==n;++d){let x=e[f+d];if(x!==e[u+d]||x!==e[m+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function mf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Fa;var rs=class extends Xn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Xr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};ec.prototype.ValueTypeName="color";var nc=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};nc.prototype.ValueTypeName="number";var ic=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Dn.slerpFlat(r,0,o,c-a,o,c,l);return r}},po=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}};po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Xn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Xr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};sc.prototype.ValueTypeName="vector";var rc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],d=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uu=new rc,oc=class{constructor(t){this.manager=t!==void 0?t:uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var mo=class extends Sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ys=class extends mo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},o0=new ge,gf=new H,xf=new H,ac=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(gf),xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){o0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(o0,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===$s||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(o0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sa=new H,Ea=new Dn,li=new H,go=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sa,Ea,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,Ea,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Sa,Ea,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,Ea,li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qi=new H,_f=new Rt,yf=new Rt,gn=class extends go{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(Fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,_f,yf),e.subVectors(yf,_f)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xo=class extends go{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},m0=class extends ac{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends mo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new m0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ys=-90,Zs=1,cr=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Ys,Zs,t,e);s.layers=this.layers,this.add(s);let r=new gn(Ys,Zs,t,e);r.layers=this.layers,this.add(r);let o=new gn(Ys,Zs,t,e);o.layers=this.layers,this.add(o);let a=new gn(Ys,Zs,t,e);a.layers=this.layers,this.add(a);let l=new gn(Ys,Zs,t,e);l.layers=this.layers,this.add(l);let c=new gn(Ys,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},cc=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var q0="\\[\\]\\.:\\/",vm=new RegExp("["+q0+"]","g"),Y0="[^"+q0+"]",Mm="[^"+q0.replace("\\.","")+"]",Sm=/((?:WC+[\/:])*)/.source.replace("WC",Y0),Em=/(WCOD+)?/.source.replace("WCOD",Mm),Tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Y0),wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Y0),Am=new RegExp("^"+Sm+Em+Tm+wm+"$"),Rm=["material","materials","bones","map"],g0=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vm,"")}static parseTrackName(t){let e=Am.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=g0;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hy=new Float32Array(1);var bf=new ge,_o=class{constructor(t,e,n=0,s=1/0){this.ray=new Qr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):oe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bf),this}intersectObject(t,e=!0,n=[]){return x0(t,this,n,e),n.sort(vf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)x0(t[s],this,n,e);return n.sort(vf),n}};function vf(i,t){return i.distance-t.distance}function x0(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)x0(r[o],t,e,!0)}}var yo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,re("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var Q0=class Q0{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Q0.prototype.isMatrix2=!0;var _0=Q0;function Z0(i,t,e,n){let s=Cm(n);switch(e){case F0:return i*t;case _c:return i*t/s.components*s.byteLength;case yc:return i*t/s.components*s.byteLength;case cs:return i*t*2/s.components*s.byteLength;case bc:return i*t*2/s.components*s.byteLength;case O0:return i*t*3/s.components*s.byteLength;case ri:return i*t*4/s.components*s.byteLength;case vc:return i*t*4/s.components*s.byteLength;case Mo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Eo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:case Tc:return Math.max(i,16)*Math.max(t,8)/4;case Mc:case Ec:return Math.max(i,8)*Math.max(t,8)/2;case wc:case Ac:case Cc:case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rc:case wo:case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qc:case Yc:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jc:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ao:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cm(i){switch(i){case On:case L0:return{byteLength:1,components:1};case ur:case N0:case si:return{byteLength:2,components:1};case gc:case xc:return{byteLength:2,components:4};case ii:case mc:case Zn:return{byteLength:4,components:1};case D0:case U0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Du(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Om(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((m,d)=>m.start-d.start);let u=0;for(let m=1;m<f.length;m++){let d=f[u],x=f[m];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++u,f[u]=x)}f.length=u+1;for(let m=0,d=f.length;m<d;m++){let x=f[m];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zm=`#ifdef USE_ALPHAHASH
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
#endif`,Hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wm=`#ifdef USE_AOMAP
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
#endif`,Xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qm=`#ifdef USE_BATCHING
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
#endif`,Ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$m=`#ifdef USE_IRIDESCENCE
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
#endif`,jm=`#ifdef USE_BUMPMAP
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ag=`#define PI 3.141592653589793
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
} // validated`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dg=`PhysicalMaterial material;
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
#endif`,Ug=`uniform sampler2D dfgLUT;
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
}`,Fg=`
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yg=`#if defined( USE_POINTS_UV )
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
#endif`,Zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$g=`#if defined( USE_MORPHCOLORS )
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
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`#ifdef USE_MORPHTARGETS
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
#endif`,t1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,o1=`#ifdef USE_NORMALMAP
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
#endif`,a1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M1=`float getShadowMask() {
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
}`,S1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E1=`#ifdef USE_SKINNING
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
#endif`,T1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w1=`#ifdef USE_SKINNING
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
#endif`,A1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P1=`#ifdef USE_TRANSMISSION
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
#endif`,L1=`#ifdef USE_TRANSMISSION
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B1=`uniform sampler2D t2D;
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`uniform float backgroundBlurriness;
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k1=`#include <common>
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
}`,W1=`#if DEPTH_PACKING == 3200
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
}`,X1=`#define DISTANCE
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
}`,q1=`#define DISTANCE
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`uniform float scale;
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
}`,K1=`uniform vec3 diffuse;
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
}`,$1=`#include <common>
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
}`,j1=`uniform vec3 diffuse;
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
}`,Q1=`#define LAMBERT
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
}`,tx=`#define LAMBERT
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
}`,ex=`#define MATCAP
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
}`,nx=`#define MATCAP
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
}`,ix=`#define NORMAL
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
}`,sx=`#define NORMAL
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
}`,rx=`#define PHONG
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
}`,ox=`#define PHONG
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
}`,ax=`#define STANDARD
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
}`,cx=`#define STANDARD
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
}`,lx=`#define TOON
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
}`,hx=`#define TOON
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
}`,fx=`uniform float size;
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
}`,ux=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,px=`uniform vec3 color;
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
}`,mx=`uniform float rotation;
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
}`,gx=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Bm,alphahash_pars_fragment:zm,alphamap_fragment:Hm,alphamap_pars_fragment:Gm,alphatest_fragment:Vm,alphatest_pars_fragment:km,aomap_fragment:Wm,aomap_pars_fragment:Xm,batching_pars_vertex:qm,batching_vertex:Ym,begin_vertex:Zm,beginnormal_vertex:Jm,bsdfs:Km,iridescence_fragment:$m,bumpmap_pars_fragment:jm,clipping_planes_fragment:Qm,clipping_planes_pars_fragment:tg,clipping_planes_pars_vertex:eg,clipping_planes_vertex:ng,color_fragment:ig,color_pars_fragment:sg,color_pars_vertex:rg,color_vertex:og,common:ag,defaultnormal_vertex:cg,displacementmap_pars_vertex:lg,displacementmap_vertex:hg,emissivemap_fragment:fg,emissivemap_pars_fragment:ug,colorspace_fragment:dg,colorspace_pars_fragment:pg,envmap_fragment:mg,envmap_common_pars_fragment:gg,envmap_pars_fragment:xg,envmap_pars_vertex:_g,envmap_physical_pars_fragment:Cg,envmap_vertex:yg,fog_vertex:bg,fog_pars_vertex:vg,fog_fragment:Mg,fog_pars_fragment:Sg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Tg,lights_lambert_fragment:wg,lights_lambert_pars_fragment:Ag,lights_pars_begin:Rg,lights_toon_fragment:Ig,lights_toon_pars_fragment:Pg,lights_phong_fragment:Lg,lights_phong_pars_fragment:Ng,lights_physical_fragment:Dg,lights_physical_pars_fragment:Ug,lights_fragment_begin:Fg,lights_fragment_maps:Og,lights_fragment_end:Bg,lightprobes_pars_fragment:zg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:kg,map_fragment:Wg,map_pars_fragment:Xg,map_particle_fragment:qg,map_particle_pars_fragment:Yg,metalnessmap_fragment:Zg,metalnessmap_pars_fragment:Jg,morphinstance_vertex:Kg,morphcolor_vertex:$g,morphnormal_vertex:jg,morphtarget_pars_vertex:Qg,morphtarget_vertex:t1,normal_fragment_begin:e1,normal_fragment_maps:n1,normal_pars_fragment:i1,normal_pars_vertex:s1,normal_vertex:r1,normalmap_pars_fragment:o1,clearcoat_normal_fragment_begin:a1,clearcoat_normal_fragment_maps:c1,clearcoat_pars_fragment:l1,iridescence_pars_fragment:h1,opaque_fragment:f1,packing:u1,premultiplied_alpha_fragment:d1,project_vertex:p1,dithering_fragment:m1,dithering_pars_fragment:g1,roughnessmap_fragment:x1,roughnessmap_pars_fragment:_1,shadowmap_pars_fragment:y1,shadowmap_pars_vertex:b1,shadowmap_vertex:v1,shadowmask_pars_fragment:M1,skinbase_vertex:S1,skinning_pars_vertex:E1,skinning_vertex:T1,skinnormal_vertex:w1,specularmap_fragment:A1,specularmap_pars_fragment:R1,tonemapping_fragment:C1,tonemapping_pars_fragment:I1,transmission_fragment:P1,transmission_pars_fragment:L1,uv_pars_fragment:N1,uv_pars_vertex:D1,uv_vertex:U1,worldpos_vertex:F1,background_vert:O1,background_frag:B1,backgroundCube_vert:z1,backgroundCube_frag:H1,cube_vert:G1,cube_frag:V1,depth_vert:k1,depth_frag:W1,distance_vert:X1,distance_frag:q1,equirect_vert:Y1,equirect_frag:Z1,linedashed_vert:J1,linedashed_frag:K1,meshbasic_vert:$1,meshbasic_frag:j1,meshlambert_vert:Q1,meshlambert_frag:tx,meshmatcap_vert:ex,meshmatcap_frag:nx,meshnormal_vert:ix,meshnormal_frag:sx,meshphong_vert:rx,meshphong_frag:ox,meshphysical_vert:ax,meshphysical_frag:cx,meshtoon_vert:lx,meshtoon_frag:hx,points_vert:fx,points_frag:ux,shadow_vert:dx,shadow_frag:px,sprite_vert:mx,sprite_frag:gx},Bt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},_i={basic:{uniforms:Tn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Tn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Tn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Tn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Tn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new kt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Tn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Tn([Bt.points,Bt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Tn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Tn([Bt.common,Bt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Tn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Tn([Bt.sprite,Bt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:Tn([Bt.common,Bt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:Tn([Bt.lights,Bt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};_i.physical={uniforms:Tn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var jc={r:0,b:0,g:0},xx=new ge,Uu=new ce;Uu.set(-1,0,0,0,1,0,0,0,1);function _x(i,t,e,n,s,r){let o=new kt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function m(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let _=y.backgroundBlurriness>0;v=t.get(v,_)}return v}function d(y){let v=!1,_=m(y);_===null?p(o,a):_&&_.isColor&&(p(_,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,v){let _=m(v);_&&_.isCubeTexture?(c===void 0&&(c=new te(new xe(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:Ts(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xx.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uu),c.material.toneMapped=Te.getTransfer(_.colorSpace)!==Pe,(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new te(new ni(2,2),new pi({name:"BackgroundMaterial",uniforms:Ts(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Te.getTransfer(_.colorSpace)!==Pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(jc,X0(i)),e.buffers.color.setClear(jc.r,jc.g,jc.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:d,addToRenderList:x,dispose:g}}function yx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(I,P,z,F,Y){let $=!1,X=f(I,F,z,P);r!==X&&(r=X,c(r.object)),$=m(I,F,z,Y),$&&d(I,F,z,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,_(I,P,z,F),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,P,z,F){let Y=F.wireframe===!0,$=n[P.id];$===void 0&&($={},n[P.id]=$);let X=I.isInstancedMesh===!0?I.id:0,lt=$[X];lt===void 0&&(lt={},$[X]=lt);let st=lt[z.id];st===void 0&&(st={},lt[z.id]=st);let U=st[Y];return U===void 0&&(U=u(l()),st[Y]=U),U}function u(I){let P=[],z=[],F=[];for(let Y=0;Y<e;Y++)P[Y]=0,z[Y]=0,F[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:F,object:I,attributes:{},index:null}}function m(I,P,z,F){let Y=r.attributes,$=P.attributes,X=0,lt=z.getAttributes();for(let st in lt)if(lt[st].location>=0){let O=Y[st],W=$[st];if(W===void 0&&(st==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),st==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),O===void 0||O.attribute!==W||W&&O.data!==W.data)return!0;X++}return r.attributesNum!==X||r.index!==F}function d(I,P,z,F){let Y={},$=P.attributes,X=0,lt=z.getAttributes();for(let st in lt)if(lt[st].location>=0){let O=$[st];O===void 0&&(st==="instanceMatrix"&&I.instanceMatrix&&(O=I.instanceMatrix),st==="instanceColor"&&I.instanceColor&&(O=I.instanceColor));let W={};W.attribute=O,O&&O.data&&(W.data=O.data),Y[st]=W,X++}r.attributes=Y,r.attributesNum=X,r.index=F}function x(){let I=r.newAttributes;for(let P=0,z=I.length;P<z;P++)I[P]=0}function p(I){g(I,0)}function g(I,P){let z=r.newAttributes,F=r.enabledAttributes,Y=r.attributeDivisors;z[I]=1,F[I]===0&&(i.enableVertexAttribArray(I),F[I]=1),Y[I]!==P&&(i.vertexAttribDivisor(I,P),Y[I]=P)}function y(){let I=r.newAttributes,P=r.enabledAttributes;for(let z=0,F=P.length;z<F;z++)P[z]!==I[z]&&(i.disableVertexAttribArray(z),P[z]=0)}function v(I,P,z,F,Y,$,X){X===!0?i.vertexAttribIPointer(I,P,z,Y,$):i.vertexAttribPointer(I,P,z,F,Y,$)}function _(I,P,z,F){x();let Y=F.attributes,$=z.getAttributes(),X=P.defaultAttributeValues;for(let lt in $){let st=$[lt];if(st.location>=0){let U=Y[lt];if(U===void 0&&(lt==="instanceMatrix"&&I.instanceMatrix&&(U=I.instanceMatrix),lt==="instanceColor"&&I.instanceColor&&(U=I.instanceColor)),U!==void 0){let O=U.normalized,W=U.itemSize,Z=t.get(U);if(Z===void 0)continue;let B=Z.buffer,G=Z.type,J=Z.bytesPerElement,Q=G===i.INT||G===i.UNSIGNED_INT||U.gpuType===mc;if(U.isInterleavedBufferAttribute){let tt=U.data,mt=tt.isInterleavedBuffer===!0?tt.stride:tt.itemSize,Pt=U.offset;if(tt.isInstancedInterleavedBuffer||tt.isInstancedBufferAttribute){for(let xt=0;xt<st.locationSize;xt++)g(st.location+xt,tt.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let xt=0;xt<st.locationSize;xt++)p(st.location+xt);i.bindBuffer(i.ARRAY_BUFFER,B);for(let xt=0;xt<st.locationSize;xt++)v(st.location+xt,W/st.locationSize,G,O,mt*J,(Pt+W/st.locationSize*xt)*J,Q)}else{if(U.isInstancedBufferAttribute){for(let tt=0;tt<st.locationSize;tt++)g(st.location+tt,U.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let tt=0;tt<st.locationSize;tt++)p(st.location+tt);i.bindBuffer(i.ARRAY_BUFFER,B);for(let tt=0;tt<st.locationSize;tt++)v(st.location+tt,W/st.locationSize,G,O,W*J,W/st.locationSize*tt*J,Q)}}else if(X!==void 0){let O=X[lt];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(st.location,O);break;case 3:i.vertexAttrib3fv(st.location,O);break;case 4:i.vertexAttrib4fv(st.location,O);break;default:i.vertexAttrib1fv(st.location,O)}}}}y()}function M(){C();for(let I in n){let P=n[I];for(let z in P){let F=P[z];for(let Y in F){let $=F[Y];for(let X in $)h($[X].object),delete $[X];delete F[Y]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let P=n[I.id];for(let z in P){let F=P[z];for(let Y in F){let $=F[Y];for(let X in $)h($[X].object),delete $[X];delete F[Y]}}delete n[I.id]}function b(I){for(let P in n){let z=n[P];for(let F in z){let Y=z[F];if(Y[I.id]===void 0)continue;let $=Y[I.id];for(let X in $)h($[X].object),delete $[X];delete Y[I.id]}}}function E(I){for(let P in n){let z=n[P],F=I.isInstancedMesh===!0?I.id:0,Y=z[F];if(Y!==void 0){for(let $ in Y){let X=Y[$];for(let lt in X)h(X[lt].object),delete X[lt];delete Y[$]}delete z[F],Object.keys(z).length===0&&delete n[P]}}}function C(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function bx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function vx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==ri&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let E=b===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==On&&b!==Zn&&!E&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(re("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,maxSamples:M,samples:S}}function Mx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Vn,a=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let d=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||d===null||d.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,v=y*4,_=g.clippingState||null;l.value=_,_=h(d,u,v,m);for(let M=0;M!==v;++M)_[M]=e[M];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,d){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,d!==!0||p===null){let g=m+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let v=0,_=m;v!==x;++v,_+=4)o.copy(f[v]).applyMatrix4(y,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Po=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new eo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xe(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:bs});r.uniforms.tEquirect.value=e;let o=new te(s,r),a=e.minFilter;return e.minFilter===Oi&&(e.minFilter=Rn),new cr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},du=256,Sx=3,Ex=20,Fu=256,Ou=16,Tx=3,wx=new H,Ax=new kt,tl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cr(1,10,null),this._boxMesh=new te(new xe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=wx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Ax));let p=new cr(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(du,su(t))}_fromTexture(t,e){t.mapping===Ss||t.mapping===fr?this._setSize(t.image.length===0?du:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=pu(t,!1,!1),n=Math.log2(t)-Sx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ss||t.mapping===fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Rx(),this._integrationMaterial=Cx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ou);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Tx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Fu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ix());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function pu(i,t,e){return new Po(i,{minFilter:Oi,generateMipmaps:t,type:si,colorSpace:qr,depthBuffer:e})}function Lo(i,t,e){return new pi({name:i,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:e,side:In,blending:bs,depthTest:!1,depthWrite:!1})}function Rx(){return Lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fu}u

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
	`)}function Cx(){return Lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ou}},`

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
	`)}function Ix(){return Lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ex}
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
	`)}function mu(){return Lo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gu(){return Lo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Px(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?o(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===uc||m===dc)if(t.has(u)){let d=t.get(u).texture;return a(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let x=new Po(d.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,d=m===uc||m===dc,x=m===Ss||m===fr;if(d||x){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new tl(i)),p=d?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return d&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new tl(i)),p=d?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,m){return m===uc?u.mapping=Ss:m===dc&&(u.mapping=fr),u}function l(u){let m=0,d=6;for(let x=0;x<d;x++)u[x]!==void 0&&m++;return m===d}function c(u){let m=u.target;m.removeEventListener("dispose",c);let d=t.get(m);d!==void 0&&(t.delete(m),d.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let d=e.get(m);d!==void 0&&(e.delete(m),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Lx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Vr("WebGLRenderer: "+n+" extension not supported."),s}}}function Nx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function f(d){let x=d.index,p=d.attributes.position,g=0;if(p===void 0)return;let y=x!==null?x.array.length:p.array.length/3-1,v=p.count>=65535?jr:$r,_=new v(Math.ceil(y/3)*6,1),M=_.array;if(x!==null){let b=x.array;g=x.version;for(let E=0,C=0;E<y;E+=3){let T=b[E+0],I=b[E+1],P=b[E+2];M[C++]=T,M[C++]=I,M[C++]=I,M[C++]=P,M[C++]=P,M[C++]=T}}else{g=p.version;for(let b=0,E=0;b<y;b+=3){let C=b+0,T=b+1,I=b+2;M[E++]=C,M[E++]=T,M[E++]=T,M[E++]=I,M[E++]=I,M[E++]=C}}_.version=g;let S=r.get(d);S&&t.remove(S),r.set(d,_)}function u(d){let x=r.get(d);if(x){let p=d.index;p!==null&&x.version<p.version&&f(d)}else f(d);return r.get(d)}function m(){for(let d in s){let x=s[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Dx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*o,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=u[p];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ux(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:oe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Fx(i,t,e){let n=new WeakMap,s=new Ze;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let C=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;m===!0&&(v=1),d===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*M*4*f),b=new Jr(S,_,M,f);b.type=Zn,b.needsUpdate=!0;let E=v*4;for(let T=0;T<f;T++){let I=p[T],P=g[T],z=y[T],F=_*M*4*T;for(let Y=0;Y<I.count;Y++){let $=Y*E;m===!0&&(s.fromBufferAttribute(I,Y),S[F+$+0]=s.x,S[F+$+1]=s.y,S[F+$+2]=s.z,S[F+$+3]=0),d===!0&&(s.fromBufferAttribute(P,Y),S[F+$+4]=s.x,S[F+$+5]=s.y,S[F+$+6]=s.z,S[F+$+7]=0),x===!0&&(s.fromBufferAttribute(z,Y),S[F+$+8]=s.x,S[F+$+9]=s.y,S[F+$+10]=s.z,S[F+$+11]=z.itemSize===4?s.w:1)}}u={count:f,texture:b,size:new Rt(_,M)},n.set(a,u),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let d=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ox(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Bx={[T0]:"LINEAR_TONE_MAPPING",[w0]:"REINHARD_TONE_MAPPING",[A0]:"CINEON_TONE_MAPPING",[Ms]:"ACES_FILMIC_TONE_MAPPING",[C0]:"AGX_TONE_MAPPING",[I0]:"NEUTRAL_TONE_MAPPING",[R0]:"CUSTOM_TONE_MAPPING"};function zx(i,t,e,n,s,r){let o=new kn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ye;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let f=new Za({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new te(h,f),m=new xo(-1,1,1,-1,0,1),d=null,x=null,p=!1,g,y=null,v=[],_=!1;this.setSize=function(M,S){o.setSize(M,S),a!==null&&a.setSize(M,S),l!==null&&l.setSize(M,S);for(let b=0;b<v.length;b++){let E=v[b];E.setSize&&E.setSize(M,S)}},this.setEffects=function(M){v=M,_=v.length>0&&v[0].isRenderPass===!0;let S=o.width,b=o.height;v.length>0&&a===null&&(a=new kn(S,b,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new kn(S,b,{type:si,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&v.some(C=>C.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new Di(S,b),r===!0&&(c.format=Bi,c.type=Es)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let C=0;C<v.length;C++){let T=v[C];T.setSize&&T.setSize(S,b),E&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(M,S){if(p||M.toneMapping===gi&&v.length===0)return!1;if(y=S,S!==null){let b=S.width,E=S.height;(o.width!==b||o.height!==E)&&this.setSize(b,E)}return _===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=gi,!0},this.hasRenderPass=function(){return _},this.end=function(M,S){M.toneMapping=g,p=!0;let b=o,E=a;for(let C=0;C<v.length;C++){let T=v[C];T.enabled!==!1&&(T.render(M,E,b,S),T.needsSwap!==!1&&(b=E,E=E===a?l:a))}if(d!==M.outputColorSpace||x!==M.toneMapping){d=M.outputColorSpace,x=M.toneMapping,f.defines={},Te.getTransfer(d)===Pe&&(f.defines.SRGB_TRANSFER="");let C=Bx[x];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(y),M.render(u,m),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Bu=new Cn,zu=new Di(1,1),Hu=new no(1),Gu=new Jr,Vu=new Ha,ku=new eo,xu=[],_u=[],yu=new Float32Array(16),bu=new Float32Array(9),vu=new Float32Array(4);function gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xu[s];if(r===void 0&&(r=new Float32Array(s),xu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function el(i,t){let e=_u[t];e===void 0&&(e=new Int32Array(t),_u[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Hx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function Wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;vu.set(n),i.uniformMatrix2fv(this.addr,!1,vu),ln(e,n)}}function Xx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;bu.set(n),i.uniformMatrix3fv(this.addr,!1,bu),ln(e,n)}}function qx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;yu.set(n),i.uniformMatrix4fv(this.addr,!1,yu),ln(e,n)}}function Yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function $x(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function nl(i){return i.version===0&&(i.compareFunction=H0,i.needsUpdate=!0),i}function e_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nl(zu):r=Bu,e.setTexture2D(t||r,s)}function n_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vu,s)}function i_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nl(Hu):r=ku,e.setTextureCube(t||r,s)}function s_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gu,s)}function r_(i){switch(i){case 5126:return Hx;case 35664:return Gx;case 35665:return Vx;case 35666:return kx;case 35674:return Wx;case 35675:return Xx;case 35676:return qx;case 5124:case 35670:return Yx;case 35667:case 35671:return Zx;case 35668:case 35672:return Jx;case 35669:case 35673:return Kx;case 5125:return $x;case 36294:return jx;case 36295:return Qx;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}function o_(i,t){i.uniform1fv(this.addr,t)}function a_(i,t){let e=gr(t,this.size,2);i.uniform2fv(this.addr,e)}function c_(i,t){let e=gr(t,this.size,3);i.uniform3fv(this.addr,e)}function l_(i,t){let e=gr(t,this.size,4);i.uniform4fv(this.addr,e)}function h_(i,t){let e=gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function f_(i,t){let e=gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function u_(i,t){let e=gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function d_(i,t){i.uniform1iv(this.addr,t)}function p_(i,t){i.uniform2iv(this.addr,t)}function m_(i,t){i.uniform3iv(this.addr,t)}function g_(i,t){i.uniform4iv(this.addr,t)}function x_(i,t){i.uniform1uiv(this.addr,t)}function __(i,t){i.uniform2uiv(this.addr,t)}function y_(i,t){i.uniform3uiv(this.addr,t)}function b_(i,t){i.uniform4uiv(this.addr,t)}function v_(i,t,e){let n=this.cache,s=t.length,r=el(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=nl(zu):o=Bu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function M_(i,t,e){let n=this.cache,s=t.length,r=el(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vu,r[o])}function S_(i,t,e){let n=this.cache,s=t.length,r=el(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=nl(Hu):o=ku;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function E_(i,t,e){let n=this.cache,s=t.length,r=el(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gu,r[o])}function T_(i){switch(i){case 5126:return o_;case 35664:return a_;case 35665:return c_;case 35666:return l_;case 35674:return h_;case 35675:return f_;case 35676:return u_;case 5124:case 35670:return d_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return x_;case 36294:return __;case 36295:return y_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return E_}}var nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=r_(e.type)}},ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=T_(e.type)}},sh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},th=/(\w+)(\])?(\[|\.)?/g;function Mu(i,t){i.seq.push(t),i.map[t.id]=t}function w_(i,t,e){let n=i.name,s=n.length;for(th.lastIndex=0;;){let r=th.exec(n),o=th.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Mu(e,c===void 0?new nh(a,i,t):new ih(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new sh(a),Mu(e,f)),e=f}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);w_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Su(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var A_=37297,R_=0;function C_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Eu=new ce;function I_(i){Te._getMatrix(Eu,Te.workingColorSpace,i);let t=`mat3( ${Eu.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case Yr:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return re("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+C_(i.getShaderSource(t),a)}else return r}function P_(i,t){let e=I_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var L_={[T0]:"Linear",[w0]:"Reinhard",[A0]:"Cineon",[Ms]:"ACESFilmic",[C0]:"AgX",[I0]:"Neutral",[R0]:"Custom"};function N_(i,t){let e=L_[t];return e===void 0?(re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qc=new H;function D_(){Te.getLuminanceCoefficients(Qc);let i=Qc.x.toFixed(4),t=Qc.y.toFixed(4),e=Qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function F_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function O_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Io(i){return i!==""}function wu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Au(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var B_=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(i){return i.replace(B_,z_)}function z_(i,t){let e=_e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rh(e)}var H_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ru(i){return i.replace(H_,G_)}function G_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var V_={[bo]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function k_(i){return V_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W_={[fr]:"ENVMAP_MODE_REFRACTION"};function X_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":W_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var q_={[fc]:"ENVMAP_BLENDING_MULTIPLY",[Vf]:"ENVMAP_BLENDING_MIX",[kf]:"ENVMAP_BLENDING_ADD"};function Y_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":q_[i.combine]||"ENVMAP_BLENDING_NONE"}function Z_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=k_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=X_(e),f=Y_(e),u=U_(e),m=F_(r),d=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Io).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Io).join(`
`),p.length>0&&(p+=`
`)):(x=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),p=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?_e.tonemapping_pars_fragment:"",e.toneMapping!==gi?N_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,P_("linearToOutputTexel",e.outputColorSpace),D_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Io).join(`
`)),o=rh(o),o=wu(o,e),o=Au(o,e),a=rh(a),a=wu(a,e),a=Au(a,e),o=Ru(o),a=Ru(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===G0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===G0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+x+o,v=g+p+a,_=Su(s,s.VERTEX_SHADER,y),M=Su(s,s.FRAGMENT_SHADER,v);s.attachShader(d,_),s.attachShader(d,M),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function S(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(d)||"",P=s.getShaderInfoLog(_)||"",z=s.getShaderInfoLog(M)||"",F=I.trim(),Y=P.trim(),$=z.trim(),X=!0,lt=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,_,M);else{let st=Tu(s,_,"vertex"),U=Tu(s,M,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+st+`
`+U)}else F!==""?re("WebGLProgram: Program Info Log:",F):(Y===""||$==="")&&(lt=!1);lt&&(T.diagnostics={runnable:X,programLog:F,vertexShader:{log:Y,prefix:x},fragmentShader:{log:$,prefix:p}})}s.deleteShader(_),s.deleteShader(M),b=new pr(s,d),E=O_(s,d)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(d,A_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=R_++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=_,this.fragmentShader=M,this}var J_=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ah(t),e.set(t,n)),n}},ah=class{constructor(t){this.id=J_++,this.code=t,this.usedTimes=0}};function K_(i){return i===cs||i===wo||i===Ao}function $_(i,t,e,n,s,r){let o=new tr,a=new oh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return l.add(b),b===0?"uv":`uv${b}`}function d(b,E,C,T,I,P){let z=T.fog,F=I.geometry,Y=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?T.environment:null,$=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,X=t.get(b.envMap||Y,$),lt=u[b.type],st=n.precision;b.precision!==null&&(st=n.getMaxPrecision(b.precision),st!==b.precision&&re("WebGLProgram.getParameters:",b.precision,"not supported, using",st,"instead."));let U=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,O=U!==void 0?U.length:0,W=0;F.morphAttributes.position!==void 0&&(W=1),F.morphAttributes.normal!==void 0&&(W=2),F.morphAttributes.color!==void 0&&(W=3);let Z,B,G,J;if(lt){let Ft=_i[lt];Z=Ft.vertexShader,B=Ft.fragmentShader}else{Z=b.vertexShader,B=b.fragmentShader;let Ft=a.getVertexShaderStage(b),we=a.getFragmentShaderStage(b);a.update(b,Ft,we),G=Ft.id,J=we.id}let Q=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),mt=I.isInstancedMesh===!0,Pt=I.isBatchedMesh===!0,xt=!!b.map,Vt=!!b.matcap,Gt=!!X,at=Gt&&X.isPMREMTexture===!0,yt=!!b.aoMap,bt=!!b.lightMap,Ot=!!b.bumpMap&&b.wireframe===!1,St=!!b.normalMap,ne=!!b.displacementMap,zt=!!b.emissiveMap,ue=!!b.metalnessMap,pe=!!b.roughnessMap,Me=b.anisotropy>0,q=b.clearcoat>0,qe=b.diffuseRoughness>0,me=b.dispersion>0,Re=b.retroreflectivity>0,Lt=b.iridescence>0,Ye=b.sheen>0,jt=b.transmission>0,ie=Me&&!!b.anisotropyMap,D=q&&!!b.clearcoatMap,A=q&&!!b.clearcoatNormalMap,it=q&&!!b.clearcoatRoughnessMap,vt=qe&&!!b.diffuseRoughnessMap,gt=Lt&&!!b.iridescenceMap,At=Lt&&!!b.iridescenceThicknessMap,Nt=Ye&&!!b.sheenColorMap,ht=Ye&&!!b.sheenRoughnessMap,ut=!!b.specularMap,Ct=!!b.specularColorMap,V=!!b.specularIntensityMap,dt=jt&&!!b.transmissionMap,ct=jt&&!!b.thicknessMap,It=!!b.gradientMap,Et=!!b.alphaMap,wt=b.alphaTest>0,Zt=!!b.alphaHash,de=!!b.extensions,Mt=gi;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let $t=at?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,he={shaderID:lt,shaderType:b.type,shaderName:b.name,vertexShader:Z,fragmentShader:B,defines:b.defines,customVertexShaderID:G,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:st,batching:Pt,batchingColor:Pt&&I._colorsTexture!==null,instancing:mt,instancingColor:mt&&I.instanceColor!==null,instancingMorph:mt&&I.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:xt,matcap:Vt,envMap:Gt,envMapMode:Gt&&X.mapping,envMapPMREM:at,envMapMaxLod:at?$t.length-1:null,envMapSize:at?$t[0].width:null,aoMap:yt,lightMap:bt,bumpMap:Ot,normalMap:St,displacementMap:ne,emissiveMap:zt,normalMapObjectSpace:St&&b.normalMapType===qf,normalMapTangentSpace:St&&b.normalMapType===Ro,packedNormalMap:St&&b.normalMapType===Ro&&K_(b.normalMap.format),metalnessMap:ue,roughnessMap:pe,anisotropy:Me,anisotropyMap:ie,clearcoat:q,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:it,diffuseRoughness:qe,diffuseRoughnessMap:vt,dispersion:me,retroreflection:Re,iridescence:Lt,iridescenceMap:gt,iridescenceThicknessMap:At,sheen:Ye,sheenColorMap:Nt,sheenRoughnessMap:ht,specularMap:ut,specularColorMap:Ct,specularIntensityMap:V,transmission:jt,transmissionMap:dt,thicknessMap:ct,gradientMap:It,opaque:b.transparent===!1&&b.blending===hr&&b.alphaToCoverage===!1,alphaMap:Et,alphaTest:wt,alphaHash:Zt,combine:b.combine,mapUv:xt&&m(b.map.channel),aoMapUv:yt&&m(b.aoMap.channel),lightMapUv:bt&&m(b.lightMap.channel),bumpMapUv:Ot&&m(b.bumpMap.channel),normalMapUv:St&&m(b.normalMap.channel),displacementMapUv:ne&&m(b.displacementMap.channel),emissiveMapUv:zt&&m(b.emissiveMap.channel),metalnessMapUv:ue&&m(b.metalnessMap.channel),roughnessMapUv:pe&&m(b.roughnessMap.channel),anisotropyMapUv:ie&&m(b.anisotropyMap.channel),clearcoatMapUv:D&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:A&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&m(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&m(b.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:At&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:ht&&m(b.sheenRoughnessMap.channel),specularMapUv:ut&&m(b.specularMap.channel),specularColorMapUv:Ct&&m(b.specularColorMap.channel),specularIntensityMapUv:V&&m(b.specularIntensityMap.channel),transmissionMapUv:dt&&m(b.transmissionMap.channel),thicknessMapUv:ct&&m(b.thicknessMap.channel),alphaMapUv:Et&&m(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(St||Me),vertexNormals:!!F.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(xt||Et),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||F.attributes.normal===void 0&&St===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:tt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:W,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:P.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:xt&&b.map.isVideoTexture===!0&&Te.getTransfer(b.map.colorSpace)===Pe,decodeVideoTextureEmissive:zt&&b.emissiveMap.isVideoTexture===!0&&Te.getTransfer(b.emissiveMap.colorSpace)===Pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Pn,flipSided:b.side===In,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:de&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&b.extensions.multiDraw===!0||Pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function x(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)E.push(C),E.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(p(E,b),g(E,b),E.push(i.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function p(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapPMREM),b.push(E.envMapMaxLod),b.push(E.envMapSize),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.diffuseRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.numSunLights),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numSunLightShadows),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.numLightProbeGrids),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function g(b,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function y(b){let E=u[b.type],C;if(E){let T=_i[E];C=hu.clone(T.uniforms)}else C=b.uniforms;return C}function v(b,E){let C=h.get(E);return C!==void 0?++C.usedTimes:(C=new Z_(i,E,b,s),c.push(C),h.set(E,C)),C}function _(b){if(--b.usedTimes===0){let E=c.indexOf(b);c[E]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function M(b){a.remove(b)}function S(){a.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:y,acquireProgram:v,releaseProgram:_,releaseShaderCache:M,programs:c,dispose:S}}function j_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Q_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Iu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function a(u,m,d,x,p,g){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:m,material:d,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},i[t]=y):(y.id=u.id,y.object=u,y.geometry=m,y.material=d,y.materialVariant=o(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=p,y.group=g),t++,y}function l(u,m,d,x,p,g,y){y.reversedDepth===!0&&(p=-p);let v=a(u,m,d,x,p,g);d.transmission>0?n.push(v):d.transparent===!0?s.push(v):e.push(v)}function c(u,m,d,x,p,g){let y=a(u,m,d,x,p,g);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,m){e.length>1&&e.sort(u||Q_),n.length>1&&n.sort(m||Iu),s.length>1&&s.sort(m||Iu)}function f(){for(let u=t,m=i.length;u<m;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function t2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Pu,i.set(n,[o])):s>=r.length?(o=new Pu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function e2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new kt};break;case"SpotLight":e={position:new H,direction:new H,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function n2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var i2=0;function s2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function r2(i){let t=new e2,e=n2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new ge,o=new ge;function a(c){let h=0,f=0,u=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let m=0,d=0,x=0,p=0,g=0,y=0,v=0,_=0,M=0,S=0,b=0,E=0,C=0,T=0;c.sort(s2);for(let P=0,z=c.length;P<z;P++){let F=c[P],Y=F.color,$=F.intensity,X=F.distance,lt=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===cs?lt=F.shadow.map.texture:lt=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=Y.r*$,f+=Y.g*$,u+=Y.b*$;else if(F.isLightProbe){for(let st=0;st<9;st++)n.probe[st].addScaledVector(F.sh.coefficients[st],$);T++}else if(F.isSunLight){let st=t.get(F);if(st.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let U=F.shadow,O=e.get(F);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[d]=O,n.sunShadowMap[d]=lt;let W=U.getViewportCount();for(let Z=0;Z<W;Z++)n.sunShadowMatrix[x+Z]=U.getMatrix(Z),n.sunShadowCascade[x+Z]=U._cascadeData[Z];x+=W,d++}n.sun[m]=st,m++}else if(F.isDirectionalLight){let st=t.get(F);if(st.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let U=F.shadow,O=e.get(F);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=lt,n.directionalShadowMatrix[p]=F.shadow.matrix,M++}n.directional[p]=st,p++}else if(F.isSpotLight){let st=t.get(F);st.position.setFromMatrixPosition(F.matrixWorld),st.color.copy(Y).multiplyScalar($),st.distance=X,st.coneCos=Math.cos(F.angle),st.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),st.decay=F.decay,n.spot[y]=st;let U=F.shadow;if(F.map&&(n.spotLightMap[E]=F.map,E++,U.updateMatrices(F),F.castShadow&&C++),n.spotLightMatrix[y]=U.matrix,F.castShadow){let O=e.get(F);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,n.spotShadow[y]=O,n.spotShadowMap[y]=lt,b++}y++}else if(F.isRectAreaLight){let st=t.get(F);st.color.copy(Y).multiplyScalar($),st.halfWidth.set(F.width*.5,0,0),st.halfHeight.set(0,F.height*.5,0),n.rectArea[v]=st,v++}else if(F.isPointLight){let st=t.get(F);if(st.color.copy(F.color).multiplyScalar(F.intensity),st.distance=F.distance,st.decay=F.decay,F.castShadow){let U=F.shadow,O=e.get(F);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,O.shadowCameraNear=U.camera.near,O.shadowCameraFar=U.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=lt,n.pointShadowMatrix[g]=F.shadow.matrix,S++}n.point[g]=st,g++}else if(F.isHemisphereLight){let st=t.get(F);st.skyColor.copy(F.color).multiplyScalar($),st.groundColor.copy(F.groundColor).multiplyScalar($),n.hemi[_]=st,_++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.sunLength!==m||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==v||I.hemiLength!==_||I.numSunShadows!==d||I.numDirectionalShadows!==M||I.numPointShadows!==S||I.numSpotShadows!==b||I.numSpotMaps!==E||I.numLightProbes!==T)&&(n.sun.length=m,n.directional.length=p,n.spot.length=y,n.rectArea.length=v,n.point.length=g,n.hemi.length=_,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,I.sunLength=m,I.directionalLength=p,I.pointLength=g,I.spotLength=y,I.rectAreaLength=v,I.hemiLength=_,I.numSunShadows=d,I.numDirectionalShadows=M,I.numPointShadows=S,I.numSpotShadows=b,I.numSpotMaps=E,I.numLightProbes=T,n.version=i2++)}function l(c,h){let f=0,u=0,m=0,d=0,x=0,p=0,g=h.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let _=c[y];if(_.isSunLight){let M=n.sun[f];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),f++}else if(_.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(_.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let M=n.point[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),m++}else if(_.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function Lu(i){let t=new r2(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function o2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Lu(i),t.set(s,[a])):r>=o.length?(a=new Lu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var a2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c2=`uniform sampler2D shadow_pass;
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
}`,l2=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],h2=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Nu=new ge,Co=new H,eh=new H;function f2(i,t,e){let n=new ns,s=new Rt,r=new Rt,o=new Ze,a=new Ja,l=new Ka,c={},h=e.maxTextureSize,f={[mi]:In,[In]:mi,[Pn]:Pn},u=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:a2,fragmentShader:c2}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let d=new ye;d.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new te(d,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bo;let g=this.type;this.render=function(S,b,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===hc&&(re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bo);let C=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),P=i.state;P.setBlending(bs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let z=g!==this.type;z&&b.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(Y=>Y.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,Y=S.length;F<Y;F++){let $=S[F],X=$.shadow;if(X===void 0){re("WebGLShadowMap:",$,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let lt=X.getFrameExtents();s.multiply(lt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,X.mapSize.y=r.y));let st=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=st,X.map===null||z===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===lr){if($.isPointLight){re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new kn(s.x,s.y,{format:cs,type:si,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),X.map.texture.name=$.name+".shadowMap",X.map.depthTexture=new Di(s.x,s.y,Zn),X.map.depthTexture.name=$.name+".shadowMapDepth",X.map.depthTexture.format=Li,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=dn,X.map.depthTexture.magFilter=dn}else $.isPointLight?(X.map=new Po(s.x),X.map.depthTexture=new no(s.x,ii)):(X.map=new kn(s.x,s.y),X.map.depthTexture=new Di(s.x,s.y,ii)),X.map.depthTexture.name=$.name+".shadowMap",X.map.depthTexture.format=Li,this.type===bo?(X.map.depthTexture.compareFunction=st?z0:B0,X.map.depthTexture.minFilter=Rn,X.map.depthTexture.magFilter=Rn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=dn,X.map.depthTexture.magFilter=dn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let U=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();$.isPointLight!==!0&&X.updateMatrices($,E);let O=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:E.layers;for(let W=0;W<U;W++){let Z=X.getCamera(W);if($.isPointLight){let B=X.camera,G=X.matrix,J=$.distance||B.far;J!==B.far&&(B.far=J,B.updateProjectionMatrix()),Co.setFromMatrixPosition($.matrixWorld),B.position.copy(Co),eh.copy(B.position),eh.add(l2[W]),B.up.copy(h2[W]),B.lookAt(eh),B.updateMatrixWorld(),G.makeTranslation(-Co.x,-Co.y,-Co.z),Nu.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Nu,B.coordinateSystem,B.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,W),i.clear();else{W===0&&(i.setRenderTarget(X.map),i.clear());let B=X.getViewport(W);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),P.viewport(o)}n=X.getFrustum(W),_(b,E,Z,$,O,this.type)}X.isPointLightShadow!==!0&&this.type===lr&&y(X,E),X.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(C,T,I)};function y(S,b){let E=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new kn(s.x,s.y,{format:cs,type:si}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(b,null,E,u,x,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(b,null,E,m,x,null)}function v(S,b,E,C){let T=null,I=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)T=I;else if(T=E.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let P=T.uuid,z=b.uuid,F=c[P];F===void 0&&(F={},c[P]=F);let Y=F[z];Y===void 0&&(Y=T.clone(),F[z]=Y,b.addEventListener("dispose",M)),T=Y}if(T.visible=b.visible,T.wireframe=b.wireframe,C===lr?T.side=b.shadowSide!==null?b.shadowSide:b.side:T.side=b.shadowSide!==null?b.shadowSide:f[b.side],T.alphaMap=b.alphaMap,T.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,T.map=b.map,T.clipShadows=b.clipShadows,T.clippingPlanes=b.clippingPlanes,T.clipIntersection=b.clipIntersection,T.displacementMap=b.displacementMap,T.displacementScale=b.displacementScale,T.displacementBias=b.displacementBias,T.wireframeLinewidth=b.wireframeLinewidth,T.linewidth=b.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=i.properties.get(T);P.light=E}return T}function _(S,b,E,C,T,I){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===lr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let F=t.update(S),Y=S.material;if(Array.isArray(Y)){let $=F.groups;for(let X=0,lt=$.length;X<lt;X++){let st=$[X],U=Y[st.materialIndex];if(U&&U.visible){let O=v(S,U,C,I);S.onBeforeShadow(i,S,b,E,F,O,st),i.renderBufferDirect(E,null,F,O,S,st),S.onAfterShadow(i,S,b,E,F,O,st)}}}else if(Y.visible){let $=v(S,Y,C,I);S.onBeforeShadow(i,S,b,E,F,$,null),i.renderBufferDirect(E,null,F,$,S,null),S.onAfterShadow(i,S,b,E,F,$,null)}}let z=S.children;for(let F=0,Y=z.length;F<Y;F++)_(z[F],b,E,C,T,I)}function M(S){S.target.removeEventListener("dispose",M);for(let E in c){let C=c[E],T=S.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function u2(i,t){function e(){let V=!1,dt=new Ze,ct=null,It=new Ze(0,0,0,0);return{setMask:function(Et){ct!==Et&&!V&&(i.colorMask(Et,Et,Et,Et),ct=Et)},setLocked:function(Et){V=Et},setClear:function(Et,wt,Zt,de,Mt){Mt===!0&&(Et*=de,wt*=de,Zt*=de),dt.set(Et,wt,Zt,de),It.equals(dt)===!1&&(i.clearColor(Et,wt,Zt,de),It.copy(dt))},reset:function(){V=!1,ct=null,It.set(-1,0,0,0)}}}function n(){let V=!1,dt=!1,ct=null,It=null,Et=null;return{setReversed:function(wt){if(dt!==wt){let Zt=t.get("EXT_clip_control");wt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),dt=wt;let de=Et;Et=null,this.setClear(de)}},getReversed:function(){return dt},setTest:function(wt){wt?tt(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(wt){ct!==wt&&!V&&(i.depthMask(wt),ct=wt)},setFunc:function(wt){if(dt&&(wt=iu[wt]),It!==wt){switch(wt){case Aa:i.depthFunc(i.NEVER);break;case Ra:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case Ia:i.depthFunc(i.EQUAL);break;case Pa:i.depthFunc(i.GEQUAL);break;case La:i.depthFunc(i.GREATER);break;case Na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=wt}},setLocked:function(wt){V=wt},setClear:function(wt){Et!==wt&&(Et=wt,dt&&(wt=1-wt),i.clearDepth(wt))},reset:function(){V=!1,ct=null,It=null,Et=null,dt=!1}}}function s(){let V=!1,dt=null,ct=null,It=null,Et=null,wt=null,Zt=null,de=null,Mt=null;return{setTest:function($t){V||($t?tt(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function($t){dt!==$t&&!V&&(i.stencilMask($t),dt=$t)},setFunc:function($t,he,Ft){(ct!==$t||It!==he||Et!==Ft)&&(i.stencilFunc($t,he,Ft),ct=$t,It=he,Et=Ft)},setOp:function($t,he,Ft){(wt!==$t||Zt!==he||de!==Ft)&&(i.stencilOp($t,he,Ft),wt=$t,Zt=he,de=Ft)},setLocked:function($t){V=$t},setClear:function($t){Mt!==$t&&(i.clearStencil($t),Mt=$t)},reset:function(){V=!1,dt=null,ct=null,It=null,Et=null,wt=null,Zt=null,de=null,Mt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},m=new WeakMap,d=[],x=null,p=!1,g=null,y=null,v=null,_=null,M=null,S=null,b=null,E=new kt(0,0,0),C=0,T=!1,I=null,P=null,z=null,F=null,Y=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,lt=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(st)[1]),X=lt>=1):st.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),X=lt>=2);let U=null,O={},W=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),B=new Ze().fromArray(W),G=new Ze().fromArray(Z);function J(V,dt,ct,It){let Et=new Uint8Array(4),wt=i.createTexture();i.bindTexture(V,wt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<ct;Zt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(dt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return wt}let Q={};Q[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(Ks),Ot(!1),St(y0),tt(i.CULL_FACE),yt(bs);function tt(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function mt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Pt(V,dt){return u[V]!==dt?(i.bindFramebuffer(V,dt),u[V]=dt,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=dt),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function xt(V,dt){let ct=d,It=!1;if(V){ct=m.get(dt),ct===void 0&&(ct=[],m.set(dt,ct));let Et=V.textures;if(ct.length!==Et.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Zt=Et.length;wt<Zt;wt++)ct[wt]=i.COLOR_ATTACHMENT0+wt;ct.length=Et.length,It=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,It=!0);It&&i.drawBuffers(ct)}function Vt(V){return x!==V?(i.useProgram(V),x=V,!0):!1}let Gt={[vs]:i.FUNC_ADD,[Tf]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};Gt[Af]=i.MIN,Gt[Rf]=i.MAX;let at={[Cf]:i.ZERO,[If]:i.ONE,[Pf]:i.SRC_COLOR,[S0]:i.SRC_ALPHA,[Of]:i.SRC_ALPHA_SATURATE,[Uf]:i.DST_COLOR,[Nf]:i.DST_ALPHA,[Lf]:i.ONE_MINUS_SRC_COLOR,[E0]:i.ONE_MINUS_SRC_ALPHA,[Ff]:i.ONE_MINUS_DST_COLOR,[Df]:i.ONE_MINUS_DST_ALPHA,[Bf]:i.CONSTANT_COLOR,[zf]:i.ONE_MINUS_CONSTANT_COLOR,[Hf]:i.CONSTANT_ALPHA,[Gf]:i.ONE_MINUS_CONSTANT_ALPHA};function yt(V,dt,ct,It,Et,wt,Zt,de,Mt,$t){if(V===bs){p===!0&&(mt(i.BLEND),p=!1);return}if(p===!1&&(tt(i.BLEND),p=!0),V!==Ef){if(V!==g||$t!==T){if((y!==vs||M!==vs)&&(i.blendEquation(i.FUNC_ADD),y=vs,M=vs),$t)switch(V){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case b0:i.blendFunc(i.ONE,i.ONE);break;case v0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case M0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:oe("WebGLState: Invalid blending: ",V);break}else switch(V){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case b0:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case v0:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case M0:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",V);break}v=null,_=null,S=null,b=null,E.set(0,0,0),C=0,g=V,T=$t}return}Et=Et||dt,wt=wt||ct,Zt=Zt||It,(dt!==y||Et!==M)&&(i.blendEquationSeparate(Gt[dt],Gt[Et]),y=dt,M=Et),(ct!==v||It!==_||wt!==S||Zt!==b)&&(i.blendFuncSeparate(at[ct],at[It],at[wt],at[Zt]),v=ct,_=It,S=wt,b=Zt),(de.equals(E)===!1||Mt!==C)&&(i.blendColor(de.r,de.g,de.b,Mt),E.copy(de),C=Mt),g=V,T=!1}function bt(V,dt){V.side===Pn?mt(i.CULL_FACE):tt(i.CULL_FACE);let ct=V.side===In;dt&&(ct=!ct),Ot(ct),V.blending===hr&&V.transparent===!1?yt(bs):yt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let It=V.stencilWrite;a.setTest(It),It&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),zt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(V){I!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),I=V)}function St(V){V!==Mf?(tt(i.CULL_FACE),V!==P&&(V===y0?i.cullFace(i.BACK):V===Sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),P=V}function ne(V){V!==z&&(X&&i.lineWidth(V),z=V)}function zt(V,dt,ct){V?(tt(i.POLYGON_OFFSET_FILL),(F!==dt||Y!==ct)&&(F=dt,Y=ct,o.getReversed()&&(dt=-dt,ct=-ct),i.polygonOffset(dt,ct))):mt(i.POLYGON_OFFSET_FILL)}function ue(V){V?tt(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function pe(V){V===void 0&&(V=i.TEXTURE0+$-1),U!==V&&(i.activeTexture(V),U=V)}function Me(V,dt,ct){ct===void 0&&(U===null?ct=i.TEXTURE0+$-1:ct=U);let It=O[ct];It===void 0&&(It={type:void 0,texture:void 0},O[ct]=It),(It.type!==V||It.texture!==dt)&&(U!==ct&&(i.activeTexture(ct),U=ct),i.bindTexture(V,dt||Q[V]),It.type=V,It.texture=dt)}function q(){let V=O[U];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function qe(){try{i.compressedTexImage2D(...arguments)}catch(V){oe("WebGLState:",V)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(V){oe("WebGLState:",V)}}function Re(){try{i.texSubImage2D(...arguments)}catch(V){oe("WebGLState:",V)}}function Lt(){try{i.texSubImage3D(...arguments)}catch(V){oe("WebGLState:",V)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(V){oe("WebGLState:",V)}}function jt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){oe("WebGLState:",V)}}function ie(){try{i.texStorage2D(...arguments)}catch(V){oe("WebGLState:",V)}}function D(){try{i.texStorage3D(...arguments)}catch(V){oe("WebGLState:",V)}}function A(){try{i.texImage2D(...arguments)}catch(V){oe("WebGLState:",V)}}function it(){try{i.texImage3D(...arguments)}catch(V){oe("WebGLState:",V)}}function vt(V){return f[V]!==void 0?f[V]:i.getParameter(V)}function gt(V,dt){f[V]!==dt&&(i.pixelStorei(V,dt),f[V]=dt)}function At(V){B.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),B.copy(V))}function Nt(V){G.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),G.copy(V))}function ht(V,dt){let ct=c.get(dt);ct===void 0&&(ct=new WeakMap,c.set(dt,ct));let It=ct.get(V);It===void 0&&(It=i.getUniformBlockIndex(dt,V.name),i.uniformBlockBinding(dt,It,It),ct.set(V,It))}function ut(V,dt,ct){let Et=c.get(dt).get(V);l[Et]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,ct),l[Et]=ct)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},U=null,O={},u={},l={},m=new WeakMap,d=[],x=null,p=!1,g=null,y=null,v=null,_=null,M=null,S=null,b=null,E=new kt(0,0,0),C=0,T=!1,I=null,P=null,z=null,F=null,Y=null,B.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:mt,bindFramebuffer:Pt,drawBuffers:xt,useProgram:Vt,setBlending:yt,setMaterial:bt,setFlipSided:Ot,setCullFace:St,setLineWidth:ne,setPolygonOffset:zt,setScissorTest:ue,activeTexture:pe,bindTexture:Me,unbindTexture:q,compressedTexImage2D:qe,compressedTexImage3D:me,texImage2D:A,texImage3D:it,pixelStorei:gt,getParameter:vt,updateUBOMapping:ht,uniformBlockBinding:ut,texStorage2D:ie,texStorage3D:D,texSubImage2D:Re,texSubImage3D:Lt,compressedTexSubImage2D:Ye,compressedTexSubImage3D:jt,scissor:At,viewport:Nt,reset:Ct}}function d2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap,f=new Set,u,m=new WeakMap,d=new Set,x=new FinalizationRegistry(D=>d.delete(D)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,A){return p?new OffscreenCanvas(D,A):Zr("canvas")}function y(D,A,it){let vt=1,gt=ie(D);if((gt.width>it||gt.height>it)&&(vt=it/Math.max(gt.width,gt.height)),vt<1)if(typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&D instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&D instanceof ImageBitmap||typeof VideoFrame!="undefined"&&D instanceof VideoFrame){let At=Math.floor(vt*gt.width),Nt=Math.floor(vt*gt.height);u===void 0&&(u=g(At,Nt));let ht=A?g(At,Nt):u;return ht.width=At,ht.height=Nt,ht.getContext("2d").drawImage(D,0,0,At,Nt),re("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+At+"x"+Nt+")."),ht}else return"data"in D&&re("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),D;return D}function v(D){return D.generateMipmaps}function _(D){i.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(D,A,it,vt,gt,At=!1){if(D!==null){if(i[D]!==void 0)return i[D];re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Nt;vt&&(Nt=t.get("EXT_texture_norm16"),Nt||re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=A;if(A===i.RED&&(it===i.FLOAT&&(ht=i.R32F),it===i.HALF_FLOAT&&(ht=i.R16F),it===i.UNSIGNED_BYTE&&(ht=i.R8),it===i.UNSIGNED_SHORT&&Nt&&(ht=Nt.R16_EXT),it===i.SHORT&&Nt&&(ht=Nt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(ht=i.R8UI),it===i.UNSIGNED_SHORT&&(ht=i.R16UI),it===i.UNSIGNED_INT&&(ht=i.R32UI),it===i.BYTE&&(ht=i.R8I),it===i.SHORT&&(ht=i.R16I),it===i.INT&&(ht=i.R32I)),A===i.RG&&(it===i.FLOAT&&(ht=i.RG32F),it===i.HALF_FLOAT&&(ht=i.RG16F),it===i.UNSIGNED_BYTE&&(ht=i.RG8),it===i.UNSIGNED_SHORT&&Nt&&(ht=Nt.RG16_EXT),it===i.SHORT&&Nt&&(ht=Nt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(ht=i.RG8UI),it===i.UNSIGNED_SHORT&&(ht=i.RG16UI),it===i.UNSIGNED_INT&&(ht=i.RG32UI),it===i.BYTE&&(ht=i.RG8I),it===i.SHORT&&(ht=i.RG16I),it===i.INT&&(ht=i.RG32I)),A===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),it===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),it===i.UNSIGNED_INT&&(ht=i.RGB32UI),it===i.BYTE&&(ht=i.RGB8I),it===i.SHORT&&(ht=i.RGB16I),it===i.INT&&(ht=i.RGB32I)),A===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),it===i.UNSIGNED_INT&&(ht=i.RGBA32UI),it===i.BYTE&&(ht=i.RGBA8I),it===i.SHORT&&(ht=i.RGBA16I),it===i.INT&&(ht=i.RGBA32I)),A===i.RGB&&(it===i.UNSIGNED_SHORT&&Nt&&(ht=Nt.RGB16_EXT),it===i.SHORT&&Nt&&(ht=Nt.RGB16_SNORM_EXT),it===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),it===i.UNSIGNED_INT_10F_11F_11F_REV&&(ht=i.R11F_G11F_B10F)),A===i.RGBA){let ut=At?Yr:Te.getTransfer(gt);it===i.FLOAT&&(ht=i.RGBA32F),it===i.HALF_FLOAT&&(ht=i.RGBA16F),it===i.UNSIGNED_BYTE&&(ht=ut===Pe?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT&&Nt&&(ht=Nt.RGBA16_EXT),it===i.SHORT&&Nt&&(ht=Nt.RGBA16_SNORM_EXT),it===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function b(D,A){let it;return D?A===null||A===ii||A===Es?it=i.DEPTH24_STENCIL8:A===Zn?it=i.DEPTH32F_STENCIL8:A===ur&&(it=i.DEPTH24_STENCIL8,re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ii||A===Es?it=i.DEPTH_COMPONENT24:A===Zn?it=i.DEPTH_COMPONENT32F:A===ur&&(it=i.DEPTH_COMPONENT16),it}function E(D,A){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==dn&&D.minFilter!==Rn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function C(D){let A=new WeakRef(D);n.get(D).__ref=A,d.add(A),x.register(D,A,A)}function T(D){let A=n.get(D).__ref;A!==void 0&&(d.delete(A),x.unregister(A))}function I(D){z(D.target)}function P(D){F(D.target)}function z(D){D.removeEventListener("dispose",I),T(D),$(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&f.delete(D)}function F(D){D.removeEventListener("dispose",P),T(D),lt(D)}function Y(){for(let D of d){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?F(A):z(A))}d.clear(),f.clear()}function $(D){let A=n.get(D);if(A.__webglInit===void 0)return;let it=D.source,vt=m.get(it);if(vt){let gt=vt[A.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&X(D),Object.keys(vt).length===0&&m.delete(it)}n.remove(D)}function X(D){let A=n.get(D);i.deleteTexture(A.__webglTexture);let it=D.source,vt=m.get(it);delete vt[A.__cacheKey],o.memory.textures--}function lt(D){let A=n.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let it=D.depthTexture;if(it&&it.renderTarget===D&&z(it),D.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(A.__webglFramebuffer[gt]))for(let At=0;At<A.__webglFramebuffer[gt].length;At++)i.deleteFramebuffer(A.__webglFramebuffer[gt][At]);else i.deleteFramebuffer(A.__webglFramebuffer[gt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[gt])}else{if(Array.isArray(A.__webglFramebuffer))for(let gt=0;gt<A.__webglFramebuffer.length;gt++)i.deleteFramebuffer(A.__webglFramebuffer[gt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let gt=0;gt<A.__webglColorRenderbuffer.length;gt++)A.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[gt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let vt=D.textures;for(let gt=0,At=vt.length;gt<At;gt++){let Nt=n.get(vt[gt]);Nt.__webglTexture&&(i.deleteTexture(Nt.__webglTexture),o.memory.textures--),n.remove(vt[gt])}n.remove(D)}let st=0;function U(){st=0}function O(){return st}function W(D){st=D}function Z(){let D=st;return D>=s.maxTextures&&re("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),st+=1,D}function B(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function G(D,A){let it=n.get(D);if(D.isVideoTexture&&Ye(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&it.__version!==D.version){let vt=D.image;if(vt===null)re("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)re("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(it,D,A);return}}else D.isExternalTexture&&(it.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+A)}function J(D,A){let it=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&it.__version!==D.version){bt(it,D,A);return}else D.isExternalTexture&&(it.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+A)}function Q(D,A){let it=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&it.__version!==D.version){bt(it,D,A);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+A)}function tt(D,A){let it=n.get(D);if(D.version>0&&it.__version!==D.version){Ot(it,D,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+A)}let mt={[Da]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[Ua]:i.MIRRORED_REPEAT},Pt={[dn]:i.NEAREST,[Wf]:i.NEAREST_MIPMAP_NEAREST,[vo]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[pc]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},xt={[Zf]:i.NEVER,[H0]:i.ALWAYS,[Jf]:i.LESS,[B0]:i.LEQUAL,[Kf]:i.EQUAL,[z0]:i.GEQUAL,[$f]:i.GREATER,[jf]:i.NOTEQUAL};function Vt(D,A){if(A.type===Zn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Rn||A.magFilter===pc||A.magFilter===vo||A.magFilter===Oi||A.minFilter===Rn||A.minFilter===pc||A.minFilter===vo||A.minFilter===Oi)&&re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,mt[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,mt[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,mt[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Pt[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Pt[A.minFilter]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,xt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===dn||A.minFilter!==vo&&A.minFilter!==Oi||A.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Gt(D,A){let it=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",I),C(A));let vt=A.source,gt=m.get(vt);gt===void 0&&(gt={},m.set(vt,gt));let At=B(A);if(At!==D.__cacheKey){gt[At]===void 0&&(gt[At]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,it=!0),gt[At].usedTimes++;let Nt=gt[D.__cacheKey];Nt!==void 0&&(gt[D.__cacheKey].usedTimes--,Nt.usedTimes===0&&X(A)),D.__cacheKey=At,D.__webglTexture=gt[At].texture}return it}function at(D,A,it){return Math.floor(Math.floor(D/it)/A)}function yt(D,A,it,vt){let At=D.updateRanges;if(At.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,it,vt,A.data);else{At.sort((V,dt)=>V.start-dt.start);let Nt=0;for(let V=1;V<At.length;V++){let dt=At[Nt],ct=At[V],It=dt.start+dt.count,Et=at(ct.start,A.width,4),wt=at(dt.start,A.width,4);ct.start<=It+1&&Et===wt&&at(ct.start+ct.count-1,A.width,4)===Et?dt.count=Math.max(dt.count,ct.start+ct.count-dt.start):(++Nt,At[Nt]=ct)}At.length=Nt+1;let ht=e.getParameter(i.UNPACK_ROW_LENGTH),ut=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let V=0,dt=At.length;V<dt;V++){let ct=At[V],It=Math.floor(ct.start/4),Et=Math.ceil(ct.count/4),wt=It%A.width,Zt=Math.floor(It/A.width),de=Et,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(i.TEXTURE_2D,0,wt,Zt,de,Mt,it,vt,A.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ht),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function bt(D,A,it){let vt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(vt=i.TEXTURE_3D);let gt=Gt(D,A),At=A.source;e.bindTexture(vt,D.__webglTexture,i.TEXTURE0+it);let Nt=n.get(At);if(At.version!==Nt.__version||gt===!0){if(e.activeTexture(i.TEXTURE0+it),(typeof ImageBitmap!="undefined"&&A.image instanceof ImageBitmap)===!1){let Mt=Te.getPrimaries(Te.workingColorSpace),$t=A.colorSpace===zi?null:Te.getPrimaries(A.colorSpace),he=A.colorSpace===zi||Mt===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ut=y(A.image,!1,s.maxTextureSize);ut=jt(A,ut);let Ct=r.convert(A.format,A.colorSpace),V=r.convert(A.type),dt=S(A.internalFormat,Ct,V,A.normalized,A.colorSpace,A.isVideoTexture);Vt(vt,A);let ct,It=A.mipmaps,Et=A.isVideoTexture!==!0,wt=Nt.__version===void 0||gt===!0,Zt=At.dataReady,de=E(A,ut);if(A.isDepthTexture)dt=b(A.format===Bi,A.type),wt&&(Et?e.texStorage2D(i.TEXTURE_2D,1,dt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,dt,ut.width,ut.height,0,Ct,V,null));else if(A.isDataTexture)if(It.length>0){Et&&wt&&e.texStorage2D(i.TEXTURE_2D,de,dt,It[0].width,It[0].height);for(let Mt=0,$t=It.length;Mt<$t;Mt++)ct=It[Mt],Et?Zt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ct.width,ct.height,Ct,V,ct.data):e.texImage2D(i.TEXTURE_2D,Mt,dt,ct.width,ct.height,0,Ct,V,ct.data);A.generateMipmaps=!1}else Et?(wt&&e.texStorage2D(i.TEXTURE_2D,de,dt,ut.width,ut.height),Zt&&yt(A,ut,Ct,V)):e.texImage2D(i.TEXTURE_2D,0,dt,ut.width,ut.height,0,Ct,V,ut.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Et&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,de,dt,It[0].width,It[0].height,ut.depth);for(let Mt=0,$t=It.length;Mt<$t;Mt++)if(ct=It[Mt],A.format!==ri)if(Ct!==null)if(Et){if(Zt)if(A.layerUpdates.size>0){let he=Z0(ct.width,ct.height,A.format,A.type);for(let Ft of A.layerUpdates){let we=ct.data.subarray(Ft*he/ct.data.BYTES_PER_ELEMENT,(Ft+1)*he/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,Ft,ct.width,ct.height,1,Ct,we)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ct.width,ct.height,ut.depth,Ct,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,dt,ct.width,ct.height,ut.depth,0,ct.data,0,0);else re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?Zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ct.width,ct.height,ut.depth,Ct,V,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,dt,ct.width,ct.height,ut.depth,0,Ct,V,ct.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Et&&wt&&e.texStorage2D(i.TEXTURE_2D,de,dt,It[0].width,It[0].height);for(let Mt=0,$t=It.length;Mt<$t;Mt++)ct=It[Mt],A.format!==ri?Ct!==null?Et?Zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,ct.width,ct.height,Ct,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,dt,ct.width,ct.height,0,ct.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?Zt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ct.width,ct.height,Ct,V,ct.data):e.texImage2D(i.TEXTURE_2D,Mt,dt,ct.width,ct.height,0,Ct,V,ct.data)}else if(A.isDataArrayTexture)if(Et){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,de,dt,ut.width,ut.height,ut.depth),Zt)if(A.layerUpdates.size>0){let Mt=Z0(ut.width,ut.height,A.format,A.type);for(let $t of A.layerUpdates){let he=ut.data.subarray($t*Mt/ut.data.BYTES_PER_ELEMENT,($t+1)*Mt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,ut.width,ut.height,1,Ct,V,he)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Ct,V,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,dt,ut.width,ut.height,ut.depth,0,Ct,V,ut.data);else if(A.isData3DTexture)Et?(wt&&e.texStorage3D(i.TEXTURE_3D,de,dt,ut.width,ut.height,ut.depth),Zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Ct,V,ut.data)):e.texImage3D(i.TEXTURE_3D,0,dt,ut.width,ut.height,ut.depth,0,Ct,V,ut.data);else if(A.isFramebufferTexture){if(wt)if(Et)e.texStorage2D(i.TEXTURE_2D,de,dt,ut.width,ut.height);else{let Mt=ut.width,$t=ut.height;for(let he=0;he<de;he++)e.texImage2D(i.TEXTURE_2D,he,dt,Mt,$t,0,Ct,V,null),Mt>>=1,$t>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let Mt=i.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),ut.parentNode!==Mt){Mt.appendChild(ut),f.add(A),Mt.onpaint=$t=>{let he=$t.changedElements;for(let Ft of f)he.includes(Ft.image)&&(Ft.needsUpdate=!0)},Mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ut);else{let he=i.RGBA,Ft=i.RGBA,we=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,he,Ft,we,ut)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(It.length>0){if(Et&&wt){let Mt=ie(It[0]);e.texStorage2D(i.TEXTURE_2D,de,dt,Mt.width,Mt.height)}for(let Mt=0,$t=It.length;Mt<$t;Mt++)ct=It[Mt],Et?Zt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Ct,V,ct):e.texImage2D(i.TEXTURE_2D,Mt,dt,Ct,V,ct);A.generateMipmaps=!1}else if(Et){if(wt){let Mt=ie(ut);e.texStorage2D(i.TEXTURE_2D,de,dt,Mt.width,Mt.height)}Zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,V,ut)}else e.texImage2D(i.TEXTURE_2D,0,dt,Ct,V,ut);v(A)&&A.mipmapsAutoUpdate===!0&&_(vt),Nt.__version=At.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Ot(D,A,it){if(A.image.length!==6)return;let vt=Gt(D,A),gt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+it);let At=n.get(gt);if(gt.version!==At.__version||vt===!0){e.activeTexture(i.TEXTURE0+it);let Nt=Te.getPrimaries(Te.workingColorSpace),ht=A.colorSpace===zi?null:Te.getPrimaries(A.colorSpace),ut=A.colorSpace===zi||Nt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Ct=A.isCompressedTexture||A.image[0].isCompressedTexture,V=A.image[0]&&A.image[0].isDataTexture,dt=[];for(let Ft=0;Ft<6;Ft++)!Ct&&!V?dt[Ft]=y(A.image[Ft],!0,s.maxCubemapSize):dt[Ft]=V?A.image[Ft].image:A.image[Ft],dt[Ft]=jt(A,dt[Ft]);let ct=dt[0],It=r.convert(A.format,A.colorSpace),Et=r.convert(A.type),wt=S(A.internalFormat,It,Et,A.normalized,A.colorSpace),Zt=A.isVideoTexture!==!0,de=At.__version===void 0||vt===!0,Mt=gt.dataReady,$t=E(A,ct);Vt(i.TEXTURE_CUBE_MAP,A);let he;if(A.isDepthTexture){if(wt=b(A.format===Bi,A.type),de)if(Zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,ct.width,ct.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,wt,ct.width,ct.height,0,It,Et,null)}else if(Ct){Zt&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,wt,ct.width,ct.height);for(let Ft=0;Ft<6;Ft++){he=dt[Ft].mipmaps;for(let we=0;we<he.length;we++){let je=he[we];A.format!==ri?It!==null?Zt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,we,0,0,je.width,je.height,It,je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,we,wt,je.width,je.height,0,je.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,we,0,0,je.width,je.height,It,Et,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,we,wt,je.width,je.height,0,It,Et,je.data)}}}else{if(he=A.mipmaps,Zt&&de){he.length>0&&$t++;let Ft=ie(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,wt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(V){Zt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,dt[Ft].width,dt[Ft].height,It,Et,dt[Ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,wt,dt[Ft].width,dt[Ft].height,0,It,Et,dt[Ft].data);for(let we=0;we<he.length;we++){let Kn=he[we].image[Ft].image;Zt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,we+1,0,0,Kn.width,Kn.height,It,Et,Kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,we+1,wt,Kn.width,Kn.height,0,It,Et,Kn.data)}}else{Zt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,It,Et,dt[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,wt,It,Et,dt[Ft]);for(let we=0;we<he.length;we++){let je=he[we];Zt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,we+1,0,0,It,Et,je.image[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,we+1,wt,It,Et,je.image[Ft])}}}v(A)&&A.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),At.__version=gt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function St(D,A,it,vt,gt,At){let Nt=r.convert(it.format,it.colorSpace),ht=r.convert(it.type),ut=S(it.internalFormat,Nt,ht,it.normalized,it.colorSpace),Ct=n.get(A),V=n.get(it);if(V.__renderTarget=A,!Ct.__hasExternalTextures){let dt=Math.max(1,A.width>>At),ct=Math.max(1,A.height>>At);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,At,ut,dt,ct,A.depth,0,Nt,ht,null):e.texImage2D(gt,At,ut,dt,ct,0,Nt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Lt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,gt,V.__webglTexture,0,Re(A)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,gt,V.__webglTexture,At),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(D,A,it){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){let vt=A.depthTexture,gt=vt&&vt.isDepthTexture?vt.type:null,At=b(A.stencilBuffer,gt),Nt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Lt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(A),At,A.width,A.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(A),At,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,At,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,D)}else{let vt=A.textures;for(let gt=0;gt<vt.length;gt++){let At=vt[gt],Nt=r.convert(At.format,At.colorSpace),ht=r.convert(At.type),ut=S(At.internalFormat,Nt,ht,At.normalized,At.colorSpace);Lt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(A),ut,A.width,A.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(A),ut,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ut,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(D,A,it){let vt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=n.get(A.depthTexture);gt.__renderTarget=A;let At=vt?A.depthTexture.image[0]:A.depthTexture.image;(!gt.__webglTexture||At.width!==A.width||At.height!==A.height)&&(At.width=A.width,At.height=A.height,A.depthTexture.needsUpdate=!0),vt?tt(A.depthTexture,0):G(A.depthTexture,0);let Nt=gt.__webglTexture,ht=Re(A),ut=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+it:i.TEXTURE_2D,Ct=A.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Li)Lt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ut,Nt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ut,Nt,0);else if(A.depthTexture.format===Bi)Lt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ut,Nt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ut,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(D){let A=n.get(D),it=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let vt=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),vt){let gt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,vt.removeEventListener("dispose",gt)};vt.addEventListener("dispose",gt),A.__depthDisposeCallback=gt}A.__boundDepthTexture=vt}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(it)for(let vt=0;vt<6;vt++)zt(A.__webglFramebuffer[vt],D,vt);else D.texture.mipmaps.length>0?zt(A.__webglFramebuffer[0],D,0):zt(A.__webglFramebuffer,D,0);else if(it){A.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[vt]),A.__webglDepthbuffer[vt]===void 0)A.__webglDepthbuffer[vt]=i.createRenderbuffer(),ne(A.__webglDepthbuffer[vt],D,!1);else{let gt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=A.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,At)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ne(A.__webglDepthbuffer,D,!1);else{let gt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,At)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(D,A,it){let vt=n.get(D);A!==void 0&&St(vt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&ue(D)}function Me(D){let A=D.texture,it=n.get(D),vt=n.get(A);D.addEventListener("dispose",P),C(D);let gt=D.textures,At=D.isWebGLCubeRenderTarget===!0,Nt=gt.length>1;if(Nt||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=A.version,o.memory.textures++),At){it.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(A.mipmaps.length>0){it.__webglFramebuffer[ht]=[];for(let ut=0;ut<A.mipmaps.length;ut++)it.__webglFramebuffer[ht][ut]=i.createFramebuffer()}else it.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(A.mipmaps.length>0){it.__webglFramebuffer=[];for(let ht=0;ht<A.mipmaps.length;ht++)it.__webglFramebuffer[ht]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let ht=0,ut=gt.length;ht<ut;ht++){let Ct=n.get(gt[ht]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Lt(D)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let ht=0;ht<gt.length;ht++){let ut=gt[ht];it.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[ht]);let Ct=r.convert(ut.format,ut.colorSpace),V=r.convert(ut.type),dt=S(ut.internalFormat,Ct,V,ut.normalized,ut.colorSpace,D.isXRRenderTarget===!0),ct=Re(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,dt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,it.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(it.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(At){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,A);for(let ht=0;ht<6;ht++)if(A.mipmaps.length>0)for(let ut=0;ut<A.mipmaps.length;ut++)St(it.__webglFramebuffer[ht][ut],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ut);else St(it.__webglFramebuffer[ht],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);v(A)?_(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Nt){for(let ht=0,ut=gt.length;ht<ut;ht++){let Ct=gt[ht],V=n.get(Ct),dt=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(dt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,V.__webglTexture),Vt(dt,Ct),St(it.__webglFramebuffer,D,Ct,i.COLOR_ATTACHMENT0+ht,dt,0),v(Ct)&&_(dt)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ht=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,vt.__webglTexture),Vt(ht,A),A.mipmaps.length>0)for(let ut=0;ut<A.mipmaps.length;ut++)St(it.__webglFramebuffer[ut],D,A,i.COLOR_ATTACHMENT0,ht,ut);else St(it.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,ht,0);v(A)?_(ht):A.mipmaps.length>0&&i.texParameteri(ht,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&ue(D)}function q(D){let A=D.textures;for(let it=0,vt=A.length;it<vt;it++){let gt=A[it];if(v(gt)&&gt.mipmapsAutoUpdate===!0){let At=M(D),Nt=n.get(gt).__webglTexture;e.bindTexture(At,Nt),_(At),e.unbindTexture()}}}let qe=[];function me(D){if(D.samples>0){if(Lt(D)===!1){let A=D.textures,it=D.width,vt=D.height,gt=i.COLOR_BUFFER_BIT,At=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(D),ht=A.length>1;if(ht)for(let Ct=0;Ct<A.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Ct=0;Ct<A.length;Ct++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ct]);let V=n.get(A[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,it,vt,0,0,it,vt,gt,i.NEAREST),l===!0&&(qe.length=0,qe.push(i.COLOR_ATTACHMENT0+Ct),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&qe.push(At),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let Ct=0;Ct<A.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ct]);let V=n.get(A[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,V,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Re(D){return Math.min(s.maxSamples,D.samples)}function Lt(D){let A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ye(D){let A=o.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function jt(D,A){let it=D.colorSpace,vt=D.format,gt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||it!==qr&&it!==zi&&(Te.getTransfer(it)===Pe?(vt!==ri||gt!==On)&&re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",it)),A}function ie(D){return typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame!="undefined"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=U,this.getTextureUnits=O,this.setTextureUnits=W,this.setTexture2D=G,this.setTexture2DArray=J,this.setTexture3D=Q,this.setTextureCube=tt,this.rebindTextures=pe,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Lt,this.dispose=Y}function p2(i,t){function e(n,s=zi){let r,o=Te.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===D0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===U0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===L0)return i.BYTE;if(n===N0)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===mc)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===F0)return i.ALPHA;if(n===O0)return i.RGB;if(n===ri)return i.RGBA;if(n===Li)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===_c)return i.RED;if(n===yc)return i.RED_INTEGER;if(n===cs)return i.RG;if(n===bc)return i.RG_INTEGER;if(n===vc)return i.RGBA_INTEGER;if(n===Mo||n===So||n===Eo||n===To)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mc||n===Sc||n===Ec||n===Tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wc||n===Ac||n===Rc||n===Cc||n===Ic||n===wo||n===Pc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wc||n===Ac)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cc)return r.COMPRESSED_R11_EAC;if(n===Ic)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wo)return r.COMPRESSED_RG11_EAC;if(n===Pc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Lc||n===Nc||n===Dc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===Hc||n===Gc||n===Vc||n===kc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qc||n===Yc||n===Zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qc)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jc||n===Kc||n===Ao||n===$c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var m2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g2=`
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

}`,ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new io(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pi({vertexShader:m2,fragmentShader:g2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends ui{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,d=null,x=typeof XRWebGLBinding!="undefined",p=new ch,g={},y=e.getContextAttributes(),v=null,_=null,M=[],S=[],b=new Rt,E=null,C=null,T=new gn;T.viewport=new Ze;let I=new gn;I.viewport=new Ze;let P=[T,I],z=new cc,F=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let G=M[B];return G===void 0&&(G=new er,M[B]=G),G.getTargetRaySpace()},this.getControllerGrip=function(B){let G=M[B];return G===void 0&&(G=new er,M[B]=G),G.getGripSpace()},this.getHand=function(B){let G=M[B];return G===void 0&&(G=new er,M[B]=G),G.getHandSpace()};function $(B){let G=S.indexOf(B.inputSource);if(G===-1)return;let J=M[G];J!==void 0&&(J.update(B.inputSource,B.frame,c||o),J.dispatchEvent({type:B.type,data:B.inputSource}))}function X(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",lt);for(let B=0;B<M.length;B++){let G=S[B];G!==null&&(S[B]=null,M[B].disconnect(G))}F=null,Y=null,p.reset();for(let B in g)delete g[B];if(t.setRenderTarget(v),m=null,u=null,f=null,s=null,_=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(b.width,b.height,!1),C!==null){let B=C.camera;B.fov=C.fov,B.zoom=C.zoom,B.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",X),s.addEventListener("inputsourceschange",lt),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,Q=null,tt=null;y.depth&&(tt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=y.stencil?Bi:Li,Q=y.stencil?Es:ii);let mt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(mt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new kn(u.textureWidth,u.textureHeight,{format:ri,type:On,depthTexture:new Di(u.textureWidth,u.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let J={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new kn(m.framebufferWidth,m.framebufferHeight,{format:ri,type:On,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function lt(B){for(let G=0;G<B.removed.length;G++){let J=B.removed[G],Q=S.indexOf(J);Q>=0&&(S[Q]=null,M[Q].disconnect(J))}for(let G=0;G<B.added.length;G++){let J=B.added[G],Q=S.indexOf(J);if(Q===-1){for(let mt=0;mt<M.length;mt++)if(mt>=S.length){S.push(J),Q=mt;break}else if(S[mt]===null){S[mt]=J,Q=mt;break}if(Q===-1)break}let tt=M[Q];tt&&tt.connect(J)}}function st(B,G){G===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(G.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let G=B.near,J=B.far;p.texture!==null&&(p.depthNear>0&&(G=p.depthNear),p.depthFar>0&&(J=p.depthFar)),z.near=I.near=T.near=G,z.far=I.far=T.far=J,(F!==z.near||Y!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),F=z.near,Y=z.far),z.layers.mask=B.layers.mask|6,T.layers.mask=z.layers.mask&-5,I.layers.mask=z.layers.mask&-3;let Q=B.parent,tt=z.cameras;st(z,Q);for(let mt=0;mt<tt.length;mt++)st(tt[mt],Q);z.projectionMatrix.copy(T.projectionMatrix),z.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&B.isPerspectiveCamera&&(C={camera:B,fov:B.fov,zoom:B.zoom}),U(B,z,Q)};function U(B,G,J){J===null?B.matrix.copy(G.matrixWorld):(B.matrix.copy(J.matrixWorld),B.matrix.invert(),B.matrix.multiply(G.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(G.projectionMatrix),B.projectionMatrixInverse.copy(G.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Oa*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(z)},this.getCameraTexture=function(B){return g[B]};let O=null;function W(B,G){if(h=G.getViewerPose(c||o),d=G,h!==null){let J=h.views;m!==null&&(t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_));let Q=!1;J.length!==z.cameras.length&&(z.cameras.length=0,Q=!0);for(let xt=0;xt<J.length;xt++){let Vt=J[xt],Gt=null;if(m!==null)Gt=m.getViewport(Vt);else{let yt=f.getViewSubImage(u,Vt);Gt=yt.viewport,xt===0&&(t.setRenderTargetTextures(_,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(_))}let at=P[xt];at===void 0&&(at=new gn,at.layers.enable(xt),at.viewport=new Ze,P[xt]=at),at.matrix.fromArray(Vt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(Vt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),xt===0&&(z.matrix.copy(at.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Q===!0&&z.cameras.push(at)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let xt=f.getDepthInformation(J[0]);xt&&xt.isValid&&xt.texture&&p.init(xt,s.renderState)}if(tt&&tt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let xt=0;xt<J.length;xt++){let Vt=J[xt].camera;if(Vt){let Gt=g[Vt];Gt||(Gt=new io,g[Vt]=Gt);let at=f.getCameraImage(Vt);Gt.sourceTexture=at}}}}for(let J=0;J<M.length;J++){let Q=S[J],tt=M[J];Q!==null&&tt!==void 0&&tt.update(Q,G,c||o)}O&&O(B,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),d=null}let Z=new Du;Z.setAnimationLoop(W),this.setAnimationLoop=function(B){O=B},this.dispose=function(){}}},x2=new ge,Wu=new ce;Wu.set(-1,0,0,0,1,0,0,0,1);function _2(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,X0(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,v,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&m(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),d(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,y,v):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===In&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===In&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),v=y.envMap,_=y.envMapRotation;v&&(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(x2.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Wu),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=v*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===In&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y2(i,t,e,n){let s={},r={};function o(y,v){let _=v.program;n.uniformBlockBinding(y,_,s[y.id])}function a(y,v){let _=s[y.id];_===void 0&&(d(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",p));let M=v.program;n.updateUBOMapping(y,M);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let v=i.createBuffer(),_=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,_,M),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(y){let v=s[y.id],_=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,b=_.length;S<b;S++){let E=_[S];if(Array.isArray(E))for(let C=0,T=E.length;C<T;C++)h(E[C],S,C,M);else h(E,S,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,v,_,M){if(u(y,v,_,M)===!0){let S=y.__offset,b=y.value;if(Array.isArray(b)){let E=0;for(let C=0;C<b.length;C++){let T=b[C],I=x(T,!0);f(T,y.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(b,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function f(y,v,_){typeof y=="number"||typeof y=="boolean"?v[_]=y:y.isMatrix3?(v[_]=y.elements[0],v[_+1]=y.elements[1],v[_+2]=y.elements[2],v[_+3]=0,v[_+4]=y.elements[3],v[_+5]=y.elements[4],v[_+6]=y.elements[5],v[_+7]=0,v[_+8]=y.elements[6],v[_+9]=y.elements[7],v[_+10]=y.elements[8],v[_+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-_),_):y.toArray(v,_)}function u(y,v,_,M){let S=y.value,b=v+"_"+_;if(Array.isArray(S)){M[b]===void 0&&(M[b]=[]);let E=M[b],C=!1;for(let T=0;T<S.length;T++)m(S[T],E,T)===!0&&(C=!0);return C}return m(S,M,b)}function m(y,v,_){if(v[_]===void 0)return typeof y=="number"||typeof y=="boolean"?v[_]=y:ArrayBuffer.isView(y)?v[_]=y.slice():v[_]=y.clone(),!0;{let M=v[_];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return v[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function d(y){let v=y.uniforms,_=0,M=16;for(let b=0,E=v.length;b<E;b++){let C=Array.isArray(v[b])?v[b]:[v[b]];for(let T=0,I=C.length;T<I;T++){let P=C[T],z=Array.isArray(P.value)?P.value:[P.value],F=Array.isArray(v[b])||Array.isArray(P.value),Y=_;for(let X=0,lt=z.length;X<lt;X++){let st=z[X],U=x(st,F),O=_%M,W=O%U.boundary,Z=O+W;_+=W,Z!==0&&M-Z<U.storage&&(_+=M-Z),X===0&&(Y=_),_+=U.storage}let $=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new $((_-Y)/Float32Array.BYTES_PER_ELEMENT),P.__offset=Y}}let S=_%M;return S>0&&(_+=M-S),y.__size=_,y.__cache={},this}function x(y,v){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):re("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(y){let v=y.target;v.removeEventListener("dispose",p),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var b2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function v2(){return xi===null&&(xi=new to(b2,16,16,cs,si),xi.name="DFG_LUT",xi.minFilter=Rn,xi.magFilter=Rn,xi.wrapS=hi,xi.wrapT=hi,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var mr=class{constructor(t={}){let{canvas:e=tu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=On}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=m,p=new Set([vc,bc,yc]),g=new Set([On,ii,ur,Es,gc,xc]),y=new Uint32Array(4),v=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},M=null,S=null,b=[],E=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,P=null,z=null,F=null,Y=null;this._outputColorSpace=Mn;let $=0,X=0,lt=null,st=-1,U=null,O=new Ze,W=new Ze,Z=null,B=new kt(0),G=0,J=e.width,Q=e.height,tt=1,mt=null,Pt=null,xt=new Ze(0,0,J,Q),Vt=new Ze(0,0,J,Q),Gt=!1,at=new ns,yt=new Ga,bt=!1,Ot=!1,St=new ge,ne=new H,zt=new Ze,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function Me(){return lt===null?tt:1}let q=n;function qe(R,k){return e.getContext(R,k)}let me,Re,Lt,Ye,jt,ie,D,A,it,vt,gt,At,Nt,ht,ut,Ct,V,dt,ct,It,Et,wt,Zt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",he,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),q===null){let k="webgl2";if(q=qe(k,R),q===null)throw qe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(R){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),oe("WebGLRenderer: "+R.message),R}function de(){me=new Lx(q),me.init(),Et=new p2(q,me),Re=new vx(q,me,t,Et),Lt=new u2(q,me),Re.reversedDepthBuffer&&u&&Lt.buffers.depth.setReversed(!0),z=q.createFramebuffer(),F=q.createFramebuffer(),Y=q.createFramebuffer(),Ye=new Ux(q),jt=new j_,ie=new d2(q,me,Lt,jt,Re,Et,Ye),D=new Px(T),A=new Om(q),wt=new yx(q,A),it=new Nx(q,A,Ye,wt),vt=new Ox(q,it,A,wt,Ye),dt=new Fx(q,Re,ie),ut=new Mx(jt),gt=new $_(T,D,me,Re,wt,ut),At=new _2(T,jt),Nt=new t2,ht=new o2(me),V=new _x(T,D,Lt,vt,d,l),Ct=new f2(T,vt,Re),Zt=new y2(q,Ye,Re,Lt),ct=new bx(q,me,Ye),It=new Dx(q,me,Ye),Ye.programs=gt.programs,T.capabilities=Re,T.extensions=me,T.properties=jt,T.renderLists=Nt,T.shadowMap=Ct,T.state=Lt,T.info=Ye}x!==On&&(C=new zx(x,e.width,e.height,a,s,r));let Mt=new lh(T,q);this.xr=Mt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let R=me.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=me.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(R){R!==void 0&&(tt=R,this.setSize(J,Q,!1))},this.getSize=function(R){return R.set(J,Q)},this.setSize=function(R,k,ot=!0){if(Mt.isPresenting){re("WebGLRenderer: Can't change size while VR device is presenting.");return}J=R,Q=k,e.width=Math.floor(R*tt),e.height=Math.floor(k*tt),ot===!0&&(e.style.width=R+"px",e.style.height=k+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(J*tt,Q*tt).floor()},this.setDrawingBufferSize=function(R,k,ot){J=R,Q=k,tt=ot,e.width=Math.floor(R*ot),e.height=Math.floor(k*ot),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(x===On){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(O)},this.getViewport=function(R){return R.copy(xt)},this.setViewport=function(R,k,ot,nt){R.isVector4?xt.set(R.x,R.y,R.z,R.w):xt.set(R,k,ot,nt),Lt.viewport(O.copy(xt).multiplyScalar(Me()).round())},this.getScissor=function(R){return R.copy(Vt)},this.setScissor=function(R,k,ot,nt){R.isVector4?Vt.set(R.x,R.y,R.z,R.w):Vt.set(R,k,ot,nt),Lt.scissor(W.copy(Vt).multiplyScalar(Me()).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(R){Lt.setScissorTest(Gt=R)},this.setOpaqueSort=function(R){mt=R},this.setTransparentSort=function(R){Pt=R},this.getClearColor=function(R){return R.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,ot=!0){let nt=0;if(R){let rt=!1;if(lt!==null){let Ut=lt.texture.format;rt=p.has(Ut)}if(rt){let Ut=lt.texture.type,Xt=g.has(Ut),Dt=V.getClearColor(),Ht=V.getClearAlpha(),Jt=Dt.r,fe=Dt.g,Se=Dt.b;Xt?(y[0]=Jt,y[1]=fe,y[2]=Se,y[3]=Ht,q.clearBufferuiv(q.COLOR,0,y)):(v[0]=Jt,v[1]=fe,v[2]=Se,v[3]=Ht,q.clearBufferiv(q.COLOR,0,v))}else nt|=q.COLOR_BUFFER_BIT}k&&(nt|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(nt|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&q.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),V.dispose(),Nt.dispose(),ht.dispose(),ie.dispose(),jt.dispose(),D.dispose(),vt.dispose(),it.dispose(),wt.dispose(),Zt.dispose(),gt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Dr),Mt.removeEventListener("sessionend",w),L.stop()};function $t(R){R.preventDefault(),V0("WebGLRenderer: Context Lost."),I=!0}function he(){V0("WebGLRenderer: Context Restored."),I=!1;let R=Ye.autoReset,k=Ct.enabled,ot=Ct.autoUpdate,nt=Ct.needsUpdate,rt=Ct.type;de(),Ye.autoReset=R,Ct.enabled=k,Ct.autoUpdate=ot,Ct.needsUpdate=nt,Ct.type=rt}function Ft(R){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function we(R){let k=R.target;k.removeEventListener("dispose",we),je(k)}function je(R){Kn(R),jt.remove(R)}function Kn(R){let k=jt.get(R).programs;k!==void 0&&(k.forEach(function(ot){gt.releaseProgram(ot)}),R.isShaderMaterial&&gt.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,ot,nt,rt,Ut){k===null&&(k=ue);let Xt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Dt=Ue(R,k,ot,nt,rt);Lt.setMaterial(nt,Xt);let Ht=ot.index,Jt=1;if(nt.wireframe===!0){if(Ht=it.getWireframeAttribute(ot),Ht===void 0)return;Jt=2}let fe=ot.drawRange,Se=ot.attributes.position,qt=fe.start*Jt,Ee=(fe.start+fe.count)*Jt;Ut!==null&&(qt=Math.max(qt,Ut.start*Jt),Ee=Math.min(Ee,(Ut.start+Ut.count)*Jt)),Ht!==null?(qt=Math.max(qt,0),Ee=Math.min(Ee,Ht.count)):Se!=null&&(qt=Math.max(qt,0),Ee=Math.min(Ee,Se.count));let nn=Ee-qt;if(nn<0||nn===1/0)return;wt.setup(rt,nt,Dt,ot,Ht);let Ve,ze=ct;if(Ht!==null&&(Ve=A.get(Ht),ze=It,ze.setIndex(Ve)),rt.isMesh)nt.wireframe===!0?(Lt.setLineWidth(nt.wireframeLinewidth*Me()),ze.setMode(q.LINES)):ze.setMode(q.TRIANGLES);else if(rt.isLine){let _n=nt.linewidth;_n===void 0&&(_n=1),Lt.setLineWidth(_n*Me()),rt.isLineSegments?ze.setMode(q.LINES):rt.isLineLoop?ze.setMode(q.LINE_LOOP):ze.setMode(q.LINE_STRIP)}else rt.isPoints?ze.setMode(q.POINTS):rt.isSprite&&ze.setMode(q.TRIANGLES);if(rt.isBatchedMesh)if(me.get("WEBGL_multi_draw"))ze.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let _n=rt._multiDrawStarts,Yt=rt._multiDrawCounts,An=rt._multiDrawCount,Ce=Ht?A.get(Ht).bytesPerElement:1,fs=jt.get(nt).currentProgram.getUniforms();for(let yn=0;yn<An;yn++)fs.setValue(q,"_gl_DrawID",yn),ze.render(_n[yn]/Ce,Yt[yn])}else if(rt.isInstancedMesh)ze.renderInstances(qt,nn,rt.count);else if(ot.isInstancedBufferGeometry){let _n=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Yt=Math.min(ot.instanceCount,_n);ze.renderInstances(qt,nn,Yt)}else ze.render(qt,nn)};function Nr(R,k,ot,nt){P!==null&&R.isNodeMaterial&&P.setObject(nt,R),bt===!0&&ut.setState(R,ot,!1),R.transparent===!0&&R.side===Pn&&R.forceSinglePass===!1?(R.side=In,R.needsUpdate=!0,_t(R,k,nt),R.side=mi,R.needsUpdate=!0,_t(R,k,nt),R.side=Pn):_t(R,k,nt)}this.compile=function(R,k,ot=null){ot===null&&(ot=R),P!==null&&P.renderStart(R,k,ot),S=ht.get(ot),S.init(k),E.push(S),ot.traverseVisible(function(rt){rt.isLight&&rt.layers.test(k.layers)&&(S.pushLight(rt),rt.castShadow&&S.pushShadow(rt))}),R!==ot&&R.traverseVisible(function(rt){rt.isLight&&rt.layers.test(k.layers)&&(S.pushLight(rt),rt.castShadow&&S.pushShadow(rt))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),Ot=this.localClippingEnabled,bt=ut.init(this.clippingPlanes,Ot),bt===!0&&ut.setGlobalState(this.clippingPlanes,k),P!==null&&Ct.render(S.state.shadowsArray,ot,k);let nt=new Set;return R.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Ut=rt.material;if(Ut)if(Array.isArray(Ut))for(let Xt=0;Xt<Ut.length;Xt++){let Dt=Ut[Xt];Nr(Dt,ot,k,rt),nt.add(Dt)}else Nr(Ut,ot,k,rt),nt.add(Ut)}),S=E.pop(),P!==null&&P.renderEnd(),nt},this.compileAsync=function(R,k,ot=null){let nt=this.compile(R,k,ot);return new Promise(rt=>{function Ut(){if(nt.forEach(function(Xt){let Ht=jt.get(Xt).currentProgram;(Ht===void 0||Ht.isReady())&&nt.delete(Xt)}),nt.size===0){rt(R);return}setTimeout(Ut,10)}me.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let Ds=null;function ta(R){Ds&&Ds(R)}function Dr(){L.stop()}function w(){L.start()}let L=new Du;L.setAnimationLoop(ta),typeof self!="undefined"&&L.setContext(self),this.setAnimationLoop=function(R){Ds=R,Mt.setAnimationLoop(R),R===null?L.stop():L.start()},Mt.addEventListener("sessionstart",Dr),Mt.addEventListener("sessionend",w),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(R,k);let ot=Mt.enabled===!0&&Mt.isPresenting===!0,nt=C!==null&&(lt===null||ot)&&C.begin(T,lt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(k),k=Mt.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,k,lt),S=ht.get(R,E.length),S.init(k),S.state.textureUnits=ie.getTextureUnits(),E.push(S),St.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?yt.setFromArrayCamera(k):at.setFromProjectionMatrix(St,Yn,k.reversedDepth),Ot=this.localClippingEnabled,bt=ut.init(this.clippingPlanes,Ot),M=Nt.get(R,b.length),M.init(),b.push(M),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Xt=T.xr.getDepthSensingMesh();Xt!==null&&N(Xt,k,-1/0,T.sortObjects)}N(R,k,0,T.sortObjects),M.finish(),P!==null&&P.updateLights(S.state.lightsArray),T.sortObjects===!0&&M.sort(mt,Pt),pe=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,pe&&V.addToRenderList(M,R),this.info.autoReset===!0&&this.info.reset(),bt===!0&&ut.beginShadows();let rt=S.state.shadowsArray;if(Ct.render(rt,R,k),bt===!0&&ut.endShadows(),(nt&&C.hasRenderPass())===!1){let Xt=M.opaque,Dt=M.transmissive;if(S.setupLights(),k.isArrayCamera){let Ht=k.cameras;if(Dt.length>0)for(let Jt=0,fe=Ht.length;Jt<fe;Jt++){let Se=Ht[Jt];j(Xt,Dt,R,Se)}pe&&V.render(R);for(let Jt=0,fe=Ht.length;Jt<fe;Jt++){let Se=Ht[Jt];K(M,R,Se,Se.viewport)}}else Dt.length>0&&j(Xt,Dt,R,k),pe&&V.render(R),K(M,R,k)}lt!==null&&X===0&&(ie.updateMultisampleRenderTarget(lt),ie.updateRenderTargetMipmap(lt)),nt&&C.end(T),R.isScene===!0&&R.onAfterRender(T,R,k),wt.resetDefaultState(),st=-1,U=null,E.pop(),E.length>0?(S=E[E.length-1],ie.setTextureUnits(S.state.textureUnits),bt===!0&&ut.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,P!==null&&P.renderEnd()};function N(R,k,ot,nt){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let Xt=k.isArrayCamera?yt:at;if(!R.frustumCulled||R.intersectsFrustum(Xt)){nt&&zt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(St);let Dt=vt.update(R),Ht=R.material;Ht.visible&&M.push(R,Dt,Ht,ot,zt.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){let Xt=k.isArrayCamera?yt:at;if(!R.frustumCulled||R.intersectsFrustum(Xt)){let Dt=vt.update(R),Ht=R.material;if(nt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),zt.copy(R.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),zt.copy(Dt.boundingSphere.center)),zt.applyMatrix4(R.matrixWorld).applyMatrix4(St)),Array.isArray(Ht)){let Jt=Dt.groups;for(let fe=0,Se=Jt.length;fe<Se;fe++){let qt=Jt[fe],Ee=Ht[qt.materialIndex];Ee&&Ee.visible&&M.push(R,Dt,Ee,ot,zt.z,qt,k)}}else Ht.visible&&M.push(R,Dt,Ht,ot,zt.z,null,k)}}}let Ut=R.children;for(let Xt=0,Dt=Ut.length;Xt<Dt;Xt++)N(Ut[Xt],k,ot,nt)}function K(R,k,ot,nt){let{opaque:rt,transmissive:Ut,transparent:Xt}=R;S.setupLightsView(ot),bt===!0&&ut.setGlobalState(T.clippingPlanes,ot),nt&&Lt.viewport(O.copy(nt)),rt.length>0&&et(rt,k,ot),Ut.length>0&&et(Ut,k,ot),Xt.length>0&&et(Xt,k,ot),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function j(R,k,ot,nt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[nt.id]===void 0){let qt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[nt.id]=new kn(1,1,{generateMipmaps:!0,type:qt?si:On,minFilter:Oi,samples:Math.max(4,Re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let Ut=S.state.transmissionRenderTarget[nt.id],Xt=nt.viewport||O;Ut.setSize(Xt.z*T.transmissionResolutionScale,Xt.w*T.transmissionResolutionScale);let Dt=T.getRenderTarget(),Ht=T.getActiveCubeFace(),Jt=T.getActiveMipmapLevel();T.setRenderTarget(Ut),T.getClearColor(B),G=T.getClearAlpha(),G<1&&T.setClearColor(16777215,.5),T.clear(),pe&&V.render(ot);let fe=T.toneMapping;T.toneMapping=gi;let Se=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),S.setupLightsView(nt),bt===!0&&ut.setGlobalState(T.clippingPlanes,nt),et(R,ot,nt),ie.updateMultisampleRenderTarget(Ut),ie.updateRenderTargetMipmap(Ut),me.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Ee=0,nn=k.length;Ee<nn;Ee++){let Ve=k[Ee],{object:ze,geometry:_n,material:Yt,group:An}=Ve;if(Yt.side===Pn&&ze.layers.test(nt.layers)){let Ce=Yt.side;Yt.side=In,Yt.needsUpdate=!0,pt(ze,ot,nt,_n,Yt,An),Yt.side=Ce,Yt.needsUpdate=!0,qt=!0}}qt===!0&&(ie.updateMultisampleRenderTarget(Ut),ie.updateRenderTargetMipmap(Ut))}T.setRenderTarget(Dt,Ht,Jt),T.setClearColor(B,G),Se!==void 0&&(nt.viewport=Se),T.toneMapping=fe}function et(R,k,ot){let nt=k.isScene===!0?k.overrideMaterial:null;for(let rt=0,Ut=R.length;rt<Ut;rt++){let Xt=R[rt],{object:Dt,geometry:Ht,group:Jt}=Xt,fe=Xt.material;fe.allowOverride===!0&&nt!==null&&(fe=nt),Dt.layers.test(ot.layers)&&pt(Dt,k,ot,Ht,fe,Jt)}}function pt(R,k,ot,nt,rt,Ut){P!==null&&rt.isNodeMaterial&&P.setObject(R,rt),R.onBeforeRender(T,k,ot,nt,rt,Ut),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),rt.onBeforeRender(T,k,ot,nt,R,Ut),rt.transparent===!0&&rt.side===Pn&&rt.forceSinglePass===!1?(rt.side=In,rt.needsUpdate=!0,T.renderBufferDirect(ot,k,nt,rt,R,Ut),rt.side=mi,rt.needsUpdate=!0,T.renderBufferDirect(ot,k,nt,rt,R,Ut),rt.side=Pn):T.renderBufferDirect(ot,k,nt,rt,R,Ut),R.onAfterRender(T,k,ot,nt,rt,Ut)}function ft(R){let k=0;for(let ot of R)ot.texture!==null&&k++;return k}function _t(R,k,ot){k.isScene!==!0&&(k=ue);let nt=jt.get(R),rt=S.state.lights,Ut=S.state.shadowsArray,Xt=rt.state.version,Dt=gt.getParameters(R,rt.state,Ut,k,ot,S.state.lightProbeGridArray),Ht=gt.getProgramCacheKey(Dt),Jt=nt.programs;nt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,nt.fog=k.fog;let fe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;nt.envMap=D.get(R.envMap||nt.environment,fe),nt.envMapRotation=nt.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Jt===void 0&&(R.addEventListener("dispose",we),Jt=new Map,nt.programs=Jt,nt.programVariants=new Map);let Se=Jt.get(Ht);if(Se!==void 0){if(nt.currentProgram===Se&&nt.lightsStateVersion===Xt)return le(R,Dt),Se}else Dt.uniforms=gt.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,ot,Dt),R.onBeforeCompile(Dt,T),Se=gt.acquireProgram(Dt,Ht),Jt.set(Ht,Se),nt.uniforms=Dt.uniforms;let qt=nt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(qt.clippingPlanes=ut.uniform),le(R,Dt),nt.needsLights=Fe(R),nt.lightsStateVersion=Xt,nt.needsLights&&(qt.ambientLightColor.value=rt.state.ambient,qt.lightProbe.value=rt.state.probe,qt.sunLights.value=rt.state.sun,qt.sunLightShadows.value=rt.state.sunShadow,qt.directionalLights.value=rt.state.directional,qt.directionalLightShadows.value=rt.state.directionalShadow,qt.spotLights.value=rt.state.spot,qt.spotLightShadows.value=rt.state.spotShadow,qt.rectAreaLights.value=rt.state.rectArea,qt.ltc_1.value=rt.state.rectAreaLTC1,qt.ltc_2.value=rt.state.rectAreaLTC2,qt.pointLights.value=rt.state.point,qt.pointLightShadows.value=rt.state.pointShadow,qt.hemisphereLights.value=rt.state.hemi,qt.sunShadowMatrix.value=rt.state.sunShadowMatrix,qt.sunShadowCascade.value=rt.state.sunShadowCascade,qt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,qt.spotLightMatrix.value=rt.state.spotLightMatrix,qt.spotLightMap.value=rt.state.spotLightMap,qt.pointShadowMatrix.value=rt.state.pointShadowMatrix),nt.numLightProbeGrids=ft(S.state.lightProbeGridArray),nt.currentProgram=Se,nt.uniformsList=null,Se}function Tt(R,k,ot,nt,rt){let Ut=jt.get(R),Xt=Ut.currentProgram.id+","+nt+","+rt,Dt=Ut.programVariants.get(Xt);return Dt===void 0?(Dt=_t(R,k,ot),Ut.programVariants.set(Xt,Dt)):(Ut.currentProgram=Dt,Ut.uniformsList=null,Ut.outputColorSpace=nt,Ut.toneMapping=rt),Dt}function Qt(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=pr.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function le(R,k){let ot=jt.get(R);ot.outputColorSpace=k.outputColorSpace,ot.batching=k.batching,ot.batchingColor=k.batchingColor,ot.instancing=k.instancing,ot.instancingColor=k.instancingColor,ot.instancingMorph=k.instancingMorph,ot.skinning=k.skinning,ot.morphTargets=k.morphTargets,ot.morphNormals=k.morphNormals,ot.morphColors=k.morphColors,ot.morphTargetsCount=k.morphTargetsCount,ot.numClippingPlanes=k.numClippingPlanes,ot.numIntersection=k.numClipIntersection,ot.vertexAlphas=k.vertexAlphas,ot.vertexTangents=k.vertexTangents,ot.toneMapping=k.toneMapping}function Ue(R,k,ot,nt,rt){k.isScene!==!0&&(k=ue),ie.resetTextureUnits();let Ut=k.fog,Xt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?k.environment:null,Dt=lt===null?T.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Te.workingColorSpace,Ht=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,Jt=D.get(nt.envMap||Xt,Ht),fe=nt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Se=!!ot.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),qt=!!ot.morphAttributes.position,Ee=!!ot.morphAttributes.normal,nn=!!ot.morphAttributes.color,Ve=gi;nt.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ve=T.toneMapping);let ze=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,_n=ze!==void 0?ze.length:0,Yt=jt.get(nt),An=S.state.lights;if(bt===!0&&(Ot===!0||R!==U)){let Je=R===U&&nt.id===st;ut.setState(nt,R,Je)}let Ce=!1,fs=!1;nt.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==An.state.version||rt.isBatchedMesh&&Yt.batching===!1||!rt.isBatchedMesh&&Yt.batching===!0||rt.isBatchedMesh&&Yt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&Yt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&Yt.instancing===!1||!rt.isInstancedMesh&&Yt.instancing===!0||rt.isSkinnedMesh&&Yt.skinning===!1||!rt.isSkinnedMesh&&Yt.skinning===!0||rt.isInstancedMesh&&Yt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Yt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Yt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Yt.instancingMorph===!1&&rt.morphTexture!==null||Yt.envMap!==Jt||nt.fog===!0&&Yt.fog!==Ut||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==ut.numPlanes||Yt.numIntersection!==ut.numIntersection)||Yt.vertexAlphas!==fe||Yt.vertexTangents!==Se||Yt.morphTargets!==qt||Yt.morphNormals!==Ee||Yt.morphColors!==nn||Yt.morphTargetsCount!==_n||Yt.numLightProbeGrids!==ft(S.state.lightProbeGridArray)?Ce=!0:(Yt.outputColorSpace!==Dt||Yt.toneMapping!==Ve)&&(fs=!0):(Ce=!0,Yt.__version=nt.version);let yn=Yt.currentProgram;(Ce===!0||fs===!0)&&(yn=fs===!0?Tt(nt,k,rt,Dt,Ve):_t(nt,k,rt),P&&nt.isNodeMaterial&&P.onUpdateProgram(nt,yn,Yt));let ea=!1,Zi=!1,us=!1,Ae=yn.getUniforms(),mn=Yt.uniforms;if(Lt.useProgram(yn.program)&&(ea=!0,Zi=!0,us=!0),nt.id!==st&&(st=nt.id,Zi=!0),ea||U!==R){Lt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ae.setValue(q,"projectionMatrix",R.projectionMatrix),Ae.setValue(q,"viewMatrix",R.matrixWorldInverse);let fn=Ae.map.cameraPosition;fn!==void 0&&fn.setValue(q,ne.setFromMatrixPosition(R.matrixWorld)),Re.logarithmicDepthBuffer&&Ae.setValue(q,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Ae.setValue(q,"isOrthographic",R.isOrthographicCamera===!0),U!==R&&(U=R,Zi=!0,us=!0)}if(Yt.needsLights&&(An.state.sunShadowMap.length>0&&Ae.setValue(q,"sunShadowMap",An.state.sunShadowMap,ie),An.state.directionalShadowMap.length>0&&Ae.setValue(q,"directionalShadowMap",An.state.directionalShadowMap,ie),An.state.spotShadowMap.length>0&&Ae.setValue(q,"spotShadowMap",An.state.spotShadowMap,ie),An.state.pointShadowMap.length>0&&Ae.setValue(q,"pointShadowMap",An.state.pointShadowMap,ie)),rt.isSkinnedMesh){Ae.setOptional(q,rt,"bindMatrix"),Ae.setOptional(q,rt,"bindMatrixInverse");let Je=rt.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Ae.setValue(q,"boneTexture",Je.boneTexture,ie))}rt.isBatchedMesh&&(Ae.setOptional(q,rt,"batchingTexture"),Ae.setValue(q,"batchingTexture",rt._matricesTexture,ie),Ae.setOptional(q,rt,"batchingIdTexture"),Ae.setValue(q,"batchingIdTexture",rt._indirectTexture,ie),Ae.setOptional(q,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Ae.setValue(q,"batchingColorTexture",rt._colorsTexture,ie));let $n=ot.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&dt.update(rt,ot,yn),(Zi||Yt.receiveShadow!==rt.receiveShadow)&&(Yt.receiveShadow=rt.receiveShadow,Ae.setValue(q,"receiveShadow",rt.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&k.environment!==null&&(mn.envMapIntensity.value=k.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=v2()),Zi){if(Ae.setValue(q,"toneMappingExposure",T.toneMappingExposure),Yt.needsLights&&en(mn,us),Ut&&nt.fog===!0&&At.refreshFogUniforms(mn,Ut),At.refreshMaterialUniforms(mn,nt,tt,Q,S.state.transmissionRenderTarget[R.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){let Je=_,fn=0;for(let Ti of S.state.lightProbeGridArray)Ti.texture!==null&&(Je.textures[fn]=Ti.texture,Je.min[fn]=Ti.boundingBox.min,Je.max[fn]=Ti.boundingBox.max,Je.resolution[fn]=Ti.resolution,fn++);for(let Ti in Je)Je[Ti].length=fn;mn.probesSH.value=Je.textures,mn.probesMin.value=Je.min,mn.probesMax.value=Je.max,mn.probesResolution.value=Je.resolution}pr.upload(q,Qt(Yt),mn,ie)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(pr.upload(q,Qt(Yt),mn,ie),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Ae.setValue(q,"center",rt.center),Ae.setValue(q,"modelViewMatrix",rt.modelViewMatrix),Ae.setValue(q,"normalMatrix",rt.normalMatrix),Ae.setValue(q,"modelMatrix",rt.matrixWorld),nt.uniformsGroups!==void 0){let Je=nt.uniformsGroups;for(let fn=0,Ti=Je.length;fn<Ti;fn++){let Hh=Je[fn];Zt.update(Hh,yn),Zt.bind(Hh,yn)}}return yn}function en(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function Fe(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(R,k,ot){let nt=jt.get(R);nt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),jt.get(R.texture).__webglTexture=k,jt.get(R.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:ot,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let ot=jt.get(R);ot.__webglFramebuffer=k,ot.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,ot=0){lt=R,$=k,X=ot;let nt=null,rt=!1,Ut=!1;if(R){let Dt=jt.get(R);if(Dt.__useDefaultFramebuffer!==void 0){Lt.bindFramebuffer(q.FRAMEBUFFER,Dt.__webglFramebuffer),O.copy(R.viewport),W.copy(R.scissor),Z=R.scissorTest,Lt.viewport(O),Lt.scissor(W),Lt.setScissorTest(Z),st=-1;return}else if(Dt.__webglFramebuffer===void 0)ie.setupRenderTarget(R);else if(Dt.__hasExternalTextures)ie.rebindTextures(R,jt.get(R.texture).__webglTexture,jt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let fe=R.depthTexture;if(Dt.__boundDepthTexture!==fe){if(fe!==null&&jt.has(fe)&&(R.width!==fe.image.width||R.height!==fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(R)}}let Ht=R.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Ut=!0);let Jt=jt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Jt[k])?nt=Jt[k][ot]:nt=Jt[k],rt=!0):R.samples>0&&ie.useMultisampledRTT(R)===!1?nt=jt.get(R).__webglMultisampledFramebuffer:Array.isArray(Jt)?nt=Jt[ot]:nt=Jt,O.copy(R.viewport),W.copy(R.scissor),Z=R.scissorTest}else O.copy(xt).multiplyScalar(tt).floor(),W.copy(Vt).multiplyScalar(tt).floor(),Z=Gt;if(ot!==0&&(nt=z),Lt.bindFramebuffer(q.FRAMEBUFFER,nt)&&Lt.drawBuffers(R,nt),Lt.viewport(O),Lt.scissor(W),Lt.setScissorTest(Z),rt){let Dt=jt.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+k,Dt.__webglTexture,ot)}else if(Ut){let Dt=k;for(let Ht=0;Ht<R.textures.length;Ht++){let Jt=jt.get(R.textures[Ht]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Ht,Jt.__webglTexture,ot,Dt)}}else if(R!==null&&ot!==0){let Dt=jt.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Dt.__webglTexture,ot)}st=-1};function an(R){let k=jt.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=Re.textureFormatReadable(R.format),k.__typeReadable=Re.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,ot,nt,rt,Ut,Xt,Dt=0){if(!(R&&R.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ht=Ht[Xt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht){Lt.bindFramebuffer(q.FRAMEBUFFER,Ht);try{let Jt=R.textures[Dt],fe=Jt.format,Se=Jt.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Dt);let qt=an(Jt);if(qt.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-nt&&ot>=0&&ot<=R.height-rt&&q.readPixels(k,ot,nt,rt,Et.convert(fe),Et.convert(Se),Ut)}finally{let Jt=lt!==null?jt.get(lt).__webglFramebuffer:null;Lt.bindFramebuffer(q.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(R,k,ot,nt,rt,Ut,Xt,Dt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ht=Ht[Xt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht)if(k>=0&&k<=R.width-nt&&ot>=0&&ot<=R.height-rt){Lt.bindFramebuffer(q.FRAMEBUFFER,Ht);let Jt=R.textures[Dt],fe=Jt.format,Se=Jt.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Dt);let qt=an(Jt);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ee),q.bufferData(q.PIXEL_PACK_BUFFER,Ut.byteLength,q.STREAM_READ),q.readPixels(k,ot,nt,rt,Et.convert(fe),Et.convert(Se),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let nn=lt!==null?jt.get(lt).__webglFramebuffer:null;Lt.bindFramebuffer(q.FRAMEBUFFER,nn);let Ve=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await nu(q,Ve,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ee),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ut),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Ee),q.deleteSync(Ve),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,ot=0){let nt=Math.pow(2,-ot),rt=Math.floor(R.image.width*nt),Ut=Math.floor(R.image.height*nt),Xt=k!==null?k.x:0,Dt=k!==null?k.y:0;ie.setTexture2D(R,0),q.copyTexSubImage2D(q.TEXTURE_2D,ot,0,0,Xt,Dt,rt,Ut),Lt.unbindTexture()},this.copyTextureToTexture=function(R,k,ot=null,nt=null,rt=0,Ut=0){let Xt,Dt,Ht,Jt,fe,Se,qt,Ee,nn,Ve=R.isCompressedTexture?R.mipmaps[Ut]:R.image;if(ot!==null)Xt=ot.max.x-ot.min.x,Dt=ot.max.y-ot.min.y,Ht=ot.isBox3?ot.max.z-ot.min.z:1,Jt=ot.min.x,fe=ot.min.y,Se=ot.isBox3?ot.min.z:0;else{let Ae=Math.pow(2,-rt);Xt=Math.floor(Ve.width*Ae),Dt=Math.floor(Ve.height*Ae),R.isDataArrayTexture?Ht=Ve.depth:R.isData3DTexture?Ht=Math.floor(Ve.depth*Ae):Ht=1,Jt=0,fe=0,Se=0}nt!==null?(qt=nt.x,Ee=nt.y,nn=nt.z):(qt=0,Ee=0,nn=0);let ze=Et.convert(k.format),_n=Et.convert(k.type),Yt;k.isData3DTexture?(ie.setTexture3D(k,0),Yt=q.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ie.setTexture2DArray(k,0),Yt=q.TEXTURE_2D_ARRAY):(ie.setTexture2D(k,0),Yt=q.TEXTURE_2D),Lt.activeTexture(q.TEXTURE0),Lt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,k.flipY),Lt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Lt.pixelStorei(q.UNPACK_ALIGNMENT,k.unpackAlignment);let An=Lt.getParameter(q.UNPACK_ROW_LENGTH),Ce=Lt.getParameter(q.UNPACK_IMAGE_HEIGHT),fs=Lt.getParameter(q.UNPACK_SKIP_PIXELS),yn=Lt.getParameter(q.UNPACK_SKIP_ROWS),ea=Lt.getParameter(q.UNPACK_SKIP_IMAGES);Lt.pixelStorei(q.UNPACK_ROW_LENGTH,Ve.width),Lt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ve.height),Lt.pixelStorei(q.UNPACK_SKIP_PIXELS,Jt),Lt.pixelStorei(q.UNPACK_SKIP_ROWS,fe),Lt.pixelStorei(q.UNPACK_SKIP_IMAGES,Se);let Zi=R.isDataArrayTexture||R.isData3DTexture,us=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let Ae=jt.get(R),mn=jt.get(k),$n=jt.get(Ae.__renderTarget),Je=jt.get(mn.__renderTarget);Lt.bindFramebuffer(q.READ_FRAMEBUFFER,$n.__webglFramebuffer),Lt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let fn=0;fn<Ht;fn++)Zi&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,jt.get(R).__webglTexture,rt,Se+fn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,jt.get(k).__webglTexture,Ut,nn+fn)),q.blitFramebuffer(Jt,fe,Jt+Xt,fe+Dt,qt,Ee,qt+Xt,Ee+Dt,q.DEPTH_BUFFER_BIT,q.NEAREST);Lt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(rt!==0||R.isRenderTargetTexture||jt.has(R)){let Ae=jt.get(R),mn=jt.get(k);Lt.bindFramebuffer(q.READ_FRAMEBUFFER,F),Lt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Y);for(let $n=0;$n<Ht;$n++)Zi?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ae.__webglTexture,rt,Se+$n):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ae.__webglTexture,rt),us?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,mn.__webglTexture,Ut,nn+$n):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,mn.__webglTexture,Ut),rt!==0?q.blitFramebuffer(Jt,fe,Jt+Xt,fe+Dt,qt,Ee,qt+Xt,Ee+Dt,q.COLOR_BUFFER_BIT,q.NEAREST):us?q.copyTexSubImage3D(Yt,Ut,qt,Ee,nn+$n,Jt,fe,Xt,Dt):q.copyTexSubImage2D(Yt,Ut,qt,Ee,Jt,fe,Xt,Dt);Lt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else us?R.isDataTexture||R.isData3DTexture?q.texSubImage3D(Yt,Ut,qt,Ee,nn,Xt,Dt,Ht,ze,_n,Ve.data):k.isCompressedArrayTexture?q.compressedTexSubImage3D(Yt,Ut,qt,Ee,nn,Xt,Dt,Ht,ze,Ve.data):q.texSubImage3D(Yt,Ut,qt,Ee,nn,Xt,Dt,Ht,ze,_n,Ve):R.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ut,qt,Ee,Xt,Dt,ze,_n,Ve.data):R.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ut,qt,Ee,Ve.width,Ve.height,ze,Ve.data):q.texSubImage2D(q.TEXTURE_2D,Ut,qt,Ee,Xt,Dt,ze,_n,Ve);Lt.pixelStorei(q.UNPACK_ROW_LENGTH,An),Lt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ce),Lt.pixelStorei(q.UNPACK_SKIP_PIXELS,fs),Lt.pixelStorei(q.UNPACK_SKIP_ROWS,yn),Lt.pixelStorei(q.UNPACK_SKIP_IMAGES,ea),Ut===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&q.generateMipmap(Yt),Lt.unbindTexture()},this.initRenderTarget=function(R){jt.get(R).__webglFramebuffer===void 0&&ie.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ie.setTextureCube(R,0):R.isData3DTexture?ie.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ie.setTexture2DArray(R,0):ie.setTexture2D(R,0),Lt.unbindTexture()},this.resetState=function(){$=0,X=0,lt=null,Lt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var Qe="corner",ae="curve",yr={"kamakura-72-v2":{baseY:.42,r:.6,hills:[[-7,-3.9,.85,.7]],tiles:{T00:{at:[-11.15,1.45]},T01:{at:[-12.31,1.45]},T02:{at:[-13.6,1.45],turn:Qe},T03:{at:[-13.6,.124]},T04:{at:[-13.6,-1.073],rise:.1},T05:{at:[-13.6,-2.4],turn:Qe},T06:{at:[-12.214,-2.4]},T07:{at:[-10.957,-2.4]},T08:{at:[-9.7,-2.4]},T09:{at:[-9.7,-3.66]},T10:{at:[-9.7,-5.05],turn:Qe},T11:{at:[-11.1,-5.05]},T12:{at:[-12.5,-5.05],turn:Qe},T13:{at:[-12.5,-6.75]},T14:{at:[-12.5,-8.29]},T15:{at:[-12.5,-9.83]},T16:{at:[-12.5,-11.5],turn:Qe},T17:{at:[-11.085,-11.5]},T18:{at:[-11.215,-6.75]},T19:{at:[-9.8,-6.75],turn:Qe},T20:{at:[-9.8,-8.42]},T21:{at:[-9.8,-9.96]},T22:{at:[-9.8,-11.5]},T23:{at:[-9.8,-13.135],rise:-.1},T24:{at:[-9.8,-14.9],turn:Qe},T25:{at:[-8.2,-14.9]},T26:{at:[-6.735,-14.9]},T27:{at:[-5.268,-14.9]},T28:{at:[-3.8,-14.9]},T29:{at:[-2.35,-14.9]},T30:{at:[-.9,-14.5],turn:ae},T31:{at:[.15,-13.45],turn:ae},T32:{at:[.5,-12.05],turn:ae},T33:{at:[.2,-10.62],turn:ae},T34:{at:[-.78,-9.42]},T35:{at:[-1.87,-8.33],rise:.45},T36:{at:[-3,-7.2]},T37:{at:[-4.435,-7.2],rise:.42},T38:{at:[-6,-7.2],turn:Qe},T39:{at:[-6,-5.43],rise:.48},T40:{at:[-6,-3.785]},T41:{at:[-6,-2.143],rise:-.5},T42:{at:[-3,-5.557]},T43:{at:[-3,-3.914]},T44:{at:[-3,-2.271],rise:.4},T45:{at:[-3,-.5],turn:Qe},T46:{at:[-4.565,-.5]},T47:{at:[-6,-.5]},T48:{at:[-7.06,.56],rise:-.46},T49:{at:[-8.12,1.62],rise:-.39},T50:{at:[-9.18,2.68]},T51:{at:[-10.24,3.74]},T52:{at:[-11.2,4.7]},T53:{at:[-11.9,5.85],turn:ae},T54:{at:[-11.75,7.2],turn:ae},T55:{at:[-10.6,7.95],turn:ae},T56:{at:[-9.15,7.97],turn:ae},T57:{at:[-7.65,7.87],turn:ae},T58:{at:[-6.12,7.9],turn:ae},T59:{at:[-4.58,8.1],turn:ae},T60:{at:[-3.04,8.3],turn:ae},T61:{at:[-1.5,8.35],turn:ae},T62:{at:[.04,8.3]},T63:{at:[1.56,8.3]},T64:{at:[3.2,8.3],turn:Qe},T65:{at:[3.2,6.843]},T66:{at:[3.2,5.515]},T67:{at:[3.2,4.187]},T68:{at:[3.2,2.859]},T69:{at:[3.2,1.4],turn:Qe},T70:{at:[1.5,1.4],turn:Qe},T71:{at:[1.5,3]}},fences:[[["T36","T37","T38","T39","T40","T41","T47"],1],[["T43","T44","T45","T46"],-1],[["T47","T48","T49"],1]],scenery:{r304:[[-14.6,10.2],[-13.7,8.6],[-13.25,6.9],[-12.95,5.3],[-12,4.04],[-11,3.04],[-9.6,1.64],[-8.45,.49],[-7.85,-.9],[-7.75,-2.6],[-7.85,-4.7],[-8.1,-6.8],[-8.15,-9],[-7.5,-12],[-6.35,-14],[-6.02,-15.6],[-6.2,-19.5]],monorail:[[-8.55,-18.36],[-9.6,-18.26],[-10.9,-17.9],[-12.6,-16.9],[-15.2,-14.4],[-16.1,-9.6],[-16,-5.2],[-15.8,-.6],[-15.6,2.6],[-14.95,4.9],[-15.7,6.05],[-17,6.75],[-18.2,6.95],[-19.2,7]],stationWest:[-14.95,4.9],schools:{nishi:[-14.4,-4.25,[.2,-1.3]],tebiro:[-14.6,-7.6,[.2,-1.35]],kamakura:[-15.3,7.6,null],shichiri:[-7.9,5.4,[.1,-1.25]]}}}},xr=yr["kamakura-72-v2"];yr["kamakura-82-v3"]={baseY:xr.baseY,r:xr.r,hills:xr.hills.concat([[-1.7,-11.2,1.7,-1.35]]),tiles:Object.assign({},xr.tiles,{T72:{at:[-12.5,-6.42]},T13:{at:[-12.5,-7.85]},T14:{at:[-12.5,-9.32]},T15:{at:[-12.5,-10.7]},T16:{at:[-12.5,-12.2],turn:Qe},T17:{at:[-11.1,-12.2]},T18:{at:[-11.2,-7.85]},T19:{at:[-9.8,-7.85],turn:Qe},T20:{at:[-9.8,-9.32]},T21:{at:[-9.8,-10.7]},T22:{at:[-9.8,-12.2]},T23:{at:[-9.8,-13.55],rise:-.1},T24:{at:[-9.8,-14.9],turn:Qe},T25:{at:[-8.3,-14.9]},T26:{at:[-6.92,-14.9]},T27:{at:[-5.55,-14.9]},T28:{at:[-4.12,-14.9]},T29:{at:[-2.7,-14.9]},T73:{at:[-1.35,-14.9]},T30:{at:[0,-14.88],turn:ae},T74:{at:[1.3,-14.5],turn:ae},T31:{at:[2.12,-13.45],turn:ae},T32:{at:[2.02,-12.12],turn:ae},T75:{at:[1.14,-11.12],turn:ae},T33:{at:[.15,-10.35]},T34:{at:[-.9,-9.3]},T35:{at:[-1.92,-8.28],rise:.45},T36:{at:[-3,-7.2]},T48:{at:[-6.98,.48],rise:-.38},T49:{at:[-7.9,1.4],rise:-.3},T76:{at:[-8.83,2.33],rise:-.17},T50:{at:[-9.76,3.26]},T51:{at:[-10.69,4.19]},T52:{at:[-11.6,5.1]},T77:{at:[-12.33,6.12],turn:ae},T53:{at:[-12.42,7.35],turn:ae},T54:{at:[-11.5,8.12],turn:ae},T55:{at:[-10.3,8.17],turn:ae},T78:{at:[-9.1,8.05],turn:ae},T56:{at:[-7.92,7.92],turn:ae},T57:{at:[-6.74,7.9],turn:ae},T58:{at:[-5.56,8.05],turn:ae},T59:{at:[-4.38,8.28],turn:ae},T79:{at:[-3.2,8.52],turn:ae},T60:{at:[-2.02,8.7],turn:ae},T61:{at:[-.84,8.76],turn:ae},T62:{at:[.4,8.76]},T63:{at:[1.65,8.76]},T64:{at:[3.2,8.76],turn:Qe},T65:{at:[3.2,7.3]},T66:{at:[3.2,6.05]},T80:{at:[3.2,4.8]},T67:{at:[3.2,3.55]},T81:{at:[3.2,2.3]},T68:{at:[3.2,1.05]},T69:{at:[3.2,-.4],turn:Qe},T70:{at:[1.62,-.4],turn:Qe},T71:{at:[1.62,1.3]}}),fences:xr.fences,scenery:Object.assign({},xr.scenery,{r304:[[-15.1,10.2],[-14.3,8.7],[-13.85,7.2],[-13.6,5.9],[-12.85,4.75],[-11.8,3.75],[-9.6,1.64],[-8.45,.49],[-7.85,-.9],[-7.75,-2.6],[-7.85,-4.7],[-8.1,-6.8],[-8.15,-9],[-7.5,-12],[-6.5,-14],[-6.2,-15.6],[-6.25,-19.5]],kamakura:[-.3,1.5],temples:[[4.75,-13.9,-1.45,!0],[3.7,-10.4,-2.3,!1]]})};var _r=yr["kamakura-82-v3"];yr["kamakura-86-v4"]={baseY:_r.baseY,r:_r.r,hills:_r.hills,tiles:Object.assign({},_r.tiles,{T72:{at:[-12.5,-6.38]},T13:{at:[-12.5,-7.6]},T14:{at:[-12.5,-8.85]},T15:{at:[-12.5,-10.1]},T16:{at:[-12.5,-11.4],turn:Qe},T17:{at:[-11.1,-11.4]},T18:{at:[-11.2,-7.55]},T19:{at:[-9.8,-7.55],turn:Qe},T20:{at:[-9.8,-8.85]},T21:{at:[-9.8,-10.1]},T22:{at:[-9.8,-11.4]},T82:{at:[-9.8,-12.64]},T23:{at:[-9.8,-13.84],rise:-.1},T24:{at:[-9.8,-15.15],turn:Qe},T25:{at:[-8.35,-15.15]},T26:{at:[-7.02,-15.15]},T27:{at:[-5.69,-15.15]},T28:{at:[-4.36,-15.15]},T29:{at:[-3,-15.15]},T73:{at:[-1.7,-15.15]},T30:{at:[-.4,-15.18],turn:ae},T74:{at:[.87,-15.2],turn:ae},T31:{at:[2,-14.72],turn:ae},T32:{at:[2.72,-13.7],turn:ae},T83:{at:[2.76,-12.45],turn:ae},T75:{at:[2.1,-11.32],turn:ae},T33:{at:[1.08,-10.42]},T34:{at:[.06,-9.62]},T35:{at:[-.96,-8.81],rise:.3},T84:{at:[-1.98,-8],rise:.15},T36:{at:[-3,-7.2]},T77:{at:[-12.45,6.02],turn:ae},T53:{at:[-12.72,7.2],turn:ae},T54:{at:[-11.93,8.12],turn:ae},T55:{at:[-10.777,8.36],turn:ae},T78:{at:[-9.623,8.2],turn:ae},T56:{at:[-8.47,7.93],turn:ae},T85:{at:[-7.317,7.75],turn:ae},T57:{at:[-6.163,7.77],turn:ae},T58:{at:[-5.01,8],turn:ae},T59:{at:[-3.857,8.29],turn:ae},T79:{at:[-2.703,8.52],turn:ae},T60:{at:[-1.55,8.68],turn:ae},T61:{at:[-.397,8.76],turn:ae},T62:{at:[.757,8.76]},T63:{at:[1.91,8.76]}}),fences:_r.fences,scenery:Object.assign({},_r.scenery,{plaza:[-6.25,-16.55],estates:{condo:[-3.5,-16.95,0],"coast-0":[-5.8,6.3,0],"coast-1":[-4,5.18,0],"hill-0":[-4.48,-3.6,1],"hill-1":[-1.48,-5.96,3]},temples:[[5.1,-13.9,-1.45,!0],[4.3,-10.2,-2.3,!1]]})};var $u=_p(qu()),As=1.02,Bn=(As-.9)/2,on=.194,dh=.12,ph=on-dh;function ju(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function sl(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Yu(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=m=>m*m*(3-2*m),a=sl(e,n),l=sl(e+1,n),c=sl(e,n+1),h=sl(e+1,n+1),f=o(s),u=o(r);return a+(l-a)*f+(c-a)*u+(a-l-c+h)*f*u}var Le=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},Hi=(i,t,e)=>i+(t-i)*e,uh=[[-4.6,-4.4,2.2,2.3],[-.2,-3.6,1.8,1.9],[3.8,-12.6,2.6,3.2],[-1.7,-11.2,1.7,2],[2.4,-17.8,2.6,3],[-11.1,-10.9,.9,.7],[-17.6,-12,3,3],[-17.2,-3,2.8,2.6],[-15.3,4.6,1.5,1.2],[-6.2,3.6,2.4,1.6],[-1.6,4.2,1.9,1.7],[-3.5,10.9,1.2,1.3],[4.7,-2.7,2,2.2],[8.4,1.8,3,3.2],[7.6,-6.6,3.4,3.6],[-12.4,-.4,1.6,.35]];function He(i){return 10.2+.06*(i+14)+1.25*Math.exp(-Math.pow((i+3.5)/1.3,2))}function M2(i,t,e){let n=.32+.22*Yu(i*.42+11,t*.42-7)+.1*Yu(i*1.1,t*1.1);for(let[r,o,a,l]of uh){let c=((i-r)*(i-r)+(t-o)*(t-o))/(a*a);c<9&&(n+=l*Math.exp(-c))}if(e)for(let[r,o,a,l]of e)n+=l*Math.exp(-((i-r)**2+(t-o)**2)/(a*a));t<-18.5&&(n+=(-18.5-t)*.55),i>8.5&&(n+=(i-8.5)*.5),i<-18.5&&(n+=(-18.5-i)*.45);let s=t-He(i);return s>0?.06-Math.min(s,6)*.32:.06+(n-.06)*Le(0,-1.8,s)}var ol=i=>({x:-i.z,z:i.x}),ws=.7,S2=.12,E2=.5,Zu=As/2;function T2(i,t,e,n){let s=t.x*e.z-t.z*e.x>0?1:-1,r=ol(t),o=ol(e),a=f=>{let u=s*f;return Math.max(.05,u>0?Hi(n,S2,Math.min(1.2,u/Zu)):Hi(n,E2,-u/Zu))},l=ws-n+n*Math.PI/4,c=(f,u)=>{let m=f>1,d=m?2-f:f,x=a(u),p=s*u+x,g=ws-p,y=d*(g+x*Math.PI/4),v=m?{x:-e.x,z:-e.z}:t,_=m?o:r;if(y<=g)return{x:i.x-v.x*(ws-y)+_.x*u,z:i.z-v.z*(ws-y)+_.z*u};let M=(y-g)/x,S=i.x-v.x*p+_.x*(u+s*x),b=i.z-v.z*p+_.z*(u+s*x);return{x:S+x*(-s*_.x*Math.cos(M)+v.x*Math.sin(M)),z:b+x*(-s*_.z*Math.cos(M)+v.z*Math.sin(M))}};return{V:i,r:n,half:l,at:c,dir:f=>{let u=f>1?2-f:f,m=Math.max(0,(u*l-(ws-n))/n),d=f>1?Math.PI/2-m:m;return{x:t.x*Math.cos(d)+e.x*Math.sin(d),z:t.z*Math.cos(d)+e.z*Math.sin(d)}},side:s,mid:c(1,0),inward:{x:(e.x-t.x)*Math.SQRT1_2,z:(e.z-t.z)*Math.SQRT1_2}}}function w2(i,t,e,n){let s=Math.hypot(t.x-i.x,t.z-i.z),r=s*.95,o=64,a=m=>{let d=m*m,x=d*m,p=2*x-3*d+1,g=x-2*d+m,y=-2*x+3*d,v=x-d;return{x:p*i.x+g*r*e.x+y*t.x+v*r*n.x,z:p*i.z+g*r*e.z+y*t.z+v*r*n.z}},l=[0],c=a(0);for(let m=1;m<=o;m++){let d=a(m/o);l.push(l[m-1]+Math.hypot(d.x-c.x,d.z-c.z)),c=d}let h=l[o],f=m=>{let d=Math.max(0,Math.min(1,m))*h,x=0,p=o;for(;p-x>1;){let g=x+p>>1;l[g]<d?x=g:p=g}return(x+(d-l[x])/(l[p]-l[x]||1))/o},u=m=>{let d=a(Math.max(0,m-.002)),x=a(Math.min(1,m+.002)),p=x.x-d.x,g=x.z-d.z,y=Math.hypot(p,g)||1;return{x:p/y,z:g/y}};return{arc:h,uOf:f,at:(m,d)=>{let x=f(m),p=a(x);if(!d)return p;let g=ol(u(x));return{x:p.x+g.x*d,z:p.z+g.z*d}},dir:m=>u(f(m))}}function A2(i,t,e){let n=new Map(i.map(o=>[o.id,e.get(o.id).length])),s=i.filter(o=>!n.get(o.id)),r=[];for(;s.length;){let o=s.shift();r.push(o);for(let a of o.next)n.set(a,n.get(a)-1),n.get(a)||s.push(t.get(a))}return r}function al(i){let t=yr[i.boardId]||null,e=(U,O)=>M2(U,O,t&&t.hills),n=t&&t.scenery||{},s=Object.assign({},C2,n,n.r304?{r304:No(n.r304)}:null),r=P2(s),o=new Map(i.tiles.map(U=>[U.id,[]]));for(let U of i.tiles)for(let O of U.next)o.get(O).push(U.id);let a=new Map,l=i.tiles;if(t){let U=W=>{let[Z,B]=t.tiles[W].at;return{x:Z,z:B}},O=(W,Z)=>{let B=Z.x-W.x,G=Z.z-W.z,J=Math.hypot(B,G)||1;return{x:B/J,z:G/J}};for(let W of i.tiles)t.tiles[W.id].turn==="corner"&&a.set(W.id,T2(U(W.id),O(U(o.get(W.id)[0]),U(W.id)),O(U(W.id),U(W.next[0])),t.r));l=i.tiles.map(W=>{let Z=a.get(W.id),B=Z?Z.mid:U(W.id);return Object.assign({},W,{anchor:{x:B.x,z:B.z}})})}let c=new Map(l.map(U=>[U.id,U])),h=U=>c.get(U).anchor,f=U=>a.has(U)?a.get(U).V:h(U),u=new Map;for(let U of l){let O=f(U.id),W=(tt,mt)=>{let Pt=0,xt=0;for(let Vt of tt){let Gt=f(Vt),at=(Gt.x-O.x)*mt,yt=(Gt.z-O.z)*mt,bt=t&&Math.hypot(at,yt)||1;Pt+=at/bt/tt.length,xt+=yt/bt/tt.length}return{x:Pt,z:xt}},Z=W(U.next,1),B=W(o.get(U.id),-1);if(t&&!t.tiles[U.id].turn&&U.next.length===1&&o.get(U.id).length===1){let tt=t.tiles[o.get(U.id)[0]].turn==="curve",mt=t.tiles[U.next[0]].turn==="curve";mt&&!tt?Z=B:tt&&!mt&&(B=Z)}let G=Z.x+B.x,J=Z.z+B.z,Q=Math.hypot(G,J)||1;u.set(U.id,{x:G/Q,z:J/Q})}let m=[],d=new Map;for(let U of l)for(let O of U.next){let W=a.get(U.id),Z=a.get(O),B=U.anchor,G=h(O),J;if(!t||t.tiles[U.id].turn==="curve"||t.tiles[O].turn==="curve")J=w2(B,G,u.get(U.id),u.get(O));else{let tt=f(U.id),mt=f(O),Pt=Math.hypot(mt.x-tt.x,mt.z-tt.z),xt={x:(mt.x-tt.x)/Pt,z:(mt.z-tt.z)/Pt},Vt=ol(xt),Gt=W?W.half:0,at=Z?Z.half:0,yt=W?ws:0,bt=Pt-yt-(Z?ws:0),Ot=Gt+bt+at;J={arc:Ot,uOf:St=>St,at:(St,ne=0)=>{let zt=St*Ot;if(zt<Gt)return W.at(1+zt/Gt,ne);if(zt>Gt+bt&&at)return Z.at((zt-Gt-bt)/at,ne);let ue=yt+zt-Gt;return{x:tt.x+xt.x*ue+Vt.x*ne,z:tt.z+xt.z*ue+Vt.z*ne}},dir:St=>{let ne=St*Ot;return ne<Gt?W.dir(1+ne/Gt):ne>Gt+bt&&at?Z.dir((ne-Gt-bt)/at):xt}}}let Q={from:U.id,to:O,len:Math.hypot(G.x-B.x,G.z-B.z),arc:J.arc,plan:J};m.push(Q),d.set(U.id+">"+O,Q)}let x=new Map,p=new Map;if(t){let U=W=>{let Z=o.get(W).map(G=>d.get(G+">"+W).arc/2),B=c.get(W).next.map(G=>d.get(W+">"+G).arc/2);return[Z[0]||0,B[0]||0]},O=new Map([[l[0].id,t.baseY]]);for(let W of A2(l,c,o)){let Z=O.get(W.id),B=t.tiles[W.id].rise||0,[G,J]=U(W.id);p.set(W.id,B/(G+J||1)),x.set(W.id,Z+B*G/(G+J||1));for(let Q of W.next)O.set(Q,Z+B)}}else{for(let U of l){let{x:O,z:W}=U.anchor,Z=e(O,W)*2,B=2;for(let G=0;G<8;G++){let J=G/8*Math.PI*2;Z+=e(O+Math.cos(J)*.9,W+Math.sin(J)*.9),B+=1}x.set(U.id,Math.max(.18,Z/B))}for(let U=0;U<2;U++){let O=new Map;for(let W of l){let Z=W.next.concat(o.get(W.id)),B=x.get(W.id)*2;for(let G of Z)B+=x.get(G);O.set(W.id,B/(2+Z.length))}for(let[W,Z]of O)x.set(W,Z)}for(let U of l)p.set(U.id,0)}let g=.12;for(let U of m){let{plan:O,arc:W}=U,Z=x.get(U.from),B=x.get(U.to),G=p.get(U.from),J=p.get(U.to),Q=t?tt=>{let mt=tt*W,Pt=mt-W/2,xt=Pt<=-g?0:Pt>=g?Pt:(Pt+g)**2/(4*g);return Z+G*mt+(J-G)*xt}:tt=>Hi(Z,B,Le(0,1,O.uOf(tt)));U.atF=(tt,mt)=>{let Pt=Math.max(0,Math.min(1,tt)),xt=O.at(Pt,mt);return xt.y=Q(Pt),xt},U.dirF=tt=>O.dir(Math.max(0,Math.min(1,tt))),U.gradF=tt=>{let mt=Math.max(0,tt-.02),Pt=Math.min(1,tt+.02);return(Q(Pt)-Q(mt))/((Pt-mt)*W||1)},U.uOf=O.uOf,U.at=U.atF,U.dir=U.dirF}let y=[];for(let U of m){let O=Math.max(8,Math.ceil(U.len/.12));for(let W=0;W<=O;W++){let Z=U.at(W/O);y.push(Z)}}for(let[U,O]of a)y.push({x:O.V.x,y:x.get(U),z:O.V.z});let v=1,_=new Map,M=(U,O)=>U*10007+O;for(let U of y){let O=M(Math.floor(U.x/v),Math.floor(U.z/v));_.has(O)||_.set(O,[]),_.get(O).push(U)}function S(U,O,W=3){let Z=Math.floor(U/v),B=Math.floor(O/v),G=1/0,J=0;for(let Q=-W;Q<=W;Q++)for(let tt=-W;tt<=W;tt++){let mt=_.get(M(Z+Q,B+tt));if(mt)for(let Pt of mt){let xt=(Pt.x-U)*(Pt.x-U)+(Pt.z-O)*(Pt.z-O);xt<G&&(G=xt,J=Pt.y)}}return{d:Math.sqrt(G),y:J}}function b(U,O){let W=Math.floor(U/v),Z=Math.floor(O/v),B=0,G=0;for(let J=-3;J<=3;J++)for(let Q=-3;Q<=3;Q++){let tt=_.get(M(W+J,Z+Q));if(tt)for(let mt of tt){let Pt=(mt.x-U)**2+(mt.z-O)**2+.01,xt=1/(Pt*Pt*Pt);B+=mt.y*xt,G+=xt}}return B/G}function E(U,O){let W=e(U,O),Z=S(U,O);return Z.d===1/0?W:(t&&Z.d>.75+Bn&&Z.d<2.1&&(Z.y=Hi(Z.y,b(U,O),Le(.75+Bn,1+Bn,Z.d))),Hi(Z.y-.02,W,Le((t?.82:.62)+Bn,2.1,Z.d)))}let C=new Map;r.beds.forEach((U,O)=>{let W=xn(U.pts,.15),Z=(J,Q)=>J.map((tt,mt)=>{let Pt=0;for(let xt=-Q;xt<=Q;xt++)Pt+=J[Math.max(0,Math.min(J.length-1,mt+xt))];return Pt/(Q*2+1)}),B=W.map(J=>{let Q=0;for(let tt of[-.5,-.25,0,.25,.5])Q+=E(J.x-J.dz*tt,J.z+J.dx*tt);return Q/5});if(U.cap){let J=U.cap*.15;for(let Q=1;Q<B.length;Q++)B[Q]=Math.min(B[Q],B[Q-1]+J);for(let Q=B.length-2;Q>=0;Q--)B[Q]=Math.min(B[Q],B[Q+1]+J)}let G=Z(Z(B,6),U.soft||1);U.line=W.map((J,Q)=>({x:J.x,z:J.z,dx:J.dx,dz:J.dz,y:Math.max(U.min||.07,G[Q]),line:O,flat:U.flat||.5}));for(let J of U.line){let Q=M(Math.floor(J.x/v),Math.floor(J.z/v));C.has(Q)||C.set(Q,[]),C.get(Q).push(J)}});for(let U of r.tunnels){let O=r.beds[U.bed].line;U.y=O[U.end?O.length-1:0].y}function T(U,O){let W=Math.floor(U/v),Z=Math.floor(O/v),B=new Map;for(let tt=-2;tt<=2;tt++)for(let mt=-2;mt<=2;mt++){let Pt=C.get(M(W+tt,Z+mt));if(Pt)for(let xt of Pt){let Vt=Math.max(0,Math.hypot(xt.x-U,xt.z-O)-xt.flat+.5),Gt=B.get(xt.line);(!Gt||Vt<Gt.d)&&B.set(xt.line,{d:Vt,y:xt.y})}}let G=1/0,J=0,Q=0;for(let tt of B.values()){let mt=1/(tt.d**4+.004);G=Math.min(G,tt.d),J+=tt.y*mt,Q+=mt}return{d:G,y:Q?J/Q:0}}let I=(U,O,W)=>({u:(O-U.x)*U.dx+(W-U.z)*U.dz,a:Math.abs((W-U.z)*U.dx-(O-U.x)*U.dz)});function P(U,O,W){for(let Z of r.tunnels){let{u:B,a:G}=I(Z,O,W),J=Math.max(0,G-Z.w/2);if(B<.3||B>Z.len||J>2.4)continue;let Q=Le(.34,.62,B-.6*J)*(1-Le(.25,2.4,J))*(1-Le(Z.len*.5,Z.len,B))*Le(.75+Bn,1.5,S(O,W).d);U=Math.max(U,Hi(U,Z.y+Z.h+.3+.55*Le(.5,2.4,B),Q))}return U}let z=[];function F(U,O){let W=O-He(U),Z=W>-.15&&W<1.2?Math.max(Y(U,O),.13-.27*Math.max(0,W)):Y(U,O),B=null,G=.45;for(let J of z){let Q=J.hx?Math.max(Math.abs(U-J.x)-J.hx,Math.abs(O-J.z)-J.hz):Math.max(Math.abs(U-J.x),Math.abs(O-J.z))-J.half;Q<G&&(G=Q,B=J)}return B?Hi(Z,Hi(B.y,Z,Le(.12,.45,G)),Le((t?.68:.58)+Bn,(t?.82:.72)+Bn,S(U,O,1).d)):Z}function Y(U,O){let W=E(U,O),Z=T(U,O);if(!(Z.d<1.5))return P(W,U,O);let B=S(U,O),G=1-Le(.55+Bn,.8+Bn,B.d),J=Math.max(Le(.5,1.5,Z.d),G);for(let Q of r.tunnels){let{u:tt,a:mt}=I(Q,U,O);tt>.34&&tt<Q.len&&mt<Q.w/2+2&&(J=Math.max(J,Le(.34,.7,tt)))}return P(Hi(Z.y-.01,W,J),U,O)}function $(U,O){let W=null,Z=1/0;for(let B of l){let G=(B.anchor.x-U)**2+(B.anchor.z-O)**2;G<Z&&(Z=G,W=B)}return{tile:W,d:Math.sqrt(Z)}}let X=l.map(U=>U.anchor.x),lt=l.map(U=>U.anchor.z),st={minX:Math.min(...X),maxX:Math.max(...X),minZ:Math.min(...lt),maxZ:Math.max(...lt)};return{def:i,tiles:l,byId:c,prev:o,tileY:x,slope:p,tangent:u,corners:a,street:!!t,scenery:s,net:r,fences:t&&t.fences||[],hills:t?uh.concat(t.hills):uh,edges:m,edgeMap:d,samples:y,nearestPath:S,height:F,nearestTile:$,bounds:st,flats:z,edge:(U,O)=>d.get(U+">"+O)||null,tilePos:U=>{let O=c.get(U);return{x:O.anchor.x,y:x.get(U),z:O.anchor.z}}}}function No(i,t=8){let e=[];for(let n=0;n<i.length-1;n++){let s=i[Math.max(0,n-1)],r=i[n],o=i[n+1],a=i[Math.min(i.length-1,n+2)];for(let l=0;l<t;l++){let c=l/t,h=f=>.5*(2*r[f]+(o[f]-s[f])*c+(2*s[f]-5*r[f]+4*o[f]-a[f])*c*c+(3*r[f]-s[f]-3*o[f]+a[f])*c*c*c);e.push([h(0),h(1)])}}return e.push(i[i.length-1]),e}var Ju={r304:No([[-14.8,10.2],[-14.2,6.9],[-12.6,3.05],[-10.95,.1],[-8.6,-1.7],[-8.15,-4.5],[-8.9,-7.1],[-8.2,-9],[-7.5,-12],[-6.35,-14.3],[-6.2,-19.5]]),wakamiya:[[4.95,He(4.95)-.62],[4.95,-.1]]},R2=[[-8.55,-18.36],[-9.6,-18.26],[-10.9,-17.9],[-12.6,-16.9],[-15.2,-14.4],[-16.2,-9.6],[-15.9,-5.2],[-15.6,-.6],[-14.4,2.4],[-14.3,5],[-15.7,6.05],[-17,6.75],[-18.2,6.95],[-19.2,7]],C2={r304:Ju.r304,wakamiya:Ju.wakamiya,monorail:R2,stationWest:[-14.3,5],kamakura:[-.3,3.2],temples:[[1.9,-14.9,.4,!0],[2.6,-10.2,-.3,!1]],schools:{nishi:[-14.3,-4.3,[.3,1.25]],tebiro:[-14.6,-7.6,[.2,-1.35]],kamakura:[-14.7,7,null],shichiri:[-8.4,5.2,[.1,-1.25]]}};function Qu(i,t=-19.2,e=9.6,n=.3){let s=[];for(let r=t;r<=e;r+=n)s.push([r,He(r)-i]);return s}var Ku=[-19.2,9.6],hh=.62,fh=1.32,I2=.95;function P2(i){let[t,e]=Ku,n=(p,g=t,y=e)=>{let v=Math.ceil((y-g)/.3),_=[];for(let M=0;M<=v;M++){let S=g+(y-g)*M/v;_.push([S,He(S)-p])}return _},s=(p,g)=>p.reduce((y,v)=>Math.abs(v[1]-g)<Math.abs(y[1]-g)?v:y),r=i.r304[0][0],o=i.plaza||[-6.25,-16.35];i.r304=[[r,He(r)-hh]].concat(i.r304.filter(p=>p[1]<He(p[0])-hh-.3&&p[1]>o[1]+.3),[o]);let a=No([s(i.r304,-11.2),[-6.3,-10.95],[-4.75,-10.7],[-3.95,-11.3],[-3.95,-12.5],[-4.7,-13.15],[-5.9,-13.2],s(i.r304,-13.2)]),l=n(hh),c=n(fh),h=No([[-16.6,-19.8],[-14.2,-19.45],[-10.5,-19.38],[-6.6,-19.38],[-2.4,-19.34],[.4,-19.3]]),f=No([[-.86,-2.3],[-1.02,-1],[-1.1,.3],[-1.1,2.2],[-1.1,4],[-1.1,5.6],[-1.2,7.2],[-1.62,8.75],[-2.4,9.85],[-3.35,He(-3.35)-fh-.12],[-4.1,He(-4.1)-fh]]),u=[{pts:i.r304,flat:.66},{pts:[i.wakamiya[0],[4.95,-.9]],flat:.62},{pts:a,flat:.62},{pts:n(I2),flat:.86,min:.2,soft:9},{pts:h,soft:6,flat:.62,cap:.14},{pts:f,soft:5,flat:.62,cap:.16}],m=(p,g,y)=>{let v=u[p].pts,_=g?v[v.length-1]:v[0],M=g?v[v.length-2]:v[1],S=Math.hypot(_[0]-M[0],_[1]-M[1]);return Object.assign({bed:p,end:g,x:_[0],z:_[1],dx:(_[0]-M[0])/S,dz:(_[1]-M[1])/S,holes:[[_,.25]]},y)},d=p=>[[p?l[l.length-1]:l[0],.36],[p?c[c.length-1]:c[0],.23]],x=[m(3,0,{w:1.86,h:.86,len:6,holes:d(0)}),m(3,1,{w:1.86,h:.86,len:6,holes:d(1)}),m(4,0,{w:1,h:.78,len:4}),m(4,1,{w:1,h:.78,len:4}),m(5,0,{w:.95,h:.74,len:3})];return{roads:[{pts:i.r304,w:.56,cut:[.75,.9]},{pts:i.wakamiya,w:.6,cut:[.75,0]},{pts:l,w:.62,cut:[0,0]},{pts:a,w:.46,cut:[.6,.6]}],rails:[c,h,f],coast:l,coastRail:c,main:h,kama:f,loop:a,plaza:o,beds:u,tunnels:x,coastX:Ku}}function xn(i,t){let e=[],n=0;for(let o=0;o<i.length-1;o++){let[a,l]=i[o],[c,h]=i[o+1],f=Math.hypot(c-a,h-l);f<1e-6||(e.push({x0:a,z0:l,dx:(c-a)/f,dz:(h-l)/f,l:f,start:n}),n+=f)}let s=[],r=0;for(let o=0;o<=n+1e-6;o+=t){for(;r<e.length-1&&o>e[r].start+e[r].l;)r++;let a=e[r],l=Math.min(a.l,o-a.start);s.push({x:a.x0+a.dx*l,z:a.z0+a.dz*l,dx:a.dx,dz:a.dz,s:o})}return s}var Gi={start:{fill:"#ffe489",ink:"#2c2a10",border:"#245d40"},goal:{fill:"#ffe489",ink:"#2c2a10",border:"#c23b26"},moneyPlus:{fill:"#f3bd35",ink:"#3a2a04"},moneyMinus:{fill:"#ee735a",ink:"#3a0c04",pill:"#7f1a0e"},pay:{fill:"#58bd80",ink:"#062d19",pill:"#0b4a2a"},job:{fill:"#64aee2",ink:"#05263f"},training:{fill:"#8cc7ec",ink:"#05263f"},card:{fill:"#f08fb0",ink:"#470d25"},talk:{fill:"#c3d0da",ink:"#1f2e3b"},chance:{fill:"#bda2ea",ink:"#2a1056"},fork:{fill:"#fff3c4",ink:"#173d26",border:"#1f6b3a"},house:{fill:"#d0a06a",ink:"#331d07",border:"#7a4a1c"},maintenance:{fill:"#dcb48a",ink:"#3a2109"},treasure:{fill:"#f09a2e",ink:"#3b1d00",border:"#8a4b06"},insurance:{fill:"#23827f",ink:"#ffffff",pill:"#0c3f3e"},accident:{fill:"#f08e74",ink:"#3a0c04",pill:"#7f1a0e"},stock:{fill:"#41609f",ink:"#ffffff",pill:"#1a2f5c"},family:{fill:"#ffe3d3",ink:"#5a1a2b",rim:"#e2738b",pill:"#b03a57"}};function br(i){return i.type==="money"?i.delta>=0?"moneyPlus":"moneyMinus":i.type}var L2={meet:"handshake",love:"heart",marry:"ring",kids:"family"},N2={meet:"\u51FA\u4F1A\u3044",love:"\u604B\u611B",marry:"\u7D50\u5A5A",kids:"\u5BB6\u65CF"},td=i=>(i.type==="family"?L2[i.step]:D2[i.type])||"star",D2={start:"station",goal:"flag",money:"coin",talk:"talk",pay:"pay",chance:"dice",job:"job",fork:"fork",house:"house",training:"study",maintenance:"wrench",card:"card",treasure:"chest",insurance:"shield",accident:"alert",stock:"stock",family:"family"},rl={fmt:i=>i+"\u4E07",signed:i=>(i>0?"+":"\u2212")+Math.abs(i)+"\u4E07"},cl=i=>i&&i.currency==="USD"?$u.default.usd:rl;function ed(i,t=rl){switch(i.type){case"money":return t.signed(i.delta);case"pay":return"\u7D66\u6599";case"chance":return t===rl?"+"+i.win+"\uFF0F\u2212"+Math.abs(i.lose):t.signed(i.win)+" / "+t.signed(-Math.abs(i.lose));case"training":return i.salaryBonus?t.signed(-i.cost)+" \u7D66\u6599+"+(t===rl?i.salaryBonus:t.fmt(i.salaryBonus)):"\u7814\u4FEE";case"maintenance":return"\u7DAD\u6301\u8CBB";case"card":return"\u30AB\u30FC\u30C9";case"talk":return"\u30C8\u30FC\u30AF";case"job":case"fork":case"house":return"STOP";case"goal":return"GOAL";case"start":return"START";case"treasure":return"\u304A\u5B9D";case"insurance":return"\u4FDD\u967A";case"accident":return"\u5099\u3048\u78BA\u8A8D";case"stock":return"\u682A\u53D6\u5F15";case"family":return N2[i.step]}return""}var mh={west:"#1f8a80",tebiro:"#3b73b0",ofuna:"#7660ad",kitakamakura:"#a8693f",yama:"#4d8f4f",coastwest:"#c4664a",shichiri:"#25809a",central:"#946238"},gh={west:"#8cc35a",tebiro:"#74b552",ofuna:"#7fb257",kitakamakura:"#a7ad57",yama:"#86c05a",coastwest:"#80b955",shichiri:"#86bc58",central:"#a3ab5a"};var Ln=i=>new kt(i),U2=Ln("#9c7a3c"),F2=Ln("#6da055"),O2=Ln("#f0dfae"),B2=Ln("#d8c48a"),z2=Ln("#c9c6bb"),id={x0:-30,x1:20,z0:-32,z1:26};function sd(i,t={}){let{x0:e,x1:n,z0:s,z1:r}=id,o=t.step||.3,a=Math.ceil((n-e)/o),l=[];for(let Z=s;Z<r+.01;)l.push(Z),Z+=Z>7.8&&Z<12?o/2:o;let c=l.length-1,h=a+1,f=(Z,B)=>(He(Z)-10.2)*Math.exp(-(((B-10.2)/2.8)**2)),u=Object.keys(gh),m=Object.fromEntries(u.map(Z=>[Z,Ln(gh[Z])])),d=t.urban||[],x=new kt,p=Ln("#86b85c"),g=(Z,B)=>{let G=0,J=0,Q=0,tt=0,mt=0,Pt=0;for(let xt of i.tiles){let Vt=(xt.anchor.x-Z)**2+(xt.anchor.z-B)**2;if(Vt>80)continue;let Gt=Math.exp(-Vt/9),at=Math.exp(-Vt/12),yt=m[xt.zone];G+=yt.r*Gt,J+=yt.g*Gt,Q+=yt.b*Gt,tt+=Gt,Pt+=at,(xt.zone==="kitakamakura"||xt.zone==="central")&&(mt+=at)}return tt<.001?x.copy(p):(x.setRGB(G/tt,J/tt,Q/tt),tt<.6&&x.lerp(p,1-tt/.6)),Pt>.001?mt/Pt:0},y=new Float32Array(h*(c+1)*3),v=new Float32Array(y.length),_=[];for(let Z=0;Z<=c;Z++)for(let B=0;B<=a;B++){let G=(Z*h+B)*3,J=e+B*o,Q=l[Z]+f(J,l[Z]);y[G]=J,y[G+1]=i.height(J,Q),y[G+2]=Q}for(let Z=0;Z<c;Z++)for(let B=0;B<a;B++){let G=Z*h+B,J=G+1,Q=G+h,tt=Q+1;_.push(G,Q,J,J,Q,tt)}let M=new ye;M.setAttribute("position",new Oe(y,3)),M.setIndex(_),M.computeVertexNormals();let S=M.attributes.normal,b=new kt,E=new kt,C=new kt,T=Ln("#e6d6a4"),I=Ln("#4f9fae"),P=Ln("#f6e9c4"),z=Ln("#6f9e4a"),F=Ln("#a7cf78"),Y=Ln("#c3ab84"),$=Ln("#8d7b62"),X=Ln("#8a8f55");for(let Z=0;Z<=c;Z++)for(let B=0;B<=a;B++){let G=(Z*h+B)*3,J=y[G],Q=y[G+1],tt=y[G+2],mt=S.getY(G/3),Pt=tt-He(J),xt=nd(J*.9,tt*.9),Vt=nd(J*3.1+7,tt*3.1-3),Gt=g(J,tt);b.copy(x).lerp(z,xt*.35).offsetHSL(0,-.03,(Vt-.5)*.045),E.copy(F2).lerp(U2,Gt*.24),b.lerp(E,Le(.9,2.4,Q)*.8),mt<.86&&b.lerp(X,Le(.86,.6,mt)*.3);for(let yt of d){let bt=Math.hypot(J-yt[0],tt-yt[1]);bt<yt[2]&&b.lerp(z2,Le(yt[2],yt[2]*.55,bt)*.8)}let at=Pt<-1?i.nearestPath(J,tt,1).d:9;if(at<1&&b.lerp(F,Le(1,.6,at)*.35),Pt>-1.7){let yt=Le(-1.15,-.85,Pt+(Vt-.5)*.25),bt=Le(.34,.62,Q)*Le(.95,.72,mt);C.copy(O2).lerp(P,Vt*.6),C.lerp(B2,Le(.14,.44,Pt+(xt-.5)*.08)*.75),Pt>.44&&C.lerp(T,.5).lerp(I,Le(.55,3.2,Pt)),b.lerp(C,yt*(1-Le(.4,.62,Q))),bt>0&&(C.copy(Y).lerp($,.5+.5*Math.sin(Q*26+xt*3)),b.lerp(C,bt*Le(-1.5,-.9,Pt)))}v[G]=b.r,v[G+1]=b.g,v[G+2]=b.b}let lt=new De({vertexColors:!0,roughness:.95,metalness:0});lt.onBeforeCompile=Z=>{Z.vertexShader=Z.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vLand;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLand = position.xz;`),Z.fragmentShader=Z.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vLand;`+rd).replace("#include <color_fragment>",`#include <color_fragment>
      float lw = max(fwidth(vLand.x), fwidth(vLand.y)), g1 = kNoise(vLand * 5.0), g2 = kNoise(vLand * vec2(17.0, 21.0) + 5.0);
      diffuseColor.rgb *= 1.0 + (g1 - 0.5) * 0.1 * (1.0 - smoothstep(0.03, 0.12, lw)) + (g2 - 0.5) * 0.11 * (1.0 - smoothstep(0.008, 0.03, lw));`)};let st=M.attributes.position,U=new Oe(v,3),O=new Ne,W=28;O.name="terrain";for(let Z=0;Z<c;Z+=W)for(let B=0;B<a;B+=W){let G=[],J=new Fn,Q=new H;for(let Pt=Z;Pt<Math.min(c,Z+W);Pt++)for(let xt=B;xt<Math.min(a,B+W);xt++){let Vt=(Pt*a+xt)*6;for(let Gt=0;Gt<6;Gt++)G.push(_[Vt+Gt]);J.expandByPoint(Q.fromArray(y,_[Vt]*3)),J.expandByPoint(Q.fromArray(y,_[Vt+5]*3))}let tt=new ye;tt.setAttribute("position",st),tt.setAttribute("normal",S),tt.setAttribute("color",U),tt.setIndex(G),tt.boundingSphere=J.getBoundingSphere(new di);let mt=new te(tt,lt);mt.receiveShadow=!0,O.add(mt)}return O.userData.shade=Z=>{let B=new Float32Array(h*(c+1)).fill(1);for(let[G,J,Q,tt]of Z){let mt=Q+.34,Pt=J-f(G,J),xt=Math.max(0,Math.floor((G-mt-e)/o)),Vt=Math.min(a,Math.ceil((G+mt-e)/o)),Gt=l.findIndex(at=>at>Pt-mt-.6);if(!(Gt<0))for(let at=Math.max(0,Gt-1);at<=c&&l[at]<Pt+mt+.6;at++)for(let yt=xt;yt<=Vt;yt++){let bt=at*h+yt,Ot=Math.hypot(y[bt*3]-G,y[bt*3+2]-J);Ot<mt&&(B[bt]=Math.min(B[bt],1-tt*(1-Le(Q*.55,mt,Ot))))}}for(let G=0;G<B.length;G++)if(B[G]<1){let J=B[G];v[G*3]*=J,v[G*3+1]*=J*.4+.6*Math.sqrt(J),v[G*3+2]*=J}U.needsUpdate=!0},O}var rd=`
float kHash(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.13); }
float kNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(kHash(i), kHash(i + vec2(1.0, 0.0)), f.x), mix(kHash(i + vec2(0.0, 1.0)), kHash(i + vec2(1.0, 1.0)), f.x), f.y); }`;function ll(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function nd(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=ll(e,n),c=ll(e+1,n),h=ll(e,n+1),f=ll(e+1,n+1);return l+(c-l)*o+(h-l)*a+(l-c-h+f)*o*a}var H2=.48;function od(){let{x0:i,x1:t}=id,e=t-i+40,n=34,s=new ni(e,n,120,60).rotateX(-Math.PI/2),r=s.attributes.position;s.translate((i+t)/2,0,n/2);for(let c=0;c<r.count;c++){let h=r.getX(c),f=r.getZ(c)/n,u=-.5+(n+.5)*f*f;r.setZ(c,He(Math.max(i-4,Math.min(t+4,h)))+u)}let o=new De({color:16777215,transparent:!0,roughness:.4,metalness:0,depthWrite:!1}),a={value:0};o.onBeforeCompile=c=>{c.uniforms.uT=a;let h="float coast(float x) { return 10.2 + 0.06 * (x + 14.0) + 1.25 * exp(-pow((x + 3.5) / 1.3, 2.0)) + "+H2+"; }";c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;
varying vec2 vSea;
`+h).replace("#include <begin_vertex>",`#include <begin_vertex>
        vSea = position.xz;
        float calm = smoothstep(0.2, 3.0, position.z - coast(position.x));
        transformed.y += calm * (0.03 * sin(position.x * 0.8 + uT * 0.8) + 0.024 * sin(position.z * 1.1 - uT * 0.7 + position.x * 0.3));`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT;
varying vec2 vSea;
`+h+rd).replace("#include <color_fragment>",`#include <color_fragment>
        float s = vSea.y - coast(vSea.x), px = max(fwidth(vSea.x), fwidth(vSea.y));
        float bed = kNoise(vSea * 0.55 + 3.0) * 0.6 + kNoise(vSea * 1.4) * 0.4;
        vec3 sea = mix(vec3(0.42, 0.80, 0.76), vec3(0.10, 0.52, 0.64), smoothstep(0.0, 2.4, s + (bed - 0.5) * 1.1));
        sea = mix(sea, vec3(0.025, 0.21, 0.42), smoothstep(1.8, 9.0, s + (bed - 0.5) * 2.4));
        sea *= 0.93 + 0.14 * kNoise(vSea * vec2(0.32, 0.9) + vec2(uT * 0.05, -uT * 0.07));
        float a = mix(0.18, 0.95, smoothstep(-0.05, 1.3, s));
        // \u6D45\u3044\u6240\u306E\u5E95\u3067\u3086\u308C\u308B\u5149\u306E\u7DB2
        vec2 cp = vSea * 3.4 + vec2(kNoise(vSea * 2.0 + uT * 0.22), kNoise(vSea * 2.0 - uT * 0.19)) * 1.6;
        float net = pow(1.0 - abs(kNoise(cp) * 2.0 - 1.0), 7.0); sea += 0.16 * net * (1.0 - smoothstep(0.4, 1.9, s)) * smoothstep(0.02, 0.3, s) * (1.0 - smoothstep(0.02, 0.07, px));
        // \u5CB8\u3078\u5BC4\u305B\u308B\u767D\u3044\u6CE2\uFF083\u672C\uFF09
        float foam = 0.0, lx = vSea.x;
        for (int i = 0; i < 3; i++) {
          float fi = float(i), p = fract(uT * 0.062 + fi / 3.0 + 0.16 * sin(lx * 0.21 + fi * 2.1) + 0.05 * sin(lx * 0.83 + fi)), go = 1.0 - pow(1.0 - p, 1.5);
          float line = mix(1.9, 0.0, go) + (kNoise(vec2(lx * 1.7 + fi * 9.0, uT * 0.12)) - 0.5) * 0.3 + (kNoise(vec2(lx * 6.0, fi * 5.0 + uT * 0.3)) - 0.5) * 0.09;
          float q = s - line, wide = mix(0.018, 0.05, p) + px * 0.7, live = smoothstep(0.12, 0.42, p) * (1.0 - smoothstep(0.86, 1.0, p));
          float part = smoothstep(0.3, 0.62, kNoise(vec2(lx * 0.75 + fi * 13.0, floor(uT * 0.062 + fi / 3.0) * 7.0)));
          float lace = smoothstep(0.5, 0.75, kNoise(vSea * vec2(9.0, 13.0) + vec2(0.0, uT * 0.4))) * smoothstep(0.3, 0.0, q) * step(0.0, q) * 0.55;
          foam = max(foam, live * mix(0.35, 1.0, part) * max(1.0 - smoothstep(wide * 0.4, wide, abs(q)), lace));
        }
        // \u6C34\u304E\u308F\u306E\u8584\u3044\u6CE1
        float edge = s - 0.045 * sin(uT * 0.7 + lx * 0.6) - (kNoise(vec2(lx * 5.0, uT * 0.25)) - 0.5) * 0.09;
        foam = max(foam, 0.75 * (1.0 - smoothstep(0.012, 0.05 + px, abs(edge)))); a *= smoothstep(-0.05, 0.02, edge);
        // \u6C96\u306E\u5C0F\u3055\u306A\u6CE2\u304C\u3057\u3089
        float cap = kNoise(vSea * vec2(1.5, 4.6) + vec2(uT * 0.12, uT * 0.3)) * kNoise(vSea * vec2(0.5, 0.8) - uT * 0.04);
        foam = max(foam, 0.2 * smoothstep(0.6, 0.72, cap) * smoothstep(2.5, 5.0, s) * (1.0 - smoothstep(0.04, 0.16, px)));
        diffuseColor.rgb = mix(sea, vec3(0.97, 0.99, 1.0), clamp(foam, 0.0, 1.0)); diffuseColor.a = max(a, foam * 0.92);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        { float f1 = 1.0 - smoothstep(0.05, 0.22, px), f2 = 1.0 - smoothstep(0.012, 0.05, px); vec2 e = vec2(0.03, 0.0), w1 = vSea * vec2(2.2, 3.4) + vec2(uT * 0.22, uT * 0.36), w2 = vSea * vec2(8.0, 11.0) - vec2(uT * 0.5, -uT * 0.42);
          float h0 = kNoise(w1), k0 = kNoise(w2); vec2 g = vec2(kNoise(w1 + e.xy * 4.0) - h0, kNoise(w1 + e.yx * 4.0) - h0) * 0.42 * f1 + vec2(kNoise(w2 + e.xy * 5.0) - k0, kNoise(w2 + e.yx * 5.0) - k0) * 0.2 * f2;
          normal = normalize(normal + (viewMatrix * vec4(-g.x, 0.0, -g.y, 0.0)).xyz * smoothstep(0.0, 1.0, s)); }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.9, clamp(foam, 0.0, 1.0));`).replace("#include <opaque_fragment>",`float fres = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 4.0); outgoingLight = mix(outgoingLight, vec3(0.62, 0.83, 0.93), fres * 0.45 * (1.0 - foam));
        #include <opaque_fragment>`)};let l=new te(s,o);return l.name="sea",l.receiveShadow=!0,l.frustumCulled=!1,l.userData.update=c=>{a.value=c%2e3},l}var oi={size:.95,title:.181,amount:.188,icon:.222,line:1.05,pillH:.21,pillPad:.056},vr=304,Rs=vr/oi.size,G2='"M PLUS Rounded 1c"',V2='"Hiragino Maru Gothic ProN", "Hiragino Sans", "Yu Gothic", "Meiryo", "Noto Sans JP", sans-serif',fl=(i,t)=>`${t} ${(i*Rs).toFixed(1)}px ${G2}, ${V2}`,ad={\u5730\u57DF\u30D5\u30EA\u30FC\u30DE\u30FC\u30B1\u30C3\u30C8:["\u5730\u57DF\u306E","\u30D5\u30EA\u30DE"],\u5C06\u6765\u306E\u4ED5\u4E8B\u3092\u6C7A\u3081\u308B:["\u4ED5\u4E8B\u3092","\u6C7A\u3081\u308B"],\u5C06\u6765\u306E\u4ED5\u4E8B\u3092\u9078\u3076:["\u4ED5\u4E8B\u3092","\u9078\u3076"],\u3061\u3087\u3063\u3068\u3057\u305F\u8D08\u308A\u7269:["\u3061\u3087\u3063\u3068","\u3057\u305F\u8D08\u308A\u7269"],\u6D77\u8FBA\u306E\u30EF\u30FC\u30AF\u30B7\u30E7\u30C3\u30D7:["\u6D77\u8FBA\u306E","\u30EF\u30FC\u30AF","\u30B7\u30E7\u30C3\u30D7"],\u6280\u80FD\u3092\u78E8\u304F:["\u6280\u80FD\u3092","\u78E8\u304F"],\u307E\u3061\u3092\u6B69\u304F:["\u307E\u3061\u3092","\u6B69\u304F"],\u751F\u6D3B\u9053\u5177\u306E\u6545\u969C:["\u751F\u6D3B\u9053\u5177","\u306E\u6545\u969C"],\u65B0\u3057\u3044\u6280\u80FD:["\u65B0\u3057\u3044","\u6280\u80FD"],\u99C5\u5468\u8FBA\u3067\u8CB7\u3044\u7269:["\u99C5\u5468\u8FBA\u3067","\u8CB7\u3044\u7269"],\u5730\u57DF\u30B5\u30FC\u30D3\u30B9:["\u5730\u57DF","\u30B5\u30FC\u30D3\u30B9"],\u897F\u938C\u5009\u99C5\u304B\u3089\u51FA\u767A:["\u897F\u938C\u5009\u99C5","\u304B\u3089\u51FA\u767A"],\u4E18\u3092\u4E0B\u308B\u7D66\u6599\u65E5:["\u4E18\u3092\u4E0B\u308B","\u7D66\u6599\u65E5"],\u5730\u57DF\u30B3\u30FC\u30B9\u5408\u6D41:["\u5730\u57DF\u30B3\u30FC\u30B9","\u5408\u6D41"],\u4E8C\u5EA6\u76EE\u306E\u4F4F\u307E\u3044\u70B9\u691C:["\u4E8C\u5EA6\u76EE\u306E","\u4F4F\u307E\u3044\u70B9\u691C"],\u307E\u3061\u3065\u304F\u308A\u682A:["\u307E\u3061","\u3065\u304F\u308A\u682A"],\u682A\u306E\u8FFD\u52A0\u53D6\u5F15:["\u682A\u306E","\u8FFD\u52A0\u53D6\u5F15"],\u8ECA\u306E\u30C8\u30E9\u30D6\u30EB:["\u8ECA\u306E","\u30C8\u30E9\u30D6\u30EB"],\u4F4F\u307E\u3044\u306E\u5099\u3048:["\u4F4F\u307E\u3044\u306E","\u5099\u3048"],\u3082\u3057\u3082\u306E\u5099\u3048:["\u3082\u3057\u3082\u306E","\u5099\u3048"],\u65B0\u3057\u3044\u51FA\u4F1A\u3044:["\u65B0\u3057\u3044","\u51FA\u4F1A\u3044"],\u3075\u305F\u308A\u306E\u6642\u9593:["\u3075\u305F\u308A\u306E","\u6642\u9593"],\u4EBA\u751F\u306E\u7D04\u675F:["\u4EBA\u751F\u306E","\u7D04\u675F"],\u5BB6\u65CF\u306E\u6642\u9593:["\u5BB6\u65CF\u306E","\u6642\u9593"]},k2="\u30FC\u3063\u3083\u3085\u3087\u30C3\u30E3\u30E5\u30E7\u3001\u3002\uFF09\u300D";function ld(i){if(ad[i])return ad[i];if(i.length<=5&&!/[のをに].{2,}$/.test(i.slice(1)))return[i];let t=null;for(let e=1;e<i.length;e++){let n=i.slice(0,e),s=i.slice(e);if(k2.includes(s[0]))continue;let o=(Math.max(0,n.length-5)+Math.max(0,s.length-5))*20+Math.abs(n.length-s.length)+(/[のをにとへ・]$/.test(n)?0:/^[のをに]/.test(s)?3:6)+(s.length<2?6:0);(!t||o<t.cost)&&(t={cost:o,l:[n,s]})}return t?t.l:[i]}var hd=(i,t=cl(null))=>i.type==="training"?i.cost?t.signed(-i.cost):"\u7814\u4FEE":ed(i,t);function W2(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}var cd=i=>i.stop?"#b62f22":i.type==="money"?i.delta>=0?"#14693a":"#b0301c":i.type==="pay"?"#14693a":"#3b4650";function X2(i,t,e,n,s){let r=n.event,o=Gi[br(r)]||Gi.moneyPlus,a=vr,l=t+a/2,c=hd(r,s),h=r.type==="chance"&&c.includes(" / ")?c.split(" / "):null,f=ld(r.title),u=oi.title*oi.line*Rs*(f.length>2||h?.95:1),m=f.length*u,d=oi.pillH*Rs*(h?.93:1),x=oi.icon*Rs*(h?.76:1),p=f.length>2||h?.006*Rs:.026*Rs,g=x+m+(h?d*2+p:d)+p*2,y=e+(a-g)/2;i.textBaseline="middle",i.fillStyle=o.ink,typeof window!="undefined"&&window.JGIcons&&window.JGIcons.draw(i,td(r),l,y+x/2,x,o.ink),y+=x+p,i.textAlign="center",i.font=fl(oi.title,800);let v=0;for(let[b,E]of f.entries())i.fillText(E,l,y+u*(b+.5)+1),v=Math.max(v,i.measureText(E).width-a);y+=m+p;let _=oi.pillPad*2*Rs,M=(b,E,C)=>{i.font=fl(oi.amount,800);let T=i.measureText(b).width;return T+_>a*.96&&(i.font=fl(oi.amount*(a*.96-_)/T,800),T=i.measureText(b).width),i.fillStyle=E,W2(i,l-(T+_)/2,C,T+_,d,d*.3),i.fill(),i.fillStyle="#fff",i.fillText(b,l,C+d/2+2),T+_},S=h?Math.max(M(h[0],"#14693a",y),M(h[1],"#b0301c",y+d+p)):M(c,r.stop?cd(r):o.pill||cd(r),y);return Math.max(v,S-a)}var q2=Math.PI/4+.2,hl=i=>{for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i};function fd(i,t,e){let n=i.length,s=Math.ceil(Math.sqrt(n)),r=Math.ceil(n/s),o=document.createElement("canvas");o.width=s*vr,o.height=r*vr;let a=o.getContext("2d"),l={overflow:[],webfont:!1,count:n},c=()=>{a.clearRect(0,0,o.width,o.height),l.overflow=[],i.forEach((M,S)=>{X2(a,S%s*vr,Math.floor(S/s)*vr,M.tile,e)>0&&l.overflow.push(M.tile.id)})};c();let h=new is(o);h.colorSpace=Mn,h.anisotropy=t?t.capabilities.getMaxAnisotropy():4,h.premultiplyAlpha=!0;let f=!0;if(document.fonts&&document.fonts.load){let M=[...new Set(i.map(S=>S.tile.event.title+ld(S.tile.event.title).join("")+hd(S.tile.event,e)).join(""))].join("");document.fonts.load(fl(oi.title,800),M).then(S=>{f&&S.length&&(l.webfont=!0,c(),h.needsUpdate=!0)}).catch(()=>{})}let u=new Float32Array(n*12),m=new Float32Array(n*12),d=new Float32Array(n*8),x=[],p=i.map((M,S)=>{let b=Math.cos(Math.atan(M.slope||0)),E=Math.sin(Math.atan(M.slope||0)),C=S%s/s,T=1-Math.floor(S/s)/r,I=1/s,P=1/r;d.set([C,T-P,C+I,T-P,C+I,T,C,T],S*8),x.push(S*4,S*4+1,S*4+2,S*4,S*4+2,S*4+3);let z=[-M.fwd.x*E,b,-M.fwd.z*E];for(let F=0;F<4;F++)m.set(z,S*12+F*3);return{s:M,F:[M.fwd.x*b,E,M.fwd.z*b],R:[-M.fwd.z,0,M.fwd.x],yaw:Math.atan2(M.fwd.x,M.fwd.z),k:0,a:null}}),g=(M,S)=>{let b=oi.size/2,E=Math.cos(M.a),C=Math.sin(M.a),{F:T,R:I,s:P}=M;[[-b,-b],[b,-b],[b,b],[-b,b]].forEach(([z,F],Y)=>{let $=z*E+F*C,X=F*E-z*C,lt=S*12+Y*3;u[lt]=P.pos.x+I[0]*$+T[0]*X,u[lt+1]=P.pos.y+I[1]*$+T[1]*X,u[lt+2]=P.pos.z+I[2]*$+T[2]*X})},y=new ye;y.setAttribute("position",new Oe(u,3)),y.setAttribute("normal",new Oe(m,3)),y.setAttribute("uv",new Oe(d,2)),y.setIndex(x);let v=new te(y,new De({map:h,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));v.name="tile-labels",v.receiveShadow=!0,v.frustumCulled=!1,v.renderOrder=2;let _=performance.now();return{mesh:v,info:l,marks:p,dispose(){f=!1},orient(M,S){let b=Math.atan2(M,S),E=performance.now(),C=Math.min(.1,(E-_)/1e3);_=E;let T=!1;p.forEach((I,P)=>{let z=hl(I.yaw-b),F;I.s.free?F=z:((I.a==null||Math.abs(hl(z-I.k*Math.PI/2))>q2)&&(I.k=Math.round(z/(Math.PI/2))),F=I.k*Math.PI/2);let Y=I.a==null?0:hl(F-I.a),$=I.a==null||I.s.free||Math.abs(Y)<.002?F:I.a+Y*(1-Math.exp(-9*C));(I.a==null||Math.abs(hl($-I.a))>1e-4)&&(I.a=$,g(I,P),T=!0)}),T&&(y.attributes.position.needsUpdate=!0)}}}var Y2=As+.18,Z2=As/2+.012,ud=.03,Mr=.12,Cs=.016,dd=.034,pd=-dh-.02,J2=As*.74,Do=class{constructor(){this.pos=[],this.col=[],this.idx=[]}add(t,e,n,s){return this.pos.push(t,e,n),s&&this.col.push(s.r,s.g,s.b),this.pos.length/3-1}geometry(){let t=new ye;return t.setAttribute("position",new Kt(this.pos,3)),this.col.length&&t.setAttribute("color",new Kt(this.col,3)),t.setIndex(this.idx),t.computeVertexNormals(),t}};function K2(i,t,e,n,s){let r=n.length,o=i.pos.length/3;for(let a=0;a<=e;a++)for(let[l,c]of n){let h=t.atF(a/e,l);i.add(h.x,s(h)+c,h.z)}for(let a=0;a<e;a++)for(let l=0;l<r-1;l++){let c=o+a*r+l,h=c+1,f=c+r,u=f+1;i.idx.push(c,h,f,h,u,f)}}function xh(i,t,e){let n=t.map(r=>r.pts.map(o=>i.add(o[0],o[1],o[2],r.c))),s=n[0].length;for(let r=0;r+1<n.length;r++)if(!t[r+1].seam)for(let o=0;o<s;o++){let a=(o+1)%s,l=n[r][o],c=n[r][a],h=n[r+1][o],f=n[r+1][a];i.idx.push(l,h,c,c,h,f)}e(n[n.length-1],s)}var ul=(i,t,e=1)=>{let n=new kt(i),s={};return n.getHSL(s),n.setHSL(s.h,Math.min(1,s.s*e),Math.max(0,Math.min(1,s.l+t)))};function md(i,t){let e=new Ne;e.name="ribbon";let n=new Map;for(let d of i.tiles){let x=i.prev.get(d.id).length,p=d.next.length,g=i.street||d.event.stop||!x||!p;(x!==1||p!==1||d.event.stop)&&n.set(d.id,g?J2:As*.62)}let s=d=>Gi[br(d.event)]||Gi.moneyPlus,r=new Do,o=Y2/2,a=[[-o-.03,-on-.05],[-o-.012,-.035],[-o,-.01],[-o+.02,0],[0,0],[o-.02,0],[o,-.01],[o+.012,-.035],[o+.03,-on-.05]];for(let d of i.edges){let x=[d.from,d.to].filter(p=>n.has(p)).map(p=>[i.tilePos(p),n.get(p)]);K2(r,d,Math.max(16,Math.ceil(d.arc/.045)),a,p=>{let g=p.y;for(let[y,v]of x){let _=Math.max(0,Math.min(1,(Math.hypot(p.x-y.x,p.z-y.z)-v-.1)/.45));g>y.y-.012&&(g=y.y-.012+(g-y.y+.012)*_)}return g+ph})}let l=(d,x,p,g=56)=>Array.from({length:g},(y,v)=>{let _=v/g*Math.PI*2;return[d.x+Math.cos(_)*x,p,d.z+Math.sin(_)*x]}),c=d=>(x,p)=>{for(let g=1;g<p-1;g++)d.idx.push(x[0],x[g+1],x[g])};for(let[d,x]of n){let p=i.tilePos(d),g=x+(i.street?.12:.09),y=p.y+ph;xh(r,[[g+.03,-on-.05],[g+.012,-.035],[g,-.01],[g-.02,.001]].map(([v,_])=>({pts:l(p,v,y+_)})),c(r))}let h=new Do,f=[];for(let d of i.tiles){let x=i.tilePos(d.id),p=s(d),g=ul(p.fill,-.02,1.16),y=ul(p.fill,-.2),v=ul(p.fill,-.07),_=p.rim?new kt(p.rim):ul(p.fill,-.1);if(n.has(d.id)){let G=n.get(d.id),J=x.y+on,Q=p.border?new kt(p.border):null,tt=[{pts:l(x,G,J+pd),c:y},{pts:l(x,G,J-Cs*.8),c:y},{pts:l(x,G-Cs,J),c:v},{pts:l(x,G-Cs,J),c:Q||_,seam:!0}],mt=Q?.066:Cs+dd;tt.push({pts:l(x,G-mt,J),c:Q||_},{pts:l(x,G-mt,J),c:g,seam:!0}),xh(h,tt,c(h)),f.push({tile:d,pos:{x:x.x,y:J+.004,z:x.z},fwd:i.tangent.get(d.id),slope:0,free:!0});continue}let M=i.edge(i.prev.get(d.id)[0],d.id),S=i.edge(d.id,d.next[0]),b=n.get(M.from),E=n.get(S.to),C=b?Math.min(.85*M.arc,b+.045):M.arc/2+ud,T=E?Math.max(.15*S.arc,S.arc-E-.045):S.arc/2-ud,I=M.arc-C,P=I+T,z=i.slope.get(d.id),F=(G,J)=>{let Q=G<=I?M.atF((C+G)/M.arc,J):S.atF((G-I)/S.arc,J);return i.street&&(Q.y=x.y+z*(G-I)),Q},Y=[];for(let G=0;G<=7;G++)Y.push(Mr*(1-Math.cos(G/7*Math.PI/2)));let $=Math.max(6,Math.ceil((P-Mr*2)/.05));for(let G=1;G<$;G++)Y.push(Mr+(P-Mr*2)*G/$);for(let G=7;G>=0;G--)Y.push(P-Mr*(1-Math.cos(G/7*Math.PI/2)));let X=(G,J)=>{let Q=Mr-G,tt=mt=>Y.map(Pt=>{let xt=G+(P-G*2)*(Pt/P),Vt=Math.min(xt-G,P-G-xt),Gt=Vt<Q?Q-Math.sqrt(Math.max(0,Q*Q-(Q-Vt)**2)):0,at=F(xt,mt*(Z2-G-Gt));return[at.x,at.y+on+J,at.z]});return tt(-1).concat(tt(1).reverse())},lt=X(Cs,0),st=X(Cs+dd,0);xh(h,[{pts:X(0,pd),c:y},{pts:X(0,-Cs*.8),c:y},{pts:lt,c:v},{pts:lt,c:_,seam:!0},{pts:st,c:_},{pts:st,c:g,seam:!0}],(G,J)=>{for(let Q=0;Q<J/2-1;Q++){let tt=G[Q],mt=G[Q+1],Pt=G[J-1-Q],xt=G[J-2-Q];h.idx.push(tt,Pt,mt,Pt,xt,mt)}});let U=i.corners.get(d.id),O=F(P/2,0),W=P/2<=I?M.dirF((C+P/2)/M.arc):S.dirF((P/2-I)/S.arc);U&&(O.x=U.V.x+U.inward.x*.07,O.z=U.V.z+U.inward.z*.07,O.y=x.y);let Z=U?{x:Math.round(M.dirF(.5).x*1e6)/1e6,z:M.dirF(.5).z}:W,B=i.street?z:(F(P/2+.2,0).y-F(P/2-.2,0).y)/.4;f.push({tile:d,pos:{x:O.x,y:O.y+on+.004,z:O.z},fwd:Z,slope:B,free:!1})}let u=(d,x)=>{let p=new te(d.geometry(),x);return p.receiveShadow=!0,p.castShadow=!0,e.add(p),p};if(u(r,new De({color:14863260,roughness:.9})).name="under",u(h,new De({vertexColors:!0,roughness:.7})).name="plates",i.fences.length){let d=new Do,x=[[-.013,.1],[-.013,.13],[.013,.13],[.013,.1],[-.013,.1]],p=[...n].map(([y,v])=>[i.tilePos(y),v+.17]);for(let[y,v]of i.fences)for(let _=0;_+1<y.length;_++){let M=i.edge(y[_],y[_+1]),S=v*(o+.07),b=C=>{let T=M.atF(C,S);return p.every(([I,P])=>Math.hypot(T.x-I.x,T.z-I.z)>P)},E=Math.ceil(M.arc/.06);for(let C=0;C<E;C++)if(!(!b(C/E)||!b((C+1)/E))){for(let T of[0,-.055]){let I=d.pos.length/3;for(let P of[C/E,(C+1)/E])for(let[z,F]of x){let Y=M.atF(P,S+z);d.add(Y.x,Y.y+F+T+on-.05,Y.z)}for(let P=0;P<4;P++)d.idx.push(I+P,I+P+1,I+P+5,I+P+1,I+P+6,I+P+5)}if(C%5===0){let T=M.atF(C/E,S),I=.022,P=d.pos.length/3;for(let z of[-.12,on+.105])for(let[F,Y]of[[-I,-I],[I,-I],[I,I],[-I,I]])d.add(T.x+F,T.y+z,T.z+Y);for(let z=0;z<4;z++){let F=(z+1)%4;d.idx.push(P+z,P+z+4,P+F,P+F,P+z+4,P+F+4)}d.idx.push(P+4,P+6,P+5,P+4,P+7,P+6)}}}let g=u(d,new De({color:12160867,roughness:.9,flatShading:!0}));g.name="fence",g.castShadow=!0}let m=fd(f,t,cl(i.def));return e.add(m.mesh),{group:e,spots:f,labels:m,orient:m.orient,dispose:m.dispose}}var Uo=new H;function Jn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Uo.copy(t),Uo[n]=0,Uo.normalize();let c=.5*o/(o+a),h=1-Uo.angleTo(i)/l;return Math.sign(Uo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var dl=class i extends xe{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new H,c=new H,h=new H(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,m=this.attributes.uv.array,d=f.length/6,x=new H,p=.5/o;for(let g=0,y=0;g<f.length;g+=3,y+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*r,f[g+1]=h.y*Math.sign(l.y)+c.y*r,f[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/d)){case 0:x.set(1,0,0),m[y+0]=Jn(x,c,"z","y",r,n),m[y+1]=1-Jn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),m[y+0]=1-Jn(x,c,"z","y",r,n),m[y+1]=1-Jn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),m[y+0]=1-Jn(x,c,"x","z",r,t),m[y+1]=Jn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),m[y+0]=1-Jn(x,c,"x","z",r,t),m[y+1]=1-Jn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),m[y+0]=1-Jn(x,c,"x","y",r,t),m[y+1]=1-Jn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),m[y+0]=Jn(x,c,"x","y",r,t),m[y+1]=1-Jn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Fo(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ye;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,m=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let m=i[u].index;for(let d=0;d<m.count;++d)f.push(m.getX(d)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=gd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let m=[];for(let x=0;x<o[h].length;++x)m.push(o[h][x][u]);let d=gd(m);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function gd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Oe(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,m=h.count;u<m;u++)for(let d=0;d<e;d++){let x=h.getComponent(u,d);a.setComponent(u+f,d,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Oo(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l=[],c=new Map,h=[],f=["getX","getY","getZ","getW"],u=t*.5,m=Math.log10(1/t),d=Math.pow(10,m),x=u*d;for(let g=0;g<r;g++){let y=n?n.getX(g):g,v="";for(let _=0,M=a.length;_<M;_++){let S=a[_],b=i.getAttribute(S),E=b.itemSize;for(let C=0;C<E;C++)v+=`${Math.trunc(b[f[C]](y)*d+x)},`}v in e?h.push(e[v]):(l.push(y),e[v]=o,h.push(o),o++)}let p=i.clone();for(let g in i.attributes)p.setAttribute(g,xd(i.attributes[g],l,c));for(let g in i.morphAttributes)p.morphAttributes[g]=i.morphAttributes[g].map(y=>xd(y,l,c));return p.setIndex(h),p}function xd(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?e.get(s):void 0;if(o===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&e.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var pn=(i,t={})=>new De(Object.assign({color:i,roughness:.82,metalness:0},t));function Vi(i,t,e,n=.03,s=2){let r=Math.max(.001,Math.min(n,i/2-.001,t/2-.001,e/2-.001));return new dl(i,t,e,s,r)}function xl(i){let t=i.map(e=>{let n=e.index?e.toNonIndexed():e.clone();for(let s of Object.keys(n.attributes))s!=="position"&&s!=="normal"&&n.deleteAttribute(s);return n.attributes.normal||n.computeVertexNormals(),n});return Fo(t,!1)}function Sr(i,t,e,n,s=1,r=1){let o=new En(i,r);return o.scale(1,s,1),o.translate(t,e,n),o}function vd(i){let t=xl(i);t.deleteAttribute("normal");let e=Oo(t,1e-4);return e.computeVertexNormals(),e}function _h(i=0){let t=$2(i+11),e=[Sr(.78,0,0,0,.92)];for(let n=0;n<4;n++){let s=n/4*Math.PI*2+t()*.8;e.push(Sr(.5+t()*.12,Math.cos(s)*.48,.05+t()*.25,Math.sin(s)*.48,.9))}return e.push(Sr(.5,0,.42,0,.9)),vd(e)}function Md(){return vd([Sr(.6,0,0,0,.42),Sr(.45,.42,.28,.1,.4),Sr(.4,-.35,.45,-.05,.4)])}function Sd(){let i=new Ie(.6,1,1,7,1);return i.translate(0,.5,0),i}function $2(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var _d=8,pl=new kt,Bo=new H,ml=new H,yd=new ge,j2=new Dn,Q2=new Un,ty=new H,ey=new H,bd=new ce;function yi(i){let t=i.index?i.toNonIndexed():i.clone();for(let n of Object.keys(t.attributes))n!=="position"&&n!=="normal"&&t.deleteAttribute(n);t.attributes.normal||t.computeVertexNormals();let e=Oo(t,1e-4);return{pos:e.attributes.position.array,nor:e.attributes.normal.array,idx:e.index.array}}var gl=class{constructor(){this.cells=new Map,this.tris=0}add(t,e,n,s,r,o=1,a=1,l=1,c=0,h=0){yd.compose(ey.set(n,s,r),j2.setFromEuler(Q2.set(0,c,0)),ty.set(o,a,l)),this.addM(t,e,yd,h)}addM(t,e,n,s=0){let r=n.elements,o=Math.floor(r[12]/_d)+","+Math.floor(r[14]/_d),a=this.cells.get(o);a||this.cells.set(o,a={parts:[],nv:0,ni:0}),bd.getNormalMatrix(n);let l=t.pos.length/3,c=new Float32Array(l*3),h=new Int8Array(l*4),f=1/0,u=-1/0;for(let x=0;x<l;x++)Bo.fromArray(t.pos,x*3).applyMatrix4(n).toArray(c,x*3),ml.fromArray(t.nor,x*3).applyMatrix3(bd).normalize(),h[x*4]=ml.x*127,h[x*4+1]=ml.y*127,h[x*4+2]=ml.z*127,Bo.y<f&&(f=Bo.y),Bo.y>u&&(u=Bo.y);let m=t.idx,d=[];for(let x=0;x<m.length;x+=3){let p=m[x]*3,g=m[x+1]*3,y=m[x+2]*3,v=c[g]-c[p],_=c[g+1]-c[p+1],M=c[g+2]-c[p+2],S=c[y]-c[p],b=c[y+1]-c[p+1],E=c[y+2]-c[p+2],C=_*E-M*b,T=M*S-v*E,I=v*b-_*S,P=Math.hypot(C,T,I);P>1e-12&&(t.under||T/P>-.55)&&d.push(m[x],m[x+1],m[x+2])}pl.set(e||"#ffffff"),a.parts.push({pos:c,nor:h,idx:d,col:[pl.r*255,pl.g*255,pl.b*255],tc:t.col,ts:t.sh,sway:s,y0:f,y1:u}),a.nv+=l,a.ni+=d.length,this.tris+=d.length/3}addMesh(t,e){return!t.isMesh||t.isInstancedMesh||!t.material||t.material.map||t.material.transparent||t.material.vertexColors||t.material.side===Pn||t.material.isMeshBasicMaterial?!1:(t.updateWorldMatrix(!0,!1),this.addM(yi(t.geometry),e||t.material.color,t.matrixWorld),!0)}build(t){let e=[];for(let n of this.cells.values()){let s=new Float32Array(n.nv*3),r=new Int8Array(n.nv*4),o=new Uint8Array(n.nv*4),a=new Float32Array(n.nv),l=new Uint32Array(n.ni),c=0,h=0;for(let m of n.parts){s.set(m.pos,c*3),r.set(m.nor,c*4);let d=m.pos.length/3,x=m.y1-m.y0||1;for(let p=0;p<d;p++){let g=(m.pos[p*3+1]-m.y0)/x,y=m.ts?m.ts[p]:m.tc?1:m.sway?.86+.2*g:x>.12?.85+.15*g:1;for(let v=0;v<3;v++)o[(c+p)*4+v]=Math.min(255,m.col[v]*y*(m.tc?m.tc[p*3+v]:1));o[(c+p)*4+3]=255,a[c+p]=m.sway*g}for(let p=0;p<m.idx.length;p++)l[h+p]=m.idx[p]+c;c+=d,h+=m.idx.length}let f=new ye;f.setAttribute("position",new Oe(s,3)),f.setAttribute("normal",new Oe(r,4,!0)),f.setAttribute("color",new Oe(o,4,!0)),f.setAttribute("aSway",new Oe(a,1)),f.setIndex(new Oe(l,1)),f.computeBoundingSphere();let u=new te(f,t);u.castShadow=u.receiveShadow=!0,u.matrixAutoUpdate=!1,e.push(u)}return this.cells.clear(),e}};var ny=new H(1,1,1),se=(i,t,e)=>"#"+new kt(i).lerp(new kt(t),e).getHexString(),Wt={glass:"#4f7d9c",glassHi:"#86b4cb",frame:"#fbfaf5",wood:"#9a6b43",door:"#6b4630",stone:"#b9b1a1",conc:"#cfcdc6",hedge:"#4f8a45",leaf:"#69a657",pink:"#f3b3c6",pine:"#3f7d4a",soil:"#8a6a4a",metal:"#8f989d",dark:"#33393f"},ve=class{constructor(){this.list=[],this.c=new kt,this.m=new ge,this.e=new Un,this.q=new Dn,this.p=new H,this.top=new ge,this.stack=[]}at(t,e,n,s,r){return this.stack.push(this.top.clone()),this.top.multiply(new ge().makeRotationY(s||0).setPosition(t,e,n)),r(this),this.top.copy(this.stack.pop()),this}add(t,e,n=0,s=0,r=0,o=0,a=0,l=0,c=.84){let h=t.index?t.toNonIndexed():t;for(let g of Object.keys(h.attributes))g!=="position"&&g!=="normal"&&h.deleteAttribute(g);h.attributes.normal||h.computeVertexNormals(),this.m.compose(this.p.set(n,s,r),this.q.setFromEuler(this.e.set(a,o,l,"YXZ")),ny).premultiply(this.top),h.applyMatrix4(this.m);let f=h.attributes.position,u=f.count,m=new Float32Array(u*3),d=1/0,x=-1/0;for(let g=0;g<u;g++){let y=f.getY(g);y<d&&(d=y),y>x&&(x=y)}let p=x-d;this.c.set(e);for(let g=0;g<u;g++){let y=p>.1?c+(1-c)*Math.min(1,(f.getY(g)-d)/Math.min(p,.4)):1;m[g*3]=this.c.r*y,m[g*3+1]=this.c.g*y,m[g*3+2]=this.c.b*y}return h.setAttribute("color",new Oe(m,3)),this.list.push(h),this}box(t,e,n,s,r,o,a,l=.012,c=0,h=0,f=0){return this.add(!l||Math.min(e,n,s)<.022?new xe(e,n,s):Vi(e,n,s,l,1),t,r,o+n/2,a,c,h,f)}cyl(t,e,n,s,r,o,a,l=10,c=0,h=0){return this.add(new Ie(n,e,s,l),t,r,o+s/2,a,0,c,h)}ball(t,e,n,s,r,o=1,a=1,l=1,c=2){return this.add(new En(e,c).scale(a,o,l),t,n,s,r,0,0,0,.78)}bar(t,e,n,s=.012,r=s){let o=n[0]-e[0],a=n[1]-e[1],l=n[2]-e[2],c=Math.hypot(o,a,l),h=Math.hypot(o,l);return this.add(new xe(s,r,c),t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,Math.atan2(o,l),-Math.atan2(a,h),0,1)}tris(t,e,n=1){let s=new ye;return s.setAttribute("position",new Kt(e.flat(2),3)),s.computeVertexNormals(),this.add(s,t,0,0,0,0,0,0,n)}sheet(t,e,n=!1){let s=e[0].length,r=new ye,o=[];for(let a=0;a+1<e.length;a++)for(let l=0;l+1<s;l++){let c=a*s+l,h=c+1,f=c+s,u=f+1;n?o.push(c,h,f,h,u,f):o.push(c,f,h,h,f,u)}return r.setAttribute("position",new Kt(e.flat(2),3)),r.setIndex(o),r.computeVertexNormals(),this.add(r,t,0,0,0,0,0,0,1)}loft(t,e,n){let s=t[0].length,r=[],o=[],a=[0,0,0];for(let d of t)for(let x of d){r.push(x[0],x[1],x[2]);for(let p=0;p<3;p++)a[p]+=x[p]/(t.length*s)}for(let d=0;d+1<t.length;d++)for(let x=0;x<s;x++){let p=d*s+x,g=d*s+(x+1)%s,y=p+s,v=g+s;o.push(p,g,y,g,v,y)}let l=0,c=(d,x)=>r[d*3+x]-a[x];for(let d=0;d<o.length;d+=3){let[x,p,g]=[o[d],o[d+1],o[d+2]];l+=c(x,0)*(c(p,1)*c(g,2)-c(p,2)*c(g,1))-c(x,1)*(c(p,0)*c(g,2)-c(p,2)*c(g,0))+c(x,2)*(c(p,0)*c(g,1)-c(p,1)*c(g,0))}if(l<0)for(let d=0;d<o.length;d+=3){let x=o[d];o[d]=o[d+1],o[d+1]=x}let h=new ye;h.setAttribute("position",new Kt(r,3)),h.setIndex(o),h.computeVertexNormals();let f=h.toNonIndexed();if(n){let d=f.attributes.position.array,x=f.attributes.normal.array,p=[];for(let g=0;g<d.length;g+=9)p.push([0,3,6].map(y=>[d[g+y],d[g+y+1],d[g+y+2],x[g+y],x[g+y+1],x[g+y+2]]));for(let[g,y]of n){let v=[];for(let _ of p){let M=[],S=[];for(let b=0;b<3;b++){let E=_[b],C=_[(b+1)%3],T=E[g]-y,I=C[g]-y;if(T<=0&&M.push(E),T>=0&&S.push(E),T*I<0){let P=T/(T-I),z=E.map((F,Y)=>F+(C[Y]-F)*P);M.push(z),S.push(z)}}for(let b of[M,S])for(let E=1;E+1<b.length;E++)v.push([b[0],b[E],b[E+1]])}p=v}f=new ye,f.setAttribute("position",new Kt(p.flatMap(g=>g.flatMap(y=>y.slice(0,3))),3)),f.setAttribute("normal",new Kt(p.flatMap(g=>g.flatMap(y=>y.slice(3))),3))}let u=f.attributes.position.array.slice();this.add(f,"#fff",0,0,0,0,0,0,1);let m=this.list[this.list.length-1].attributes.color.array;for(let d=0;d<u.length;d+=9)for(let x=0;x<9;x+=3){let p=typeof e=="string"?e:n?e((u[d]+u[d+3]+u[d+6])/3,(u[d+1]+u[d+4]+u[d+7])/3,(u[d+2]+u[d+5]+u[d+8])/3):e(u[d+x],u[d+x+1],u[d+x+2]);this.c.set(p),m[d+x]=this.c.r,m[d+x+1]=this.c.g,m[d+x+2]=this.c.b}return this}build(){return Fo(this.list,!1)}};function ee(i,t,e,n,s,r,o=0,a={}){i.at(n,s,r,[0,Math.PI/2,-Math.PI/2,Math.PI][o],()=>{let l=a.frame||Wt.frame,c=.011;i.add(new xe(t,e,.012),a.glass||Wt.glass,0,0,.003,0,0,0,.8);for(let f of[-1,1])i.add(new xe(c,e+c*2,.026),l,f*(t/2+c/2),0,.006),i.add(new xe(t,c,.026),l,0,f*(e/2+c/2),.006);let h=a.n||(t>.13?2:1);for(let f=0;f<h;f++)i.add(new xe(.007,e,.018),l,((f+1)/(h+1)-.5)*t,0,.006);a.bar&&i.add(new xe(t,.006,.018),l,0,a.bar*e,.006),a.noSill||i.add(new xe(t+.042,.011,.036),se(l,"#8a8578",.25),0,-e/2-c-.004,.012)})}function vi(i,t,e,n,s={}){i.at(t,e,n,s.ry||0,()=>{let r=s.w||.085,o=s.h||.165;i.box(Wt.frame,r+.03,o+.014,.014,0,0,.004),i.box(s.color||Wt.door,r,o,.02,0,0,.008,.004),i.box(Wt.glassHi,r*.26,o*.62,.006,-r*.24,o*.22,.017),i.box("#d8c48a",.008,.03,.01,r*.3,o*.42,.02),i.box(Wt.conc,r+.07,.016,.07,0,0,.045,.004)})}function Xe(i,t,e,n,s=.07,r={}){let o=e[0]-t[0],a=e[1]-t[1],l=Math.hypot(o,a),c=Math.max(2,Math.round(l/(r.pitch||.06)));i.bar(r.top||Wt.wood,[t[0],n+s,t[1]],[e[0],n+s,e[1]],.014,.012),r.panel&&i.at((t[0]+e[0])/2,n+s*.5,(t[1]+e[1])/2,Math.atan2(-a,o),()=>i.add(new xe(l,s*.8,.006),r.panel,0,0,0));for(let h=0;h<=c;h++){if(r.panel&&h%3&&h!==c)continue;let f=h/c;i.add(new xe(.008,s,.008),r.post||Wt.frame,t[0]+o*f,n+s/2,t[1]+a*f,0,0,0,1)}}function ki(i,t,e,n,s,r,o,a,l,c={}){let h=(a-r)/l,f=(o-s)/l,u=c.base==null?s-.08:c.base;for(let m=0;m<l;m++)i.box(m%2?t:se(t,"#ffffff",.12),e,s+f*(m+1)-u,Math.abs(h)+.006,n,u,r+h*(m+.5),.004);if(c.side)for(let m of[-1,1])i.bar(c.side,[n+m*(e/2+.03),s+.03,r],[n+m*(e/2+.03),o+.03,a],.05,.07)}function ai(i,t,e,n,s,r,o,a,l={}){i.at(s,r,o,l.ry||0,()=>{let c=t/2,h=e/2,f=Math.hypot(c,n),u=Math.atan2(n,c),m=l.t||.026,d=se(a,"#20242a",.28),x=se(a,"#ffffff",.1);for(let p of[-1,1]){let g=_=>p*c*(1-_),y=_=>n*_;i.add(Vi(f+.012,m,e,.006,1),a,g(.5)+p*Math.sin(u)*m/2,y(.5)+Math.cos(u)*m/2,0,0,0,-p*u,1);let v=Math.max(3,Math.round(f/.062));for(let _=1;_<v;_++){let M=_/v;i.add(new xe(.01,.008,e+.002),_%2?d:x,g(M)+p*Math.sin(u)*(m+.002),y(M)+Math.cos(u)*(m+.002),0,0,0,-p*u,1)}for(let _ of[-1,1])i.add(new xe(f+.01,m*1.7,.012),l.trim||Wt.frame,g(.5)+p*Math.sin(u)*.004,y(.5)+Math.cos(u)*.002,_*(h+.004),0,0,-p*u,1);l.plain||i.add(new xe(.02,.016,e+.02),l.gutter||"#e9e6dc",p*(c+.012),.002,0,0,0,0,1)}i.box(d,.036,.024,e+.016,0,n+m*.72,0,.008)})}function Mi(i,t,e,n,s,r,o,a,l=0){i.at(s,r,o,l,()=>{let c=new We;c.moveTo(-t/2,0),c.lineTo(t/2,0),c.lineTo(0,n),c.closePath(),i.add(new rn(c,{depth:e,bevelEnabled:!1}).translate(0,0,-e/2),a,0,0,0,0,0,0,1)})}function ci(i,t,e,n,s,r,o,a,l={}){i.at(s,r,o,l.ry||0,()=>{let c=t/2,h=e/2,f=Math.max(.02,c-h*(l.end||.95)),u=se(a,"#20242a",.28),m=se(a,"#ffffff",.09),d=.028;i.box(se(a,"#20242a",.12),t,d,e,0,0,0,.008),i.box("#e9e6dc",t+.024,.014,e+.024,0,.004,0,.004);let x=[-c,d,h],p=[c,d,h],g=[c,d,-h],y=[-c,d,-h],v=[-f,d+n,0],_=[f,d+n,0];i.tris(a,[[x,p,_],[x,_,v],[p,g,_],[g,y,v],[g,v,_],[y,x,v]]);let M=Math.max(2,Math.round(Math.hypot(h,n)/.066));for(let S=1;S<M;S++){let b=S/M,E=c+(f-c)*b+.002,C=h*(1-b)+.002,T=d+n*b+.003,I=S%2?u:m;for(let P of[-1,1])i.add(new xe(E*2,.008,.01),I,0,T,P*C,0,0,0,1),i.add(new xe(.01,.008,C*2),I,P*E,T,0,0,0,0,1)}for(let[S,b]of[[x,v],[p,_],[g,_],[y,v],[v,_]])i.bar(u,[S[0],S[1]+.008,S[2]],[b[0],b[1]+.008,b[2]],.026,.02)})}function Go(i,t,e,n,s,r,o,a,l={}){i.at(s,r,o,l.ry||0,()=>{let c=t/2,h=e/2,f=l.gable==null?.66:l.gable,u=f>=1?0:.44,m=c*f,d=(l.flare==null?.2:l.flare)*n,x=l.th||.03,p=se(a,"#1c2226",.36),g=se(a,"#ffffff",.12),y=l.wood||"#8e2f20",v=T=>n*(.5*T+.5*Math.pow(T,2.1)),_=T=>T<u?c+(m-c)*T/u:m,M=(T,I)=>d*Math.pow(Math.min(1,Math.abs(T)/c),4)*Math.pow(Math.min(1,Math.abs(I)/h),4)+d*.18*Math.pow(Math.abs(T)/c,6),S=(T,I,P)=>[I,x+v(T)+M(I,h*(1-T)),P*h*(1-T)],b=(T,I,P)=>{let z=_(T);return[P*z,x+v(T)+M(z,I),I]},E=l.lite?6:9,C=l.lite?8:14;for(let T of[-1,1]){let I=[...Array(E+1)].map((O,W)=>W/E),P=I.map(O=>[...Array(C+1)].map((W,Z)=>S(O,(Z/C*2-1)*_(O),T)));if(i.sheet(a,P,T>0),u){let O=[...Array(5)].map((W,Z)=>{let B=Z/4*u,G=h*(1-B);return[...Array(9)].map((J,Q)=>b(B,(Q/8*2-1)*G,T))});i.sheet(a,O,T<0)}let z=T*(m-(u?.03:.07)),F=x+v(u)-.01,Y=h*(1-u)*(u?.98:.86),$=[[z,F,Y],[z,F,-Y],[z,x+n-.02,0]];i.tris(l.wall||"#efe6d2",[T>0?$:[$[1],$[0],$[2]]]);for(let O of[-1,1])for(let W=0;W<4;W++){let Z=u+(1-u)*W/4,B=u+(1-u)*(W+1)/4,G=J=>[T*(m+.004),x+v(J)-.016,O*h*(1-J)];i.bar(y,G(Z),G(B),.014,.034)}i.ball("#d9b54a",.014,T*(m+.012),x+n*.8,0,1,.6,1,1);let X=[...Array(C+1)].map((O,W)=>S(0,(W/C*2-1)*c,T));if(i.sheet(p,[X,X.map(O=>[O[0],O[1]-x,O[2]-T*.004])],T<0),i.sheet(y,[X.map(O=>[O[0],O[1]-x,O[2]-T*.004]),X.map(O=>[O[0]*.8,x*.4,O[2]*.62])],T<0),u){let O=[...Array(9)].map((W,Z)=>b(0,(Z/8*2-1)*h,T));i.sheet(p,[O,O.map(W=>[W[0]-T*.004,W[1]-x,W[2]])],T>0),i.sheet(y,[O.map(W=>[W[0]-T*.004,W[1]-x,W[2]]),O.map(W=>[W[0]*.8,x*.4,W[2]*.62])],T>0)}let lt=l.pitch||.056,st=Math.floor(c*2/lt),U=(O,W)=>{let Z=l.lite?4:6;for(let B=0;B<Z;B++){let G=O(W*B/Z),J=O(W*(B+1)/Z);G[1]+=.004,J[1]+=.004,i.bar(g,G,J,.013,.013)}};for(let O=0;O<=st;O++){let W=-c+.012+(c*2-.024)*O/st,Z=Math.abs(W)<=m?.985:u*(c-Math.abs(W))/(c-m);Z>.05&&U(B=>S(B,W,T),Z)}if(u){let O=Math.floor(h*2/lt);for(let W=1;W<O;W++){let Z=-h+h*2*W/O,B=Math.min(u*.98,1-Math.abs(Z)/h);B>.05&&U(G=>b(G,Z,T),B)}}for(let O of[-1,1]){if(u)for(let W=0;W<4;W++){let Z=B=>{let G=S(B,O*_(B),T);return G[1]+=.014,G};i.bar(p,Z(u*W/4),Z(u*(W+1)/4),.03,.03)}for(let W=0;W<4;W++){let Z=B=>{let G=S(B,O*(m-.02),T);return G[1]+=.012,G};i.bar(p,Z(u+(1-u)*W/4),Z(u+(1-u)*(W+1)/4),.026,.028)}}}i.box(p,m*2+.02,.05,.05,0,x+n-.012,0,.012),i.box(g,m*2+.04,.014,.036,0,x+n+.036,0,.004);for(let T of[-1,1])i.box(p,.024,.085,.07,T*(m+.014),x+n-.014,0,.01),i.ball("#d9b54a",.012,T*(m+.028),x+n+.03,0,1,.5,1,1)})}var Vo=i=>{let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}};function Ho(i,t,e=1,n=.45,s=.1){let r=Vo(t),o=[],a=[],l=[],c=1/0,h=-1/0;for(let u of i)c=Math.min(c,u[1]-u[3]*(u[4]||1)),h=Math.max(h,u[1]+u[3]*(u[4]||1));i.forEach(([u,m,d,x,p=1,g],y)=>{let v=new En(1,g==null?e:g),_=v.attributes.position,M=.94+r()*.12,S=r()*9,b=r()*9,E=C=>{let T=_.getX(C),I=_.getY(C),P=_.getZ(C),z=1+s*(Math.sin(T*4.1+S)*Math.cos(P*3.7+b)+.6*Math.sin(I*5.3+S+P*3));return{x:u+T*x*z,y:m+I*x*p*z,z:d+P*x*z,nx:T,ny:I/p,nz:P}};for(let C=0;C<_.count;C+=3){let T=[E(C),E(C+1),E(C+2)];if(!T.every(I=>i.some((P,z)=>z!==y&&(I.x-P[0])**2+((I.y-P[1])/(P[4]||1))**2+(I.z-P[2])**2<(P[3]*.86)**2)))for(let I of T){let P=Math.hypot(I.nx,I.ny,I.nz),z=Math.hypot(I.x,I.y-(c+h)*.42,I.z)||1,F=[I.nx/P*(1-n)+I.x/z*n,I.ny/P*(1-n)+(I.y-(c+h)*.42)/z*n,I.nz/P*(1-n)+I.z/z*n],Y=Math.hypot(...F);o.push(I.x,I.y,I.z),a.push(F[0]/Y,F[1]/Y,F[2]/Y),l.push(M*(.7+.42*(I.y-c)/(h-c)+.05*I.ny/P))}}});let f=new ye;return f.setAttribute("position",new Kt(o,3)),f.setAttribute("normal",new Kt(a,3)),f.setAttribute("sh",new Kt(l,1)),f}var zo=(i,t,e,n,s,r)=>{let o=Vo(s);return[...Array(i)].map((a,l)=>{let c=l/i*Math.PI*2+o()*.7;return[Math.cos(c)*t*(.85+o()*.3),e+(o()-.5)*.24,Math.sin(c)*t*(.85+o()*.3),n*(.85+o()*.3),r]})},bi={round:(i,t)=>Ho([[0,0,0,.72,.9,t?1:2],...zo(t?3:6,.54,-.04,.46,i,.88),[.08,.46,-.05,.46,.85]],i),tall:(i,t)=>Ho([[0,-.1,0,.6,1.05,t?1:2],...zo(t?2:4,.42,-.32,.42,i,.95),...zo(t?2:3,.3,.36,.4,i+7,.95),[0,.82,0,.36,1.1]],i),cherry:(i,t)=>Ho([[0,.08,0,.6,.72],...zo(t?4:7,.68,-.06,.4,i,.74),...zo(t?0:3,.32,.36,.36,i+3,.76)],i,1,.4,.12),bush:i=>Ho([[0,0,0,.7,.85],[.45,-.08,.2,.48,.85],[-.4,-.05,-.22,.52,.85]],i)};function _l(i,t){let e=Vo(i),n=[];for(let s=0;s<(t?3:5);s++){let r=s/(t?2:4),o=s*2.3+e(),a=.36*(1-r*.75);n.push([Math.cos(o)*a+.1*Math.sin(r*3),.52+r*.44,Math.sin(o)*a,.33-r*.1,.36])}return Ho(n,i,1,.25,.09)}function yh(i,t){let e=[],n=[],s=t?9:14,r=t?3:5,o=Vo(i);for(let c=0;c<r;c++){let h=.16+c*.8/r,f=Math.min(1.02,h+1.25/r+.06),u=.42*(1-c/(r+.35)),m=o()*6;for(let d=0;d<s;d++){let x=_=>{let M=m+_/s*Math.PI*2,S=u*(_%2?1:.84),b=h+(_%2?-.02:.03);return[Math.cos(M)*S,b,Math.sin(M)*S]},p=x(d),g=x((d+1)%s),y=[0,f,0];e.push(...p,...y,...g);let v=.72+.1*c/r;n.push(v,1.08,v),e.push(...p,...g,0,h+.05,0),n.push(v*.8,v*.8,.5)}}let a=new ye;a.setAttribute("position",new Kt(e,3)),a.setAttribute("sh",new Kt(n,1));let l=[];for(let c=0;c<e.length;c+=3){let h=Math.hypot(e[c],e[c+2])||1;l.push(e[c]/h*.82,.5,e[c+2]/h*.82)}return a.setAttribute("normal",new Kt(l,3)),a.normalizeNormals(),a}function Er(i,t=3,e=0){let n=Vo(i),s=[],r=(c,h,f=7)=>{let u=c.map((d,x)=>{let p=c[Math.min(c.length-1,x+1)],g=c[Math.max(0,x-1)],y=new H(p[0]-g[0],(p[1]-g[1])*8,p[2]-g[2]).normalize(),v=new H(1,0,0).cross(y).normalize(),_=y.clone().cross(v);return[...Array(f+1)].map((M,S)=>{let b=-S/f*Math.PI*2;return[d[0]+(v.x*Math.cos(b)+_.x*Math.sin(b))*h[x],d[1]+(v.y*Math.cos(b)+_.y*Math.sin(b))*h[x]*.12,d[2]+(v.z*Math.cos(b)+_.z*Math.sin(b))*h[x]]})}),m=new ve;m.sheet("#fff",u),s.push(m.list[0])},o=Math.cos(i)*e,a=Math.sin(i)*e;r([[0,0,0],[o*.1,.07,a*.1],[o*.6,.45,a*.6],[o*.7,1,a*.7]],[1.35,.92,.72,.42]);for(let c=0;c<t;c++){let h=c/t*Math.PI*2+n(),f=2.4+n();r([[o*.6,.5+n()*.12,a*.6],[o*.6+Math.cos(h)*f*.5,.76,a*.6+Math.sin(h)*f*.5],[o*.7+Math.cos(h)*f,1.02,a*.7+Math.sin(h)*f]],[.46,.34,.2],5)}let l=Fo(s,!1);return l.deleteAttribute("color"),l}function Ge(i,t,e,n,s,r,o=0,a=3){let l=(c,h,f,u,m)=>{let d=c.attributes.sh?c.attributes.sh.array:null;if(i.add(c.scale(u,m,u),h,e,f,n,a,0,0,1),d){let x=i.list[i.list.length-1].attributes.color.array;for(let p=0;p<d.length;p++)x[p*3]=Math.min(1,x[p*3]*d[p]),x[p*3+1]=Math.min(1,x[p*3+1]*d[p]),x[p*3+2]=Math.min(1,x[p*3+2]*d[p])}};if(t==="pine"){l(Er(a,0,1.6),"#7a5a43",o,s*.11,s*2),l(_l(a),r||Wt.pine,o,s*1.5,s*2.5);return}if(t==="bush"){l(bi.bush(a),r||Wt.hedge,o+s*.5,s,s);return}l(Er(a,3),"#7a5a43",o,s*.13,s*1.45),l(bi[t==="cherry"?"cherry":"round"](a,s<.12),r||Wt.leaf,o+s*1.75,s*.95,s*.95)}function hn(i,t,e,n,s=.5,r=28){return[...Array(r)].map((o,a)=>{let l=(a+.5)/r*Math.PI*2,c=Math.cos(l),h=Math.sin(l),f=u=>Math.sign(u)*Math.pow(Math.abs(u),s);return[i*f(c),e+t*f(h),n]})}var Tr=(i,t,e,n,s,r=0)=>i.addM(Object.assign(ko(t.isBufferGeometry?t:t.build()),{under:t.under}),null,new ge().makeRotationY(r).setPosition(e,n,s));function ko(i){let t=i.index?i.toNonIndexed():i,e=Oo(t,1e-4),n=e.attributes.color,s=e.attributes.sh;return{pos:e.attributes.position.array,nor:e.attributes.normal.array,idx:e.index.array,col:n?n.array:null,sh:s?s.array:null}}var Si="#2b3238",wr="#33485a",wd="#7fa6bd",Ed="#8a9197",Td=null,iy=()=>Td=Td||new De({vertexColors:!0,roughness:.36,metalness:.06}),Sh=i=>{let t=new te(i.build(),iy());return t.castShadow=!0,t.receiveShadow=!0,t};function bh(i,t,e,n){let{w:s,lo:r,hi:o}=n,a=(r+o)/2,l=(o-r)/2,c=e/2,h=[],f=r+(o-r)*.5,u=r+(o-r)*.84,m=(_,M)=>{let S=[];for(let b=0;b<=6;b++){let E=b/6,C=Math.sin(E*Math.PI/2),T=1-Math.cos(E*Math.PI/2);S.push(hn(s*(.7+.3*C),l*(.88+.12*C),a,t+_*(c-M*T),.42))}return[hn(.001,.001,a,t+_*c,.42),hn(s*.42,l*.6,a,t+_*c,.42)].concat(S)},d=m(-1,n.nose[0]),x=m(1,n.nose[1]).reverse();h.push(...d,hn(s,l,a,t,.42),...x),i.loft(h.reverse(),(_,M,S)=>{let b=Math.sign(S-t);return n.nose[b>0?1:0]>.03&&Math.abs(S-t)>c-n.nose[b>0?1:0]*.62&&M>f-.004&&M<u+.006?wr:M>o-.022?n.roof||Ed:M>n.belt?n.up:n.low},[[1,o-.022],[1,n.belt],[1,f-.004],[1,u+.006]].concat([[-1,n.nose[0]],[1,n.nose[1]]].filter(_=>_[1]>.03).map(([_,M])=>[2,t+_*(c-M*.62)])));let p=u-f,g=n.windows||5,y=n.doors||[-.36,.36],v=e-.12;for(let _ of[-1,1]){for(let M of y){let S=t+M*e;i.box(se(n.up,"#5a6066",.18),.008,o-r-.05,.082,_*s,r+.014,S,.002);for(let b of[-1,1])i.box(wr,.009,p,.026,_*(s+.001),f,S+b*.019,.002);i.box(Si,.01,o-r-.055,.003,_*s,r+.016,S)}for(let M=0;M<g;M++){let S=t+((M+.5)/g-.5)*v;if(y.some(E=>Math.abs(S-t-E*e)<.06))continue;let b=Math.min(.095,v/g-.016);i.box(Wt.frame,.006,p+.012,b+.012,_*s,f-.006,S,.002),i.box(wr,.01,p,b,_*s,f,S,.002),i.box(wd,.0105,p*.28,b,_*s,f+p*.68,S),i.box(Wt.frame,.012,.004,b,_*s,f+p*.66,S)}i.box(n.line||"#e8c95c",.004,.006,e-.09,_*(s+.001),n.belt-.003,t),i.box(se(n.low,"#1d2226",.35),.006,.02,e-.1,_*(s-.008),r-.006,t),i.box("#c9cdce",.012,.006,e-.08,_*(s-.026),o-.012,t)}for(let _ of[-1,1])if(n.nose[_>0?1:0]>.03){let M=t+_*c,S=M-_*.006;i.box("#f2efe4",.09,.02,.012,0,u+.004,S-_*.008,.004),i.box(Wt.frame,.006,p*.96,.01,0,f,S+_*.002);for(let b of[-1,1])i.cyl("#fff4c8",.014,.014,.012,b*s*.52,r+(n.belt-r)*.55-.006,S,12,Math.PI/2),i.box("#d8483c",.016,.01,.008,b*s*.52,r+(n.belt-r)*.18,S),i.bar(Si,[b*s*.12,f+.002,M+_*.002],[b*s*.42,f+p*.55,M-_*.001],.004);n.lamp&&(i.cyl("#d9d2bd",.021,.021,.02,0,o-.012,S-_*.006,14,Math.PI/2),i.cyl("#fff4c8",.015,.015,.026,0,o-.015,S-_*.004,14,Math.PI/2)),i.box(Si,s*1.3,.024,.03,0,r-.022,M-_*.018,.006),i.box(Ed,.03,.016,.045,0,r-.012,M+_*.008,.004)}}function vh(i,t,e,n=.075){i.box(Si,e*1.5,.022,.15,0,.026,t,.005);for(let s of[-1,1]){for(let r of[-1,1])i.cyl("#4a5157",.026,.026,.014,s*n,.019,t+r*.05,14,0,Math.PI/2),i.cyl("#a9b0b4",.012,.012,.018,s*n,.017,t+r*.05,10,0,Math.PI/2);i.box("#5b6369",.012,.018,.13,s*(n+.02),.022,t,.003)}}function Mh(i,t,e,n){i.box("#c5cacb",.13,.026,.16,0,e-.003,t+.11,.008);for(let s=0;s<4;s++)i.box("#9aa1a5",.11,.003,.008,0,e+.023,t+.06+s*.032);if(i.box("#b4babc",.09,.016,.07,0,e-.002,t-.22,.005),!!n){for(let s of[-1,1])i.cyl("#e9e6da",.007,.007,.018,s*.05,e,t-.1,8),i.cyl("#e9e6da",.007,.007,.018,s*.05,e,t-.03,8),i.bar(Si,[s*.05,e+.018,t-.1],[s*.042,e+.062,t-.02],.005),i.bar(Si,[s*.042,e+.062,t-.02],[s*.034,e+.104,t-.08],.005);i.bar(Si,[-.05,e+.018,t-.1],[.05,e+.018,t-.1],.005),i.bar(Si,[-.042,e+.062,t-.02],[.042,e+.062,t-.02],.005),i.bar("#59626a",[-.075,e+.106,t-.08],[.075,e+.106,t-.08],.012,.005)}}var Ad=(i,t,e,n,s)=>{for(let r=-2;r<=2;r++)i.box(r%2?"#3a4147":"#4a5259",e*1.72,s-n-.04,.008,0,n+.012,t+r*.01,.003)};function Rd(){let i=new ve,t={w:.138,lo:.052,hi:.318,belt:.182,low:"#2f7a4d",up:"#f1e6bd",line:"#d9b84e",roof:"#8b9390",windows:7,lamp:!0};bh(i,-.355,.67,Object.assign({},t,{nose:[.1,.02]})),bh(i,.355,.67,Object.assign({},t,{nose:[.02,.1]})),Ad(i,0,t.w,t.lo,t.hi);for(let e of[-.56,0,.56])vh(i,e,.12);for(let e of[-.28,.28])i.box("#454d53",.2,.026,.2,0,.03,e,.006);return Mh(i,.38,t.hi,!0),Mh(i,-.34,t.hi,!1),Sh(i)}function Cd(i,t,e){let n=new ve,s={w:.12,lo:.05,hi:.3,belt:.13,low:e,up:t,line:e,roof:"#9aa1a6",windows:6,doors:[-.3,0,.3]};for(let r=0;r<i;r++){let o=-r*.6;bh(n,o,.575,Object.assign({},s,{nose:[r===i-1?.07:.02,r?.02:.07]})),vh(n,o-.19,.11),vh(n,o+.19,.11),Mh(n,o,s.hi,r%2===1),r&&Ad(n,o+.3,s.w,s.lo,s.hi)}return Sh(n)}function Id(){let i=new ve,t=(e,n)=>{let r=[],o=c=>Math.pow(1-Math.pow(1-c,2.4),.4166666666666667);for(let c=0;c<=11;c++){let h=c/11,f=c?Math.pow(Math.sin(h*Math.PI/2),.8):.004;r.push(hn(.146*f,.152*f,-.018*(1-f),e+n*(.292-.12*(1-Math.cos(h*Math.PI/2))),1-.4*h,32))}r.push(hn(.146,.152,0,e,.6,32),hn(.146,.152,0,e-n*(.292-.015),.6,32),hn(.146*.86,.152*.86,0,e-n*.292,.6,32),hn(.001,.001,0,e-n*.292,.6,32)),i.loft(r,(c,h,f)=>(f-e)*n>.292-.105&&h>-.012&&h<.106?wr:h>.12?"#c9ced0":h<-.105?"#7d868c":h<-.052?"#d9502a":"#f6f5f0",[[1,.12],[1,.106],[1,-.012],[1,-.052],[1,-.105],[2,e+n*(.292-.105)]]);for(let c of[-1,1]){let h=c*.1465;for(let f of[-.17,.045]){let u=e+n*f;i.box("#e4e4de",.007,.2,.082,h,-.102,u,.002);for(let m of[-1,1])i.box(wr,.009,.088,.027,h,-.002,u+m*.019,.002);i.box(Si,.01,.196,.003,h,-.1,u)}for(let f of[-.235,-.095,-.03,.12]){let u=e+n*f,m=f===-.235?.036:.056;i.box("#ffffff",.006,.094,m+.01,h,-.006,u,.002),i.box(wr,.0095,.084,m,h,-.001,u,.002),i.box(wd,.01,.024,m,h,.056,u)}i.cyl("#fff4c8",.013,.013,.012,c*.075,-.083,e+n*(.292-.026),12,Math.PI/2),i.box("#c83c2c",.018,.008,.01,c*.075,-.103,e+n*(.292-.03))}i.box("#f6f5f0",.007,.112,.012,0,-.01,e+n*(.292-.012),.002),i.box("#aeb5b9",.15,.022,.13,0,.143,e-n*.05,.007);for(let c of[e-n*.16,e+n*.12]){i.box("#6f787e",.05,.14,.05,0,.14,c,.008),i.box("#8d959a",.13,.022,.1,0,.146,c,.006);for(let h of[-1,1])i.cyl("#59626a",.014,.014,.05,h*.045,.166,c,10);i.box("#59626a",.028,.13,.03,0,.26,c),i.box("#454d53",.05,.03,.12,0,.32,c,.005)}};t(.3,1),t(-.3,-1);for(let e=-1;e<=1;e++)i.loft([hn(.12,.125,0,e*.008-.004,.62,24),hn(.126,.131,0,e*.008,.62,24),hn(.12,.125,0,e*.008+.004,.62,24)].reverse(),"#3f474d");return Sh(i)}function Pd(i){let t=[[-.036,-.05],[-.036,-.145],[-.092,-.145],[-.11,-.128],[-.11,-.104],[-.097,-.094],[-.097,.086],[-.11,.096],[-.11,.118],[-.096,.132],[.096,.132],[.11,.118],[.11,.096],[.097,.086],[.097,-.094],[.11,-.104],[.11,-.128],[.092,-.145],[.036,-.145],[.036,-.05],[-.036,-.05]],e=[0];for(let m=1;m<i.length;m++)e.push(e[m-1]+Math.hypot(i[m].x-i[m-1].x,i[m].z-i[m-1].z));let n=[],s=[],r=[],o=[],a=new kt,l=(m,d,x)=>[m.x-m.sz*d,m.y+x,m.z+m.sx*d];for(let m=0;m+1<t.length;m++){let[d,x]=[t[m],t[m+1]],p=Math.hypot(x[0]-d[0],x[1]-d[1]),g=-(x[1]-d[1])/p,y=(x[0]-d[0])/p,v=n.length/3;a.set(m===0||m>=18?"#59626a":y>.5?"#e6e8e8":y<-.5?"#a9b0b4":m===5||m===13?"#cfd4d6":"#dfe2e3"),i.forEach(_=>{for(let M of[d,x])n.push(...l(_,M[0],M[1])),s.push(-_.sz*g,y,_.sx*g),r.push(a.r,a.g,a.b)});for(let _=0;_+1<i.length;_++){let M=v+_*2;o.push(M,M+1,M+2,M+1,M+3,M+2)}}let c=new ye;c.setAttribute("position",new Kt(n,3)),c.setAttribute("normal",new Kt(s,3)),c.setAttribute("color",new Kt(r,3)),c.setIndex(o);let h=new ve;i.forEach((m,d)=>{if(d%3||!d||d>i.length-3)return;let x=d%12===6,p=Math.atan2(m.sx,m.sz);h.at(m.x,m.y,m.z,p,()=>{for(let g of[-1,1])h.box(x?"#8f989d":"#c6ccce",x?.012:.014,.18,x?.05:.012,g*.1,-.094,0,.002);x&&h.box("#8f989d",.2,.008,.05,0,.13,0)})});let f=c.toNonIndexed();h.list.push(f);let u=new te(h.build(),new De({vertexColors:!0,roughness:.5,metalness:.08}));return u.castShadow=u.receiveShadow=!0,u}function Ld(i,t,e){let n="#a3b3ad",s="#84948e",r=e+.22;i.box("#c5c1b5",.26,.12,.26,t,-.07,0,.02),i.box("#8f989d",.18,.016,.18,t,.05,0,.003);for(let l of[-1,1])for(let c of[-1,1])i.cyl("#6d767b",.008,.008,.014,t+l*.07,.066,c*.07,6);i.add(new Ie(.058,.082,r-.06,16),n,t,.06+(r-.06)/2,0);for(let l of[.35,.7])i.cyl(s,.076-l*.02,.076-l*.02,.016,t,.06+(r-.06)*l,0,16);let o=new We,a=Math.sign(t);o.moveTo(a*t+.06,-.17),o.lineTo(a*t-.05,-.17),o.quadraticCurveTo(a*t-.12,-.035,.06,-.035),o.lineTo(-.13,-.03),o.lineTo(-.13,.045),o.lineTo(a*t+.06,.055),o.closePath(),i.add(new rn(o,{depth:.07,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:1,curveSegments:8}).translate(0,0,-.035),n,0,r,0,a<0?Math.PI:0),i.box(s,.13,.05,.13,0,e+.13,0,.008);for(let l of[-1,1])i.box(s,.016,.15,.09,l*.118,e+.02,0,.004);i.box(s,.25,.024,.1,0,e+.155,0,.005)}function Nd(i,t,e){i.under=!0;let n="#2f7d74",s="#f3eee1",r="#c7ced0",o=1.9,a=-.52,l=.6;i.box("#d4d0c5",1.16,.06,o,0,-.8,0,.012),i.box("#5e666b",.36,.01,o-.04,0,-.742,0);for(let u of[-1,1]){i.box("#dcd8cd",.36,.22,o,u*.38,-.74,0,.01),i.box("#c5c0b3",.35,.006,o-.02,u*.38,a,0),i.box("#f0c43c",.028,.008,o-.04,u*.236,a+.001,0),i.box("#fbfaf4",.02,.012,o,u*.206,a-.006,0),i.box(s,.02,.11,o,u*.555,a,0,.004),i.box("#a9cad4",.008,.18,o-.02,u*.555,a+.11,0),i.box(r,.026,.012,o,u*.555,a+.29,0);for(let m=0;m<=8;m++)i.box(r,.018,.44,.018,u*.555,a,-o/2+.01+(o-.02)*m/8,.003);for(let m of[-.5,.32]){i.box("#d08a4e",.06,.014,.24,u*.5,a+.07,m,.004),i.box("#d08a4e",.012,.06,.24,u*.534,a+.09,m,.004);for(let d of[-1,1])i.box(r,.05,.07,.012,u*.5,a,m+d*.09)}i.box("#ffffff",.01,.07,.3,u*.54,a+.18,-.09,.002),i.box(n,.0115,.014,.3,u*.54,a+.18,-.09),i.box("#33403f",.14,.05,.02,u*.38,-.12,.62,.004),i.bar(r,[u*.34,-.07,.62],[u*.34,.1,.62],.006),i.bar(r,[u*.42,-.07,.62],[u*.42,.07,.62],.006)}let c=(u,m,d,x=24)=>[...Array(x+1)].map((p,g)=>{let y=Math.PI*g/x;return[-Math.cos(y)*u,-.08+Math.pow(Math.sin(y),.8)*m,d]}),h=[...Array(11)].map((u,m)=>-o/2-.05+(o+.1)*m/10);i.sheet(n,h.map(u=>c(l+.02,.44,u)),!1),i.sheet(s,h.map(u=>c(l-.006,.415,u)),!0);for(let u of[-1,1]){let m=u*(o/2+.05);i.sheet(Wt.frame,[c(l+.02,.44,m),c(l-.006,.415,m)],u<0)}for(let u=0;u<=8;u++){let m=-o/2+o*u/8,d=c(l+.026,.446,m,12),x=c(l-.016,.402,m,12);for(let p=0;p<12;p++)i.bar("#246a62",d[p],d[p+1],.016,.01),u%2===0&&i.bar(r,x[p],x[p+1],.02,.014)}for(let u=0;u<6;u++)i.box("#d9ecee",.2,.012,.2,0,.352,-.72+u*.29,.003);for(let u of[-1,1])i.box("#fff6d8",.03,.012,o-.3,u*.33,.21,0,.003);let f=e?[-e*.78]:[-.78,.78];for(let u of f){for(let m of[-1,1]){let d=t(m*.46,u);i.box("#c5c1b5",.2,.12,.2,m*.46,d-.08,u,.015),i.box(r,.1,-.8-d,.1,m*.46,d,u,.012),i.bar(r,[m*.46,-.98,u],[m*.16,-.8,u],.035)}i.box("#aeb6b9",1.02,.07,.12,0,-.87,u,.01)}if(e){let u=e*1.22,m=.72,d=Math.min(t(.5,u),t(-.5,u),t(0,u))-.08,x=t(0,u+e*.5),p=.42;i.box("#b9b2a4",1.28,.16,m+.06,0,d,u,.012),i.box(s,1.22,p-d,m,0,d,u,.02),i.box(n,1.32,.05,m+.1,0,p,u,.01),i.box("#dfe3e2",1.22,.02,m,0,p+.05,u,.004),i.box(n,1.245,.06,m+.025,0,-.8,u,.006),i.box("#b7bfc1",.3,.1,.24,.3,p+.06,u,.01),i.box("#c9cfd0",.2,.08,.2,-.3,p+.06,u,.01);let g=e>0?0:3,y=u+e*m/2;for(let _ of[-.4,0,.4])ee(i,.26,.4,_,-.24,y,g,{bar:.18});for(let _ of[-1,1])ee(i,.42,.36,_*.61,-.26,u,_>0?1:2,{bar:.18}),ee(i,.3,.2,_*.61,(x-.8)/2+.05,u,_>0?1:2);i.at(0,x,y,e>0?0:Math.PI,()=>{i.box("#3b4a53",.5,.3,.012,0,0,.004);for(let _ of[-.125,.125])i.box(Wt.glassHi,.2,.25,.014,_,.01,.006,.002);for(let _ of[-.25,0,.25])i.box(Wt.frame,.014,.3,.022,_,0,.008);i.box(n,.8,.034,.26,0,.34,.12,.008);for(let _ of[-.34,.34])i.cyl(r,.011,.011,.35,_,-.01,.22,10);i.box("#ffffff",.44,.07,.014,0,.42,.01,.003),i.box(n,.44,.012,.016,0,.42,.011),i.box("#c9c4b8",.9,.05,.34,0,-.045,.17,.008)});let v=u-e*(m/2+.004);i.box("#4a545b",.62,.5,.016,0,-.5,v),i.box("#e6b93e",.34,.07,.05,0,-.44,v-e*.03,.008);for(let _=-2;_<=2;_++)i.box(Si,.03,.072,.052,_*.066,-.441,v-e*.03)}else{let d=Math.min(t(.98,.12),t(1.18,.36),t(.78,-.12)),x=t(.98+.3,.12),p=.16,g=p-d;i.box("#b9b2a4",.44,.24,.52,.98,d-.12,.12,.012),i.box(s,.4,g,.48,.98,d,.12,.016),i.box(n,.47,.036,.55,.98,p,.12,.008),i.box("#dfe3e2",.38,.014,.46,.98,p+.034,.12,.003),i.box("#dcd8cd",.26,.05,.34,.68,a-.045,.12,.006);for(let y of[-1,1])i.box(s,.24,.1,.016,.68,a,.12+y*.165),i.box("#a9cad4",.24,.2,.006,.68,a+.1,.12+y*.165);i.box(n,.3,.024,.4,.68,a+.31,.12,.005);for(let y of[-1,1]){i.box(n,.41,.03,.49,.98,a-.03,.12,.004);let v=Math.max(2,Math.round(g/.42));for(let _=0;_<v;_++)ee(i,.16,.2,.98,d+(_+.55)*g/v,.12+y*.24,y>0?0:3,{bar:.15}),_&&ee(i,.26,.2,.98+.2,d+(_+.55)*g/v,.12,1,{bar:.15})}i.at(.98+.2,x,.12,Math.PI/2,()=>{i.box("#3b4a53",.26,.24,.012,0,0,.004);for(let y of[-.06,.06])i.box(Wt.glassHi,.1,.2,.014,y,.01,.006,.002);i.box(n,.4,.026,.2,0,.27,.09,.006);for(let y of[-.17,.17])i.cyl(r,.009,.009,.28,y,-.01,.17,8);i.box("#ffffff",.26,.05,.012,0,.32,.01,.003),i.box("#c9c4b8",.46,.05,.26,0,-.045,.13,.006)})}}var Ei=.96,sy="#f3ead7",ry="#3b4048",{frame:Ar,wood:Is,stone:Dd,conc:Wi,hedge:Wo,leaf:Xo,pink:Ps,soil:oy}=Wt;function Eh(i,t,e,n,s,r=.36,o=0,a=1){i.at(e,n,s,o,()=>{i.cyl("#d8d4c8",.024*a,.02*a,.014,0,0,0,12),i.cyl("#f7f5ee",.0085*a,.007*a,r,0,0,0,8),i.ball("#e0b445",.015*a,0,r+.008,0,1,1,1,1);let l=.17*a,c=.105*a,h=u=>.02*a*Math.sin(u*5.2)*u,f=(u,m)=>[...Array(9)].map((d,x)=>[.006+l*x/8,r-.008-c*u-.008*a*(x/8)**2,h(x/8)+m]);for(let[u,m]of[[.002,!1],[-.002,!0]])i.sheet(t,[f(0,u),f(1,u)],m);for(let[u,m]of[[.003,!1],[-.003,!0]])i.sheet(se(t,"#ffffff",.75),[f(.74,u),f(.86,u)],m)})}function ay(i,t,e=sy,n=ry,s="#e74c3c"){let r=new ve,o=se(e,"#6f6a62",.45),a=se(e,"#ffffff",.55),l=3,c=(M,S,b,E,C)=>Ge(r,"bush",b,C,S*1.05,M,Math.max(0,E-S*.6),++l),h=(M,S,b,E,C=0)=>Ge(r,M===Ps?"cherry":"round",S,b,E*.95,M,C,++l),f=(M,S,b,E=0)=>Ge(r,"pine",M,S,b,null,E,++l),u=(M,S,b,E,C,T=0)=>ee(r,M,S,b,E,C,T,{bar:S>.11?.2:0}),m=(M,S,b)=>{vi(r,M,S,b),r.box("#e9e4d6",.022,.03,.016,M+.075,S+.12,b+.008)},d=(M,S,b,E,C,T)=>{r.box(o,M+.024,.034,b+.024,E,C,T,.006),r.box(e,M,S,b,E,C,T,.01);for(let P of[-1,1])for(let z of[-1,1])r.box(a,.022,S-.034,.022,E+P*(M/2-.007),C+.034,T+z*(b/2-.007),.004);S>.4&&r.box(a,M+.012,.014,b+.012,E,C+S*.5,T,.003);let I=M>.34?2:1;for(let P=0;P<(S>.4?2:1);P++)for(let z=0;z<I;z++)u(.1,.09,E+(z-(I-1)/2)*M*.46,C+(S>.4?S*(.27+P*.5):S*.56),T-b/2,3)},x=(M,S,b,E,C,T,I=!0)=>{let P=I?[S,M]:[M,S],z=I?Math.PI/2:0;Mi(r,P[0]-.012,P[1]-.012,b*.9,E,C-.004,T,e,z),ai(r,P[0]+.1,P[1]+.09,b,E,C-.02,T,n,{ry:z})},p=(M,S,b,E,C,T)=>ci(r,M+.13,S+.13,b,E,C-.012,T,n),g=(M,S,b,E,C,T,I)=>{let P=new We;P.moveTo(-S/2,0),P.lineTo(S/2,0),P.lineTo(S/2,E),P.lineTo(-S/2,b),P.closePath(),r.add(new rn(P,{depth:M,bevelEnabled:!1}).translate(0,0,-M/2),e,C,T,I,Math.PI/2),r.box(o,M+.024,.034,S+.024,C,T,I,.006);for(let $ of[-1,1])r.box(a,.022,b-.04,.022,C+$*(M/2-.007),T+.034,I+S/2-.007,.004),r.box(a,.022,E-.05,.022,C+$*(M/2-.007),T+.034,I-S/2+.007,.004);let z=Math.atan2(b-E,S),F=Math.hypot(S,b-E)+.15;r.at(C,T+(b+E)/2+.018,I,0,()=>{r.box(n,M+.12,.03,F,0,-.015,0,.007,0,-z),r.box(Is,M+.1,.014,F-.03,0,-.03,0,.003,0,-z);let $=Math.round((M+.1)/.062);for(let X=0;X<=$;X++)r.add(new xe(.007,.01,F-.004),se(n,"#ffffff",.12),(X/$-.5)*(M+.108),.0195*Math.cos(z),.0195*Math.sin(-z)*-1,0,-z);for(let X of[-1,1])r.box(Ar,M+.13,.042,.012,0,X*Math.sin(z)*F/2-.022,X*Math.cos(z)*F/2,.003)});let Y=M>.34?2:1;for(let $=0;$<Y;$++)u(.1,.08,C+($-(Y-1)/2)*M*.46,T+E*.6,I-S/2,3)},y=(M,S,b,E,C=.075)=>{let T=Math.hypot(b-M,E-S),I=Math.max(1,Math.round(T/.062));r.box(se(Wo,"#2e5a2c",.4),Math.abs(b-M)+.036,C*.7,Math.abs(E-S)+.036,(M+b)/2,0,(S+E)/2,.012);for(let P=0;P<=I;P++)r.ball(P%3?Wo:se(Wo,"#8cc067",.35),.038,M+(b-M)*P/I,C*.62,S+(E-S)*P/I,C/.072,1,1,1)},v=(M,S,b,E=0)=>r.at(M,0,S,E,()=>{r.box(b,.1,.05,.19,0,.022,0,.018),r.box("#3c4a57",.084,.036,.1,0,.066,-.008,.012),r.box(b,.078,.008,.07,0,.1,-.008,.003);for(let C of[-1,1])for(let T of[-1,1])r.add(new Ie(.02,.02,.016,10),"#2a2e33",C*.046,.02,T*.056,0,0,Math.PI/2);for(let C of[-1,1])r.box("#fff4cf",.018,.012,.004,C*.032,.042,.096)}),_=Ei/2-.03;if(i==="west")if(t==="compact")d(.42,.29,.36,-.02,0,-.06),x(.42,.36,.2,-.02,.29,-.06,!1),m(-.1,0,.125),u(.1,.09,.09,.17,.122),u(.07,.06,-.02,.36,.118),u(.12,.09,.192,.17,-.08,1),r.box(n,.16,.014,.09,-.1,.2,.16,.004),y(-_,_,-.2,_),y(.04,_,_,_),h(Ps,.32,.26,.11);else if(t==="standard"){d(.48,.52,.38,-.12,0,-.1),x(.48,.38,.22,-.12,.52,-.1,!1),d(.26,.26,.3,.22,0,-.1),x(.26,.3,.13,.22,.26,-.1,!0),m(-.02,0,.095),r.box(n,.2,.018,.13,-.02,.21,.15,.005);for(let M of[-.1,.06])r.box(Ar,.016,.21,.016,M,0,.2,.004);u(.14,.12,-.23,.14,.092),u(.11,.1,-.23,.39,.092),u(.11,.1,-.01,.39,.092),u(.12,.1,.22,.15,.052),u(.13,.1,-.362,.39,-.1,2),r.box(Wi,.22,.012,.36,.3,0,.26,.003),v(.3,.25,"#e8e6df"),y(-_,0,-_,_),y(-_,_,-.1,_),h(Ps,-.35,.31,.125)}else d(.52,.56,.42,-.16,0,-.14),x(.52,.42,.24,-.16,.56,-.14,!1),d(.4,.5,.34,.24,0,-.18),x(.4,.34,.2,.24,.5,-.18,!0),d(.24,.24,.2,.06,0,.13),x(.24,.2,.12,.06,.24,.13,!1),m(.06,0,.236),u(.17,.13,-.28,.14,.072),u(.17,.12,-.16,.42,.072),u(.08,.07,-.16,.64,.068),u(.13,.12,.31,.14,-.008),u(.13,.11,.31,.38,-.008),u(.08,.1,.17,.38,-.008),u(.14,.11,.442,.38,-.2,1),r.box(Is,.3,.03,.14,-.28,0,.15,.006),r.box(Wi,.24,.012,.42,.32,0,.24,.003),v(.27,.27,"#4a78a8"),v(.39,.27,"#d9d6cd"),y(-_,-.05,-_,_,.09),y(-_,_,-.02,_,.09),h(Ps,-.36,.33,.14),h(Ps,-.16,.36,.1),c(Wo,.05,.16,.04,.32);else if(i==="tebiro"){let M=(S,b,E,C)=>{r.box(oy,E,.016,C*.06,S,0,b,.004);for(let T=0;T<C;T++)r.box(T%2?"#7cb84f":"#a3c94f",E-.04,.03,.022,S,.014,b+(T-(C-1)/2)*.056,.01)};if(t==="compact")d(.56,.24,.36,0,0,-.1),p(.56,.36,.17,0,.25,-.1),m(.16,0,.085),u(.2,.12,-.12,.12,.082),u(.12,.09,-.282,.14,-.1,2),r.box(Is,.3,.03,.08,-.12,0,.13,.005),M(-.22,.34,.34,3),c(Xo,.07,.34,.06,.3),r.box("#d9a441",.05,.05,.03,.24,0,.3,.006);else if(t==="standard")d(.66,.26,.44,-.04,0,-.14),p(.66,.44,.12,-.04,.27,-.14),d(.4,.2,.3,-.12,.3,-.16),p(.4,.3,.16,-.12,.5,-.16),m(.14,0,.085),r.box(n,.18,.016,.11,.14,.2,.13,.004),r.box(Ar,.015,.2,.015,.215,0,.17,.003),u(.24,.13,-.18,.13,.082),u(.12,.09,-.2,.41,-.008),u(.12,.09,-.03,.41,-.008),u(.14,.1,.292,.14,-.14,1),r.box(Is,.34,.03,.08,-.18,0,.13,.005),r.box(Wi,.24,.012,.34,.33,0,.27,.003),v(.33,.27,"#e3b23c"),M(-.24,.35,.34,3),h(Xo,.4,-.02,.09);else{d(.76,.27,.42,-.04,0,-.2),p(.76,.42,.12,-.04,.28,-.2),d(.5,.22,.32,-.12,.31,-.22),p(.5,.32,.18,-.12,.53,-.22),d(.28,.25,.28,-.28,0,.1),p(.28,.28,.14,-.28,.26,.1),m(.02,0,.015),r.box(n,.2,.018,.13,.02,.205,.07,.004),r.box(Ar,.016,.205,.016,.1,0,.12,.003),u(.16,.13,-.28,.13,.244),u(.16,.13,.21,.14,.014);for(let S of[-.28,-.12,.04])u(.1,.09,S,.43,-.058);u(.16,.1,.342,.15,-.2,1),r.box("#a9835c",.2,.19,.18,.36,0,-.34,.008),ai(r,.25,.23,.09,.36,.185,-.34,se(n,"#777777",.3),{plain:!0}),r.box(Wi,.28,.012,.4,.31,0,.25,.003),v(.25,.26,"#f0efe9"),v(.38,.26,"#5a9a68"),M(-.27,.38,.32,2),M(.02,.34,.2,4),y(-_,-.2,-_,.3,.07),h(Xo,-.42,-.4,.12)}}else{let M=(b,E,C,T,I)=>{r.box(se(Dd,"#6d675b",.35),b-.012,E,C-.012,T,0,I,.01),r.box("#a9cf80",b-.03,.01,C-.03,T,E-.002,I,.003);let P=Math.max(2,Math.round(E/.045)),z=E/P,F=(Y,$)=>{for(let X=0;X<P;X++){let lt=-Y/2,st=X;for(;lt<Y/2-.01;){let U=Math.min(Y/2-lt,.075+(st*7+X*5)%4*.016);$(lt+U/2,U,X,[Dd,"#c9c2b3","#a9a191","#beb5a2"][(st*3+X)%4]),lt+=U,st++}}};F(b,(Y,$,X,lt)=>{for(let st of[-1,1])r.box(lt,$-.006,z-.005,.02,T+Y,X*z,I+st*(C/2-.006),.005)}),F(C,(Y,$,X,lt)=>{for(let st of[-1,1])r.box(lt,.02,z-.005,$-.006,T+st*(b/2-.006),X*z,I+Y,.005)})},S=(b,E,C,T)=>Xe(r,[E-b/2,T],[E+b/2,T],C,.075,{pitch:.05});if(t==="compact"){M(.62,.1,.52,0,-.12),g(.42,.34,.4,.24,0,.1,-.14),m(.13,.1,.035),u(.18,.2,-.08,.1+.18,.033),u(.1,.07,-.212,.1+.16,-.16,2);for(let E=0;E<3;E++)r.box(Wi,.12,.034*(3-E),.05,.13,0,.165+E*.05,.004);f(-.34,.24,.13),c(Xo,.06,-.14,.04,.28),c(Xo,.05,.34,.04,.26)}else if(t==="standard"){M(.78,.13,.6,-.02,-.14),g(.42,.38,.62,.46,-.14,.13,-.2),g(.3,.32,.36,.24,.2,.13,-.17),u(.28,.17,-.14,.13+.13,-.008),u(.28,.15,-.14,.13+.42,-.008),m(.16,.13,-.005),u(.08,.13,.27,.13+.18,-.008),u(.14,.12,-.352,.13+.4,-.22,2),r.box(Is,.44,.02,.13,-.14,.13+.27,.05,.004),S(.44,-.14,.13+.29,.11);for(let E of[-.34,.06])r.box(Ar,.016,.27,.016,E,.13,.1,.003);for(let E=0;E<4;E++)r.box(Wi,.12,.13*(4-E)/4,.045,.16,0,.18+E*.045,.004);r.box(Wi,.2,.012,.26,.36,0,.32,.003),v(.36,.32,"#8d99a6"),f(-.4,.3,.14);for(let[E,C]of[[-.24,.27],[-.1,.27],[.02,.28]])c(Wo,.052,E,.04,C);h(Ps,.42,-.02,.09)}else{M(.92,.1,.74,0,-.1),M(.88,.2,.44,0,-.24),g(.46,.4,.66,.5,-.16,.2,-.24),g(.36,.34,.42,.28,.24,.2,-.24),r.box(e,.3,.24,.2,.12,.1,.08,.012),r.box(n,.34,.024,.24,.12,.1+.24,.08,.006),u(.34,.18,-.16,.2+.14,-.038),u(.34,.17,-.16,.2+.44,-.038),u(.22,.16,.25,.2+.24,-.068),u(.12,.12,.18,.1+.12,.182),m(.05,.1,.185),u(.16,.14,-.392,.2+.42,-.26,2),r.box(Is,.5,.022,.17,-.18,.2+.28,.04,.004),S(.5,-.18,.2+.302,.12);for(let C of[-.41,.03])r.box(Ar,.018,.38,.018,C,.1,.11,.003);r.box(Is,.36,.018,.16,-.24,.1,.17,.004);for(let C=0;C<4;C++)r.box(Wi,.13,.1*(4-C)/4,.04,.05,0,.3+C*.04,.004);r.box(Wi,.24,.012,.2,.34,0,.36,.003),v(.33,.36,"#2f4858",Math.PI/2),f(-.41,.36,.15),f(.42,.06,.11,.1),y(-.3,.32,-.08,.32,.07),y(-.28,.43,-.04,.43,.06),h(Ps,-.42,.12,.1,.1)}}return Eh(r,s,-_+.02,0,_-.06,.34),r.build()}var Ud=null,Rr=()=>Ud=Ud||new De({vertexColors:!0,roughness:.74});function yl(i,t,e,n,s){let r=new te(ay(i,t,e,n,s),Rr());return r.castShadow=!0,r.receiveShadow=!0,r}var qo=.27,Yo=.225,vl={condo:{hx:.96,hz:.68,top:1.42},"coast-0":{hx:.76,hz:.6,top:.72,anchor:[.52,.055,.42],look:[0,.3,0]},"coast-1":{hx:.76,hz:.6,top:.84,anchor:[-.56,.055,.44],look:[0,.32,0]},"hill-0":{hx:.76,hz:.62,top:.95,anchor:[.56,.14,.43],look:[0,.36,0]},"hill-1":{hx:.76,hz:.62,top:.82,anchor:[-.58,.02,.5],look:[0,.32,0]}},cy=i=>{let t=i>>1;return[(i%2?1:-1)*.6,qo+t*Yo+.03,.44]},Cr=i=>{let[t,e]=i.split("-");if(t!=="condo")return vl[i];let n=cy(+e||0);return Object.assign({anchor:n,look:[n[0]*.6,n[1]+.05,.2]},vl.condo)};function ly(i){let n=qo+Yo*4,s="#f3ead9",r="#b9694b",o="#fbf7ec",a="#e4dccb";i.box("#cfc9bb",1.86,.03,1.3,0,-.012,0,.01),i.box("#e2dccd",.42,.012,.5,0,.016,.4,.004);for(let l=0;l<5;l++)i.box(l%2?"#d3ccbc":"#eae4d6",.4,.006,.09,0,.026,.2+l*.1,.002);i.box(se(s,"#6f6a62",.45),1.5+.02,.05,.62+.02,0,0,-.06,.008);for(let l of[-1,1])i.box(s,.62,n,.62,l*.44,0,-.06,.014);i.box(r,.3,n+.16,.62+.05,0,0,-.06,.012);for(let l=0;l<24;l++)i.add(new xe(.302,.004,.62+.052),se(r,"#e8b89c",.35),0,.31+l*.044,-.06);for(let l=0;l<4;l++)ee(i,.12,.13,0,qo+l*Yo+.12,.62/2-.034,0,{n:1}),ee(i,.12,.1,0,qo+l*Yo+.12,-.62/2-.086,3);i.box(Wt.glass,.2,.19,.03,0,.02,.62/2-.036,.004);for(let l of[-.1,0,.1])i.box(Wt.frame,.01,.2,.036,l,.02,.62/2-.034);i.box(Wt.frame,.22,.012,.038,0,.21,.62/2-.034),i.box(o,.4,.024,.2,0,.225,.62/2+.05,.006);for(let l of[-.17,.17])i.cyl(Wt.metal,.009,.009,.21,l,.016,.62/2+.13,8);for(let l of[-1,1])for(let c=0;c<3;c++)ee(i,.14,.14,l*(.24+c*.185),.135,.62/2-.06,0,{n:1,noSill:!0});for(let l=0;l<4;l++)for(let c of[-1,1]){let h=qo+l*Yo,f=c*.44,u=.62/2-.06;ee(i,.26,.155,f+c*.05,h+.098,u,0,{n:3,noSill:!0}),ee(i,.09,.09,f-c*.2,h+.125,u,0),i.box(a,.6,.022,.2,f,h-.012,u+.1,.005),i.box(o,.6,.016,.014,f,h+.074,u+.194,.003),i.box("#a9cbd6",.584,.058,.007,f,h+.012,u+.194);for(let m=0;m<5;m++)i.box(Wt.frame,.009,.072,.011,f-.29+m*.145,h+.006,u+.194);for(let m of[-1,1])i.box(a,.012,.084,.196,f+m*.298,h+.004,u+.1,.003);i.box("#eceae2",.06,.045,.03,f-c*.22,h+.01,u+.03,.005),i.cyl("#8f979b",.016,.016,.004,f-c*.22,h+.03,u+.047,10,Math.PI/2),(l+(c>0?1:0))%2?(i.cyl("#b06a48",.012,.016,.022,f+c*.2,h+.01,u+.15,8),i.ball("#5f9e4e",.024,f+c*.2,h+.045,u+.15,1.1,1,1,1)):(i.box(["#f7f3ea","#cfe0ea"][l%2],.09,.05,.004,f+c*.14,h+.09,u+.13),i.bar(Wt.metal,[f+c*.06,h+.142,u+.13],[f+c*.24,h+.142,u+.13],.005)),i.box(a,.63,.012,.62+.012,f,h-.012,-.06,.003);for(let m of[-.2,.06])ee(i,.08,.1,c*.75,h+.12,m,c>0?1:2);i.box(a,.6,.02,.13,f,h-.012,-.62/2-.12,.004),Xe(i,[f-.3,-.62/2-.18],[f+.3,-.62/2-.18],h+.008,.075,{top:o,post:"#cfd3cf",pitch:.05}),vi(i,f+c*.1,h+.006,-.62/2-.062,{ry:Math.PI,w:.075,h:.15,color:"#5f7f8c"}),ee(i,.1,.07,f-c*.12,h+.13,-.62/2-.06,3)}for(let l of[-1,1]){i.box("#c9cbc4",.6,.012,.62-.03,l*.44,n,-.06,.003);for(let c of[.62/2-.07,-.62/2-.05])i.box(o,.64,.05,.024,l*.44,n-.006,c,.005);i.box(o,.024,.05,.62,l*.742,n-.006,-.06,.005)}i.box(o,.34,.026,.62+.09,0,n+.155,-.06,.006);for(let l=0;l<3;l++)i.box("#2f4d72",.13,.008,.17,.28+l*.145,n+.05,-.05,.002,0,.32);for(let l=0;l<3;l++)i.box("#dfe3e2",.12,.034,.02,.28+l*.145,n+.01,-.11,.003);i.cyl("#dfe5e6",.075,.075,.1,-.56,n+.035,-.18,16),i.cyl("#c3cccd",.078,.03,.02,-.56,n+.135,-.18,16),i.box("#8fbf6a",.3,.02,.2,-.38,n+.008,.06,.004);for(let[l,c]of[[-.48,.06],[-.36,.1],[-.28,.02]])i.ball("#5f9e4e",.034,l,n+.045,c,.9,1,1,1);for(let l of[-1,1]){i.box("#8a6a4a",.56,.03,.1,l*.58,.01,.56,.006);for(let c=0;c<7;c++)i.ball(c%3===1?"#e58fa8":c%2?"#5d9a4c":"#6aa654",.04,l*.58+(c-3)*.08,.055,.56+c%2*.012,.9,1,1,1)}Ge(i,"round",.86,.42,.13,"#5f9e4e",.01,5),Ge(i,"round",-.86,.38,.14,"#69a657",.01,9),Ge(i,"round",.86,-.42,.12,"#5a9a4c",.01,12)}var hy=(i,t,e,n,s)=>{i.cyl("#f4f1e8",.006,.006,.2,t,s,e,6),i.add(new Ui(.11,.05,10),n,t,s+.21,e),i.add(new Ui(.112,.018,10),"#ffffff",t,s+.19,e)},bl=(i,t,e,n,s,r=0)=>i.at(t,s,e,r,()=>{i.box(Wt.wood,.05,.02,.15,0,0,0,.004),i.box(n,.046,.012,.1,0,.02,.022,.004),i.box(n,.046,.012,.06,0,.034,-.05,.004,0,.6)}),wh=(i,t,e,n,s,r,o=.03)=>{i.box("#8a6442",t,o,e,n,s-o,r,.004);let a=Math.round(e/.034);for(let l=0;l<a;l++)i.box(l%2?"#c79a68":"#bb8d5c",t-.006,.006,e/a-.004,n,s-.002,r-e/2+(l+.5)*e/a)},Ml=(i,t,e,n,s=0)=>{i.at(t,s,e,t*9,()=>{for(let r=0;r<6;r++)i.cyl(r%2?"#a08462":"#8c7252",.017*n*(1-r*.07),.015*n*(1-r*.07),.085*n,.006*r*r*n*.5,r*.08*n,0,7,0,-.05*r);for(let r=0;r<8;r++){let o=r/8*Math.PI*2,a=r%2?"#5aa04c":"#4a8a42",l=(h,f)=>{let u=.27*n*h,m=.036*n*Math.sin(Math.PI*Math.min(1,h*.9+.12))*f;return[.09*n+Math.cos(o)*u-Math.sin(o)*m,.49*n+.09*n*Math.sin(h*2.5)-.13*n*h*h-Math.abs(f)*.012*n,Math.sin(o)*u+Math.cos(o)*m]},c=[0,.25,.5,.75,1].map(h=>[l(h,-1),l(h,0),l(h,1)]);i.sheet(a,c),i.sheet(se(a,"#2e5a2c",.4),c,!0)}i.ball("#8a5f3a",.02*n,.09*n,.475*n,.012,1,1,1,1)})},Sl=(i,t="#d9d0ba")=>{i.box(se(t,"#7d766a",.35),1.5,.3,1.18,0,-.29,0,.012),i.box("#a9cf80",1.46,.012,1.14,0,.008,0,.004)};function fy(i){Sl(i);let t="#fbfaf4",e="#e9e4d6",n=.05;wh(i,1.42,.52,0,n,.3),i.box(e,1.06,.03,.56,-.12,.02,-.24,.006),i.box(t,1.02,.25,.5,-.12,n,-.24,.014),i.box(t,.66,.23,.42,.06,n+.27,-.26,.014);for(let[s,r,o,a]of[[1.16,-.12,-.2,.25],[.8,.06,-.2,.5]])i.box(t,s,.03,a<.3?.66:.6,r,n+a,o,.008),i.box("#cfd4d0",s-.06,.006,a<.3?.58:.52,r,n+a+.028,o);ee(i,.62,.17,-.26,n+.11,.01,0,{n:4,noSill:!0}),ee(i,.22,.17,.22,n+.11,.01,0,{n:1,noSill:!0}),ee(i,.5,.15,.06,n+.39,-.05,0,{n:3,noSill:!0}),ee(i,.2,.12,.39,n+.13,-.24,1),ee(i,.18,.1,.39,n+.39,-.26,1),ee(i,.2,.12,-.63,n+.13,-.24,2),ee(i,.18,.1,-.27,n+.39,-.26,2);for(let s of[-.42,0])ee(i,.12,.1,s,n+.14,-.49,3);ee(i,.2,.09,.1,n+.39,-.47,3),vi(i,.26,n,-.492,{ry:Math.PI,color:"#7a94a0"}),i.box("#bb8d5c",.03,.25,.02,.06,n,.014,.003);for(let s=0;s<4;s++)i.box("#bb8d5c",.018,.25,.05,.42+s*.03,n,-.02,.003);Xe(i,[-.66,.11],[-.3,.11],n+.28,.07,{panel:"#b7d5de",top:Wt.frame}),Xe(i,[-.66,.11],[-.66,-.5],n+.28,.07,{panel:"#b7d5de",top:Wt.frame}),bl(i,-.5,-.1,"#f2c14e",n+.285,.5),i.box("#eef0ea",.56,.022,.28,-.3,n-.004,.36,.006),i.box("#54b7cc",.5,.006,.22,-.3,n+.015,.36);for(let s of[-.42,-.3,-.18])i.box("#8fd6e2",.05,.002,.012,s,n+.021,.33+(s+.3)*.2);hy(i,.2,.34,"#e8574a",n),bl(i,.12,.36,"#ffffff",n),bl(i,.28,.36,"#ffffff",n),ki(i,"#d9cfb8",.24,.52,0,.62,n,.54,2,{base:-.2}),Ml(i,.62,-.02,.8,.02),Ml(i,-.68,-.42,.7,.02);for(let[s,r]of[[.56,-.34],[.64,-.46],[.48,-.46]])Ge(i,"bush",s,r,.06,"#5fa05a",.01,s*30);for(let s of[-.66,.66])i.ball("#f0a9b8",.03,s,.05,.5,.9,1,1,1)}function uy(i){Sl(i);let t="#fdfbf5",e="#3f7fa6",n=.05;wh(i,1.36,.44,.02,n,.33);let s=(r,o,a,l,c,h)=>{i.box("#cfd3ce",r+.024,.036,a+.024,l,c-.03,h,.005),i.box(t,r,o,a,l,c,h,.008);let f=Math.round(o/.034);for(let u=1;u<f;u++)i.add(new xe(r+.004,.004,a+.004),"#dfe2da",l,c+u*o/f,h);for(let u of[-1,1])for(let m of[-1,1])i.box("#ffffff",.022,o,.022,l+u*(r/2-.006),c,h+m*(a/2-.006),.003)};s(.62,.47,.5,.14,n,-.2),Mi(i,.61,.49,.2,.14,n+.466,-.2,t),ai(i,.76,.64,.235,.14,n+.44,-.18,e,{trim:"#ffffff"}),s(.46,.24,.4,-.38,n,-.24),Mi(i,.39,.45,.15,-.38,n+.236,-.24,t,Math.PI/2),ai(i,.5,.52,.17,-.4,n+.22,-.24,e,{trim:"#ffffff",ry:Math.PI/2}),ee(i,.36,.17,.12,n+.105,.05,0,{n:2,noSill:!0}),vi(i,.37,n,.052,{color:"#2f6d92"}),ee(i,.3,.16,.14,n+.36,.05,0,{n:2,noSill:!0}),ee(i,.1,.09,.14,n+.56,.048,0,{n:1}),ee(i,.24,.12,-.38,n+.13,-.04,0);for(let r of[.14,.37])ee(i,.12,.11,.45,n+r,-.12,1),ee(i,.12,.11,.45,n+r,-.32,1),ee(i,.12,.1,.06,n+r,-.45,3),ee(i,.12,.1,.26,n+r,-.45,3);ee(i,.14,.1,-.61,n+.13,-.24,2),ee(i,.14,.1,-.38,n+.13,-.44,3),i.box("#e9e6dc",.66,.022,.19,.14,n+.252,.14,.004),Xe(i,[-.18,.225],[.46,.225],n+.274,.075,{top:"#ffffff"});for(let r of[-.18,.46])Xe(i,[r,.06],[r,.225],n+.274,.075,{top:"#ffffff"}),i.box("#ffffff",.022,.25,.022,r,n,.22,.003);for(let r of[-.24,.24])for(let o of[-.09,.09])i.box("#ffffff",.018,.2,.018,-.38+r,n,.27+o,.003);for(let r of[-.09,.09])i.box("#ffffff",.54,.018,.02,-.38,n+.2,.27+r,.003);for(let r=0;r<7;r++)i.box("#f4f2ea",.014,.014,.26,-.62+r*.08,n+.216,.27);for(let[r,o]of[[-.6,.2],[-.5,.33],[-.42,.22]])i.ball("#6aa654",.045,r,n+.24,o,.5,1,1,1);i.box(Wt.wood,.16,.012,.09,-.36,n+.075,.27,.004),i.cyl(Wt.wood,.01,.01,.075,-.36,n,.27,6);for(let r of[-.49,-.23])i.box("#3f7fa6",.045,.05,.05,r,n,.27,.006);for(let[r,o]of["#ff9f7a","#f7d774","#5fb8c9"].entries())i.add(new $e(1,12,8).scale(.024,.12,.008),o,.52+r*.045,n+.12,.09,.3,-.16);ki(i,"#d9cfb8",.24,.3,0,.62,n,.55,2,{base:-.2}),bl(i,.58,.36,"#cfe6ee",n,-.2),Ml(i,.66,-.4,.85,.02),Ml(i,-.66,.06,.62,.02);for(let r=0;r<8;r++)i.ball(["#f0a9b8","#fff2a8","#ffffff","#8fa6e8"][r%4],.018,-.2+r*.05,.035,-.53,1,1,1,1)}var Zo=(i,t,e,n,s,r,o)=>{i.box("#8f887a",t-.014,e,n-.014,s,r,o,.006);let a=["#b9b1a1","#cbc4b5","#a49c8c","#beb6a4","#d2c9b6"],l=Math.max(2,Math.round(e/.046)),c=e/l,h=(f,u)=>{for(let m=0;m<l;m++){let d=-f/2,x=m*3;for(;d<f/2-.008;){let p=.06+(x*7+m*11)%5*.014;f/2-d-p<.04&&(p=f/2-d),u(d+p/2,p,m,a[(x*3+m*2)%5]),d+=p,x++}}};h(t,(f,u,m,d)=>{for(let x of[-1,1])i.box(d,u-.006,c-.005,.024,s+f,r+m*c,o+x*(n/2-.007),0)}),h(n,(f,u,m,d)=>{for(let x of[-1,1])i.box(d,.024,c-.005,u-.006,s+x*(t/2-.007),r+m*c,o+f,0)})};function dy(i){Sl(i,"#b9b1a1");let t="#a97b52",e="#6f4c31",n="#3f5a48",s=.14;Zo(i,1.36,s-.02,.98,0,0,-.04),wh(i,1.4,.44,0,s,.28,.026),i.box("#a9cf80",1.3,.008,.5,0,s-.022,-.26);let r=(l,c,h,f,u,m)=>{i.box(t,l,c,h,f,u,m,.01);let d=Math.round(c/.04);for(let x=1;x<d;x++)i.add(new xe(l+.005,.005,h+.005),e,f,u+x*c/d,m);for(let x of[-1,1])for(let p of[-1,1])i.box(e,.03,c,.03,f+x*(l/2-.006),u,m+p*(h/2-.006),.004)};r(.7,.27,.56,-.08,s,-.22),Mi(i,.69,.54,.4,-.08,s+.268,-.22,t),ai(i,.9,.74,.47,-.08,s+.2,-.19,n,{trim:e,gutter:e});let o=.064,a=[[-.29,.26],[.29,.26],[0,.58]];i.tris("#7fb0c8",[a.map(([l,c])=>[l-.08,s+c,o])]),i.box("#86b8ce",.58,.2,.01,-.08,s+.05,o-.006);for(let[l,c]of[[0,1],[1,2],[2,0]])i.bar("#f4ead6",[a[l][0]-.08,s+a[l][1],o+.004],[a[c][0]-.08,s+a[c][1],o+.004],.016,.016);for(let l of[-.29,-.145,0,.145,.29])i.box("#f4ead6",.012,.21+(.29-Math.abs(l))*1.08,.016,l-.08,s+.048,o+.002);i.box("#f4ead6",.6,.014,.018,-.08,s+.04,o+.002),r(.36,.23,.4,.44,s,-.26),ci(i,.5,.52,.14,.45,s+.22,-.26,n),vi(i,.42,s,-.058,{color:"#4a6a55"}),ee(i,.08,.08,.55,s+.14,-.06,0),ee(i,.12,.09,.62,s+.13,-.26,1),ee(i,.12,.1,-.43,s+.14,-.12,2),ee(i,.12,.1,-.43,s+.14,-.34,2);for(let l of[-.24,.06])ee(i,.12,.1,l,s+.14,-.5,3);ee(i,.12,.12,-.08,s+.4,-.49,3),Zo(i,.12,.72,.12,.2,s,-.42),i.box("#8f887a",.15,.024,.15,.2,s+.72,-.42,.005),i.cyl("#b06a48",.024,.02,.04,.2,s+.744,-.42,10);for(let[l,c]of[[[-.69,.49],[.36,.49]],[[-.69,.49],[-.69,.07]],[[.69,.49],[.69,.07]]])Xe(i,l,c,s,.08,{top:e,post:"#c79a68",pitch:.055});i.cyl("#7a736a",.045,.05,.03,-.42,s,.3,10),i.ball("#e8913c",.024,-.42,s+.036,.3,1.2,1,1,1);for(let l=0;l<4;l++){let c=l*1.57+.4;i.box(e,.05,.035,.05,-.42+Math.cos(c)*.12,s,.3+Math.sin(c)*.12,.008,c)}ki(i,"#c7beac",.26,.5,0,.62,s,.49,4,{base:-.2}),Ge(i,"pine",-.62,-.42,.17,null,.1,4),Ge(i,"pine",.66,-.52,.14,null,.02,8),Ge(i,"cherry",-.66,.54,.09,Wt.pink,.01,6);for(let l of[.18,.06,-.3])Ge(i,"bush",l,.54,.05,"#5d9a4c",.01,l*50+60)}function py(i){Sl(i,"#b9b1a1");let t="#ece3d0",e="#4a4f55",n="#6f4c31";Zo(i,1.4,.1,1,0,0,-.06),Zo(i,1.02,.2,.62,.16,0,-.24),i.box("#a9cf80",1.36,.008,.96,0,.098,-.06),i.box("#d5cdbb",.98,.01,.58,.16,.196,-.24);let s=.2;Zo(i,.34,.42,.42,-.12,s,-.3),i.box(t,.58,.3,.44,.34,s,-.28,.01),i.box(se(t,"#6f6a62",.4),.6,.03,.46,.34,s,-.28,.004);let r=(a,l,c,h,f,u)=>i.at(c,h,f,0,()=>{i.box(e,a,.03,l,0,0,0,.006,0,u),i.box("#a97b52",a-.02,.014,l-.02,0,-.018,0,.003,0,u);let m=Math.round(a/.064);for(let d=0;d<=m;d++)i.add(new xe(.008,.01,l),"#666c73",(d/m-.5)*(a-.012),.015+.018*Math.cos(u),.018*Math.sin(u),0,u);for(let d of[-1,1])i.box("#f0ead9",a+.006,.044,.012,0,-.008-d*Math.sin(u)*l/2,d*Math.cos(u)*l/2,.003)}),o=(a,l,c,h,f,u,m,d)=>{let x=new We;x.moveTo(-l/2,0),x.lineTo(l/2,0),x.lineTo(l/2,h),x.lineTo(-l/2,c),x.closePath(),i.add(new rn(x,{depth:a,bevelEnabled:!1}).translate(0,0,-a/2),d,f,u,m,Math.PI/2)};o(.58,.44,.13,0,.34,s+.298,-.28,t),r(.72,.68,.35,s+.37,-.24,-.285),o(.33,.4,.09,0,-.12,s+.418,-.3,"#b9b1a1"),r(.46,.58,-.13,s+.47,-.27,-.22),ee(i,.42,.24,.34,s+.16,-.06,0,{n:3,noSill:!0,frame:"#5b4636"}),ee(i,.36,.05,.34,s+.345,-.06,0,{n:3,noSill:!0,frame:"#5b4636"}),vi(i,-.12,s,-.08,{color:n}),ee(i,.18,.1,-.12,s+.31,-.088,0,{frame:"#5b4636"}),ee(i,.14,.12,.63,s+.15,-.28,1,{frame:"#5b4636"}),ee(i,.12,.12,-.29,s+.24,-.3,2,{frame:"#5b4636"});for(let a of[.22,.46])ee(i,.12,.1,a,s+.15,-.5,3,{frame:"#5b4636"});Xe(i,[-.33,.06],[-.2,.06],s,.08,{panel:"#b7d5de",top:n}),Xe(i,[-.04,.06],[.66,.06],s,.08,{panel:"#b7d5de",top:n}),Xe(i,[.66,.06],[.66,-.06],s,.08,{panel:"#b7d5de",top:n}),i.box("#e6ddc8",.2,.05,.05,.5,s+.006,0,.01),i.box("#c98257",.19,.012,.046,.5,s+.054,0,.004),ki(i,"#c7beac",.15,-.12,.1,.24,s,.07,3,{base:.05}),ki(i,"#c7beac",.26,-.3,0,.62,.1,.44,4,{base:-.2});for(let a=0;a<5;a++)i.box(a%2?"#cfc6b3":"#bdb4a2",.1,.01,.06,-.3+a*.045,.104,.4-a*.035,.004,a*.3);i.cyl("#8f887a",.07,.075,.05,.36,.1,.28,12),i.cyl("#3a3733",.05,.05,.006,.36,.147,.28,12),i.ball("#e8913c",.024,.36,.166,.28,1.2,1,1,1);for(let a of[.3,1.9,3.5,5])i.box("#a97b52",.08,.035,.035,.36+Math.cos(a)*.15,.1,.28+Math.sin(a)*.15,.008,-a+Math.PI/2);Ge(i,"pine",-.56,-.38,.18,null,.09,7),Ge(i,"round",.62,.32,.1,"#7fb65c",.1,11),Ge(i,"cherry",-.6,.12,.1,Wt.pink,.1,13);for(let[a,l]of[[.1,.38],[.02,.36],[.56,.42],[-.46,-.12]])Ge(i,"bush",a,l,.05,"#5d9a4c",.09,a*40+50)}var my={condo:ly,"coast-0":fy,"coast-1":uy,"hill-0":dy,"hill-1":py},Th=new Map;function Ah(i){let t=i.startsWith("condo")?"condo":i;if(!Th.has(t)){let e=new ve;my[t](e),Th.set(t,e.build())}return Th.get(t)}function Rh(i,t){let e=new ve,n=i.startsWith("condo");Eh(e,t,0,0,0,n?.2:.42,0,n?.86:1.35);let s=new te(e.build(),Rr());return s.castShadow=!0,n&&(s.rotation.x=.32),s}function Fd(i,t){let e=new Ne,n=new te(Ah(i),Rr()),s=Rh(i,t);return n.castShadow=n.receiveShadow=!0,s.position.set(...Cr(i).anchor),e.add(n,s),e.userData.dispose=()=>s.geometry.dispose(),e}function zn(i,t,e,n,s,r,o=0,a=1,l=!0){i.at(n,s,r,[0,Math.PI/2,-Math.PI/2,Math.PI][o],()=>{i.box(Wt.frame,t+.022,e+.022,.014,0,-e/2-.011,.002,0),i.box(Wt.glass,t,e,.018,0,-e/2,.002,0),i.box(Wt.glassHi,t,e*.26,.0188,0,e*.24,.002,0);for(let c=0;c<a;c++)i.box(Wt.frame,.008,e,.024,((c+1)/(a+1)-.5)*t,-e/2,.002,0);l&&i.box("#e6e0d2",t+.04,.01,.034,0,-e/2-.02,.008,0)})}var Od=(i,t,e,n,s=0)=>i.at(t,e,n,[0,Math.PI/2,-Math.PI/2,Math.PI][s],()=>{i.box("#e9e8e1",.07,.05,.034,0,0,.02,.004),i.cyl("#9aa3a6",.018,.018,.004,-.01,.023,.038,10,Math.PI/2)});function Bd({i,w:t,d:e,tall:n,wall:s,roof:r,kind:o}){let a=new ve,l=n?.52:.29,c=se(s,"#ffffff",.6),h=se(s,"#6f6a62",.45),f=e/2,u=t/2;a.box(h,t+.02,.036,e+.02,0,0,0,0),a.box(s,t,l,e,0,0,0,.012);for(let x of[-1,1])for(let p of[-1,1])a.box(c,.02,l-.036,.02,x*(u-.005),.036,p*(f-.005),0);n&&a.box(c,t+.01,.012,e+.01,0,.27,0,0),((x,p,g,y,v,_)=>{if(o==="shed"){let M=Math.atan2(.14,p),S=Math.hypot(p,.14)+.13,b=new We;b.moveTo(-p/2,0),b.lineTo(p/2,0),b.lineTo(p/2,.005),b.lineTo(-p/2,.14),b.closePath(),a.add(new rn(b,{depth:x,bevelEnabled:!1}).translate(0,0,-x/2),s,g,y,v,Math.PI/2),a.at(g,y+.092,v,0,()=>{a.box(r,x+.12,.026,S,0,-.013,0,.006,0,-M),a.box("#a97b52",x+.1,.01,S-.02,0,-.026,0,0,0,-M);let E=Math.round(x/.09);for(let C=0;C<=E;C++)a.add(new xe(.008,.01,S-.004),se(r,"#ffffff",.14),(C/E-.5)*(x+.11),.016*Math.cos(M),.016*Math.sin(M),0,-M);for(let C of[-1,1])a.box(Wt.frame,x+.126,.036,.01,0,C*Math.sin(M)*S/2-.02,C*Math.cos(M)*S/2,0)})}else o==="hip"?ci(a,x+.13,p+.13,_*.8,g,y-.008,v,r):i%2?(Mi(a,p-.01,x-.01,_*.9,g,y-.003,v,s,Math.PI/2),ai(a,p+.11,x+.09,_,g,y-.018,v,r,{ry:Math.PI/2})):(Mi(a,x-.01,p-.01,_*.9,g,y-.003,v,s),ai(a,x+.11,p+.09,_,g,y-.018,v,r),zn(a,.07,.06,g,y+_*.36,v+p/2,0,1,!1))})(t,e,0,l,0,i%2||o==="hip"?e*.46:t*.36);for(let x=0;x<(n?2:1);x++){let p=.17+x*.235;zn(a,.13,.11,-t*.29,p,f,0),(x||i%3)&&zn(a,.13,.11,t*.29,p,f,0);for(let g of[-.27,.05,.31])zn(a,.09,g===.05?.06:.1,g*t,p+(g===.05?.02:0),-f,3);for(let g of[-1,1])zn(a,.11,.1,g*u,p,i%2?.05:-.05,g>0?1:2)}let d=i%3?0:t*.27;if(a.box(Wt.frame,.108,.186,.012,d,0,f+.002,0),a.box(["#7a5438","#5d4a3a","#3f6070"][i%3],.084,.17,.02,d,0,f+.002,0),a.box(Wt.glassHi,.018,.1,.022,d-.022,.05,f+.002,0),a.box("#cfc9bb",.17,.016,.1,d,0,f+.05,0),a.box(r,.21,.02,.13,d,.206,f+.055,.004),i%2)for(let x of[-1,1])a.box(Wt.frame,.013,.2,.013,d+x*.09,.006,f+.105,0);return n&&i%3===1&&(a.box("#e7e1d2",t*.62,.016,.12,-t*.12,.266,f+.055,0),Xe(a,[-t*.43,f+.11],[t*.19,f+.11],.28,.066,{top:"#ffffff",panel:"#cfdde0"})),i%4===2&&(a.box(s,.19,.22,e*.66,u+.08,0,.02,.01),zn(a,.1,.09,u+.08,.13,.02+e*.33,0),zn(a,.12,.09,u+.175,.13,.02,1),o==="hip"?ci(a,.28,e*.66+.1,.07,u+.08,.212,.02,r):a.at(u+.09,.25,.02,0,()=>a.box(r,.27,.022,e*.66+.09,0,-.01,0,.005,0,0,-.32))),i%4===3&&(a.box("#a8795c",.07,.2,.07,-t*.24,l+.04,-e*.12,.006),a.box("#8a5f46",.086,.016,.086,-t*.24,l+.235,-e*.12,0)),Od(a,-t*.12,0,-f,3),a.cyl("#e9e6dc",.006,.006,l,-u-.006,0,f-.03,6),a.cyl("#e9e6dc",.006,.006,l,u+.006,0,-f+.03,6),a}function zd({i,w:t,d:e,fl:n,wall:s,awn:r,roof:o}){let a=new ve,l=.05+n*.24,c=e/2,h=t/2,f=se(s,"#ffffff",.6);a.box(se(s,"#6f6a62",.45),t+.02,.04,e+.02,0,0,0,0),a.box(s,t,l,e,0,0,0,.012);for(let d of[-1,1])for(let x of[-1,1])a.box(f,.024,l,.024,d*(h-.006),0,x*(c-.006),0);a.box(Wt.frame,t*.7,.172,.014,-t*.09,.016,c+.001,0),a.box("#e9d9a8",t*.67,.15,.018,-t*.09,.027,c+.001,0),a.box(Wt.glass,t*.67,.1,.02,-t*.09,.077,c+.001,0);for(let d=0;d<4;d++)a.box(Wt.frame,.009,.15,.026,-t*.09+(d/3-.5)*t*.67,.027,c+.001,0);for(let d=0;d<5;d++)a.box(["#d9534a","#f0c24d","#69a657","#ffffff","#5b86b0"][(d+i)%5],.036,.03+d%2*.012,.012,-t*.09+(d/5-.4)*t*.62,.03,c+.008,0);a.box(Wt.frame,.11,.186,.012,t*.36,0,c+.001,0),a.box("#6b4630",.088,.17,.018,t*.36,0,c+.001,0),a.box(Wt.glassHi,.05,.09,.02,t*.36,.06,c+.001,0),a.box("#cfc9bb",t+.02,.014,.1,0,0,c+.05,0);let u=8,m=t*.96;for(let d=0;d<u;d++){let x=d%2?"#fdfaf2":r,p=((d+.5)/u-.5)*m;a.add(new xe(m/u,.01,.15),x,p,.214,c+.068,0,.42,0,1),a.box(x,m/u,.022,.006,p,.166,c+.137,0)}a.box(r,t*.82,.062,.022,0,.248,c+.008,.004),a.box("#fffaf0",t*.5,.012,.025,-t*.05,.273,c+.008,0),a.box("#fffaf0",.034,.034,.025,-t*.35,.262,c+.008,0);for(let d=1;d<n;d++){let x=.17+d*.24;for(let p of[-.3,0,.3])zn(a,t*.2,.11,p*t,x,c,0);for(let p of[-.26,.26])zn(a,t*.18,.1,p*t,x,-c,3);for(let p of[-1,1])zn(a,.13,.1,p*h,x,0,p>0?1:2)}for(let d of[-1,1])zn(a,.12,.09,d*h,.16,-.06,d>0?1:2);if(a.box("#7f8a8e",.085,.16,.014,-t*.25,0,-c-.002,0),Od(a,t*.1,0,-c,3),o)Mi(a,e-.01,t-.01,.17,0,l-.003,0,s,Math.PI/2),ai(a,e+.13,t+.08,.2,0,l-.02,0,o,{ry:Math.PI/2});else{a.box("#b7bab6",t-.03,.01,e-.03,0,l,0,0);for(let d of[-1,1])a.box(f,t+.03,.04,.026,0,l-.01,d*(c-.002),.004),a.box(f,.026,.04,e+.03,d*(h-.002),l-.01,0,.004);a.box("#c9ccc9",.15,.08,.12,t*.2,l+.01,-.08,.006),a.cyl("#9aa3a6",.03,.03,.012,t*.2,l+.088,-.08,12),a.box("#8f979b",.08,.05,.08,-t*.22,l+.01,-.1,.005)}n>1&&(a.box(r,.018,.16,.075,h-.03,.33,c+.045,.003),a.box("#fffaf0",.02,.1,.05,h-.03,.36,c+.045,0));for(let d of[.2])a.cyl("#b06a48",.018,.024,.036,d*t,.012,c+.06,8),a.ball("#5f9e4e",.032,d*t,.07,c+.06,1.1,1,1,1);return a}function Hd({i,w:t,d:e,floors:n,wall:s,acc:r,awn:o}){let a=new ve,l=.1+n*.2,c=e/2,h=t/2,f=se(s,"#ffffff",.55),u=i%2===0;a.box("#aaa69c",t+.03,.05,e+.03,0,0,0,0),a.box(s,t,l,e,0,0,0,.014),u&&a.box(r,t*.2,l+.05,e+.026,t*.39,0,0,.008);let m=u?-t*.1:0,d=u?t*.76:t*.94;a.box(Wt.frame,d,.13,.014,m,.012,c+.001,0),a.box("#e9d9a8",d-.03,.05,.018,m,.02,c+.001,0),a.box(Wt.glass,d-.03,.07,.018,m,.066,c+.001,0);for(let x=0;x<=5;x++)a.box(Wt.frame,.01,.13,.024,m+(x/5-.5)*(d-.03),.012,c+.001,0);a.box(o,d+.02,.02,.1,m,.148,c+.045,.004),a.box(o,d*.6,.034,.02,m,.166,c+.02,.003);for(let x=1;x<n+0;x++){let p=.17+x*.2;if(a.box(f,t+.012,.012,e+.012,0,p-.075,0,0),u){a.box(Wt.frame,d-.02,.11,.012,m,p-.056,c,0);for(let g=0;g<4;g++){let y=m+((g+.5)/4-.5)*(d-.04);a.box(Wt.glass,(d-.04)/4-.02,.096,.016,y,p-.05,c,0),a.box(Wt.glassHi,(d-.04)/4-.02,.024,.0168,y,p+.022,c,0)}a.box("#e2dccd",d,.016,.1,m,p-.068,c+.046,0),a.box(i%4?"#f4efe3":"#b8d0d6",d,.044,.01,m,p-.052,c+.092,0),a.box(Wt.frame,d,.01,.014,m,p-.006,c+.092,0);for(let g of[-.5,0,.5])a.box("#f4efe3",.01,.06,.09,m+g*(d-.01),p-.06,c+.046,0);(x+i)%2&&a.box("#e9e8e1",.05,.035,.026,m-d*.34,p-.058,c+.03,0)}else for(let g=0;g<4;g++)zn(a,t*.16,.11,(g-1.5)*t*.235,p,c,0,1);for(let g=0;g<3;g++)zn(a,t*.15,.1,(g-1)*t*.28-t*.06,p,-c,3);for(let g of[-1,1])for(let y of[-.2,.18])zn(a,.09,.1,g*h,p,y*e,g>0?1:2,0)}for(let x=1;x<n;x++){let p=.09+x*.2;a.box("#98a19f",.16,.01,.1,t*.36,p,-c-.05,0),a.bar("#98a19f",[t*.36+(x%2?.07:-.07),p,-c-.075],[t*.36+(x%2?-.07:.07),p-.2,-c-.075],.05,.01),a.box("#8d9795",.16,.007,.007,t*.36,p+.06,-c-.097,0)}a.box("#c3c6c1",t-.03,.01,e-.03,0,l,0,0);for(let x of[-1,1])a.box(f,t+.024,.045,.024,0,l-.008,x*(c-.002),.004),a.box(f,.024,.045,e+.024,x*(h-.002),l-.008,0,.004);if(a.box(se(s,"#ffffff",.3),t*.26,.12,e*.34,-t*.2,l+.01,-.02,.008),a.box("#8f979b",t*.28,.014,e*.36,-t*.2,l+.128,-.02,0),a.box("#7f8a8e",.06,.09,.01,-t*.2,l+.01,e*.155,0),i%3)a.cyl("#dfe5e6",.055,.055,.08,t*.2,l+.03,.06,14),a.cyl("#c3cccd",.057,.02,.016,t*.2,l+.11,.06,14);else{a.box(o,t*.5,.13,.02,0,l+.05,c-.06,.003),a.box("#fffaf0",t*.4,.03,.023,0,l+.1,c-.06,0);for(let x of[-1,1])a.box("#8f989d",.01,.07,.01,x*t*.2,l,c-.07,0)}for(let x=0;x<3;x++)a.box("#b9c0c1",.06,.05,.05,t*(.02+x*.12),l+.01,-e*.3,.004);return a}function Ch(i=new ve,t="#ffffff"){i.box(t,.122,.044,.26,0,.026,0,.018),i.loft([0,1,2,3,4].map(e=>{let n=e/4,s=[.075,.04,-.03,-.085,-.11][e],r=[.066,.106,.112,.106,.068][e],o=[.05,.044,.043,.044,.05][e];return[[-o-.004,.062,s],[o+.004,.062,s],[o,r,s],[-o,r,s]]}),(e,n)=>n>.1?t:"#4d606e"),i.box(t,.08,.007,.088,0,.108,-.03,.002);for(let e of[-1,1]){for(let n of[-1,1])i.cyl("#2a2e33",.024,.024,.018,e*.055,.015,n*.078,12,0,Math.PI/2),i.cyl("#c9ced0",.012,.012,.021,e*.055,.0135,n*.078,8,0,Math.PI/2);i.box("#fff4cf",.022,.012,.006,e*.042,.046,.129,0),i.box("#d8483c",.022,.012,.006,e*.042,.048,-.129,0),i.box(t,.012,.01,.014,e*.064,.068,.05,0)}return i.box("#5c6468",.1,.012,.262,0,.024,0,0),i}function Gd(){let i=new ve;i.box("#ffffff",.145,.15,.46,0,.026,0,.022),i.box("#3f9a6a",.148,.026,.44,0,.05,0,.004),i.box("#dfe3e2",.12,.012,.36,0,.174,0,.004),i.box("#c5cbca",.08,.02,.12,0,.18,-.08,.005);for(let t of[-1,1]){for(let e=0;e<6;e++)i.box("#4d606e",.006,.05,.052,t*.0725,.1,(e-2.5)*.068,0);i.box("#8f9da6",.0065,.1,.05,t*.073,.044,.17,0);for(let e of[-.14,.14])i.cyl("#2a2e33",.026,.026,.02,t*.064,.016,e,12,0,Math.PI/2),i.cyl("#c9ced0",.012,.012,.023,t*.064,.0145,e,8,0,Math.PI/2);i.box("#fff4cf",.026,.014,.006,t*.05,.05,.23,0),i.box("#d8483c",.02,.02,.006,t*.056,.06,-.23,0)}return i.box("#4d606e",.126,.07,.006,0,.082,.229,0),i.box("#e8913c",.09,.016,.0065,0,.156,.229,0),i.box("#4d606e",.11,.045,.006,0,.1,-.229,0),i}var tn="#cf4630",ls="#a8321f",hs="#dcb44c",qi="#c2bbab",Ls="#a49d8d",Yi="#f6f0e0",Jo="#4f8f7b",kd="#4a5058",Xi="#8a5c3c",Tl="#5f3f2a",Vd=(i,t,e,n=16,s=0)=>[...Array(n+1)].map((r,o)=>{let a=Math.PI*o/n;return[-Math.cos(a)*i,s+Math.sin(a)*t,e]});function Wd(i,t,e,n,s=1,r=tn){i.at(t,e,n,0,()=>{for(let l of[-1,1]){i.cyl(qi,.1*s,.09*s,.03*s,l*.44*s,-.012*s,0,18),i.cyl("#2d2f31",.066*s,.063*s,.1*s,l*.44*s,.018*s,0,18);for(let h=0;h<7;h++){let f=h/7,u=l*(.44-.03*(f+.5/7))*s;i.add(new Ie((.052-.008*(h+1)/7)*s,(.052-.008*h/7)*s,.83/7*s+.001,18,1,!0),r,u,(.1+.83*(h+.5)/7)*s,0,0,0,l*.036,1)}i.box(ls,.026*s,.03*s,.11*s,l*.475*s,.725*s,0,.004)}i.box(r,1.12*s,.058*s,.05*s,0,.71*s,0,.008);let o=16,a=l=>.012*Math.abs(l)+.085*Math.pow(Math.abs(l),3.2);for(let l=0;l<o;l++){let c=l/o*2-1,h=(l+1)/o*2-1,f=.7*s,u=[c*f,(.925+a(c))*s,0],m=[h*f,(.925+a(h))*s,0],d=(x,p)=>[x[0],x[1]+p*s,0];Math.abs(c+h)<1.8&&i.bar(r,d(u,0),d(m,0),.085*s,.052*s),i.bar("#2f3a38",d(u,.044),d(m,.044),.12*s,.038*s),i.bar(se(Jo,"#ffffff",.08),d(u,.068),d(m,.068),.14*s,.014*s)}for(let l of[-1,1])i.bar("#2f3a38",[l*.7*s,(.925+.097+.03)*s,-.062*s],[l*.7*s,(.925+.097+.03)*s,.062*s],.012*s,.05*s);i.box("#2f3a38",.12*s,.13*s,.03*s,0,.775*s,0,.004),i.box(hs,.09*s,.1*s,.036*s,0,.79*s,0,.003),i.box("#23443c",.07*s,.08*s,.04*s,0,.8*s,0,.003)})}function $o(i,t,e,n,s=1){i.at(t,e,n,0,()=>{i.add(new Ie(.045*s,.055*s,.03*s,6),qi,0,.012*s,0),i.cyl(qi,.022*s,.018*s,.11*s,0,.026*s,0,10),i.add(new Ie(.045*s,.028*s,.022*s,6),qi,0,.146*s,0),i.box("#f6e6b0",.036*s,.045*s,.036*s,0,.156*s,0);for(let r of[-1,1])for(let o of[-1,1])i.box(qi,.012*s,.047*s,.012*s,r*.021*s,.156*s,o*.021*s);i.add(new Ie(.012*s,.068*s,.036*s,6),Ls,0,.22*s,0),i.ball(qi,.014*s,0,.246*s,0,1.3,1,1,1)})}function El(i,t,e,n,s,r,o=.05){let a=e-t,l=s-n,c=Math.max(2,Math.round(l/.085)),h=l/c;i.box("#8a8375",a,l+.1,o,(t+e)/2,n-.1,r-o/2,.004);for(let f=0;f<c;f++){let u=t,m=f*5;for(;u<e-.01;){let d=.11+(m*7+f*3)%5*.022;e-u-d<.06&&(d=e-u),i.box([qi,"#b3ab9a","#cbc4b4","#a8a090"][(m*3+f)%4],d-.008,h-.007,.034,u+d/2,n+f*h,r,0),u+=d,m++}}i.box("#d6cfbf",a+.02,.034,o+.05,(t+e)/2,s-.004,r-o/2+.01,.006)}function Ko(i,t,e,n,s,r={}){let o=r.post||tn,a=se(o,"#2a120c",.3),l=r.base==null?.07:r.base,c=r.floor==null?.07:r.floor,h=l+c;if(l&&(i.box(Ls,t+.2,l+.1,e+.2,0,-.1,0,.01),i.box("#d9d2c2",t+.24,.022,e+.24,0,l-.014,0,.006)),c){for(let p=0;p<=n;p++)for(let g of[-1,1])i.box(a,.022,c,.022,(p/n-.5)*(t+.12),l,g*(e/2+.06));i.box(r.deck||"#b98a5c",t+.18,.02,e+.18,0,h-.02,0,.004),i.box(a,t+.19,.018,e+.19,0,h-.036,0)}let f=p=>(p/n-.5)*t,u=s-.03;for(let p=0;p<=n;p++)for(let g of r.open?[-1,1]:[-1,1])i.cyl(o,.017,.016,s,f(p),h,g*e/2,12),i.box(qi,.05,.012,.05,f(p),h-.004,g*e/2,.003);let m=Math.max(1,Math.round(e/(t/n)));for(let p=1;p<m;p++)for(let g of[-1,1])i.cyl(o,.016,.015,s,g*t/2,h,(p/m-.5)*e,12);if(!r.open){i.box(Yi,t-.02,u,e-.024,0,h,0,.003);for(let p of[-1,1])for(let g=0;g<n;g++){let y=(f(g)+f(g+1))/2,v=t/n-.05,_=p*(e/2-.008),M=n%2?g===(n-1)/2:!1;if(!(M&&p>0&&r.gate))if(M){i.box(r.doorC||ls,v,u*.82,.014,y,h,_,.002),i.box("#23292c",.004,u*.8,.017,y,h,_);for(let S=0;S<3;S++)i.box(hs,v*.9,.006,.0165,y,h+u*(.2+S*.25),_)}else{i.box(r.lattice||"#2f6b52",v,u*.4,.012,y,h+u*.36,_);let S=Math.max(4,Math.round(v/.022));for(let b=0;b<S;b++)i.box(se(r.lattice||"#2f6b52","#ffffff",.25),.007,u*.4,.018,y+((b+.5)/S-.5)*v,h+u*.36,_);i.box(o,v+.02,.014,.02,y,h+u*.33,_)}}for(let p of[-1,1])for(let g=0;g<m;g++)i.box(r.lattice||"#2f6b52",.014,u*.36,e/m-.06,p*(t/2-.008),h+u*.38,((g+.5)/m-.5)*e)}for(let p of r.open?[s-.03]:[.02,s*.8,s-.024])for(let g of[-1,1])i.box(o,t+.06,.018,.026,0,h+p,g*e/2,.003),i.box(o,.026,.018,e+.06,g*t/2,h+p,0,.003);let d=h+s;for(let p of[-1,1])for(let g=0;g<=n*2;g++){let y=(g/(n*2)-.5)*t;i.box(g%2?Yi:o,.032,.02,.05,y,d,p*(e/2+.008),.003),i.box(o,.05,.014,.075,y,d+.019,p*(e/2+.018),.003),i.box(hs,.014,.012,.006,y,d+.02,p*(e/2+.058))}if(i.box(a,t+.1,.034,e+.1,0,d,0,.004),r.rail){let p=t/2+.075,g=e/2+.075,y=r.gap||.14,v={top:o,post:o,pitch:.07};for(let[_,M]of[[[-p,g],[-y,g]],[[y,g],[p,g]],[[-p,-g],[p,-g]],[[-p,-g],[-p,g]],[[p,-g],[p,g]]])Xe(i,_,M,h,.052,v);for(let _ of[-1,1])for(let M of[-1,1])i.ball(hs,.013,_*p,h+.07,M*g,1.3,1,1,1)}r.steps&&ki(i,"#c9c2b2",r.steps,0,0,e/2+.1+h*1.25,h,e/2+.09,Math.max(2,Math.round(h/.036)),{base:-.05});let x=r.roof||{};return Go(i,t+(x.ox||.3),e+(x.oz||.34),x.h||.26,0,d+.03,0,x.c||Jo,Object.assign({wood:a,wall:Yi},x)),d}function Xd(i){let t=new ve,e=-.86;t.box("#d8d0bd",1.5,.03,.98,0,-.015,.02,.006);for(let a=0;a<9;a++)for(let l=0;l<3;l++)t.box(["#e3dccb","#cfc7b3","#dad2c0"][(a*2+l)%3],.13,.008,.1,(l-1)*.136+(a%2?.03:-.03),.013,.48-a*.106,.002);t.at(0,.015,.02,0,()=>Ko(t,.54,.4,3,.2,{open:!0,rail:!0,base:.05,floor:.06,steps:.2,roof:{h:.23,ox:.28,oz:.3,gable:.62}})),t.at(.56,.015,.28,0,()=>{t.box(qi,.16,.05,.1,0,0,0,.008),t.box("#7fc0cf",.13,.004,.07,0,.049,0);for(let a of[-1,1])for(let l of[-1,1])t.box(Xi,.014,.17,.014,a*.09,0,l*.06);Go(t,.3,.24,.09,0,.165,0,Jo,{gable:1,lite:!0,th:.016,wood:Xi})});for(let a of[-1,1])for(let l of[.42,.16,-.3])a>0&&l>.1||$o(t,a*.62,.01,l,1.05);let n=13,s=-.42,r=e-.04;ki(t,"#d3ccbc",.52,0,0,s,i,r,n,{base:-.05});for(let a of[-1,1]){let l=a*.3;t.tris(Ls,a>0?[[[l+.04,-.05,s+.04],[l+.04,-.05,r],[l+.04,i+.03,r]],[[l+.04,-.05,s+.04],[l+.04,i+.03,r],[l+.04,.05,s+.04]]]:[[[l-.04,-.05,s+.04],[l-.04,i+.03,r],[l-.04,-.05,r]],[[l-.04,-.05,s+.04],[l-.04,.05,s+.04],[l-.04,i+.03,r]]]),t.bar("#d9d2c2",[l,.045,s+.05],[l,i+.035,r],.08,.05),t.box("#d9d2c2",.09,.09,.07,l,-.03,s+.06,.01);for(let c=0;c<=5;c++){let h=c/5;t.box(ls,.012,.09,.012,l,h*i+.06,s+(r-s)*h)}t.bar(tn,[l,.15,s],[l,i+.15,r],.014,.014)}El(t,-1.16,-.34,0,i,e+.02),El(t,.34,1.16,0,i,e+.02),t.at(-1.16,0,e-.62,-Math.PI/2,()=>El(t,-.62,.64,.1,i,0)),t.at(1.16,0,e-.62,Math.PI/2,()=>El(t,-.64,.62,.1,i,0)),t.box("#e6dfcd",2.3,.03,1.3,0,i-.02,e-.63,.004),t.box("#cfc7b5",.34,.008,1,0,i+.008,e-.5),t.at(0,i+.01,e-.17,0,()=>{t.box(Ls,.72,.03,.3,0,0,0,.006);for(let l of[-.29,-.1,.1,.29])for(let c of[-.1,.1])t.cyl(tn,.018,.017,.2,l,.03,c,12);for(let l of[-1,1]){t.box(Yi,.17,.17,.012,l*.195,.03,0),t.box(Yi,.012,.17,.18,l*.285,.03,0);for(let c=0;c<6;c++)t.box(ls,.007,.12,.01,l*.195+(c-2.5)*.026,.04,.1);t.box(tn,.18,.014,.016,l*.195,.16,.1)}for(let l of[-.1,.1]){t.box(tn,.66,.02,.028,0,.23-.03,l,.003);for(let c=0;c<9;c++)t.box(c%2?Yi:tn,.034,.022,.05,(c-4)*.074,.23-.008,l*1.08,.003),t.box(tn,.05,.014,.08,(c-4)*.074,.23+.012,l*1.2,.003)}t.box(ls,.76,.022,.36,0,.23+.026,0,.004),Xe(t,[-.37,.17],[.37,.17],.23+.048,.045,{top:tn,post:tn,pitch:.05}),Xe(t,[-.37,-.17],[.37,-.17],.23+.048,.045,{top:tn,post:tn,pitch:.05});for(let l of[-1,1])Xe(t,[l*.37,-.17],[l*.37,.17],.23+.048,.045,{top:tn,post:tn,pitch:.05});t.at(0,.23+.048,0,0,()=>Ko(t,.56,.2,5,.14,{base:0,floor:0,roof:{h:.23,ox:.36,oz:.36,gable:.7}})),t.box("#2f3a38",.09,.07,.02,0,.23+.12,.13,.004),t.box(hs,.06,.045,.024,0,.23+.133,.13,.003)});let o=(a,l,c,h)=>t.at(a,i+.01,l,h,()=>{let f=Math.round(c/.11);t.box(Ls,c,.03,.15,0,0,0,.004),t.box(Yi,c-.01,.15,.012,0,.03,-.045);for(let u=0;u<=f;u++)for(let m of[-.05,.052])t.cyl(tn,.011,.011,.155,(u/f-.5)*(c-.02),.03,m,8);for(let u=0;u<f;u+=2)t.box("#2f6b52",.07,.055,.016,((u+.5)/f-.5)*(c-.02),.085,-.045);t.box(tn,c,.014,.022,0,.172,.052),Go(t,c+.08,.26,.085,0,.18,0,Jo,{gable:1,lite:!0,flare:.12,th:.016,wood:ls,pitch:.05})});for(let a of[-1,1])o(a*.72,e-.17,.7,0),o(a*1.02,e-.62,.8,a>0?-Math.PI/2:Math.PI/2);t.at(0,i+.01,e-.84,0,()=>{let a=Ko(t,.98,.4,5,.2,{rail:!0,base:.05,floor:.07,steps:.26,gap:.16,roof:{h:.36,ox:.4,oz:.42,gable:.64,flare:.22}});for(let l of[-1,1])t.cyl(tn,.015,.015,a-.01,l*.17,0,.37,12);t.box(tn,.4,.022,.024,0,a-.045,.37,.003),Go(t,.52,.2,.06,0,a-.022,.36,Jo,{gable:1,lite:!0,th:.016,flare:.3,wood:ls});for(let l of[-1,1])for(let c of[0,1])t.bar(hs,[l*.3,a+.4,0],[l*(.3+(c?.05:-.05)),a+.5,0],.012);for(let l=-2;l<=2;l++)t.cyl(hs,.014,.014,.05,l*.11,a+.418,-.025,8,Math.PI/2)});for(let a of[-1,1])$o(t,a*.4,i+.01,e-.42,1),Ge(t,"pine",a*.86,e-1.12,.13,null,i,4+a),Ge(t,"bush",a*.62,e-.02,.05,"#5d8f48",i,11+a);return t}function qd(){let i=new ve,t=(s,r)=>[...Array(40)].map((o,a)=>{let l=a/40*Math.PI*2,c=s*(1+.07*Math.sin(l*3+.6)+.05*Math.cos(l*2));return[Math.cos(l)*c,r,Math.sin(l)*c*.68]}),e=(s,r)=>{let o=t(s,r);return o.push(o[0]),o};i.sheet("#4fa3b5",[e(.001,.012),e(.4,.012),e(.62,.012)],!0),i.sheet("#7cc6cf",[e(.5,.0145),e(.62,.0145)],!0),i.sheet("#8a8474",[e(.62,0),e(.63,.05)],!1),t(.66,.02).forEach(([s,,r],o)=>{o%40!==0&&i.ball(["#b9b2a2","#a39c8c","#cbc4b4"][o%3],.036+o%4*.006,s,.018,r,.7,1.1,1,1)});for(let[s,r,o]of[[-.3,.12,.05],[-.22,.2,.035],[.22,-.18,.045],[.32,-.1,.035],[.28,.2,.04]])i.cyl("#5f9e4e",o,o,.004,s,.015,r,14),o>.04&&(i.ball("#f3b3c6",.016,s+.012,.03,r,.8,1,1,1),i.ball("#ffffff",.009,s+.012,.04,r,1,1,1,1));let n=s=>[(s-.5)*.92,.02+.17*Math.sin(Math.PI*s),0];for(let s=0;s<14;s++){let r=n(s/14),o=n((s+1)/14);i.at(0,0,0,0,()=>{i.bar(s%2?"#c99a68":"#b98a5c",r,o,.17,.018);for(let a of[-1,1])i.bar(tn,[r[0],r[1]+.075,a*.085],[o[0],o[1]+.075,a*.085],.013),i.bar(ls,[r[0],r[1]+.036,a*.085],[o[0],o[1]+.036,a*.085],.009),s%2===0&&i.box(tn,.013,.085,.013,r[0],r[1],a*.085)})}for(let s of[-1,1])for(let r of[-1,1])i.box(tn,.022,.12,.022,s*.46,0,r*.085,.004),i.ball(hs,.015,s*.46,.13,r*.085,1.2,1,1,1);return Ge(i,"pine",.52,-.42,.13,null,0,6),Ge(i,"cherry",-.5,-.5,.13,"#f3b9c9",0,9),i}function Yd(){let i=new ve;i.box(Ls,1.3,.3,1.06,0,-.27,0,.012),i.box("#d8d1c0",1.32,.022,1.08,0,.016,0,.005),i.at(0,.036,-.04,0,()=>Ko(i,.86,.58,5,.24,{post:Xi,deck:"#a87a50",lattice:"#6b4a32",doorC:Tl,rail:!0,base:.05,floor:.07,steps:.26,gap:.16,roof:{c:kd,h:.4,ox:.4,oz:.42,gable:.6,flare:.24}}));for(let t of[-1,1])$o(i,t*.5,.03,.44,1.15);return Ge(i,"pine",-.6,-.42,.13,null,.02,3),Ge(i,"round",.62,-.4,.12,"#cc6b38",.02,5),i}function Zd(){let i=new ve;i.box(Ls,.86,.3,.42,0,-.27,0,.012);for(let t of[-.27,-.09,.09,.27])for(let e of[-.09,.09])i.cyl(Xi,.018,.017,.23,t,.03,e,12);for(let t of[-1,1]){i.box(Yi,.16,.19,.012,t*.18,.03,0),i.box(Yi,.012,.19,.16,t*.265,.03,0);for(let e=0;e<5;e++)i.box(Tl,.008,.15,.01,t*.18+(e-2)*.03,.03,.09)}return i.box(Tl,.68,.024,.3,0,.26,0,.004),Xe(i,[-.33,.145],[.33,.145],.282,.042,{top:Xi,post:Xi,pitch:.05}),Xe(i,[-.33,-.145],[.33,-.145],.282,.042,{top:Xi,post:Xi,pitch:.05}),i.at(0,.282,0,0,()=>Ko(i,.5,.18,3,.13,{post:Xi,lattice:"#6b4a32",doorC:Tl,base:0,floor:0,roof:{c:kd,h:.24,ox:.36,oz:.36,gable:.66,flare:.24}})),i}function Ih(i,t,e=!1){let n=new ve;if(e)return gy(n,t[1]<0?-1:1),n;let s=2,r=.54,o=.215,a=.05+o*3,l=i.wall||"#f7f1e2",c="#fffdf6",h=i.bays||8;n.box("#b9b2a4",s+.05,.3,r+.05,0,-.26,0,.008),n.box(l,s,a,r,0,0,0,.012),n.box(se(l,"#7d766a",.4),s+.012,.05,r+.012,0,0,0,.004);let f=i.tower*s,u=(d,x)=>x>0&&(Math.abs(d)<.2||Math.abs(d-f)<.17);for(let d of[1,-1]){for(let x=0;x<3;x++){let p=.05+x*o;n.box(c,s+.02,.016,.05,0,p+o-.022,d*(r/2+.014),.003),n.box("#e0dac9",s+.01,.012,.026,0,p+.052,d*(r/2+.006));for(let g=0;g<h;g++){let y=((g+.5)/h-.5)*(s-.06);if(u(y,d))continue;let v=(s-.06)/h-.045;n.box(Wt.glass,v,.112,.01,y,p+.064,d*(r/2-.001)),n.box(Wt.glassHi,v,.03,.0112,y,p+.142,d*(r/2-.001));for(let _ of[-.5,-.17,.17,.5])n.box(c,.007,.114,.018,y+_*v,p+.063,d*r/2);n.box(c,v,.007,.018,y,p+.138,d*r/2),(g*5+x*3)%7===2&&n.box("#f3ead0",v*.3,.1,.0116,y-v*.33,p+.07,d*(r/2-.001))}}for(let x=0;x<=h;x++){let p=(x/h-.5)*(s-.05);u(p,d)||n.box(c,.03,a,.036,p,0,d*(r/2+.008),.004)}}for(let d of[-1,1])for(let x=0;x<3;x++)ee(n,.12,.1,d*s/2,.05+x*o+.12,-.12,d>0?1:2);for(let d=0;d<3;d++){let x=.05+d*o,p=s/2+.075;d&&(n.box("#9fa8a6",.14,.014,.2,p,x-.007,.13,.002),Xe(n,[p+.065,.03],[p+.065,.23],x,.07,{top:"#8d9795",post:"#8d9795"}),n.bar("#9fa8a6",[p,x-.004,.03],[p,x-o+.01,-.2],.1,.014),n.bar("#8d9795",[p+.06,x+.07,.03],[p+.06,x-o+.08,-.2],.01)),vi(n,s/2,x,.14,{ry:Math.PI/2,w:.07,h:.14,color:"#7a94a0"})}n.box(l,.42,.24,.12,0,0,r/2+.05,.008),n.box("#33424c",.32,.16,.012,0,.022,r/2+.108);for(let d of[-.12,-.04,.04,.12])n.box(Wt.glassHi,.066,.13,.014,d,.026,r/2+.108,.002);n.box(i.roof,.54,.026,.24,0,.23,r/2+.12,.006);for(let d of[-.23,.23])n.box(c,.026,.23,.026,d,0,r/2+.21,.004);n.box("#cfc9bb",.56,.02,.24,0,0,r/2+.16,.004);for(let d=1;d<3;d++)ee(n,.24,.1,0,.05+d*o+.12,r/2,0,{n:3});n.box(i.acc,.3,a+.26,.42,f,0,.1,.012),n.box(c,.34,.03,.46,f,a+.255,.1,.006),n.box(Wt.glass,.09,a-.16,.012,f,.1,.309);for(let d=0;d<=7;d++)n.box(c,.1,.008,.018,f,.1+d*(a-.16)/7,.31);for(let d of[-1,1])n.box(c,.01,a-.15,.02,f+d*.05,.095,.31);n.cyl("#3b444a",.082,.082,.018,f,a+.125,.313,28,Math.PI/2),n.cyl("#fffdf4",.07,.07,.024,f,a+.122,.313,28,Math.PI/2);for(let d=0;d<12;d++){let x=d*Math.PI/6;n.box("#3b444a",.005,.01,.003,f+Math.sin(x)*.056,a+.129+Math.cos(x)*.056,.3265)}n.bar("#22292e",[f,a+.134,.328],[f+.028,a+.158,.328],.004,.007),n.bar("#22292e",[f,a+.134,.3285],[f-.012,a+.182,.3285],.004,.005),n.box("#cfd2ca",s-.05,.012,r-.05,0,a,0);for(let d of[-1,1])n.box(i.roof,s+.05,.05,.05,0,a-.006,d*r/2,.008),n.box(i.roof,.05,.05,r+.05,d*s/2,a-.006,0,.008);for(let d of[-1,1])Xe(n,[-s/2+.03,d*(r/2-.02)],[s/2-.03,d*(r/2-.02)],a+.04,.09,{top:"#b7c2bf",post:"#b7c2bf",pitch:.12});for(let d of[-1,1])Xe(n,[d*(s/2-.03),-r/2+.02],[d*(s/2-.03),r/2-.02],a+.04,.09,{top:"#b7c2bf",post:"#b7c2bf",pitch:.12});let m=f>0?-1:1;n.box("#e3e6e4",.16,.11,.14,m*.66,a+.05,-.06,.012);for(let d of[-1,1])for(let x of[-1,1])n.box("#8f989d",.012,.05,.012,m*.66+d*.06,a,-.06+x*.05);for(let d=0;d<3;d++)n.box("#c4cbca",.07,.06,.06,m*(.2+d*.1),a+.01,-.1,.006);for(let d=0;d<3;d++)n.box("#2f4d72",.13,.008,.16,m*(.2+d*.14),a+.06,.1,.002,0,.3);n.cyl("#e9ece9",.006,.005,.3,m*.9,a+.03,.14,8),n.sheet("#ffffff",[[0,1,2,3,4].map(d=>[m*.9+d*.03,a+.32,.14+Math.sin(d)*.008]),[0,1,2,3,4].map(d=>[m*.9+d*.03,a+.24,.14+Math.sin(d)*.008])],!1),n.sheet(i.roof,[[0,1,2,3,4].map(d=>[m*.9+d*.03,a+.32,.138+Math.sin(d)*.008]),[0,1,2,3,4].map(d=>[m*.9+d*.03,a+.24,.138+Math.sin(d)*.008])],!0),n.at(-1.32,0,0,0,()=>{n.box("#b9b2a4",.5+.04,.3,.74+.04,0,-.26,0,.008),n.box("#f1e8d4",.5,.34,.74,0,0,0,.01);for(let v of[-1,1])for(let _=0;_<=5;_++)n.box(c,.022,.34,.026,v*.5/2,0,(_/5-.5)*(.74-.03),.004);for(let v of[-1,1])for(let _=0;_<5;_++)n.box(Wt.glass,.012,.07,.74/5-.045,v*.5/2,.34-.11,((_+.5)/5-.5)*(.74-.03)),n.box(c,.018,.008,.74/5-.045,v*.5/2,.34-.079,((_+.5)/5-.5)*(.74-.03));let g=(v,_,M)=>Vd(v,_,M,16,.34-.004),y=[...Array(7)].map((v,_)=>(_/6-.5)*(.74+.09));n.sheet(i.roof,y.map(v=>g(.5/2+.05,.16,v)),!1);for(let v of[-1,1]){let _=v*.415;n.sheet(c,[g(.5/2+.05,.16,_),g(.5/2+.026,.138,_)],v<0);let M=g(.5/2,.138,v*.74/2);for(let S=0;S<16;S++)n.tris("#f1e8d4",[v>0?[M[S+1],M[S],[0,.34-.004,v*.74/2]]:[M[S],M[S+1],[0,.34-.004,v*.74/2]]]);n.box(Wt.glass,.2,.05,.012,0,.34+.03,v*.74/2),n.box(c,.21,.007,.018,0,.34+.052,v*.74/2)}for(let v=0;v<=7;v++){let _=Vd(.303,.164,(v/7-.5)*.81,12,.338);for(let M=0;M<12;M++)n.bar(se(i.roof,"#ffffff",.2),_[M],_[M+1],.01,.007)}n.box("#7a94a0",.2,.2,.014,0,0,.74/2+.004,.003),n.box(c,.006,.2,.018,0,0,.74/2+.004),n.box(i.roof,.28,.02,.12,0,.215,.74/2+.05,.004);for(let v of[-.16,.16])ee(n,.07,.08,v,.13,.74/2,0);n.box(i.roof,.1,.016,.14,.5/2+.04,.2,.02,.003)});for(let d of[-1,1])n.box("#c8b89a",.06,.14,.06,d*.24,0,.72,.008),n.box(c,.072,.014,.072,d*.24,.138,.72,.003),n.box("#cfc6b2",d<0?.9:.62,.075,.034,d*(d<0?.74:.6),0,.72,.006);n.box("#3f4a50",.006,.05,.03,-.24,.07,.753);for(let d=0;d<8;d++)n.box("#6d7a80",.006,.1,.008,.02+d*.026,.004,.7);n.box("#6d7a80",.2,.007,.01,.11,.1,.7),n.box("#d9d2c0",.3,.01,.42,0,0,.55,.002);for(let[d,x,p]of[[-.88,.6,.13],[-.52,.58,.12],[.5,.58,.125],[.84,.56,.13]])Ge(n,i.tree==="green"?"round":"cherry",d,x,p,i.tree==="green"?"#6cab54":"#f3b9c9",0,Math.round(d*20+40));for(let d of[-.7,.28,.66])Ge(n,"bush",d,.4,.045,"#5d9a4c",0,Math.round(d*30+60));return n}function gy(i,t){i.box("#8d8372",1.84+.06,.3,1.12+.06,0,-.285,0,.008),i.box("#d3b487",1.84,.02,1.12,0,.004,0,.003);let s=(a,l,c,h,f=.4)=>{let u=m=>[...Array(49)].map((d,x)=>{let p=x/48*Math.PI*2;return[Math.cos(p)*m+(Math.cos(p)>=0?f:-f),c,Math.sin(p)*m]});i.sheet(h,[u(a),u(l)],!0)};s(.28,.45,.0262,"#c08a5c");for(let a of[.28,.336,.394,.45])s(a-.004,a+.004,.0275,"#fdfaf0");i.box("#fdfaf0",.006,.002,.17,.1,.0262,.365),i.box("#fdfaf0",.006,.002,.5,0,.0245,0),s(.088,.095,.0265,"#fdfaf0",0);for(let a of[-1,1]){let l=a*.58;for(let c of[-.09,.09])i.cyl("#ffffff",.006,.006,.1,l,.024,c,8),i.bar("#e9ece9",[l,.122,c],[l+a*.06,.026,c],.005);i.bar("#ffffff",[l,.124,-.094],[l,.124,.094],.012);for(let c=1;c<5;c++)i.bar("#dfe4e2",[l,.122,-.09+c*.036],[l+a*.06,.026,-.09+c*.036],.0025)}for(let a=0;a<4;a++)i.cyl("#8f989d",.006,.006,.07+(a>1?.03:0),-.3+a*.11,.02,-.51,8);i.bar("#8f989d",[-.3,.088,-.51],[-.19,.088,-.51],.008),i.bar("#8f989d",[-.08,.118,-.51],[.03,.118,-.51],.008);let r="#5f8f78",o=(a,l,c,h)=>{Xe(i,a,l,.02,c,{top:r,post:r,pitch:h});let f=Math.round(c/.035);for(let u=1;u<f;u++)i.bar(se(r,"#ffffff",.25),[a[0],.02+u*c/f,a[1]],[l[0],.02+u*c/f,l[1]],.003)};o([-1.84/2,t*1.12/2],[1.84/2,t*1.12/2],.11,.14);for(let a of[-1,1])o([a*1.84/2,-1.12/2],[a*1.84/2,1.12/2],.11,.14);o([1.84/2-.42,t*(1.12/2-.002)],[1.84/2,t*(1.12/2-.002)],.24,.14),o([1.84/2-.002,t*(1.12/2-.36)],[1.84/2-.002,t*1.12/2],.24,.12);for(let a of[-.82,-.6])Ge(i,"round",a,t*.46,.1,"#69a657",.02,Math.round(a*40+90))}function Jd(i){let s="#9b4c3b",r="#f3ead6";i.box("#b9b2a4",.86+.05,.34,1.7+.05,0,-.3,0,.01),i.box(r,.86,.44,1.7,0,0,0,.014),i.box("#b98a6a",.86+.014,.1,1.7+.014,0,0,0,.005),i.box("#fffaf0",.86+.02,.016,1.7+.02,0,.1,0,.003),ci(i,1.7+.16,.86+.16,.3,0,.44-.01,0,s,{ry:Math.PI/2,end:.8});for(let o of[-1,1])for(let a=-2;a<=2;a++)o>0&&Math.abs(a)<1||ee(i,.15,.19,o*.86/2,.255,a*.32,o>0?1:2,{bar:.2});for(let o of[0,3])for(let a of[-.22,.22])ee(i,.15,.19,a,.255,(o?-1:1)*1.7/2,o,{bar:.2});for(let o of[-1,1])for(let a of[-.42,.42])i.at(o*.27,.44+.09,a,o>0?Math.PI/2:-Math.PI/2,()=>{i.box(r,.13,.1,.13,0,0,0,.004),ee(i,.07,.055,0,.052,.066,0,{noSill:!0}),ci(i,.19,.2,.06,0,.096,.01,s)});i.at(.86/2+.1,0,0,Math.PI/2,()=>{i.box(r,.54,.4,.2,0,0,-.02,.01),i.tris(r,[[[-.29,.4,.081],[.29,.4,.081],[0,.62,.081]]]);let o=[[-.33,.375],[0,.65],[.33,.375]];for(let a=0;a<2;a++){let[l,c]=[o[a],o[a+1]];for(let h=0;h<5;h++)i.bar(h%2?"#a9553f":s,[l[0],l[1],-.4+h*.105],[c[0],c[1],-.4+h*.105],.107,.03);i.bar("#fffaf0",[l[0],l[1]-.012,.128],[c[0],c[1]-.012,.128],.016,.05)}i.cyl("#6e3226",.05,.05,.01,0,.475,.082,24,Math.PI/2),i.cyl("#fffdf4",.04,.04,.014,0,.473,.082,24,Math.PI/2),i.bar("#22292e",[0,.48,.0925],[.016,.492,.0925],.003),i.bar("#22292e",[0,.48,.0928],[-.006,.508,.0928],.003),i.box("#33424c",.38,.24,.012,0,.01,.081);for(let a of[-.13,0,.13])i.box(Wt.glassHi,.105,.2,.014,a,.016,.082,.002);i.box("#6b6f75",.62,.026,.26,0,.29,.19,.006);for(let a of[-.27,.27])i.cyl("#6b6f75",.012,.012,.29,a,0,.29,10);i.box("#ffffff",.34,.05,.014,0,.33,.09,.003),i.box("#d5cfc0",.7,.02,.34,0,-.004,.22,.004)})}function Kd(i){let t="#f3ead6";i.box("#b9b2a4",.32,.14,.32,0,-.08,0,.012),i.box("#b98a6a",.25,.14,.25,0,.05,0,.01),i.box(t,.21,1-.1,.21,0,.1,0,.012);for(let n of[-1,1])for(let s of[-1,1])i.box("#fffaf0",.034,1-.1,.034,n*.098,.1,s*.098,.006);i.box("#d9cdb4",.29,.034,.29,0,1-.005,0,.008),ci(i,.32,.32,.3,0,1+.02,0,"#7a3e33",{end:1}),i.cyl("#d9b54a",.006,.004,.09,0,1+.34,0,8),i.ball("#d9b54a",.016,0,1+.36,0,1,1,1,1);for(let n=0;n<4;n++)i.at(0,0,0,n*Math.PI/2,()=>{i.cyl("#7a3e33",.084,.084,.012,0,1-.146,.106,28,Math.PI/2),i.cyl("#fffdf4",.072,.072,.018,0,1-.149,.106,28,Math.PI/2);for(let s=0;s<12;s++){let r=s*Math.PI/6;i.box("#3b444a",.005,.012,.003,Math.sin(r)*.058,1-.146+Math.cos(r)*.058,.1155)}i.bar("#22292e",[0,1-.14,.117],[.03,1-.12,.117],.004,.008),i.bar("#22292e",[0,1-.14,.1175],[-.008,1-.088,.1175],.004,.006),ee(i,.055,.13,0,.42,.105,0,{noSill:!0})})}var Ph={cream:"#f1e8d4",white:"#f7f5ef",vermilion:"#d4452f",copper:"#4d8a76",tile:"#474b52",wood:"#7a4f33",stone:"#bdb6a6",glass:"#5a83a0",bronze:"#5f8a78",brick:"#7a3e33"},Be=(i,t,e,n)=>Math.max(i,t,e)>.7&&Math.min(i,t,e)>.2?Vi(i,t,e,n,2):Math.min(i,t,e)<.045?new xe(i,t,e):Vi(i,t,e,n,1),xy=(i,t,e)=>({d:i.nearestPath(t,e).d-Bn}),Lh=new Map;function wl(i,t){let e=i+JSON.stringify(t||{});return Lh.has(e)||Lh.set(e,pn(i,t)),Lh.get(e)}function $d(i){let{group:t,H:e,occupy:n,label:s,L:r,shade:o}=i,a=(x,p,g,y,v,_=0,M)=>{let S=new te(x,typeof p=="string"?wl(p,M):p);return S.position.set(g,y,v),S.rotation.y=_,S.castShadow=!0,S.receiveShadow=!0,t.add(S),S},l=(x,p,g,y,v)=>{o(x,g,.6);let _=new ve;v(_),Tr(i.B,_,x,p,g,y)},c=(x,p,g)=>(y,v)=>[x+Math.cos(g)*y+Math.sin(g)*v,p-Math.sin(g)*y+Math.cos(g)*v],h=(x,p,g=.22,y="#5f9e4e")=>{let v=e(x,p);a(Sd().scale(.05,g*1.3,.05),"#7a5a3c",x,v,p),a(_h(Math.floor(x*7+p*13)).scale(g,g*.9,g),y,x,v+g*1.6,p)};{let[x,p]=r.scenery.kamakura,g=.06,y=c(x,p,g),v=e(x,p);l(x,v,p,g,Jd);{let[b,E]=y(1,-.72);l(b,e(b,E),E,g,Kd),n(b,E,.2)}let _=-1.1;a(Be(.26,.1,3,.03),"#c9c4b8",_-.38,e(_-.38,p)+.05,p+.4,.02),a(Be(.32,.03,2.6,.015),"#7c8790",_-.38,e(_-.38,p)+.42,p+.4,.02);for(let b=-1;b<=1;b++)a(new Ie(.015,.015,.32,6),"#7c8790",_-.38,e(_-.38,p)+.26,p+.4+b*1);t.add(i.train(_,p+1.4,Math.PI+.02,4,"#f2ede2","#2f5fa8"));let[M,S]=y(.85,.3);a(Be(.55,.025,1.4,.01),"#cfc9bb",M,e(M,S)+.012,S,g),a(Be(.16,.16,.5,.05),"#ffffff",M-.05,e(M,S)+.1,S+.35,g),a(Be(.162,.05,.5,.02),"#2f9a5e",M-.05,e(M,S)+.06,S+.35,g);for(let b of[-.3,-.55])a(Be(.1,.08,.18,.03),"#f2c230",M+.1,e(M,S)+.05,S+b,g);h(M+.15,S+.05,.13),n(x,p,1.25),n(M,S,.6),s("\u938C\u5009\u99C5",x,v+1.5,p)}let f=(x,p,g,y=0)=>{let v=i.monoY(x,p),_=i.monoDir(x,p),M=Math.atan2(_.x,_.z),S=c(x,p,M);l(x,v,p,M,b=>Nd(b,(E,C)=>e(...S(E,C))-v,y)),y?(n(...S(0,y*1.2),.8),n(...S(0,0),.65),n(...S(0,-y*.7),.6)):(n(x,p,.75),n(...S(.98,.12),.45)),s(g,x,v+.55,p)};{let x=i.mono,p=x[5],g=x[x.length-6];f(r.scenery.stationWest[0],r.scenery.stationWest[1],"\u897F\u938C\u5009\u99C5"),f(p.x,p.z,"\u5927\u8239\u99C5\uFF08\u30E2\u30CE\u30EC\u30FC\u30EB\uFF09",-1),f(g.x,g.z,"\u6E58\u5357\u6C5F\u306E\u5CF6\u99C5",1)}{let p=r.shrine,g=p?p.y:e(4.95,-.45),y=p?p.up:.75,v=g+y;for(let[S,b]of[[8.2,.8],[4.9,.7],[.35,.66]])l(4.95,e(4.95,S),S,0,E=>Wd(E,0,0,0,b));l(4.95,g,-.45,0,S=>{let b=Xd(y);S.list.push(...b.list)});let _=6.3,M=.5;l(_,e(_,M),M,0,S=>S.list.push(...qd().list));for(let S=7.1;S>1;S-=1.05)for(let b of[-1,1])l(4.95+b*.165,e(4.95,S)+.06,S,0,E=>$o(E,0,0,0,.62));n(_,M,.8),n(4.95,-1.55,1.4),n(4.95,-2.2,1.3),n(4.95,-.45,.75),s("\u9DB4\u5CA1\u516B\u5E61\u5BAE",4.95,v+1.35,-1.6)}{let g=e(-2.4,6.4),y=.15,v=wl(Ph.bronze,{roughness:.5,metalness:.35});a(Be(.95,.1,.85,.03),Ph.stone,-2.4,g+.05,6.4,y),a(new Ie(.42,.46,.12,24),"#9f998a",-2.4,g+.16,6.4);let _=new Ne,M=(S,b,E,C,T=1,I=1,P=1)=>{let z=new te(S,v);return z.position.set(b,E,C),z.scale.set(T,I,P),z.castShadow=!0,_.add(z),z};M(new $e(.36,28,16),0,.12,.06,1.25,.36,.85);for(let S of[-1,1])M(new $e(.13,20,12),S*.3,.12,.2,1.2,.6,1);M(new $e(.23,28,18),0,.37,-.05,1.08,1.2,.74),M(new $e(.19,24,14),0,.5,-.07,1.5,.55,.85),M(new $e(.11,18,10),0,.2,.18,1.35,.45,.8),M(new $e(.115,24,16),0,.71,-.03,1,1.12,1),M(new En(.11,2),0,.76,-.045,1.04,.85,1.02),M(new $e(.055,16,10),0,.84,-.05,1.1,.8,1.1);for(let S of[-1,1])M(new so(.02,.1,4,8),S*.112,.68,-.02);_.position.set(-2.4,g+.22,6.4),_.rotation.y=y,_.scale.setScalar(1.25),t.add(_),n(-2.4,6.4,.8),s("\u9577\u8C37\u306E\u5927\u4ECF",-2.4,g+1.35,6.4)}{let g=new $e(1,48,24,0,Math.PI*2,0,Math.PI/2),y=g.attributes.position,v=[];for(let T=0;T<y.count;T++){let I=y.getX(T),P=y.getY(T),z=y.getZ(T),F=1+.08*Math.sin(I*7+z*5)+.05*Math.sin(z*11);y.setXYZ(T,I*F,P*F,z*F);let Y=new kt(P<.18?"#b9a98a":P<.3?"#8aa35a":"#4f8a45");v.push(Y.r,Y.g,Y.b)}g.setAttribute("color",new Kt(v,3)),g.computeVertexNormals();let _=new te(g,pn("#ffffff",{vertexColors:!0,roughness:.95}));_.scale.set(2.1,.95,1.5),_.position.set(-20.5,-.12,14.4),_.castShadow=_.receiveShadow=!0,t.add(_);let M=_y(5);for(let T=0;T<26;T++){let I=M()*Math.PI*2,P=Math.sqrt(M())*.85,z=-20.5+Math.cos(I)*P*2,F=14.4+Math.sin(I)*P*1.4,Y=-.12+.95*Math.sqrt(Math.max(0,1-P*P))-.05,$=.16+M()*.1;a(Md().scale($,$,$),M()<.5?"#3f7d43":"#4f8f4a",z,Y+$*.6,F,M()*6)}let S=.83;a(new Ie(.035,.07,1,16),"#e8e8e6",-20.5+.2,S+.5,14.4-.1),a(new Ie(.17,.12,.08,24),"#d8dade",-20.5+.2,S+.98,14.4-.1),a(new Ie(.06,.06,.12,16),"#bfe3f2",-20.5+.2,S+1.08,14.4-.1,0,{roughness:.1,metalness:.3}),a(new $e(.06,16,8,0,Math.PI*2,0,Math.PI/2),"#9aa0a8",-20.5+.2,S+1.14,14.4-.1);let b=-20.5+.9,E=14.4-1.2,C=10.2;a(Be(.12,.04,E-C,.015),"#d9d4c6",b,.12,(E+C)/2,-.05),s("\u6C5F\u306E\u5CF6",-20.5,2,14.4)}{let g=e(-6.6,-18.4),y=c(-6.6,-18.4,.05),v=(_,M,S,b,E)=>{let[C,T]=y(S,E);return a(_,M,C,g+b,T,.05)};v(Be(2.3,.62,.86,.04),"#f3ede0",-.35,.31,0),v(Be(.95,1.2,.9,.04),"#f7f3ea",1.05,.6,0),v(Be(.36,.86,.94,.03),"#7fb0c8",.42,.43,0);for(let _=0;_<3;_++)v(Be(2,.09,.88,.01),"#6d95b0",-.45,.14+_*.19,0);for(let _=0;_<5;_++)v(Be(.74,.09,.92,.01),"#6d95b0",1.05,.2+_*.2,0);v(Be(.97,.05,.93,.01),"#c8683f",1.05,1.13,0),v(Be(2.36,.05,.92,.02),"#cfd2cd",-.35,.64,0),v(Be(1.5,.03,.56,.01),"#8fbf6a",-.55,.675,0);for(let[_,M]of[[-1.1,.1],[-.7,-.12],[-.3,.12],[.05,-.08]])v(_h(1).scale(.09,.08,.09),"#5f9e4e",_,.75,M);v(Be(1,.06,.95,.02),"#b9bfc2",1.05,1.22,0),v(Be(.34,.16,.4,.02),"#a9b1b5",1.12,1.32,0),v(Be(2.5,.035,.3,.015),"#4f7f9c",-.2,.3,.55);for(let _ of[-1.3,-.6,.1,.8])v(new Ie(.014,.014,.3,8),"#8b9296",_,.15,.67);v(Be(.7,.14,.03,.01),"#2f7d74",-.35,.52,.45);for(let _ of[-.7,.05]){let[M,S]=y(_,1);a(Be(.46,.15,.15,.03),"#ffffff",M,e(M,S)+.1,S,.05),a(Be(.42,.05,.155,.01),"#5c6f7e",M,e(M,S)+.13,S,.05),a(Be(.45,.03,.156,.01),"#d8662b",M,e(M,S)+.06,S,.05)}for(let[_,M]of[[-19.62,"#e7e1d2"]])a(Be(4.2,.09,.22,.03),"#c9c4b8",-7.2,e(-7.2,_)+.05,_,.03),a(Be(3.8,.03,.28,.015),"#7c8790",-7.2,e(-7.2,_)+.38,_,.03);t.add(i.train(-8.6,-19.38,Math.PI/2+.03,5,"#f2ede2","#d8662b")),n(-6.6,-18.4,1.7),s("\u5927\u8239\u99C5",-6.6,g+1.4,-18.4);{let S=e(-10.3,-21),b=wl("#f6f4ee",{roughness:.6}),E=new Ne,C=(I,P,z,F,Y=1,$=1,X=1)=>{let lt=new te(I,b);lt.position.set(P,z,F),lt.scale.set(Y,$,X),lt.castShadow=!0,E.add(lt)};C(new $e(.42,28,16,0,Math.PI*2,0,Math.PI/2),0,0,0,1.15,1.1,.85),C(new Ie(.09,.12,.2,16),0,.5,0),C(new $e(.2,24,16),0,.72,.02,.92,1.12,.95),C(new $e(.24,28,18),0,.7,-.07,1.02,1.3,.95),C(new $e(.3,28,14),0,.42,-.1,1.05,.9,.8),C(new $e(.06,16,10),0,.98,-.05,1.2,.8,1.2);let T=new te(new $e(.155,24,16),wl("#fbf8f1",{roughness:.5}));T.position.set(0,.7,.08),T.scale.set(.95,1.18,.8),E.add(T),E.position.set(-10.3,S+.02,-21),E.rotation.y=.5,t.add(E),a(Be(1,.06,.8,.02),Ph.stone,-10.3,S+.01,-21),n(-10.3,-21,.7),s("\u5927\u8239\u89B3\u97F3",-10.3,S+1.45,-21)}}let u=(x,p,g,y,v)=>{let _=e(x,p),M=c(x,p,g);if(l(x,_,p,g,S=>S.list.push(...Yd().list)),v){let[S,b]=M(0,1.35);l(S,e(S,b),b,g,E=>E.list.push(...Zd().list)),n(S,b,.5)}for(let S=0,b=v?1.62:.66;S<16;S++,b+=.15){let[E,C]=M(0,b);if(xy(r,E,C).d<.74)break;let T=e(E,C);a(Be(.6,.09,.165,.01),S%2?"#c9c4b6":"#b5b0a3",E,T+.035,C,g);for(let I of[-.35,.35]){let[P,z]=M(I,b);a(Be(.07,.14,.17,.01),"#9c988c",P,e(P,z)+.05,z,g)}n(E,C,.4)}n(x,p,.85),y&&s(y,x,_+1.3,p)};r.scenery.temples.forEach(([x,p,g,y],v)=>u(x,p,g,v?null:"\u5BFA\u793E\u306E\u8C37\u6238",y));let m=(x,p,g,y,v,_)=>{let M=e(x,p),S=c(x,p,g);if(l(x,M+.01,p,g,b=>b.list.push(...Ih(_,null).list)),v){let[b,E]=S(v[0],v[1]);l(b,e(b,E)+.01,E,g,C=>{let T=Ih(_,v,!0);C.list.push(...T.list)}),n(b,E,1)}n(x,p,1.1);for(let b of[-1.32,.75])n(...S(b,.1),.5);s(y,x,M+1.35,p)},d=r.scenery.schools;m(d.nishi[0],d.nishi[1],r.street?0:.35,"\u897F\u938C\u5009\u5C0F\u5B66\u6821",d.nishi[2],{roof:"#7d9c6a",acc:"#d98a5a",tower:.3,bays:8}),m(d.tebiro[0],d.tebiro[1],r.street?0:-.2,"\u624B\u5E83\u4E2D\u5B66\u6821",d.tebiro[2],{roof:"#b77a55",acc:"#e3c98f",tower:-.26,bays:10,tree:"green",wall:"#f4ecdf"}),m(d.kamakura[0],d.kamakura[1],r.street?0:.25,"\u938C\u5009\u9AD8\u6821",d.kamakura[2],{roof:"#4a86a5",acc:"#8fb3c4",tower:.38,bays:8,tree:"green",wall:"#fbf8f0"}),m(d.shichiri[0],d.shichiri[1],r.street?0:.05,"\u4E03\u91CC\u30AC\u6D5C\u9AD8\u6821",d.shichiri[2],{roof:"#3f86a3",acc:"#e8b26a",tower:-.34,bays:9,tree:"green",wall:"#ffffff"}),r.street&&s("\u938C\u5009\u5C71",-6.95,e(-6.95,-3.9)+.75,-3.9),s("\u624B\u5E83\u4EA4\u5DEE\u70B9",-7.7,e(-7.7,-11.6)+.9,-11.6),s("\u7A32\u6751\u30F6\u5D0E",-3.5,e(-3.5,11.2)+1,11.2),s("\u7531\u6BD4\u30F6\u6D5C",.8,.9,10.9)}function _y(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Al=(i,t,e)=>i<t?t:i>e?e:i,Ir=class{constructor(t){this.p=t;let e=t.length,n=this.cum=new Float64Array(e),s=this.t=[];for(let r=1;r<e;r++)n[r]=n[r-1]+Math.hypot(t[r].x-t[r-1].x,t[r].y-t[r-1].y,t[r].z-t[r-1].z);this.len=n[e-1];for(let r=0;r<e;r++){let o=t[Math.max(0,r-1)],a=t[Math.min(e-1,r+1)],l=Math.hypot(a.x-o.x,a.y-o.y,a.z-o.z)||1;s.push({x:(a.x-o.x)/l,y:(a.y-o.y)/l,z:(a.z-o.z)/l})}}at(t,e={}){let n=this.cum,s=n.length;t=Al(t,0,this.len);let r=0,o=s-1;for(;o-r>1;){let v=r+o>>1;n[v]<=t?r=v:o=v}let a=n[o]-n[r]||1,l=(t-n[r])/a,c=l*l,h=c*l,f=this.p[r],u=this.p[o],m=this.t[r],d=this.t[o],x=2*h-3*c+1,p=(h-2*c+l)*a,g=3*c-2*h,y=(h-c)*a;return e.x=f.x*x+m.x*p+u.x*g+d.x*y,e.y=f.y*x+m.y*p+u.y*g+d.y*y,e.z=f.z*x+m.z*p+u.z*g+d.z*y,e.dx=m.x+(d.x-m.x)*l,e.dy=m.y+(d.y-m.y)*l,e.dz=m.z+(d.z-m.z)*l,e}},jo=class{constructor(t,{v:e=.9,a:n=.28,dwell:s=2.5,start:r=0,from:o=0,to:a=t.len}={}){Object.assign(this,{rail:t,from:o,to:a,start:r});let l=this.D=a-o,c=Math.min(e/n,Math.sqrt(l/n));this.a=n,this.ta=c,this.v=n*c,this.run=2*c+Math.max(0,(l-n*c*c)/this.v),this.half=this.run+s}dist(t){let e=((t+this.start)%(this.half*2)+this.half*2)%(this.half*2),n=e>=this.half,s=Math.min(this.run,n?e-this.half:e),{a:r,ta:o,v:a,run:l,D:c}=this,h=s<o?r*s*s/2:s>l-o?c-r*(l-s)**2/2:r*o*o/2+a*(s-o);return this.from+(n?c-h:h)}},yy=.8,by=1/240,Qo=class{constructor({id:t,arcs:e,stepMs:n=380,gates:s=[],start:r=0}){this.id=t,this.n=e.length,this.step=Math.max(60,n)/1e3,this.cum=[0];for(let o of e)this.cum.push(this.cum[this.cum.length-1]+o);this.total=this.cum[this.n],this.vc=this.total/this.n/this.step,this.acc=this.vc/(1.05*this.step),this.dec=this.vc*this.vc/(2*.52*this.total/this.n),this.gates=s,this.s=0,this.v=0,this.a=0,this.t=-.25*this.step,this.cursor=r,this.since=0,this.moving=!0,this.done=!1}sync(t,e){(t!==this.cursor||e!==this.moving)&&((t>this.cursor||!this.moving)&&(this.since=0),this.cursor=Math.max(this.cursor,t),this.moving=e)}resync(){let t=this.cum[Math.min(this.n,this.cursor)];this.s<t&&(this.s=t),this.v=0,this.done=this.s>=this.total-1e-6}get limit(){if(this.cursor>=this.n)return this.total;if(!this.moving)return Math.max(this.cum[this.cursor],Math.min(this.total,this.s+(this.s>this.cum[this.cursor]?this.v*this.v/(2*this.dec):0)));for(let t of this.gates)if(t>this.cursor)return this.cum[t];return this.total}advance(t){if(this.done)return this.s;let e=t;for(;e>1e-9&&!this.done;){let n=Math.min(by,e);if(e-=n,this.t+=n,this.since+=n,this.t<0)continue;let s=this.limit,r=s-this.s,o=this.cursor+(this.moving?Math.min(1,this.since/this.step):0),a=this.s/this.total*this.n-(Math.min(this.n,o)-yy),l=this.moving?Al(1-a*.3,.88,1.12):1;a<-2.2&&(l=1.9);let c=Math.sqrt(2*this.dec*Math.max(0,r)),h=Math.min(this.vc*l,c),f=this.v;this.v+=Al(h-this.v,-this.dec*1.35*n,this.acc*n),r<1e-4||r<.02&&this.v<.03?(this.s=Math.max(this.s,s),this.v=0):this.s=Math.min(s,this.s+(f+this.v)/2*n),this.s>=s&&(this.v=0),this.a=(this.v-f)/n,this.s>=this.total-1e-6&&this.cursor>=this.n&&(this.s=this.total,this.v=0,this.done=!0)}return this.s}where(t=this.s){let e=0;for(;e<this.n-1&&t>=this.cum[e+1];)e++;return{i:e,f:Al((t-this.cum[e])/(this.cum[e+1]-this.cum[e]),0,1)}}get resting(){return this.v<1e-4&&this.t>=0}};var Nn=(i,t,e)=>({d:i.nearestPath(t,e).d-Bn});function Ns(i,t,e,n,s,r=.2,o=.02,a=e,l=0,c=.02){let h=xn(t,r),f=[],u=[],m=[[-e/2-c,-o],[-e/2,0],[e/2,0],[e/2+c,-o]];h.forEach(g=>{let y=-g.dz,v=g.dx,_=Math.max(i.height(g.x-y*a/2,g.z-v*a/2),i.height(g.x+y*a/2,g.z+v*a/2),i.height(g.x,g.z),.07)+n;for(let[M,S]of m)f.push(g.x+y*(M+l),_+S,g.z+v*(M+l))});let d=m.length;for(let g=0;g<h.length-1;g++)for(let y=0;y<d-1;y++){let v=g*d+y,_=v+1,M=v+d,S=M+1;u.push(v,_,M,_,S,M)}let x=new ye;x.setAttribute("position",new Kt(f,3)),x.setIndex(u),x.computeVertexNormals();let p=new te(x,s);return p.receiveShadow=!0,p}function vy(i,t,e,n,s=.3,r=.3){let o=xn(t,(s+r)/2),a=[];for(let l=0;l<o.length;l+=2){let c=o[l],h=new ni(.035,s);h.rotateX(-Math.PI/2),h.rotateY(Math.atan2(c.dx,c.dz)),h.translate(c.x,Math.max(i.height(c.x,c.z),.07)+e,c.z),a.push(h)}return new te(xl(a),n)}var Lr={uCam:{value:new H},uCar:{value:new H},uOn:{value:0},uTime:{value:0}};function Rl(i,t=!1){i.userData.occl||(i.userData.occl=!0,i.onBeforeCompile=e=>{Object.assign(e.uniforms,Lr),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vKWorld;`+(t?`
attribute float aSway;
uniform float uTime;`:"")).replace("#include <begin_vertex>","#include <begin_vertex>"+(t?`
      if (aSway > 0.0) {
        float ph = position.x * 0.9 + position.z * 0.7;
        transformed.x += aSway * (sin(uTime * 1.5 + ph) + 0.5 * sin(uTime * 2.7 + ph * 2.3));
        transformed.z += aSway * 0.7 * cos(uTime * 1.2 + ph * 1.4);
      }`:"")).replace("#include <project_vertex>",`#include <project_vertex>
      vec4 kwp = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        kwp = instanceMatrix * kwp;
      #endif
      vKWorld = (modelMatrix * kwp).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vKWorld;
uniform vec3 uCam;
uniform vec3 uCar;
uniform float uOn;`).replace("void main() {",`void main() {
      if (uOn > 0.5) {
        vec3 ab = uCar - uCam;
        float t = clamp(dot(vKWorld - uCam, ab) / dot(ab, ab), 0.0, 1.0);
        float d = length(vKWorld - (uCam + ab * t));
        if (t > 0.04 && t < 0.97 && vKWorld.y > uCar.y + 0.12) {
          if (d < 0.6) discard;
          if (d < 1.05 && mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0) < 1.0) discard;
        }
      }`)},i.customProgramCacheKey=()=>"occl"+t)}var jd={spring:["#7fb65c","#6ca851","#8cc067","#5f9a4c"],earlysummer:["#6fb257","#5aa24d","#88c05c","#4c9348"],summer:["#4f9a4c","#3f8a47","#62a855","#377c41"],autumn:["#7d9f50","#5f8f4a","#94a653"]},My={spring:["#f3b9c9","#f7c9d5","#eaa6bb"],earlysummer:["#b7d86a","#a3cf5e"],summer:["#79b84f","#8cc35b"],autumn:["#d98a3a","#cc6433","#e0ac47","#c24f38","#b9803a"]},Sy={spring:.16,earlysummer:.2,summer:.15,autumn:.34},Nh={west:"spring",yama:"spring",tebiro:"earlysummer",ofuna:"summer",coastwest:"summer",shichiri:"summer",kitakamakura:"autumn",central:"autumn"},Pr={west:{walls:["#fbf5e6","#f4ead2","#f7f3ea","#e9e1d0"],roofs:["#5b6675","#8b5a45","#4f6173","#6e7a80","#a0644c"],gable:.8,tall:.6},tebiro:{walls:["#f6efdd","#efe3c8","#e7ddca","#f2ece0"],roofs:["#6f7780","#7d5a48","#557263","#8a6a52"],gable:.35,tall:.4},ofuna:{walls:["#f4f0e8","#e6e4df","#dfe6ea","#f1e2cf","#e8d5c4"],roofs:["#8d949b","#6d7780","#7b6a5c"],gable:.5,tall:.8},kitakamakura:{walls:["#efe3cb","#d9c4a2","#e6d9c0"],roofs:["#50555c","#5b4a3f","#454b52"],gable:.75,tall:.2},yama:{walls:["#fbf8f0","#efe9dc","#e4ddd0","#dbe0dc"],roofs:["#5c5248","#4c5b52","#6b6f73"],gable:.25,tall:.6,shed:.6},coastwest:{walls:["#ffffff","#f4f7f8","#fbf3e2","#dfeef2"],roofs:["#4a7f9c","#5f97a6","#c98257","#5d6b78"],gable:.6,tall:.6},shichiri:{walls:["#ffffff","#f6fafa","#fdf2df","#d9ecf1"],roofs:["#3f86a3","#64a3b0","#cf8a5d","#6b7f8a"],gable:.55,tall:.6},central:{walls:["#f5ead4","#efe0c4","#f8f2e6","#e3d0b0"],roofs:["#565c63","#6e4f40","#4e5a55"],gable:.7,tall:.5}},Ey=[[-6.25,-16.6,1.2],[-9.5,-18.3,1.2],[-18.2,7,1.3],[4.95,-1.4,1.7],[6.15,.55,.8],[-2.4,6.4,1],[-6.6,-18.4,2]];function Qd(i){i.street&&Ty(i);let t={west:[-11.9,0],tebiro:[-14.6,-10.6],yama:[-4.7,-4.3]},e=Ei/2,n=[],s=i.net.roads.map(f=>[f.pts,f.w/2+.14]).concat(i.net.rails.map(f=>[f,.3]),[[i.scenery.monorail,.45]]).map(([f,u])=>[xn(f,.15),u]),r=i.scenery,o=Object.values(r.schools).filter(f=>f[2]).map(([f,u,m])=>[f+m[0],u+m[1]]),[a,l]=r.kamakura,c=Ey.concat([[a,l,1.5],[a+.9,l+.3,.8]],r.temples.map(([f,u])=>[f,u,1.1]),i.net.tunnels.map(f=>[f.x+f.dx*.8,f.z+f.dz*.8,f.w/2+.9]),[[r.stationWest[0],r.stationWest[1],1.3]],Object.values(r.schools).map(([f,u])=>[f,u,1.3]),o.map(([f,u])=>[f,u,1])),h=(f,u)=>c.every(([m,d,x])=>(m-f)**2+(d-u)**2>x*x)&&s.every(([m,d])=>m.every(x=>(x.x-f)**2+(x.z-u)**2>d*d));i.estates=i.def.estate?wy(i):[];for(let f of i.estates)for(let u=-f.hx;u<=f.hx+.01;u+=f.hx/2)for(let m=-f.hz;m<=f.hz+.01;m+=f.hz/2)c.push([f.x+u,f.z+m,.42]);i.plots={};for(let[f,[u,m]]of Object.entries(t)){let d=[];for(let p=-30;p<=30;p++)for(let g=-30;g<=30;g++){let y=u+p*.18,v=m+g*.18,_=1/0,M=-1/0,S=0,b=v<He(y)-2.6;for(let E=-1;b&&E<=1;E++)for(let C=-1;C<=1;C++){let T=y+E*e,I=v+C*e,P=i.height(T,I);if(_=Math.min(_,P),M=Math.max(M,P),S+=P/9,Nn(i,T,I).d<(i.street?.82:.68)||!h(T,I)){b=!1;break}}b&&M-_<1.1&&d.push({x:y,z:v,y:S,w:(p*p+g*g)*.03+(M-_)*9})}d.sort((p,g)=>p.w-g.w);let x=i.plots[f]=[];for(let p of d){if(x.length>=8)break;if(n.some(_=>Math.abs(_.x-p.x)<Ei+.14&&Math.abs(_.z-p.z)<Ei+.14))continue;let g=0,y=1/0;for(let _=0;_<4;_++){let M=_*Math.PI/2,S=Nn(i,p.x+Math.sin(M)*.9,p.z+Math.cos(M)*.9).d;S<y-.02&&(y=S,g=M)}let v={x:p.x,y:p.y+(i.street?.06:.02),z:p.z,ry:g,half:e};x.push(v),n.push(v)}}for(let f of n)i.flats.push({x:f.x,z:f.z,y:f.y-(i.street?.06:.02),half:e});return i.plots}function Ty(i){let t=(s,r,o,a,l=.26)=>{let c=0,h=0;for(let m of[-1,0,1])for(let d of[-1,0,1])c+=i.height(s+m*o,r+d*a),h++;let f=i.nearestPath(s,r),u=c/h;return f.d<2.8?Math.max(f.y-.06,Math.min(u,f.y+l)):u};for(let[s,r,o]of Object.values(i.scenery.schools)){let a={x:s-.26,z:r+.1,hx:1.36,hz:.52};if(a.y=t(a.x,a.z,a.hx,a.hz),i.flats.push(a),o){let l={x:s+o[0],z:r+o[1],hx:.98,hz:.6};l.y=Math.max(a.y-.2,Math.min(a.y+.2,t(l.x,l.z,l.hx,l.hz))),i.flats.push(l)}}for(let[s,r,o,a]of i.scenery.temples)if(i.flats.push({x:s,z:r,half:.78,y:t(s,r,.7,.7)}),a){let l=s+Math.sin(o)*1.35,c=r+Math.cos(o)*1.35;i.flats.push({x:l,z:c,half:.36,y:t(l,c,.4,.4)})}let e=i.height(4.95,.3),n=.72;i.shrine={y:e,up:n},i.flats.push({x:4.95,z:-.54,hx:1,hz:.74,y:e-.01},{x:4.95,z:-2.18,hx:1.22,hz:.5,y:e+n-.04},{x:6.35,z:.5,hx:.6,hz:.5,y:e-.05})}function wy(i){return Object.entries(i.scenery.estates||{}).map(([t,[e,n,s]])=>{let r=vl[t],o=s%2?r.hz:r.hx,a=s%2?r.hx:r.hz,l=i.nearestPath(e,n),c=0;for(let f=-1;f<=1.01;f+=.5)for(let u=-1;u<=1.01;u+=.5)c+=i.height(e+f*o,n+u*a)/25;let h=Math.max(l.y-.1,Math.min(c,l.d<2.6?l.y+.2:9));return i.flats.push({x:e,z:n,y:h,hx:o,hz:a}),{id:t,x:e,z:n,y:h+.05,ry:s*Math.PI/2,hx:o,hz:a,top:r.top}})}function tp(i){let t=new Ne;t.name="props";let e=new Ne,n=new Ne;t.add(n);let s=new gl,r=ju(20261219),o=new Map,a=(w,L)=>w*4099+L,l=0,c=(w,L,N)=>{let K=a(Math.floor(w),Math.floor(L));o.has(K)||o.set(K,[]),o.get(K).push([w,L,N]),l=Math.max(l,N)},h=(w,L,N)=>{let K=Math.ceil(N+l),j=Math.floor(w),et=Math.floor(L);for(let pt=-K;pt<=K;pt++)for(let ft=-K;ft<=K;ft++){let _t=o.get(a(j+pt,et+ft));if(_t){for(let[Tt,Qt,le]of _t)if((Tt-w)**2+(Qt-L)**2<=(le+N)**2)return!1}}return!0};for(let w of Object.values(i.plots))for(let L of w)for(let N of[-.35,0,.35])for(let K of[-.35,0,.35])c(L.x+N,L.z+K,.24);for(let w of i.estates||[])for(let L=-w.hx;L<=w.hx+.01;L+=w.hx/2)for(let N=-w.hz;N<=w.hz+.01;N+=w.hz/2)c(w.x+L,w.z+N,.34);let f=(w,L)=>i.height(w,L),u=[],m=[],d=(w,L,N,K=.3)=>m.push([w,L,N,K]);for(let w of i.estates||[])for(let L of[-.5,0,.5])for(let N of[-.5,0,.5])d(w.x+L*w.hx,w.z+N*w.hz,.5);let x=(w,L,N,K)=>u.push({text:w,x:L,y:N,z:K});for(let w of i.tiles)(!w.next.length||!i.prev.get(w.id).length)&&c(w.anchor.x,w.anchor.z,1.25);let p=pn("#85888d",{roughness:.92}),g=pn("#dcd7ca",{roughness:.95}),y=pn("#a9a9a4",{roughness:.95}),v=new ei({color:16052710}),_=i.net;for(let w of _.roads)t.add(Ns(i,w.pts,w.w+.2,.014,g,.12,.03));for(let w of _.roads){t.add(Ns(i,w.pts,w.w,.022,p,.12,.02,w.w+.2));let L=xn(w.pts,.1),N=Math.round(w.cut[0]/.1),K=Math.round(w.cut[1]/.1);t.add(vy(i,L.slice(N,L.length-K).map(j=>[j.x,j.z]),.03,v));for(let j of xn(w.pts,.35))c(j.x,j.z,w.w/2+.14)}let M=(w,L,N,K,j,et=-9)=>{let pt=new ar(w,10).rotateX(-Math.PI/2),ft=pt.attributes.position,_t=Math.max(et,f(L,N));for(let Qt=0;Qt<ft.count;Qt++)_t=Math.max(_t,f(L+ft.getX(Qt),N+ft.getZ(Qt)));pt.translate(L,_t+K,N);let Tt=new te(pt,j);return Tt.receiveShadow=!0,t.add(Tt),_t},S=(w,L=0)=>{let N=new We;if(N.absarc(0,0,w,0,Math.PI*2),L){let K=new Fi;K.absarc(0,0,L,0,Math.PI*2,!0),N.holes.push(K)}return N};{let[w,L]=_.plaza,N=M(S(.84),w,L,.02,g);M(S(.72,.25),w,L,.03,p,N),t.add(Ns(i,i.scenery.r304.filter(et=>et[1]<L+1),.56,.036,p,.12,.02,.76));let K=new te(new Ie(.26,.27,.06,28),pn("#dcd7ca"));K.position.set(w,N+.02,L),e.add(K);let j=new te(new Ie(.22,.22,.02,28),pn("#8fc063"));j.position.set(w,N+.055,L),e.add(j);for(let[et,pt,ft]of[[0,0,"#5a9a4c"],[.12,.04,"#f0c24d"],[-.1,.08,"#e58fa8"],[0,-.13,"#ffffff"]]){let _t=new te(new En(et||pt?.05:.12,1),pn(ft));_t.position.set(w+et,N+(et||pt?.08:.14),L+pt),e.add(_t)}c(w,L,.95)}{let w=new We;w.moveTo(-.62,-.05),w.lineTo(.62,-.05),w.lineTo(.62,.86),w.lineTo(-.62,.86),w.closePath(),M(w,4.95,-.02,.018,pn("#d9d0bb",{roughness:.95}))}t.add(Ns(i,[[4.95,7.6],[4.95,-.2]],.24,.07,pn("#dccba4"),.2,.06)),t.add(Ns(i,Qu(.17),.08,.05,pn("#cfcabd"),.2,.16));let b=pn("#b8b2a5",{roughness:.9}),E=pn("#d6d1c4",{roughness:.9}),C=new ei({color:1909030});for(let w of _.tunnels){let L=Math.atan2(-w.dx,-w.dz),N=Math.cos(L),K=-Math.sin(L),j=.56,et=new We;et.moveTo(-w.w/2,-.3),et.lineTo(w.w/2,-.3),et.lineTo(w.w/2,w.h),et.lineTo(-w.w/2,w.h),et.closePath();let pt=(ft,_t,Tt,Qt,le)=>{let Ue=new te(ft,_t);return Ue.position.set(w.x+N*Tt+Math.sin(L)*le,w.y+Qt,w.z+K*Tt+Math.cos(L)*le),Ue.rotation.y=L,Ue.castShadow=Ue.receiveShadow=!0,e.add(Ue),Ue};for(let[ft,_t]of w.holes){let Tt=(ft[0]-w.x)*N+(ft[1]-w.z)*K,Qt=Math.min(.36,w.h-.16-_t),le=(Fe,an)=>(Fe.moveTo(Tt-an,-.29),Fe.lineTo(Tt-an,Qt),Fe.absarc(Tt,Qt,an,Math.PI,0,!0),Fe.lineTo(Tt+an,-.29),Fe.closePath(),Fe);et.holes.push(le(new Fi,_t));let Ue=new te(new ar(le(new We,_t+.03),16),C);Ue.position.set(w.x-Math.sin(L)*.12,w.y,w.z-Math.cos(L)*.12),Ue.rotation.y=L,t.add(Ue);let en=le(new We,_t+.06);en.holes.push(le(new Fi,_t)),pt(new rn(en,{depth:.05,bevelEnabled:!1,curveSegments:14}),E,0,0,0)}pt(new rn(et,{depth:j,bevelEnabled:!1,curveSegments:14}),b,0,0,-j),pt(Vi(w.w+.12,.09,.2,.02),E,0,w.h+.03,-.05),c(w.x,w.z,w.w/2+.1),c(w.x+w.dx*.6,w.z+w.dz*.6,w.w/2+.2);for(let ft of[-.8,-1.6])c(w.x+w.dx*ft,w.z+w.dz*ft,w.w/2+.35)}let T=pn("#a89c8a",{roughness:1}),I=pn("#7d8288",{metalness:.55,roughness:.35}),P=yi(new xe(1,1,1)),z=(w,L)=>{t.add(Ns(i,w,L-.06,.022,T,.2,.05,L));for(let N of[-.075,.075])t.add(Ns(i,w,.012,.046,I,.2,.018,L,N,.003));for(let N of xn(w,.13)){let K=-N.dz,j=N.dx,et=Math.max(f(N.x-K*L/2,N.z-j*L/2),f(N.x+K*L/2,N.z+j*L/2),f(N.x,N.z),.07);s.add(P,"#7a6553",N.x,et+.024,N.z,.235,.014,.05,Math.atan2(N.dx,N.dz))}for(let N of xn(w,.35))c(N.x,N.z,L/2+.1)};for(let w of _.rails)z(w,.34);{let w=xn(_.coastRail,1.55),L=w.map(N=>{let K=N.x-N.dz*.225,j=N.z+N.dx*.225,et=Math.max(f(K,j),.07);return{p:N,x:K,z:j,y:et,wy:Math.max(f(N.x,N.z),.07)+.475}});L.forEach((N,K)=>{let j=new ve,et=.225;j.box("#b9b5a8",.05,.05,.05,et,-.02,0,.004),j.cyl("#7f8a86",.012,.009,.56,et,0,0,8),j.bar("#7f8a86",[et,.52,0],[-.03,.52,0],.01),j.bar("#7f8a86",[et,.42,0],[.05,.515,0],.006),j.box("#e9e4d2",.014,.022,.014,0,.492,0),Tr(s,j,N.p.x,N.y,N.p.z,Math.atan2(N.p.dx,N.p.dz)+Math.PI);let pt=L[K+1];if(!pt)return;let ft=new ve,_t=(Tt,Qt)=>[(pt.p.x-N.p.x)*Tt,(pt.wy-N.wy)*Tt-Qt*4*Tt*(1-Tt),(pt.p.z-N.p.z)*Tt];for(let Tt=0;Tt<4;Tt++){ft.bar("#454d52",_t(Tt/4,.004),_t((Tt+1)/4,.004),.005);let Qt=_t(Tt/4,.03),le=_t((Tt+1)/4,.03);Qt[1]+=.045,le[1]+=.045,ft.bar("#59625f",Qt,le,.004)}Tr(s,ft,N.p.x,N.wy,N.p.z)})}let F=Rd();t.add(F);let Y=1.5,$=new sr(i.scenery.monorail.map(([w,L])=>new H(w,0,L)),!1,"centripetal"),X=xn($.getSpacedPoints(400).map(w=>[w.x,w.z]),.2);{let w=X.map(j=>{let et=.1;for(let[pt,ft]of[[0,0],[.6,0],[-.6,0],[0,.6],[0,-.6]])et=Math.max(et,f(j.x+pt,j.z+ft));return et+Y}),L=(j,et,pt)=>j.map((ft,_t)=>pt(Array.from({length:et*2+1},(Tt,Qt)=>j[Math.max(0,Math.min(j.length-1,_t+Qt-et))]))),N=j=>j.reduce((et,pt)=>et+pt,0)/j.length,K=L(L(L(w,6,j=>Math.max(...j)),12,N),8,N);X.forEach((j,et)=>{j.y=K[et]});for(let j=0;j<X.length;j++){let et=0,pt=0;for(let _t=-3;_t<=3;_t++){let Tt=X[Math.max(0,Math.min(X.length-1,j+_t))];et+=Tt.dx,pt+=Tt.dz}let ft=Math.hypot(et,pt)||1;X[j].sx=et/ft,X[j].sz=pt/ft}}let lt=(w,L)=>{let N=X[0],K=1/0;for(let j of X){let et=(j.x-w)**2+(j.z-L)**2;et<K&&(K=et,N=j)}return N},st=(w,L)=>lt(w,L).y,U=(w,L)=>{let N=lt(w,L);return{x:N.sx,z:N.sz}};t.add(Pd(X));for(let w=0;w<X.length;w+=12){let L=X[w],N=.4,K=!1,j,et;for(let _t of[.4,-.4])if(j=L.x-L.sz*_t,et=L.z+L.sx*_t,Nn(i,j,et).d>=.8&&h(j,et,.06)){N=_t,K=!0;break}if(!K)continue;c(j,et,.2);let pt=Math.max(f(j,et),.05),ft=new ve;Ld(ft,N,L.y-pt),Tr(s,ft,L.x,pt,L.z,Math.atan2(L.sx,L.sz)+Math.PI)}let O=Id();t.add(O),$d({group:e,B:s,shade:d,H:f,occupy:c,free:h,label:x,L:i,monoY:st,monoDir:U,mono:X,train:(w,L,N,K,j,et)=>{let pt=Cd(K,j,et);return pt.position.set(w,Math.max(f(w,L),.07)+.05,L),pt.rotation.y=N,t.add(pt),new Ne}});let W=(()=>{let w=[-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,.5,0,1,-.22,0,1,.22],L=[0,4,1,1,4,5,1,5,2,2,5,3,3,5,4,3,4,0],N=new ye;N.setAttribute("position",new Kt(w,3)),N.setIndex(L);let K=N.toNonIndexed();return K.computeVertexNormals(),yi(K)})(),Z=w=>ko(w),B=[3,17,29,41],G=w=>B.map(L=>Z(w(L))),J={round:G(w=>bi.round(w)),roundL:G(w=>bi.round(w,!0)),tall:G(w=>bi.tall(w)),tallL:G(w=>bi.tall(w,!0)),cherry:G(w=>bi.cherry(w)),cherryL:G(w=>bi.cherry(w,!0)),pine:G(w=>_l(w)),pineL:G(w=>_l(w,!0)),cedar:G(w=>yh(w)),cedarL:G(w=>yh(w,!0)),bush:G(w=>bi.bush(w)),trunk:G(w=>Er(w,3)),trunkL:G(w=>Er(w,0)),pineT:G(w=>Er(w,0,1.6))},Q={wall:yi(Vi(1,1,1,.035,1)),box:yi(new xe(1,1,1)),hip:W,blob:yi(new En(1,0)),cyl:yi(new Ie(.5,.5,1,8)),sail:yi(new Ui(.5,1,3,1))},tt=w=>w[Math.floor(r()*w.length)],mt=(w,L,N,K,j)=>[w+Math.cos(N)*K+Math.sin(N)*j,L-Math.sin(N)*K+Math.cos(N)*j],Pt=(w,L,N,K,j,et,pt,ft,_t,Tt,Qt,le,Ue=0,en=0)=>{let[Fe,an]=mt(N,j,et,pt,_t);s.add(w,L,Fe,K+ft,an,Tt,Qt,le,et+Ue,en)},xt=(w,L,N,K=1,j=!0,et=null)=>{let pt=f(w,L)-.012,ft=(.17+r()*.1)*K,_t=et==null?r()<Sy[N]:et,Tt=r(),Qt=Math.floor(r()*4),le=r()*6;d(w,L,ft*1.5,j?.3:.22);let Ue=se(tt(_t?My[N]:jd[N]),r()<.5?"#ffffff":"#3d5a2c",r()*.1),en=j?"":"L";if(!_t&&Tt<.2){s.add(J.trunkL[Qt],"#6d5040",w,pt,L,ft*.1,ft*.8,ft*.1,le),s.add(J["cedar"+en][Qt],se(Ue,"#2f6a45",.45),w,pt,L,ft*1.75,ft*3.3,ft*1.75,le,.012);return}let Fe=_t&&N==="spring"?"cherry":Tt>.74&&!_t?"tall":"round",an=Fe==="cherry"?"#6b4a3c":"#77583f",R=Fe==="tall"?1.75:1.45;s.add((j?J.trunk:J.trunkL)[Qt],an,w,pt,L,ft*.125,ft*R,ft*.125,le),s.add(J[Fe+en][Qt],Ue,w,pt+ft*(R+(Fe==="tall"?.42:.3)),L,ft*.94,ft*.92,ft*.94,le,.026)},Vt=(w,L,N=.24)=>{let K=f(w,L)-.01,j=Math.floor(r()*4),et=r()*6;s.add(J.pineT[j],"#7a5a43",w,K,L,N*.11,N*2,N*.11,et),s.add(J.pine[j],r()<.5?"#3f7d4a":"#4e8a50",w,K,L,N*1.6,N*2.5,N*1.6,et,.012)},Gt=ko((()=>{let w=new ve;for(let L=0;L<7;L++)w.cyl(L%2?"#a08462":"#8c7252",.024*(1-L*.06),.02*(1-L*.06),.1,.003*L*L*.5,L*.095,0,7,0,-.03*L);for(let L=0;L<9;L++){let N=L/9*Math.PI*2,K=L%2?"#5aa04c":"#4a8a42",j=(pt,ft)=>{let _t=.34*pt,Tt=.044*Math.sin(Math.PI*Math.min(1,pt*.9+.12))*ft;return[.055+Math.cos(N)*_t-Math.sin(N)*Tt,.665+.12*Math.sin(pt*2.5)-.17*pt*pt-Math.abs(ft)*.014,Math.sin(N)*_t+Math.cos(N)*Tt]},et=[0,.25,.5,.75,1].map(pt=>[j(pt,-1),j(pt,0),j(pt,1)]);w.sheet(K,et),w.sheet(se(K,"#2e5a2c",.4),et,!0)}for(let[L,N]of[[.03,.02],[.07,-.02],[.05,.03]])w.ball("#8a5f3a",.02,L,.655,N,1.1,1,1,1);return w.build()})()),at=(w,L,N=1)=>s.add(Gt,null,w,f(w,L)-.01,L,N,N,N,r()*6,.02),yt=(w,L,N,K=.09)=>s.add(J.bush[Math.floor(r()*4)],N,w,f(w,L)+K*.45,L,K,K*.85,K,r()*6,.006),bt=(w,L,N,K,j)=>{for(let et of w){let pt=i.tilePos(et),ft=i.tangent.get(et);for(let _t of[-1,1])for(let Tt of N){let Qt=pt.x-ft.z*_t*L+ft.x*Tt,le=pt.z+ft.x*_t*L+ft.z*Tt;Nn(i,Qt,le).d>.7&&h(Qt,le,.12)&&(xt(Qt,le,K,j,!0,!0),c(Qt,le,.2))}}};bt(["T02","T03","T04","T05"],i.street?1.2:.9,[0],"spring",.95),bt(i.street?["T38","T39","T40","T41"]:["T38","T39","T40","T41","T43","T44"],i.street?1.05:.84,[0],"spring",1.05);for(let w=7.2;w>.9;w-=1.05)xt(4.95,w,"spring",.46,!0,!0);for(let w=7.4;w>.4;w-=1.8)for(let L of[-.38,.38])h(4.95+L*1.18,w,.02)&&(xt(4.95+L*1.18,w,"autumn",.55,!0,!0),c(4.95+L*1.18,w,.1));let Ot=i.plots,St=[],ne=Ei/2;for(let[w,L]of Object.entries(Ot))L.forEach((N,K)=>{s.add(Q.wall,"#c3bbaa",N.x,N.y-.1,N.z,Ei+.04,.2,Ei+.04),s.add(Q.box,"#a5cf78",N.x,N.y,N.z,Ei-.02,.014,Ei-.02),St.push([w+"-"+K,N.x,N.y,N.z,N.ry])});let zt=new es(xl([new xe(.02,.18,.02).translate(0,.09,0),new xe(.2,.11,.016).translate(0,.18,.012)]),pn("#f7f0dc"),St.length);zt.userData.index=new Map(St.map((w,L)=>[w[0],L])),St.forEach(([,w,L,N,K],j)=>{let[et,pt]=mt(w,N,K,.2,.3);zt.setMatrixAt(j,new ge().makeRotationY(K).setPosition(et,L,pt))}),zt.userData.base=zt.instanceMatrix.array.slice(),zt.castShadow=!0,zt.computeBoundingSphere(),t.add(zt);let ue=(w,L,N,K)=>i.tiles.every(j=>{let et=Math.hypot(j.anchor.x-w,j.anchor.z-L);return et>3.2||N-i.tileY.get(j.id)<=Math.max(0,et-.4-K)*.95}),pe=(w,L,N,K,j,et=.62,pt=.34,ft=0)=>{let _t=1/0,Tt=-1/0;for(let Qt of[-.5,0,.5])for(let le of[-.5,0,.5]){let[Ue,en]=mt(w,L,N,Qt*K,le*j),Fe=f(Ue,en);if(_t=Math.min(_t,Fe),Tt=Math.max(Tt,Fe),Nn(i,Ue,en).d<et||en>He(Ue)-1.75)return null}return Tt-_t>pt||!h(w,L,Math.min(K,j)*.5)||ft&&i.street&&!ue(w,L,Tt+ft,Math.min(K,j)*.5)?null:{y:Tt+.01,lo:_t}},Me=new Map,q=(w,L)=>(Me.has(w)||Me.set(w,ko(L().build())),Me.get(w)),qe=(w,L,N,K,j,et)=>(d(w,L,Math.max(j,et)*.62),s.add(Q.box,"#b9b2a4",w,(K.y+.01+K.lo-.05)/2,L,j+.05,K.y-K.lo+.06,et+.05,N)),me=0,Re=(w,L,N,K)=>{let j=Pr[K]||Pr.west,et=Math.floor(r()*8),pt=r()<j.tall&&Nn(i,w,L).d>1.45,ft=.56+et%4*.055,_t=.47+et*3%5*.028,Tt=pe(w,L,N,ft+.12,_t+.12,.62,.27,pt?.8:.55);if(!Tt)return!1;let Qt=et*37%100/100,le=j.shed&&Qt<j.shed?"shed":Qt<(j.shed||0)+j.gable?"gable":"hip",Ue=j.walls[et%j.walls.length],en=j.roofs[(et*3+1)%j.roofs.length];qe(w,L,N,Tt,ft,_t),s.add(q(["h",K in Pr?K:"west",et,pt].join(),()=>Bd({i:et,w:ft,d:_t,tall:pt,wall:Ue,roof:en,kind:le})),null,w,Tt.y,L,1,1,1,N);let Fe=r(),an=(R,k)=>{let[ot,nt]=mt(w,L,N,R,k);return Nn(i,ot,nt).d>.66&&h(ot,nt,.03)?[ot,nt]:null};for(let R=0;R<2;R++){let k=an((et%3?0:ft*.27)+(R%2?.02:-.02),_t/2+.15+R*.09);k&&s.add(Q.cyl,"#cfc8b8",k[0],f(k[0],k[1])+.004,k[1],.085,.014,.07,N)}if(Fe<.55)for(let R=0;R<4;R++){let k=an(-ft*.46+R*.082,_t/2+.17);k&&yt(k[0],k[1],R%3===1?tt(["#e58fa8","#f0c24d","#ffffff","#6aa654"]):"#5d9a4c",.05)}if(Fe>.55){let R=an(ft/2+.17,_t*.25);R&&s.add(q("car"+et,()=>Ch(new ve,["#e9e7e0","#5a7fa8","#b84c42","#74808a","#e0b84a","#f2f1ec","#4f7a68","#a9b6bd"][et])),null,R[0],f(R[0],R[1])+.006,R[1],.95,.95,.95,N)}if(Fe>.4&&Fe<.72){let R=an(-ft/2-.15,-_t*.2);R&&xt(R[0],R[1],Nh[K],.72)}return c(w,L,Math.max(ft,_t)*.56),me++,!0},Lt=new ge,Ye=new H,jt=["#d9534a","#3f8f7c","#e0a13a","#4a78a8","#b85f8f","#5a9a4f"],ie=(w,L,N,K)=>{let j=Pr[K]||Pr.central,et=Math.floor(r()*6),pt=.6+et%4*.075,ft=.52,_t=K==="ofuna"?2+et%2:1+et%2,Tt=pe(w,L,N,pt+.06,ft+.06);return Tt?(qe(w,L,N,Tt,pt,ft),s.add(q(["s",K,et].join(),()=>zd({i:et,w:pt,d:ft,fl:_t,wall:j.walls[et%j.walls.length],awn:jt[et],roof:K==="central"||K==="tebiro"?j.roofs[et%j.roofs.length]:null})),null,w,Tt.y,L,1,1,1,N),c(w,L,Math.max(pt,ft)*.55),!0):!1},D=(w,L,N,K,j="ofuna")=>{i.street&&(K=Math.min(K,Math.max(2,Math.floor((Nn(i,w,L).d-.4)/.5))));let et=Math.floor(r()*6),pt=.74+et%3*.13,ft=.62+et%2*.12,_t=pe(w,L,N,pt+.05,ft+.05,.62,.36,.16+K*.2),Tt=Pr[j].walls;return _t?(qe(w,L,N,_t,pt,ft),s.add(q(["b",et,K].join(),()=>Hd({i:et,w:pt,d:ft,floors:K,wall:Tt[et%Tt.length],acc:["#b7674a","#5f7f98","#7d8a72","#c9a05c"][et%4],awn:jt[(et+2)%6]})),null,w,_t.y,L,1,1,1,N),c(w,L,Math.max(pt,ft)*.58),!0):!1},A=(w,L,N,K)=>{let j=xn(w,N);for(let et of j)for(let pt of[1,-1]){let ft=et.x-et.dz*pt*L,_t=et.z+et.dx*pt*L,Tt=i.nearestTile(ft,_t).tile.zone;K(ft,_t,Math.atan2(et.dz*pt,-et.dx*pt),Tt,et)}};xn(i.scenery.r304.filter(w=>w[1]>-7.4&&w[1]<3.4),1.7).forEach(w=>{for(let L of[-.54,.54]){let N=w.x-w.dz*L,K=w.z+w.dx*L;Nn(i,N,K).d>.74&&h(N,K,.03)&&(xt(N,K,"spring",.95,!0,!0),c(N,K,.3))}});let it=(w,L)=>i.scenery.r304.filter(N=>N[1]>w&&N[1]<L);{let w=[-5.5,-12];for(let[L,N]of[[0,0],[.62,-.2],[.35,.42],[-.5,.3]])h(w[0]+L,w[1]+N,.2)&&xt(w[0]+L,w[1]+N,"earlysummer",1.25,!0);c(w[0],w[1],.95),A(i.net.loop,.84,1.3,(L,N,K)=>ie(L,N,K,"tebiro"))}A(it(-16.2,-12.2),.92,1.45,(w,L,N)=>D(w,L,N,3+Math.floor(r()*3))),A(it(-12.6,-8),.86,1.5,(w,L,N)=>ie(w,L,N,"tebiro")),A([[4.95,8.2],[4.95,.9]],1,1.3,(w,L,N)=>ie(w,L,N,"central")),A(it(-8,9),.95,2.3,(w,L,N,K)=>r()<.25?ie(w,L,N,"tebiro"):Re(w,L,N,K));for(let[w,L,N]of[[-8.6,-16.7,3],[-9.9,-16.6,4],[-4.5,-16.7,4],[-3.3,-16.6,3],[-4.2,-18,5],[-2.9,-17.9,3],[-1.9,-16.7,4],[-11.1,-16.5,3]])D(w,L,0,N);A([[-5.9,3.1],[-2.4,3.1]],.82,1.12,(w,L,N,K)=>Re(w,L,N,K));let vt={west:.8,tebiro:.7,ofuna:0,yama:.6,coastwest:.85,shichiri:.85,central:.85,kitakamakura:.12},gt=w=>{let L=[],N="T00";for(;;){let K=i.byId.get(N).next;if(!K.length)return L;let j=K[w&&K.length>1?1:0],et=i.edge(N,j);for(let pt=0;pt<10;pt++){let ft=et.atF(pt/10);L.push([ft.x,ft.z])}N=j}};for(let w of[!1,!0])A(gt(w),1.45+Bn,1.25,(L,N,K,j)=>{r()<vt[j]&&N<He(L)-1.9&&(r()<.14&&j!=="west"&&j!=="yama"?ie(L,N,K,j):Re(L,N,K,j))});{let w=xn(i.scenery.r304,.05),L=xn(i.net.loop,.05),N=i.net.loop[0],K=w.reduce((j,et,pt)=>Math.hypot(et.x-N[0],et.z-N[1])<Math.hypot(w[j].x-N[0],w[j].z-N[1])?pt:j,0);for(let[j,et]of[[w[K-11],.56],[w[K+11],.56],[L[11],.46]]){let pt=Math.atan2(j.dx,j.dz);for(let ft=-2;ft<=2;ft++){let[_t,Tt]=mt(j.x,j.z,pt,ft*et*.18,0);s.add(Q.box,"#f7f5ec",_t,f(_t,Tt)+.036,Tt,.05,.008,.2,pt)}}for(let[j,et]of[[w[K-14],.4],[w[K+14],-.4]]){let pt=j.x-j.dz*et,ft=j.z+j.dx*et,_t=f(pt,ft);s.add(Q.cyl,"#7f868a",pt,_t+.3,ft,.024,.6,.024),s.add(Q.box,"#4a5358",pt+.09,_t+.58,ft,.2,.06,.04),["#4fae6a","#e6b93e","#d8483c"].forEach((Tt,Qt)=>s.add(Q.blob,Tt,pt+.03+Qt*.06,_t+.58,ft+.022,.022,.022,.014))}}for(let w=0,L=0;w<300&&L<4;w++){let N=-17+r()*9,K=-13.6+r()*6,j=.2,et=pe(N,K,j,1.15,.85,.7,.16);if(!et||i.nearestTile(N,K).tile.zone!=="tebiro"||!h(N,K,.6))continue;L++,c(N,K,.62),s.add(Q.box,"#93714e",N,et.y-.02,K,1.1,.06,.8,j);let pt=tt(["#7cbf4e","#a8cc52","#62aa52","#d9c04e"]);for(let ft=0;ft<7;ft++){let[_t,Tt]=mt(N,K,j,0,(ft-3)*.105);s.add(Q.box,pt,_t,et.y+.03,Tt,1,.05,.05,j)}}for(let w=-15;w<7;w+=1.15){let L=w+r()*.3,N=He(L),K=r();if(!(Math.abs(L+3.5)<1.6)){if(K<.34){let j=N+.02,et=Math.max(f(L,j),.03),pt=tt(["#e8574a","#f2b63c","#4aa3c2","#ffffff","#f28ba8"]);s.add(Q.cyl,"#f4f1e8",L,et+.12,j,.014,.24,.014),s.add(q("parasol"+pt,()=>{let ft=new ve;for(let _t=0;_t<10;_t++){let Tt=_t/10*Math.PI*2,Qt=(_t+1)/10*Math.PI*2,le=(Ue,en,Fe)=>[Math.cos(Ue)*en,Fe,Math.sin(Ue)*en];ft.tris(_t%2?"#fffaf0":pt,[[le(Tt,.09,.055),[0,.075,0],le(Qt,.09,.055)],[le(Tt,.17,0),le(Tt,.09,.055),le(Qt,.17,0)],[le(Qt,.17,0),le(Tt,.09,.055),le(Qt,.09,.055)]])}return ft.ball("#fffaf0",.011,0,.078,0,1,1,1,1),ft}),null,L,et+.2,j,1,1,1,r()*3),s.add(Q.box,tt(["#fff3d6","#bfe0ea","#f7c9b8"]),L+.16,et+.012,j+.02,.1,.012,.22,r()),s.add(Q.box,"#ffffff",L+.16,et+.013,j+.02,.03,.013,.215,0)}else if(K<.46){let j=N-.04,et=f(L,j);s.add(Q.wall,tt(["#fdf6e4","#ff9f7a","#5fb8c9"]),L,et+.1,j,.05,.24,.018,r())}}}for(let w=-14.5;w<7;w+=2.1){let L=He(w)-1.62;Math.abs(w+3.5)>1.9&&h(w,L,-.1)&&at(w,L,.85+r()*.3)}for(let[w,L,N]of[[-13,15.5,1],[-9.2,13.6,.8],[-6.4,16,1.1],[.8,14.4,.9],[3.4,13.2,.75],[-16.5,13.4,.7]])s.add(Q.wall,"#ffffff",w,.05,L,.16*N,.09*N,.5*N,.5),s.add(Q.sail,tt(["#ffffff","#f7d8c8","#cfe6ee"]),w,.42*N,L,.32*N,.7*N,.05*N,.5+Math.PI/2);{let w=[2,5,9].map(N=>{let K=new En(1,1),j=K.attributes.position;for(let et=0;et<j.count;et++){let pt=j.getX(et),ft=j.getY(et),_t=j.getZ(et),Tt=1+.16*Math.sin(pt*3.1+N)*Math.cos(_t*2.7+N*2)+.1*Math.sin(ft*5+N);j.setXYZ(et,pt*Tt,ft*Tt*.72,_t*Tt)}return K.computeVertexNormals(),yi(K)}),L=(N,K,j)=>{let et=He(N)+K,pt=Math.max(f(N,et),-.12);s.add(w[Math.floor(r()*3)],tt(["#a3937a","#8f8472","#b5a68b","#7f7768"]),N,pt+j*.18,et,j*(.9+r()*.4),j,j*(.9+r()*.4),r()*6)};for(let N=-5.9;N<-1.2;N+=.2){let K=Math.exp(-(((N+3.5)/1.5)**2));r()<.35+K&&L(N+r()*.14,.12+r()*.3,.07+r()*.1+K*.06),r()<K*.75&&L(N,.55+r()*.6,.05+r()*.1)}for(let N of[-16.6,-16.3,-15.9,5.9,6.3,6.5,7.4])L(N,.3+r()*.3,.07+r()*.08)}let At=(w,L)=>{let N=i.nearestTile(w,L);return N.d<6?N.tile.zone:L<-14?"kitakamakura":L>3?"central":"yama"},Nt=(w,L,N,K)=>L>He(w)-1.75||Nn(i,w,L).d<1||!h(w,L,.2*N)||i.street&&!ue(w,L,f(w,L)+.62*N,.2*N)?!1:(xt(w,L,Nh[At(w,L)],N,K),c(w,L,.24*N),!0);for(let w=-18;w<=9;w+=2.1)for(let L=-17;L<=8;L+=2.1){let N=L+(r()-.5)*1.3,K=w+(r()-.5)*1.3,j=Nn(i,N,K).d,et=2+Math.floor(r()*3),pt=r()*6;if(!(j<1||j>3.8||r()<.14))for(let ft=0;ft<et;ft++)Nt(N+Math.cos(pt+ft*2.1)*.42*(ft?1:0),K+Math.sin(pt+ft*2.1)*.42*(ft?1:0),1.15+r()*.45,!0)}let ht=.86;for(let w=-25;w<=14;w+=ht)for(let L=-25;L<=15;L+=ht){let N=L+(r()-.5)*ht*.8,K=w+(r()-.5)*ht*.8,j=Nn(i,N,K).d;if(j<2.2||K>He(N)-1.75)continue;let et=f(N,K),pt=.5+.5*Math.sin(N*.62+Math.sin(K*.5)*1.6)*Math.cos(K*.55-N*.2),ft=j>3.8;r()<(ft?Le(.3,.62,pt)*.85:et>1.5?.3:0)&&Nt(N,K,1.45+r()*.6,!ft)}for(let w=0;w<420;w++){let L=-18+r()*26,N=-18+r()*27,K=Nn(i,L,N).d;if(K<.86||K>3||N>He(L)-1.7||!h(L,N,.1))continue;let j=Nh[At(L,N)],et=r();if(et<.24)yt(L,N,tt(jd[j]),.08+r()*.05);else if(et<.4){let pt=tt({spring:["#f7b6c6","#fff2a8","#ffffff"],earlysummer:["#8fa6e8","#b9a0e6","#ffffff"],summer:["#ffd24d","#ff9f6b","#ffffff"],autumn:["#e8964a","#d9645a","#f0d070"]}[j]);for(let ft=0;ft<5;ft++){let _t=L+(r()-.5)*.26,Tt=N+(r()-.5)*.26;s.add(Q.blob,"#6aa04e",_t,f(_t,Tt)+.008,Tt,.022,.014,.022),s.add(Q.blob,pt,_t,f(_t,Tt)+.026,Tt,.017,.015,.017,ft)}}}for(let w of i.net.tunnels)for(let[L,N]of[[1.2,-.4],[1.5,.35],[2.2,-.05],[2.5,.75],[2.4,-.8]]){let K=w.x+w.dx*L-w.dz*N,j=w.z+w.dz*L+w.dx*N;f(K,j)>w.y+.7&&Nn(i,K,j).d>1.2&&xt(K,j,"earlysummer",1.3,!0,!1)}let ut=Ch().build(),Ct=Gd().build(),V=new Ne;n.add(V);let dt=new De({vertexColors:!0,roughness:.5}),ct=(w,L)=>{let[N,K]=[w[0],w[1]],[j,et]=[w[w.length-2],w[w.length-1]],pt=(ft,_t)=>{let Tt=Math.hypot(_t[0]-ft[0],_t[1]-ft[1]);return[_t[0]+(_t[0]-ft[0])/Tt*L,_t[1]+(_t[1]-ft[1])/Tt*L]};return[pt(K,N),...w,pt(j,et)]},[It,Et]=i.net.coastX,wt=(w,L)=>{let N=Math.max(It+.1,Math.min(Et-.1,w));return N===w?f(w,L):f(N,L+He(N)-He(w))},Zt=[i.scenery.r304,ct(i.net.coast,1.1)].map(w=>xn(w,.08)),de=[];Zt.forEach((w,L)=>{for(let N=0;N<(L?9:8);N++)de.push({pts:w,dir:N%2?1:-1,off:N/(L?9:8),v:.42+N%3*.03,bus:N%5===3,c:["#f2f1ec","#d9584c","#5b86b0","#e8bf4c","#7d8891","#69a37e"][(N*5+L)%6]})}),Zt.forEach(w=>w.forEach(L=>{L.y=Math.max(wt(L.x,L.z),wt(L.x-L.dz*.14,L.z+L.dx*.14),wt(L.x+L.dz*.14,L.z-L.dx*.14),.07)+.03,L.k=Le(.68,.95,Nn(i,L.x,L.z).d)}));let Mt=[!1,!0].map(w=>{let L=de.filter(K=>K.bus===w),N=new es(w?Ct:ut,dt,L.length);return L.forEach((K,j)=>N.setColorAt(j,new kt(w?"#ffffff":K.c))),N.castShadow=!0,N.frustumCulled=!1,V.add(N),{m:N,d:L}}),$t=w=>{for(let{m:L,d:N}of Mt)N.forEach((K,j)=>{let et=K.pts.length,pt=et*.08,ft=(K.off*pt+w*K.v)%pt/.08;K.dir<0&&(ft=et-1-ft);let _t=Math.max(0,Math.min(et-2,Math.floor(ft))),Tt=ft-_t,Qt=K.pts[_t],le=K.pts[_t+1],Ue=Math.min(1,Math.min(ft,et-1-ft)*.08/.6),en=Math.max(.001,(Qt.k+(le.k-Qt.k)*Tt)*Ue),Fe=Qt.dx*K.dir,an=Qt.dz*K.dir;Lt.makeRotationY(Math.atan2(Fe,an)).scale(Ye.setScalar(en)).setPosition(Qt.x+(le.x-Qt.x)*Tt+an*.14,Qt.y+(le.y-Qt.y)*Tt,Qt.z+(le.z-Qt.z)*Tt-Fe*.14),L.setMatrixAt(j,Lt)}),L.instanceMatrix.needsUpdate=!0};$t(3),e.updateMatrixWorld(!0);let he=[];e.traverse(w=>{w.isMesh&&!s.addMesh(w)&&he.push(w)});for(let w of he){w.updateWorldMatrix(!0,!1);let L=w.matrixWorld.clone();t.add(w),L.decompose(w.position,w.quaternion,w.scale)}let Ft=new De({vertexColors:!0,roughness:.84,shadowSide:mi});Rl(Ft,!0);for(let w of s.build(Ft))t.add(w);t.traverse(w=>{w.isMesh&&w.material&&w.material!==Ft&&!w.material.isMeshBasicMaterial&&Rl(w.material)});let we=xn(ct(i.net.coastRail,1.9),.05),je=new Ir(we.map(w=>({x:w.x,y:0,z:w.z})));we.forEach(w=>{w.y=Math.max(wt(w.x,w.z),.07)+.047});{let w=we.map((L,N)=>{let K=0,j=0;for(let et=-10;et<=10;et++){let pt=we[N+et];pt&&(K+=pt.y,j++)}return K/j});je.p.forEach((L,N)=>{L.y=w[N]})}let Kn=new Ir(X),Nr=[{o:F,dy:0,run:new jo(new Ir(je.p),{v:1.05,a:.3,dwell:2.4})},{o:O,dy:-.4,run:new jo(Kn,{v:1.35,a:.3,dwell:2.6,start:9,from:.95,to:Kn.len-.95})}],Ds=w=>{for(let L of Nr){let N=L.run.rail.at(L.run.dist(w),Ay);L.o.position.set(N.x,N.y+L.dy,N.z),L.o.rotation.set(-Math.atan2(N.dy,Math.hypot(N.dx,N.dz)),Math.atan2(N.dx,N.dz),0,"YXZ")}};Ds(0);let ta=!1,Dr=!1;return{group:t,ground:m,labels:u,plots:Ot,signs:zt,houseCount:me,rides:Nr,setStill(w,L){ta=w,Dr=!!L,V.visible=!w&&!L},update(w){ta||(Ds(w),!Dr&&(Lr.uTime.value=w,$t(w)))}}}var Ay={};var Cl=null;function Ry(){if(Cl)return Cl;let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,4,32,32,30);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Cl=new is(i),Cl}var Fh={driver:[-.09,.172,-.012],partner:[.09,.172,-.012],kid0:[.082,.18,-.162],kid1:[-.082,.18,-.162]},ep=null,np=null,Cy=()=>ep=ep||new De({vertexColors:!0,roughness:.32,metalness:.08}),Iy=()=>np=np||new De({vertexColors:!0,roughness:.62}),Dh=new Map,Uh=new Map;function Py(i){if(Dh.has(i))return Dh.get(i);let t=new ve,e="#262c33",n="#c59a6e",s=se(i,"#ffffff",.18),r=se(i,"#1d2226",.22),o=[-.34,-.325,-.28,-.2,0,.18,.26,.315,.338],a=[.12,.175,.2,.208,.21,.208,.198,.17,.115],l=[.15,.185,.205,.214,.206,.212,.2,.178,.145],c=o.map((d,x)=>hn(a[x],(l[x]-.055)/2,(l[x]+.055)/2,d,.5,28));c.unshift(hn(.001,.001,.1,-.343,.5,28)),c.push(hn(.001,.001,.1,.341,.5,28)),c.reverse(),t.loft(c,(d,x)=>x<.082?r:i,[[1,.082]]),t.loft([.06,.1,.2,.29,.325].map((d,x)=>hn([.17,.172,.165,.13,.05][x],[.02,.03,.03,.022,.004][x],[.2,.202,.196,.178,.165][x],d,.6,20)).reverse(),s),t.loft([-.326,-.3,-.255,-.225].map((d,x)=>hn([.08,.15,.172,.17][x],[.006,.022,.03,.028][x],[.178,.194,.204,.206][x],d,.6,20)).reverse(),s);for(let d of[-1,1]){let x=[[-.24,.215],[-.14,.236],[-.02,.228],[.1,.232]];for(let p=0;p<3;p++)t.bar(i,[d*.186,x[p][1]-.034,x[p][0]-.004],[d*.186,x[p+1][1]-.034,x[p+1][0]+.004],.036,.082);t.box(se(i,"#1d2226",.4),.003,.09,.004,d*.2095,.095,.07),t.box(se(i,"#1d2226",.4),.003,.09,.004,d*.2095,.095,-.12),t.box("#e8ecef",.008,.01,.036,d*.211,.165,-.085,.003),t.box("#e8ecef",.004,.008,.36,d*.2095,.105,0),t.ball(i,.021,d*.216,.247,.092,.75,1.1,.8,1),t.box("#b9cdd6",.026,.02,.003,d*.216,.237,.076)}t.box(e,.34,.012,.32,0,.206,-.075),t.box(se(i,"#1d2226",.55),.33,.032,.05,0,.21,.078,.012);for(let d=0;d<12;d++){let x=d/12*Math.PI*2,p=(d+1)/12*Math.PI*2,g=y=>[-.088+Math.cos(y)*.032,.252+Math.sin(y)*.026,.05-Math.sin(y)*.016];t.bar("#3a3f45",g(x),g(p),.008)}for(let d of[-.088,.088])t.box(n,.12,.026,.09,d,.212,-.012,.01),t.box(n,.12,.075,.026,d,.214,-.068,.011,0,-.12);t.box(n,.3,.03,.08,0,.212,-.16,.01),t.box(n,.3,.065,.026,0,.214,-.212,.011,0,-.12);for(let d of[-1,1])t.bar("#e8ecef",[d*.168,.224,.112],[d*.15,.318,.064],.011);t.bar("#e8ecef",[-.15,.318,.064],[.15,.318,.064],.012),t.bar("#bfe3f0",[-.16,.235,.107],[.16,.235,.107],.006,.018),t.bar("#d8f0f7",[-.152,.302,.0725],[.152,.302,.0725],.004,.02);for(let d of[-1,1])t.ball("#e8ecef",.036,d*.132,.147,.316,.92,1,.55),t.ball("#fff6cf",.029,d*.132,.147,.326,.92,1,.5),t.box("#d8392c",.062,.03,.02,d*.128,.142,-.335,.009),t.box("#ffb648",.018,.024,.021,d*.172,.142,-.323,.006);t.box("#e8ecef",.36,.034,.04,0,.058,.326,.016),t.box("#e8ecef",.36,.034,.04,0,.058,-.328,.016),t.box("#3c444b",.13,.026,.012,0,.118,.338,.005);for(let d=-2;d<=2;d++)t.box("#dfe4e7",.004,.022,.014,d*.024,.12,.339);t.box("#fbfaf5",.075,.032,.006,0,.11,-.345),t.cyl("#e8ecef",.01,.01,.03,.11,.045,-.345,10,Math.PI/2);for(let[d,x]of[[-.186,.215],[.186,.215],[-.186,-.215],[.186,-.215]]){let p=Math.sign(d);t.cyl(e,.075,.075,.062,d,.044,x,24,0,Math.PI/2),t.cyl("#eef1f3",.046,.046,.066,d,.042,x,20,0,Math.PI/2),t.cyl("#aeb7bd",.034,.034,.0675,d,.0415,x,16,0,Math.PI/2),t.cyl(i,.014,.014,.071,d,.0395,x,12,0,Math.PI/2);{let g=new We;g.absarc(0,0,.096,0,Math.PI,!1),g.absarc(0,0,.079,Math.PI,0,!0),t.add(new rn(g,{depth:.044,bevelEnabled:!0,bevelThickness:.006,bevelSize:.004,bevelSegments:2,curveSegments:18}).translate(0,0,-.022),s,d+p*.008,.074,x,Math.PI/2)}}let h=t.build();Dh.set(i,h);let f=h.attributes.position,u=new Set,m=new H;for(let d=0;d<16;d++)for(let x of[-.6,0,.6]){let p=new H(Math.cos(d/8*Math.PI),x,Math.sin(d/8*Math.PI)),g=-9,y=0;for(let v=0;v<f.count;v++){let _=m.fromBufferAttribute(f,v).dot(p);_>g&&(g=_,y=v)}u.add(y)}return h.userData.hull=[...u].map(d=>new H().fromBufferAttribute(f,d)),h}var Ly=["#6d4a33","#3b3435","#a8683a","#7c5a42"],Ny=["#f6d3b3","#eebf98","#f3cba6","#e2ab82"];function Dy(i,t,e,n){let s=[i,t,e,n].join();if(Uh.has(s))return Uh.get(s);let r=new ve,o=i?.98:1.3,a=Ny[e%4],l=Ly[e%4],c=se(t,"#ffffff",.45);if(r.loft([[.03,.022,0],[.046,.034,.012],[.045,.032,.05],[.036,.026,.078],[.016,.014,.09]].map(([f,u,m])=>[...Array(16)].map((d,x)=>{let p=x/16*Math.PI*2;return[Math.cos(p)*f*o,m*o,Math.sin(p)*u*o]})),t),r.cyl(c,.02*o,.017*o,.014*o,0,.081*o,0,12),r.ball(a,.043*o,0,.13*o,.002,1.04,1,.98,3),r.add(new $e(.0465*o,18,12,0,Math.PI*2,0,Math.PI*.52).rotateX(-.42),l,0,.132*o,-.002*o,0,0,0,.9),e%4===1&&r.ball(l,.02*o,0,.18*o,-.018*o,1,1,1,2),e%4===2&&r.ball(l,.034*o,0,.115*o,-.026*o,1.15,1.15,.7,2),e%4===3)for(let f of[-1,1])r.ball(l,.016*o,f*.045*o,.128*o,-.012*o,1.3,.8,1,2);for(let f of[-1,1]){r.ball("#2c2723",.0052*o,f*.016*o,.13*o,.0425*o,1.3,1,.6,1),r.ball("#f0a08c",.007*o,f*.026*o,.117*o,.0365*o,.7,1,.5,1);let u=[f*.042*o,.064*o,.004],m=n?[f*.034,.066,.05]:[f*.034*o,.03*o,.034*o];r.bar(t,u,m,.018*o,.018*o),r.ball(a,.0115*o,m[0],m[1],m[2],1,1,1,1)}let h=r.build();return Uh.set(s,h),h}function ip(i){let t=new Ne,e=new Ne,n=Py(i),s=new te(n,Cy());s.castShadow=!0,s.receiveShadow=!1,e.add(s);let r=new te(new ni(.62,.86),new ei({map:Ry(),transparent:!0,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.y=.006,r.renderOrder=3,t.add(r,e),e.scale.setScalar(.92),t.userData={body:e,hull:n.userData.hull,riders:new Map},Il(t,"driver",{cloth:"#fbf6ea",i:0}),t}function Il(i,t,e){let{body:n,riders:s}=i.userData,r=s.get(t),o=e?e.cloth+e.i:"";if(r&&r.key===o)return r;if(r&&(n.remove(r.o),s.delete(t)),!e)return null;let a=new te(Dy(t.startsWith("kid"),e.cloth,e.i,t==="driver"),Iy()),l=Fh[t];a.castShadow=!0,a.position.set(l[0],l[1]+.06,l[2]),a.userData.seat=a.position.clone(),n.add(a);let c={o:a,key:o,id:t};return s.set(t,c),c}function sp(){let i=new Ne,t=new te(new or(.48,.56,40),new ei({color:16777215,transparent:!0,opacity:.95,depthWrite:!1,side:Pn}));t.rotation.x=-Math.PI/2;let e=new te(new or(.56,.7,40),new ei({color:16777215,transparent:!0,opacity:.35,depthWrite:!1,side:Pn}));return e.rotation.x=-Math.PI/2,t.renderOrder=e.renderOrder=4,i.add(t,e),i.userData={ring:t,glow:e},i}function Oh(i="#ffffff"){let t=new We;t.moveTo(0,.32),t.lineTo(.22,.06),t.lineTo(.09,.06),t.lineTo(.09,-.22),t.lineTo(-.09,-.22),t.lineTo(-.09,.06),t.lineTo(-.22,.06),t.closePath();let e=new rn(t,{depth:.03,bevelEnabled:!0,bevelThickness:.01,bevelSize:.012,bevelSegments:3});e.rotateX(-Math.PI/2),e.rotateY(Math.PI);let n=new te(e,new uo({color:i,emissive:i,emissiveIntensity:.35}));return n.castShadow=!0,n}var Pl=Math.PI/180,Ll=i=>{for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i},Nl=class{constructor(t){this.camera=t,this.fov=45,this.pitch=59,this.dist=12,this.distNow=12,this.lookK=.15,this.yaw=0,this.yawVel=0,this.lookKNow=.15,this.pitchNow=59,this.yawTarget=0,this.target=new H,this.carPos=new H,this.carYaw=0,this.smoothAim=new H,this.manual={yaw:0,pitch:0,dist:0,active:!1},this.tween=null,this.mode="LOBBY",this.initialized=!1,this.ov=null,t.fov=this.fov,t.near=.1,t.far=160,t.updateProjectionMatrix()}setTarget(t,e){if(this.carPos.copy(t),this.ov){e&&(this.carYaw=Math.atan2(e.x,e.z));return}this.target.copy(t),e&&(this.yawTarget=Math.atan2(e.x,e.z))}focus(t,e,{far:n=!1,instant:s=!1}={}){if(this.setTarget(t,e),this.resetManual(),s||!this.initialized){this.snap();return}let r=this.smoothAim.clone(),o=n?950:560;this.tween={t0:performance.now(),dur:o,from:r,fromYaw:this.yaw,fromD:this.distNow,fromP:this.pitchNow,far:n}}get D(){return this.ov?this.ov.dist:this.dist}get P(){return this.ov?this.ov.pitch:this.pitch}get K(){return this.ov?0:this.lookK}goVisit(t,e,n,s){this.resetManual(),this.ov={dist:n,pitch:s},this.target.copy(t),this.yawTarget=Math.atan2(e.x,e.z),this.tween={t0:performance.now(),dur:900,from:this.smoothAim.clone(),fromYaw:this.yaw,fromD:this.distNow,fromP:this.pitchNow,far:!0}}leaveVisit(){this.ov&&(this.ov=null,this.target.copy(this.carPos),this.yawTarget=this.carYaw,this.tween={t0:performance.now(),dur:900,from:this.smoothAim.clone(),fromYaw:this.yaw,fromD:this.distNow,fromP:this.pitchNow,far:!0})}resetManual(){this.manual={yaw:0,pitch:0,dist:0,active:!1}}manualRotate(t,e){this.manual.yaw=Ll(this.manual.yaw+t),this.manual.pitch=Math.max(55-this.pitch,Math.min(65-this.pitch,this.manual.pitch+e)),this.manual.active=!0}manualZoom(t){let e=this.dist;this.manual.dist=Math.max(8.5-e,Math.min(18-e,this.manual.dist+t)),this.manual.active=!0}pose(t,e,n,s,r){let o=new H(Math.sin(e),0,Math.cos(e)),a=s*Pl,l=t.clone().addScaledVector(o,n*r);l.y+=.12;let c=l.clone().addScaledVector(o,-n*Math.cos(a));return c.y+=n*Math.sin(a),{aim:l,pos:c}}snap(){this.yaw=this.yawTarget+this.manual.yaw,this.distNow=this.dist+this.manual.dist;let{aim:t,pos:e}=this.pose(this.target,this.yaw,this.distNow,this.pitch+this.manual.pitch,this.lookK);this.camera.position.copy(e),this.smoothAim.copy(t),this.camera.lookAt(t),this.initialized=!0,this.tween=null,this.yawVel=0,this.lookKNow=this.lookK,this.pitchNow=this.pitch+this.manual.pitch}update(t){t=Math.min(t,.1);let e=1-Math.exp(-12*t),n=this.yawTarget+this.manual.yaw;if(this.tween){let u=this.tween,m=Math.min(1,(performance.now()-u.t0)/u.dur),d=m<.5?4*m*m*m:1-Math.pow(-2*m+2,3)/2;this.yaw=u.fromYaw+Ll(n-u.fromYaw)*d;let x=u.far?Math.sin(m*Math.PI)*3:Math.sin(m*Math.PI)*.8;this.distNow=(u.fromD==null?this.D:u.fromD+(this.D-u.fromD)*d)+x,this.pitchNow=u.fromP==null?this.P:u.fromP+(this.P-u.fromP)*d;let p=this.pose(this.target,this.yaw,this.distNow,this.pitchNow,this.K),g=u.from.clone().lerp(p.aim,d),y=g.clone(),v=this.pitchNow*Pl,_=new H(Math.sin(this.yaw),0,Math.cos(this.yaw));y.addScaledVector(_,-this.distNow*Math.cos(v)),y.y+=this.distNow*Math.sin(v),this.camera.position.copy(y),this.smoothAim.copy(g),this.camera.lookAt(g),m>=1&&(this.tween=null,this.yawVel=0,this.pitchNow=this.P,this.lookKNow=this.K);return}let s=Ll(n-this.yaw),r=this.manual.active?9:3.2;this.yawVel+=(r*r*s-2*r*this.yawVel)*t;let o=66*Pl*(this.manual.active?4:1);this.yawVel=Math.max(-o,Math.min(o,this.yawVel)),this.yaw=Ll(this.yaw+this.yawVel*t);let a=this.D+this.manual.dist;this.distNow+=(a-this.distNow)*(1-Math.exp(-2.5*t)),this.lookKNow+=(this.K-this.lookKNow)*(1-Math.exp(-2*t));let l=this.P+this.manual.pitch;this.pitchNow+=(l-this.pitchNow)*(1-Math.exp(-8*t));let{aim:c}=this.pose(this.target,this.yaw,this.distNow,this.pitchNow,this.lookKNow);this.smoothAim.lerp(c,e);let h=this.pitchNow*Pl,f=new H(Math.sin(this.yaw),0,Math.cos(this.yaw));this.camera.position.copy(this.smoothAim).addScaledVector(f,-this.distNow*Math.cos(h)),this.camera.position.y+=this.distNow*Math.sin(h),this.camera.lookAt(this.smoothAim)}adapt(t,e){this.manual.active||this.tween||this.ov||!t||(t.carY!=null&&(t.carY<.63?this.lookK=Math.min(.3,this.lookK+.05*e):t.carY>.73&&(this.lookK=Math.max(.04,this.lookK-.05*e))),t.visible>30?this.dist=Math.max(9,this.dist-(.8+(t.visible-30)*.12)*e):t.visible<15&&(this.dist=Math.min(16,this.dist+(.8+(15-t.visible)*.25)*e)),t.carWpct>3.8&&t.visible<30?this.dist=Math.min(16,this.dist+(.6+(t.carWpct-3.8)*3)*e):t.carWpct>0&&t.carWpct<2.4&&t.visible>15&&(this.dist=Math.max(9,this.dist-(.6+(2.4-t.carWpct)*3)*e)))}};var Bh=new H,Uy=new H,rp={x:0,z:0,s:1},zh=.2,Fy=.5,op=9,ap=80,cp=i=>new H(i.x,i.y,i.z),Dl=class{constructor(){this.cars=new Map,this.houses=new Map,this.estates=new Map,this.owned=new Map,this.boarding=[],this.state=null,this.listeners={},this.offs=[]}on(t,e){(this.listeners[t]=this.listeners[t]||[]).push(e)}fire(t,e){(this.listeners[t]||[]).forEach(n=>n(e))}init({mount:t,overlay:e,def:n,quality:s="high",still:r=!1}){this.mount=t,this.overlay=e,this.def=n;let o=this.L=al(n),a=this.renderer=new mr({antialias:!0,powerPreference:"high-performance"});a.shadowMap.enabled=!0,a.shadowMap.type=hc,a.toneMapping=Ms,a.toneMappingExposure=.92,a.domElement.className="k3d-canvas",t.appendChild(a.domElement),a.domElement.addEventListener("webglcontextlost",_=>{_.preventDefault(),this.fire("contextlost")});let l=this.scene=new xs,c=new kt("#bfe3f2");l.background=c,l.fog=new Kr(c,30,66);let h=this.camera=new gn(45,16/9,.1,160);this.cam=new Nl(h),l.add(new ys(15398143,9077864,1.5));let f=this.sun=new as(16773336,2.65);f.position.set(6,14,8),f.castShadow=!0,f.shadow.mapSize.set(2048,2048);let u=f.shadow.camera;u.left=-13,u.right=13,u.top=13,u.bottom=-13,u.near=1,u.far=50,f.shadow.bias=-5e-4,f.shadow.radius=3,f.shadow.normalBias=.02,l.add(f,f.target);let m=new as(15331839,.75);m.position.set(-7,6,-6),l.add(m),Qd(o);let d=[[-7,-17,2.6],[o.scenery.kamakura[0]+.7,o.scenery.kamakura[1],1.6],[-11.6,1.2,1.1]],x=sd(o,{urban:d});l.add(x),this.sea=od(),l.add(this.sea);let p=this.rib=md(o,a);l.add(p.group),this.props=tp(o),l.add(this.props.group),this.plots=this.props.plots,x.userData.shade(this.props.ground),this.placeEstates(),this.still=r,this.setQuality(s),this.puffs=Oy(),l.add(this.puffs.mesh),this.ring=sp(),this.ring.visible=!1,l.add(this.ring),this.arrows=[Oh("#ffffff"),Oh("#ffffff")],this.arrows.forEach(_=>{_.visible=!1,l.add(_)}),this.forkLabels=[0,1].map(()=>{let _=document.createElement("div");return _.className="k3d-fork",_.hidden=!0,e.appendChild(_),_});let g=a.domElement,y=null;g.addEventListener("pointerdown",_=>{y={x:_.clientX,y:_.clientY},g.setPointerCapture(_.pointerId)}),g.addEventListener("pointermove",_=>{if(!y||!this.manualAllowed())return;let M=_.clientX-y.x,S=_.clientY-y.y;y={x:_.clientX,y:_.clientY},this.cam.manualRotate(-M*.006,S*.06),this.fire("manual",!0)}),g.addEventListener("pointerup",()=>{y=null}),g.addEventListener("wheel",_=>{this.manualAllowed()&&(_.preventDefault(),this.cam.manualZoom(_.deltaY*.01),this.fire("manual",!0))},{passive:!1}),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.resize(),this.clock=new yo,this.diagTimer=0,this.lobbyYaw=-1.9,this.focusAt("T00",{instant:!0});let v=()=>{if(this.raf=requestAnimationFrame(v),document.hidden||!this.onScreen){this.asleep=!0;return}let _=this.clock.getDelta();(this.asleep||_>.6)&&(this.asleep=!1,_=1/60,this.wake()),this.update(_)};return this.onScreen=!0,window.IntersectionObserver&&(this.io=new IntersectionObserver(_=>{this.onScreen=_[_.length-1].isIntersecting}),this.io.observe(t)),v(),this}setQuality(t){this.quality=t==="low"?"low":"high";let e=this.quality==="low";this.renderer.setPixelRatio(Math.min(e?1:1.5,window.devicePixelRatio||1)),this.sun.castShadow=!e,this.props.setStill(this.still,e),this.vw&&this.resize()}setInsetRight(t){this.insetTarget=t||0}manualAllowed(){let t=this.state;return!t||t.phase!=="playing"||t.stage==="await_spin"||t.stage==="event"}resetView(){this.cam.resetManual(),this.fire("manual",!1)}resize(){let t=this.mount.getBoundingClientRect(),e=Math.max(1,t.width),n=Math.max(1,t.height);this.renderer.setSize(e,n,!1),this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.vw=e,this.vh=n}applySnapshot(t,{fast:e=!1}={}){let n=this.state;this.state=t;let s=this.L;this.stepMs=t.timing?t.timing.stepMs:380;let r=e||this.stepMs<40,o=new Set;t.players.forEach(h=>{o.add(h.id);let f=this.cars.get(h.id);if(s.byId.has(h.tileId)){if(!f||f.color!==h.color){f&&this.scene.remove(f.obj);let u=ip(h.color);this.scene.add(u);let m=document.createElement("div");m.className="k3d-tag",this.overlay.appendChild(m),f&&f.tag&&f.tag.remove();{let d=s.tilePos(h.tileId),x=s.tangent.get(h.tileId);f={obj:u,color:h.color,tileId:h.tileId,rest:h.tileId,drive:null,edges:null,base:new H(d.x,d.y+on,d.z),pos:new H(d.x,d.y+on,d.z),off:{x:0,z:0},yaw:Math.atan2(x.x,x.z),grade:s.slope.get(h.tileId)||0,tag:m}}this.cars.set(h.id,f)}f.tag.textContent=h.name,f.tag.style.setProperty("--pc",h.color),f.offline=!h.connected,this.syncRiders(f,h),this.syncCar(f,h,t,r||!n)}});for(let[h,f]of this.cars)o.has(h)||(this.scene.remove(f.obj),f.tag.remove(),this.cars.delete(h));this.layoutSlots(),this.syncHouses(t),this.syncEstates(t),this.syncAppraisal(t,n);let a=t.players.find(h=>h.id===t.currentId),l=!n||n.turnId!==t.turnId||n.currentId!==t.currentId,c=!n||n.stage!==t.stage;if(t.phase==="lobby")this.cam.mode="LOBBY";else if(t.phase==="over")this.cam.mode="RESULT";else if(a&&(this.cam.mode=t.stage==="moving"?"FOLLOW":t.stage==="spinning"?"SPIN":t.stage==="choice"?"CHOICE":t.stage==="event"?"EVENT":"READY",c&&["spinning","moving"].includes(t.stage)&&!(this.visit&&this.visit.appraisal)&&this.endVisit(),c&&["spinning","moving","choice"].includes(t.stage)&&this.resetView(),l)){this.endVisit(),this.resetView();let h=this.cars.get(a.id),f=h?h.pos.distanceTo(this.cam.target)>7:!1,u=this.forwardFrom(a);this.lookF={x:u.x,z:u.z},this.cam.focus(h?h.base.clone():cp(s.tilePos(a.tileId)),u,{far:f,instant:!n})}t.phase==="playing"&&n&&n.phase!=="playing"&&this.resetView()}syncCar(t,e,n,s){let r=this.L,o=n.motion&&n.motion.playerId===e.id?n.motion:null;if(t.tileId=e.tileId,s){t.motionId=o?o.id:null,this.place(t,e.tileId);return}if(o&&o.id!==t.motionId){let a=[],l=Math.min(o.cursor||0,o.plannedPath.length),c=o.from||t.rest;for(let h of o.plannedPath){let f=r.edge(c,h);if(!f){a.length=0;break}a.push(f),c=h}if(t.motionId=o.id,t.drive&&this.place(t,o.from||t.rest,!0),a.length&&(o.from||t.rest)===t.rest){let h=[];o.plannedPath.forEach((f,u)=>{this.mayPause(f)&&h.push(u+1)}),t.edges=a,t.drive=new Qo({id:o.id,arcs:a.map(f=>f.arc),stepMs:this.stepMs,gates:h,start:0}),l>1&&(t.drive.sync(l,!0),t.drive.resync())}else this.place(t,e.tileId)}if(t.drive)o?t.drive.sync(o.cursor,n.stage==="moving"):t.edges[t.edges.length-1].to===e.tileId?t.drive.sync(t.drive.n,!0):this.place(t,e.tileId);else if(t.rest!==e.tileId&&!(o&&o.id===t.motionId&&o.plannedPath.includes(t.rest)&&o.plannedPath.indexOf(t.rest)>=o.cursor)){let a=r.edge(t.rest,e.tileId);a?(t.edges=[a],t.drive=new Qo({id:null,arcs:[a.arc],stepMs:this.stepMs}),t.drive.sync(1,!0)):this.place(t,e.tileId)}}mayPause(t){let e=this.L.byId.get(t),n=e.event,s=this.def.cards;return!!(n.timing==="pass"||n.type==="pay"||n.type==="maintenance"||n.stageUp||s&&(s.passGrantTiles||[]).includes(t))}place(t,e,n){let s=this.L.tilePos(e),r=this.L.tangent.get(e);t.drive=null,t.edges=null,t.rest=e,t.moving=!1,t.grade=this.L.slope.get(e)||0,t.base.set(s.x,s.y+on,s.z),n||(t.off.x=t.slot?t.slot.x:0,t.off.z=t.slot?t.slot.z:0,t.yaw=Math.atan2(r.x,r.z))}wake(){for(let t of this.cars.values())t.drive&&(t.drive.resync(),t.drive.done&&this.place(t,t.edges[t.edges.length-1].to));this.cam.initialized=!1,this.wokeUp=!0}layoutSlots(){let t={},e=this.state&&this.state.motion;for(let[s,r]of this.cars){let o=e&&e.playerId===s&&r.drive?this.state.stage!=="moving"&&e.cursor?e.plannedPath[e.cursor-1]:e.plannedPath[e.plannedPath.length-1]:r.tileId;(t[o]=t[o]||[]).push(s)}let n=this.state?this.state.players.map(s=>s.id):[];for(let[s,r]of Object.entries(t)){r.sort((u,m)=>n.indexOf(u)-n.indexOf(m));let o=r.length,a=this.L.tangent.get(s),l=a.x,c=a.z,h=-c,f=l;r.forEach((u,m)=>{let d=this.cars.get(u),x=0,p=0,g=1;o===1||(o===2?x=m?.21:-.21:o<=4?(x=m%2?.21:-.21,p=m<2?.3:-.3,g=.92):o>8?(x=m%2?.2:-.2,p=.7-Math.floor(m/2)*.35,g=.6):o>4&&(x=m%2?.2:-.2,p=.66-Math.floor(m/2)*.44,g=.72)),d.slot={x:h*x+l*p,z:f*x+c*p,s:g}})}}houseLook(t){let e=t.house,n=this.def.housing,s=n&&(n.regions||[]).find(o=>o.id===e.regionId),r=(o,a,l)=>{let c=o&&(o.find(h=>h.id===a)||o.find(h=>h.id===l));return c?c.hex:void 0};return{wall:r(n&&n.wallColors,e.wall,s&&s.defaultWall),roof:r(n&&n.roofColors,e.roof,s&&s.defaultRoof)}}syncHouses(t){let e=new Map;t.players.forEach(s=>{s.house&&(s.house.owning||s.house.sold)&&s.house.plotId&&e.set(s.id,s)});let n=(s,r)=>{this.scene.remove(r.obj),r.obj.geometry.dispose(),r.el.remove(),this.houses.delete(s),this.showSign(r.plotId,!0),this.visit&&this.visit.id===s&&this.endVisit()};for(let[s,r]of this.houses){let o=e.get(s);(!o||r.key!==[o.house.plotId,o.house.gradeId,o.house.wall,o.house.roof,o.color].join())&&n(s,r)}for(let[s,r]of e){let o=this.houses.get(s);if(!o){let[l,c]=r.house.plotId.split("-"),h=(this.plots[l]||[])[+c]||(this.plots[l]||[])[0];if(!h)continue;let f=this.houseLook(r),u=yl(l,r.house.gradeId,f.wall,f.roof,r.color);u.position.set(h.x,h.y+.006,h.z),u.rotation.y=h.ry||0,this.scene.add(u);let m=document.createElement("button");m.type="button",m.className="k3d-house",m.style.setProperty("--pc",r.color),m.addEventListener("click",()=>this.fire("house",s)),this.overlay.appendChild(m),o={obj:u,el:m,plot:h,plotId:r.house.plotId,key:[r.house.plotId,r.house.gradeId,r.house.wall,r.house.roof,r.color].join(),top:new Fn().setFromObject(u).max.y},this.houses.set(s,o),this.showSign(o.plotId,!1)}let a=r.name+"\u306E\u5BB6"+(r.house.sold?"\uFF08\u58F2\u5374\u6E08\u307F\uFF09":"");o.el.textContent!==a&&(o.el.textContent=a),o.el.classList.toggle("sold",!!r.house.sold)}}showSign(t,e){let n=this.props.signs,s=n.userData.index.get(t);if(s!=null){for(let r=0;r<12;r++)n.instanceMatrix.array[s*16+r]=e?n.userData.base[s*16+r]:0;n.instanceMatrix.needsUpdate=!0}}playHouse(t){let e=this.houses.get(t);if(!e)return!1;this.resetView();let n=e.plot.ry||0,s=performance.now();return this.visit={id:t,t0:s,build0:s+900,build1:s+2700,end:s+4300},e.el.classList.add("building"),e.obj.scale.set(1,this.still?1:.001,1),this.cam.goVisit(new H(e.plot.x,e.plot.y+.1,e.plot.z),{x:-Math.sin(n+.35),z:-Math.cos(n+.35)},5.4,48),!0}endVisit(){let t=this.visit;if(!t)return;if(this.visit=null,t.unit){let n=this.owned.get(t.unit);n&&(n.flag.scale.setScalar(1),n.flag.position.copy(n.at)),n&&n.chip.classList.remove("fresh")}let e=this.houses.get(t.id);e&&(e.obj.scale.set(1,1,1),e.el.classList.remove("building","fresh")),this.puffs.mesh.visible=!1,this.cam.leaveVisit()}updateVisit(t){if(this.visit.family){t>this.visit.end&&this.endVisit();return}if(this.visit.unit){this.updateFlag(t);return}let e=this.visit,n=e&&this.houses.get(e.id);if(!n)return;let s=Math.max(0,Math.min(1,(t-e.build0)/(e.build1-e.build0))),r=s<.8?1-Math.pow(1-s/.8,2.2):1+.05*Math.sin((s-.8)/.2*Math.PI);this.still||n.obj.scale.set(1,Math.max(.001,r),1),this.puffs.play(n.plot,s,this.still),s>=1&&n.el.classList.contains("building")&&(n.el.classList.remove("building"),n.el.classList.add("fresh"),this.fire("built",e.id)),t>e.end&&this.endVisit()}placeEstates(){if(!this.L.estates||!this.L.estates.length)return;let t=this.estateMat=Rr().clone();Rl(t);for(let e of this.L.estates){let n=new te(Ah(e.id),t);n.position.set(e.x,e.y,e.z),n.rotation.y=e.ry,n.castShadow=n.receiveShadow=!0,n.updateMatrixWorld(!0),n.matrixAutoUpdate=!1,this.scene.add(n);let s=document.createElement("div");s.className="k3d-estate",s.hidden=!0,this.overlay.appendChild(s),this.estates.set(e.id,{e,m:n,el:s,chips:new Map})}}estateOf(t){return this.estates.get(t.startsWith("condo")?"condo":t)}unitPoint(t,e){return new H(...e).applyMatrix4(this.estateOf(t).m.matrixWorld)}syncEstates(t){if(!this.estates.size)return;let e=new Map;t.players.forEach(n=>{for(let s of["primary","villa"]){let r=n.properties&&n.properties[s];r&&this.estateOf(r.id)&&e.set(r.id,{p:n,q:r,slot:s})}});for(let[n,s]of this.owned){let r=e.get(n);r&&r.p.id===s.playerId&&r.p.color===s.color||(this.visit&&this.visit.unit===n&&this.endVisit(),this.scene.remove(s.flag),s.flag.geometry.dispose(),s.chip.remove(),this.owned.delete(n))}for(let[n,{p:s,q:r,slot:o}]of e){let a=this.owned.get(n),l=this.estateOf(n);if(!a){let h=Rh(n,s.color),f=this.unitPoint(n,Cr(n).anchor);h.position.copy(f),h.rotation.y=l.e.ry,this.scene.add(h);let u=document.createElement("button");u.type="button",u.className="k3d-house",u.style.setProperty("--pc",s.color),u.addEventListener("click",()=>this.fire("estate",{playerId:s.id,slot:o})),l.el.appendChild(u),a={flag:h,at:f,chip:u,playerId:s.id,color:s.color,E:l},this.owned.set(n,a)}let c=s.name+(r.type==="villa"?"\u306E\u5225\u8358":"\u306E\u30DE\u30F3\u30B7\u30E7\u30F3")+(r.sold?"\uFF08\u58F2\u5374\u6E08\u307F\uFF09":"");a.chip.textContent!==c&&(a.chip.textContent=c),a.chip.classList.toggle("sold",!!r.sold)}for(let n of this.estates.values())n.n=n.el.childElementCount,n.el.hidden=!n.n}visitUnit(t,e,n){let s=this.estateOf(t),r=Cr(t),o=s.e.ry+(r.anchor[0]<0?-.4:.4);this.cam.goVisit(this.unitPoint(t,r.look),{x:-Math.sin(o),z:-Math.cos(o)},e,n)}playEstate(t,e){let n=this.owned.get(e);if(!n)return!1;this.endVisit(),this.resetView();let s=performance.now(),r=e.startsWith("condo");return this.visit={unit:e,id:t,t0:s,rise0:s+950,rise1:s+1750,end:s+3500},this.still||n.flag.scale.setScalar(.001),this.visitUnit(e,r?4.6:4.2,r?34:40),!0}updateFlag(t){let e=this.visit,n=this.owned.get(e.unit);if(!n){this.endVisit();return}if(e.end&&t>e.end){this.endVisit();return}if(!e.rise0)return;let s=Math.max(0,Math.min(1,(t-e.rise0)/(e.rise1-e.rise0))),r=1+2.2*Math.pow(s-1,3)+1.2*Math.pow(s-1,2);this.still||(n.flag.scale.setScalar(Math.max(.001,r)),n.flag.position.y=n.at.y+.18*Math.sin(Math.PI*Math.min(1,s*1.2))*(1-s)),s>=1&&!e.done&&(e.done=!0,n.chip.classList.add("fresh"),this.fire("built",e.id))}syncAppraisal(t,e){let n=t.event,s=n&&(n.kind==="appraisal"||n.kind==="appraisalDone")&&n.detail?n.detail.propertyId:null,r=this.appraising;if(s===r||(this.appraising=s,r&&this.visit&&this.visit.appraisal&&this.endVisit(),!s))return;let o=t.players.find(h=>h.id===t.currentId),a=o&&this.houses.get(o.id),l=this.estates.size&&this.estateOf(s)?s:null;if(!l&&!(a&&n.detail.type==="house"))return;if(this.endVisit(),this.resetView(),this.visit={id:o.id,unit:l||"house",appraisal:!0},l){this.visitUnit(l,l.startsWith("condo")?5.2:4.8,38);return}let c=a.plot.ry||0;this.visit={id:o.id,unit:"house",appraisal:!0,house:!0},this.cam.goVisit(new H(a.plot.x,a.plot.y+.25,a.plot.z),{x:-Math.sin(c+.35),z:-Math.cos(c+.35)},4.6,42)}syncRiders(t,e){let n=e.family,s=this.def.family,r=n?n.relationship==="partner"||n.relationship==="married":!!e.married,o=n?n.kids||0:e.kids||0,a=s&&s.partners||[{id:"a",color:"#e9a23b"}],l=Math.max(0,a.findIndex(h=>n&&h.id===n.partner)),c=new Set(t.obj.userData.riders.keys());Il(t.obj,"partner",r?{cloth:a[l].color,i:l+1}:null);for(let[h,f]of["kid0","kid1"].entries())Il(t.obj,f,o>h?{cloth:["#7cc6e0","#f2c14e"][h],i:l+2+h}:null);t.joined=[...t.obj.userData.riders.keys()].filter(h=>!c.has(h))}playFamily(t,e){let n=this.cars.get(t);if(!n||!e)return!1;let s=this.state;if(s&&s.currentId===t&&s.stage==="moving"){let h=performance.now();if(this.familyWait||(this.familyWait={playerId:t,join:e,until:h+1500}),h<this.familyWait.until&&this.familyWait.join===e){if(e!=="married")for(let f of e==="partner"?["partner"]:["kid0","kid1"]){let u=n.obj.userData.riders.get(f);u&&n.joined&&n.joined.includes(f)&&(u.o.visible=!1)}return!0}}this.familyWait=null;let r=n.obj.userData.riders,o=e==="partner"?["partner"]:e==="kids"?["kid0","kid1"].filter(h=>r.has(h)):[],a=performance.now(),l=250,c=this.state;if(c&&c.currentId===t&&!["moving","spinning"].includes(c.stage)&&!n.moving&&!(this.visit&&this.visit.appraisal)){this.endVisit(),this.resetView();let h=n.yaw+2.45;this.visit={id:t,family:!0,end:a+3600},l=850,this.cam.goVisit(Bh.set(n.base.x,n.base.y+.3,n.base.z),{x:Math.sin(h),z:Math.cos(h)},2.5,30)}if(this.still)return!0;if(o.forEach((h,f)=>{let u=r.get(h);!u||this.boarding.some(m=>m.r===u)||(this.boarding.push({r:u,side:Math.sign(Fh[h][0])||1,t0:a+l+f*380,dur:950}),u.o.visible=!1)}),e==="married")for(let h of["driver","partner"]){let f=r.get(h);f&&this.boarding.push({r:f,hop:!0,t0:a+l+(h==="partner"?120:0),dur:1300})}return!0}updateBoarding(t){if(this.familyWait){let e=this.familyWait;(t>=e.until||!this.state||this.state.stage!=="moving")&&this.playFamily(e.playerId,e.join)}this.boarding=this.boarding.filter(e=>{let n=e.r.o,s=n.userData.seat,r=(t-e.t0)/e.dur;if(!n.parent)return!1;if(r<0)return!0;if(r>=1)return n.visible=!0,n.position.copy(s),n.rotation.set(0,0,0),n.scale.setScalar(1),!1;if(n.visible=!0,e.hop)return n.position.y=s.y+Math.abs(Math.sin(r*Math.PI*3))*.05*(1-r),n.rotation.z=Math.sin(r*Math.PI*4)*.12*(1-r),!0;let o=r<.2?0:Math.min(1,(r-.2)/.62),a=o*o*(3-2*o),l=e.side*.42;return n.position.set(l+(s.x-l)*a,.03+(s.y-.03)*a+Math.sin(Math.PI*a)*.22-(r>.82?Math.sin((r-.82)/.18*Math.PI)*.018:0),s.z),n.scale.setScalar(Math.min(1,.2+r*5)),n.rotation.y=-e.side*(1-a)*Math.PI/2,!0})}forwardFrom(t){let e=this.L,n=e.tilePos(t.tileId),s=[t.tileId],r=(f,u)=>{let m=e.byId.get(f);if(!m||!u||!m.next.length)return[];let d;if(m.next.length>1){let x=t.forkChoices&&t.forkChoices[f];if(!x)return m.next.slice();d=x}else d=m.next[0];return[d].concat(r(d,u-1))};if(s=r(t.tileId,3),!s.length){let f=e.tangent.get(t.tileId);return{x:f.x,z:f.z}}let o=0,a=0,l=0;s.forEach((f,u)=>{let m=e.tilePos(f),d=1/(u+1);o+=(m.x-n.x)*d,a+=(m.z-n.z)*d,l+=d});let c=e.tangent.get(t.tileId);o=o/l+c.x*.8,a=a/l+c.z*.8;let h=Math.hypot(o,a)||1;return{x:o/h,z:a/h}}routePoint(t,e){let n=this.L,s=t.rest,r=e;if(t.drive){let c=t.drive.s+e;if(c<=t.drive.total){if(c<0){let f=t.edges[0],u=f.atF(0),m=f.dirF(0),d=n.slope.get(f.from)||0;return{x:u.x+m.x*c,y:u.y+d*c,z:u.z+m.z*c}}let h=t.drive.where(c);return t.edges[h.i].atF(h.f)}r=c-t.drive.total,s=t.edges[t.edges.length-1].to}if(r>0)for(let c of this.walkFrom(t,s,4)){let h=n.edge(s,c);if(!h)break;if(r<h.arc)return h.atF(r/h.arc);r-=h.arc,s=c}let o=n.tilePos(s),a=n.tangent.get(s),l=n.slope.get(s)||0;return{x:o.x+a.x*r,y:o.y+l*r,z:o.z+a.z*r}}walkFrom(t,e,n){let s=this.state,r=this.L,o=[],a=s&&s.players.find(l=>this.cars.get(l.id)===t);for(;o.length<n;){let l=r.byId.get(e);if(!l||!l.next.length)break;let c=a&&a.forkChoices&&a.forkChoices[e];if(l.next.length>1&&!c)break;e=l.next.length>1?c:l.next[0],o.push(e)}return o}lookDir(t,e,n){let s,r;if(e.moving){let c=e.base,h=0,f=0,u=0;for(let[m,d]of[[.9,1],[2,.8],[3.4,.6]]){let x=this.routePoint(e,m),p=x.x-c.x,g=x.z-c.z,y=Math.hypot(p,g);y>.001&&(h+=p/y*d,f+=g/y*d,u+=d)}u&&(s=h/u,r=f/u)}if(s==null){let c=this.forwardFrom(Object.assign({},t,{tileId:e.rest}));s=c.x,r=c.z}let o=Math.hypot(s,r)||1;s/=o,r/=o,this.lookF||(this.lookF={x:s,z:r});let a=1-Math.exp(-3.5*n);this.lookF.x+=(s-this.lookF.x)*a,this.lookF.z+=(r-this.lookF.z)*a;let l=Math.hypot(this.lookF.x,this.lookF.z)||1;return{x:this.lookF.x/l,z:this.lookF.z/l}}focusAt(t,e){let n=this.L.tilePos(t),s=this.L.tangent.get(t);this.cam.focus(new H(n.x,n.y+on,n.z),s,e)}update(t){let e=performance.now(),n=e/1e3,s=this.L;!this.still&&this.quality!=="low"&&this.sea.userData.update(n),this.visit&&!this.visit.appraisal&&this.updateVisit(e),(this.boarding.length||this.familyWait)&&this.updateBoarding(e),this.props.update(n);let r=this.state;for(let[h,f]of this.cars){let u=f.obj.userData.body,m=null,d=0;if(f.moving=!!f.drive,f.drive){f.drive.advance(t),d=f.drive.a;let I=this.routePoint(f,0),P=this.routePoint(f,zh),z=this.routePoint(f,-zh),F=Math.hypot(P.x-z.x,P.z-z.z)||1,Y=Math.min(Fy,f.drive.s,f.drive.total-f.drive.s),$=I.x,X=I.z,lt=P,st=z;if(Y>.01){let U=this.routePoint(f,Y),O=this.routePoint(f,-Y),W=12;$=(U.x+O.x)/2,X=(U.z+O.z)/2;for(let Z=1;Z<W;Z++){let B=this.routePoint(f,(Z/W*2-1)*Y);$+=B.x,X+=B.z}$/=W,X/=W,Y>zh&&(lt=U,st=O)}if(m=Math.atan2(lt.x-st.x,lt.z-st.z),f.grade=(P.y-z.y)/F,f.base.set($,Math.max(I.y-.012,(P.y+z.y)/2)+on,X),f.drive.done){let U=f.edges[f.edges.length-1].to;f.drive=null,f.edges=null,f.rest=U}else f.drive.resting&&f.drive.cursor&&!f.drive.moving&&(f.moving=!1)}if(!f.drive){let I=s.tilePos(f.rest),P=s.tangent.get(f.rest);m=Math.atan2(P.x,P.z),f.grade=s.slope.get(f.rest)||0,f.base.set(I.x,I.y+on,I.z)}let x=f.moving?rp:f.slot||rp,p=1-Math.exp(-(f.moving?5:7)*t);f.off.x+=(x.x-f.off.x)*p,f.off.z+=(x.z-f.off.z)*p;let g=Math.sin(f.yaw),y=Math.cos(f.yaw);f.pos.set(f.base.x+f.off.x,f.base.y+(f.off.x*g+f.off.z*y)*f.grade,f.base.z+f.off.z);let v=m-f.yaw;for(;v>Math.PI;)v-=Math.PI*2;for(;v<-Math.PI;)v+=Math.PI*2;let _=Math.min(t,.05),M=Math.max(-op,Math.min(op,v*(f.moving?24:7))),S=f.yr||0;f.yr=Math.abs(M)>Math.abs(S)||M*S<0?S+Math.max(-ap*_,Math.min(ap*_,M-S)):M,f.yaw+=Math.abs(f.yr*_)>Math.abs(v)&&f.yr*v>0?v:f.yr*_;let b=f.moving?Math.max(-.05,Math.min(.05,-d*.005)):0;u.rotation.x+=(b-u.rotation.x)*(1-Math.exp(-8*t)),f.obj.scale.setScalar(f.obj.scale.x+(x.s-f.obj.scale.x)*p),f.obj.position.copy(f.pos);let E=-Math.atan(f.grade||0);f.lean=f.lean==null?E:f.lean+(E-f.lean)*(1-Math.exp(-30*t)),f.obj.rotation.set(f.lean,f.yaw,0,"YXZ");let T=r&&r.phase==="playing"&&r.currentId===h&&!f.moving&&!this.still?Math.abs(Math.sin(n*3.2))*.02:0;u.position.y+=(T-u.position.y)*(1-Math.exp(-12*t))}let o=r&&r.phase==="playing"?r.players.find(h=>h.id===r.currentId):null,a=o&&this.cars.get(o.id);if(o&&a){this.ring.visible=!0,this.ring.position.set(a.base.x,a.base.y+.012,a.base.z),this.ring.rotation.set(a.lean,a.yaw,0,"YXZ");let h=1+.06*Math.sin(n*5),f=!a.moving&&s.byId.get(a.rest).event.stop?1.25:1;this.ringS=this.ringS==null?f:this.ringS+(f-this.ringS)*(1-Math.exp(-8*t)),this.ring.scale.setScalar(h*this.ringS),this.ring.userData.ring.material.color.set(o.color),this.ring.userData.glow.material.color.set(o.color),this.updateArrows(o,r,n);let u=this.routePoint(a,1.9).y+on,m=a.base.y+(u-a.base.y)*.5;(this.lookId!==o.id||this.lookY==null)&&(this.lookY=m,this.lookId=o.id),this.lookY+=(m-this.lookY)*(1-Math.exp(-4*t)),this.cam.setTarget(Bh.set(a.base.x,this.lookY,a.base.z),this.lookDir(o,a,t)),this.wokeUp&&(this.wokeUp=!1,this.cam.snap())}else if(this.ring.visible=!1,this.arrows.forEach(h=>{h.visible=!1}),this.forkLabels.forEach(h=>{h.hidden=!0}),this.debugCam){let h=this.debugCam;this.cam.dist=h.dist,this.cam.setTarget(new H(h.x,h.y,h.z),{x:Math.sin(h.yaw),z:Math.cos(h.yaw)})}else if(!r||r.phase==="lobby"){this.lobbyYaw+=t*.06;let h=s.tilePos("T00");this.cam.setTarget(new H(h.x,h.y,h.z),{x:Math.sin(this.lobbyYaw),z:Math.cos(this.lobbyYaw)})}this.cam.update(t);{let h=this.cam.yaw;this.rib.orient(Math.sin(h),Math.cos(h))}let l=(this.insetTarget||0)*.32;this.inset=(this.inset||0)+(l-(this.inset||0))*(1-Math.exp(-6*t)),Math.abs(this.inset)>.5?this.camera.setViewOffset(this.vw,this.vh,this.inset,0,this.vw,this.vh):this.camera.view&&this.camera.view.enabled&&this.camera.clearViewOffset(),Lr.uOn.value=a?1:0,a&&(Lr.uCam.value.copy(this.camera.position),Lr.uCar.value.copy(a.pos));let c=this.cam.smoothAim;if(this.sun.position.set(c.x+6,c.y+14,c.z+8),this.sun.target.position.copy(c),this.renderer.render(this.scene,this.camera),this.updateLabels(o),this.diagTimer+=t,this.diagTimer>.25){let h=this.diag();this.lastDiag=h,o&&!this.visit&&["READY","FOLLOW","EVENT"].includes(this.cam.mode)&&this.cam.adapt(h,this.diagTimer),this.diagTimer=0,this.fire("frame",h)}}updateArrows(t,e,n){let s=this.L,r=s.byId.get(t.tileId),o=e.stage==="await_spin"||e.stage==="choice",a=[];if(o&&r.next.length){let l=t.forkChoices&&t.forkChoices[r.id];a=r.next.length>1&&!l?r.next:[l||r.next[0]]}this.arrows.forEach((l,c)=>{let h=a[c];if(!h){l.visible=!1,this.forkLabels[c].hidden=!0;return}let f=s.edge(r.id,h),u=.5+(.045*Math.sin(n*3)-.08)/f.arc,m=f.at(u),d=f.dir(u);l.visible=!0,l.position.set(m.x,m.y+on+.03,m.z),l.rotation.set(-Math.atan(f.gradF(u)),Math.atan2(d.x,d.z),0,"YXZ"),l.scale.setScalar(.82),l.material.color.set(a.length>1?"#ffffff":t.color),l.material.emissive.set(a.length>1?"#ffffff":t.color);let x=this.forkLabels[c];if(a.length>1){let p=(r.event.options||[]).find(y=>y.to===h);x.textContent=p?p.label:h,x.hidden=!1;let g=f.at(1);x.dataset.x=g.x,x.dataset.y=g.y+.45,x.dataset.z=g.z}else x.hidden=!0})}project(t){let e=t.clone().project(this.camera);return{x:(e.x+1)/2*this.vw,y:(1-e.y)/2*this.vh,z:e.z,inFront:e.z<1&&e.z>-1}}updateLabels(t){let e=this.camera.position;for(let[,n]of this.cars){let s=this.project(n.pos.clone().add(new H(0,.55,0))),r=t&&this.cars.get(t.id)===n,o=e.distanceTo(n.pos),a=s.inFront&&s.x>-50&&s.x<this.vw+50&&s.y>-50&&s.y<this.vh+50&&o<26;n.tag.style.display=a?"":"none",a&&(n.tag.style.transform=`translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -100%)`,n.tag.classList.toggle("active",!!r),n.tag.classList.toggle("offline",!!n.offline),n.tag.style.zIndex=r?5:2)}for(let[n,s]of this.houses){let r=new H(s.plot.x,s.top+.12,s.plot.z),o=this.project(r),a=e.distanceTo(r),l=this.visit&&this.visit.id===n,c=o.inFront&&o.x>0&&o.x<this.vw&&o.y>30&&o.y<this.vh&&a<30;s.el.style.display=c?"":"none",c&&(s.el.classList.toggle("far",a>14&&!l),s.el.style.transform=`translate(${o.x.toFixed(1)}px, ${o.y.toFixed(1)}px) translate(-50%, -100%)`)}for(let[n,s]of this.estates){if(!s.n)continue;let r=Uy.set(s.e.x,s.e.y+s.e.top+.16,s.e.z),o=e.distanceTo(r),a=this.project(r),l=this.visit&&this.visit.unit&&this.estates.size&&this.visit.unit!=="house"&&this.estateOf(this.visit.unit)===s,c=a.inFront&&a.x>0&&a.x<this.vw&&a.y>30&&a.y<this.vh&&o<30;if(s.el.style.display=c?"":"none",!c)continue;let h=o>(s.far?13:14)&&!l;h!==s.far&&(s.far=h,s.el.classList.toggle("far",h)),l!==s.here&&(s.here=l);for(let f of s.el.children)f.hidden=!1;if(l&&n==="condo")for(let[f,u]of this.owned)u.E===s&&(u.chip.hidden=f!==this.visit.unit);s.el.style.transform=`translate(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px) translate(-50%, -100%)`}for(let n of this.forkLabels){if(n.hidden)continue;let s=this.project(new H(+n.dataset.x,+n.dataset.y,+n.dataset.z));n.style.transform=`translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -100%)`}}diag(){let t=this.state,e=this.camera;e.updateMatrixWorld();let n=0,s=new Set;for(let l of this.L.tiles){let c=this.project(cp(this.L.tilePos(l.id)));c.inFront&&c.x>=0&&c.x<=this.vw&&c.y>=0&&c.y<=this.vh&&(n++,s.add(l.id))}let r={visible:n,fov:this.cam.fov,pitch:this.cam.pitch+this.cam.manual.pitch,dist:+this.cam.distNow.toFixed(2),lookK:+this.cam.lookK.toFixed(3),mode:this.cam.mode,vw:this.vw,vh:this.vh},o=t&&t.players.find(l=>l.id===t.currentId),a=o&&this.cars.get(o.id);if(a){let l=this.project(a.pos);r.carX=+(l.x/this.vw).toFixed(3),r.carY=+(l.y/this.vh).toFixed(3);let c=1/0,h=-1/0,f=Bh,u=a.obj.userData.body.matrixWorld;for(let x of a.obj.userData.hull){let p=(f.copy(x).applyMatrix4(u).project(e).x+1)/2*this.vw;c=Math.min(c,p),h=Math.max(h,p)}r.carWpx=Math.round(h-c),r.carWpct=+((h-c)/this.vw*100).toFixed(2);let m=0,d=a.tileId;for(let x=0;x<30;x++){let p=this.L.byId.get(d);if(!p||!p.next.length)break;if(d=p.next.length>1&&o.forkChoices[d]||p.next[0],s.has(d))m++;else break}r.ahead=m,r.tileId=a.tileId}return r}viewPolygon(){let t=new _o,e=new Vn(new H(0,1,0),-.3),n=[];for(let[s,r]of[[-1,1],[1,1],[1,-1],[-1,-1]]){t.setFromCamera(new Rt(s,r*(r>0?.85:1)),this.camera);let o=new H;if(!t.ray.intersectPlane(e,o))return null;let a=o.x-this.camera.position.x,l=o.z-this.camera.position.z,c=Math.hypot(a,l);c>40&&(o.x=this.camera.position.x+a/c*40,o.z=this.camera.position.z+l/c*40),n.push({x:o.x,z:o.z})}return n}dispose(){cancelAnimationFrame(this.raf),this.ro.disconnect(),this.io&&this.io.disconnect(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose();let e=t.material;e&&(e.map&&e.map.dispose(),e.dispose()),t.isInstancedMesh&&t.dispose()}),this.sun.shadow.map&&this.sun.shadow.map.dispose(),this.renderer.dispose(),this.overlay.textContent="",this.mount.removeChild(this.renderer.domElement)}};function Oy(){let t=new es(new En(.05,1),new De({roughness:1}),26),e=new ge,n=new H,s=["#efe6d2","#efe6d2","#f7d774","#f28ba8","#7cc6e0"];for(let r=0;r<26;r++)t.setColorAt(r,new kt(s[r%5]));return t.visible=!1,t.frustumCulled=!1,{mesh:t,play(r,o,a){if(t.visible=!a&&o>0&&o<1,!!t.visible){for(let l=0;l<26;l++){let c=l%5<2,h=l*2.4,f=(o*(c?2.6:1)+l*.13)%1,u=c?.4+f*.35:.2+f*.6,m=c?.04+f*.12:.5+f*1.1-f*f*1.1,d=c?1.2*(1-f):o>.7?.45*(1-f):.001;e.makeRotationY(h).scale(n.setScalar(Math.max(.001,d))).setPosition(r.x+Math.cos(h)*u,r.y+m,r.z+Math.sin(h)*u),t.setMatrixAt(l,e)}t.instanceMatrix.needsUpdate=!0}}}}function lp(){try{let i=document.createElement("canvas");return!!(window.WebGL2RenderingContext&&i.getContext("webgl2"))||!!i.getContext("webgl")}catch{return!1}}function By(i,t,e,n,s,r,o){i.fillStyle="#dcebc9",i.fillRect(0,0,s,r);for(let[a,l,c,h]of t.hills){let[f,u]=e(a,l),m=i.createRadialGradient(f,u,0,f,u,c*n*1.4);m.addColorStop(0,`rgba(96,150,80,${Math.min(.55,h*.18)})`),m.addColorStop(1,"rgba(96,150,80,0)"),i.fillStyle=m,i.beginPath(),i.arc(f,u,c*n*1.4,0,Math.PI*2),i.fill()}i.beginPath();for(let a=o.x0-2;a<=o.x1+2;a+=.3){let[l,c]=e(a,He(a));a===o.x0-2?i.moveTo(l,c):i.lineTo(l,c)}i.lineTo(s+10,r+10),i.lineTo(-10,r+10),i.closePath(),i.fillStyle="#8fcbd3",i.fill(),i.strokeStyle="#f3dfa6",i.lineWidth=Math.max(2,n*.35),i.stroke(),i.setLineDash([n*.4,n*.35]),i.strokeStyle="rgba(110,110,110,0.55)",i.lineWidth=Math.max(1,n*.12);for(let a of[t.scenery.r304,t.scenery.wakamiya,t.scenery.monorail])i.beginPath(),a.forEach(([l,c],h)=>{let[f,u]=e(l,c);h?i.lineTo(f,u):i.moveTo(f,u)}),i.stroke();i.setLineDash([])}var Ul=class{constructor(t,e,n={}){this.cv=t,this.L=e,this.big=!!n.big,this.pad=n.pad||(this.big?40:10);let s=e.bounds;this.world={x0:s.minX-2.2,x1:s.maxX+2.4,z0:s.minZ-2.2,z1:s.maxZ+2.6}}resize(){let t=this.cv.getBoundingClientRect(),e=Math.min(2,window.devicePixelRatio||1);this.w=Math.max(10,t.width),this.h=Math.max(10,t.height),this.cv.width=Math.round(this.w*e),this.cv.height=Math.round(this.h*e),this.dpr=e;let n=this.world,s=(this.w-this.pad*2)/(n.x1-n.x0),r=(this.h-this.pad*2)/(n.z1-n.z0);this.s=Math.min(s,r),this.ox=(this.w-(n.x1-n.x0)*this.s)/2-n.x0*this.s,this.oz=(this.h-(n.z1-n.z0)*this.s)/2-n.z0*this.s}P(t,e){return[this.ox+t*this.s,this.oz+e*this.s]}draw(t,e){if(this.w||this.resize(),!(this.s>0))return;let n=this.cv.getContext("2d"),s=this.L,r=this.s;n.setTransform(this.dpr,0,0,this.dpr,0,0),n.clearRect(0,0,this.w,this.h),By(n,s,(h,f)=>this.P(h,f),r,this.w,this.h,this.world);let o={},a=t&&t.players?t.players.find(h=>h.id===t.currentId):null;for(let h of s.edges){let f=s.byId.get(h.from).zone;n.strokeStyle="#ffffff",n.lineWidth=Math.max(3,r*.55),n.lineCap="round",n.beginPath();for(let u=0;u<=12;u++){let m=h.at(u/12),[d,x]=this.P(m.x,m.z);u?n.lineTo(d,x):n.moveTo(d,x)}n.stroke(),n.strokeStyle=mh[f],n.lineWidth=Math.max(2,r*.32),n.stroke()}if(a&&a.forkChoices)for(let[h,f]of Object.entries(a.forkChoices)){let u=s.edge(h,f);if(u){n.strokeStyle=a.color,n.lineWidth=Math.max(3,r*.42),n.beginPath();for(let m=0;m<=12;m++){let d=u.at(m/12),[x,p]=this.P(d.x,d.z);m?n.lineTo(x,p):n.moveTo(x,p)}n.stroke()}}for(let h of s.tiles){let[f,u]=this.P(h.anchor.x,h.anchor.z),m=h.event,d=m.stop||m.type==="start",x=Gi[br(m)]||Gi.moneyPlus,p=d?Math.max(4,r*.42):Math.max(2,r*(this.big?.3:.2));n.fillStyle=this.big||d?x.fill:"#ffffff",n.strokeStyle=d?x.border||"#1f4d2b":this.big?"#4b4030":mh[h.zone],n.lineWidth=d?2:1.2,n.beginPath(),n.arc(f,u,p,0,Math.PI*2),n.fill(),n.stroke()}if(e&&e.length===4&&(n.beginPath(),e.forEach((h,f)=>{let[u,m]=this.P(h.x,h.z);f?n.lineTo(u,m):n.moveTo(u,m)}),n.closePath(),n.fillStyle="rgba(255,255,255,0.18)",n.fill(),n.strokeStyle="rgba(30,60,40,0.85)",n.lineWidth=1.5,n.stroke()),t&&t.players){let h={};t.players.forEach(f=>{(h[f.tileId]=h[f.tileId]||[]).push(f)});for(let[f,u]of Object.entries(h)){let m=s.byId.get(f);m&&u.forEach((d,x)=>{let[p,g]=this.P(m.anchor.x,m.anchor.z),y=x/u.length*Math.PI*2,v=u.length>1?Math.max(4,r*.35):0,_=p+Math.cos(y)*v,M=g+Math.sin(y)*v,S=t.currentId===d.id,b=(S?1.5:1)*Math.max(4,r*(this.big?.42:.3));S&&(n.fillStyle="rgba(255,255,255,0.85)",n.beginPath(),n.arc(_,M,b+4,0,Math.PI*2),n.fill()),n.fillStyle=d.color,n.strokeStyle="#1b1b1b",n.lineWidth=2,n.beginPath(),n.arc(_,M,b,0,Math.PI*2),n.fill(),n.stroke(),this.big&&(n.fillStyle="#1b1b1b",n.font=`800 ${Math.max(10,b*1.1)}px "M PLUS Rounded 1c", sans-serif`,n.fillText(Array.from(d.name)[0]||"?",_,M+.5))})}}let l=this.w-(this.big?34:16),c=this.big?34:16;n.fillStyle="#1f4d2b",n.font=`800 ${this.big?16:11}px sans-serif`,n.textAlign="center",n.beginPath(),n.moveTo(l,c-(this.big?14:9)),n.lineTo(l+(this.big?7:5),c+2),n.lineTo(l-(this.big?7:5),c+2),n.closePath(),n.fill(),n.fillText("N",l,c+(this.big?14:10))}};function hp(i){let t;try{t=new mr({antialias:!0,alpha:!0,powerPreference:"low-power"})}catch{return null}t.toneMapping=Ms,t.toneMappingExposure=.92,t.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),t.shadowMap.enabled=!0;let e=t.domElement,n=new xs,s=new gn(32,1.8,.1,20);n.add(new ys(15398143,9077864,1.5));let r=new as(16773336,2.65);r.position.set(1.6,3.6,2.6),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.bias=-8e-4,r.shadow.normalBias=.01,Object.assign(r.shadow.camera,{left:-1,right:1,top:1,bottom:-1,near:.5,far:9}),n.add(r);let o=new Ne;n.add(o);let a=new te(new Ie(.72,.75,.05,48),new De({color:"#8fc163",roughness:1}));a.position.y=-.026,a.receiveShadow=!0,o.add(a);let l=null,c=1,h=.24,f=0,u=.5,m=null,d=0,x=0,p=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;function g(){l&&(o.remove(l),l.geometry?l.geometry.dispose():l.userData.dispose(),l=null)}function y(_){g(),l=_.estate?Fd(_.estate,_.color):yl(_.regionId,_.gradeId,_.wall,_.roof,_.color);let M=_.estate?Cr(_.estate):null;c=M?M.top>1.2?1.75:1.42:1,h=M?M.top*.42:.24,a.scale.set(M?1.5:1,1,M?1.5:1),Object.assign(r.shadow.camera,{left:-c,right:c,top:c,bottom:-c}),r.shadow.camera.updateProjectionMatrix(),o.add(l)}y(i),e.addEventListener("pointerdown",_=>{m=_.clientX,e.setPointerCapture(_.pointerId)}),e.addEventListener("pointermove",_=>{m!=null&&(u+=(_.clientX-m)*.012,m=_.clientX,d=0)}),e.addEventListener("pointerup",()=>{m=null}),e.addEventListener("pointercancel",()=>{m=null});function v(_){if(f=requestAnimationFrame(v),document.hidden)return;let M=Math.min(.1,(_-x)/1e3);x=_,d+=M;let S=e.parentNode?e.parentNode.clientWidth:0,b=e.parentNode?e.parentNode.clientHeight:0;!S||!b||(e.dataset.s!==S+"x"+b&&(e.dataset.s=S+"x"+b,t.setSize(S,b,!1),s.aspect=S/b,s.updateProjectionMatrix()),!p&&m==null&&d>1.5&&(u+=M*.35),o.rotation.y=u,s.position.set(0,h+1.26*c,2.35*c),s.lookAt(0,h,0),t.render(n,s))}return{canvas:e,set:y,start(){x=performance.now(),f=requestAnimationFrame(v)},dispose(){cancelAnimationFrame(f),g(),a.geometry.dispose(),a.material.dispose(),t.dispose(),t.forceContextLoss&&t.forceContextLoss()}}}window.K3D={BoardView3D:Dl,MiniMap:Ul,buildLayout:al,webglAvailable:lp,createHousePreview:hp};})();
