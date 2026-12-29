(()=>{var pp=Object.create;var Wh=Object.defineProperty;var mp=Object.getOwnPropertyDescriptor;var gp=Object.getOwnPropertyNames;var xp=Object.getPrototypeOf,_p=Object.prototype.hasOwnProperty;var yp=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var bp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of gp(t))!_p.call(i,s)&&s!==e&&Wh(i,s,{get:()=>t[s],enumerable:!(n=mp(t,s))||n.enumerable});return i};var vp=(i,t,e)=>(e=i!=null?pp(xp(i)):{},bp(t||!i||!i.__esModule?Wh(e,"default",{value:i,enumerable:!0}):e,i));var Ku=yp((Ju,o0)=>{(function(i,t){typeof o0=="object"&&o0.exports?o0.exports=t():i.JGMoney=t()})(typeof self!="undefined"?self:Ju,function(){"use strict";var i=function(r){return String(Math.abs(Math.round(r))).replace(/\B(?=(\d{3})+(?!\d))/g,",")};function t(r){if(r==="USD")return{usd:!0,fmt:function(a){return(a<0?"\u2212":"")+"$"+i(a)},signed:function(a){return(a>0?"+":a<0?"\u2212":"")+"$"+i(a)},list:function(a){return a.map(function(c){return(c<0?"\u2212":"")+"$"+i(c)}).join("\uFF0F")},signedList:function(a){return a.map(this.signed).join("\uFF0F")}};var o=function(a){return(a>0?"+":a<0?"\u2212":"\xB1")+Math.abs(a)};return{usd:!1,fmt:function(a){return a+"\u4E07\u5186"},signed:function(a){return o(a)+"\u4E07\u5186"},list:function(a){return a.join("\uFF0F")+"\u4E07\u5186"},signedList:function(a){return a.map(o).join("\uFF0F")+"\u4E07\u5186"}}}var e=[[1,3],[4,7],[8,10]],n=function(r){return r<=e[0][1]?0:r<=e[1][1]?1:2},s=function(r){return e[r][0]+"\u301C"+e[r][1]};return{make:t,usd:t("USD"),yen:t("JPY"),PAY_ROLLS:e,bandOf:n,rollText:s}})});var Ef=0,Ml=1,wf=2;var ys=1,Af=2,dr=3,di=0,Sn=1,Tn=2,bs=0,pr=1,Sl=2,Tl=3,El=4,Rf=5;var vs=100,Cf=101,If=102,Pf=103,Nf=104,Lf=200,Df=201,Uf=202,Ff=203,wl=204,Al=205,Of=206,zf=207,Bf=208,Hf=209,Gf=210,Vf=211,kf=212,Wf=213,Xf=214,Pa=0,Na=1,La=2,tr=3,Da=4,Ua=5,Fa=6,Oa=7,pc=0,qf=1,Yf=2,pi=0,Rl=1,Cl=2,Il=3,Ms=4,Pl=5,Nl=6,Ll=7;var Dl=300,Ss=301,mr=302,mc=303,gc=304,za=1e3,ci=1001,Ba=1002,cn=1003,Zf=1004;var wo=1005;var vn=1006,xc=1007;var Li=1008;var Cn=1009,Ul=1010,Fl=1011,gr=1012,_c=1013,ei=1014,Wn=1015,ni=1016,yc=1017,bc=1018,Ts=1020,Ol=35902,zl=35899,Bl=1021,Hl=1022,ii=1023,Ci=1026,Di=1027,vc=1028,Mc=1029,ns=1030,Sc=1031;var Tc=1033,Ao=33776,Ro=33777,Co=33778,Io=33779,Ec=35840,wc=35841,Ac=35842,Rc=35843,Cc=36196,Ic=37492,Pc=37496,Nc=37488,Lc=37489,Po=37490,Dc=37491,Uc=37808,Fc=37809,Oc=37810,zc=37811,Bc=37812,Hc=37813,Gc=37814,Vc=37815,kc=37816,Wc=37817,Xc=37818,qc=37819,Yc=37820,Zc=37821,Jc=36492,Kc=36494,$c=36495,jc=36283,Qc=36284,No=36285,t0=36286;var jr=2300,Ha=2301,Ca=2302,hl=2303,fl=2400,ul=2401,dl=2402;var Jf=3200;var Lo=0,Kf=1,Ui="",xn="srgb",Qr="srgb-linear",to="linear",Re="srgb";var Ia=7680;var $f=519,jf=512,Qf=513,tu=514,Gl=515,eu=516,nu=517,Vl=518,kl=519,iu=35044;var Wl="300 es",kn=2e3,er=2001;function Mp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Sp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function su(){let i=eo("canvas");return i.style.display="block",i}var Xh={},nr=null;function Xl(...i){let t="THREE."+i.shift();nr?nr("log",t,...i):console.log(t,...i)}function ru(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function re(...i){i=ru(i);let t="THREE."+i.shift();if(nr)nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function oe(...i){i=ru(i);let t="THREE."+i.shift();if(nr)nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Jr(...i){let t=i.join(" ");t in Xh||(Xh[t]=!0,re(...i))}function ou(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var au={[Pa]:Pa,[La]:Fa,[Da]:Da,[tr]:Ua,[Na]:Na,[Fa]:La,[Oa]:Oa,[Ua]:tr},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var B0=Math.PI/180,Ga=180/Math.PI;function xr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function Tp(i,t){return(i%t+t)%t}function H0(i,t,e){return(1-e)*i+e*t}function cu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ql(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ep(i,t){if(t.constructor===Float32Array)return i;let e=ql(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function wp(i,t){if(t.constructor===Float32Array)return i;let e=ql(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var jl=class jl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jl.prototype.isVector2=!0;var Ut=jl,wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],m=r[o+1],d=r[o+2],x=r[o+3];if(f!==x||c!==u||l!==m||h!==d){let p=c*u+l*m+h*d+f*x;p<0&&(u=-u,m=-m,d=-d,x=-x,p=-p);let g=1-a;if(p<.9995){let y=Math.acos(p),S=Math.sin(y);g=Math.sin(g*y)/S,a=Math.sin(a*y)/S,c=c*g+u*a,l=l*g+m*a,h=h*g+d*a,f=f*g+x*a}else{c=c*g+u*a,l=l*g+m*a,h=h*g+d*a,f=f*g+x*a;let y=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=y,l*=y,h*=y,f*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],m=r[o+2],d=r[o+3];return t[e]=a*d+h*f+c*m-l*u,t[e+1]=c*d+h*u+l*f-a*m,t[e+2]=l*d+h*m+a*u-c*f,t[e+3]=h*d-a*f-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),m=c(s/2),d=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*m*d,this._y=l*m*f-u*h*d,this._z=l*h*d+u*m*f,this._w=l*h*f-u*m*d;break;case"YXZ":this._x=u*h*f+l*m*d,this._y=l*m*f-u*h*d,this._z=l*h*d-u*m*f,this._w=l*h*f+u*m*d;break;case"ZXY":this._x=u*h*f-l*m*d,this._y=l*m*f+u*h*d,this._z=l*h*d+u*m*f,this._w=l*h*f-u*m*d;break;case"ZYX":this._x=u*h*f-l*m*d,this._y=l*m*f+u*h*d,this._z=l*h*d-u*m*f,this._w=l*h*f+u*m*d;break;case"YZX":this._x=u*h*f+l*m*d,this._y=l*m*f+u*h*d,this._z=l*h*d-u*m*f,this._w=l*h*f-u*m*d;break;case"XZY":this._x=u*h*f-l*m*d,this._y=l*m*f-u*h*d,this._z=l*h*d+u*m*f,this._w=l*h*f+u*m*d;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ql=class Ql{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return G0.copy(this).projectOnVector(t),this.sub(G0)}reflect(t){return this.sub(G0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ql.prototype.isVector3=!0;var G=Ql,G0=new G,qh=new wn,th=class th{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],m=n[5],d=n[8],x=s[0],p=s[3],g=s[6],y=s[1],S=s[4],_=s[7],M=s[2],v=s[5],b=s[8];return r[0]=o*x+a*y+c*M,r[3]=o*p+a*S+c*v,r[6]=o*g+a*_+c*b,r[1]=l*x+h*y+f*M,r[4]=l*p+h*S+f*v,r[7]=l*g+h*_+f*b,r[2]=u*x+m*y+d*M,r[5]=u*p+m*S+d*v,r[8]=u*g+m*_+d*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,m=l*r-o*c,d=e*f+n*u+s*m;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Jr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(V0.makeScale(t,e)),this}rotate(t){return Jr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(V0.makeRotation(-t)),this}translate(t,e){return Jr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(V0.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};th.prototype.isMatrix3=!0;var ce=th,V0=new ce,Yh=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ap(){let i={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qr]:{primaries:t,whitePoint:n,transfer:to,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}var be=Ap();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bs,Va=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bs===void 0&&(Bs=eo("canvas")),Bs.width=t.width,Bs.height=t.height;let s=Bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=eo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rp=0,ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=xr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(k0(s[o].image)):r.push(k0(s[o]))}else r=k0(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function k0(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}var Cp=0,W0=new G,Mn=class i extends hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ci,s=ci,r=vn,o=Li,a=ii,c=Cn,l=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=xr(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(W0).x}get height(){return this.source.getSize(W0).y}get depth(){return this.source.getSize(W0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case za:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case Ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case za:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case Ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Dl;Mn.DEFAULT_ANISOTROPY=1;var eh=class eh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],d=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(d-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(d+p)<.1&&Math.abs(l+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,_=(m+1)/2,M=(g+1)/2,v=(h+u)/4,b=(f+x)/4,T=(d+p)/4;return S>_&&S>M?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=v/n,r=b/n):_>M?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=v/s,r=T/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=b/r,s=T/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-d)*(p-d)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-d)/y,this.y=(f-x)/y,this.z=(u-h)/y,this.w=Math.acos((l+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};eh.prototype.isVector4=!0;var ke=eh,ka=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends ka{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},no=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var dc=class dc{constructor(t,e,n,s,r,o,a,c,l,h,f,u,m,d,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,m,d,x,p)}set(t,e,n,s,r,o,a,c,l,h,f,u,m,d,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=m,g[7]=d,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),o=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,m=o*f,d=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+d*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=d+m*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,m=c*f,d=l*h,x=l*f;e[0]=u+x*a,e[4]=d*a-m,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-d,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,m=c*f,d=l*h,x=l*f;e[0]=u-x*a,e[4]=-o*f,e[8]=d+m*a,e[1]=m+d*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,m=o*f,d=a*h,x=a*f;e[0]=c*h,e[4]=d*l-m,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=m*l-d,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,m=o*l,d=a*c,x=a*l;e[0]=c*h,e[4]=x-u*f,e[8]=d*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*f+d,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*c,m=o*l,d=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=o*h,e[9]=m*f-d,e[2]=d*f-m,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ip,t,Pp)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ki.crossVectors(n,Dn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ki.crossVectors(n,Dn)),ki.normalize(),oa.crossVectors(Dn,ki),s[0]=ki.x,s[4]=oa.x,s[8]=Dn.x,s[1]=ki.y,s[5]=oa.y,s[9]=Dn.y,s[2]=ki.z,s[6]=oa.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],m=n[13],d=n[2],x=n[6],p=n[10],g=n[14],y=n[3],S=n[7],_=n[11],M=n[15],v=s[0],b=s[4],T=s[8],A=s[12],E=s[1],I=s[5],C=s[9],O=s[13],N=s[2],H=s[6],J=s[10],K=s[14],at=s[3],nt=s[7],lt=s[11],ot=s[15];return r[0]=o*v+a*E+c*N+l*at,r[4]=o*b+a*I+c*H+l*nt,r[8]=o*T+a*C+c*J+l*lt,r[12]=o*A+a*O+c*K+l*ot,r[1]=h*v+f*E+u*N+m*at,r[5]=h*b+f*I+u*H+m*nt,r[9]=h*T+f*C+u*J+m*lt,r[13]=h*A+f*O+u*K+m*ot,r[2]=d*v+x*E+p*N+g*at,r[6]=d*b+x*I+p*H+g*nt,r[10]=d*T+x*C+p*J+g*lt,r[14]=d*A+x*O+p*K+g*ot,r[3]=y*v+S*E+_*N+M*at,r[7]=y*b+S*I+_*H+M*nt,r[11]=y*T+S*C+_*J+M*lt,r[15]=y*A+S*O+_*K+M*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],m=t[14],d=t[3],x=t[7],p=t[11],g=t[15],y=c*m-l*u,S=a*m-l*f,_=a*u-c*f,M=o*m-l*h,v=o*u-c*h,b=o*f-a*h;return e*(x*y-p*S+g*_)-n*(d*y-p*M+g*v)+s*(d*S-x*M+g*b)-r*(d*_-x*v+p*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],m=t[11],d=t[12],x=t[13],p=t[14],g=t[15],y=e*a-n*o,S=e*c-s*o,_=e*l-r*o,M=n*c-s*a,v=n*l-r*a,b=s*l-r*c,T=h*x-f*d,A=h*p-u*d,E=h*g-m*d,I=f*p-u*x,C=f*g-m*x,O=u*g-m*p,N=y*O-S*C+_*I+M*E-v*A+b*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/N;return t[0]=(a*O-c*C+l*I)*H,t[1]=(s*C-n*O-r*I)*H,t[2]=(x*b-p*v+g*M)*H,t[3]=(u*v-f*b-m*M)*H,t[4]=(c*E-o*O-l*A)*H,t[5]=(e*O-s*E+r*A)*H,t[6]=(p*_-d*b-g*S)*H,t[7]=(h*b-u*_+m*S)*H,t[8]=(o*C-a*E+l*T)*H,t[9]=(n*E-e*C-r*T)*H,t[10]=(d*v-x*_+g*y)*H,t[11]=(f*_-h*v-m*y)*H,t[12]=(a*A-o*I-c*T)*H,t[13]=(e*I-n*A+s*T)*H,t[14]=(x*S-d*M-p*y)*H,t[15]=(h*M-f*S+u*y)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,m=r*h,d=r*f,x=o*h,p=o*f,g=a*f,y=c*l,S=c*h,_=c*f,M=n.x,v=n.y,b=n.z;return s[0]=(1-(x+g))*M,s[1]=(m+_)*M,s[2]=(d-S)*M,s[3]=0,s[4]=(m-_)*v,s[5]=(1-(u+g))*v,s[6]=(p+y)*v,s[7]=0,s[8]=(d+S)*b,s[9]=(p-y)*b,s[10]=(1-(u+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Hs.set(s[0],s[1],s[2]).length(),a=Hs.set(s[4],s[5],s[6]).length(),c=Hs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Jn.copy(this);let l=1/o,h=1/a,f=1/c;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=f,Jn.elements[9]*=f,Jn.elements[10]*=f,e.setFromRotationMatrix(Jn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=kn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),d,x;if(c)d=r/(o-r),x=o*r/(o-r);else if(a===kn)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===er)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=kn,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),d,x;if(c)d=1/(o-r),x=o/(o-r);else if(a===kn)d=-2/(o-r),x=-(o+r)/(o-r);else if(a===er)d=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};dc.prototype.isMatrix4=!0;var pe=dc,Hs=new G,Jn=new pe,Ip=new G(0,0,0),Pp=new G(1,1,1),ki=new G,oa=new G,Dn=new G,Jh=new pe,Kh=new wn,An=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kh.setFromEuler(this),this.setFromQuaternion(Kh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Np=0,$h=new G,Gs=new wn,Si=new pe,aa=new G,Vr=new G,Lp=new G,Dp=new wn,jh=new G(1,0,0),Qh=new G(0,1,0),tf=new G(0,0,1),ef={type:"added"},Up={type:"removed"},Vs={type:"childadded",child:null},X0={type:"childremoved",child:null},_n=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new An,n=new wn,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new ce}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(jh,t)}rotateY(t){return this.rotateOnAxis(Qh,t)}rotateZ(t){return this.rotateOnAxis(tf,t)}translateOnAxis(t,e){return $h.copy(t).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jh,t)}translateY(t){return this.translateOnAxis(Qh,t)}translateZ(t){return this.translateOnAxis(tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?aa.copy(t):aa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Vr,aa,this.up):Si.lookAt(aa,Vr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Si),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ef),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Up),X0.child=t,this.dispatchEvent(X0),X0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ef),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t,Lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,Dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),m=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_n.DEFAULT_UP=new G(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pe=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fp={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,d=.005;l.inputState.pinching&&u>m+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},ca={h:0,s:0,l:0};function q0(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=Tp(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=q0(o,r,t+1/3),this.g=q0(o,r,t),this.b=q0(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let n=lu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return be.workingToColorSpace(gn.copy(this),t),Math.round(_e(gn.r*255,0,255))*65536+Math.round(_e(gn.g*255,0,255))*256+Math.round(_e(gn.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(gn.copy(this),e);let n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=xn){be.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,s=gn.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(ca);let n=H0(Wi.h,ca.h,e),s=H0(Wi.s,ca.s,e),r=H0(Wi.l,ca.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Wt;Wt.NAMES=lu;var io=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gs=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new G,Ti=new G,Y0=new G,Ei=new G,ks=new G,Ws=new G,nf=new G,Z0=new G,J0=new G,K0=new G,$0=new ke,j0=new ke,Q0=new ke,Zi=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),Ti.subVectors(n,e),Y0.subVectors(t,e);let o=Kn.dot(Kn),a=Kn.dot(Ti),c=Kn.dot(Y0),l=Ti.dot(Ti),h=Ti.dot(Y0),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(l*c-a*h)*u,d=(o*h-a*c)*u;return r.set(1-m-d,d,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ei.x),c.addScaledVector(o,Ei.y),c.addScaledVector(a,Ei.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return $0.setScalar(0),j0.setScalar(0),Q0.setScalar(0),$0.fromBufferAttribute(t,e),j0.fromBufferAttribute(t,n),Q0.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($0,r.x),o.addScaledVector(j0,r.y),o.addScaledVector(Q0,r.z),o}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),Ti.subVectors(t,e),Kn.cross(Ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Kn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ks.subVectors(s,n),Ws.subVectors(r,n),Z0.subVectors(t,n);let c=ks.dot(Z0),l=Ws.dot(Z0);if(c<=0&&l<=0)return e.copy(n);J0.subVectors(t,s);let h=ks.dot(J0),f=Ws.dot(J0);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(ks,o);K0.subVectors(t,r);let m=ks.dot(K0),d=Ws.dot(K0);if(d>=0&&m<=d)return e.copy(r);let x=m*l-c*d;if(x<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(n).addScaledVector(Ws,a);let p=h*d-m*f;if(p<=0&&f-h>=0&&m-d>=0)return nf.subVectors(r,s),a=(f-h)/(f-h+(m-d)),e.copy(s).addScaledVector(nf,a);let g=1/(p+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(ks,o).addScaledVector(Ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),la.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(t.matrixWorld),this.union(la)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(kr),ha.subVectors(this.max,kr),Xs.subVectors(t.a,kr),qs.subVectors(t.b,kr),Ys.subVectors(t.c,kr),Xi.subVectors(qs,Xs),qi.subVectors(Ys,qs),us.subVectors(Xs,Ys);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-us.z,us.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,us.z,0,-us.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-us.y,us.x,0];return!tl(e,Xs,qs,Ys,ha)||(e=[1,0,0,0,1,0,0,0,1],!tl(e,Xs,qs,Ys,ha))?!1:(fa.crossVectors(Xi,qi),e=[fa.x,fa.y,fa.z],tl(e,Xs,qs,Ys,ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new G,new G,new G,new G,new G,new G,new G,new G],$n=new G,la=new Rn,Xs=new G,qs=new G,Ys=new G,Xi=new G,qi=new G,us=new G,kr=new G,ha=new G,fa=new G,ds=new G;function tl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ds.fromArray(i,r);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),c=t.dot(ds),l=e.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var je=new G,ua=new Ut,Op=0,Le=class extends hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Op++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=iu,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=t!==void 0?ql(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ua.fromBufferAttribute(this,e),ua.applyMatrix3(t),this.setXY(e,ua.x,ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ep(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wp(t,this.array)}};var so=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ro=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},zp=new Rn,Wr=new G,el=new G,fi=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);let e=Wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(el.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(el)),this.expandByPoint(Wr.copy(t.center).sub(el))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bp=0,Vn=new pe,nl=new _n,Zs=new G,Un=new Rn,Xr=new Rn,an=new G,xe=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mp(t)?ro:so)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return nl.lookAt(t),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Un.min,Xr.min),Un.expandByPoint(an),an.addVectors(Un.max,Xr.max),Un.expandByPoint(an)):(Un.expandByPoint(Xr.min),Un.expandByPoint(Xr.max))}Un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)an.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(an));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)an.fromBufferAttribute(a,l),c&&(Zs.fromBufferAttribute(t,l),an.add(Zs)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Le(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new G,c[A]=new G;let h=new G,f=new G,u=new G,m=new Ut,d=new Ut,x=new Ut,p=new G,g=new G;function y(A,E,I){l[A]=l[E]=l[I]=1,h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,I),m.fromBufferAttribute(r,A),d.fromBufferAttribute(r,E),x.fromBufferAttribute(r,I),f.sub(h),u.sub(h),d.sub(m),x.sub(m);let C=1/(d.x*x.y-x.x*d.y);isFinite(C)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-x.x).multiplyScalar(C),a[A].add(p),a[E].add(p),a[I].add(p),c[A].add(g),c[E].add(g),c[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,E=S.length;A<E;++A){let I=S[A],C=I.start,O=I.count;for(let N=C,H=C+O;N<H;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new G,M=new G,v=new G,b=new G;function T(A){v.fromBufferAttribute(s,A),b.copy(v);let E=a[A];_.copy(E),_.sub(v.multiplyScalar(v.dot(E))).normalize(),M.crossVectors(b,E);let C=M.dot(c[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,C)}for(let A=0,E=n.count;A<E;++A)l[A]&&T(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,l=new G,h=new G,f=new G;if(t)for(let u=0,m=t.count;u<m;u+=3){let d=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,d),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),m=0,d=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*h;for(let g=0;g<h;g++)u[d++]=l[m++]}return new Le(u,h,f)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],m=t(u,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var il=new G,Hp=new G,Gp=new ce,Fn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=il.subVectors(n,e).cross(Hp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(il),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gp.getNormalMatrix(t),s=this.coplanarPoint(il).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Vp=0,Ii=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=pr,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wl,this.blendDst=Al,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ia,this.stencilZFail=Ia,this.stencilZPass=Ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ai=new G,sl=new G,da=new G,pa=new G,oo=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){sl.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),pa.copy(this.origin).sub(sl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(da),a=pa.dot(this.direction),c=-pa.dot(da),l=pa.lengthSq(),h=Math.abs(1-o*o),f,u,m,d;if(h>0)if(f=o*c-a,u=o*a-c,d=r*h,f>=0)if(u>=-d)if(u<=d){let x=1/h;f*=x,u*=x,m=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u<=-d?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=d?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(sl).addScaledVector(da,u),m}intersectSphere(t,e){if(t.radius<0)return null;Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,m=t.z-o.z,d=e.x-o.x,x=e.y-o.y,p=e.z-o.z,g=n.x-o.x,y=n.y-o.y,S=n.z-o.z,_=Math.abs(c),M=Math.abs(l),v=Math.abs(h),b,T,A,E,I,C,O,N,H,J,K,at;if(_>=M&&_>=v?(A=c,C=f,H=d,at=g,c>=0?(b=l,T=h,E=u,I=m,O=x,N=p,J=y,K=S):(b=h,T=l,E=m,I=u,O=p,N=x,J=S,K=y)):M>=v?(A=l,C=u,H=x,at=y,l>=0?(b=h,T=c,E=m,I=f,O=p,N=d,J=S,K=g):(b=c,T=h,E=f,I=m,O=d,N=p,J=g,K=S)):(A=h,C=m,H=p,at=S,h>=0?(b=c,T=l,E=f,I=u,O=d,N=x,J=g,K=y):(b=l,T=c,E=u,I=f,O=x,N=d,J=y,K=g)),A===0)return null;let nt=b/A,lt=T/A,ot=1/A,dt=E-nt*C,U=I-lt*C,z=O-nt*H,W=N-lt*H,V=J-nt*at,et=K-lt*at,j=V*W-et*z,Z=dt*et-U*V,ft=z*U-W*dt;if(s){if(j<0||Z<0||ft<0)return null}else if((j<0||Z<0||ft<0)&&(j>0||Z>0||ft>0))return null;let ct=j+Z+ft;if(ct===0)return null;let vt=ot*(j*C+Z*H+ft*at);return(ct>0?vt<0:vt>0)?null:this.at(vt/ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jn=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},sf=new pe,ps=new oo,ma=new fi,rf=new G,ga=new G,xa=new G,_a=new G,rl=new G,ya=new G,of=new G,ba=new G,te=class extends _n{constructor(t=new xe,e=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ya.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(rl.fromBufferAttribute(f,t),o?ya.addScaledVector(rl,h):ya.addScaledVector(rl.sub(e),h))}e.add(ya)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(ma.containsPoint(ps.origin)===!1&&(ps.intersectSphere(ma,rf)===null||ps.origin.distanceToSquared(rf)>(t.far-t.near)**2))&&(sf.copy(r).invert(),ps.copy(t.ray).applyMatrix4(sf),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,x=u.length;d<x;d++){let p=u[d],g=o[p.materialIndex],y=Math.max(p.start,m.start),S=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,M=S;_<M;_+=3){let v=a.getX(_),b=a.getX(_+1),T=a.getX(_+2);s=va(this,g,t,n,l,h,f,v,b,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=d,g=x;p<g;p+=3){let y=a.getX(p),S=a.getX(p+1),_=a.getX(p+2);s=va(this,o,t,n,l,h,f,y,S,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let d=0,x=u.length;d<x;d++){let p=u[d],g=o[p.materialIndex],y=Math.max(p.start,m.start),S=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,M=S;_<M;_+=3){let v=_,b=_+1,T=_+2;s=va(this,g,t,n,l,h,f,v,b,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=d,g=x;p<g;p+=3){let y=p,S=p+1,_=p+2;s=va(this,o,t,n,l,h,f,y,S,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function kp(i,t,e,n,s,r,o,a){let c;if(t.side===Sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===di,a),c===null)return null;ba.copy(a),ba.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ba);return l<e.near||l>e.far?null:{distance:l,point:ba.clone(),object:i}}function va(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ga),i.getVertexPosition(c,xa),i.getVertexPosition(l,_a);let h=kp(i,t,e,n,ga,xa,_a,of);if(h){let f=new G;Zi.getBarycoord(of,ga,xa,_a,f),s&&(h.uv=Zi.getInterpolatedAttribute(s,a,c,l,f,new Ut)),r&&(h.uv1=Zi.getInterpolatedAttribute(r,a,c,l,f,new Ut)),o&&(h.normal=Zi.getInterpolatedAttribute(o,a,c,l,f,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new G,materialIndex:0};Zi.getNormal(ga,xa,_a,u.normal),h.face=u,h.barycoord=f}return h}var ao=class extends Mn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=cn,h=cn,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var or=class extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Js=new pe,af=new pe,Ma=[],cf=new Rn,Wp=new pe,qr=new te,Yr=new fi,Ji=class extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new or(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),cf.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(cf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),Yr.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),t.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),af.multiplyMatrices(n,Js),qr.matrixWorld=af,qr.raycast(t,Ma);for(let o=0,a=Ma.length;o<a;o++){let c=Ma[o];c.instanceId=r,c.object=this,e.push(c)}Ma.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ao(new Float32Array(s*this.count),s,this.count,vc,Wn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ms=new fi,Xp=new Ut(.5,.5),Sa=new G,Ki=class{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],m=r[7],d=r[8],x=r[9],p=r[10],g=r[11],y=r[12],S=r[13],_=r[14],M=r[15];if(s[0].setComponents(l-o,m-h,g-d,M-y).normalize(),s[1].setComponents(l+o,m+h,g+d,M+y).normalize(),s[2].setComponents(l+a,m+f,g+x,M+S).normalize(),s[3].setComponents(l-a,m-f,g-x,M-S).normalize(),n)s[4].setComponents(c,u,p,_).normalize(),s[5].setComponents(l-c,m-u,g-p,M-_).normalize();else if(s[4].setComponents(l-c,m-u,g-p,M-_).normalize(),e===kn)s[5].setComponents(l+c,m+u,g+p,M+_).normalize();else if(e===er)s[5].setComponents(c,u,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=Xp.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Sa.x=s.normal.x>0?t.max.x:t.min.x,Sa.y=s.normal.y>0?t.max.y:t.min.y,Sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lf=new pe,Xa=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];lf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ki),n[s].setFromProjectionMatrix(lf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var co=class extends Mn{constructor(t=[],e=Ss,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$i=class extends Mn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends Mn{constructor(t,e,n=ei,s,r,o,a=cn,c=cn,l,h=Ci,f=1){if(h!==Ci&&h!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lo=class extends Pi{constructor(t,e=ei,n=Ss,s,r,o=cn,a=cn,c,l=Ci){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ho=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fe=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,m=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(f,2));function d(x,p,g,y,S,_,M,v,b,T,A){let E=_/b,I=M/T,C=_/2,O=M/2,N=v/2,H=b+1,J=T+1,K=0,at=0,nt=new G;for(let lt=0;lt<J;lt++){let ot=lt*I-O;for(let dt=0;dt<H;dt++){let U=dt*E-C;nt[x]=U*y,nt[p]=ot*S,nt[g]=N,l.push(nt.x,nt.y,nt.z),nt[x]=0,nt[p]=0,nt[g]=v>0?1:-1,h.push(nt.x,nt.y,nt.z),f.push(dt/b),f.push(1-lt/T),K+=1}}for(let lt=0;lt<T;lt++)for(let ot=0;ot<b;ot++){let dt=u+ot+H*lt,U=u+ot+H*(lt+1),z=u+(ot+1)+H*(lt+1),W=u+(ot+1)+H*lt;c.push(dt,U,W),c.push(U,z,W),at+=6}a.addGroup(m,at,A),m+=at,u+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fo=class i extends xe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,f=Math.PI/2*t,u=e,m=2*f+u,d=n*2+r,x=s+1,p=new G,g=new G;for(let y=0;y<=d;y++){let S=0,_=0,M=0,v=0;if(y<=n){let A=y/n,E=A*Math.PI/2;_=-h-t*Math.cos(E),M=t*Math.sin(E),v=-t*Math.cos(E),S=A*f}else if(y<=n+r){let A=(y-n)/r;_=-h+A*e,M=t,v=0,S=f+A*u}else{let A=(y-n-r)/n,E=A*Math.PI/2;_=h+t*Math.sin(E),M=t*Math.cos(E),v=t*Math.sin(E),S=f+u+A*f}let b=Math.max(0,Math.min(1,S/m)),T=0;y===0?T=.5/s:y===d&&(T=-.5/s);for(let A=0;A<=s;A++){let E=A/s,I=E*Math.PI*2,C=Math.sin(I),O=Math.cos(I);g.x=-M*O,g.y=_,g.z=M*C,a.push(g.x,g.y,g.z),p.set(-M*O,v,M*C),p.normalize(),c.push(p.x,p.y,p.z),l.push(E+T,b)}if(y>0){let A=(y-1)*x;for(let E=0;E<s;E++){let I=A+E,C=A+E+1,O=y*x+E,N=y*x+E+1;o.push(I,C,O),o.push(C,N,O)}}}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Te=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],d=0,x=[],p=n/2,g=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(m,2));function y(){let _=new G,M=new G,v=0,b=(e-t)/n;for(let T=0;T<=r;T++){let A=[],E=T/r,I=E*(e-t)+t;for(let C=0;C<=s;C++){let O=C/s,N=O*c+a,H=Math.sin(N),J=Math.cos(N);M.x=I*H,M.y=-E*n+p,M.z=I*J,f.push(M.x,M.y,M.z),_.set(H,b,J).normalize(),u.push(_.x,_.y,_.z),m.push(O,1-E),A.push(d++)}x.push(A)}for(let T=0;T<s;T++)for(let A=0;A<r;A++){let E=x[A][T],I=x[A+1][T],C=x[A+1][T+1],O=x[A][T+1];(t>0||A!==0)&&(h.push(E,I,O),v+=3),(e>0||A!==r-1)&&(h.push(I,C,O),v+=3)}l.addGroup(g,v,0),g+=v}function S(_){let M=d,v=new Ut,b=new G,T=0,A=_===!0?t:e,E=_===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,p*E,0),u.push(0,E,0),m.push(.5,.5),d++;let I=d;for(let C=0;C<=s;C++){let N=C/s*c+a,H=Math.cos(N),J=Math.sin(N);b.x=A*J,b.y=p*E,b.z=A*H,f.push(b.x,b.y,b.z),u.push(0,E,0),v.x=H*.5+.5,v.y=J*.5*E+.5,m.push(v.x,v.y),d++}for(let C=0;C<s;C++){let O=M+C,N=I+C;_===!0?h.push(N,N+1,O):h.push(N+1,N,O),T+=3}l.addGroup(g,T,_===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qn=class i extends Te{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qa=class i extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new G,_=new G,M=new G;for(let v=0;v<e.length;v+=3)m(e[v+0],S),m(e[v+1],_),m(e[v+2],M),c(S,_,M,y)}function c(y,S,_,M){let v=M+1,b=[];for(let T=0;T<=v;T++){b[T]=[];let A=y.clone().lerp(_,T/v),E=S.clone().lerp(_,T/v),I=v-T;for(let C=0;C<=I;C++)C===0&&T===v?b[T][C]=A:b[T][C]=A.clone().lerp(E,C/I)}for(let T=0;T<v;T++)for(let A=0;A<2*(v-T)-1;A++){let E=Math.floor(A/2);A%2===0?(u(b[T][E+1]),u(b[T+1][E]),u(b[T][E])):(u(b[T][E+1]),u(b[T+1][E+1]),u(b[T+1][E]))}}function l(y){let S=new G;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(y),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){let y=new G;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let _=p(y)/2/Math.PI+.5,M=g(y)/Math.PI+.5;o.push(_,1-M)}d(),f()}function f(){for(let y=0;y<o.length;y+=6){let S=o[y+0],_=o[y+2],M=o[y+4],v=Math.max(S,_,M),b=Math.min(S,_,M);v>.9&&b<.1&&(S<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function m(y,S){let _=y*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function d(){let y=new G,S=new G,_=new G,M=new G,v=new Ut,b=new Ut,T=new Ut;for(let A=0,E=0;A<r.length;A+=9,E+=6){y.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),_.set(r[A+6],r[A+7],r[A+8]),v.set(o[E+0],o[E+1]),b.set(o[E+2],o[E+3]),T.set(o[E+4],o[E+5]),M.copy(y).add(S).add(_).divideScalar(3);let I=p(M);x(v,E+0,y,I),x(b,E+2,S,I),x(T,E+4,_,I)}}function x(y,S,_,M){M<0&&y.x===1&&(o[S]=y.x-1),_.x===0&&_.z===0&&(o[S]=M/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(o-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ut:new G);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,s=[],r=[],o=[],a=new G,c=new pe;for(let m=0;m<=t;m++){let d=m/t;s[m]=this.getTangentAt(d,new G)}r[0]=new G,o[0]=new G;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(_e(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,d))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(_e(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let d=1;d<=t;d++)r[d].applyMatrix4(c.makeRotationAxis(s[d],m*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ar=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,m=l-this.aY;c=u*h-m*f+this.aX,l=u*f+m*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ya=class extends ar{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,m*=h,s(o,a,u,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var hf=new G,ff=new G,ol=new Yl,al=new Yl,cl=new Yl,cr=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ff.subVectors(s[0],s[1]).add(s[0]),l=ff);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(hf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=hf),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,d=Math.pow(l.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(u),m),p=Math.pow(u.distanceToSquared(h),m);x<1e-4&&(x=1),d<1e-4&&(d=x),p<1e-4&&(p=x),ol.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,d,x,p),al.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,d,x,p),cl.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,d,x,p)}else this.curveType==="catmullrom"&&(ol.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),al.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),cl.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(ol.calc(c),al.calc(c),cl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function uf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function qp(i,t){let e=1-i;return e*e*t}function Yp(i,t){return 2*(1-i)*i*t}function Zp(i,t){return i*i*t}function Kr(i,t,e,n){return qp(i,t)+Yp(i,e)+Zp(i,n)}function Jp(i,t){let e=1-i;return e*e*e*t}function Kp(i,t){let e=1-i;return 3*e*e*i*t}function $p(i,t){return 3*(1-i)*i*i*t}function jp(i,t){return i*i*i*t}function $r(i,t,e,n,s){return Jp(i,t)+Kp(i,e)+$p(i,n)+jp(i,s)}var uo=class extends zn{constructor(t=new Ut,e=new Ut,n=new Ut,s=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(t,s.x,r.x,o.x,a.x),$r(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Za=class extends zn{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(t,s.x,r.x,o.x,a.x),$r(t,s.y,r.y,o.y,a.y),$r(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},po=class extends zn{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends zn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends zn{constructor(t=new Ut,e=new Ut,n=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Kr(t,s.x,r.x,o.x),Kr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ka=class extends zn{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Kr(t,s.x,r.x,o.x),Kr(t,s.y,r.y,o.y),Kr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(uf(a,c.x,l.x,h.x,f.x),uf(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ut().fromArray(s))}return this}},pl=Object.freeze({__proto__:null,ArcCurve:Ya,CatmullRomCurve3:cr,CubicBezierCurve:uo,CubicBezierCurve3:Za,EllipseCurve:ar,LineCurve:po,LineCurve3:Ja,QuadraticBezierCurve:mo,QuadraticBezierCurve3:Ka,SplineCurve:go}),$a=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new pl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ni=class extends $a{constructor(t){super(),this.type="Path",this.currentPoint=new Ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new po(this.currentPoint.clone(),new Ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new mo(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new uo(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s),new Ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new go(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new ar(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},De=class extends Ni{constructor(t){super(t),this.uuid=xr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ni().fromJSON(s))}return this}};function Qp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=hu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=sm(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,f=c;for(let u=e;u<s;u+=e){let m=i[u],d=i[u+1];m<a&&(a=m),d<c&&(c=d),m>h&&(h=m),d>f&&(f=d)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return xo(r,o,e,a,c,l,0),o}function hu(i,t,e,n,s){let r;if(s===mm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=df(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=df(o/n|0,i[o],i[o+1],r);return r&&lr(r,r.next)&&(yo(r),r=r.next),r}function xs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(lr(e,e.next)||qe(e.prev,e,e.next)===0)){if(yo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&lm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?em(i,n,s,r):tm(i)){t.push(c.i,i.i,l.i),yo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=nm(xs(i),t),xo(i,t,e,n,s,r,2)):o===2&&im(i,t,e,n,s,r):xo(xs(i),t,e,n,s,r,1);break}}}function tm(i){let t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),f=Math.min(a,c,l),u=Math.max(s,r,o),m=Math.max(a,c,l),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=u&&d.y>=f&&d.y<=m&&Zr(s,a,r,c,o,l,d.x,d.y)&&qe(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function em(i,t,e,n){let s=i.prev,r=i,o=i.next;if(qe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,m=Math.min(a,c,l),d=Math.min(h,f,u),x=Math.max(a,c,l),p=Math.max(h,f,u),g=ml(m,d,t,e,n),y=ml(x,p,t,e,n),S=i.prevZ,_=i.nextZ;for(;S&&S.z>=g&&_&&_.z<=y;){if(S.x>=m&&S.x<=x&&S.y>=d&&S.y<=p&&S!==s&&S!==o&&Zr(a,h,c,f,l,u,S.x,S.y)&&qe(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=m&&_.x<=x&&_.y>=d&&_.y<=p&&_!==s&&_!==o&&Zr(a,h,c,f,l,u,_.x,_.y)&&qe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=g;){if(S.x>=m&&S.x<=x&&S.y>=d&&S.y<=p&&S!==s&&S!==o&&Zr(a,h,c,f,l,u,S.x,S.y)&&qe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=y;){if(_.x>=m&&_.x<=x&&_.y>=d&&_.y<=p&&_!==s&&_!==o&&Zr(a,h,c,f,l,u,_.x,_.y)&&qe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function nm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!lr(n,s)&&uu(n,e,e.next,s)&&_o(n,s)&&_o(s,n)&&(t.push(n.i,e.i,s.i),yo(e),yo(e.next),e=i=s),e=e.next}while(e!==i);return xs(e)}function im(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&um(o,a)){let c=du(o,a);o=xs(o,o.next),c=xs(c,c.next),xo(o,t,e,n,s,r,0),xo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function sm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=hu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(fm(l))}s.sort(rm);for(let r=0;r<s.length;r++)e=om(s[r],e);return e}function rm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function om(i,t){let e=am(i,t);if(!e)return t;let n=du(e,i);return xs(n,n.next),xs(e,e.next)}function am(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(lr(i,e))return e;do{if(lr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&fu(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);_o(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&cm(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function cm(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function lm(i,t,e,n){let s=i;do s.z===0&&(s.z=ml(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hm(s)}function hm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ml(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function fm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Zr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&fu(i,t,e,n,s,r,o,a)}function um(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!dm(i,t)&&(_o(i,t)&&_o(t,i)&&pm(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||lr(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function lr(i,t){return i.x===t.x&&i.y===t.y}function uu(i,t,e,n){let s=Ea(qe(i,t,e)),r=Ea(qe(i,t,n)),o=Ea(qe(e,n,i)),a=Ea(qe(e,n,t));return!!(s!==r&&o!==a||s===0&&Ta(i,e,t)||r===0&&Ta(i,n,t)||o===0&&Ta(e,i,n)||a===0&&Ta(e,t,n))}function Ta(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ea(i){return i>0?1:i<0?-1:0}function dm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&uu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function _o(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function pm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function du(i,t){let e=gl(i.i,i.x,i.y),n=gl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function df(i,t,e,n){let s=gl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function yo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var xl=class{static triangulate(t,e,n=2){return Qp(t,e,n)}},li=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];pf(t),mf(n,t);let o=t.length;e.forEach(pf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,mf(n,e[c]);let a=xl.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function pf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function mf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ye=class i extends xe{constructor(t=new De([new Ut(.5,.5),new Ut(-.5,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:m-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:gm,S,_=!1,M,v,b,T;if(g){S=g.getSpacedPoints(h),_=!0,u=!1;let st=g.isCatmullRomCurve3?g.closed:!1;M=g.computeFrenetFrames(h,st),v=new G,b=new G,T=new G}u||(p=0,m=0,d=0,x=0);let A=a.extractPoints(l),E=A.shape,I=A.holes;if(!li.isClockWise(E)){E=E.reverse();for(let st=0,bt=I.length;st<bt;st++){let yt=I[st];li.isClockWise(yt)&&(I[st]=yt.reverse())}}function O(st){let yt=10000000000000001e-36,Pt=st[0];for(let Rt=1;Rt<=st.length;Rt++){let $t=Rt%st.length,kt=st[$t],ne=kt.x-Pt.x,he=kt.y-Pt.y,ve=ne*ne+he*he,q=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Pt.x),Math.abs(Pt.y)),Be=yt*q*q;if(ve<=Be){st.splice($t,1),Rt--;continue}Pt=kt}}O(E),I.forEach(O);let N=I.length,H=E;for(let st=0;st<N;st++){let bt=I[st];E=E.concat(bt)}function J(st,bt,yt){return bt||oe("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(bt,yt)}let K=E.length;function at(st,bt,yt){let Pt,Rt,$t,kt=st.x-bt.x,ne=st.y-bt.y,he=yt.x-st.x,ve=yt.y-st.y,q=kt*kt+ne*ne,Be=kt*ve-ne*he;if(Math.abs(Be)>Number.EPSILON){let ue=Math.sqrt(q),Me=Math.sqrt(he*he+ve*ve),Ot=bt.x-ne/ue,He=bt.y+kt/ue,jt=yt.x-ve/Me,se=yt.y+he/Me,B=((jt-Ot)*ve-(se-He)*he)/(kt*ve-ne*he);Pt=Ot+kt*B-st.x,Rt=He+ne*B-st.y;let P=Pt*Pt+Rt*Rt;if(P<=2)return new Ut(Pt,Rt);$t=Math.sqrt(P/2)}else{let ue=!1;kt>Number.EPSILON?he>Number.EPSILON&&(ue=!0):kt<-Number.EPSILON?he<-Number.EPSILON&&(ue=!0):Math.sign(ne)===Math.sign(ve)&&(ue=!0),ue?(Pt=-ne,Rt=kt,$t=Math.sqrt(q)):(Pt=kt,Rt=ne,$t=Math.sqrt(q/2))}return new Ut(Pt/$t,Rt/$t)}let nt=[];for(let st=0,bt=H.length,yt=bt-1,Pt=st+1;st<bt;st++,yt++,Pt++)yt===bt&&(yt=0),Pt===bt&&(Pt=0),nt[st]=at(H[st],H[yt],H[Pt]);let lt=[],ot,dt=nt.concat();for(let st=0,bt=N;st<bt;st++){let yt=I[st];ot=[];for(let Pt=0,Rt=yt.length,$t=Rt-1,kt=Pt+1;Pt<Rt;Pt++,$t++,kt++)$t===Rt&&($t=0),kt===Rt&&(kt=0),ot[Pt]=at(yt[Pt],yt[$t],yt[kt]);lt.push(ot),dt=dt.concat(ot)}let U;if(p===0)U=li.triangulateShape(H,I);else{let st=[],bt=[];for(let yt=0;yt<p;yt++){let Pt=yt/p,Rt=m*Math.cos(Pt*Math.PI/2),$t=d*Math.sin(Pt*Math.PI/2)+x;for(let kt=0,ne=H.length;kt<ne;kt++){let he=J(H[kt],nt[kt],$t);Z(he.x,he.y,-Rt),Pt===0&&st.push(he)}for(let kt=0,ne=N;kt<ne;kt++){let he=I[kt];ot=lt[kt];let ve=[];for(let q=0,Be=he.length;q<Be;q++){let ue=J(he[q],ot[q],$t);Z(ue.x,ue.y,-Rt),Pt===0&&ve.push(ue)}Pt===0&&bt.push(ve)}}U=li.triangulateShape(st,bt)}let z=U.length,W=d+x;for(let st=0;st<K;st++){let bt=u?J(E[st],dt[st],W):E[st];_?(b.copy(M.normals[0]).multiplyScalar(bt.x),v.copy(M.binormals[0]).multiplyScalar(bt.y),T.copy(S[0]).add(b).add(v),Z(T.x,T.y,T.z)):Z(bt.x,bt.y,0)}for(let st=1;st<=h;st++)for(let bt=0;bt<K;bt++){let yt=u?J(E[bt],dt[bt],W):E[bt];_?(b.copy(M.normals[st]).multiplyScalar(yt.x),v.copy(M.binormals[st]).multiplyScalar(yt.y),T.copy(S[st]).add(b).add(v),Z(T.x,T.y,T.z)):Z(yt.x,yt.y,f/h*st)}for(let st=p-1;st>=0;st--){let bt=st/p,yt=m*Math.cos(bt*Math.PI/2),Pt=d*Math.sin(bt*Math.PI/2)+x;for(let Rt=0,$t=H.length;Rt<$t;Rt++){let kt=J(H[Rt],nt[Rt],Pt);Z(kt.x,kt.y,f+yt)}for(let Rt=0,$t=I.length;Rt<$t;Rt++){let kt=I[Rt];ot=lt[Rt];for(let ne=0,he=kt.length;ne<he;ne++){let ve=J(kt[ne],ot[ne],Pt);_?Z(ve.x,ve.y+S[h-1].y,S[h-1].x+yt):Z(ve.x,ve.y,f+yt)}}}V(),et();function V(){let st=s.length/3;if(u){let bt=0,yt=K*bt;for(let Pt=0;Pt<z;Pt++){let Rt=U[Pt];ft(Rt[2]+yt,Rt[1]+yt,Rt[0]+yt)}bt=h+p*2,yt=K*bt;for(let Pt=0;Pt<z;Pt++){let Rt=U[Pt];ft(Rt[0]+yt,Rt[1]+yt,Rt[2]+yt)}}else{for(let bt=0;bt<z;bt++){let yt=U[bt];ft(yt[2],yt[1],yt[0])}for(let bt=0;bt<z;bt++){let yt=U[bt];ft(yt[0]+K*h,yt[1]+K*h,yt[2]+K*h)}}n.addGroup(st,s.length/3-st,0)}function et(){let st=s.length/3,bt=0;j(H,bt),bt+=H.length;for(let yt=0,Pt=I.length;yt<Pt;yt++){let Rt=I[yt];j(Rt,bt),bt+=Rt.length}n.addGroup(st,s.length/3-st,1)}function j(st,bt){let yt=st.length;for(;--yt>=0;){let Pt=yt,Rt=yt-1;Rt<0&&(Rt=st.length-1);for(let $t=0,kt=h+p*2;$t<kt;$t++){let ne=K*$t,he=K*($t+1),ve=bt+Pt+ne,q=bt+Rt+ne,Be=bt+Rt+he,ue=bt+Pt+he;ct(ve,q,Be,ue)}}}function Z(st,bt,yt){c.push(st),c.push(bt),c.push(yt)}function ft(st,bt,yt){vt(st),vt(bt),vt(yt);let Pt=s.length/3,Rt=y.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);St(Rt[0]),St(Rt[1]),St(Rt[2])}function ct(st,bt,yt,Pt){vt(st),vt(bt),vt(Pt),vt(bt),vt(yt),vt(Pt);let Rt=s.length/3,$t=y.generateSideWallUV(n,s,Rt-6,Rt-3,Rt-2,Rt-1);St($t[0]),St($t[1]),St($t[3]),St($t[1]),St($t[2]),St($t[3])}function vt(st){s.push(c[st*3+0]),s.push(c[st*3+1]),s.push(c[st*3+2])}function St(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new pl[s.type]().fromJSON(s)),new i(n,t.options)}},gm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Ut(r,o),new Ut(a,c),new Ut(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],m=t[s*3+1],d=t[s*3+2],x=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ut(o,1-c),new Ut(l,1-f),new Ut(u,1-d),new Ut(x,1-g)]:[new Ut(a,1-c),new Ut(h,1-f),new Ut(m,1-d),new Ut(p,1-g)]}};function xm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var en=class i extends qa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ti=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,m=[],d=[],x=[],p=[];for(let g=0;g<h;g++){let y=g*u-o;for(let S=0;S<l;S++){let _=S*f-r;d.push(_,-y,0),x.push(0,0,1),p.push(S/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<a;y++){let S=y+l*g,_=y+l*(g+1),M=y+1+l*(g+1),v=y+1+l*g;m.push(S,_,v),m.push(_,M,v)}this.setIndex(m),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},hr=class i extends xe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=t,u=(e-t)/s,m=new G,d=new Ut;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let g=r+p/n*o;m.x=f*Math.cos(g),m.y=f*Math.sin(g),c.push(m.x,m.y,m.z),l.push(0,0,1),d.x=(m.x/e+1)/2,d.y=(m.y/e+1)/2,h.push(d.x,d.y)}f+=u}for(let x=0;x<s;x++){let p=x*(n+1);for(let g=0;g<n;g++){let y=g+p,S=y,_=y+n+1,M=y+n+2,v=y+1;a.push(S,_,v),a.push(_,M,v)}}this.setIndex(a),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},fr=class i extends xe{constructor(t=new De([new Ut(0,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(r,3)),this.setAttribute("uv",new Kt(o,2));function l(h){let f=s.length/3,u=h.extractPoints(e),m=u.shape,d=u.holes;li.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,g=d.length;p<g;p++){let y=d[p];li.isClockWise(y)===!0&&(d[p]=y.reverse())}let x=li.triangulateShape(m,d);for(let p=0,g=d.length;p<g;p++){let y=d[p];m=m.concat(y)}for(let p=0,g=m.length;p<g;p++){let y=m[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,g=x.length;p<g;p++){let y=x[p],S=y[0]+f,_=y[1]+f,M=y[2]+f;n.push(S,_,M),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return _m(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function _m(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ze=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new G,u=new G,m=[],d=[],x=[],p=[];for(let g=0;g<=n;g++){let y=[],S=g/n,_=o+S*a,M=t*Math.cos(_),v=Math.sqrt(t*t-M*M),b=0;g===0&&o===0?b=.5/e:g===n&&c===Math.PI&&(b=-.5/e);for(let T=0;T<=e;T++){let A=T/e,E=s+A*r;f.x=-v*Math.cos(E),f.y=M,f.z=v*Math.sin(E),d.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(A+b,1-S),y.push(l++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let S=h[g][y+1],_=h[g][y],M=h[g+1][y],v=h[g+1][y+1];(g!==0||o>0)&&m.push(S,_,v),(g!==n-1||c<Math.PI)&&m.push(_,M,v)}this.setIndex(m),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(gf(s))s.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(gf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function yn(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let s in n)t[s]=n[s]}return t}function gf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ym(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var pu={clone:Es,merge:yn},bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=ym(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ja=class extends ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ne=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var bo=class extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=pc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qa=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tc=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ks(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ec=class extends ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fl,endingEnd:fl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ul:r=t,a=2*e-n;break;case dl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ul:o=t,c=2*n-e;break;case dl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,d=(n-e)/(s-e),x=d*d,p=x*d,g=-u*p+2*u*x-u*d,y=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*d+1,S=(-1-m)*p+(1.5+m)*x+.5*d,_=m*p-m*x;for(let M=0;M!==a;++M)r[M]=g*o[h+M]+y*o[l+M]+S*o[c+M]+_*o[f+M];return r}},nc=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},ic=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sc=class extends ji{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-e)/(s-e),x=1-d;for(let p=0;p!==a;++p)r[p]=o[l+p]*x+o[c+p]*d;return r}let u=a*2,m=t-1;for(let d=0;d!==a;++d){let x=o[l+d],p=o[c+d],g=m*u+d*2,y=f[g],S=f[g+1],_=t*u+d*2,M=h[_],v=h[_+1],b=Sm(n,e,y,M,s);r[d]=mu(b,x,S,v,p)}return r}};function mu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Mm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Sm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=mu(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Mm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ks(e,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ks(t.times,Array),values:Ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),wa(t.settings)&&(n.settings={inTangents:Ks(t.settings.inTangents,Array),outTangents:Ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case Ha:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break;case hl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return re("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return hl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;wa(this.settings)&&(xf(this.settings.inTangents,t),xf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;wa(this.settings)&&(_f(this.settings.inTangents,t),_f(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){oe("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){oe("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Sp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){oe("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ca,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,m=f+n;for(let d=0;d!==n;++d){let x=e[f+d];if(x!==e[u+d]||x!==e[m+d]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,wa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function _f(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Ha;var Qi=class extends Bn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=jr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};rc.prototype.ValueTypeName="color";var oc=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};oc.prototype.ValueTypeName="number";var ac=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)wn.slerpFlat(r,0,o,l-a,o,l,c);return r}},vo=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}};vo.prototype.ValueTypeName="quaternion";vo.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Bn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=jr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};cc.prototype.ValueTypeName="vector";var lc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let m=l[f],d=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gu=new lc,hc=class{constructor(t){this.manager=t!==void 0?t:gu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mo=class extends _n{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},_s=class extends Mo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ll=new pe,yf=new G,bf=new G,fc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;yf.setFromMatrixPosition(t.matrixWorld),e.position.copy(yf),bf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ll,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===er||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Aa=new G,Ra=new wn,ai=new G,So=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Aa,Ra,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ra,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Aa,Ra,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ra,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yi=new G,vf=new Ut,Mf=new Ut,hn=class extends So{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(B0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(B0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,vf,Mf),e.subVectors(Mf,vf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(B0*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var To=class extends So{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_l=class extends fc{constructor(){super(new To(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends Mo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new _l}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var $s=-90,js=1,ur=class extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn($s,js,t,e);s.layers=this.layers,this.add(s);let r=new hn($s,js,t,e);r.layers=this.layers,this.add(r);let o=new hn($s,js,t,e);o.layers=this.layers,this.add(o);let a=new hn($s,js,t,e);a.layers=this.layers,this.add(a);let c=new hn($s,js,t,e);c.layers=this.layers,this.add(c);let l=new hn($s,js,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},uc=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Jl="\\[\\]\\.:\\/",Tm=new RegExp("["+Jl+"]","g"),Kl="[^"+Jl+"]",Em="[^"+Jl.replace("\\.","")+"]",wm=/((?:WC+[\/:])*)/.source.replace("WC",Kl),Am=/(WCOD+)?/.source.replace("WCOD",Em),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),Cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),Im=new RegExp("^"+wm+Am+Rm+Cm+"$"),Pm=["material","materials","bones","map"],yl=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tm,"")}static parseTrackName(t){let e=Im.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=yl;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jy=new Float32Array(1);var Sf=new pe,Eo=class{constructor(t,e,n=0,s=1/0){this.ray=new oo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):oe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sf),this}intersectObject(t,e=!0,n=[]){return bl(t,this,n,e),n.sort(Tf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)bl(t[s],this,n,e);return n.sort(Tf),n}};function Tf(i,t){return i.distance-t.distance}function bl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)bl(r[o],t,e,!0)}}var nh=class nh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};nh.prototype.isMatrix2=!0;var vl=nh;function $l(i,t,e,n){let s=Nm(n);switch(e){case Bl:return i*t;case vc:return i*t/s.components*s.byteLength;case Mc:return i*t/s.components*s.byteLength;case ns:return i*t*2/s.components*s.byteLength;case Sc:return i*t*2/s.components*s.byteLength;case Hl:return i*t*3/s.components*s.byteLength;case ii:return i*t*4/s.components*s.byteLength;case Tc:return i*t*4/s.components*s.byteLength;case Ao:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Co:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:case Rc:return Math.max(i,16)*Math.max(t,8)/4;case Ec:case Ac:return Math.max(i,8)*Math.max(t,8)/2;case Cc:case Ic:case Nc:case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pc:case Po:case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jc:case Kc:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jc:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case No:case t0:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Nm(i){switch(i){case Cn:case Ul:return{byteLength:1,components:1};case gr:case Fl:case ni:return{byteLength:2,components:1};case yc:case bc:return{byteLength:2,components:4};case ei:case _c:case Wn:return{byteLength:4,components:1};case Ol:case zl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function zu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hm(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((m,d)=>m.start-d.start);let u=0;for(let m=1;m<f.length;m++){let d=f[u],x=f[m];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++u,f[u]=x)}f.length=u+1;for(let m=0,d=f.length;m<d;m++){let x=f[m];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vm=`#ifdef USE_ALPHAHASH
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
#endif`,km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ym=`#ifdef USE_AOMAP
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
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jm=`#ifdef USE_BATCHING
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
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,t1=`#ifdef USE_IRIDESCENCE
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
#endif`,e1=`#ifdef USE_BUMPMAP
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
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,a1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,c1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,l1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,h1=`#define PI 3.141592653589793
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
} // validated`,f1=`vec3 transformedNormal = objectNormal;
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
#endif`,u1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g1="gl_FragColor = linearToOutputTexel( gl_FragColor );",x1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_1=`#ifdef USE_ENVMAP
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
#endif`,y1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,b1=`#ifdef USE_ENVMAP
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
#endif`,v1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A1=`#ifdef USE_GRADIENTMAP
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
}`,R1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,N1=`#ifdef USE_ENVMAP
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
#endif`,L1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O1=`PhysicalMaterial material;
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
#endif`,z1=`uniform sampler2D dfgLUT;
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
}`,B1=`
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
#endif`,H1=`#if defined( RE_IndirectDiffuse )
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
#endif`,G1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,k1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K1=`#if defined( USE_POINTS_UV )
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
#endif`,$1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tg=`#if defined( USE_MORPHCOLORS )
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
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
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
#endif`,ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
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
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eg=`float getShadowMask() {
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
}`,wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gg=`uniform sampler2D t2D;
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform float backgroundBlurriness;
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`#include <common>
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
}`,Yg=`#if DEPTH_PACKING == 3200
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
}`,Zg=`#define DISTANCE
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
}`,Jg=`#define DISTANCE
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,ex=`uniform vec3 diffuse;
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define LAMBERT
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
}`,sx=`#define MATCAP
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
}`,rx=`#define MATCAP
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
}`,ox=`#define NORMAL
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
}`,ax=`#define NORMAL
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
}`,cx=`#define PHONG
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
}`,lx=`#define PHONG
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
}`,hx=`#define STANDARD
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
}`,fx=`#define STANDARD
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
}`,ux=`#define TOON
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
}`,dx=`#define TOON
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
}`,px=`uniform float size;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,xx=`uniform vec3 color;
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
}`,_x=`uniform float rotation;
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
}`,yx=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:Gm,alphahash_pars_fragment:Vm,alphamap_fragment:km,alphamap_pars_fragment:Wm,alphatest_fragment:Xm,alphatest_pars_fragment:qm,aomap_fragment:Ym,aomap_pars_fragment:Zm,batching_pars_vertex:Jm,batching_vertex:Km,begin_vertex:$m,beginnormal_vertex:jm,bsdfs:Qm,iridescence_fragment:t1,bumpmap_pars_fragment:e1,clipping_planes_fragment:n1,clipping_planes_pars_fragment:i1,clipping_planes_pars_vertex:s1,clipping_planes_vertex:r1,color_fragment:o1,color_pars_fragment:a1,color_pars_vertex:c1,color_vertex:l1,common:h1,defaultnormal_vertex:f1,displacementmap_pars_vertex:u1,displacementmap_vertex:d1,emissivemap_fragment:p1,emissivemap_pars_fragment:m1,colorspace_fragment:g1,colorspace_pars_fragment:x1,envmap_fragment:_1,envmap_common_pars_fragment:y1,envmap_pars_fragment:b1,envmap_pars_vertex:v1,envmap_physical_pars_fragment:N1,envmap_vertex:M1,fog_vertex:S1,fog_pars_vertex:T1,fog_fragment:E1,fog_pars_fragment:w1,gradientmap_pars_fragment:A1,lightmap_pars_fragment:R1,lights_lambert_fragment:C1,lights_lambert_pars_fragment:I1,lights_pars_begin:P1,lights_toon_fragment:L1,lights_toon_pars_fragment:D1,lights_phong_fragment:U1,lights_phong_pars_fragment:F1,lights_physical_fragment:O1,lights_physical_pars_fragment:z1,lights_fragment_begin:B1,lights_fragment_maps:H1,lights_fragment_end:G1,lightprobes_pars_fragment:V1,logdepthbuf_fragment:k1,logdepthbuf_pars_fragment:W1,logdepthbuf_pars_vertex:X1,logdepthbuf_vertex:q1,map_fragment:Y1,map_pars_fragment:Z1,map_particle_fragment:J1,map_particle_pars_fragment:K1,metalnessmap_fragment:$1,metalnessmap_pars_fragment:j1,morphinstance_vertex:Q1,morphcolor_vertex:tg,morphnormal_vertex:eg,morphtarget_pars_vertex:ng,morphtarget_vertex:ig,normal_fragment_begin:sg,normal_fragment_maps:rg,normal_pars_fragment:og,normal_pars_vertex:ag,normal_vertex:cg,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:dg,opaque_fragment:pg,packing:mg,premultiplied_alpha_fragment:gg,project_vertex:xg,dithering_fragment:_g,dithering_pars_fragment:yg,roughnessmap_fragment:bg,roughnessmap_pars_fragment:vg,shadowmap_pars_fragment:Mg,shadowmap_pars_vertex:Sg,shadowmap_vertex:Tg,shadowmask_pars_fragment:Eg,skinbase_vertex:wg,skinning_pars_vertex:Ag,skinning_vertex:Rg,skinnormal_vertex:Cg,specularmap_fragment:Ig,specularmap_pars_fragment:Pg,tonemapping_fragment:Ng,tonemapping_pars_fragment:Lg,transmission_fragment:Dg,transmission_pars_fragment:Ug,uv_pars_fragment:Fg,uv_pars_vertex:Og,uv_vertex:zg,worldpos_vertex:Bg,background_vert:Hg,background_frag:Gg,backgroundCube_vert:Vg,backgroundCube_frag:kg,cube_vert:Wg,cube_frag:Xg,depth_vert:qg,depth_frag:Yg,distance_vert:Zg,distance_frag:Jg,equirect_vert:Kg,equirect_frag:$g,linedashed_vert:jg,linedashed_frag:Qg,meshbasic_vert:tx,meshbasic_frag:ex,meshlambert_vert:nx,meshlambert_frag:ix,meshmatcap_vert:sx,meshmatcap_frag:rx,meshnormal_vert:ox,meshnormal_frag:ax,meshphong_vert:cx,meshphong_frag:lx,meshphysical_vert:hx,meshphysical_frag:fx,meshtoon_vert:ux,meshtoon_frag:dx,points_vert:px,points_frag:mx,shadow_vert:gx,shadow_frag:xx,sprite_vert:_x,sprite_frag:yx},Ht={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},gi={basic:{uniforms:yn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:yn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:yn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:yn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:yn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:yn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:yn([Ht.points,Ht.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:yn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:yn([Ht.common,Ht.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:yn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:yn([Ht.sprite,Ht.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:yn([Ht.common,Ht.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:yn([Ht.lights,Ht.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};gi.physical={uniforms:yn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var e0={r:0,b:0,g:0},bx=new pe,Bu=new ce;Bu.set(-1,0,0,0,1,0,0,0,1);function vx(i,t,e,n,s,r){let o=new Wt(0),a=s===!0?0:1,c,l,h=null,f=0,u=null;function m(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let _=y.backgroundBlurriness>0;S=t.get(S,_)}return S}function d(y){let S=!1,_=m(y);_===null?p(o,a):_&&_.isColor&&(p(_,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,S){let _=m(S);_&&_.isCubeTexture?(l===void 0&&(l=new te(new fe(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:Es(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,v,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bx.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Bu),l.material.toneMapped=be.getTransfer(_.colorSpace)!==Re,(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new te(new ti(2,2),new ui({name:"BackgroundMaterial",uniforms:Es(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=be.getTransfer(_.colorSpace)!==Re,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,S){y.getRGB(e0,Zl(i)),e.buffers.color.setClear(e0.r,e0.g,e0.b,S,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),a=S,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:d,addToRenderList:x,dispose:g}}function Mx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(I,C,O,N,H){let J=!1,K=f(I,N,O,C);r!==K&&(r=K,l(r.object)),J=m(I,N,O,H),J&&d(I,N,O,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,_(I,C,O,N),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,C,O,N){let H=N.wireframe===!0,J=n[C.id];J===void 0&&(J={},n[C.id]=J);let K=I.isInstancedMesh===!0?I.id:0,at=J[K];at===void 0&&(at={},J[K]=at);let nt=at[O.id];nt===void 0&&(nt={},at[O.id]=nt);let lt=nt[H];return lt===void 0&&(lt=u(c()),nt[H]=lt),lt}function u(I){let C=[],O=[],N=[];for(let H=0;H<e;H++)C[H]=0,O[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:N,object:I,attributes:{},index:null}}function m(I,C,O,N){let H=r.attributes,J=C.attributes,K=0,at=O.getAttributes();for(let nt in at)if(at[nt].location>=0){let ot=H[nt],dt=J[nt];if(dt===void 0&&(nt==="instanceMatrix"&&I.instanceMatrix&&(dt=I.instanceMatrix),nt==="instanceColor"&&I.instanceColor&&(dt=I.instanceColor)),ot===void 0||ot.attribute!==dt||dt&&ot.data!==dt.data)return!0;K++}return r.attributesNum!==K||r.index!==N}function d(I,C,O,N){let H={},J=C.attributes,K=0,at=O.getAttributes();for(let nt in at)if(at[nt].location>=0){let ot=J[nt];ot===void 0&&(nt==="instanceMatrix"&&I.instanceMatrix&&(ot=I.instanceMatrix),nt==="instanceColor"&&I.instanceColor&&(ot=I.instanceColor));let dt={};dt.attribute=ot,ot&&ot.data&&(dt.data=ot.data),H[nt]=dt,K++}r.attributes=H,r.attributesNum=K,r.index=N}function x(){let I=r.newAttributes;for(let C=0,O=I.length;C<O;C++)I[C]=0}function p(I){g(I,0)}function g(I,C){let O=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;O[I]=1,N[I]===0&&(i.enableVertexAttribArray(I),N[I]=1),H[I]!==C&&(i.vertexAttribDivisor(I,C),H[I]=C)}function y(){let I=r.newAttributes,C=r.enabledAttributes;for(let O=0,N=C.length;O<N;O++)C[O]!==I[O]&&(i.disableVertexAttribArray(O),C[O]=0)}function S(I,C,O,N,H,J,K){K===!0?i.vertexAttribIPointer(I,C,O,H,J):i.vertexAttribPointer(I,C,O,N,H,J)}function _(I,C,O,N){x();let H=N.attributes,J=O.getAttributes(),K=C.defaultAttributeValues;for(let at in J){let nt=J[at];if(nt.location>=0){let lt=H[at];if(lt===void 0&&(at==="instanceMatrix"&&I.instanceMatrix&&(lt=I.instanceMatrix),at==="instanceColor"&&I.instanceColor&&(lt=I.instanceColor)),lt!==void 0){let ot=lt.normalized,dt=lt.itemSize,U=t.get(lt);if(U===void 0)continue;let z=U.buffer,W=U.type,V=U.bytesPerElement,et=W===i.INT||W===i.UNSIGNED_INT||lt.gpuType===_c;if(lt.isInterleavedBufferAttribute){let j=lt.data,Z=j.isInterleavedBuffer===!0?j.stride:j.itemSize,ft=lt.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let ct=0;ct<nt.locationSize;ct++)g(nt.location+ct,j.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ct=0;ct<nt.locationSize;ct++)p(nt.location+ct);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ct=0;ct<nt.locationSize;ct++)S(nt.location+ct,dt/nt.locationSize,W,ot,Z*V,(ft+dt/nt.locationSize*ct)*V,et)}else{if(lt.isInstancedBufferAttribute){for(let j=0;j<nt.locationSize;j++)g(nt.location+j,lt.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let j=0;j<nt.locationSize;j++)p(nt.location+j);i.bindBuffer(i.ARRAY_BUFFER,z);for(let j=0;j<nt.locationSize;j++)S(nt.location+j,dt/nt.locationSize,W,ot,dt*V,dt/nt.locationSize*j*V,et)}}else if(K!==void 0){let ot=K[at];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(nt.location,ot);break;case 3:i.vertexAttrib3fv(nt.location,ot);break;case 4:i.vertexAttrib4fv(nt.location,ot);break;default:i.vertexAttrib1fv(nt.location,ot)}}}}y()}function M(){A();for(let I in n){let C=n[I];for(let O in C){let N=C[O];for(let H in N){let J=N[H];for(let K in J)h(J[K].object),delete J[K];delete N[H]}}delete n[I]}}function v(I){if(n[I.id]===void 0)return;let C=n[I.id];for(let O in C){let N=C[O];for(let H in N){let J=N[H];for(let K in J)h(J[K].object),delete J[K];delete N[H]}}delete n[I.id]}function b(I){for(let C in n){let O=n[C];for(let N in O){let H=O[N];if(H[I.id]===void 0)continue;let J=H[I.id];for(let K in J)h(J[K].object),delete J[K];delete H[I.id]}}}function T(I){for(let C in n){let O=n[C],N=I.isInstancedMesh===!0?I.id:0,H=O[N];if(H!==void 0){for(let J in H){let K=H[J];for(let at in K)h(K[at].object),delete K[at];delete H[J]}delete O[N],Object.keys(O).length===0&&delete n[C]}}}function A(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:v,releaseStatesOfObject:T,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function Sx(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let m=0;m<h;m++)u+=l[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Tx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==ii&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let T=b===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Cn&&b!==Wn&&!T&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(re("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:_,maxSamples:M,samples:v}}function Ex(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fn,a=new ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let d=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||d===null||d.length===0||r&&!p)r?h(null):l();else{let y=r?0:n,S=y*4,_=g.clippingState||null;c.value=_,_=h(d,u,S,m);for(let M=0;M!==S;++M)_[M]=e[M];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,d){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=c.value,d!==!0||p===null){let g=m+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,_=m;S!==x;++S,_+=4)o.copy(f[S]).applyMatrix4(y,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Fo=class extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new co(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fe(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:bs});r.uniforms.tEquirect.value=e;let o=new te(s,r),a=e.minFilter;return e.minFilter===Li&&(e.minFilter=vn),new ur(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},xu=256,wx=3,Ax=20,Hu=256,Gu=16,Rx=3,Cx=new G,Ix=new Wt,i0=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ur(1,10,null),this._boxMesh=new te(new fe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Cx}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,d=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Ix));let p=new ur(n,s,h);return p.position.copy(a),p.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xu,cu(t))}_fromTexture(t,e){t.mapping===Ss||t.mapping===mr?this._setSize(t.image.length===0?xu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=_u(t,!1,!1),n=Math.log2(t)-wx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_u(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ss||t.mapping===mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Px(),this._integrationMaterial=Nx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gu);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Rx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Hu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Lx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function _u(i,t,e){return new Fo(i,{minFilter:Li,generateMipmaps:t,type:ni,colorSpace:Qr,depthBuffer:e})}function Oo(i,t,e){return new ui({name:i,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:Sn,blending:bs,depthTest:!1,depthWrite:!1})}function Px(){return Oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hu}u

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
	`)}function Nx(){return Oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gu}},`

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
	`)}function Lx(){return Oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ax}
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
	`)}function yu(){return Oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bu(){return Oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Dx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?o(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===mc||m===gc)if(t.has(u)){let d=t.get(u).texture;return a(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let x=new Fo(d.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,d=m===mc||m===gc,x=m===Ss||m===mr;if(d||x){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new i0(i)),p=d?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return d&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new i0(i)),p=d?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,m){return m===mc?u.mapping=Ss:m===gc&&(u.mapping=mr),u}function c(u){let m=0,d=6;for(let x=0;x<d;x++)u[x]!==void 0&&m++;return m===d}function l(u){let m=u.target;m.removeEventListener("dispose",l);let d=t.get(m);d!==void 0&&(t.delete(m),d.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let d=e.get(m);d!==void 0&&(e.delete(m),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Ux(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Jr("WebGLRenderer: "+n+" extension not supported."),s}}}function Fx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){c(d.target)}function c(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function l(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function f(d){let x=d.index,p=d.attributes.position,g=0;if(p===void 0)return;let y=x!==null?x.array.length:p.array.length/3-1,S=p.count>=65535?ro:so,_=new S(Math.ceil(y/3)*6,1),M=_.array;if(x!==null){let b=x.array;g=x.version;for(let T=0,A=0;T<y;T+=3){let E=b[T+0],I=b[T+1],C=b[T+2];M[A++]=E,M[A++]=I,M[A++]=I,M[A++]=C,M[A++]=C,M[A++]=E}}else{g=p.version;for(let b=0,T=0;b<y;b+=3){let A=b+0,E=b+1,I=b+2;M[T++]=A,M[T++]=E,M[T++]=E,M[T++]=I,M[T++]=I,M[T++]=A}}_.version=g;let v=r.get(d);v&&t.remove(v),r.set(d,_)}function u(d){let x=r.get(d);if(x){let p=d.index;p!==null&&x.version<p.version&&f(d)}else f(d);return r.get(d)}function m(){for(let d in s){let x=s[d].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:m}}function Ox(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function l(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*o,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=u[p];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function zx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:oe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Bx(i,t,e){let n=new WeakMap,s=new ke;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let A=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;m===!0&&(S=1),d===!0&&(S=2),x===!0&&(S=3);let _=a.attributes.position.count*S,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let v=new Float32Array(_*M*4*f),b=new no(v,_,M,f);b.type=Wn,b.needsUpdate=!0;let T=S*4;for(let E=0;E<f;E++){let I=p[E],C=g[E],O=y[E],N=_*M*4*E;for(let H=0;H<I.count;H++){let J=H*T;m===!0&&(s.fromBufferAttribute(I,H),v[N+J+0]=s.x,v[N+J+1]=s.y,v[N+J+2]=s.z,v[N+J+3]=0),d===!0&&(s.fromBufferAttribute(C,H),v[N+J+4]=s.x,v[N+J+5]=s.y,v[N+J+6]=s.z,v[N+J+7]=0),x===!0&&(s.fromBufferAttribute(O,H),v[N+J+8]=s.x,v[N+J+9]=s.y,v[N+J+10]=s.z,v[N+J+11]=O.itemSize===4?s.w:1)}}u={count:f,texture:b,size:new Ut(_,M)},n.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let d=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",d),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Hx(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Gx={[Rl]:"LINEAR_TONE_MAPPING",[Cl]:"REINHARD_TONE_MAPPING",[Il]:"CINEON_TONE_MAPPING",[Ms]:"ACES_FILMIC_TONE_MAPPING",[Nl]:"AGX_TONE_MAPPING",[Ll]:"NEUTRAL_TONE_MAPPING",[Pl]:"CUSTOM_TONE_MAPPING"};function Vx(i,t,e,n,s,r){let o=new On(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new xe;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let f=new ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new te(h,f),m=new To(-1,1,1,-1,0,1),d=null,x=null,p=!1,g,y=null,S=[],_=!1;this.setSize=function(M,v){o.setSize(M,v),a!==null&&a.setSize(M,v),c!==null&&c.setSize(M,v);for(let b=0;b<S.length;b++){let T=S[b];T.setSize&&T.setSize(M,v)}},this.setEffects=function(M){S=M,_=S.length>0&&S[0].isRenderPass===!0;let v=o.width,b=o.height;S.length>0&&a===null&&(a=new On(v,b,{type:ni,depthBuffer:!1,stencilBuffer:!1}),c=new On(v,b,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&S.some(A=>A.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&l===null&&(l=new Pi(v,b),r===!0&&(l.format=Di,l.type=Ts)),o.dispose(),o.depthTexture=T?l:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let A=0;A<S.length;A++){let E=S[A];E.setSize&&E.setSize(v,b),T&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(M,v){if(p||M.toneMapping===pi&&S.length===0)return!1;if(y=v,v!==null){let b=v.width,T=v.height;(o.width!==b||o.height!==T)&&this.setSize(b,T)}return _===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=pi,!0},this.hasRenderPass=function(){return _},this.end=function(M,v){M.toneMapping=g,p=!0;let b=o,T=a;for(let A=0;A<S.length;A++){let E=S[A];E.enabled!==!1&&(E.render(M,T,b,v),E.needsSwap!==!1&&(b=T,T=T===a?c:a))}if(d!==M.outputColorSpace||x!==M.toneMapping){d=M.outputColorSpace,x=M.toneMapping,f.defines={},be.getTransfer(d)===Re&&(f.defines.SRGB_TRANSFER="");let A=Gx[x];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(y),M.render(u,m),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Vu=new Mn,ku=new Pi(1,1),Wu=new lo(1),Xu=new no,qu=new Wa,Yu=new co,vu=[],Mu=[],Su=new Float32Array(16),Tu=new Float32Array(9),Eu=new Float32Array(4);function br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vu[s];if(r===void 0&&(r=new Float32Array(s),vu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function s0(i,t){let e=Mu[t];e===void 0&&(e=new Int32Array(t),Mu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function kx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function Yx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Eu.set(n),i.uniformMatrix2fv(this.addr,!1,Eu),sn(e,n)}}function Zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Tu.set(n),i.uniformMatrix3fv(this.addr,!1,Tu),sn(e,n)}}function Jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Su.set(n),i.uniformMatrix4fv(this.addr,!1,Su),sn(e,n)}}function Kx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function t2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function e2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function n2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function i2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function r0(i){return i.version===0&&(i.compareFunction=kl,i.needsUpdate=!0),i}function s2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=r0(ku):r=Vu,e.setTexture2D(t||r,s)}function r2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qu,s)}function o2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=r0(Wu):r=Yu,e.setTextureCube(t||r,s)}function a2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xu,s)}function c2(i){switch(i){case 5126:return kx;case 35664:return Wx;case 35665:return Xx;case 35666:return qx;case 35674:return Yx;case 35675:return Zx;case 35676:return Jx;case 5124:case 35670:return Kx;case 35667:case 35671:return $x;case 35668:case 35672:return jx;case 35669:case 35673:return Qx;case 5125:return t2;case 36294:return e2;case 36295:return n2;case 36296:return i2;case 35678:case 36198:case 36298:case 36306:case 35682:return s2;case 35679:case 36299:case 36307:return r2;case 35680:case 36300:case 36308:case 36293:return o2;case 36289:case 36303:case 36311:case 36292:return a2}}function l2(i,t){i.uniform1fv(this.addr,t)}function h2(i,t){let e=br(t,this.size,2);i.uniform2fv(this.addr,e)}function f2(i,t){let e=br(t,this.size,3);i.uniform3fv(this.addr,e)}function u2(i,t){let e=br(t,this.size,4);i.uniform4fv(this.addr,e)}function d2(i,t){let e=br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function p2(i,t){let e=br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function m2(i,t){let e=br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function g2(i,t){i.uniform1iv(this.addr,t)}function x2(i,t){i.uniform2iv(this.addr,t)}function _2(i,t){i.uniform3iv(this.addr,t)}function y2(i,t){i.uniform4iv(this.addr,t)}function b2(i,t){i.uniform1uiv(this.addr,t)}function v2(i,t){i.uniform2uiv(this.addr,t)}function M2(i,t){i.uniform3uiv(this.addr,t)}function S2(i,t){i.uniform4uiv(this.addr,t)}function T2(i,t,e){let n=this.cache,s=t.length,r=s0(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=r0(ku):o=Vu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function E2(i,t,e){let n=this.cache,s=t.length,r=s0(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||qu,r[o])}function w2(i,t,e){let n=this.cache,s=t.length,r=s0(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=r0(Wu):o=Yu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function A2(i,t,e){let n=this.cache,s=t.length,r=s0(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Xu,r[o])}function R2(i){switch(i){case 5126:return l2;case 35664:return h2;case 35665:return f2;case 35666:return u2;case 35674:return d2;case 35675:return p2;case 35676:return m2;case 5124:case 35670:return g2;case 35667:case 35671:return x2;case 35668:case 35672:return _2;case 35669:case 35673:return y2;case 5125:return b2;case 36294:return v2;case 36295:return M2;case 36296:return S2;case 35678:case 36198:case 36298:case 36306:case 35682:return T2;case 35679:case 36299:case 36307:return E2;case 35680:case 36300:case 36308:case 36293:return w2;case 36289:case 36303:case 36311:case 36292:return A2}}var rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=c2(e.type)}},oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=R2(e.type)}},ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ih=/(\w+)(\])?(\[|\.)?/g;function wu(i,t){i.seq.push(t),i.map[t.id]=t}function C2(i,t,e){let n=i.name,s=n.length;for(ih.lastIndex=0;;){let r=ih.exec(n),o=ih.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){wu(e,l===void 0?new rh(a,i,t):new oh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new ah(a),wu(e,f)),e=f}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);C2(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Au(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var I2=37297,P2=0;function N2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ru=new ce;function L2(i){be._getMatrix(Ru,be.workingColorSpace,i);let t=`mat3( ${Ru.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case to:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return re("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+N2(i.getShaderSource(t),a)}else return r}function D2(i,t){let e=L2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var U2={[Rl]:"Linear",[Cl]:"Reinhard",[Il]:"Cineon",[Ms]:"ACESFilmic",[Nl]:"AgX",[Ll]:"Neutral",[Pl]:"Custom"};function F2(i,t){let e=U2[t];return e===void 0?(re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var n0=new G;function O2(){be.getLuminanceCoefficients(n0);let i=n0.x.toFixed(4),t=n0.y.toFixed(4),e=n0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function B2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function H2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Uo(i){return i!==""}function Iu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(i){return i.replace(G2,V2)}function V2(i,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ch(e)}var k2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nu(i){return i.replace(k2,W2)}function W2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var X2={[ys]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function q2(i){return X2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Y2={[mr]:"ENVMAP_MODE_REFRACTION"};function Z2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Y2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var J2={[pc]:"ENVMAP_BLENDING_MULTIPLY",[qf]:"ENVMAP_BLENDING_MIX",[Yf]:"ENVMAP_BLENDING_ADD"};function K2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":J2[i.combine]||"ENVMAP_BLENDING_NONE"}function $2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=q2(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Z2(e),f=K2(e),u=z2(e),m=B2(r),d=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Uo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Uo).join(`
`),p.length>0&&(p+=`
`)):(x=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),p=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?ge.tonemapping_pars_fragment:"",e.toneMapping!==pi?F2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,D2("linearToOutputTexel",e.outputColorSpace),O2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Uo).join(`
`)),o=ch(o),o=Iu(o,e),o=Pu(o,e),a=ch(a),a=Iu(a,e),a=Pu(a,e),o=Nu(o),a=Nu(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+x+o,S=g+p+a,_=Au(s,s.VERTEX_SHADER,y),M=Au(s,s.FRAGMENT_SHADER,S);s.attachShader(d,_),s.attachShader(d,M),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function v(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(d)||"",C=s.getShaderInfoLog(_)||"",O=s.getShaderInfoLog(M)||"",N=I.trim(),H=C.trim(),J=O.trim(),K=!0,at=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,_,M);else{let nt=Cu(s,_,"vertex"),lt=Cu(s,M,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+nt+`
`+lt)}else N!==""?re("WebGLProgram: Program Info Log:",N):(H===""||J==="")&&(at=!1);at&&(E.diagnostics={runnable:K,programLog:N,vertexShader:{log:H,prefix:x},fragmentShader:{log:J,prefix:p}})}s.deleteShader(_),s.deleteShader(M),b=new _r(s,d),T=H2(s,d)}let b;this.getUniforms=function(){return b===void 0&&v(this),b};let T;this.getAttributes=function(){return T===void 0&&v(this),T};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(d,I2)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=P2++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=_,this.fragmentShader=M,this}var j2=0,lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hh(t),e.set(t,n)),n}},hh=class{constructor(t){this.id=j2++,this.code=t,this.usedTimes=0}};function Q2(i){return i===ns||i===Po||i===No}function t_(i,t,e,n,s,r){let o=new sr,a=new lh,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return c.add(b),b===0?"uv":`uv${b}`}function d(b,T,A,E,I,C){let O=E.fog,N=I.geometry,H=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?E.environment:null,J=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,K=t.get(b.envMap||H,J),at=u[b.type],nt=n.precision;b.precision!==null&&(nt=n.getMaxPrecision(b.precision),nt!==b.precision&&re("WebGLProgram.getParameters:",b.precision,"not supported, using",nt,"instead."));let lt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ot=lt!==void 0?lt.length:0,dt=0;N.morphAttributes.position!==void 0&&(dt=1),N.morphAttributes.normal!==void 0&&(dt=2),N.morphAttributes.color!==void 0&&(dt=3);let U,z,W,V;if(at){let Bt=gi[at];U=Bt.vertexShader,z=Bt.fragmentShader}else{U=b.vertexShader,z=b.fragmentShader;let Bt=a.getVertexShaderStage(b),we=a.getFragmentShaderStage(b);a.update(b,Bt,we),W=Bt.id,V=we.id}let et=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),Z=I.isInstancedMesh===!0,ft=I.isBatchedMesh===!0,ct=!!b.map,vt=!!b.matcap,St=!!K,st=St&&K.isPMREMTexture===!0,bt=!!b.aoMap,yt=!!b.lightMap,Pt=!!b.bumpMap&&b.wireframe===!1,Rt=!!b.normalMap,$t=!!b.displacementMap,kt=!!b.emissiveMap,ne=!!b.metalnessMap,he=!!b.roughnessMap,ve=b.anisotropy>0,q=b.clearcoat>0,Be=b.diffuseRoughness>0,ue=b.dispersion>0,Me=b.retroreflectivity>0,Ot=b.iridescence>0,He=b.sheen>0,jt=b.transmission>0,se=ve&&!!b.anisotropyMap,B=q&&!!b.clearcoatMap,P=q&&!!b.clearcoatNormalMap,rt=q&&!!b.clearcoatRoughnessMap,wt=Be&&!!b.diffuseRoughnessMap,xt=Ot&&!!b.iridescenceMap,Nt=Ot&&!!b.iridescenceThicknessMap,zt=He&&!!b.sheenColorMap,ut=He&&!!b.sheenRoughnessMap,gt=!!b.specularMap,Ft=!!b.specularColorMap,k=!!b.specularIntensityMap,_t=jt&&!!b.transmissionMap,ht=jt&&!!b.thicknessMap,Lt=!!b.gradientMap,It=!!b.alphaMap,Dt=b.alphaTest>0,Jt=!!b.alphaHash,de=!!b.extensions,At=pi;b.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(At=i.toneMapping);let Qt=st?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,le={shaderID:at,shaderType:b.type,shaderName:b.name,vertexShader:U,fragmentShader:z,defines:b.defines,customVertexShaderID:W,customFragmentShaderID:V,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:nt,batching:ft,batchingColor:ft&&I._colorsTexture!==null,instancing:Z,instancingColor:Z&&I.instanceColor!==null,instancingMorph:Z&&I.morphTexture!==null,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:ct,matcap:vt,envMap:St,envMapMode:St&&K.mapping,envMapPMREM:st,envMapMaxLod:st?Qt.length-1:null,envMapSize:st?Qt[0].width:null,aoMap:bt,lightMap:yt,bumpMap:Pt,normalMap:Rt,displacementMap:$t,emissiveMap:kt,normalMapObjectSpace:Rt&&b.normalMapType===Kf,normalMapTangentSpace:Rt&&b.normalMapType===Lo,packedNormalMap:Rt&&b.normalMapType===Lo&&Q2(b.normalMap.format),metalnessMap:ne,roughnessMap:he,anisotropy:ve,anisotropyMap:se,clearcoat:q,clearcoatMap:B,clearcoatNormalMap:P,clearcoatRoughnessMap:rt,diffuseRoughness:Be,diffuseRoughnessMap:wt,dispersion:ue,retroreflection:Me,iridescence:Ot,iridescenceMap:xt,iridescenceThicknessMap:Nt,sheen:He,sheenColorMap:zt,sheenRoughnessMap:ut,specularMap:gt,specularColorMap:Ft,specularIntensityMap:k,transmission:jt,transmissionMap:_t,thicknessMap:ht,gradientMap:Lt,opaque:b.transparent===!1&&b.blending===pr&&b.alphaToCoverage===!1,alphaMap:It,alphaTest:Dt,alphaHash:Jt,combine:b.combine,mapUv:ct&&m(b.map.channel),aoMapUv:bt&&m(b.aoMap.channel),lightMapUv:yt&&m(b.lightMap.channel),bumpMapUv:Pt&&m(b.bumpMap.channel),normalMapUv:Rt&&m(b.normalMap.channel),displacementMapUv:$t&&m(b.displacementMap.channel),emissiveMapUv:kt&&m(b.emissiveMap.channel),metalnessMapUv:ne&&m(b.metalnessMap.channel),roughnessMapUv:he&&m(b.roughnessMap.channel),anisotropyMapUv:se&&m(b.anisotropyMap.channel),clearcoatMapUv:B&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:P&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&m(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&m(b.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:ut&&m(b.sheenRoughnessMap.channel),specularMapUv:gt&&m(b.specularMap.channel),specularColorMapUv:Ft&&m(b.specularColorMap.channel),specularIntensityMapUv:k&&m(b.specularIntensityMap.channel),transmissionMapUv:_t&&m(b.transmissionMap.channel),thicknessMapUv:ht&&m(b.thicknessMap.channel),alphaMapUv:It&&m(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Rt||ve),vertexNormals:!!N.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(ct||It),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||N.attributes.normal===void 0&&Rt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:j,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:dt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:C.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:ct&&b.map.isVideoTexture===!0&&be.getTransfer(b.map.colorSpace)===Re,decodeVideoTextureEmissive:kt&&b.emissiveMap.isVideoTexture===!0&&be.getTransfer(b.emissiveMap.colorSpace)===Re,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Tn,flipSided:b.side===Sn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:de&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&b.extensions.multiDraw===!0||ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return le.vertexUv1s=c.has(1),le.vertexUv2s=c.has(2),le.vertexUv3s=c.has(3),c.clear(),le}function x(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)T.push(A),T.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(p(T,b),g(T,b),T.push(i.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function p(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapPMREM),b.push(T.envMapMaxLod),b.push(T.envMapSize),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.diffuseRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.numSunLights),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numSunLightShadows),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.numLightProbeGrids),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function g(b,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function y(b){let T=u[b.type],A;if(T){let E=gi[T];A=pu.clone(E.uniforms)}else A=b.uniforms;return A}function S(b,T){let A=h.get(T);return A!==void 0?++A.usedTimes:(A=new $2(i,T,b,s),l.push(A),h.set(T,A)),A}function _(b){if(--b.usedTimes===0){let T=l.indexOf(b);l[T]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function M(b){a.remove(b)}function v(){a.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:y,acquireProgram:S,releaseProgram:_,releaseShaderCache:M,programs:l,dispose:v}}function e_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function n_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Du(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Uu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function a(u,m,d,x,p,g){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:m,material:d,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},i[t]=y):(y.id=u.id,y.object=u,y.geometry=m,y.material=d,y.materialVariant=o(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=p,y.group=g),t++,y}function c(u,m,d,x,p,g,y){y.reversedDepth===!0&&(p=-p);let S=a(u,m,d,x,p,g);d.transmission>0?n.push(S):d.transparent===!0?s.push(S):e.push(S)}function l(u,m,d,x,p,g){let y=a(u,m,d,x,p,g);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,m){e.length>1&&e.sort(u||n_),n.length>1&&n.sort(m||Du),s.length>1&&s.sort(m||Du)}function f(){for(let u=t,m=i.length;u<m;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function i_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Uu,i.set(n,[o])):s>=r.length?(o=new Uu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function s_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Wt};break;case"SpotLight":e={position:new G,direction:new G,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function r_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var o_=0;function a_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function c_(i){let t=new s_,e=r_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new pe,o=new pe;function a(l){let h=0,f=0,u=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let m=0,d=0,x=0,p=0,g=0,y=0,S=0,_=0,M=0,v=0,b=0,T=0,A=0,E=0;l.sort(a_);for(let C=0,O=l.length;C<O;C++){let N=l[C],H=N.color,J=N.intensity,K=N.distance,at=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ns?at=N.shadow.map.texture:at=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=H.r*J,f+=H.g*J,u+=H.b*J;else if(N.isLightProbe){for(let nt=0;nt<9;nt++)n.probe[nt].addScaledVector(N.sh.coefficients[nt],J);E++}else if(N.isSunLight){let nt=t.get(N);if(nt.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let lt=N.shadow,ot=e.get(N);ot.shadowIntensity=lt.intensity,ot.shadowBias=lt.bias,ot.shadowNormalBias=lt.normalBias,ot.shadowRadius=lt.radius,ot.shadowMapSize.copy(lt.mapSize).multiply(lt.getFrameExtents()),n.sunShadow[d]=ot,n.sunShadowMap[d]=at;let dt=lt.getViewportCount();for(let U=0;U<dt;U++)n.sunShadowMatrix[x+U]=lt.getMatrix(U),n.sunShadowCascade[x+U]=lt._cascadeData[U];x+=dt,d++}n.sun[m]=nt,m++}else if(N.isDirectionalLight){let nt=t.get(N);if(nt.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let lt=N.shadow,ot=e.get(N);ot.shadowIntensity=lt.intensity,ot.shadowBias=lt.bias,ot.shadowNormalBias=lt.normalBias,ot.shadowRadius=lt.radius,ot.shadowMapSize=lt.mapSize,n.directionalShadow[p]=ot,n.directionalShadowMap[p]=at,n.directionalShadowMatrix[p]=N.shadow.matrix,M++}n.directional[p]=nt,p++}else if(N.isSpotLight){let nt=t.get(N);nt.position.setFromMatrixPosition(N.matrixWorld),nt.color.copy(H).multiplyScalar(J),nt.distance=K,nt.coneCos=Math.cos(N.angle),nt.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),nt.decay=N.decay,n.spot[y]=nt;let lt=N.shadow;if(N.map&&(n.spotLightMap[T]=N.map,T++,lt.updateMatrices(N),N.castShadow&&A++),n.spotLightMatrix[y]=lt.matrix,N.castShadow){let ot=e.get(N);ot.shadowIntensity=lt.intensity,ot.shadowBias=lt.bias,ot.shadowNormalBias=lt.normalBias,ot.shadowRadius=lt.radius,ot.shadowMapSize=lt.mapSize,n.spotShadow[y]=ot,n.spotShadowMap[y]=at,b++}y++}else if(N.isRectAreaLight){let nt=t.get(N);nt.color.copy(H).multiplyScalar(J),nt.halfWidth.set(N.width*.5,0,0),nt.halfHeight.set(0,N.height*.5,0),n.rectArea[S]=nt,S++}else if(N.isPointLight){let nt=t.get(N);if(nt.color.copy(N.color).multiplyScalar(N.intensity),nt.distance=N.distance,nt.decay=N.decay,N.castShadow){let lt=N.shadow,ot=e.get(N);ot.shadowIntensity=lt.intensity,ot.shadowBias=lt.bias,ot.shadowNormalBias=lt.normalBias,ot.shadowRadius=lt.radius,ot.shadowMapSize=lt.mapSize,ot.shadowCameraNear=lt.camera.near,ot.shadowCameraFar=lt.camera.far,n.pointShadow[g]=ot,n.pointShadowMap[g]=at,n.pointShadowMatrix[g]=N.shadow.matrix,v++}n.point[g]=nt,g++}else if(N.isHemisphereLight){let nt=t.get(N);nt.skyColor.copy(N.color).multiplyScalar(J),nt.groundColor.copy(N.groundColor).multiplyScalar(J),n.hemi[_]=nt,_++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.sunLength!==m||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==S||I.hemiLength!==_||I.numSunShadows!==d||I.numDirectionalShadows!==M||I.numPointShadows!==v||I.numSpotShadows!==b||I.numSpotMaps!==T||I.numLightProbes!==E)&&(n.sun.length=m,n.directional.length=p,n.spot.length=y,n.rectArea.length=S,n.point.length=g,n.hemi.length=_,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,I.sunLength=m,I.directionalLength=p,I.pointLength=g,I.spotLength=y,I.rectAreaLength=S,I.hemiLength=_,I.numSunShadows=d,I.numDirectionalShadows=M,I.numPointShadows=v,I.numSpotShadows=b,I.numSpotMaps=T,I.numLightProbes=E,n.version=o_++)}function c(l,h){let f=0,u=0,m=0,d=0,x=0,p=0,g=h.matrixWorldInverse;for(let y=0,S=l.length;y<S;y++){let _=l[y];if(_.isSunLight){let M=n.sun[f];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),f++}else if(_.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(_.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let M=n.point[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),m++}else if(_.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:n}}function Fu(i){let t=new c_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function l_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Fu(i),t.set(s,[a])):r>=o.length?(a=new Fu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var h_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f_=`uniform sampler2D shadow_pass;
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
}`,u_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],d_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Ou=new pe,Do=new G,sh=new G;function p_(i,t,e){let n=new Ki,s=new Ut,r=new Ut,o=new ke,a=new Qa,c=new tc,l={},h=e.maxTextureSize,f={[di]:Sn,[Sn]:di,[Tn]:Tn},u=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:h_,fragmentShader:f_}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let d=new xe;d.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new te(d,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ys;let g=this.type;this.render=function(v,b,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===Af&&(re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ys);let A=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),C=i.state;C.setBlending(bs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let O=g!==this.type;O&&b.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(H=>H.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,H=v.length;N<H;N++){let J=v[N],K=J.shadow;if(K===void 0){re("WebGLShadowMap:",J,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let at=K.getFrameExtents();s.multiply(at),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,K.mapSize.y=r.y));let nt=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=nt,K.map===null||O===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===dr){if(J.isPointLight){re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new On(s.x,s.y,{format:ns,type:ni,minFilter:vn,magFilter:vn,generateMipmaps:!1}),K.map.texture.name=J.name+".shadowMap",K.map.depthTexture=new Pi(s.x,s.y,Wn),K.map.depthTexture.name=J.name+".shadowMapDepth",K.map.depthTexture.format=Ci,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=cn,K.map.depthTexture.magFilter=cn}else J.isPointLight?(K.map=new Fo(s.x),K.map.depthTexture=new lo(s.x,ei)):(K.map=new On(s.x,s.y),K.map.depthTexture=new Pi(s.x,s.y,ei)),K.map.depthTexture.name=J.name+".shadowMap",K.map.depthTexture.format=Ci,this.type===ys?(K.map.depthTexture.compareFunction=nt?Vl:Gl,K.map.depthTexture.minFilter=vn,K.map.depthTexture.magFilter=vn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=cn,K.map.depthTexture.magFilter=cn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let lt=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();J.isPointLight!==!0&&K.updateMatrices(J,T);let ot=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:T.layers;for(let dt=0;dt<lt;dt++){let U=K.getCamera(dt);if(J.isPointLight){let z=K.camera,W=K.matrix,V=J.distance||z.far;V!==z.far&&(z.far=V,z.updateProjectionMatrix()),Do.setFromMatrixPosition(J.matrixWorld),z.position.copy(Do),sh.copy(z.position),sh.add(u_[dt]),z.up.copy(d_[dt]),z.lookAt(sh),z.updateMatrixWorld(),W.makeTranslation(-Do.x,-Do.y,-Do.z),Ou.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Ou,z.coordinateSystem,z.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,dt),i.clear();else{dt===0&&(i.setRenderTarget(K.map),i.clear());let z=K.getViewport(dt);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),C.viewport(o)}n=K.getFrustum(dt),_(b,T,U,J,ot,this.type)}K.isPointLightShadow!==!0&&this.type===dr&&y(K,T),K.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(A,E,I)};function y(v,b){let T=t.update(x);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,m.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),v.mapPass===null?v.mapPass=new On(s.x,s.y,{format:ns,type:ni}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(b,null,T,u,x,null),m.uniforms.shadow_pass.value=v.mapPass.texture,m.uniforms.resolution.value.set(v.map.width,v.map.height),m.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(b,null,T,m,x,null)}function S(v,b,T,A){let E=null,I=T.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)E=I;else if(E=T.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let C=E.uuid,O=b.uuid,N=l[C];N===void 0&&(N={},l[C]=N);let H=N[O];H===void 0&&(H=E.clone(),N[O]=H,b.addEventListener("dispose",M)),E=H}if(E.visible=b.visible,E.wireframe=b.wireframe,A===dr?E.side=b.shadowSide!==null?b.shadowSide:b.side:E.side=b.shadowSide!==null?b.shadowSide:f[b.side],E.alphaMap=b.alphaMap,E.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,E.map=b.map,E.clipShadows=b.clipShadows,E.clippingPlanes=b.clippingPlanes,E.clipIntersection=b.clipIntersection,E.displacementMap=b.displacementMap,E.displacementScale=b.displacementScale,E.displacementBias=b.displacementBias,E.wireframeLinewidth=b.wireframeLinewidth,E.linewidth=b.linewidth,T.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let C=i.properties.get(E);C.light=T}return E}function _(v,b,T,A,E,I){if(v.visible===!1)return;if(v.layers.test(E)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&I===dr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,v.matrixWorld);let N=t.update(v),H=v.material;if(Array.isArray(H)){let J=N.groups;for(let K=0,at=J.length;K<at;K++){let nt=J[K],lt=H[nt.materialIndex];if(lt&&lt.visible){let ot=S(v,lt,A,I);v.onBeforeShadow(i,v,b,T,N,ot,nt),i.renderBufferDirect(T,null,N,ot,v,nt),v.onAfterShadow(i,v,b,T,N,ot,nt)}}}else if(H.visible){let J=S(v,H,A,I);v.onBeforeShadow(i,v,b,T,N,J,null),i.renderBufferDirect(T,null,N,J,v,null),v.onAfterShadow(i,v,b,T,N,J,null)}}let O=v.children;for(let N=0,H=O.length;N<H;N++)_(O[N],b,T,A,E,I)}function M(v){v.target.removeEventListener("dispose",M);for(let T in l){let A=l[T],E=v.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function m_(i,t){function e(){let k=!1,_t=new ke,ht=null,Lt=new ke(0,0,0,0);return{setMask:function(It){ht!==It&&!k&&(i.colorMask(It,It,It,It),ht=It)},setLocked:function(It){k=It},setClear:function(It,Dt,Jt,de,At){At===!0&&(It*=de,Dt*=de,Jt*=de),_t.set(It,Dt,Jt,de),Lt.equals(_t)===!1&&(i.clearColor(It,Dt,Jt,de),Lt.copy(_t))},reset:function(){k=!1,ht=null,Lt.set(-1,0,0,0)}}}function n(){let k=!1,_t=!1,ht=null,Lt=null,It=null;return{setReversed:function(Dt){if(_t!==Dt){let Jt=t.get("EXT_clip_control");Dt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),_t=Dt;let de=It;It=null,this.setClear(de)}},getReversed:function(){return _t},setTest:function(Dt){Dt?j(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(Dt){ht!==Dt&&!k&&(i.depthMask(Dt),ht=Dt)},setFunc:function(Dt){if(_t&&(Dt=au[Dt]),Lt!==Dt){switch(Dt){case Pa:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Fa:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=Dt}},setLocked:function(Dt){k=Dt},setClear:function(Dt){It!==Dt&&(It=Dt,_t&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){k=!1,ht=null,Lt=null,It=null,_t=!1}}}function s(){let k=!1,_t=null,ht=null,Lt=null,It=null,Dt=null,Jt=null,de=null,At=null;return{setTest:function(Qt){k||(Qt?j(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(Qt){_t!==Qt&&!k&&(i.stencilMask(Qt),_t=Qt)},setFunc:function(Qt,le,Bt){(ht!==Qt||Lt!==le||It!==Bt)&&(i.stencilFunc(Qt,le,Bt),ht=Qt,Lt=le,It=Bt)},setOp:function(Qt,le,Bt){(Dt!==Qt||Jt!==le||de!==Bt)&&(i.stencilOp(Qt,le,Bt),Dt=Qt,Jt=le,de=Bt)},setLocked:function(Qt){k=Qt},setClear:function(Qt){At!==Qt&&(i.clearStencil(Qt),At=Qt)},reset:function(){k=!1,_t=null,ht=null,Lt=null,It=null,Dt=null,Jt=null,de=null,At=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},f={},u={},m=new WeakMap,d=[],x=null,p=!1,g=null,y=null,S=null,_=null,M=null,v=null,b=null,T=new Wt(0,0,0),A=0,E=!1,I=null,C=null,O=null,N=null,H=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,at=0,nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(nt)[1]),K=at>=1):nt.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),K=at>=2);let lt=null,ot={},dt=i.getParameter(i.SCISSOR_BOX),U=i.getParameter(i.VIEWPORT),z=new ke().fromArray(dt),W=new ke().fromArray(U);function V(k,_t,ht,Lt){let It=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(k,Dt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<ht;Jt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(_t+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Dt}let et={};et[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(tr),Pt(!1),Rt(Ml),j(i.CULL_FACE),bt(bs);function j(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Z(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function ft(k,_t){return u[k]!==_t?(i.bindFramebuffer(k,_t),u[k]=_t,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_t),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function ct(k,_t){let ht=d,Lt=!1;if(k){ht=m.get(_t),ht===void 0&&(ht=[],m.set(_t,ht));let It=k.textures;if(ht.length!==It.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,Jt=It.length;Dt<Jt;Dt++)ht[Dt]=i.COLOR_ATTACHMENT0+Dt;ht.length=It.length,Lt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(ht)}function vt(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let St={[vs]:i.FUNC_ADD,[Cf]:i.FUNC_SUBTRACT,[If]:i.FUNC_REVERSE_SUBTRACT};St[Pf]=i.MIN,St[Nf]=i.MAX;let st={[Lf]:i.ZERO,[Df]:i.ONE,[Uf]:i.SRC_COLOR,[wl]:i.SRC_ALPHA,[Gf]:i.SRC_ALPHA_SATURATE,[Bf]:i.DST_COLOR,[Of]:i.DST_ALPHA,[Ff]:i.ONE_MINUS_SRC_COLOR,[Al]:i.ONE_MINUS_SRC_ALPHA,[Hf]:i.ONE_MINUS_DST_COLOR,[zf]:i.ONE_MINUS_DST_ALPHA,[Vf]:i.CONSTANT_COLOR,[kf]:i.ONE_MINUS_CONSTANT_COLOR,[Wf]:i.CONSTANT_ALPHA,[Xf]:i.ONE_MINUS_CONSTANT_ALPHA};function bt(k,_t,ht,Lt,It,Dt,Jt,de,At,Qt){if(k===bs){p===!0&&(Z(i.BLEND),p=!1);return}if(p===!1&&(j(i.BLEND),p=!0),k!==Rf){if(k!==g||Qt!==E){if((y!==vs||M!==vs)&&(i.blendEquation(i.FUNC_ADD),y=vs,M=vs),Qt)switch(k){case pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sl:i.blendFunc(i.ONE,i.ONE);break;case Tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case El:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:oe("WebGLState: Invalid blending: ",k);break}else switch(k){case pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tl:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case El:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",k);break}S=null,_=null,v=null,b=null,T.set(0,0,0),A=0,g=k,E=Qt}return}It=It||_t,Dt=Dt||ht,Jt=Jt||Lt,(_t!==y||It!==M)&&(i.blendEquationSeparate(St[_t],St[It]),y=_t,M=It),(ht!==S||Lt!==_||Dt!==v||Jt!==b)&&(i.blendFuncSeparate(st[ht],st[Lt],st[Dt],st[Jt]),S=ht,_=Lt,v=Dt,b=Jt),(de.equals(T)===!1||At!==A)&&(i.blendColor(de.r,de.g,de.b,At),T.copy(de),A=At),g=k,E=!1}function yt(k,_t){k.side===Tn?Z(i.CULL_FACE):j(i.CULL_FACE);let ht=k.side===Sn;_t&&(ht=!ht),Pt(ht),k.blending===pr&&k.transparent===!1?bt(bs):bt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Lt=k.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),kt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(k){I!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),I=k)}function Rt(k){k!==Ef?(j(i.CULL_FACE),k!==C&&(k===Ml?i.cullFace(i.BACK):k===wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),C=k}function $t(k){k!==O&&(K&&i.lineWidth(k),O=k)}function kt(k,_t,ht){k?(j(i.POLYGON_OFFSET_FILL),(N!==_t||H!==ht)&&(N=_t,H=ht,o.getReversed()&&(_t=-_t,ht=-ht),i.polygonOffset(_t,ht))):Z(i.POLYGON_OFFSET_FILL)}function ne(k){k?j(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function he(k){k===void 0&&(k=i.TEXTURE0+J-1),lt!==k&&(i.activeTexture(k),lt=k)}function ve(k,_t,ht){ht===void 0&&(lt===null?ht=i.TEXTURE0+J-1:ht=lt);let Lt=ot[ht];Lt===void 0&&(Lt={type:void 0,texture:void 0},ot[ht]=Lt),(Lt.type!==k||Lt.texture!==_t)&&(lt!==ht&&(i.activeTexture(ht),lt=ht),i.bindTexture(k,_t||et[k]),Lt.type=k,Lt.texture=_t)}function q(){let k=ot[lt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Be(){try{i.compressedTexImage2D(...arguments)}catch(k){oe("WebGLState:",k)}}function ue(){try{i.compressedTexImage3D(...arguments)}catch(k){oe("WebGLState:",k)}}function Me(){try{i.texSubImage2D(...arguments)}catch(k){oe("WebGLState:",k)}}function Ot(){try{i.texSubImage3D(...arguments)}catch(k){oe("WebGLState:",k)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(k){oe("WebGLState:",k)}}function jt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){oe("WebGLState:",k)}}function se(){try{i.texStorage2D(...arguments)}catch(k){oe("WebGLState:",k)}}function B(){try{i.texStorage3D(...arguments)}catch(k){oe("WebGLState:",k)}}function P(){try{i.texImage2D(...arguments)}catch(k){oe("WebGLState:",k)}}function rt(){try{i.texImage3D(...arguments)}catch(k){oe("WebGLState:",k)}}function wt(k){return f[k]!==void 0?f[k]:i.getParameter(k)}function xt(k,_t){f[k]!==_t&&(i.pixelStorei(k,_t),f[k]=_t)}function Nt(k){z.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),z.copy(k))}function zt(k){W.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),W.copy(k))}function ut(k,_t){let ht=l.get(_t);ht===void 0&&(ht=new WeakMap,l.set(_t,ht));let Lt=ht.get(k);Lt===void 0&&(Lt=i.getUniformBlockIndex(_t,k.name),i.uniformBlockBinding(_t,Lt,Lt),ht.set(k,Lt))}function gt(k,_t,ht){let It=l.get(_t).get(k);c[It]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,ht),c[It]=ht)}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},lt=null,ot={},u={},c={},m=new WeakMap,d=[],x=null,p=!1,g=null,y=null,S=null,_=null,M=null,v=null,b=null,T=new Wt(0,0,0),A=0,E=!1,I=null,C=null,O=null,N=null,H=null,z.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:Z,bindFramebuffer:ft,drawBuffers:ct,useProgram:vt,setBlending:bt,setMaterial:yt,setFlipSided:Pt,setCullFace:Rt,setLineWidth:$t,setPolygonOffset:kt,setScissorTest:ne,activeTexture:he,bindTexture:ve,unbindTexture:q,compressedTexImage2D:Be,compressedTexImage3D:ue,texImage2D:P,texImage3D:rt,pixelStorei:xt,getParameter:wt,updateUBOMapping:ut,uniformBlockBinding:gt,texStorage2D:se,texStorage3D:B,texSubImage2D:Me,texSubImage3D:Ot,compressedTexSubImage2D:He,compressedTexSubImage3D:jt,scissor:Nt,viewport:zt,reset:Ft}}function g_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ut,h=new WeakMap,f=new Set,u,m=new WeakMap,d=new Set,x=new FinalizationRegistry(B=>d.delete(B)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,P){return p?new OffscreenCanvas(B,P):eo("canvas")}function y(B,P,rt){let wt=1,xt=se(B);if((xt.width>rt||xt.height>rt)&&(wt=rt/Math.max(xt.width,xt.height)),wt<1)if(typeof HTMLImageElement!="undefined"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&B instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&B instanceof ImageBitmap||typeof VideoFrame!="undefined"&&B instanceof VideoFrame){let Nt=Math.floor(wt*xt.width),zt=Math.floor(wt*xt.height);u===void 0&&(u=g(Nt,zt));let ut=P?g(Nt,zt):u;return ut.width=Nt,ut.height=zt,ut.getContext("2d").drawImage(B,0,0,Nt,zt),re("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Nt+"x"+zt+")."),ut}else return"data"in B&&re("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),B;return B}function S(B){return B.generateMipmaps}function _(B){i.generateMipmap(B)}function M(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(B,P,rt,wt,xt,Nt=!1){if(B!==null){if(i[B]!==void 0)return i[B];re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let zt;wt&&(zt=t.get("EXT_texture_norm16"),zt||re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=P;if(P===i.RED&&(rt===i.FLOAT&&(ut=i.R32F),rt===i.HALF_FLOAT&&(ut=i.R16F),rt===i.UNSIGNED_BYTE&&(ut=i.R8),rt===i.UNSIGNED_SHORT&&zt&&(ut=zt.R16_EXT),rt===i.SHORT&&zt&&(ut=zt.R16_SNORM_EXT)),P===i.RED_INTEGER&&(rt===i.UNSIGNED_BYTE&&(ut=i.R8UI),rt===i.UNSIGNED_SHORT&&(ut=i.R16UI),rt===i.UNSIGNED_INT&&(ut=i.R32UI),rt===i.BYTE&&(ut=i.R8I),rt===i.SHORT&&(ut=i.R16I),rt===i.INT&&(ut=i.R32I)),P===i.RG&&(rt===i.FLOAT&&(ut=i.RG32F),rt===i.HALF_FLOAT&&(ut=i.RG16F),rt===i.UNSIGNED_BYTE&&(ut=i.RG8),rt===i.UNSIGNED_SHORT&&zt&&(ut=zt.RG16_EXT),rt===i.SHORT&&zt&&(ut=zt.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(rt===i.UNSIGNED_BYTE&&(ut=i.RG8UI),rt===i.UNSIGNED_SHORT&&(ut=i.RG16UI),rt===i.UNSIGNED_INT&&(ut=i.RG32UI),rt===i.BYTE&&(ut=i.RG8I),rt===i.SHORT&&(ut=i.RG16I),rt===i.INT&&(ut=i.RG32I)),P===i.RGB_INTEGER&&(rt===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),rt===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),rt===i.UNSIGNED_INT&&(ut=i.RGB32UI),rt===i.BYTE&&(ut=i.RGB8I),rt===i.SHORT&&(ut=i.RGB16I),rt===i.INT&&(ut=i.RGB32I)),P===i.RGBA_INTEGER&&(rt===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),rt===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),rt===i.UNSIGNED_INT&&(ut=i.RGBA32UI),rt===i.BYTE&&(ut=i.RGBA8I),rt===i.SHORT&&(ut=i.RGBA16I),rt===i.INT&&(ut=i.RGBA32I)),P===i.RGB&&(rt===i.UNSIGNED_SHORT&&zt&&(ut=zt.RGB16_EXT),rt===i.SHORT&&zt&&(ut=zt.RGB16_SNORM_EXT),rt===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),rt===i.UNSIGNED_INT_10F_11F_11F_REV&&(ut=i.R11F_G11F_B10F)),P===i.RGBA){let gt=Nt?to:be.getTransfer(xt);rt===i.FLOAT&&(ut=i.RGBA32F),rt===i.HALF_FLOAT&&(ut=i.RGBA16F),rt===i.UNSIGNED_BYTE&&(ut=gt===Re?i.SRGB8_ALPHA8:i.RGBA8),rt===i.UNSIGNED_SHORT&&zt&&(ut=zt.RGBA16_EXT),rt===i.SHORT&&zt&&(ut=zt.RGBA16_SNORM_EXT),rt===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),rt===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function b(B,P){let rt;return B?P===null||P===ei||P===Ts?rt=i.DEPTH24_STENCIL8:P===Wn?rt=i.DEPTH32F_STENCIL8:P===gr&&(rt=i.DEPTH24_STENCIL8,re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ei||P===Ts?rt=i.DEPTH_COMPONENT24:P===Wn?rt=i.DEPTH_COMPONENT32F:P===gr&&(rt=i.DEPTH_COMPONENT16),rt}function T(B,P){return S(B)===!0||B.isFramebufferTexture&&B.minFilter!==cn&&B.minFilter!==vn?Math.log2(Math.max(P.width,P.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?P.mipmaps.length:1}function A(B){let P=new WeakRef(B);n.get(B).__ref=P,d.add(P),x.register(B,P,P)}function E(B){let P=n.get(B).__ref;P!==void 0&&(d.delete(P),x.unregister(P))}function I(B){O(B.target)}function C(B){N(B.target)}function O(B){B.removeEventListener("dispose",I),E(B),J(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&f.delete(B)}function N(B){B.removeEventListener("dispose",C),E(B),at(B)}function H(){for(let B of d){let P=B.deref();P!==void 0&&(P.isRenderTarget===!0?N(P):O(P))}d.clear(),f.clear()}function J(B){let P=n.get(B);if(P.__webglInit===void 0)return;let rt=B.source,wt=m.get(rt);if(wt){let xt=wt[P.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&K(B),Object.keys(wt).length===0&&m.delete(rt)}n.remove(B)}function K(B){let P=n.get(B);i.deleteTexture(P.__webglTexture);let rt=B.source,wt=m.get(rt);delete wt[P.__cacheKey],o.memory.textures--}function at(B){let P=n.get(B);P.__depthDisposeCallback&&P.__depthDisposeCallback();let rt=B.depthTexture;if(rt&&rt.renderTarget===B&&O(rt),B.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(P.__webglFramebuffer[xt]))for(let Nt=0;Nt<P.__webglFramebuffer[xt].length;Nt++)i.deleteFramebuffer(P.__webglFramebuffer[xt][Nt]);else i.deleteFramebuffer(P.__webglFramebuffer[xt]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[xt])}else{if(Array.isArray(P.__webglFramebuffer))for(let xt=0;xt<P.__webglFramebuffer.length;xt++)i.deleteFramebuffer(P.__webglFramebuffer[xt]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let xt=0;xt<P.__webglColorRenderbuffer.length;xt++)P.__webglColorRenderbuffer[xt]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[xt]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let wt=B.textures;for(let xt=0,Nt=wt.length;xt<Nt;xt++){let zt=n.get(wt[xt]);zt.__webglTexture&&(i.deleteTexture(zt.__webglTexture),o.memory.textures--),n.remove(wt[xt])}n.remove(B)}let nt=0;function lt(){nt=0}function ot(){return nt}function dt(B){nt=B}function U(){let B=nt;return B>=s.maxTextures&&re("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),nt+=1,B}function z(B){let P=[];return P.push(B.wrapS),P.push(B.wrapT),P.push(B.wrapR||0),P.push(B.magFilter),P.push(B.minFilter),P.push(B.anisotropy),P.push(B.internalFormat),P.push(B.format),P.push(B.type),P.push(B.generateMipmaps),P.push(B.mipmapsAutoUpdate),P.push(B.premultiplyAlpha),P.push(B.flipY),P.push(B.unpackAlignment),P.push(B.colorSpace),P.join()}function W(B,P){let rt=n.get(B);if(B.isVideoTexture&&He(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&rt.__version!==B.version){let wt=B.image;if(wt===null)re("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)re("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(rt,B,P);return}}else B.isExternalTexture&&(rt.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture,i.TEXTURE0+P)}function V(B,P){let rt=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&rt.__version!==B.version){yt(rt,B,P);return}else B.isExternalTexture&&(rt.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,rt.__webglTexture,i.TEXTURE0+P)}function et(B,P){let rt=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&rt.__version!==B.version){yt(rt,B,P);return}e.bindTexture(i.TEXTURE_3D,rt.__webglTexture,i.TEXTURE0+P)}function j(B,P){let rt=n.get(B);if(B.version>0&&rt.__version!==B.version){Pt(rt,B,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture,i.TEXTURE0+P)}let Z={[za]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},ft={[cn]:i.NEAREST,[Zf]:i.NEAREST_MIPMAP_NEAREST,[wo]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[xc]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},ct={[jf]:i.NEVER,[kl]:i.ALWAYS,[Qf]:i.LESS,[Gl]:i.LEQUAL,[tu]:i.EQUAL,[Vl]:i.GEQUAL,[eu]:i.GREATER,[nu]:i.NOTEQUAL};function vt(B,P){if(P.type===Wn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===vn||P.magFilter===xc||P.magFilter===wo||P.magFilter===Li||P.minFilter===vn||P.minFilter===xc||P.minFilter===wo||P.minFilter===Li)&&re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,Z[P.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,Z[P.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,Z[P.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,ft[P.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,ft[P.minFilter]),P.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,ct[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===cn||P.minFilter!==wo&&P.minFilter!==Li||P.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function St(B,P){let rt=!1;B.__webglInit===void 0&&(B.__webglInit=!0,P.addEventListener("dispose",I),A(P));let wt=P.source,xt=m.get(wt);xt===void 0&&(xt={},m.set(wt,xt));let Nt=z(P);if(Nt!==B.__cacheKey){xt[Nt]===void 0&&(xt[Nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,rt=!0),xt[Nt].usedTimes++;let zt=xt[B.__cacheKey];zt!==void 0&&(xt[B.__cacheKey].usedTimes--,zt.usedTimes===0&&K(P)),B.__cacheKey=Nt,B.__webglTexture=xt[Nt].texture}return rt}function st(B,P,rt){return Math.floor(Math.floor(B/rt)/P)}function bt(B,P,rt,wt){let Nt=B.updateRanges;if(Nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,rt,wt,P.data);else{Nt.sort((k,_t)=>k.start-_t.start);let zt=0;for(let k=1;k<Nt.length;k++){let _t=Nt[zt],ht=Nt[k],Lt=_t.start+_t.count,It=st(ht.start,P.width,4),Dt=st(_t.start,P.width,4);ht.start<=Lt+1&&It===Dt&&st(ht.start+ht.count-1,P.width,4)===It?_t.count=Math.max(_t.count,ht.start+ht.count-_t.start):(++zt,Nt[zt]=ht)}Nt.length=zt+1;let ut=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let k=0,_t=Nt.length;k<_t;k++){let ht=Nt[k],Lt=Math.floor(ht.start/4),It=Math.ceil(ht.count/4),Dt=Lt%P.width,Jt=Math.floor(Lt/P.width),de=It,At=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Jt),e.texSubImage2D(i.TEXTURE_2D,0,Dt,Jt,de,At,rt,wt,P.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ut),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ft)}}function yt(B,P,rt){let wt=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(wt=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(wt=i.TEXTURE_3D);let xt=St(B,P),Nt=P.source;e.bindTexture(wt,B.__webglTexture,i.TEXTURE0+rt);let zt=n.get(Nt);if(Nt.version!==zt.__version||xt===!0){if(e.activeTexture(i.TEXTURE0+rt),(typeof ImageBitmap!="undefined"&&P.image instanceof ImageBitmap)===!1){let At=be.getPrimaries(be.workingColorSpace),Qt=P.colorSpace===Ui?null:be.getPrimaries(P.colorSpace),le=P.colorSpace===Ui||At===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let gt=y(P.image,!1,s.maxTextureSize);gt=jt(P,gt);let Ft=r.convert(P.format,P.colorSpace),k=r.convert(P.type),_t=v(P.internalFormat,Ft,k,P.normalized,P.colorSpace,P.isVideoTexture);vt(wt,P);let ht,Lt=P.mipmaps,It=P.isVideoTexture!==!0,Dt=zt.__version===void 0||xt===!0,Jt=Nt.dataReady,de=T(P,gt);if(P.isDepthTexture)_t=b(P.format===Di,P.type),Dt&&(It?e.texStorage2D(i.TEXTURE_2D,1,_t,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,_t,gt.width,gt.height,0,Ft,k,null));else if(P.isDataTexture)if(Lt.length>0){It&&Dt&&e.texStorage2D(i.TEXTURE_2D,de,_t,Lt[0].width,Lt[0].height);for(let At=0,Qt=Lt.length;At<Qt;At++)ht=Lt[At],It?Jt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,ht.width,ht.height,Ft,k,ht.data):e.texImage2D(i.TEXTURE_2D,At,_t,ht.width,ht.height,0,Ft,k,ht.data);P.generateMipmaps=!1}else It?(Dt&&e.texStorage2D(i.TEXTURE_2D,de,_t,gt.width,gt.height),Jt&&bt(P,gt,Ft,k)):e.texImage2D(i.TEXTURE_2D,0,_t,gt.width,gt.height,0,Ft,k,gt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){It&&Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,de,_t,Lt[0].width,Lt[0].height,gt.depth);for(let At=0,Qt=Lt.length;At<Qt;At++)if(ht=Lt[At],P.format!==ii)if(Ft!==null)if(It){if(Jt)if(P.layerUpdates.size>0){let le=$l(ht.width,ht.height,P.format,P.type);for(let Bt of P.layerUpdates){let we=ht.data.subarray(Bt*le/ht.data.BYTES_PER_ELEMENT,(Bt+1)*le/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,Bt,ht.width,ht.height,1,Ft,we)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,ht.width,ht.height,gt.depth,Ft,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,At,_t,ht.width,ht.height,gt.depth,0,ht.data,0,0);else re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?Jt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,ht.width,ht.height,gt.depth,Ft,k,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,At,_t,ht.width,ht.height,gt.depth,0,Ft,k,ht.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{It&&Dt&&e.texStorage2D(i.TEXTURE_2D,de,_t,Lt[0].width,Lt[0].height);for(let At=0,Qt=Lt.length;At<Qt;At++)ht=Lt[At],P.format!==ii?Ft!==null?It?Jt&&e.compressedTexSubImage2D(i.TEXTURE_2D,At,0,0,ht.width,ht.height,Ft,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,At,_t,ht.width,ht.height,0,ht.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?Jt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,ht.width,ht.height,Ft,k,ht.data):e.texImage2D(i.TEXTURE_2D,At,_t,ht.width,ht.height,0,Ft,k,ht.data)}else if(P.isDataArrayTexture)if(It){if(Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,de,_t,gt.width,gt.height,gt.depth),Jt)if(P.layerUpdates.size>0){let At=$l(gt.width,gt.height,P.format,P.type);for(let Qt of P.layerUpdates){let le=gt.data.subarray(Qt*At/gt.data.BYTES_PER_ELEMENT,(Qt+1)*At/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qt,gt.width,gt.height,1,Ft,k,le)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ft,k,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,_t,gt.width,gt.height,gt.depth,0,Ft,k,gt.data);else if(P.isData3DTexture)It?(Dt&&e.texStorage3D(i.TEXTURE_3D,de,_t,gt.width,gt.height,gt.depth),Jt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ft,k,gt.data)):e.texImage3D(i.TEXTURE_3D,0,_t,gt.width,gt.height,gt.depth,0,Ft,k,gt.data);else if(P.isFramebufferTexture){if(Dt)if(It)e.texStorage2D(i.TEXTURE_2D,de,_t,gt.width,gt.height);else{let At=gt.width,Qt=gt.height;for(let le=0;le<de;le++)e.texImage2D(i.TEXTURE_2D,le,_t,At,Qt,0,Ft,k,null),At>>=1,Qt>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in i){let At=i.canvas;if(At.hasAttribute("layoutsubtree")||At.setAttribute("layoutsubtree","true"),gt.parentNode!==At){At.appendChild(gt),f.add(P),At.onpaint=Qt=>{let le=Qt.changedElements;for(let Bt of f)le.includes(Bt.image)&&(Bt.needsUpdate=!0)},At.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,gt);else{let le=i.RGBA,Bt=i.RGBA,we=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,le,Bt,we,gt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(It&&Dt){let At=se(Lt[0]);e.texStorage2D(i.TEXTURE_2D,de,_t,At.width,At.height)}for(let At=0,Qt=Lt.length;At<Qt;At++)ht=Lt[At],It?Jt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,Ft,k,ht):e.texImage2D(i.TEXTURE_2D,At,_t,Ft,k,ht);P.generateMipmaps=!1}else if(It){if(Dt){let At=se(gt);e.texStorage2D(i.TEXTURE_2D,de,_t,At.width,At.height)}Jt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ft,k,gt)}else e.texImage2D(i.TEXTURE_2D,0,_t,Ft,k,gt);S(P)&&P.mipmapsAutoUpdate===!0&&_(wt),zt.__version=Nt.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function Pt(B,P,rt){if(P.image.length!==6)return;let wt=St(B,P),xt=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+rt);let Nt=n.get(xt);if(xt.version!==Nt.__version||wt===!0){e.activeTexture(i.TEXTURE0+rt);let zt=be.getPrimaries(be.workingColorSpace),ut=P.colorSpace===Ui?null:be.getPrimaries(P.colorSpace),gt=P.colorSpace===Ui||zt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Ft=P.isCompressedTexture||P.image[0].isCompressedTexture,k=P.image[0]&&P.image[0].isDataTexture,_t=[];for(let Bt=0;Bt<6;Bt++)!Ft&&!k?_t[Bt]=y(P.image[Bt],!0,s.maxCubemapSize):_t[Bt]=k?P.image[Bt].image:P.image[Bt],_t[Bt]=jt(P,_t[Bt]);let ht=_t[0],Lt=r.convert(P.format,P.colorSpace),It=r.convert(P.type),Dt=v(P.internalFormat,Lt,It,P.normalized,P.colorSpace),Jt=P.isVideoTexture!==!0,de=Nt.__version===void 0||wt===!0,At=xt.dataReady,Qt=T(P,ht);vt(i.TEXTURE_CUBE_MAP,P);let le;if(P.isDepthTexture){if(Dt=b(P.format===Di,P.type),de)if(Jt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Dt,ht.width,ht.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Dt,ht.width,ht.height,0,Lt,It,null)}else if(Ft){Jt&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,Dt,ht.width,ht.height);for(let Bt=0;Bt<6;Bt++){le=_t[Bt].mipmaps;for(let we=0;we<le.length;we++){let We=le[we];P.format!==ii?Lt!==null?Jt?At&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,we,0,0,We.width,We.height,Lt,We.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,we,Dt,We.width,We.height,0,We.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,we,0,0,We.width,We.height,Lt,It,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,we,Dt,We.width,We.height,0,Lt,It,We.data)}}}else{if(le=P.mipmaps,Jt&&de){le.length>0&&Qt++;let Bt=se(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,Dt,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(k){Jt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,_t[Bt].width,_t[Bt].height,Lt,It,_t[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Dt,_t[Bt].width,_t[Bt].height,0,Lt,It,_t[Bt].data);for(let we=0;we<le.length;we++){let Yn=le[we].image[Bt].image;Jt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,we+1,0,0,Yn.width,Yn.height,Lt,It,Yn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,we+1,Dt,Yn.width,Yn.height,0,Lt,It,Yn.data)}}else{Jt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,Lt,It,_t[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Dt,Lt,It,_t[Bt]);for(let we=0;we<le.length;we++){let We=le[we];Jt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,we+1,0,0,Lt,It,We.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,we+1,Dt,Lt,It,We.image[Bt])}}}S(P)&&P.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Nt.__version=xt.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function Rt(B,P,rt,wt,xt,Nt){let zt=r.convert(rt.format,rt.colorSpace),ut=r.convert(rt.type),gt=v(rt.internalFormat,zt,ut,rt.normalized,rt.colorSpace),Ft=n.get(P),k=n.get(rt);if(k.__renderTarget=P,!Ft.__hasExternalTextures){let _t=Math.max(1,P.width>>Nt),ht=Math.max(1,P.height>>Nt);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,Nt,gt,_t,ht,P.depth,0,zt,ut,null):e.texImage2D(xt,Nt,gt,_t,ht,0,zt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),Ot(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,xt,k.__webglTexture,0,Me(P)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,wt,xt,k.__webglTexture,Nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(B,P,rt){if(i.bindRenderbuffer(i.RENDERBUFFER,B),P.depthBuffer){let wt=P.depthTexture,xt=wt&&wt.isDepthTexture?wt.type:null,Nt=b(P.stencilBuffer,xt),zt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ot(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(P),Nt,P.width,P.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(P),Nt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,B)}else{let wt=P.textures;for(let xt=0;xt<wt.length;xt++){let Nt=wt[xt],zt=r.convert(Nt.format,Nt.colorSpace),ut=r.convert(Nt.type),gt=v(Nt.internalFormat,zt,ut,Nt.normalized,Nt.colorSpace);Ot(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(P),gt,P.width,P.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(P),gt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,gt,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(B,P,rt){let wt=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=n.get(P.depthTexture);xt.__renderTarget=P;let Nt=wt?P.depthTexture.image[0]:P.depthTexture.image;(!xt.__webglTexture||Nt.width!==P.width||Nt.height!==P.height)&&(Nt.width=P.width,Nt.height=P.height,P.depthTexture.needsUpdate=!0),wt?j(P.depthTexture,0):W(P.depthTexture,0);let zt=xt.__webglTexture,ut=Me(P),gt=wt?i.TEXTURE_CUBE_MAP_POSITIVE_X+rt:i.TEXTURE_2D,Ft=P.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===Ci)Ot(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ft,gt,zt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,Ft,gt,zt,0);else if(P.depthTexture.format===Di)Ot(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ft,gt,zt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,Ft,gt,zt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(B){let P=n.get(B),rt=B.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==B.depthTexture){let wt=B.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),wt){let xt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,wt.removeEventListener("dispose",xt)};wt.addEventListener("dispose",xt),P.__depthDisposeCallback=xt}P.__boundDepthTexture=wt}if(B.depthTexture&&!P.__autoAllocateDepthBuffer)if(rt)for(let wt=0;wt<6;wt++)kt(P.__webglFramebuffer[wt],B,wt);else B.texture.mipmaps.length>0?kt(P.__webglFramebuffer[0],B,0):kt(P.__webglFramebuffer,B,0);else if(rt){P.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[wt]),P.__webglDepthbuffer[wt]===void 0)P.__webglDepthbuffer[wt]=i.createRenderbuffer(),$t(P.__webglDepthbuffer[wt],B,!1);else{let xt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=P.__webglDepthbuffer[wt];i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Nt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),$t(P.__webglDepthbuffer,B,!1);else{let xt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function he(B,P,rt){let wt=n.get(B);P!==void 0&&Rt(wt.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),rt!==void 0&&ne(B)}function ve(B){let P=B.texture,rt=n.get(B),wt=n.get(P);B.addEventListener("dispose",C),A(B);let xt=B.textures,Nt=B.isWebGLCubeRenderTarget===!0,zt=xt.length>1;if(zt||(wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture()),wt.__version=P.version,o.memory.textures++),Nt){rt.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(P.mipmaps.length>0){rt.__webglFramebuffer[ut]=[];for(let gt=0;gt<P.mipmaps.length;gt++)rt.__webglFramebuffer[ut][gt]=i.createFramebuffer()}else rt.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(P.mipmaps.length>0){rt.__webglFramebuffer=[];for(let ut=0;ut<P.mipmaps.length;ut++)rt.__webglFramebuffer[ut]=i.createFramebuffer()}else rt.__webglFramebuffer=i.createFramebuffer();if(zt)for(let ut=0,gt=xt.length;ut<gt;ut++){let Ft=n.get(xt[ut]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&Ot(B)===!1){rt.__webglMultisampledFramebuffer=i.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let ut=0;ut<xt.length;ut++){let gt=xt[ut];rt.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,rt.__webglColorRenderbuffer[ut]);let Ft=r.convert(gt.format,gt.colorSpace),k=r.convert(gt.type),_t=v(gt.internalFormat,Ft,k,gt.normalized,gt.colorSpace,B.isXRRenderTarget===!0),ht=Me(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,_t,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,rt.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(rt.__webglDepthRenderbuffer=i.createRenderbuffer(),$t(rt.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Nt){e.bindTexture(i.TEXTURE_CUBE_MAP,wt.__webglTexture),vt(i.TEXTURE_CUBE_MAP,P);for(let ut=0;ut<6;ut++)if(P.mipmaps.length>0)for(let gt=0;gt<P.mipmaps.length;gt++)Rt(rt.__webglFramebuffer[ut][gt],B,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,gt);else Rt(rt.__webglFramebuffer[ut],B,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);S(P)?_(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(zt){for(let ut=0,gt=xt.length;ut<gt;ut++){let Ft=xt[ut],k=n.get(Ft),_t=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(_t=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,k.__webglTexture),vt(_t,Ft),Rt(rt.__webglFramebuffer,B,Ft,i.COLOR_ATTACHMENT0+ut,_t,0),S(Ft)&&_(_t)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ut=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,wt.__webglTexture),vt(ut,P),P.mipmaps.length>0)for(let gt=0;gt<P.mipmaps.length;gt++)Rt(rt.__webglFramebuffer[gt],B,P,i.COLOR_ATTACHMENT0,ut,gt);else Rt(rt.__webglFramebuffer,B,P,i.COLOR_ATTACHMENT0,ut,0);S(P)?_(ut):P.mipmaps.length>0&&i.texParameteri(ut,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&ne(B)}function q(B){let P=B.textures;for(let rt=0,wt=P.length;rt<wt;rt++){let xt=P[rt];if(S(xt)&&xt.mipmapsAutoUpdate===!0){let Nt=M(B),zt=n.get(xt).__webglTexture;e.bindTexture(Nt,zt),_(Nt),e.unbindTexture()}}}let Be=[];function ue(B){if(B.samples>0){if(Ot(B)===!1){let P=B.textures,rt=B.width,wt=B.height,xt=i.COLOR_BUFFER_BIT,Nt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(B),ut=P.length>1;if(ut)for(let Ft=0;Ft<P.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Ft=0;Ft<P.length;Ft++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ft]);let k=n.get(P[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,rt,wt,0,0,rt,wt,xt,i.NEAREST),c===!0&&(Be.length=0,Be.push(i.COLOR_ATTACHMENT0+Ft),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Be.push(Nt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let Ft=0;Ft<P.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ft]);let k=n.get(P[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,k,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&c){let P=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function Me(B){return Math.min(s.maxSamples,B.samples)}function Ot(B){let P=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function He(B){let P=o.render.frame;h.get(B)!==P&&(h.set(B,P),B.update())}function jt(B,P){let rt=B.colorSpace,wt=B.format,xt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||rt!==Qr&&rt!==Ui&&(be.getTransfer(rt)===Re?(wt!==ii||xt!==Cn)&&re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",rt)),P}function se(B){return typeof HTMLImageElement!="undefined"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame!="undefined"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=lt,this.getTextureUnits=ot,this.setTextureUnits=dt,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=et,this.setTextureCube=j,this.rebindTextures=he,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=Ot,this.dispose=H}function x_(i,t){function e(n,s=Ui){let r,o=be.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ol)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ul)return i.BYTE;if(n===Fl)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===_c)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===Bl)return i.ALPHA;if(n===Hl)return i.RGB;if(n===ii)return i.RGBA;if(n===Ci)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===vc)return i.RED;if(n===Mc)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===Tc)return i.RGBA_INTEGER;if(n===Ao||n===Ro||n===Co||n===Io)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===wc||n===Ac||n===Rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Ic||n===Pc||n===Nc||n===Lc||n===Po||n===Dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cc||n===Ic)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nc)return r.COMPRESSED_R11_EAC;if(n===Lc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Po)return r.COMPRESSED_RG11_EAC;if(n===Dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uc||n===Fc||n===Oc||n===zc||n===Bc||n===Hc||n===Gc||n===Vc||n===kc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jc||n===Kc||n===$c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jc)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===Qc||n===No||n===t0)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===t0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var __=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y_=`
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

}`,fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ui({vertexShader:__,fragmentShader:y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uh=class extends hi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,d=null,x=typeof XRWebGLBinding!="undefined",p=new fh,g={},y=e.getContextAttributes(),S=null,_=null,M=[],v=[],b=new Ut,T=null,A=null,E=new hn;E.viewport=new ke;let I=new hn;I.viewport=new ke;let C=[E,I],O=new uc,N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let W=M[z];return W===void 0&&(W=new rr,M[z]=W),W.getTargetRaySpace()},this.getControllerGrip=function(z){let W=M[z];return W===void 0&&(W=new rr,M[z]=W),W.getGripSpace()},this.getHand=function(z){let W=M[z];return W===void 0&&(W=new rr,M[z]=W),W.getHandSpace()};function J(z){let W=v.indexOf(z.inputSource);if(W===-1)return;let V=M[W];V!==void 0&&(V.update(z.inputSource,z.frame,l||o),V.dispatchEvent({type:z.type,data:z.inputSource}))}function K(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",at);for(let z=0;z<M.length;z++){let W=v[z];W!==null&&(v[z]=null,M[z].disconnect(W))}N=null,H=null,p.reset();for(let z in g)delete g[z];if(t.setRenderTarget(S),m=null,u=null,f=null,s=null,_=null,U.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(b.width,b.height,!1),A!==null){let z=A.camera;z.fov=A.fov,z.zoom=A.zoom,z.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",K),s.addEventListener("inputsourceschange",at),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,et=null,j=null;y.depth&&(j=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=y.stencil?Di:Ci,et=y.stencil?Ts:ei);let Z={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Z),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new On(u.textureWidth,u.textureHeight,{format:ii,type:Cn,depthTexture:new Pi(u.textureWidth,u.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let V={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new On(m.framebufferWidth,m.framebufferHeight,{format:ii,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),U.setContext(s),U.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function at(z){for(let W=0;W<z.removed.length;W++){let V=z.removed[W],et=v.indexOf(V);et>=0&&(v[et]=null,M[et].disconnect(V))}for(let W=0;W<z.added.length;W++){let V=z.added[W],et=v.indexOf(V);if(et===-1){for(let Z=0;Z<M.length;Z++)if(Z>=v.length){v.push(V),et=Z;break}else if(v[Z]===null){v[Z]=V,et=Z;break}if(et===-1)break}let j=M[et];j&&j.connect(V)}}function nt(z,W){W===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(W.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let W=z.near,V=z.far;p.texture!==null&&(p.depthNear>0&&(W=p.depthNear),p.depthFar>0&&(V=p.depthFar)),O.near=I.near=E.near=W,O.far=I.far=E.far=V,(N!==O.near||H!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),N=O.near,H=O.far),O.layers.mask=z.layers.mask|6,E.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let et=z.parent,j=O.cameras;nt(O,et);for(let Z=0;Z<j.length;Z++)nt(j[Z],et);O.projectionMatrix.copy(E.projectionMatrix),O.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&z.isPerspectiveCamera&&(A={camera:z,fov:z.fov,zoom:z.zoom}),lt(z,O,et)};function lt(z,W,V){V===null?z.matrix.copy(W.matrixWorld):(z.matrix.copy(V.matrixWorld),z.matrix.invert(),z.matrix.multiply(W.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(W.projectionMatrix),z.projectionMatrixInverse.copy(W.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ga*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(z){return g[z]};let ot=null;function dt(z,W){if(h=W.getViewerPose(l||o),d=W,h!==null){let V=h.views;m!==null&&(t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_));let et=!1;V.length!==O.cameras.length&&(O.cameras.length=0,et=!0);for(let ct=0;ct<V.length;ct++){let vt=V[ct],St=null;if(m!==null)St=m.getViewport(vt);else{let bt=f.getViewSubImage(u,vt);St=bt.viewport,ct===0&&(t.setRenderTargetTextures(_,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(_))}let st=C[ct];st===void 0&&(st=new hn,st.layers.enable(ct),st.viewport=new ke,C[ct]=st),st.matrix.fromArray(vt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(vt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(St.x,St.y,St.width,St.height),ct===0&&(O.matrix.copy(st.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),et===!0&&O.cameras.push(st)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let ct=f.getDepthInformation(V[0]);ct&&ct.isValid&&ct.texture&&p.init(ct,s.renderState)}if(j&&j.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let ct=0;ct<V.length;ct++){let vt=V[ct].camera;if(vt){let St=g[vt];St||(St=new ho,g[vt]=St);let st=f.getCameraImage(vt);St.sourceTexture=st}}}}for(let V=0;V<M.length;V++){let et=v[V],j=M[V];et!==null&&j!==void 0&&j.update(et,W,l||o)}ot&&ot(z,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),d=null}let U=new zu;U.setAnimationLoop(dt),this.setAnimationLoop=function(z){ot=z},this.dispose=function(){}}},b_=new pe,Zu=new ce;Zu.set(-1,0,0,0,1,0,0,0,1);function v_(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Zl(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,S,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&m(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),d(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,y,S):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Sn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Sn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),S=y.envMap,_=y.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Zu),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,y,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=S*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function M_(i,t,e,n){let s={},r={};function o(y,S){let _=S.program;n.uniformBlockBinding(y,_,s[y.id])}function a(y,S){let _=s[y.id];_===void 0&&(d(y),_=c(y),s[y.id]=_,y.addEventListener("dispose",p));let M=S.program;n.updateUBOMapping(y,M);let v=t.render.frame;r[y.id]!==v&&(l(y),r[y.id]=v)}function c(y){let S=i.createBuffer(),_=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,_,M),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(y){let S=s[y.id],_=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let v=0,b=_.length;v<b;v++){let T=_[v];if(Array.isArray(T))for(let A=0,E=T.length;A<E;A++)h(T[A],v,A,M);else h(T,v,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,_,M){if(u(y,S,_,M)===!0){let v=y.__offset,b=y.value;if(Array.isArray(b)){let T=0;for(let A=0;A<b.length;A++){let E=b[A],I=x(E,!0);f(E,y.__data,T),T+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(b,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function f(y,S,_){typeof y=="number"||typeof y=="boolean"?S[_]=y:y.isMatrix3?(S[_]=y.elements[0],S[_+1]=y.elements[1],S[_+2]=y.elements[2],S[_+3]=0,S[_+4]=y.elements[3],S[_+5]=y.elements[4],S[_+6]=y.elements[5],S[_+7]=0,S[_+8]=y.elements[6],S[_+9]=y.elements[7],S[_+10]=y.elements[8],S[_+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-_),_):y.toArray(S,_)}function u(y,S,_,M){let v=y.value,b=S+"_"+_;if(Array.isArray(v)){M[b]===void 0&&(M[b]=[]);let T=M[b],A=!1;for(let E=0;E<v.length;E++)m(v[E],T,E)===!0&&(A=!0);return A}return m(v,M,b)}function m(y,S,_){if(S[_]===void 0)return typeof y=="number"||typeof y=="boolean"?S[_]=y:ArrayBuffer.isView(y)?S[_]=y.slice():S[_]=y.clone(),!0;{let M=S[_];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return S[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function d(y){let S=y.uniforms,_=0,M=16;for(let b=0,T=S.length;b<T;b++){let A=Array.isArray(S[b])?S[b]:[S[b]];for(let E=0,I=A.length;E<I;E++){let C=A[E],O=Array.isArray(C.value)?C.value:[C.value],N=Array.isArray(S[b])||Array.isArray(C.value),H=_;for(let K=0,at=O.length;K<at;K++){let nt=O[K],lt=x(nt,N),ot=_%M,dt=ot%lt.boundary,U=ot+dt;_+=dt,U!==0&&M-U<lt.storage&&(_+=M-U),K===0&&(H=_),_+=lt.storage}let J=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new J((_-H)/Float32Array.BYTES_PER_ELEMENT),C.__offset=H}}let v=_%M;return v>0&&(_+=M-v),y.__size=_,y.__cache={},this}function x(y,S){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):re("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(y){let S=y.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var S_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function T_(){return mi===null&&(mi=new ao(S_,16,16,ns,ni),mi.name="DFG_LUT",mi.minFilter=vn,mi.magFilter=vn,mi.wrapS=ci,mi.wrapT=ci,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var yr=class{constructor(t={}){let{canvas:e=su(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Cn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=m,p=new Set([Tc,Sc,Mc]),g=new Set([Cn,ei,gr,Ts,yc,bc]),y=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},M=null,v=null,b=[],T=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,C=null,O=null,N=null,H=null;this._outputColorSpace=xn;let J=0,K=0,at=null,nt=-1,lt=null,ot=new ke,dt=new ke,U=null,z=new Wt(0),W=0,V=e.width,et=e.height,j=1,Z=null,ft=null,ct=new ke(0,0,V,et),vt=new ke(0,0,V,et),St=!1,st=new Ki,bt=new Xa,yt=!1,Pt=!1,Rt=new pe,$t=new G,kt=new ke,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function ve(){return at===null?j:1}let q=n;function Be(w,D){return e.getContext(w,D)}let ue,Me,Ot,He,jt,se,B,P,rt,wt,xt,Nt,zt,ut,gt,Ft,k,_t,ht,Lt,It,Dt,Jt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",le,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),q===null){let D="webgl2";if(q=Be(D,w),q===null)throw Be(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(w){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),oe("WebGLRenderer: "+w.message),w}function de(){ue=new Ux(q),ue.init(),It=new x_(q,ue),Me=new Tx(q,ue,t,It),Ot=new m_(q,ue),Me.reversedDepthBuffer&&u&&Ot.buffers.depth.setReversed(!0),O=q.createFramebuffer(),N=q.createFramebuffer(),H=q.createFramebuffer(),He=new zx(q),jt=new e_,se=new g_(q,ue,Ot,jt,Me,It,He),B=new Dx(E),P=new Hm(q),Dt=new Mx(q,P),rt=new Fx(q,P,He,Dt),wt=new Hx(q,rt,P,Dt,He),_t=new Bx(q,Me,se),gt=new Ex(jt),xt=new t_(E,B,ue,Me,Dt,gt),Nt=new v_(E,jt),zt=new i_,ut=new l_(ue),k=new vx(E,B,Ot,wt,d,c),Ft=new p_(E,wt,Me),Jt=new M_(q,He,Me,Ot),ht=new Sx(q,ue,He),Lt=new Ox(q,ue,He),He.programs=xt.programs,E.capabilities=Me,E.extensions=ue,E.properties=jt,E.renderLists=zt,E.shadowMap=Ft,E.state=Ot,E.info=He}x!==Cn&&(A=new Vx(x,e.width,e.height,a,s,r));let At=new uh(E,q);this.xr=At,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let w=ue.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ue.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(w){w!==void 0&&(j=w,this.setSize(V,et,!1))},this.getSize=function(w){return w.set(V,et)},this.setSize=function(w,D,Y=!0){if(At.isPresenting){re("WebGLRenderer: Can't change size while VR device is presenting.");return}V=w,et=D,e.width=Math.floor(w*j),e.height=Math.floor(D*j),Y===!0&&(e.style.width=w+"px",e.style.height=D+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(V*j,et*j).floor()},this.setDrawingBufferSize=function(w,D,Y){V=w,et=D,j=Y,e.width=Math.floor(w*Y),e.height=Math.floor(D*Y),this.setViewport(0,0,w,D)},this.setEffects=function(w){if(x===Cn){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let D=0;D<w.length;D++)if(w[D].isOutputPass===!0){re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ot)},this.getViewport=function(w){return w.copy(ct)},this.setViewport=function(w,D,Y,X){w.isVector4?ct.set(w.x,w.y,w.z,w.w):ct.set(w,D,Y,X),Ot.viewport(ot.copy(ct).multiplyScalar(ve()).round())},this.getScissor=function(w){return w.copy(vt)},this.setScissor=function(w,D,Y,X){w.isVector4?vt.set(w.x,w.y,w.z,w.w):vt.set(w,D,Y,X),Ot.scissor(dt.copy(vt).multiplyScalar(ve()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(w){Ot.setScissorTest(St=w)},this.setOpaqueSort=function(w){Z=w},this.setTransparentSort=function(w){ft=w},this.getClearColor=function(w){return w.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,Y=!0){let X=0;if(w){let Q=!1;if(at!==null){let Mt=at.texture.format;Q=p.has(Mt)}if(Q){let Mt=at.texture.type,Ct=g.has(Mt),Tt=k.getClearColor(),Et=k.getClearAlpha(),Gt=Tt.r,ae=Tt.g,me=Tt.b;Ct?(y[0]=Gt,y[1]=ae,y[2]=me,y[3]=Et,q.clearBufferuiv(q.COLOR,0,y)):(S[0]=Gt,S[1]=ae,S[2]=me,S[3]=Et,q.clearBufferiv(q.COLOR,0,S))}else X|=q.COLOR_BUFFER_BIT}D&&(X|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(X|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&q.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),C=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),k.dispose(),zt.dispose(),ut.dispose(),se.dispose(),jt.dispose(),B.dispose(),wt.dispose(),rt.dispose(),Dt.dispose(),Jt.dispose(),xt.dispose(),At.dispose(),At.removeEventListener("sessionstart",Or),At.removeEventListener("sessionend",Os),Gn.stop()};function Qt(w){w.preventDefault(),Xl("WebGLRenderer: Context Lost."),I=!0}function le(){Xl("WebGLRenderer: Context Restored."),I=!1;let w=He.autoReset,D=Ft.enabled,Y=Ft.autoUpdate,X=Ft.needsUpdate,Q=Ft.type;de(),He.autoReset=w,Ft.enabled=D,Ft.autoUpdate=Y,Ft.needsUpdate=X,Ft.type=Q}function Bt(w){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function we(w){let D=w.target;D.removeEventListener("dispose",we),We(D)}function We(w){Yn(w),jt.remove(w)}function Yn(w){let D=jt.get(w).programs;D!==void 0&&(D.forEach(function(Y){xt.releaseProgram(Y)}),w.isShaderMaterial&&xt.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,Y,X,Q,Mt){D===null&&(D=ne);let Ct=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Tt=tt(w,D,Y,X,Q);Ot.setMaterial(X,Ct);let Et=Y.index,Gt=1;if(X.wireframe===!0){if(Et=rt.getWireframeAttribute(Y),Et===void 0)return;Gt=2}let ae=Y.drawRange,me=Y.attributes.position,qt=ae.start*Gt,ye=(ae.start+ae.count)*Gt;Mt!==null&&(qt=Math.max(qt,Mt.start*Gt),ye=Math.min(ye,(Mt.start+Mt.count)*Gt)),Et!==null?(qt=Math.max(qt,0),ye=Math.min(ye,Et.count)):me!=null&&(qt=Math.max(qt,0),ye=Math.min(ye,me.count));let $e=ye-qt;if($e<0||$e===1/0)return;Dt.setup(Q,X,Tt,Y,Et);let ze,Fe=ht;if(Et!==null&&(ze=P.get(Et),Fe=Lt,Fe.setIndex(ze)),Q.isMesh)X.wireframe===!0?(Ot.setLineWidth(X.wireframeLinewidth*ve()),Fe.setMode(q.LINES)):Fe.setMode(q.TRIANGLES);else if(Q.isLine){let dn=X.linewidth;dn===void 0&&(dn=1),Ot.setLineWidth(dn*ve()),Q.isLineSegments?Fe.setMode(q.LINES):Q.isLineLoop?Fe.setMode(q.LINE_LOOP):Fe.setMode(q.LINE_STRIP)}else Q.isPoints?Fe.setMode(q.POINTS):Q.isSprite&&Fe.setMode(q.TRIANGLES);if(Q.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Fe.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let dn=Q._multiDrawStarts,Yt=Q._multiDrawCounts,bn=Q._multiDrawCount,Ae=Et?P.get(Et).bytesPerElement:1,hs=jt.get(X).currentProgram.getUniforms();for(let pn=0;pn<bn;pn++)hs.setValue(q,"_gl_DrawID",pn),Fe.render(dn[pn]/Ae,Yt[pn])}else if(Q.isInstancedMesh)Fe.renderInstances(qt,$e,Q.count);else if(Y.isInstancedBufferGeometry){let dn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Yt=Math.min(Y.instanceCount,dn);Fe.renderInstances(qt,$e,Yt)}else Fe.render(qt,$e)};function Ur(w,D,Y,X){C!==null&&w.isNodeMaterial&&C.setObject(X,w),yt===!0&&gt.setState(w,Y,!1),w.transparent===!0&&w.side===Tn&&w.forceSinglePass===!1?(w.side=Sn,w.needsUpdate=!0,R(w,D,X),w.side=di,w.needsUpdate=!0,R(w,D,X),w.side=Tn):R(w,D,X)}this.compile=function(w,D,Y=null){Y===null&&(Y=w),C!==null&&C.renderStart(w,D,Y),v=ut.get(Y),v.init(D),T.push(v),Y.traverseVisible(function(Q){Q.isLight&&Q.layers.test(D.layers)&&(v.pushLight(Q),Q.castShadow&&v.pushShadow(Q))}),w!==Y&&w.traverseVisible(function(Q){Q.isLight&&Q.layers.test(D.layers)&&(v.pushLight(Q),Q.castShadow&&v.pushShadow(Q))}),v.setupLights(),C!==null&&C.updateLights(v.state.lightsArray),Pt=this.localClippingEnabled,yt=gt.init(this.clippingPlanes,Pt),yt===!0&&gt.setGlobalState(this.clippingPlanes,D),C!==null&&Ft.render(v.state.shadowsArray,Y,D);let X=new Set;return w.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Mt=Q.material;if(Mt)if(Array.isArray(Mt))for(let Ct=0;Ct<Mt.length;Ct++){let Tt=Mt[Ct];Ur(Tt,Y,D,Q),X.add(Tt)}else Ur(Mt,Y,D,Q),X.add(Mt)}),v=T.pop(),C!==null&&C.renderEnd(),X},this.compileAsync=function(w,D,Y=null){let X=this.compile(w,D,Y);return new Promise(Q=>{function Mt(){if(X.forEach(function(Ct){let Et=jt.get(Ct).currentProgram;(Et===void 0||Et.isReady())&&X.delete(Ct)}),X.size===0){Q(w);return}setTimeout(Mt,10)}ue.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Fr=null;function sa(w){Fr&&Fr(w)}function Or(){Gn.stop()}function Os(){Gn.start()}let Gn=new zu;Gn.setAnimationLoop(sa),typeof self!="undefined"&&Gn.setContext(self),this.setAnimationLoop=function(w){Fr=w,At.setAnimationLoop(w),w===null?Gn.stop():Gn.start()},At.addEventListener("sessionstart",Or),At.addEventListener("sessionend",Os),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;C!==null&&C.renderStart(w,D);let Y=At.enabled===!0&&At.isPresenting===!0,X=A!==null&&(at===null||Y)&&A.begin(E,at);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(D),D=At.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,D,at),v=ut.get(w,T.length),v.init(D),v.state.textureUnits=se.getTextureUnits(),T.push(v),Rt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?bt.setFromArrayCamera(D):st.setFromProjectionMatrix(Rt,kn,D.reversedDepth),Pt=this.localClippingEnabled,yt=gt.init(this.clippingPlanes,Pt),M=zt.get(w,b.length),M.init(),b.push(M),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let Ct=E.xr.getDepthSensingMesh();Ct!==null&&zs(Ct,D,-1/0,E.sortObjects)}zs(w,D,0,E.sortObjects),M.finish(),C!==null&&C.updateLights(v.state.lightsArray),E.sortObjects===!0&&M.sort(Z,ft),he=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,he&&k.addToRenderList(M,w),this.info.autoReset===!0&&this.info.reset(),yt===!0&&gt.beginShadows();let Q=v.state.shadowsArray;if(Ft.render(Q,w,D),yt===!0&&gt.endShadows(),(X&&A.hasRenderPass())===!1){let Ct=M.opaque,Tt=M.transmissive;if(v.setupLights(),D.isArrayCamera){let Et=D.cameras;if(Tt.length>0)for(let Gt=0,ae=Et.length;Gt<ae;Gt++){let me=Et[Gt];Br(Ct,Tt,w,me)}he&&k.render(w);for(let Gt=0,ae=Et.length;Gt<ae;Gt++){let me=Et[Gt];zr(M,w,me,me.viewport)}}else Tt.length>0&&Br(Ct,Tt,w,D),he&&k.render(w),zr(M,w,D)}at!==null&&K===0&&(se.updateMultisampleRenderTarget(at),se.updateRenderTargetMipmap(at)),X&&A.end(E),w.isScene===!0&&w.onAfterRender(E,w,D),Dt.resetDefaultState(),nt=-1,lt=null,T.pop(),T.length>0?(v=T[T.length-1],se.setTextureUnits(v.state.textureUnits),yt===!0&&gt.setGlobalState(E.clippingPlanes,v.state.camera)):v=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,C!==null&&C.renderEnd()};function zs(w,D,Y,X){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)v.pushLight(w),w.castShadow&&v.pushShadow(w);else if(w.isSprite){let Ct=D.isArrayCamera?bt:st;if(!w.frustumCulled||w.intersectsFrustum(Ct)){X&&kt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Rt);let Tt=wt.update(w),Et=w.material;Et.visible&&M.push(w,Tt,Et,Y,kt.z,null,D)}}else if(w.isMesh||w.isLine||w.isPoints){let Ct=D.isArrayCamera?bt:st;if(!w.frustumCulled||w.intersectsFrustum(Ct)){let Tt=wt.update(w),Et=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),kt.copy(w.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),kt.copy(Tt.boundingSphere.center)),kt.applyMatrix4(w.matrixWorld).applyMatrix4(Rt)),Array.isArray(Et)){let Gt=Tt.groups;for(let ae=0,me=Gt.length;ae<me;ae++){let qt=Gt[ae],ye=Et[qt.materialIndex];ye&&ye.visible&&M.push(w,Tt,ye,Y,kt.z,qt,D)}}else Et.visible&&M.push(w,Tt,Et,Y,kt.z,null,D)}}}let Mt=w.children;for(let Ct=0,Tt=Mt.length;Ct<Tt;Ct++)zs(Mt[Ct],D,Y,X)}function zr(w,D,Y,X){let{opaque:Q,transmissive:Mt,transparent:Ct}=w;v.setupLightsView(Y),yt===!0&&gt.setGlobalState(E.clippingPlanes,Y),X&&Ot.viewport(ot.copy(X)),Q.length>0&&ls(Q,D,Y),Mt.length>0&&ls(Mt,D,Y),Ct.length>0&&ls(Ct,D,Y),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function Br(w,D,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[X.id]===void 0){let qt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[X.id]=new On(1,1,{generateMipmaps:!0,type:qt?ni:Cn,minFilter:Li,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let Mt=v.state.transmissionRenderTarget[X.id],Ct=X.viewport||ot;Mt.setSize(Ct.z*E.transmissionResolutionScale,Ct.w*E.transmissionResolutionScale);let Tt=E.getRenderTarget(),Et=E.getActiveCubeFace(),Gt=E.getActiveMipmapLevel();E.setRenderTarget(Mt),E.getClearColor(z),W=E.getClearAlpha(),W<1&&E.setClearColor(16777215,.5),E.clear(),he&&k.render(Y);let ae=E.toneMapping;E.toneMapping=pi;let me=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),v.setupLightsView(X),yt===!0&&gt.setGlobalState(E.clippingPlanes,X),ls(w,Y,X),se.updateMultisampleRenderTarget(Mt),se.updateRenderTargetMipmap(Mt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let ye=0,$e=D.length;ye<$e;ye++){let ze=D[ye],{object:Fe,geometry:dn,material:Yt,group:bn}=ze;if(Yt.side===Tn&&Fe.layers.test(X.layers)){let Ae=Yt.side;Yt.side=Sn,Yt.needsUpdate=!0,Hr(Fe,Y,X,dn,Yt,bn),Yt.side=Ae,Yt.needsUpdate=!0,qt=!0}}qt===!0&&(se.updateMultisampleRenderTarget(Mt),se.updateRenderTargetMipmap(Mt))}E.setRenderTarget(Tt,Et,Gt),E.setClearColor(z,W),me!==void 0&&(X.viewport=me),E.toneMapping=ae}function ls(w,D,Y){let X=D.isScene===!0?D.overrideMaterial:null;for(let Q=0,Mt=w.length;Q<Mt;Q++){let Ct=w[Q],{object:Tt,geometry:Et,group:Gt}=Ct,ae=Ct.material;ae.allowOverride===!0&&X!==null&&(ae=X),Tt.layers.test(Y.layers)&&Hr(Tt,D,Y,Et,ae,Gt)}}function Hr(w,D,Y,X,Q,Mt){C!==null&&Q.isNodeMaterial&&C.setObject(w,Q),w.onBeforeRender(E,D,Y,X,Q,Mt),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Q.onBeforeRender(E,D,Y,X,w,Mt),Q.transparent===!0&&Q.side===Tn&&Q.forceSinglePass===!1?(Q.side=Sn,Q.needsUpdate=!0,E.renderBufferDirect(Y,D,X,Q,w,Mt),Q.side=di,Q.needsUpdate=!0,E.renderBufferDirect(Y,D,X,Q,w,Mt),Q.side=Tn):E.renderBufferDirect(Y,D,X,Q,w,Mt),w.onAfterRender(E,D,Y,X,Q,Mt)}function Gr(w){let D=0;for(let Y of w)Y.texture!==null&&D++;return D}function R(w,D,Y){D.isScene!==!0&&(D=ne);let X=jt.get(w),Q=v.state.lights,Mt=v.state.shadowsArray,Ct=Q.state.version,Tt=xt.getParameters(w,Q.state,Mt,D,Y,v.state.lightProbeGridArray),Et=xt.getProgramCacheKey(Tt),Gt=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,X.fog=D.fog;let ae=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=B.get(w.envMap||X.environment,ae),X.envMapRotation=X.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Gt===void 0&&(w.addEventListener("dispose",we),Gt=new Map,X.programs=Gt,X.programVariants=new Map);let me=Gt.get(Et);if(me!==void 0){if(X.currentProgram===me&&X.lightsStateVersion===Ct)return $(w,Tt),me}else Tt.uniforms=xt.getUniforms(w),C!==null&&w.isNodeMaterial&&C.build(w,Y,Tt),w.onBeforeCompile(Tt,E),me=xt.acquireProgram(Tt,Et),Gt.set(Et,me),X.uniforms=Tt.uniforms;let qt=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(qt.clippingPlanes=gt.uniform),$(w,Tt),X.needsLights=pt(w),X.lightsStateVersion=Ct,X.needsLights&&(qt.ambientLightColor.value=Q.state.ambient,qt.lightProbe.value=Q.state.probe,qt.sunLights.value=Q.state.sun,qt.sunLightShadows.value=Q.state.sunShadow,qt.directionalLights.value=Q.state.directional,qt.directionalLightShadows.value=Q.state.directionalShadow,qt.spotLights.value=Q.state.spot,qt.spotLightShadows.value=Q.state.spotShadow,qt.rectAreaLights.value=Q.state.rectArea,qt.ltc_1.value=Q.state.rectAreaLTC1,qt.ltc_2.value=Q.state.rectAreaLTC2,qt.pointLights.value=Q.state.point,qt.pointLightShadows.value=Q.state.pointShadow,qt.hemisphereLights.value=Q.state.hemi,qt.sunShadowMatrix.value=Q.state.sunShadowMatrix,qt.sunShadowCascade.value=Q.state.sunShadowCascade,qt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,qt.spotLightMatrix.value=Q.state.spotLightMatrix,qt.spotLightMap.value=Q.state.spotLightMap,qt.pointShadowMatrix.value=Q.state.pointShadowMatrix),X.numLightProbeGrids=Gr(v.state.lightProbeGridArray),X.currentProgram=me,X.uniformsList=null,me}function F(w,D,Y,X,Q){let Mt=jt.get(w),Ct=Mt.currentProgram.id+","+X+","+Q,Tt=Mt.programVariants.get(Ct);return Tt===void 0?(Tt=R(w,D,Y),Mt.programVariants.set(Ct,Tt)):(Mt.currentProgram=Tt,Mt.uniformsList=null,Mt.outputColorSpace=X,Mt.toneMapping=Q),Tt}function L(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=_r.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function $(w,D){let Y=jt.get(w);Y.outputColorSpace=D.outputColorSpace,Y.batching=D.batching,Y.batchingColor=D.batchingColor,Y.instancing=D.instancing,Y.instancingColor=D.instancingColor,Y.instancingMorph=D.instancingMorph,Y.skinning=D.skinning,Y.morphTargets=D.morphTargets,Y.morphNormals=D.morphNormals,Y.morphColors=D.morphColors,Y.morphTargetsCount=D.morphTargetsCount,Y.numClippingPlanes=D.numClippingPlanes,Y.numIntersection=D.numClipIntersection,Y.vertexAlphas=D.vertexAlphas,Y.vertexTangents=D.vertexTangents,Y.toneMapping=D.toneMapping}function tt(w,D,Y,X,Q){D.isScene!==!0&&(D=ne),se.resetTextureUnits();let Mt=D.fog,Ct=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?D.environment:null,Tt=at===null?E.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:be.workingColorSpace,Et=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Gt=B.get(X.envMap||Ct,Et),ae=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,me=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),qt=!!Y.morphAttributes.position,ye=!!Y.morphAttributes.normal,$e=!!Y.morphAttributes.color,ze=pi;X.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ze=E.toneMapping);let Fe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,dn=Fe!==void 0?Fe.length:0,Yt=jt.get(X),bn=v.state.lights;if(yt===!0&&(Pt===!0||w!==lt)){let Xe=w===lt&&X.id===nt;gt.setState(X,w,Xe)}let Ae=!1,hs=!1;X.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==bn.state.version||Q.isBatchedMesh&&Yt.batching===!1||!Q.isBatchedMesh&&Yt.batching===!0||Q.isBatchedMesh&&Yt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Yt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Yt.instancing===!1||!Q.isInstancedMesh&&Yt.instancing===!0||Q.isSkinnedMesh&&Yt.skinning===!1||!Q.isSkinnedMesh&&Yt.skinning===!0||Q.isInstancedMesh&&Yt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Yt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Yt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Yt.instancingMorph===!1&&Q.morphTexture!==null||Yt.envMap!==Gt||X.fog===!0&&Yt.fog!==Mt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==gt.numPlanes||Yt.numIntersection!==gt.numIntersection)||Yt.vertexAlphas!==ae||Yt.vertexTangents!==me||Yt.morphTargets!==qt||Yt.morphNormals!==ye||Yt.morphColors!==$e||Yt.morphTargetsCount!==dn||Yt.numLightProbeGrids!==Gr(v.state.lightProbeGridArray)?Ae=!0:(Yt.outputColorSpace!==Tt||Yt.toneMapping!==ze)&&(hs=!0):(Ae=!0,Yt.__version=X.version);let pn=Yt.currentProgram;(Ae===!0||hs===!0)&&(pn=hs===!0?F(X,D,Q,Tt,ze):R(X,D,Q),C&&X.isNodeMaterial&&C.onUpdateProgram(X,pn,Yt));let ra=!1,Vi=!1,fs=!1,Se=pn.getUniforms(),ln=Yt.uniforms;if(Ot.useProgram(pn.program)&&(ra=!0,Vi=!0,fs=!0),X.id!==nt&&(nt=X.id,Vi=!0),ra||lt!==w){Ot.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Se.setValue(q,"projectionMatrix",w.projectionMatrix),Se.setValue(q,"viewMatrix",w.matrixWorldInverse);let on=Se.map.cameraPosition;on!==void 0&&on.setValue(q,$t.setFromMatrixPosition(w.matrixWorld)),Me.logarithmicDepthBuffer&&Se.setValue(q,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Se.setValue(q,"isOrthographic",w.isOrthographicCamera===!0),lt!==w&&(lt=w,Vi=!0,fs=!0)}if(Yt.needsLights&&(bn.state.sunShadowMap.length>0&&Se.setValue(q,"sunShadowMap",bn.state.sunShadowMap,se),bn.state.directionalShadowMap.length>0&&Se.setValue(q,"directionalShadowMap",bn.state.directionalShadowMap,se),bn.state.spotShadowMap.length>0&&Se.setValue(q,"spotShadowMap",bn.state.spotShadowMap,se),bn.state.pointShadowMap.length>0&&Se.setValue(q,"pointShadowMap",bn.state.pointShadowMap,se)),Q.isSkinnedMesh){Se.setOptional(q,Q,"bindMatrix"),Se.setOptional(q,Q,"bindMatrixInverse");let Xe=Q.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Se.setValue(q,"boneTexture",Xe.boneTexture,se))}Q.isBatchedMesh&&(Se.setOptional(q,Q,"batchingTexture"),Se.setValue(q,"batchingTexture",Q._matricesTexture,se),Se.setOptional(q,Q,"batchingIdTexture"),Se.setValue(q,"batchingIdTexture",Q._indirectTexture,se),Se.setOptional(q,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Se.setValue(q,"batchingColorTexture",Q._colorsTexture,se));let Zn=Y.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&_t.update(Q,Y,pn),(Vi||Yt.receiveShadow!==Q.receiveShadow)&&(Yt.receiveShadow=Q.receiveShadow,Se.setValue(q,"receiveShadow",Q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&D.environment!==null&&(ln.envMapIntensity.value=D.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=T_()),Vi){if(Se.setValue(q,"toneMappingExposure",E.toneMappingExposure),Yt.needsLights&&it(ln,fs),Mt&&X.fog===!0&&Nt.refreshFogUniforms(ln,Mt),Nt.refreshMaterialUniforms(ln,X,j,et,v.state.transmissionRenderTarget[w.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){let Xe=_,on=0;for(let Mi of v.state.lightProbeGridArray)Mi.texture!==null&&(Xe.textures[on]=Mi.texture,Xe.min[on]=Mi.boundingBox.min,Xe.max[on]=Mi.boundingBox.max,Xe.resolution[on]=Mi.resolution,on++);for(let Mi in Xe)Xe[Mi].length=on;ln.probesSH.value=Xe.textures,ln.probesMin.value=Xe.min,ln.probesMax.value=Xe.max,ln.probesResolution.value=Xe.resolution}_r.upload(q,L(Yt),ln,se)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(_r.upload(q,L(Yt),ln,se),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Se.setValue(q,"center",Q.center),Se.setValue(q,"modelViewMatrix",Q.modelViewMatrix),Se.setValue(q,"normalMatrix",Q.normalMatrix),Se.setValue(q,"modelMatrix",Q.matrixWorld),X.uniformsGroups!==void 0){let Xe=X.uniformsGroups;for(let on=0,Mi=Xe.length;on<Mi;on++){let kh=Xe[on];Jt.update(kh,pn),Jt.bind(kh,pn)}}return pn}function it(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.sunLights.needsUpdate=D,w.sunLightShadows.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function pt(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(w,D,Y){let X=jt.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),jt.get(w.texture).__webglTexture=D,jt.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){let Y=jt.get(w);Y.__webglFramebuffer=D,Y.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,Y=0){at=w,J=D,K=Y;let X=null,Q=!1,Mt=!1;if(w){let Tt=jt.get(w);if(Tt.__useDefaultFramebuffer!==void 0){Ot.bindFramebuffer(q.FRAMEBUFFER,Tt.__webglFramebuffer),ot.copy(w.viewport),dt.copy(w.scissor),U=w.scissorTest,Ot.viewport(ot),Ot.scissor(dt),Ot.setScissorTest(U),nt=-1;return}else if(Tt.__webglFramebuffer===void 0)se.setupRenderTarget(w);else if(Tt.__hasExternalTextures)se.rebindTextures(w,jt.get(w.texture).__webglTexture,jt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ae=w.depthTexture;if(Tt.__boundDepthTexture!==ae){if(ae!==null&&jt.has(ae)&&(w.width!==ae.image.width||w.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(w)}}let Et=w.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(Mt=!0);let Gt=jt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Gt[D])?X=Gt[D][Y]:X=Gt[D],Q=!0):w.samples>0&&se.useMultisampledRTT(w)===!1?X=jt.get(w).__webglMultisampledFramebuffer:Array.isArray(Gt)?X=Gt[Y]:X=Gt,ot.copy(w.viewport),dt.copy(w.scissor),U=w.scissorTest}else ot.copy(ct).multiplyScalar(j).floor(),dt.copy(vt).multiplyScalar(j).floor(),U=St;if(Y!==0&&(X=O),Ot.bindFramebuffer(q.FRAMEBUFFER,X)&&Ot.drawBuffers(w,X),Ot.viewport(ot),Ot.scissor(dt),Ot.setScissorTest(U),Q){let Tt=jt.get(w.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+D,Tt.__webglTexture,Y)}else if(Mt){let Tt=D;for(let Et=0;Et<w.textures.length;Et++){let Gt=jt.get(w.textures[Et]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Et,Gt.__webglTexture,Y,Tt)}}else if(w!==null&&Y!==0){let Tt=jt.get(w.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Tt.__webglTexture,Y)}nt=-1};function mt(w){let D=jt.get(w);return(D.__readFormat!==w.format||D.__readType!==w.type)&&(D.__readFormat=w.format,D.__readType=w.type,D.__formatReadable=Me.textureFormatReadable(w.format),D.__typeReadable=Me.textureTypeReadable(w.type)),D}this.readRenderTargetPixels=function(w,D,Y,X,Q,Mt,Ct,Tt=0){if(!(w&&w.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=jt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ct!==void 0&&(Et=Et[Ct],Array.isArray(Et)&&(Et=Et[0])),Et){Ot.bindFramebuffer(q.FRAMEBUFFER,Et);try{let Gt=w.textures[Tt],ae=Gt.format,me=Gt.type;w.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Tt);let qt=mt(Gt);if(qt.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-X&&Y>=0&&Y<=w.height-Q&&q.readPixels(D,Y,X,Q,It.convert(ae),It.convert(me),Mt)}finally{let Gt=at!==null?jt.get(at).__webglFramebuffer:null;Ot.bindFramebuffer(q.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(w,D,Y,X,Q,Mt,Ct,Tt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=jt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ct!==void 0&&(Et=Et[Ct],Array.isArray(Et)&&(Et=Et[0])),Et)if(D>=0&&D<=w.width-X&&Y>=0&&Y<=w.height-Q){Ot.bindFramebuffer(q.FRAMEBUFFER,Et);let Gt=w.textures[Tt],ae=Gt.format,me=Gt.type;w.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Tt);let qt=mt(Gt);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,ye),q.bufferData(q.PIXEL_PACK_BUFFER,Mt.byteLength,q.STREAM_READ),q.readPixels(D,Y,X,Q,It.convert(ae),It.convert(me),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let $e=at!==null?jt.get(at).__webglFramebuffer:null;Ot.bindFramebuffer(q.FRAMEBUFFER,$e);let ze=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await ou(q,ze,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,ye),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Mt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(ye),q.deleteSync(ze),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,Y=0){let X=Math.pow(2,-Y),Q=Math.floor(w.image.width*X),Mt=Math.floor(w.image.height*X),Ct=D!==null?D.x:0,Tt=D!==null?D.y:0;se.setTexture2D(w,0),q.copyTexSubImage2D(q.TEXTURE_2D,Y,0,0,Ct,Tt,Q,Mt),Ot.unbindTexture()},this.copyTextureToTexture=function(w,D,Y=null,X=null,Q=0,Mt=0){let Ct,Tt,Et,Gt,ae,me,qt,ye,$e,ze=w.isCompressedTexture?w.mipmaps[Mt]:w.image;if(Y!==null)Ct=Y.max.x-Y.min.x,Tt=Y.max.y-Y.min.y,Et=Y.isBox3?Y.max.z-Y.min.z:1,Gt=Y.min.x,ae=Y.min.y,me=Y.isBox3?Y.min.z:0;else{let Se=Math.pow(2,-Q);Ct=Math.floor(ze.width*Se),Tt=Math.floor(ze.height*Se),w.isDataArrayTexture?Et=ze.depth:w.isData3DTexture?Et=Math.floor(ze.depth*Se):Et=1,Gt=0,ae=0,me=0}X!==null?(qt=X.x,ye=X.y,$e=X.z):(qt=0,ye=0,$e=0);let Fe=It.convert(D.format),dn=It.convert(D.type),Yt;D.isData3DTexture?(se.setTexture3D(D,0),Yt=q.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(se.setTexture2DArray(D,0),Yt=q.TEXTURE_2D_ARRAY):(se.setTexture2D(D,0),Yt=q.TEXTURE_2D),Ot.activeTexture(q.TEXTURE0),Ot.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,D.flipY),Ot.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),Ot.pixelStorei(q.UNPACK_ALIGNMENT,D.unpackAlignment);let bn=Ot.getParameter(q.UNPACK_ROW_LENGTH),Ae=Ot.getParameter(q.UNPACK_IMAGE_HEIGHT),hs=Ot.getParameter(q.UNPACK_SKIP_PIXELS),pn=Ot.getParameter(q.UNPACK_SKIP_ROWS),ra=Ot.getParameter(q.UNPACK_SKIP_IMAGES);Ot.pixelStorei(q.UNPACK_ROW_LENGTH,ze.width),Ot.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ze.height),Ot.pixelStorei(q.UNPACK_SKIP_PIXELS,Gt),Ot.pixelStorei(q.UNPACK_SKIP_ROWS,ae),Ot.pixelStorei(q.UNPACK_SKIP_IMAGES,me);let Vi=w.isDataArrayTexture||w.isData3DTexture,fs=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){let Se=jt.get(w),ln=jt.get(D),Zn=jt.get(Se.__renderTarget),Xe=jt.get(ln.__renderTarget);Ot.bindFramebuffer(q.READ_FRAMEBUFFER,Zn.__webglFramebuffer),Ot.bindFramebuffer(q.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let on=0;on<Et;on++)Vi&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,jt.get(w).__webglTexture,Q,me+on),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,jt.get(D).__webglTexture,Mt,$e+on)),q.blitFramebuffer(Gt,ae,Gt+Ct,ae+Tt,qt,ye,qt+Ct,ye+Tt,q.DEPTH_BUFFER_BIT,q.NEAREST);Ot.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Q!==0||w.isRenderTargetTexture||jt.has(w)){let Se=jt.get(w),ln=jt.get(D);Ot.bindFramebuffer(q.READ_FRAMEBUFFER,N),Ot.bindFramebuffer(q.DRAW_FRAMEBUFFER,H);for(let Zn=0;Zn<Et;Zn++)Vi?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Se.__webglTexture,Q,me+Zn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Se.__webglTexture,Q),fs?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ln.__webglTexture,Mt,$e+Zn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ln.__webglTexture,Mt),Q!==0?q.blitFramebuffer(Gt,ae,Gt+Ct,ae+Tt,qt,ye,qt+Ct,ye+Tt,q.COLOR_BUFFER_BIT,q.NEAREST):fs?q.copyTexSubImage3D(Yt,Mt,qt,ye,$e+Zn,Gt,ae,Ct,Tt):q.copyTexSubImage2D(Yt,Mt,qt,ye,Gt,ae,Ct,Tt);Ot.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else fs?w.isDataTexture||w.isData3DTexture?q.texSubImage3D(Yt,Mt,qt,ye,$e,Ct,Tt,Et,Fe,dn,ze.data):D.isCompressedArrayTexture?q.compressedTexSubImage3D(Yt,Mt,qt,ye,$e,Ct,Tt,Et,Fe,ze.data):q.texSubImage3D(Yt,Mt,qt,ye,$e,Ct,Tt,Et,Fe,dn,ze):w.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Mt,qt,ye,Ct,Tt,Fe,dn,ze.data):w.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Mt,qt,ye,ze.width,ze.height,Fe,ze.data):q.texSubImage2D(q.TEXTURE_2D,Mt,qt,ye,Ct,Tt,Fe,dn,ze);Ot.pixelStorei(q.UNPACK_ROW_LENGTH,bn),Ot.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ae),Ot.pixelStorei(q.UNPACK_SKIP_PIXELS,hs),Ot.pixelStorei(q.UNPACK_SKIP_ROWS,pn),Ot.pixelStorei(q.UNPACK_SKIP_IMAGES,ra),Mt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&q.generateMipmap(Yt),Ot.unbindTexture()},this.initRenderTarget=function(w){jt.get(w).__webglFramebuffer===void 0&&se.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?se.setTextureCube(w,0):w.isData3DTexture?se.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?se.setTexture2DArray(w,0):se.setTexture2D(w,0),Ot.unbindTexture()},this.resetState=function(){J=0,K=0,at=null,Ot.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var Ce="corner",Vt="curve",ss={"kamakura-72-v2":{baseY:.42,r:.6,hills:[[-7,-3.9,.85,.7]],tiles:{T00:{at:[-11.15,1.45]},T01:{at:[-12.31,1.45]},T02:{at:[-13.6,1.45],turn:Ce},T03:{at:[-13.6,.124]},T04:{at:[-13.6,-1.073],rise:.1},T05:{at:[-13.6,-2.4],turn:Ce},T06:{at:[-12.214,-2.4]},T07:{at:[-10.957,-2.4]},T08:{at:[-9.7,-2.4]},T09:{at:[-9.7,-3.66]},T10:{at:[-9.7,-5.05],turn:Ce},T11:{at:[-11.1,-5.05]},T12:{at:[-12.5,-5.05],turn:Ce},T13:{at:[-12.5,-6.75]},T14:{at:[-12.5,-8.29]},T15:{at:[-12.5,-9.83]},T16:{at:[-12.5,-11.5],turn:Ce},T17:{at:[-11.085,-11.5]},T18:{at:[-11.215,-6.75]},T19:{at:[-9.8,-6.75],turn:Ce},T20:{at:[-9.8,-8.42]},T21:{at:[-9.8,-9.96]},T22:{at:[-9.8,-11.5]},T23:{at:[-9.8,-13.135],rise:-.1},T24:{at:[-9.8,-14.9],turn:Ce},T25:{at:[-8.2,-14.9]},T26:{at:[-6.735,-14.9]},T27:{at:[-5.268,-14.9]},T28:{at:[-3.8,-14.9]},T29:{at:[-2.35,-14.9]},T30:{at:[-.9,-14.5],turn:Vt},T31:{at:[.15,-13.45],turn:Vt},T32:{at:[.5,-12.05],turn:Vt},T33:{at:[.2,-10.62],turn:Vt},T34:{at:[-.78,-9.42]},T35:{at:[-1.87,-8.33],rise:.45},T36:{at:[-3,-7.2]},T37:{at:[-4.435,-7.2],rise:.42},T38:{at:[-6,-7.2],turn:Ce},T39:{at:[-6,-5.43],rise:.48},T40:{at:[-6,-3.785]},T41:{at:[-6,-2.143],rise:-.5},T42:{at:[-3,-5.557]},T43:{at:[-3,-3.914]},T44:{at:[-3,-2.271],rise:.4},T45:{at:[-3,-.5],turn:Ce},T46:{at:[-4.565,-.5]},T47:{at:[-6,-.5]},T48:{at:[-7.06,.56],rise:-.46},T49:{at:[-8.12,1.62],rise:-.39},T50:{at:[-9.18,2.68]},T51:{at:[-10.24,3.74]},T52:{at:[-11.2,4.7]},T53:{at:[-11.9,5.85],turn:Vt},T54:{at:[-11.75,7.2],turn:Vt},T55:{at:[-10.6,7.95],turn:Vt},T56:{at:[-9.15,7.97],turn:Vt},T57:{at:[-7.65,7.87],turn:Vt},T58:{at:[-6.12,7.9],turn:Vt},T59:{at:[-4.58,8.1],turn:Vt},T60:{at:[-3.04,8.3],turn:Vt},T61:{at:[-1.5,8.35],turn:Vt},T62:{at:[.04,8.3]},T63:{at:[1.56,8.3]},T64:{at:[3.2,8.3],turn:Ce},T65:{at:[3.2,6.843]},T66:{at:[3.2,5.515]},T67:{at:[3.2,4.187]},T68:{at:[3.2,2.859]},T69:{at:[3.2,1.4],turn:Ce},T70:{at:[1.5,1.4],turn:Ce},T71:{at:[1.5,3]}},fences:[[["T36","T37","T38","T39","T40","T41","T47"],1],[["T43","T44","T45","T46"],-1],[["T47","T48","T49"],1]],scenery:{r304:[[-14.6,10.2],[-13.7,8.6],[-13.25,6.9],[-12.95,5.3],[-12,4.04],[-11,3.04],[-9.6,1.64],[-8.45,.49],[-7.85,-.9],[-7.75,-2.6],[-7.85,-4.7],[-8.1,-6.8],[-8.15,-9],[-7.5,-12],[-6.35,-14],[-6.02,-15.6],[-6.2,-19.5]],monorail:[[-8.55,-18.36],[-9.6,-18.26],[-10.9,-17.9],[-12.6,-16.9],[-15.2,-14.4],[-16.1,-9.6],[-16,-5.2],[-15.8,-.6],[-15.6,2.6],[-14.95,4.9],[-15.7,6.05],[-17,6.75],[-18.2,6.95],[-19.2,7]],stationWest:[-14.95,4.9],schools:{nishi:[-14.4,-4.25,[.2,-1.3]],tebiro:[-14.6,-7.6,[.2,-1.35]],kamakura:[-15.3,7.6,null],shichiri:[-7.9,5.4,[.1,-1.25]]}}}},vr=ss["kamakura-72-v2"];ss["kamakura-82-v3"]={baseY:vr.baseY,r:vr.r,hills:vr.hills.concat([[-1.7,-11.2,1.7,-1.35]]),tiles:Object.assign({},vr.tiles,{T72:{at:[-12.5,-6.42]},T13:{at:[-12.5,-7.85]},T14:{at:[-12.5,-9.32]},T15:{at:[-12.5,-10.7]},T16:{at:[-12.5,-12.2],turn:Ce},T17:{at:[-11.1,-12.2]},T18:{at:[-11.2,-7.85]},T19:{at:[-9.8,-7.85],turn:Ce},T20:{at:[-9.8,-9.32]},T21:{at:[-9.8,-10.7]},T22:{at:[-9.8,-12.2]},T23:{at:[-9.8,-13.55],rise:-.1},T24:{at:[-9.8,-14.9],turn:Ce},T25:{at:[-8.3,-14.9]},T26:{at:[-6.92,-14.9]},T27:{at:[-5.55,-14.9]},T28:{at:[-4.12,-14.9]},T29:{at:[-2.7,-14.9]},T73:{at:[-1.35,-14.9]},T30:{at:[0,-14.88],turn:Vt},T74:{at:[1.3,-14.5],turn:Vt},T31:{at:[2.12,-13.45],turn:Vt},T32:{at:[2.02,-12.12],turn:Vt},T75:{at:[1.14,-11.12],turn:Vt},T33:{at:[.15,-10.35]},T34:{at:[-.9,-9.3]},T35:{at:[-1.92,-8.28],rise:.45},T36:{at:[-3,-7.2]},T48:{at:[-6.98,.48],rise:-.38},T49:{at:[-7.9,1.4],rise:-.3},T76:{at:[-8.83,2.33],rise:-.17},T50:{at:[-9.76,3.26]},T51:{at:[-10.69,4.19]},T52:{at:[-11.6,5.1]},T77:{at:[-12.33,6.12],turn:Vt},T53:{at:[-12.42,7.35],turn:Vt},T54:{at:[-11.5,8.12],turn:Vt},T55:{at:[-10.3,8.17],turn:Vt},T78:{at:[-9.1,8.05],turn:Vt},T56:{at:[-7.92,7.92],turn:Vt},T57:{at:[-6.74,7.9],turn:Vt},T58:{at:[-5.56,8.05],turn:Vt},T59:{at:[-4.38,8.28],turn:Vt},T79:{at:[-3.2,8.52],turn:Vt},T60:{at:[-2.02,8.7],turn:Vt},T61:{at:[-.84,8.76],turn:Vt},T62:{at:[.4,8.76]},T63:{at:[1.65,8.76]},T64:{at:[3.2,8.76],turn:Ce},T65:{at:[3.2,7.3]},T66:{at:[3.2,6.05]},T80:{at:[3.2,4.8]},T67:{at:[3.2,3.55]},T81:{at:[3.2,2.3]},T68:{at:[3.2,1.05]},T69:{at:[3.2,-.4],turn:Ce},T70:{at:[1.62,-.4],turn:Ce},T71:{at:[1.62,1.3]}}),fences:vr.fences,scenery:Object.assign({},vr.scenery,{r304:[[-15.1,10.2],[-14.3,8.7],[-13.85,7.2],[-13.6,5.9],[-12.85,4.75],[-11.8,3.75],[-9.6,1.64],[-8.45,.49],[-7.85,-.9],[-7.75,-2.6],[-7.85,-4.7],[-8.1,-6.8],[-8.15,-9],[-7.5,-12],[-6.5,-14],[-6.2,-15.6],[-6.25,-19.5]],kamakura:[-.3,1.5],temples:[[4.75,-13.9,-1.45,!0],[3.7,-10.4,-2.3,!1]]})};var Mr=ss["kamakura-82-v3"];ss["kamakura-86-v4"]={baseY:Mr.baseY,r:Mr.r,hills:Mr.hills,tiles:Object.assign({},Mr.tiles,{T72:{at:[-12.5,-6.38]},T13:{at:[-12.5,-7.6]},T14:{at:[-12.5,-8.85]},T15:{at:[-12.5,-10.1]},T16:{at:[-12.5,-11.4],turn:Ce},T17:{at:[-11.1,-11.4]},T18:{at:[-11.2,-7.55]},T19:{at:[-9.8,-7.55],turn:Ce},T20:{at:[-9.8,-8.85]},T21:{at:[-9.8,-10.1]},T22:{at:[-9.8,-11.4]},T82:{at:[-9.8,-12.64]},T23:{at:[-9.8,-13.84],rise:-.1},T24:{at:[-9.8,-15.15],turn:Ce},T25:{at:[-8.35,-15.15]},T26:{at:[-7.02,-15.15]},T27:{at:[-5.69,-15.15]},T28:{at:[-4.36,-15.15]},T29:{at:[-3,-15.15]},T73:{at:[-1.7,-15.15]},T30:{at:[-.4,-15.18],turn:Vt},T74:{at:[.87,-15.2],turn:Vt},T31:{at:[2,-14.72],turn:Vt},T32:{at:[2.72,-13.7],turn:Vt},T83:{at:[2.76,-12.45],turn:Vt},T75:{at:[2.1,-11.32],turn:Vt},T33:{at:[1.08,-10.42]},T34:{at:[.06,-9.62]},T35:{at:[-.96,-8.81],rise:.3},T84:{at:[-1.98,-8],rise:.15},T36:{at:[-3,-7.2]},T77:{at:[-12.45,6.02],turn:Vt},T53:{at:[-12.72,7.2],turn:Vt},T54:{at:[-11.93,8.12],turn:Vt},T55:{at:[-10.777,8.36],turn:Vt},T78:{at:[-9.623,8.2],turn:Vt},T56:{at:[-8.47,7.93],turn:Vt},T85:{at:[-7.317,7.75],turn:Vt},T57:{at:[-6.163,7.77],turn:Vt},T58:{at:[-5.01,8],turn:Vt},T59:{at:[-3.857,8.29],turn:Vt},T79:{at:[-2.703,8.52],turn:Vt},T60:{at:[-1.55,8.68],turn:Vt},T61:{at:[-.397,8.76],turn:Vt},T62:{at:[.757,8.76]},T63:{at:[1.91,8.76]}}),fences:Mr.fences,scenery:Object.assign({},Mr.scenery,{plaza:[-6.25,-16.55],estates:{condo:[-3.5,-16.95,0],"coast-0":[-5.8,6.3,0],"coast-1":[-4,5.18,0],"hill-0":[-4.48,-3.6,1],"hill-1":[-1.48,-5.96,3]},temples:[[5.1,-13.9,-1.45,!0],[4.3,-10.2,-2.3,!1]]})};var is=ss["kamakura-86-v4"],zo=(i,t)=>Object.assign({},is.tiles[i],t);ss["kamakura-110-party-v1"]={baseY:is.baseY,r:is.r,hills:is.hills.concat([[9.6,-10.6,3,3.2],[16.4,-8.4,3,2.8],[14.9,-1.9,1.5,1.7],[9.9,-1.5,1.1,.8],[19.6,1.8,2.2,1.8],[-19,-3,2.6,2.6],[-16.55,4.6,1.5,1.2]]),land:{east:20.5,coast:21.5,edge:37,drop:(i,t)=>i>7||i===4.7&&t===-2.7||i===-17.2||i===-15.3,plaza:{T109:2.25}},tiles:Object.assign({},is.tiles,{T00:{at:[-12.15,1.3]},T01:{at:[-13.95,1.3]},T02:{at:[-15.2,1.3],turn:Ce},T03:{at:[-15.2,.04]},T04:{at:[-15.2,-1.16],rise:.1},T05:{at:[-15.2,-2.4],turn:Ce},T06:{at:[-13.45,-2.4]},T07:{at:[-11.75,-2.4]},T08:{at:[-10.03,-2.4],turn:Ce},T09:{at:[-10.03,-3.7]},T10:{at:[-10.03,-5.05],turn:Ce},T11:{at:[-11.26,-5.05]},T17:zo("T17",{turn:Ce}),T86:{at:[-11.13,-10.12]},T87:{at:[-11.17,-8.83]},T18:zo("T18",{turn:Ce}),T36:zo("T36",{turn:Vt}),T42:{at:[-3,-5.68]},T43:{at:[-3,-4.3]},T44:{at:[-3,-2.92],rise:.42},T45:{at:[-3,-1.53]},T46:{at:[-3.75,-.15],turn:Vt},T88:{at:[-4.5,-1.78]},T89:{at:[-4.48,-3.66]},T90:{at:[-4.46,-5.53]},T37:zo("T37",{turn:Ce,rise:0}),T47:zo("T47",{turn:Vt}),T77:{at:[-12.4,5.9],turn:Vt},T53:{at:[-12.73,6.95],turn:Vt},T54:{at:[-12.18,7.9],turn:Vt},T55:{at:[-11.1,8.15],turn:Vt},T78:{at:[-9.98,8],turn:Vt},T56:{at:[-8.87,7.8]},T85:{at:[-7.75,7.8]},T57:{at:[-6.65,7.8]},T58:{at:[-5.55,7.93],turn:Vt},T59:{at:[-4.45,8.14],turn:Vt},T79:{at:[-3.35,8.2]},T60:{at:[-2.25,8.2]},T61:{at:[-1.15,8.2]},T62:{at:[.45,8.2]},T63:{at:[1.9,8.2]},T64:{at:[3.2,8.2],turn:Ce},T65:{at:[3.2,6.97]},T66:{at:[3.2,5.74]},T80:{at:[3.2,4.51]},T67:{at:[3.2,3.29]},T81:{at:[3.2,2.06]},T68:{at:[3.2,.83]},T69:{at:[3.2,-.4]},T70:{at:[3.2,-1.72]},T71:{at:[3.2,-3.04]},T91:{at:[3.2,-4.45],turn:Ce},T92:{at:[4.62,-4.45]},T93:{at:[5.95,-4.45]},T94:{at:[7.28,-4.45]},T95:{at:[8.61,-4.45],rise:.14},T96:{at:[9.94,-4.45],rise:.16},T97:{at:[11.18,-4.1],turn:Vt,rise:.16},T98:{at:[12.05,-3.05],turn:Vt},T99:{at:[12.35,-1.65],turn:Vt},T100:{at:[12.03,-.35],turn:Vt,rise:-.16},T101:{at:[11.18,.68],turn:Vt,rise:-.16},T102:{at:[10.15,1.52],turn:Vt,rise:-.14},T103:{at:[9.35,2.6],turn:Vt},T104:{at:[9.1,3.92],turn:Vt},T105:{at:[9.5,5.18],turn:Vt},T106:{at:[10.45,6.08],turn:Vt},T107:{at:[11.72,6.42],turn:Vt},T108:{at:[13.05,6.42]},T109:{at:[15.4,6.42]}}),fences:[[["T37","T38","T39","T40","T41","T47"],1],[["T43","T44","T45","T46"],-1],[["T47","T48","T49"],1]],scenery:Object.assign({},is.scenery,{monorail:[[-8.55,-18.36],[-9.6,-18.26],[-10.9,-17.9],[-12.6,-16.9],[-15.4,-14.4],[-16.9,-9.6],[-17.5,-5.2],[-17.6,-1.4],[-17.35,2],[-17.05,4.2],[-17.1,5.5],[-17.5,6.45],[-18.3,6.95],[-19.2,7]],stationWest:[-17.35,2],estates:Object.assign({},is.scenery.estates,{"hill-0":[-4.48,-8.65,0]}),lots:{yama:[-3.6,-5]},temples:is.scenery.temples.concat([[6.35,-7.5,0,!0]]),east:{shrine:[9.35,-6.9],club:[12.1,8.75],marina:15.3}})};var ed=vp(Ku()),Pn=1.02,In=(Pn-.9)/2,tn=.194,gh=.12,xh=tn-gh;function ws(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function a0(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function $u(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=m=>m*m*(3-2*m),a=a0(e,n),c=a0(e+1,n),l=a0(e,n+1),h=a0(e+1,n+1),f=o(s),u=o(r);return a+(c-a)*f+(l-a)*u+(a-c-l+h)*f*u}var Ee=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},xi=(i,t,e)=>i+(t-i)*e,mh=[[-4.6,-4.4,2.2,2.3],[-.2,-3.6,1.8,1.9],[3.8,-12.6,2.6,3.2],[-1.7,-11.2,1.7,2],[2.4,-17.8,2.6,3],[-11.1,-10.9,.9,.7],[-17.6,-12,3,3],[-17.2,-3,2.8,2.6],[-15.3,4.6,1.5,1.2],[-6.2,3.6,2.4,1.6],[-1.6,4.2,1.9,1.7],[-3.5,10.9,1.2,1.3],[4.7,-2.7,2,2.2],[8.4,1.8,3,3.2],[7.6,-6.6,3.4,3.6],[-12.4,-.4,1.6,.35]];function Ie(i){return 10.2+.06*(i+14)+1.25*Math.exp(-Math.pow((i+3.5)/1.3,2))}function E_(i,t,e,n){let s=n?n.east:8.5,r=.32+.22*$u(i*.42+11,t*.42-7)+.1*$u(i*1.1,t*1.1);for(let[a,c,l,h]of mh){if(n&&n.drop(a,c))continue;let f=((i-a)*(i-a)+(t-c)*(t-c))/(l*l);f<9&&(r+=h*Math.exp(-f))}if(e)for(let[a,c,l,h]of e)r+=h*Math.exp(-((i-a)**2+(t-c)**2)/(l*l));t<-18.5&&(r+=(-18.5-t)*.55),i>s&&(r+=(i-s)*.5),i<-18.5&&(r+=(-18.5-i)*.45);let o=t-Ie(i);return o>0?.06-Math.min(o,6)*.32:.06+(r-.06)*Ee(0,-1.8,o)}var l0=i=>({x:-i.z,z:i.x}),Bo=.7,w_=.12,A_=.5,ju=Pn/2;function R_(i,t,e,n){let s=t.x*e.z-t.z*e.x>0?1:-1,r=l0(t),o=l0(e),a=f=>{let u=s*f;return Math.max(.05,u>0?xi(n,w_,Math.min(1.2,u/ju)):xi(n,A_,-u/ju))},c=Bo-n+n*Math.PI/4,l=(f,u)=>{let m=f>1,d=m?2-f:f,x=a(u),p=s*u+x,g=Bo-p,y=d*(g+x*Math.PI/4),S=m?{x:-e.x,z:-e.z}:t,_=m?o:r;if(y<=g)return{x:i.x-S.x*(Bo-y)+_.x*u,z:i.z-S.z*(Bo-y)+_.z*u};let M=(y-g)/x,v=i.x-S.x*p+_.x*(u+s*x),b=i.z-S.z*p+_.z*(u+s*x);return{x:v+x*(-s*_.x*Math.cos(M)+S.x*Math.sin(M)),z:b+x*(-s*_.z*Math.cos(M)+S.z*Math.sin(M))}};return{V:i,r:n,half:c,at:l,dir:f=>{let u=f>1?2-f:f,m=Math.max(0,(u*c-(Bo-n))/n),d=f>1?Math.PI/2-m:m;return{x:t.x*Math.cos(d)+e.x*Math.sin(d),z:t.z*Math.cos(d)+e.z*Math.sin(d)}},side:s,mid:l(1,0),inward:{x:(e.x-t.x)*Math.SQRT1_2,z:(e.z-t.z)*Math.SQRT1_2}}}function C_(i,t,e,n){let s=Math.hypot(t.x-i.x,t.z-i.z),r=s*.95,o=64,a=m=>{let d=m*m,x=d*m,p=2*x-3*d+1,g=x-2*d+m,y=-2*x+3*d,S=x-d;return{x:p*i.x+g*r*e.x+y*t.x+S*r*n.x,z:p*i.z+g*r*e.z+y*t.z+S*r*n.z}},c=[0],l=a(0);for(let m=1;m<=o;m++){let d=a(m/o);c.push(c[m-1]+Math.hypot(d.x-l.x,d.z-l.z)),l=d}let h=c[o],f=m=>{let d=Math.max(0,Math.min(1,m))*h,x=0,p=o;for(;p-x>1;){let g=x+p>>1;c[g]<d?x=g:p=g}return(x+(d-c[x])/(c[p]-c[x]||1))/o},u=m=>{let d=a(Math.max(0,m-.002)),x=a(Math.min(1,m+.002)),p=x.x-d.x,g=x.z-d.z,y=Math.hypot(p,g)||1;return{x:p/y,z:g/y}};return{arc:h,uOf:f,at:(m,d)=>{let x=f(m),p=a(x);if(!d)return p;let g=l0(u(x));return{x:p.x+g.x*d,z:p.z+g.z*d}},dir:m=>u(f(m))}}function I_(i,t,e){let n=new Map(i.map(o=>[o.id,e.get(o.id).length])),s=i.filter(o=>!n.get(o.id)),r=[];for(;s.length;){let o=s.shift();r.push(o);for(let a of o.next)n.set(a,n.get(a)-1),n.get(a)||s.push(t.get(a))}return r}function h0(i){let t=ss[i.boardId]||null,e=t&&t.land||null,n=(U,z)=>E_(U,z,t&&t.hills,e),s=t&&t.scenery||{},r=Object.assign({},N_,s,s.r304?{r304:Ho(s.r304)}:null),o=D_(r,e?[td[0],e.coast]:td),a=new Map(i.tiles.map(U=>[U.id,[]]));for(let U of i.tiles)for(let z of U.next)a.get(z).push(U.id);let c=new Map,l=i.tiles;if(t){let U=V=>{let[et,j]=t.tiles[V].at;return{x:et,z:j}},z=(V,et)=>{let j=et.x-V.x,Z=et.z-V.z,ft=Math.hypot(j,Z)||1;return{x:j/ft,z:Z/ft}},W=V=>Math.abs(V.x)<.05?{x:0,z:Math.sign(V.z)}:Math.abs(V.z)<.05?{x:Math.sign(V.x),z:0}:V;for(let V of i.tiles)t.tiles[V.id].turn==="corner"&&c.set(V.id,R_(U(V.id),W(z(U(a.get(V.id)[0]),U(V.id))),W(z(U(V.id),U(V.next[0]))),t.r));l=i.tiles.map(V=>{let et=c.get(V.id),j=et?et.mid:U(V.id);return Object.assign({},V,{anchor:{x:j.x,z:j.z}})})}let h=new Map(l.map(U=>[U.id,U])),f=U=>h.get(U).anchor,u=U=>c.has(U)?c.get(U).V:f(U),m=new Map;for(let U of l){let z=u(U.id),W=(ct,vt)=>{let St=0,st=0;for(let bt of ct){let yt=u(bt),Pt=(yt.x-z.x)*vt,Rt=(yt.z-z.z)*vt,$t=t&&Math.hypot(Pt,Rt)||1;St+=Pt/$t/ct.length,st+=Rt/$t/ct.length}return{x:St,z:st}},V=W(U.next,1),et=W(a.get(U.id),-1);if(t&&!t.tiles[U.id].turn&&U.next.length===1&&a.get(U.id).length===1){let ct=t.tiles[a.get(U.id)[0]].turn==="curve",vt=t.tiles[U.next[0]].turn==="curve";vt&&!ct?V=et:ct&&!vt&&(et=V)}let j=V.x+et.x,Z=V.z+et.z,ft=Math.hypot(j,Z)||1;m.set(U.id,{x:j/ft,z:Z/ft})}let d=[],x=new Map;for(let U of l)for(let z of U.next){let W=c.get(U.id),V=c.get(z),et=U.anchor,j=f(z),Z;if(!t||t.tiles[U.id].turn==="curve"||t.tiles[z].turn==="curve")Z=C_(et,j,m.get(U.id),m.get(z));else{let ct=W?W.at(2,0):u(U.id),vt=V?V.at(0,0):u(z),St=Math.hypot(vt.x-ct.x,vt.z-ct.z),st=St>1e-6?{x:(vt.x-ct.x)/St,z:(vt.z-ct.z)/St}:W.dir(2),bt=l0(st),yt=W?W.half:0,Pt=V?V.half:0,Rt=yt+St+Pt;Z={arc:Rt,uOf:$t=>$t,at:($t,kt=0)=>{let ne=$t*Rt;if(ne<yt)return W.at(1+ne/yt,kt);if(ne>yt+St&&Pt)return V.at((ne-yt-St)/Pt,kt);let he=ne-yt;return{x:ct.x+st.x*he+bt.x*kt,z:ct.z+st.z*he+bt.z*kt}},dir:$t=>{let kt=$t*Rt;return kt<yt?W.dir(1+kt/yt):kt>yt+St&&Pt?V.dir((kt-yt-St)/Pt):st}}}let ft={from:U.id,to:z,len:Math.hypot(j.x-et.x,j.z-et.z),arc:Z.arc,plan:Z};d.push(ft),x.set(U.id+">"+z,ft)}let p=new Map,g=new Map;if(t){let U=W=>{let V=a.get(W).map(j=>x.get(j+">"+W).arc/2),et=h.get(W).next.map(j=>x.get(W+">"+j).arc/2);return[V[0]||0,et[0]||0]},z=new Map([[l[0].id,t.baseY]]);for(let W of I_(l,h,a)){let V=z.get(W.id),et=t.tiles[W.id].rise||0,[j,Z]=U(W.id);g.set(W.id,et/(j+Z||1)),p.set(W.id,V+et*j/(j+Z||1));for(let ft of W.next)z.set(ft,V+et)}}else{for(let U of l){let{x:z,z:W}=U.anchor,V=n(z,W)*2,et=2;for(let j=0;j<8;j++){let Z=j/8*Math.PI*2;V+=n(z+Math.cos(Z)*.9,W+Math.sin(Z)*.9),et+=1}p.set(U.id,Math.max(.18,V/et))}for(let U=0;U<2;U++){let z=new Map;for(let W of l){let V=W.next.concat(a.get(W.id)),et=p.get(W.id)*2;for(let j of V)et+=p.get(j);z.set(W.id,et/(2+V.length))}for(let[W,V]of z)p.set(W,V)}for(let U of l)g.set(U.id,0)}let y=.12;for(let U of d){let{plan:z,arc:W}=U,V=p.get(U.from),et=p.get(U.to),j=g.get(U.from),Z=g.get(U.to),ft=t?ct=>{let vt=ct*W,St=vt-W/2,st=St<=-y?0:St>=y?St:(St+y)**2/(4*y);return V+j*vt+(Z-j)*st}:ct=>xi(V,et,Ee(0,1,z.uOf(ct)));U.atF=(ct,vt)=>{let St=Math.max(0,Math.min(1,ct)),st=z.at(St,vt);return st.y=ft(St),st},U.dirF=ct=>z.dir(Math.max(0,Math.min(1,ct))),U.gradF=ct=>{let vt=Math.max(0,ct-.02),St=Math.min(1,ct+.02);return(ft(St)-ft(vt))/((St-vt)*W||1)},U.uOf=z.uOf,U.at=U.atF,U.dir=U.dirF}let S=[];for(let U of d){let z=Math.max(8,Math.ceil(U.len/.12));for(let W=0;W<=z;W++){let V=U.at(W/z);S.push(V)}}for(let[U,z]of c)S.push({x:z.V.x,y:p.get(U),z:z.V.z});let _=1,M=new Map,v=(U,z)=>U*10007+z;for(let U of S){let z=v(Math.floor(U.x/_),Math.floor(U.z/_));M.has(z)||M.set(z,[]),M.get(z).push(U)}function b(U,z,W=3){let V=Math.floor(U/_),et=Math.floor(z/_),j=1/0,Z=0;for(let ft=-W;ft<=W;ft++)for(let ct=-W;ct<=W;ct++){let vt=M.get(v(V+ft,et+ct));if(vt)for(let St of vt){let st=(St.x-U)*(St.x-U)+(St.z-z)*(St.z-z);st<j&&(j=st,Z=St.y)}}return{d:Math.sqrt(j),y:Z}}function T(U,z){let W=Math.floor(U/_),V=Math.floor(z/_),et=0,j=0;for(let Z=-3;Z<=3;Z++)for(let ft=-3;ft<=3;ft++){let ct=M.get(v(W+Z,V+ft));if(ct)for(let vt of ct){let St=(vt.x-U)**2+(vt.z-z)**2+.01,st=1/(St*St*St);et+=vt.y*st,j+=st}}return et/j}function A(U,z){let W=n(U,z),V=b(U,z);return V.d===1/0?W:(t&&V.d>.75+In&&V.d<2.1&&(V.y=xi(V.y,T(U,z),Ee(.75+In,1+In,V.d))),xi(V.y-.02,W,Ee((t?.82:.62)+In,2.1,V.d)))}let E=new Map;o.beds.forEach((U,z)=>{let W=Qe(U.pts,.15),V=(Z,ft)=>Z.map((ct,vt)=>{let St=0;for(let st=-ft;st<=ft;st++)St+=Z[Math.max(0,Math.min(Z.length-1,vt+st))];return St/(ft*2+1)}),et=W.map(Z=>{let ft=0;for(let ct of[-.5,-.25,0,.25,.5])ft+=A(Z.x-Z.dz*ct,Z.z+Z.dx*ct);return ft/5});if(U.cap){let Z=U.cap*.15;for(let ft=1;ft<et.length;ft++)et[ft]=Math.min(et[ft],et[ft-1]+Z);for(let ft=et.length-2;ft>=0;ft--)et[ft]=Math.min(et[ft],et[ft+1]+Z)}let j=V(V(et,6),U.soft||1);U.line=W.map((Z,ft)=>({x:Z.x,z:Z.z,dx:Z.dx,dz:Z.dz,y:Math.max(U.min||.07,j[ft]),line:z,flat:U.flat||.5}));for(let Z of U.line){let ft=v(Math.floor(Z.x/_),Math.floor(Z.z/_));E.has(ft)||E.set(ft,[]),E.get(ft).push(Z)}});for(let U of o.tunnels){let z=o.beds[U.bed].line;U.y=z[U.end?z.length-1:0].y}function I(U,z){let W=Math.floor(U/_),V=Math.floor(z/_),et=new Map;for(let ct=-2;ct<=2;ct++)for(let vt=-2;vt<=2;vt++){let St=E.get(v(W+ct,V+vt));if(St)for(let st of St){let bt=Math.max(0,Math.hypot(st.x-U,st.z-z)-st.flat+.5),yt=et.get(st.line);(!yt||bt<yt.d)&&et.set(st.line,{d:bt,y:st.y})}}let j=1/0,Z=0,ft=0;for(let ct of et.values()){let vt=1/(ct.d**4+.004);j=Math.min(j,ct.d),Z+=ct.y*vt,ft+=vt}return{d:j,y:ft?Z/ft:0}}let C=(U,z,W)=>({u:(z-U.x)*U.dx+(W-U.z)*U.dz,a:Math.abs((W-U.z)*U.dx-(z-U.x)*U.dz)});function O(U,z,W){for(let V of o.tunnels){let{u:et,a:j}=C(V,z,W),Z=Math.max(0,j-V.w/2);if(et<.3||et>V.len||Z>2.4)continue;let ft=Ee(.34,.62,et-.6*Z)*(1-Ee(.25,2.4,Z))*(1-Ee(V.len*.5,V.len,et))*Ee(.75+In,1.5,b(z,W).d);U=Math.max(U,xi(U,V.y+V.h+.3+.55*Ee(.5,2.4,et),ft))}return U}let N=[],H=[];if(t){for(let U of l)if(U.visualScale){let z=Math.max(Pn/2*U.visualScale+.14,e&&e.plaza[U.id]||0),W=[];for(let V of d)if(V.from!==U.id&&V.to!==U.id)for(let et=0;et<=24;et++){let j=V.plan.at(et/24,0);Math.hypot(j.x-U.anchor.x,j.z-U.anchor.z)<z+1.3&&W.push(j)}for(let[V,et]of c)for(let j of[0,.2]){let Z={x:et.V.x-et.inward.x*j,z:et.V.z-et.inward.z*j};V!==U.id&&Math.hypot(Z.x-U.anchor.x,Z.z-U.anchor.z)<z+1.3&&W.push(Z)}for(let V of o.roads.map(et=>et.pts).concat(o.rails))for(let et of Qe(V,.15))Math.hypot(et.x-U.anchor.x,et.z-U.anchor.z)<z+1.3&&W.push(et);H.push({x:U.anchor.x,z:U.anchor.z,r:z,near:W,y:p.get(U.id)-.02})}}function J(U,z){let W=K(U,z);for(let V of H){let et=Math.hypot(U-V.x,z-V.z);if(et>V.r+.6)continue;let j=9;for(let Z of V.near)j=Math.min(j,Math.hypot(Z.x-U,Z.z-z));return xi(W,V.y,(1-Ee(V.r+.2,V.r+.6,et))*Ee(.54,.68,j))}return W}function K(U,z){let W=z-Ie(U),V=W>-.15&&W<1.2?Math.max(at(U,z),.13-.27*Math.max(0,W)):at(U,z),et=null,j=.45;for(let Z of N){let ft=Z.hx?Math.max(Math.abs(U-Z.x)-Z.hx,Math.abs(z-Z.z)-Z.hz):Math.max(Math.abs(U-Z.x),Math.abs(z-Z.z))-Z.half;ft<j&&(j=ft,et=Z)}return et?xi(V,xi(et.y,V,Ee(.12,.45,j)),Ee((t?.68:.58)+In,(t?.82:.72)+In,b(U,z,1).d)):V}function at(U,z){let W=A(U,z),V=I(U,z);if(!(V.d<1.5))return O(W,U,z);let et=b(U,z),j=1-Ee(.55+In,.8+In,et.d),Z=Math.max(Ee(.5,1.5,V.d),j);for(let ft of o.tunnels){let{u:ct,a:vt}=C(ft,U,z);ct>.34&&ct<ft.len&&vt<ft.w/2+2&&(Z=Math.max(Z,Ee(.34,.7,ct)))}return O(xi(V.y-.01,W,Z),U,z)}function nt(U,z){let W=null,V=1/0;for(let et of l){let j=(et.anchor.x-U)**2+(et.anchor.z-z)**2;j<V&&(V=j,W=et)}return{tile:W,d:Math.sqrt(V)}}let lt=l.map(U=>U.anchor.x),ot=l.map(U=>U.anchor.z),dt={minX:Math.min(...lt),maxX:Math.max(...lt),minZ:Math.min(...ot),maxZ:Math.max(...ot)};return e&&(dt.maxX+=1),{def:i,tiles:l,byId:h,prev:a,tileY:p,slope:g,tangent:m,corners:c,street:!!t,scenery:r,net:o,fences:t&&t.fences||[],hills:t?mh.filter(U=>!e||!e.drop(U[0],U[1])).concat(t.hills):mh,land:e,edges:d,edgeMap:x,samples:S,nearestPath:b,height:J,nearestTile:nt,bounds:dt,flats:N,edge:(U,z)=>x.get(U+">"+z)||null,tilePos:U=>{let z=h.get(U);return{x:z.anchor.x,y:p.get(U),z:z.anchor.z}}}}function Ho(i,t=8){let e=[];for(let n=0;n<i.length-1;n++){let s=i[Math.max(0,n-1)],r=i[n],o=i[n+1],a=i[Math.min(i.length-1,n+2)];for(let c=0;c<t;c++){let l=c/t,h=f=>.5*(2*r[f]+(o[f]-s[f])*l+(2*s[f]-5*r[f]+4*o[f]-a[f])*l*l+(3*r[f]-s[f]-3*o[f]+a[f])*l*l*l);e.push([h(0),h(1)])}}return e.push(i[i.length-1]),e}var Qu={r304:Ho([[-14.8,10.2],[-14.2,6.9],[-12.6,3.05],[-10.95,.1],[-8.6,-1.7],[-8.15,-4.5],[-8.9,-7.1],[-8.2,-9],[-7.5,-12],[-6.35,-14.3],[-6.2,-19.5]]),wakamiya:[[4.95,Ie(4.95)-.62],[4.95,-.1]]},P_=[[-8.55,-18.36],[-9.6,-18.26],[-10.9,-17.9],[-12.6,-16.9],[-15.2,-14.4],[-16.2,-9.6],[-15.9,-5.2],[-15.6,-.6],[-14.4,2.4],[-14.3,5],[-15.7,6.05],[-17,6.75],[-18.2,6.95],[-19.2,7]],N_={r304:Qu.r304,wakamiya:Qu.wakamiya,monorail:P_,stationWest:[-14.3,5],kamakura:[-.3,3.2],temples:[[1.9,-14.9,.4,!0],[2.6,-10.2,-.3,!1]],schools:{nishi:[-14.3,-4.3,[.3,1.25]],tebiro:[-14.6,-7.6,[.2,-1.35]],kamakura:[-14.7,7,null],shichiri:[-8.4,5.2,[.1,-1.25]]}};function nd(i,t=-19.2,e=9.6,n=.3){let s=[];for(let r=t;r<=e;r+=n)s.push([r,Ie(r)-i]);return s}var td=[-19.2,9.6],dh=.62,ph=1.32,L_=.95;function D_(i,t){let[e,n]=t,s=(g,y=e,S=n)=>{let _=Math.ceil((S-y)/.3),M=[];for(let v=0;v<=_;v++){let b=y+(S-y)*v/_;M.push([b,Ie(b)-g])}return M},r=(g,y)=>g.reduce((S,_)=>Math.abs(_[1]-y)<Math.abs(S[1]-y)?_:S),o=i.r304[0][0],a=i.plaza||[-6.25,-16.35];i.r304=[[o,Ie(o)-dh]].concat(i.r304.filter(g=>g[1]<Ie(g[0])-dh-.3&&g[1]>a[1]+.3),[a]);let c=Ho([r(i.r304,-11.2),[-6.3,-10.95],[-4.75,-10.7],[-3.95,-11.3],[-3.95,-12.5],[-4.7,-13.15],[-5.9,-13.2],r(i.r304,-13.2)]),l=s(dh),h=s(ph),f=Ho([[-16.6,-19.8],[-14.2,-19.45],[-10.5,-19.38],[-6.6,-19.38],[-2.4,-19.34],[.4,-19.3]]),u=Ho([[-.86,-2.3],[-1.02,-1],[-1.1,.3],[-1.1,2.2],[-1.1,4],[-1.1,5.6],[-1.2,7.2],[-1.62,8.75],[-2.4,9.85],[-3.35,Ie(-3.35)-ph-.12],[-4.1,Ie(-4.1)-ph]]),m=[{pts:i.r304,flat:.66},{pts:[i.wakamiya[0],[4.95,-.9]],flat:.62},{pts:c,flat:.62},{pts:s(L_),flat:.86,min:.2,soft:9},{pts:f,soft:6,flat:.62,cap:.14},{pts:u,soft:5,flat:.62,cap:.16}],d=(g,y,S)=>{let _=m[g].pts,M=y?_[_.length-1]:_[0],v=y?_[_.length-2]:_[1],b=Math.hypot(M[0]-v[0],M[1]-v[1]);return Object.assign({bed:g,end:y,x:M[0],z:M[1],dx:(M[0]-v[0])/b,dz:(M[1]-v[1])/b,holes:[[M,.25]]},S)},x=g=>[[g?l[l.length-1]:l[0],.36],[g?h[h.length-1]:h[0],.23]],p=[d(3,0,{w:1.86,h:.86,len:6,holes:x(0)}),d(3,1,{w:1.86,h:.86,len:6,holes:x(1)}),d(4,0,{w:1,h:.78,len:4}),d(4,1,{w:1,h:.78,len:4}),d(5,0,{w:.95,h:.74,len:3})];return{roads:[{pts:i.r304,w:.56,cut:[.75,.9]},{pts:i.wakamiya,w:.6,cut:[.75,0]},{pts:l,w:.62,cut:[0,0]},{pts:c,w:.46,cut:[.6,.6]}],rails:[h,f,u],coast:l,coastRail:h,main:f,kama:u,loop:c,plaza:a,beds:m,tunnels:p,coastX:t}}function Qe(i,t){let e=[],n=0;for(let o=0;o<i.length-1;o++){let[a,c]=i[o],[l,h]=i[o+1],f=Math.hypot(l-a,h-c);f<1e-6||(e.push({x0:a,z0:c,dx:(l-a)/f,dz:(h-c)/f,l:f,start:n}),n+=f)}let s=[],r=0;for(let o=0;o<=n+1e-6;o+=t){for(;r<e.length-1&&o>e[r].start+e[r].l;)r++;let a=e[r],c=Math.min(a.l,o-a.start);s.push({x:a.x0+a.dx*c,z:a.z0+a.dz*c,dx:a.dx,dz:a.dz,s:o})}return s}var Fi={start:{fill:"#ffe489",ink:"#2c2a10",border:"#245d40"},goal:{fill:"#ffe489",ink:"#2c2a10",border:"#c23b26"},moneyPlus:{fill:"#f3bd35",ink:"#3a2a04"},moneyMinus:{fill:"#ee735a",ink:"#3a0c04",pill:"#7f1a0e"},pay:{fill:"#58bd80",ink:"#062d19",pill:"#0b4a2a"},job:{fill:"#64aee2",ink:"#05263f"},training:{fill:"#8cc7ec",ink:"#05263f"},card:{fill:"#f08fb0",ink:"#470d25"},talk:{fill:"#c3d0da",ink:"#1f2e3b"},chance:{fill:"#bda2ea",ink:"#2a1056"},fork:{fill:"#fff3c4",ink:"#173d26",border:"#1f6b3a"},house:{fill:"#d0a06a",ink:"#331d07",border:"#7a4a1c"},maintenance:{fill:"#dcb48a",ink:"#3a2109"},treasure:{fill:"#f09a2e",ink:"#3b1d00",border:"#8a4b06"},insurance:{fill:"#23827f",ink:"#ffffff",pill:"#0c3f3e"},accident:{fill:"#f08e74",ink:"#3a0c04",pill:"#7f1a0e"},stock:{fill:"#41609f",ink:"#ffffff",pill:"#1a2f5c"},family:{fill:"#ffe3d3",ink:"#5a1a2b",rim:"#e2738b",pill:"#b03a57"},allowance:{fill:"#58bd80",ink:"#062d19",pill:"#0b4a2a"},duel:{fill:"#bda2ea",ink:"#2a1056",pill:"#4a2391"},group:{fill:"#64aee2",ink:"#05263f",pill:"#0d4470"},toast:{fill:"#c3d0da",ink:"#1f2e3b",pill:"#3b4650"},groupToast:{fill:"#8cc7ec",ink:"#05263f",rim:"#0d4470",pill:"#0d4470"},settle:{fill:"#fff3c4",ink:"#173d26",border:"#1f6b3a",pill:"#1f6b3a"},villa:{fill:"#d0a06a",ink:"#331d07",border:"#7a4a1c"},gift:{fill:"#ffe3d3",ink:"#5a1a2b",rim:"#e2738b",pill:"#14693a"}};function Sr(i){return i.type==="money"?i.delta>=0?"moneyPlus":"moneyMinus":i.type}var U_={meet:"handshake",love:"heart",marry:"ring",kids:"family"},F_={meet:"\u51FA\u4F1A\u3044",love:"\u604B\u611B",marry:"\u7D50\u5A5A",kids:"\u5BB6\u65CF"},id=i=>(i.type==="settle"?{job:"job",marry:"ring"}[i.step]||"receipt":i.type==="family"?U_[i.step]:O_[i.type])||"star",O_={allowance:"envelope",duel:"versus",group:"users",toast:"cheers",groupToast:"party",settle:"receipt",villa:"villa",gift:"family",start:"station",goal:"flag",money:"coin",talk:"talk",pay:"pay",chance:"dice",job:"job",fork:"fork",house:"house",training:"study",maintenance:"wrench",card:"card",treasure:"chest",insurance:"shield",accident:"alert",stock:"stock",family:"family"},c0={fmt:i=>i+"\u4E07",signed:i=>(i>0?"+":"\u2212")+Math.abs(i)+"\u4E07"},f0=i=>i&&i.currency==="USD"?ed.default.usd:c0;function sd(i,t=c0){switch(i.type){case"money":return t.signed(i.delta);case"pay":return"\u7D66\u6599";case"chance":return t===c0?"+"+i.win+"\uFF0F\u2212"+Math.abs(i.lose):t.signed(i.win)+" / "+t.signed(-Math.abs(i.lose));case"training":return i.salaryBonus?t.signed(-i.cost)+" \u7D66\u6599+"+(t===c0?i.salaryBonus:t.fmt(i.salaryBonus)):"\u7814\u4FEE";case"maintenance":return"\u7DAD\u6301\u8CBB";case"card":return"\u30AB\u30FC\u30C9";case"talk":return"\u30C8\u30FC\u30AF";case"house":if(i.timing==="pass")return"\u81EA\u5B85";case"job":case"fork":return"STOP";case"goal":return"GOAL";case"start":return"START";case"treasure":return"\u304A\u5B9D";case"insurance":return"\u4FDD\u967A";case"accident":return"\u5099\u3048\u78BA\u8A8D";case"stock":return"\u682A\u53D6\u5F15";case"family":return F_[i.step];case"allowance":return"\u51FA\u76EE\xD7"+t.fmt(2e3);case"duel":return"\u5BFE\u6226";case"group":return"\u5168\u54E1\u53C2\u52A0";case"toast":return"\u4E7E\u676F";case"groupToast":return i.game?"\u5168\u54E1\u30FB\u4E7E\u676F":"\u5168\u54E1\u3067\u4E7E\u676F";case"settle":return i.stop?"STOP":"\u6C7A\u7B97";case"villa":return"\u5225\u8358";case"gift":return"\u795D\u3044\u91D1"}return""}var _h={west:"#1f8a80",tebiro:"#3b73b0",ofuna:"#7660ad",kitakamakura:"#a8693f",yama:"#4d8f4f",coastwest:"#c4664a",shichiri:"#25809a",central:"#946238",zushi:"#2f7fb5"},yh={west:"#8cc35a",tebiro:"#74b552",ofuna:"#7fb257",kitakamakura:"#a7ad57",yama:"#86c05a",coastwest:"#80b955",shichiri:"#86bc58",central:"#a3ab5a",zushi:"#86c062"};var En=i=>new Wt(i),z_=En("#9c7a3c"),B_=En("#6da055"),H_=En("#f0dfae"),G_=En("#d8c48a"),V_=En("#c9c6bb"),d0={x0:-30,x1:20,z0:-32,z1:26};function od(i,t={}){let{x0:e,z0:n,z1:s}=d0,r=i.land?i.land.edge:d0.x1,o=t.step||.3,a=Math.ceil((r-e)/o),c=[];for(let U=n;U<s+.01;)c.push(U),U+=U>7.8&&U<12?o/2:o;let l=c.length-1,h=a+1,f=(U,z)=>(Ie(U)-10.2)*Math.exp(-(((z-10.2)/2.8)**2)),u=Object.keys(yh),m=Object.fromEntries(u.map(U=>[U,En(yh[U])])),d=t.urban||[],x=new Wt,p=En("#86b85c"),g=(U,z)=>{let W=0,V=0,et=0,j=0,Z=0,ft=0;for(let ct of i.tiles){let vt=(ct.anchor.x-U)**2+(ct.anchor.z-z)**2;if(vt>80)continue;let St=Math.exp(-vt/9),st=Math.exp(-vt/12),bt=m[ct.zone];W+=bt.r*St,V+=bt.g*St,et+=bt.b*St,j+=St,ft+=st,(ct.zone==="kitakamakura"||ct.zone==="central")&&(Z+=st)}return j<.001?x.copy(p):(x.setRGB(W/j,V/j,et/j),j<.6&&x.lerp(p,1-j/.6)),ft>.001?Z/ft:0},y=new Float32Array(h*(l+1)*3),S=new Float32Array(y.length),_=[];for(let U=0;U<=l;U++)for(let z=0;z<=a;z++){let W=(U*h+z)*3,V=e+z*o,et=c[U]+f(V,c[U]);y[W]=V,y[W+1]=i.height(V,et),y[W+2]=et}if(i.land){let U=new Set;for(let z of i.net.roads)for(let W of Qe(z.pts,.1))for(let V=Math.floor((W.x-.5-e)/o),et=Math.ceil((W.x+.5-e)/o);V<=et;V++)for(let j=0;j<=l;j++){if(V<0||V>a||Math.abs(c[j]-W.z)>2)continue;let Z=(j*h+V)*3;Math.hypot(y[Z]-W.x,y[Z+2]-W.z)<z.w/2+.04&&U.add(Z)}for(let z of U)y[z+1]-=.03}for(let U=0;U<l;U++)for(let z=0;z<a;z++){let W=U*h+z,V=W+1,et=W+h,j=et+1;_.push(W,et,V,V,et,j)}let M=new xe;M.setAttribute("position",new Le(y,3)),M.setIndex(_),M.computeVertexNormals();let v=M.attributes.normal,b=new Wt,T=new Wt,A=new Wt,E=En("#e6d6a4"),I=En("#4f9fae"),C=En("#f6e9c4"),O=En("#6f9e4a"),N=En("#a7cf78"),H=En("#c3ab84"),J=En("#8d7b62"),K=En("#8a8f55");for(let U=0;U<=l;U++)for(let z=0;z<=a;z++){let W=(U*h+z)*3,V=y[W],et=y[W+1],j=y[W+2],Z=v.getY(W/3),ft=j-Ie(V),ct=rd(V*.9,j*.9),vt=rd(V*3.1+7,j*3.1-3),St=g(V,j);b.copy(x).lerp(O,ct*.35).offsetHSL(0,-.03,(vt-.5)*.045),T.copy(B_).lerp(z_,St*.24),b.lerp(T,Ee(.9,2.4,et)*.8),Z<.86&&b.lerp(K,Ee(.86,.6,Z)*.3);for(let bt of d){let yt=Math.hypot(V-bt[0],j-bt[1]);yt<bt[2]&&b.lerp(V_,Ee(bt[2],bt[2]*.55,yt)*.8)}let st=ft<-1?i.nearestPath(V,j,1).d:9;if(st<1&&b.lerp(N,Ee(1,.6,st)*.35),ft>-1.7){let bt=Ee(-1.15,-.85,ft+(vt-.5)*.25),yt=Ee(.34,.62,et)*Ee(.95,.72,Z);A.copy(H_).lerp(C,vt*.6),A.lerp(G_,Ee(.14,.44,ft+(ct-.5)*.08)*.75),ft>.44&&A.lerp(E,.5).lerp(I,Ee(.55,3.2,ft)),b.lerp(A,bt*(1-Ee(.4,.62,et))),yt>0&&(A.copy(H).lerp(J,.5+.5*Math.sin(et*26+ct*3)),b.lerp(A,yt*Ee(-1.5,-.9,ft)))}S[W]=b.r,S[W+1]=b.g,S[W+2]=b.b}let at=new Ne({vertexColors:!0,roughness:.95,metalness:0});at.onBeforeCompile=U=>{U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vLand;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLand = position.xz;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vLand;`+ad).replace("#include <color_fragment>",`#include <color_fragment>
      float lw = max(fwidth(vLand.x), fwidth(vLand.y)), g1 = kNoise(vLand * 5.0), g2 = kNoise(vLand * vec2(17.0, 21.0) + 5.0);
      diffuseColor.rgb *= 1.0 + (g1 - 0.5) * 0.1 * (1.0 - smoothstep(0.03, 0.12, lw)) + (g2 - 0.5) * 0.11 * (1.0 - smoothstep(0.008, 0.03, lw));`)};let nt=M.attributes.position,lt=new Le(S,3),ot=new Pe,dt=28;ot.name="terrain";for(let U=0;U<l;U+=dt)for(let z=0;z<a;z+=dt){let W=[],V=new Rn,et=new G;for(let ft=U;ft<Math.min(l,U+dt);ft++)for(let ct=z;ct<Math.min(a,z+dt);ct++){let vt=(ft*a+ct)*6;for(let St=0;St<6;St++)W.push(_[vt+St]);V.expandByPoint(et.fromArray(y,_[vt]*3)),V.expandByPoint(et.fromArray(y,_[vt+5]*3))}let j=new xe;j.setAttribute("position",nt),j.setAttribute("normal",v),j.setAttribute("color",lt),j.setIndex(W),j.boundingSphere=V.getBoundingSphere(new fi);let Z=new te(j,at);Z.receiveShadow=!0,ot.add(Z)}return ot.userData.shade=U=>{let z=new Float32Array(h*(l+1)).fill(1);for(let[W,V,et,j]of U){let Z=et+.34,ft=V-f(W,V),ct=Math.max(0,Math.floor((W-Z-e)/o)),vt=Math.min(a,Math.ceil((W+Z-e)/o)),St=c.findIndex(st=>st>ft-Z-.6);if(!(St<0))for(let st=Math.max(0,St-1);st<=l&&c[st]<ft+Z+.6;st++)for(let bt=ct;bt<=vt;bt++){let yt=st*h+bt,Pt=Math.hypot(y[yt*3]-W,y[yt*3+2]-V);Pt<Z&&(z[yt]=Math.min(z[yt],1-j*(1-Ee(et*.55,Z,Pt))))}}for(let W=0;W<z.length;W++)if(z[W]<1){let V=z[W];S[W*3]*=V,S[W*3+1]*=V*.4+.6*Math.sqrt(V),S[W*3+2]*=V}lt.needsUpdate=!0},ot}var ad=`
float kHash(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.13); }
float kNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(kHash(i), kHash(i + vec2(1.0, 0.0)), f.x), mix(kHash(i + vec2(0.0, 1.0)), kHash(i + vec2(1.0, 1.0)), f.x), f.y); }`;function u0(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function rd(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),c=u0(e,n),l=u0(e+1,n),h=u0(e,n+1),f=u0(e+1,n+1);return c+(l-c)*o+(h-c)*a+(c-l-h+f)*o*a}var k_=.48;function cd(i){let{x0:t}=d0,e=i.land?i.land.edge:d0.x1,n=e-t+40,s=34,r=new ti(n,s,120,60).rotateX(-Math.PI/2),o=r.attributes.position;r.translate((t+e)/2,0,s/2);for(let h=0;h<o.count;h++){let f=o.getX(h),u=o.getZ(h)/s,m=-.5+(s+.5)*u*u;o.setZ(h,Ie(Math.max(t-4,Math.min(e+4,f)))+m)}let a=new Ne({color:16777215,transparent:!0,roughness:.4,metalness:0,depthWrite:!1}),c={value:0};a.onBeforeCompile=h=>{h.uniforms.uT=c;let f="float coast(float x) { return 10.2 + 0.06 * (x + 14.0) + 1.25 * exp(-pow((x + 3.5) / 1.3, 2.0)) + "+k_+"; }";h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;
varying vec2 vSea;
`+f).replace("#include <begin_vertex>",`#include <begin_vertex>
        vSea = position.xz;
        float calm = smoothstep(0.2, 3.0, position.z - coast(position.x));
        transformed.y += calm * (0.03 * sin(position.x * 0.8 + uT * 0.8) + 0.024 * sin(position.z * 1.1 - uT * 0.7 + position.x * 0.3));`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT;
varying vec2 vSea;
`+f+ad).replace("#include <color_fragment>",`#include <color_fragment>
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
        #include <opaque_fragment>`)};let l=new te(r,a);return l.name="sea",l.receiveShadow=!0,l.frustumCulled=!1,l.userData.update=h=>{c.value=h%2e3},l}var si={size:.95,title:.181,amount:.188,icon:.222,line:1.05,pillH:.21,pillPad:.056},Tr=304,As=Tr/si.size,W_='"M PLUS Rounded 1c"',X_='"Hiragino Maru Gothic ProN", "Hiragino Sans", "Yu Gothic", "Meiryo", "Noto Sans JP", sans-serif',m0=(i,t)=>`${t} ${(i*As).toFixed(1)}px ${W_}, ${X_}`,ld={\u5730\u57DF\u30D5\u30EA\u30FC\u30DE\u30FC\u30B1\u30C3\u30C8:["\u5730\u57DF\u306E","\u30D5\u30EA\u30DE"],\u5C06\u6765\u306E\u4ED5\u4E8B\u3092\u6C7A\u3081\u308B:["\u4ED5\u4E8B\u3092","\u6C7A\u3081\u308B"],\u5C06\u6765\u306E\u4ED5\u4E8B\u3092\u9078\u3076:["\u4ED5\u4E8B\u3092","\u9078\u3076"],\u3061\u3087\u3063\u3068\u3057\u305F\u8D08\u308A\u7269:["\u3061\u3087\u3063\u3068","\u3057\u305F\u8D08\u308A\u7269"],\u6D77\u8FBA\u306E\u30EF\u30FC\u30AF\u30B7\u30E7\u30C3\u30D7:["\u6D77\u8FBA\u306E","\u30EF\u30FC\u30AF","\u30B7\u30E7\u30C3\u30D7"],\u6280\u80FD\u3092\u78E8\u304F:["\u6280\u80FD\u3092","\u78E8\u304F"],\u307E\u3061\u3092\u6B69\u304F:["\u307E\u3061\u3092","\u6B69\u304F"],\u751F\u6D3B\u9053\u5177\u306E\u6545\u969C:["\u751F\u6D3B\u9053\u5177","\u306E\u6545\u969C"],\u65B0\u3057\u3044\u6280\u80FD:["\u65B0\u3057\u3044","\u6280\u80FD"],\u99C5\u5468\u8FBA\u3067\u8CB7\u3044\u7269:["\u99C5\u5468\u8FBA\u3067","\u8CB7\u3044\u7269"],\u5730\u57DF\u30B5\u30FC\u30D3\u30B9:["\u5730\u57DF","\u30B5\u30FC\u30D3\u30B9"],\u897F\u938C\u5009\u99C5\u304B\u3089\u51FA\u767A:["\u897F\u938C\u5009\u99C5","\u304B\u3089\u51FA\u767A"],\u4E18\u3092\u4E0B\u308B\u7D66\u6599\u65E5:["\u4E18\u3092\u4E0B\u308B","\u7D66\u6599\u65E5"],\u5730\u57DF\u30B3\u30FC\u30B9\u5408\u6D41:["\u5730\u57DF\u30B3\u30FC\u30B9","\u5408\u6D41"],\u4E8C\u5EA6\u76EE\u306E\u4F4F\u307E\u3044\u70B9\u691C:["\u4E8C\u5EA6\u76EE\u306E","\u4F4F\u307E\u3044\u70B9\u691C"],\u307E\u3061\u3065\u304F\u308A\u682A:["\u307E\u3061","\u3065\u304F\u308A\u682A"],\u682A\u306E\u8FFD\u52A0\u53D6\u5F15:["\u682A\u306E","\u8FFD\u52A0\u53D6\u5F15"],\u8ECA\u306E\u30C8\u30E9\u30D6\u30EB:["\u8ECA\u306E","\u30C8\u30E9\u30D6\u30EB"],\u4F4F\u307E\u3044\u306E\u5099\u3048:["\u4F4F\u307E\u3044\u306E","\u5099\u3048"],\u3082\u3057\u3082\u306E\u5099\u3048:["\u3082\u3057\u3082\u306E","\u5099\u3048"],\u65B0\u3057\u3044\u51FA\u4F1A\u3044:["\u65B0\u3057\u3044","\u51FA\u4F1A\u3044"],\u3075\u305F\u308A\u306E\u6642\u9593:["\u3075\u305F\u308A\u306E","\u6642\u9593"],\u4EBA\u751F\u306E\u7D04\u675F:["\u4EBA\u751F\u306E","\u7D04\u675F"],\u5BB6\u65CF\u306E\u6642\u9593:["\u5BB6\u65CF\u306E","\u6642\u9593"]},q_="\u30FC\u3063\u3083\u3085\u3087\u30C3\u30E3\u30E5\u30E7\u3001\u3002\uFF09\u300D";function fd(i){if(ld[i])return ld[i];if(i.length<=5&&!/[のをに].{2,}$/.test(i.slice(1)))return[i];let t=null;for(let e=1;e<i.length;e++){let n=i.slice(0,e),s=i.slice(e);if(q_.includes(s[0]))continue;let o=(Math.max(0,n.length-5)+Math.max(0,s.length-5))*20+Math.abs(n.length-s.length)+(/[のをにとへ・]$/.test(n)?0:/^[のをに]/.test(s)?3:6)+(s.length<2?6:0);(!t||o<t.cost)&&(t={cost:o,l:[n,s]})}return t?t.l:[i]}var ud=(i,t=f0(null))=>i.type==="training"?i.cost?t.signed(-i.cost):"\u7814\u4FEE":sd(i,t);function Y_(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}var hd=i=>i.stop?"#b62f22":i.type==="money"?i.delta>=0?"#14693a":"#b0301c":i.type==="pay"?"#14693a":"#3b4650";function Z_(i,t,e,n,s){let r=n.event,o=Fi[Sr(r)]||Fi.moneyPlus,a=Tr,c=t+a/2,l=ud(r,s),h=r.type==="chance"&&l.includes(" / ")?l.split(" / "):null,f=r.short||fd(r.title),u=si.title*si.line*As*(f.length>2||h?.95:1),m=f.length*u,d=si.pillH*As*(h?.93:1),x=si.icon*As*(h?.76:1),p=f.length>2||h?.006*As:.026*As,g=x+m+(h?d*2+p:d)+p*2,y=Math.min(1,a*.97/g);i.save(),i.translate(c,e+a/2),i.scale(y,y),i.translate(-c,-(e+a/2));let S=e+(a-g)/2;i.textBaseline="middle",i.fillStyle=o.ink,typeof window!="undefined"&&window.JGIcons&&window.JGIcons.draw(i,id(r),c,S+x/2,x,o.ink),S+=x+p,i.textAlign="center",i.font=m0(si.title,800);let _=0;for(let[T,A]of f.entries())i.fillText(A,c,S+u*(T+.5)+1),_=Math.max(_,i.measureText(A).width-a);S+=m+p;let M=si.pillPad*2*As,v=(T,A,E)=>{i.font=m0(si.amount,800);let I=i.measureText(T).width;return I+M>a*.96&&(i.font=m0(si.amount*(a*.96-M)/I,800),I=i.measureText(T).width),i.fillStyle=A,Y_(i,c-(I+M)/2,E,I+M,d,d*.3),i.fill(),i.fillStyle="#fff",i.fillText(T,c,E+d/2+2),I+M},b=h?Math.max(v(h[0],"#14693a",S),v(h[1],"#b0301c",S+d+p)):v(l,r.stop?hd(r):o.pill||hd(r),S);return i.restore(),Math.max(_,b-a)}var J_=Math.PI/4+.2,p0=i=>{for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i};function dd(i,t,e){let n=i.length,s=Math.ceil(Math.sqrt(n)),r=Math.ceil(n/s),o=document.createElement("canvas");o.width=s*Tr,o.height=r*Tr;let a=o.getContext("2d"),c={overflow:[],webfont:!1,count:n},l=()=>{a.clearRect(0,0,o.width,o.height),c.overflow=[],i.forEach((M,v)=>{Z_(a,v%s*Tr,Math.floor(v/s)*Tr,M.tile,e)>0&&c.overflow.push(M.tile.id)})};l();let h=new $i(o);h.colorSpace=xn,h.anisotropy=t?t.capabilities.getMaxAnisotropy():4,h.premultiplyAlpha=!0;let f=!0;if(document.fonts&&document.fonts.load){let M=[...new Set(i.map(v=>v.tile.event.title+(v.tile.event.short||fd(v.tile.event.title)).join("")+ud(v.tile.event,e)).join(""))].join("");document.fonts.load(m0(si.title,800),M).then(v=>{f&&v.length&&(c.webfont=!0,l(),h.needsUpdate=!0)}).catch(()=>{})}let u=new Float32Array(n*12),m=new Float32Array(n*12),d=new Float32Array(n*8),x=[],p=i.map((M,v)=>{let b=Math.cos(Math.atan(M.slope||0)),T=Math.sin(Math.atan(M.slope||0)),A=v%s/s,E=1-Math.floor(v/s)/r,I=1/s,C=1/r;d.set([A,E-C,A+I,E-C,A+I,E,A,E],v*8),x.push(v*4,v*4+1,v*4+2,v*4,v*4+2,v*4+3);let O=[-M.fwd.x*T,b,-M.fwd.z*T];for(let N=0;N<4;N++)m.set(O,v*12+N*3);return{s:M,F:[M.fwd.x*b,T,M.fwd.z*b],R:[-M.fwd.z,0,M.fwd.x],yaw:Math.atan2(M.fwd.x,M.fwd.z),k:0,a:null}}),g=(M,v)=>{let b=si.size/2*Math.max(1,(M.s.tile.visualScale||1)/1.5),T=Math.cos(M.a),A=Math.sin(M.a),{F:E,R:I,s:C}=M;[[-b,-b],[b,-b],[b,b],[-b,b]].forEach(([O,N],H)=>{let J=O*T+N*A,K=N*T-O*A,at=v*12+H*3;u[at]=C.pos.x+I[0]*J+E[0]*K,u[at+1]=C.pos.y+I[1]*J+E[1]*K,u[at+2]=C.pos.z+I[2]*J+E[2]*K})},y=new xe;y.setAttribute("position",new Le(u,3)),y.setAttribute("normal",new Le(m,3)),y.setAttribute("uv",new Le(d,2)),y.setIndex(x);let S=new te(y,new Ne({map:h,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));S.name="tile-labels",S.receiveShadow=!0,S.frustumCulled=!1,S.renderOrder=2;let _=performance.now();return{mesh:S,info:c,marks:p,dispose(){f=!1},orient(M,v){let b=Math.atan2(M,v),T=performance.now(),A=Math.min(.1,(T-_)/1e3);_=T;let E=!1;p.forEach((I,C)=>{let O=p0(I.yaw-b),N;I.s.free?N=O:((I.a==null||Math.abs(p0(O-I.k*Math.PI/2))>J_)&&(I.k=Math.round(O/(Math.PI/2))),N=I.k*Math.PI/2);let H=I.a==null?0:p0(N-I.a),J=I.a==null||I.s.free||Math.abs(H)<.002?N:I.a+H*(1-Math.exp(-9*A));(I.a==null||Math.abs(p0(J-I.a))>1e-4)&&(I.a=J,g(I,C),E=!0)}),E&&(y.attributes.position.needsUpdate=!0)}}}var K_=Pn+.18,$_=Pn/2+.012,pd=.03,Er=.12,Rs=.016,md=.034,gd=-gh-.02,j_=Pn*.74,Go=class{constructor(){this.pos=[],this.col=[],this.idx=[]}add(t,e,n,s){return this.pos.push(t,e,n),s&&this.col.push(s.r,s.g,s.b),this.pos.length/3-1}geometry(){let t=new xe;return t.setAttribute("position",new Kt(this.pos,3)),this.col.length&&t.setAttribute("color",new Kt(this.col,3)),t.setIndex(this.idx),t.computeVertexNormals(),t}};function Q_(i,t,e,n,s){let r=n.length,o=i.pos.length/3;for(let a=0;a<=e;a++)for(let[c,l]of n){let h=t.atF(a/e,c);i.add(h.x,s(h)+l,h.z)}for(let a=0;a<e;a++)for(let c=0;c<r-1;c++){let l=o+a*r+c,h=l+1,f=l+r,u=f+1;i.idx.push(l,h,f,h,u,f)}}function bh(i,t,e){let n=t.map(r=>r.pts.map(o=>i.add(o[0],o[1],o[2],r.c))),s=n[0].length;for(let r=0;r+1<n.length;r++)if(!t[r+1].seam)for(let o=0;o<s;o++){let a=(o+1)%s,c=n[r][o],l=n[r][a],h=n[r+1][o],f=n[r+1][a];i.idx.push(c,h,l,l,h,f)}e(n[n.length-1],s)}var g0=(i,t,e=1)=>{let n=new Wt(i),s={};return n.getHSL(s),n.setHSL(s.h,Math.min(1,s.s*e),Math.max(0,Math.min(1,s.l+t)))};function xd(i,t){let e=new Pe;e.name="ribbon";let n=new Map;for(let d of i.tiles){let x=i.prev.get(d.id).length,p=d.next.length,g=i.street||d.event.stop||!x||!p;(x!==1||p!==1||d.event.stop)&&n.set(d.id,d.visualScale?Pn/2*d.visualScale:g?j_:Pn*.62)}let s=d=>Fi[Sr(d.event)]||Fi.moneyPlus,r=new Go,o=K_/2,a=[[-o-.03,-tn-.05],[-o-.012,-.035],[-o,-.01],[-o+.02,0],[0,0],[o-.02,0],[o,-.01],[o+.012,-.035],[o+.03,-tn-.05]];for(let d of i.edges){let x=[d.from,d.to].filter(p=>n.has(p)).map(p=>[i.tilePos(p),n.get(p)]);Q_(r,d,Math.max(16,Math.ceil(d.arc/.045)),a,p=>{let g=p.y;for(let[y,S]of x){let _=Math.max(0,Math.min(1,(Math.hypot(p.x-y.x,p.z-y.z)-S-.1)/.45));g>y.y-.012&&(g=y.y-.012+(g-y.y+.012)*_)}return g+xh})}let c=(d,x,p,g=56)=>Array.from({length:g},(y,S)=>{let _=S/g*Math.PI*2;return[d.x+Math.cos(_)*x,p,d.z+Math.sin(_)*x]}),l=d=>(x,p)=>{for(let g=1;g<p-1;g++)d.idx.push(x[0],x[g+1],x[g])};for(let[d,x]of n){let p=i.tilePos(d),g=x+(i.street?.12:.09),y=p.y+xh;bh(r,[[g+.03,-tn-.05],[g+.012,-.035],[g,-.01],[g-.02,.001]].map(([S,_])=>({pts:c(p,S,y+_)})),l(r))}let h=new Go,f=[];for(let d of i.tiles){let x=i.tilePos(d.id),p=s(d),g=g0(p.fill,-.02,1.16),y=g0(p.fill,-.2),S=g0(p.fill,-.07),_=p.rim?new Wt(p.rim):g0(p.fill,-.1);if(n.has(d.id)){let Z=n.get(d.id),ft=x.y+tn,ct=p.border?new Wt(p.border):null,vt=[{pts:c(x,Z,ft+gd),c:y},{pts:c(x,Z,ft-Rs*.8),c:y},{pts:c(x,Z-Rs,ft),c:S},{pts:c(x,Z-Rs,ft),c:ct||_,seam:!0}],St=ct?.066:Rs+md;vt.push({pts:c(x,Z-St,ft),c:ct||_},{pts:c(x,Z-St,ft),c:g,seam:!0}),bh(h,vt,l(h)),f.push({tile:d,pos:{x:x.x,y:ft+.004,z:x.z},fwd:i.tangent.get(d.id),slope:0,free:!0});continue}let M=i.edge(i.prev.get(d.id)[0],d.id),v=i.edge(d.id,d.next[0]),b=n.get(M.from),T=n.get(v.to),A=b?Math.min(.85*M.arc,b+.045):M.arc/2+pd,E=T?Math.max(.15*v.arc,v.arc-T-.045):v.arc/2-pd,I=(Z,ft,ct)=>{if(!i.byId.get(ct).visualScale)return 0;let vt=Z.atF(ft),St=i.tilePos(ct),st=Z.dirF(ft),bt=vt.x-St.x,yt=vt.z-St.z,Pt=-(-st.z*bt+st.x*yt)/(st.x*bt+st.z*yt);return Math.abs(Pt)<.02?0:Pt},C=b?I(M,A/M.arc,M.from):0,O=T?I(v,E/v.arc,v.to):0;C&&(A+=.06),O&&(E-=.06);let N=M.arc-A,H=N+E,J=i.slope.get(d.id),K=J&&!i.corners.has(d.id)?i.tangent.get(d.id):null,at=(Z,ft)=>{(C||O)&&(Z+=ft*(C*Math.max(0,1-Z/.7)+O*Math.max(0,1-(H-Z)/.7)));let ct=Z<=N?M.atF((A+Z)/M.arc,ft):v.atF((Z-N)/v.arc,ft);return i.street&&(ct.y=x.y+J*(K?(ct.x-x.x)*K.x+(ct.z-x.z)*K.z:Z-N)),ct},nt=[];for(let Z=0;Z<=7;Z++)nt.push(Er*(1-Math.cos(Z/7*Math.PI/2)));let lt=Math.max(6,Math.ceil((H-Er*2)/.05));for(let Z=1;Z<lt;Z++)nt.push(Er+(H-Er*2)*Z/lt);for(let Z=7;Z>=0;Z--)nt.push(H-Er*(1-Math.cos(Z/7*Math.PI/2)));let ot=(Z,ft)=>{let ct=Er-Z,vt=St=>nt.map(st=>{let bt=Z+(H-Z*2)*(st/H),yt=Math.min(bt-Z,H-Z-bt),Pt=yt<ct?ct-Math.sqrt(Math.max(0,ct*ct-(ct-yt)**2)):0,Rt=at(bt,St*($_-Z-Pt));return[Rt.x,Rt.y+tn+ft,Rt.z]});return vt(-1).concat(vt(1).reverse())},dt=ot(Rs,0),U=ot(Rs+md,0);bh(h,[{pts:ot(0,gd),c:y},{pts:ot(0,-Rs*.8),c:y},{pts:dt,c:S},{pts:dt,c:_,seam:!0},{pts:U,c:_},{pts:U,c:g,seam:!0}],(Z,ft)=>{for(let ct=0;ct<ft/2-1;ct++){let vt=Z[ct],St=Z[ct+1],st=Z[ft-1-ct],bt=Z[ft-2-ct];h.idx.push(vt,st,St,st,bt,St)}});let z=i.corners.get(d.id),W=at(H/2,0),V=H/2<=N?M.dirF((A+H/2)/M.arc):v.dirF((H/2-N)/v.arc);z&&(W.x=z.V.x+z.inward.x*.07,W.z=z.V.z+z.inward.z*.07,W.y=x.y);let et=z?{x:Math.round(M.dirF(.5).x*1e6)/1e6,z:M.dirF(.5).z}:V,j=i.street?J:(at(H/2+.2,0).y-at(H/2-.2,0).y)/.4;f.push({tile:d,pos:{x:W.x,y:W.y+tn+.004,z:W.z},fwd:et,slope:j,free:!1})}let u=(d,x)=>{let p=new te(d.geometry(),x);return p.receiveShadow=!0,p.castShadow=!0,e.add(p),p};if(u(r,new Ne({color:14863260,roughness:.9})).name="under",u(h,new Ne({vertexColors:!0,roughness:.7})).name="plates",i.fences.length){let d=new Go,x=[[-.013,.1],[-.013,.13],[.013,.13],[.013,.1],[-.013,.1]],p=[...n].map(([y,S])=>[i.tilePos(y),S+.17]);for(let[y,S]of i.fences)for(let _=0;_+1<y.length;_++){let M=i.edge(y[_],y[_+1]),v=S*(o+.07),b=A=>{let E=M.atF(A,v);return p.every(([I,C])=>Math.hypot(E.x-I.x,E.z-I.z)>C)},T=Math.ceil(M.arc/.06);for(let A=0;A<T;A++)if(!(!b(A/T)||!b((A+1)/T))){for(let E of[0,-.055]){let I=d.pos.length/3;for(let C of[A/T,(A+1)/T])for(let[O,N]of x){let H=M.atF(C,v+O);d.add(H.x,H.y+N+E+tn-.05,H.z)}for(let C=0;C<4;C++)d.idx.push(I+C,I+C+1,I+C+5,I+C+1,I+C+6,I+C+5)}if(A%5===0){let E=M.atF(A/T,v),I=.022,C=d.pos.length/3;for(let O of[-.12,tn+.105])for(let[N,H]of[[-I,-I],[I,-I],[I,I],[-I,I]])d.add(E.x+N,E.y+O,E.z+H);for(let O=0;O<4;O++){let N=(O+1)%4;d.idx.push(C+O,C+O+4,C+N,C+N,C+O+4,C+N+4)}d.idx.push(C+4,C+6,C+5,C+4,C+7,C+6)}}}let g=u(d,new Ne({color:12160867,roughness:.9,flatShading:!0}));g.name="fence",g.castShadow=!0}let m=dd(f,t,f0(i.def));return e.add(m.mesh),{group:e,spots:f,labels:m,orient:m.orient,dispose:m.dispose}}function Vo(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new xe;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,m=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let m=i[u].index;for(let d=0;d<m.count;++d)f.push(m.getX(d)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=_d(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let m=[];for(let x=0;x<o[h].length;++x)m.push(o[h][x][u]);let d=_d(m);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(d)}}}return c}function _d(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Le(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let u=0,m=h.count;u<m;u++)for(let d=0;d<e;d++){let x=h.getComponent(u,d);a.setComponent(u+f,d,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function ko(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),c=[],l=new Map,h=[],f=["getX","getY","getZ","getW"],u=t*.5,m=Math.log10(1/t),d=Math.pow(10,m),x=u*d;for(let g=0;g<r;g++){let y=n?n.getX(g):g,S="";for(let _=0,M=a.length;_<M;_++){let v=a[_],b=i.getAttribute(v),T=b.itemSize;for(let A=0;A<T;A++)S+=`${Math.trunc(b[f[A]](y)*d+x)},`}S in e?h.push(e[S]):(c.push(y),e[S]=o,h.push(o),o++)}let p=i.clone();for(let g in i.attributes)p.setAttribute(g,yd(i.attributes[g],c,l));for(let g in i.morphAttributes)p.morphAttributes[g]=i.morphAttributes[g].map(y=>yd(y,c,l));return p.setIndex(h),p}function yd(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?e.get(s):void 0;if(o===void 0){let c=new s.array.constructor(t.length*r);for(let l=0;l<t.length;l++)for(let h=0;h<r;h++)c[l*r+h]=s.array[t[l]*r+h];o=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&e.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var Wo=new G;function Xn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Wo.copy(t),Wo[n]=0,Wo.normalize();let l=.5*o/(o+a),h=1-Wo.angleTo(i)/c;return Math.sign(Wo[e])===1?h*l:a/(o+a)+l+l*(1-h)}var x0=class i extends fe{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new G,l=new G,h=new G(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,m=this.attributes.uv.array,d=f.length/6,x=new G,p=.5/o;for(let g=0,y=0;g<f.length;g+=3,y+=2)switch(c.fromArray(f,g),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),f[g+0]=h.x*Math.sign(c.x)+l.x*r,f[g+1]=h.y*Math.sign(c.y)+l.y*r,f[g+2]=h.z*Math.sign(c.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/d)){case 0:x.set(1,0,0),m[y+0]=Xn(x,l,"z","y",r,n),m[y+1]=1-Xn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),m[y+0]=1-Xn(x,l,"z","y",r,n),m[y+1]=1-Xn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),m[y+0]=1-Xn(x,l,"x","z",r,t),m[y+1]=Xn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),m[y+0]=1-Xn(x,l,"x","z",r,t),m[y+1]=1-Xn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),m[y+0]=1-Xn(x,l,"x","y",r,t),m[y+1]=1-Xn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),m[y+0]=Xn(x,l,"x","y",r,t),m[y+1]=1-Xn(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Je=(i,t={})=>new Ne(Object.assign({color:i,roughness:.82,metalness:0},t));function Oi(i,t,e,n=.03,s=2){let r=Math.max(.001,Math.min(n,i/2-.001,t/2-.001,e/2-.001));return new x0(i,t,e,s,r)}function v0(i){let t=i.map(e=>{let n=e.index?e.toNonIndexed():e.clone();for(let s of Object.keys(n.attributes))s!=="position"&&s!=="normal"&&n.deleteAttribute(s);return n.attributes.normal||n.computeVertexNormals(),n});return Vo(t,!1)}function wr(i,t,e,n,s=1,r=1){let o=new en(i,r);return o.scale(1,s,1),o.translate(t,e,n),o}function Sd(i){let t=v0(i);t.deleteAttribute("normal");let e=ko(t,1e-4);return e.computeVertexNormals(),e}function vh(i=0){let t=ty(i+11),e=[wr(.78,0,0,0,.92)];for(let n=0;n<4;n++){let s=n/4*Math.PI*2+t()*.8;e.push(wr(.5+t()*.12,Math.cos(s)*.48,.05+t()*.25,Math.sin(s)*.48,.9))}return e.push(wr(.5,0,.42,0,.9)),Sd(e)}function Td(){return Sd([wr(.6,0,0,0,.42),wr(.45,.42,.28,.1,.4),wr(.4,-.35,.45,-.05,.4)])}function Ed(){let i=new Te(.6,1,1,7,1);return i.translate(0,.5,0),i}function ty(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var bd=8,_0=new Wt,Xo=new G,y0=new G,vd=new pe,ey=new wn,ny=new An,iy=new G,sy=new G,Md=new ce;function Hn(i){let t=i.index?i.toNonIndexed():i.clone();for(let n of Object.keys(t.attributes))n!=="position"&&n!=="normal"&&t.deleteAttribute(n);t.attributes.normal||t.computeVertexNormals();let e=ko(t,1e-4);return{pos:e.attributes.position.array,nor:e.attributes.normal.array,idx:e.index.array}}var b0=class{constructor(){this.cells=new Map,this.tris=0}add(t,e,n,s,r,o=1,a=1,c=1,l=0,h=0){vd.compose(sy.set(n,s,r),ey.setFromEuler(ny.set(0,l,0)),iy.set(o,a,c)),this.addM(t,e,vd,h)}addM(t,e,n,s=0){let r=n.elements,o=Math.floor(r[12]/bd)+","+Math.floor(r[14]/bd),a=this.cells.get(o);a||this.cells.set(o,a={parts:[],nv:0,ni:0}),Md.getNormalMatrix(n);let c=t.pos.length/3,l=new Float32Array(c*3),h=new Int8Array(c*4),f=1/0,u=-1/0;for(let x=0;x<c;x++)Xo.fromArray(t.pos,x*3).applyMatrix4(n).toArray(l,x*3),y0.fromArray(t.nor,x*3).applyMatrix3(Md).normalize(),h[x*4]=y0.x*127,h[x*4+1]=y0.y*127,h[x*4+2]=y0.z*127,Xo.y<f&&(f=Xo.y),Xo.y>u&&(u=Xo.y);let m=t.idx,d=[];for(let x=0;x<m.length;x+=3){let p=m[x]*3,g=m[x+1]*3,y=m[x+2]*3,S=l[g]-l[p],_=l[g+1]-l[p+1],M=l[g+2]-l[p+2],v=l[y]-l[p],b=l[y+1]-l[p+1],T=l[y+2]-l[p+2],A=_*T-M*b,E=M*v-S*T,I=S*b-_*v,C=Math.hypot(A,E,I);C>1e-12&&(t.under||E/C>-.55)&&d.push(m[x],m[x+1],m[x+2])}_0.set(e||"#ffffff"),a.parts.push({pos:l,nor:h,idx:d,col:[_0.r*255,_0.g*255,_0.b*255],tc:t.col,ts:t.sh,sway:s,y0:f,y1:u}),a.nv+=c,a.ni+=d.length,this.tris+=d.length/3}addMesh(t,e){return!t.isMesh||t.isInstancedMesh||!t.material||t.material.map||t.material.transparent||t.material.vertexColors||t.material.side===Tn||t.material.isMeshBasicMaterial?!1:(t.updateWorldMatrix(!0,!1),this.addM(Hn(t.geometry),e||t.material.color,t.matrixWorld),!0)}build(t){let e=[];for(let n of this.cells.values()){let s=new Float32Array(n.nv*3),r=new Int8Array(n.nv*4),o=new Uint8Array(n.nv*4),a=new Float32Array(n.nv),c=new Uint32Array(n.ni),l=0,h=0;for(let m of n.parts){s.set(m.pos,l*3),r.set(m.nor,l*4);let d=m.pos.length/3,x=m.y1-m.y0||1;for(let p=0;p<d;p++){let g=(m.pos[p*3+1]-m.y0)/x,y=m.ts?m.ts[p]:m.tc?1:m.sway?.86+.2*g:x>.12?.85+.15*g:1;for(let S=0;S<3;S++)o[(l+p)*4+S]=Math.min(255,m.col[S]*y*(m.tc?m.tc[p*3+S]:1));o[(l+p)*4+3]=255,a[l+p]=m.sway*g}for(let p=0;p<m.idx.length;p++)c[h+p]=m.idx[p]+l;l+=d,h+=m.idx.length}let f=new xe;f.setAttribute("position",new Le(s,3)),f.setAttribute("normal",new Le(r,4,!0)),f.setAttribute("color",new Le(o,4,!0)),f.setAttribute("aSway",new Le(a,1)),f.setIndex(new Le(c,1)),f.computeBoundingSphere();let u=new te(f,t);u.castShadow=u.receiveShadow=!0,u.matrixAutoUpdate=!1,e.push(u)}return this.cells.clear(),e}};var ry=new G(1,1,1),ee=(i,t,e)=>"#"+new Wt(i).lerp(new Wt(t),e).getHexString(),Xt={glass:"#4f7d9c",glassHi:"#86b4cb",frame:"#fbfaf5",wood:"#9a6b43",door:"#6b4630",stone:"#b9b1a1",conc:"#cfcdc6",hedge:"#4f8a45",leaf:"#69a657",pink:"#f3b3c6",pine:"#3f7d4a",soil:"#8a6a4a",metal:"#8f989d",dark:"#33393f"},ie=class{constructor(){this.list=[],this.c=new Wt,this.m=new pe,this.e=new An,this.q=new wn,this.p=new G,this.top=new pe,this.stack=[]}at(t,e,n,s,r){return this.stack.push(this.top.clone()),this.top.multiply(new pe().makeRotationY(s||0).setPosition(t,e,n)),r(this),this.top.copy(this.stack.pop()),this}add(t,e,n=0,s=0,r=0,o=0,a=0,c=0,l=.84){let h=t.index?t.toNonIndexed():t;for(let g of Object.keys(h.attributes))g!=="position"&&g!=="normal"&&h.deleteAttribute(g);h.attributes.normal||h.computeVertexNormals(),this.m.compose(this.p.set(n,s,r),this.q.setFromEuler(this.e.set(a,o,c,"YXZ")),ry).premultiply(this.top),h.applyMatrix4(this.m);let f=h.attributes.position,u=f.count,m=new Float32Array(u*3),d=1/0,x=-1/0;for(let g=0;g<u;g++){let y=f.getY(g);y<d&&(d=y),y>x&&(x=y)}let p=x-d;this.c.set(e);for(let g=0;g<u;g++){let y=p>.1?l+(1-l)*Math.min(1,(f.getY(g)-d)/Math.min(p,.4)):1;m[g*3]=this.c.r*y,m[g*3+1]=this.c.g*y,m[g*3+2]=this.c.b*y}return h.setAttribute("color",new Le(m,3)),this.list.push(h),this}box(t,e,n,s,r,o,a,c=.012,l=0,h=0,f=0){return this.add(!c||Math.min(e,n,s)<.022?new fe(e,n,s):Oi(e,n,s,c,1),t,r,o+n/2,a,l,h,f)}cyl(t,e,n,s,r,o,a,c=10,l=0,h=0){return this.add(new Te(n,e,s,c),t,r,o+s/2,a,0,l,h)}ball(t,e,n,s,r,o=1,a=1,c=1,l=2){return this.add(new en(e,l).scale(a,o,c),t,n,s,r,0,0,0,.78)}bar(t,e,n,s=.012,r=s){let o=n[0]-e[0],a=n[1]-e[1],c=n[2]-e[2],l=Math.hypot(o,a,c),h=Math.hypot(o,c);return this.add(new fe(s,r,l),t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,Math.atan2(o,c),-Math.atan2(a,h),0,1)}tris(t,e,n=1){let s=new xe;return s.setAttribute("position",new Kt(e.flat(2),3)),s.computeVertexNormals(),this.add(s,t,0,0,0,0,0,0,n)}sheet(t,e,n=!1){let s=e[0].length,r=new xe,o=[];for(let a=0;a+1<e.length;a++)for(let c=0;c+1<s;c++){let l=a*s+c,h=l+1,f=l+s,u=f+1;n?o.push(l,h,f,h,u,f):o.push(l,f,h,h,f,u)}return r.setAttribute("position",new Kt(e.flat(2),3)),r.setIndex(o),r.computeVertexNormals(),this.add(r,t,0,0,0,0,0,0,1)}loft(t,e,n){let s=t[0].length,r=[],o=[],a=[0,0,0];for(let d of t)for(let x of d){r.push(x[0],x[1],x[2]);for(let p=0;p<3;p++)a[p]+=x[p]/(t.length*s)}for(let d=0;d+1<t.length;d++)for(let x=0;x<s;x++){let p=d*s+x,g=d*s+(x+1)%s,y=p+s,S=g+s;o.push(p,g,y,g,S,y)}let c=0,l=(d,x)=>r[d*3+x]-a[x];for(let d=0;d<o.length;d+=3){let[x,p,g]=[o[d],o[d+1],o[d+2]];c+=l(x,0)*(l(p,1)*l(g,2)-l(p,2)*l(g,1))-l(x,1)*(l(p,0)*l(g,2)-l(p,2)*l(g,0))+l(x,2)*(l(p,0)*l(g,1)-l(p,1)*l(g,0))}if(c<0)for(let d=0;d<o.length;d+=3){let x=o[d];o[d]=o[d+1],o[d+1]=x}let h=new xe;h.setAttribute("position",new Kt(r,3)),h.setIndex(o),h.computeVertexNormals();let f=h.toNonIndexed();if(n){let d=f.attributes.position.array,x=f.attributes.normal.array,p=[];for(let g=0;g<d.length;g+=9)p.push([0,3,6].map(y=>[d[g+y],d[g+y+1],d[g+y+2],x[g+y],x[g+y+1],x[g+y+2]]));for(let[g,y]of n){let S=[];for(let _ of p){let M=[],v=[];for(let b=0;b<3;b++){let T=_[b],A=_[(b+1)%3],E=T[g]-y,I=A[g]-y;if(E<=0&&M.push(T),E>=0&&v.push(T),E*I<0){let C=E/(E-I),O=T.map((N,H)=>N+(A[H]-N)*C);M.push(O),v.push(O)}}for(let b of[M,v])for(let T=1;T+1<b.length;T++)S.push([b[0],b[T],b[T+1]])}p=S}f=new xe,f.setAttribute("position",new Kt(p.flatMap(g=>g.flatMap(y=>y.slice(0,3))),3)),f.setAttribute("normal",new Kt(p.flatMap(g=>g.flatMap(y=>y.slice(3))),3))}let u=f.attributes.position.array.slice();this.add(f,"#fff",0,0,0,0,0,0,1);let m=this.list[this.list.length-1].attributes.color.array;for(let d=0;d<u.length;d+=9)for(let x=0;x<9;x+=3){let p=typeof e=="string"?e:n?e((u[d]+u[d+3]+u[d+6])/3,(u[d+1]+u[d+4]+u[d+7])/3,(u[d+2]+u[d+5]+u[d+8])/3):e(u[d+x],u[d+x+1],u[d+x+2]);this.c.set(p),m[d+x]=this.c.r,m[d+x+1]=this.c.g,m[d+x+2]=this.c.b}return this}build(){return Vo(this.list,!1)}};function Zt(i,t,e,n,s,r,o=0,a={}){i.at(n,s,r,[0,Math.PI/2,-Math.PI/2,Math.PI][o],()=>{let c=a.frame||Xt.frame,l=.011;i.add(new fe(t,e,.012),a.glass||Xt.glass,0,0,.003,0,0,0,.8);for(let f of[-1,1])i.add(new fe(l,e+l*2,.026),c,f*(t/2+l/2),0,.006),i.add(new fe(t,l,.026),c,0,f*(e/2+l/2),.006);let h=a.n||(t>.13?2:1);for(let f=0;f<h;f++)i.add(new fe(.007,e,.018),c,((f+1)/(h+1)-.5)*t,0,.006);a.bar&&i.add(new fe(t,.006,.018),c,0,a.bar*e,.006),a.noSill||i.add(new fe(t+.042,.011,.036),ee(c,"#8a8578",.25),0,-e/2-l-.004,.012)})}function qn(i,t,e,n,s={}){i.at(t,e,n,s.ry||0,()=>{let r=s.w||.085,o=s.h||.165;i.box(Xt.frame,r+.03,o+.014,.014,0,0,.004),i.box(s.color||Xt.door,r,o,.02,0,0,.008,.004),i.box(Xt.glassHi,r*.26,o*.62,.006,-r*.24,o*.22,.017),i.box("#d8c48a",.008,.03,.01,r*.3,o*.42,.02),i.box(Xt.conc,r+.07,.016,.07,0,0,.045,.004)})}function Ve(i,t,e,n,s=.07,r={}){let o=e[0]-t[0],a=e[1]-t[1],c=Math.hypot(o,a),l=Math.max(2,Math.round(c/(r.pitch||.06)));i.bar(r.top||Xt.wood,[t[0],n+s,t[1]],[e[0],n+s,e[1]],.014,.012),r.panel&&i.at((t[0]+e[0])/2,n+s*.5,(t[1]+e[1])/2,Math.atan2(-a,o),()=>i.add(new fe(c,s*.8,.006),r.panel,0,0,0));for(let h=0;h<=l;h++){if(r.panel&&h%3&&h!==l)continue;let f=h/l;i.add(new fe(.008,s,.008),r.post||Xt.frame,t[0]+o*f,n+s/2,t[1]+a*f,0,0,0,1)}}function ri(i,t,e,n,s,r,o,a,c,l={}){let h=(a-r)/c,f=(o-s)/c,u=l.base==null?s-.08:l.base;for(let m=0;m<c;m++)i.box(m%2?t:ee(t,"#ffffff",.12),e,s+f*(m+1)-u,Math.abs(h)+.006,n,u,r+h*(m+.5),.004);if(l.side)for(let m of[-1,1])i.bar(l.side,[n+m*(e/2+.03),s+.03,r],[n+m*(e/2+.03),o+.03,a],.05,.07)}function oi(i,t,e,n,s,r,o,a,c={}){i.at(s,r,o,c.ry||0,()=>{let l=t/2,h=e/2,f=Math.hypot(l,n),u=Math.atan2(n,l),m=c.t||.026,d=ee(a,"#20242a",.28),x=ee(a,"#ffffff",.1);for(let p of[-1,1]){let g=_=>p*l*(1-_),y=_=>n*_;i.add(Oi(f+.012,m,e,.006,1),a,g(.5)+p*Math.sin(u)*m/2,y(.5)+Math.cos(u)*m/2,0,0,0,-p*u,1);let S=Math.max(3,Math.round(f/.062));for(let _=1;_<S;_++){let M=_/S;i.add(new fe(.01,.008,e+.002),_%2?d:x,g(M)+p*Math.sin(u)*(m+.002),y(M)+Math.cos(u)*(m+.002),0,0,0,-p*u,1)}for(let _ of[-1,1])i.add(new fe(f+.01,m*1.7,.012),c.trim||Xt.frame,g(.5)+p*Math.sin(u)*.004,y(.5)+Math.cos(u)*.002,_*(h+.004),0,0,-p*u,1);c.plain||i.add(new fe(.02,.016,e+.02),c.gutter||"#e9e6dc",p*(l+.012),.002,0,0,0,0,1)}i.box(d,.036,.024,e+.016,0,n+m*.72,0,.008)})}function yi(i,t,e,n,s,r,o,a,c=0){i.at(s,r,o,c,()=>{let l=new De;l.moveTo(-t/2,0),l.lineTo(t/2,0),l.lineTo(0,n),l.closePath(),i.add(new Ye(l,{depth:e,bevelEnabled:!1}).translate(0,0,-e/2),a,0,0,0,0,0,0,1)})}function Nn(i,t,e,n,s,r,o,a,c={}){i.at(s,r,o,c.ry||0,()=>{let l=t/2,h=e/2,f=Math.max(.02,l-h*(c.end||.95)),u=ee(a,"#20242a",.28),m=ee(a,"#ffffff",.09),d=.028;i.box(ee(a,"#20242a",.12),t,d,e,0,0,0,.008),i.box("#e9e6dc",t+.024,.014,e+.024,0,.004,0,.004);let x=[-l,d,h],p=[l,d,h],g=[l,d,-h],y=[-l,d,-h],S=[-f,d+n,0],_=[f,d+n,0];i.tris(a,[[x,p,_],[x,_,S],[p,g,_],[g,y,S],[g,S,_],[y,x,S]]);let M=Math.max(2,Math.round(Math.hypot(h,n)/.066));for(let v=1;v<M;v++){let b=v/M,T=l+(f-l)*b+.002,A=h*(1-b)+.002,E=d+n*b+.003,I=v%2?u:m;for(let C of[-1,1])i.add(new fe(T*2,.008,.01),I,0,E,C*A,0,0,0,1),i.add(new fe(.01,.008,A*2),I,C*T,E,0,0,0,0,1)}for(let[v,b]of[[x,S],[p,_],[g,_],[y,S],[S,_]])i.bar(u,[v[0],v[1]+.008,v[2]],[b[0],b[1]+.008,b[2]],.026,.02)})}function Cs(i,t,e,n,s,r,o,a,c={}){i.at(s,r,o,c.ry||0,()=>{let l=t/2,h=e/2,f=c.gable==null?.66:c.gable,u=f>=1?0:.44,m=l*f,d=(c.flare==null?.2:c.flare)*n,x=c.th||.03,p=ee(a,"#1c2226",.36),g=ee(a,"#ffffff",.12),y=c.wood||"#8e2f20",S=E=>n*(.5*E+.5*Math.pow(E,2.1)),_=E=>E<u?l+(m-l)*E/u:m,M=(E,I)=>d*Math.pow(Math.min(1,Math.abs(E)/l),4)*Math.pow(Math.min(1,Math.abs(I)/h),4)+d*.18*Math.pow(Math.abs(E)/l,6),v=(E,I,C)=>[I,x+S(E)+M(I,h*(1-E)),C*h*(1-E)],b=(E,I,C)=>{let O=_(E);return[C*O,x+S(E)+M(O,I),I]},T=c.lite?6:9,A=c.lite?8:14;for(let E of[-1,1]){let I=[...Array(T+1)].map((ot,dt)=>dt/T),C=I.map(ot=>[...Array(A+1)].map((dt,U)=>v(ot,(U/A*2-1)*_(ot),E)));if(i.sheet(a,C,E>0),u){let ot=[...Array(5)].map((dt,U)=>{let z=U/4*u,W=h*(1-z);return[...Array(9)].map((V,et)=>b(z,(et/8*2-1)*W,E))});i.sheet(a,ot,E<0)}let O=E*(m-(u?.03:.07)),N=x+S(u)-.01,H=h*(1-u)*(u?.98:.86),J=[[O,N,H],[O,N,-H],[O,x+n-.02,0]];i.tris(c.wall||"#efe6d2",[E>0?J:[J[1],J[0],J[2]]]);for(let ot of[-1,1])for(let dt=0;dt<4;dt++){let U=u+(1-u)*dt/4,z=u+(1-u)*(dt+1)/4,W=V=>[E*(m+.004),x+S(V)-.016,ot*h*(1-V)];i.bar(y,W(U),W(z),.014,.034)}i.ball("#d9b54a",.014,E*(m+.012),x+n*.8,0,1,.6,1,1);let K=[...Array(A+1)].map((ot,dt)=>v(0,(dt/A*2-1)*l,E));if(i.sheet(p,[K,K.map(ot=>[ot[0],ot[1]-x,ot[2]-E*.004])],E<0),i.sheet(y,[K.map(ot=>[ot[0],ot[1]-x,ot[2]-E*.004]),K.map(ot=>[ot[0]*.8,x*.4,ot[2]*.62])],E<0),u){let ot=[...Array(9)].map((dt,U)=>b(0,(U/8*2-1)*h,E));i.sheet(p,[ot,ot.map(dt=>[dt[0]-E*.004,dt[1]-x,dt[2]])],E>0),i.sheet(y,[ot.map(dt=>[dt[0]-E*.004,dt[1]-x,dt[2]]),ot.map(dt=>[dt[0]*.8,x*.4,dt[2]*.62])],E>0)}let at=c.pitch||.056,nt=Math.floor(l*2/at),lt=(ot,dt)=>{let U=c.lite?4:6;for(let z=0;z<U;z++){let W=ot(dt*z/U),V=ot(dt*(z+1)/U);W[1]+=.004,V[1]+=.004,i.bar(g,W,V,.013,.013)}};for(let ot=0;ot<=nt;ot++){let dt=-l+.012+(l*2-.024)*ot/nt,U=Math.abs(dt)<=m?.985:u*(l-Math.abs(dt))/(l-m);U>.05&&lt(z=>v(z,dt,E),U)}if(u){let ot=Math.floor(h*2/at);for(let dt=1;dt<ot;dt++){let U=-h+h*2*dt/ot,z=Math.min(u*.98,1-Math.abs(U)/h);z>.05&&lt(W=>b(W,U,E),z)}}for(let ot of[-1,1]){if(u)for(let dt=0;dt<4;dt++){let U=z=>{let W=v(z,ot*_(z),E);return W[1]+=.014,W};i.bar(p,U(u*dt/4),U(u*(dt+1)/4),.03,.03)}for(let dt=0;dt<4;dt++){let U=z=>{let W=v(z,ot*(m-.02),E);return W[1]+=.012,W};i.bar(p,U(u+(1-u)*dt/4),U(u+(1-u)*(dt+1)/4),.026,.028)}}}i.box(p,m*2+.02,.05,.05,0,x+n-.012,0,.012),i.box(g,m*2+.04,.014,.036,0,x+n+.036,0,.004);for(let E of[-1,1])i.box(p,.024,.085,.07,E*(m+.014),x+n-.014,0,.01),i.ball("#d9b54a",.012,E*(m+.028),x+n+.03,0,1,.5,1,1)})}var Zo=i=>{let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}};function Yo(i,t,e=1,n=.45,s=.1){let r=Zo(t),o=[],a=[],c=[],l=1/0,h=-1/0;for(let u of i)l=Math.min(l,u[1]-u[3]*(u[4]||1)),h=Math.max(h,u[1]+u[3]*(u[4]||1));i.forEach(([u,m,d,x,p=1,g],y)=>{let S=new en(1,g==null?e:g),_=S.attributes.position,M=.94+r()*.12,v=r()*9,b=r()*9,T=A=>{let E=_.getX(A),I=_.getY(A),C=_.getZ(A),O=1+s*(Math.sin(E*4.1+v)*Math.cos(C*3.7+b)+.6*Math.sin(I*5.3+v+C*3));return{x:u+E*x*O,y:m+I*x*p*O,z:d+C*x*O,nx:E,ny:I/p,nz:C}};for(let A=0;A<_.count;A+=3){let E=[T(A),T(A+1),T(A+2)];if(!E.every(I=>i.some((C,O)=>O!==y&&(I.x-C[0])**2+((I.y-C[1])/(C[4]||1))**2+(I.z-C[2])**2<(C[3]*.86)**2)))for(let I of E){let C=Math.hypot(I.nx,I.ny,I.nz),O=Math.hypot(I.x,I.y-(l+h)*.42,I.z)||1,N=[I.nx/C*(1-n)+I.x/O*n,I.ny/C*(1-n)+(I.y-(l+h)*.42)/O*n,I.nz/C*(1-n)+I.z/O*n],H=Math.hypot(...N);o.push(I.x,I.y,I.z),a.push(N[0]/H,N[1]/H,N[2]/H),c.push(M*(.7+.42*(I.y-l)/(h-l)+.05*I.ny/C))}}});let f=new xe;return f.setAttribute("position",new Kt(o,3)),f.setAttribute("normal",new Kt(a,3)),f.setAttribute("sh",new Kt(c,1)),f}var qo=(i,t,e,n,s,r)=>{let o=Zo(s);return[...Array(i)].map((a,c)=>{let l=c/i*Math.PI*2+o()*.7;return[Math.cos(l)*t*(.85+o()*.3),e+(o()-.5)*.24,Math.sin(l)*t*(.85+o()*.3),n*(.85+o()*.3),r]})},_i={round:(i,t)=>Yo([[0,0,0,.72,.9,t?1:2],...qo(t?3:6,.54,-.04,.46,i,.88),[.08,.46,-.05,.46,.85]],i),tall:(i,t)=>Yo([[0,-.1,0,.6,1.05,t?1:2],...qo(t?2:4,.42,-.32,.42,i,.95),...qo(t?2:3,.3,.36,.4,i+7,.95),[0,.82,0,.36,1.1]],i),cherry:(i,t)=>Yo([[0,.08,0,.6,.72],...qo(t?4:7,.68,-.06,.4,i,.74),...qo(t?0:3,.32,.36,.36,i+3,.76)],i,1,.4,.12),bush:i=>Yo([[0,0,0,.7,.85],[.45,-.08,.2,.48,.85],[-.4,-.05,-.22,.52,.85]],i)};function M0(i,t){let e=Zo(i),n=[];for(let s=0;s<(t?3:5);s++){let r=s/(t?2:4),o=s*2.3+e(),a=.36*(1-r*.75);n.push([Math.cos(o)*a+.1*Math.sin(r*3),.52+r*.44,Math.sin(o)*a,.33-r*.1,.36])}return Yo(n,i,1,.25,.09)}function Mh(i,t){let e=[],n=[],s=t?9:14,r=t?3:5,o=Zo(i);for(let l=0;l<r;l++){let h=.16+l*.8/r,f=Math.min(1.02,h+1.25/r+.06),u=.42*(1-l/(r+.35)),m=o()*6;for(let d=0;d<s;d++){let x=_=>{let M=m+_/s*Math.PI*2,v=u*(_%2?1:.84),b=h+(_%2?-.02:.03);return[Math.cos(M)*v,b,Math.sin(M)*v]},p=x(d),g=x((d+1)%s),y=[0,f,0];e.push(...p,...y,...g);let S=.72+.1*l/r;n.push(S,1.08,S),e.push(...p,...g,0,h+.05,0),n.push(S*.8,S*.8,.5)}}let a=new xe;a.setAttribute("position",new Kt(e,3)),a.setAttribute("sh",new Kt(n,1));let c=[];for(let l=0;l<e.length;l+=3){let h=Math.hypot(e[l],e[l+2])||1;c.push(e[l]/h*.82,.5,e[l+2]/h*.82)}return a.setAttribute("normal",new Kt(c,3)),a.normalizeNormals(),a}function Ar(i,t=3,e=0){let n=Zo(i),s=[],r=(l,h,f=7)=>{let u=l.map((d,x)=>{let p=l[Math.min(l.length-1,x+1)],g=l[Math.max(0,x-1)],y=new G(p[0]-g[0],(p[1]-g[1])*8,p[2]-g[2]).normalize(),S=new G(1,0,0).cross(y).normalize(),_=y.clone().cross(S);return[...Array(f+1)].map((M,v)=>{let b=-v/f*Math.PI*2;return[d[0]+(S.x*Math.cos(b)+_.x*Math.sin(b))*h[x],d[1]+(S.y*Math.cos(b)+_.y*Math.sin(b))*h[x]*.12,d[2]+(S.z*Math.cos(b)+_.z*Math.sin(b))*h[x]]})}),m=new ie;m.sheet("#fff",u),s.push(m.list[0])},o=Math.cos(i)*e,a=Math.sin(i)*e;r([[0,0,0],[o*.1,.07,a*.1],[o*.6,.45,a*.6],[o*.7,1,a*.7]],[1.35,.92,.72,.42]);for(let l=0;l<t;l++){let h=l/t*Math.PI*2+n(),f=2.4+n();r([[o*.6,.5+n()*.12,a*.6],[o*.6+Math.cos(h)*f*.5,.76,a*.6+Math.sin(h)*f*.5],[o*.7+Math.cos(h)*f,1.02,a*.7+Math.sin(h)*f]],[.46,.34,.2],5)}let c=Vo(s,!1);return c.deleteAttribute("color"),c}function Oe(i,t,e,n,s,r,o=0,a=3){let c=(l,h,f,u,m)=>{let d=l.attributes.sh?l.attributes.sh.array:null;if(i.add(l.scale(u,m,u),h,e,f,n,a,0,0,1),d){let x=i.list[i.list.length-1].attributes.color.array;for(let p=0;p<d.length;p++)x[p*3]=Math.min(1,x[p*3]*d[p]),x[p*3+1]=Math.min(1,x[p*3+1]*d[p]),x[p*3+2]=Math.min(1,x[p*3+2]*d[p])}};if(t==="pine"){c(Ar(a,0,1.6),"#7a5a43",o,s*.11,s*2),c(M0(a),r||Xt.pine,o,s*1.5,s*2.5);return}if(t==="bush"){c(_i.bush(a),r||Xt.hedge,o+s*.5,s,s);return}c(Ar(a,3),"#7a5a43",o,s*.13,s*1.45),c(_i[t==="cherry"?"cherry":"round"](a,s<.12),r||Xt.leaf,o+s*1.75,s*.95,s*.95)}function rn(i,t,e,n,s=.5,r=28){return[...Array(r)].map((o,a)=>{let c=(a+.5)/r*Math.PI*2,l=Math.cos(c),h=Math.sin(c),f=u=>Math.sign(u)*Math.pow(Math.abs(u),s);return[i*f(l),e+t*f(h),n]})}var rs=(i,t,e,n,s,r=0)=>i.addM(Object.assign(os(t.isBufferGeometry?t:t.build()),{under:t.under}),null,new pe().makeRotationY(r).setPosition(e,n,s));function os(i){let t=i.index?i.toNonIndexed():i,e=ko(t,1e-4),n=e.attributes.color,s=e.attributes.sh;return{pos:e.attributes.position.array,nor:e.attributes.normal.array,idx:e.index.array,col:n?n.array:null,sh:s?s.array:null}}var Ke="#cf4630",as="#a8321f",cs="#dcb44c",Bi="#c2bbab",Is="#a49d8d",Hi="#f6f0e0",Jo="#4f8f7b",Ad="#4a5058",zi="#8a5c3c",T0="#5f3f2a",wd=(i,t,e,n=16,s=0)=>[...Array(n+1)].map((r,o)=>{let a=Math.PI*o/n;return[-Math.cos(a)*i,s+Math.sin(a)*t,e]});function E0(i,t,e,n,s=1,r=Ke){i.at(t,e,n,0,()=>{for(let c of[-1,1]){i.cyl(Bi,.1*s,.09*s,.03*s,c*.44*s,-.012*s,0,18),i.cyl("#2d2f31",.066*s,.063*s,.1*s,c*.44*s,.018*s,0,18);for(let h=0;h<7;h++){let f=h/7,u=c*(.44-.03*(f+.5/7))*s;i.add(new Te((.052-.008*(h+1)/7)*s,(.052-.008*h/7)*s,.83/7*s+.001,18,1,!0),r,u,(.1+.83*(h+.5)/7)*s,0,0,0,c*.036,1)}i.box(as,.026*s,.03*s,.11*s,c*.475*s,.725*s,0,.004)}i.box(r,1.12*s,.058*s,.05*s,0,.71*s,0,.008);let o=16,a=c=>.012*Math.abs(c)+.085*Math.pow(Math.abs(c),3.2);for(let c=0;c<o;c++){let l=c/o*2-1,h=(c+1)/o*2-1,f=.7*s,u=[l*f,(.925+a(l))*s,0],m=[h*f,(.925+a(h))*s,0],d=(x,p)=>[x[0],x[1]+p*s,0];Math.abs(l+h)<1.8&&i.bar(r,d(u,0),d(m,0),.085*s,.052*s),i.bar("#2f3a38",d(u,.044),d(m,.044),.12*s,.038*s),i.bar(ee(Jo,"#ffffff",.08),d(u,.068),d(m,.068),.14*s,.014*s)}for(let c of[-1,1])i.bar("#2f3a38",[c*.7*s,(.925+.097+.03)*s,-.062*s],[c*.7*s,(.925+.097+.03)*s,.062*s],.012*s,.05*s);i.box("#2f3a38",.12*s,.13*s,.03*s,0,.775*s,0,.004),i.box(cs,.09*s,.1*s,.036*s,0,.79*s,0,.003),i.box("#23443c",.07*s,.08*s,.04*s,0,.8*s,0,.003)})}function Ps(i,t,e,n,s=1){i.at(t,e,n,0,()=>{i.add(new Te(.045*s,.055*s,.03*s,6),Bi,0,.012*s,0),i.cyl(Bi,.022*s,.018*s,.11*s,0,.026*s,0,10),i.add(new Te(.045*s,.028*s,.022*s,6),Bi,0,.146*s,0),i.box("#f6e6b0",.036*s,.045*s,.036*s,0,.156*s,0);for(let r of[-1,1])for(let o of[-1,1])i.box(Bi,.012*s,.047*s,.012*s,r*.021*s,.156*s,o*.021*s);i.add(new Te(.012*s,.068*s,.036*s,6),Is,0,.22*s,0),i.ball(Bi,.014*s,0,.246*s,0,1.3,1,1,1)})}function S0(i,t,e,n,s,r,o=.05){let a=e-t,c=s-n,l=Math.max(2,Math.round(c/.085)),h=c/l;i.box("#8a8375",a,c+.1,o,(t+e)/2,n-.1,r-o/2,.004);for(let f=0;f<l;f++){let u=t,m=f*5;for(;u<e-.01;){let d=.11+(m*7+f*3)%5*.022;e-u-d<.06&&(d=e-u),i.box([Bi,"#b3ab9a","#cbc4b4","#a8a090"][(m*3+f)%4],d-.008,h-.007,.034,u+d/2,n+f*h,r,0),u+=d,m++}}i.box("#d6cfbf",a+.02,.034,o+.05,(t+e)/2,s-.004,r-o/2+.01,.006)}function Ko(i,t,e,n,s,r={}){let o=r.post||Ke,a=ee(o,"#2a120c",.3),c=r.base==null?.07:r.base,l=r.floor==null?.07:r.floor,h=c+l;if(c&&(i.box(Is,t+.2,c+.1,e+.2,0,-.1,0,.01),i.box("#d9d2c2",t+.24,.022,e+.24,0,c-.014,0,.006)),l){for(let p=0;p<=n;p++)for(let g of[-1,1])i.box(a,.022,l,.022,(p/n-.5)*(t+.12),c,g*(e/2+.06));i.box(r.deck||"#b98a5c",t+.18,.02,e+.18,0,h-.02,0,.004),i.box(a,t+.19,.018,e+.19,0,h-.036,0)}let f=p=>(p/n-.5)*t,u=s-.03;for(let p=0;p<=n;p++)for(let g of r.open?[-1,1]:[-1,1])i.cyl(o,.017,.016,s,f(p),h,g*e/2,12),i.box(Bi,.05,.012,.05,f(p),h-.004,g*e/2,.003);let m=Math.max(1,Math.round(e/(t/n)));for(let p=1;p<m;p++)for(let g of[-1,1])i.cyl(o,.016,.015,s,g*t/2,h,(p/m-.5)*e,12);if(!r.open){i.box(Hi,t-.02,u,e-.024,0,h,0,.003);for(let p of[-1,1])for(let g=0;g<n;g++){let y=(f(g)+f(g+1))/2,S=t/n-.05,_=p*(e/2-.008),M=n%2?g===(n-1)/2:!1;if(!(M&&p>0&&r.gate))if(M){i.box(r.doorC||as,S,u*.82,.014,y,h,_,.002),i.box("#23292c",.004,u*.8,.017,y,h,_);for(let v=0;v<3;v++)i.box(cs,S*.9,.006,.0165,y,h+u*(.2+v*.25),_)}else{i.box(r.lattice||"#2f6b52",S,u*.4,.012,y,h+u*.36,_);let v=Math.max(4,Math.round(S/.022));for(let b=0;b<v;b++)i.box(ee(r.lattice||"#2f6b52","#ffffff",.25),.007,u*.4,.018,y+((b+.5)/v-.5)*S,h+u*.36,_);i.box(o,S+.02,.014,.02,y,h+u*.33,_)}}for(let p of[-1,1])for(let g=0;g<m;g++)i.box(r.lattice||"#2f6b52",.014,u*.36,e/m-.06,p*(t/2-.008),h+u*.38,((g+.5)/m-.5)*e)}for(let p of r.open?[s-.03]:[.02,s*.8,s-.024])for(let g of[-1,1])i.box(o,t+.06,.018,.026,0,h+p,g*e/2,.003),i.box(o,.026,.018,e+.06,g*t/2,h+p,0,.003);let d=h+s;for(let p of[-1,1])for(let g=0;g<=n*2;g++){let y=(g/(n*2)-.5)*t;i.box(g%2?Hi:o,.032,.02,.05,y,d,p*(e/2+.008),.003),i.box(o,.05,.014,.075,y,d+.019,p*(e/2+.018),.003),i.box(cs,.014,.012,.006,y,d+.02,p*(e/2+.058))}if(i.box(a,t+.1,.034,e+.1,0,d,0,.004),r.rail){let p=t/2+.075,g=e/2+.075,y=r.gap||.14,S={top:o,post:o,pitch:.07};for(let[_,M]of[[[-p,g],[-y,g]],[[y,g],[p,g]],[[-p,-g],[p,-g]],[[-p,-g],[-p,g]],[[p,-g],[p,g]]])Ve(i,_,M,h,.052,S);for(let _ of[-1,1])for(let M of[-1,1])i.ball(cs,.013,_*p,h+.07,M*g,1.3,1,1,1)}r.steps&&ri(i,"#c9c2b2",r.steps,0,0,e/2+.1+h*1.25,h,e/2+.09,Math.max(2,Math.round(h/.036)),{base:-.05});let x=r.roof||{};return Cs(i,t+(x.ox||.3),e+(x.oz||.34),x.h||.26,0,d+.03,0,x.c||Jo,Object.assign({wood:a,wall:Hi},x)),d}function Rd(i){let t=new ie,e=-.86;t.box("#d8d0bd",1.5,.03,.98,0,-.015,.02,.006);for(let a=0;a<9;a++)for(let c=0;c<3;c++)t.box(["#e3dccb","#cfc7b3","#dad2c0"][(a*2+c)%3],.13,.008,.1,(c-1)*.136+(a%2?.03:-.03),.013,.48-a*.106,.002);t.at(0,.015,.02,0,()=>Ko(t,.54,.4,3,.2,{open:!0,rail:!0,base:.05,floor:.06,steps:.2,roof:{h:.23,ox:.28,oz:.3,gable:.62}})),t.at(.56,.015,.28,0,()=>{t.box(Bi,.16,.05,.1,0,0,0,.008),t.box("#7fc0cf",.13,.004,.07,0,.049,0);for(let a of[-1,1])for(let c of[-1,1])t.box(zi,.014,.17,.014,a*.09,0,c*.06);Cs(t,.3,.24,.09,0,.165,0,Jo,{gable:1,lite:!0,th:.016,wood:zi})});for(let a of[-1,1])for(let c of[.42,.16,-.3])a>0&&c>.1||Ps(t,a*.62,.01,c,1.05);let n=13,s=-.42,r=e-.04;ri(t,"#d3ccbc",.52,0,0,s,i,r,n,{base:-.05});for(let a of[-1,1]){let c=a*.3;t.tris(Is,a>0?[[[c+.04,-.05,s+.04],[c+.04,-.05,r],[c+.04,i+.03,r]],[[c+.04,-.05,s+.04],[c+.04,i+.03,r],[c+.04,.05,s+.04]]]:[[[c-.04,-.05,s+.04],[c-.04,i+.03,r],[c-.04,-.05,r]],[[c-.04,-.05,s+.04],[c-.04,.05,s+.04],[c-.04,i+.03,r]]]),t.bar("#d9d2c2",[c,.045,s+.05],[c,i+.035,r],.08,.05),t.box("#d9d2c2",.09,.09,.07,c,-.03,s+.06,.01);for(let l=0;l<=5;l++){let h=l/5;t.box(as,.012,.09,.012,c,h*i+.06,s+(r-s)*h)}t.bar(Ke,[c,.15,s],[c,i+.15,r],.014,.014)}S0(t,-1.16,-.34,0,i,e+.02),S0(t,.34,1.16,0,i,e+.02),t.at(-1.16,0,e-.62,-Math.PI/2,()=>S0(t,-.62,.64,.1,i,0)),t.at(1.16,0,e-.62,Math.PI/2,()=>S0(t,-.64,.62,.1,i,0)),t.box("#e6dfcd",2.3,.03,1.3,0,i-.02,e-.63,.004),t.box("#cfc7b5",.34,.008,1,0,i+.008,e-.5),t.at(0,i+.01,e-.17,0,()=>{t.box(Is,.72,.03,.3,0,0,0,.006);for(let c of[-.29,-.1,.1,.29])for(let l of[-.1,.1])t.cyl(Ke,.018,.017,.2,c,.03,l,12);for(let c of[-1,1]){t.box(Hi,.17,.17,.012,c*.195,.03,0),t.box(Hi,.012,.17,.18,c*.285,.03,0);for(let l=0;l<6;l++)t.box(as,.007,.12,.01,c*.195+(l-2.5)*.026,.04,.1);t.box(Ke,.18,.014,.016,c*.195,.16,.1)}for(let c of[-.1,.1]){t.box(Ke,.66,.02,.028,0,.23-.03,c,.003);for(let l=0;l<9;l++)t.box(l%2?Hi:Ke,.034,.022,.05,(l-4)*.074,.23-.008,c*1.08,.003),t.box(Ke,.05,.014,.08,(l-4)*.074,.23+.012,c*1.2,.003)}t.box(as,.76,.022,.36,0,.23+.026,0,.004),Ve(t,[-.37,.17],[.37,.17],.23+.048,.045,{top:Ke,post:Ke,pitch:.05}),Ve(t,[-.37,-.17],[.37,-.17],.23+.048,.045,{top:Ke,post:Ke,pitch:.05});for(let c of[-1,1])Ve(t,[c*.37,-.17],[c*.37,.17],.23+.048,.045,{top:Ke,post:Ke,pitch:.05});t.at(0,.23+.048,0,0,()=>Ko(t,.56,.2,5,.14,{base:0,floor:0,roof:{h:.23,ox:.36,oz:.36,gable:.7}})),t.box("#2f3a38",.09,.07,.02,0,.23+.12,.13,.004),t.box(cs,.06,.045,.024,0,.23+.133,.13,.003)});let o=(a,c,l,h)=>t.at(a,i+.01,c,h,()=>{let f=Math.round(l/.11);t.box(Is,l,.03,.15,0,0,0,.004),t.box(Hi,l-.01,.15,.012,0,.03,-.045);for(let u=0;u<=f;u++)for(let m of[-.05,.052])t.cyl(Ke,.011,.011,.155,(u/f-.5)*(l-.02),.03,m,8);for(let u=0;u<f;u+=2)t.box("#2f6b52",.07,.055,.016,((u+.5)/f-.5)*(l-.02),.085,-.045);t.box(Ke,l,.014,.022,0,.172,.052),Cs(t,l+.08,.26,.085,0,.18,0,Jo,{gable:1,lite:!0,flare:.12,th:.016,wood:as,pitch:.05})});for(let a of[-1,1])o(a*.72,e-.17,.7,0),o(a*1.02,e-.62,.8,a>0?-Math.PI/2:Math.PI/2);t.at(0,i+.01,e-.84,0,()=>{let a=Ko(t,.98,.4,5,.2,{rail:!0,base:.05,floor:.07,steps:.26,gap:.16,roof:{h:.36,ox:.4,oz:.42,gable:.64,flare:.22}});for(let c of[-1,1])t.cyl(Ke,.015,.015,a-.01,c*.17,0,.37,12);t.box(Ke,.4,.022,.024,0,a-.045,.37,.003),Cs(t,.52,.2,.06,0,a-.022,.36,Jo,{gable:1,lite:!0,th:.016,flare:.3,wood:as});for(let c of[-1,1])for(let l of[0,1])t.bar(cs,[c*.3,a+.4,0],[c*(.3+(l?.05:-.05)),a+.5,0],.012);for(let c=-2;c<=2;c++)t.cyl(cs,.014,.014,.05,c*.11,a+.418,-.025,8,Math.PI/2)});for(let a of[-1,1])Ps(t,a*.4,i+.01,e-.42,1),Oe(t,"pine",a*.86,e-1.12,.13,null,i,4+a),Oe(t,"bush",a*.62,e-.02,.05,"#5d8f48",i,11+a);return t}function Cd(){let i=new ie,t=(s,r)=>[...Array(40)].map((o,a)=>{let c=a/40*Math.PI*2,l=s*(1+.07*Math.sin(c*3+.6)+.05*Math.cos(c*2));return[Math.cos(c)*l,r,Math.sin(c)*l*.68]}),e=(s,r)=>{let o=t(s,r);return o.push(o[0]),o};i.sheet("#4fa3b5",[e(.001,.012),e(.4,.012),e(.62,.012)],!0),i.sheet("#7cc6cf",[e(.5,.0145),e(.62,.0145)],!0),i.sheet("#8a8474",[e(.62,0),e(.63,.05)],!1),t(.66,.02).forEach(([s,,r],o)=>{o%40!==0&&i.ball(["#b9b2a2","#a39c8c","#cbc4b4"][o%3],.036+o%4*.006,s,.018,r,.7,1.1,1,1)});for(let[s,r,o]of[[-.3,.12,.05],[-.22,.2,.035],[.22,-.18,.045],[.32,-.1,.035],[.28,.2,.04]])i.cyl("#5f9e4e",o,o,.004,s,.015,r,14),o>.04&&(i.ball("#f3b3c6",.016,s+.012,.03,r,.8,1,1,1),i.ball("#ffffff",.009,s+.012,.04,r,1,1,1,1));let n=s=>[(s-.5)*.92,.02+.17*Math.sin(Math.PI*s),0];for(let s=0;s<14;s++){let r=n(s/14),o=n((s+1)/14);i.at(0,0,0,0,()=>{i.bar(s%2?"#c99a68":"#b98a5c",r,o,.17,.018);for(let a of[-1,1])i.bar(Ke,[r[0],r[1]+.075,a*.085],[o[0],o[1]+.075,a*.085],.013),i.bar(as,[r[0],r[1]+.036,a*.085],[o[0],o[1]+.036,a*.085],.009),s%2===0&&i.box(Ke,.013,.085,.013,r[0],r[1],a*.085)})}for(let s of[-1,1])for(let r of[-1,1])i.box(Ke,.022,.12,.022,s*.46,0,r*.085,.004),i.ball(cs,.015,s*.46,.13,r*.085,1.2,1,1,1);return Oe(i,"pine",.52,-.42,.13,null,0,6),Oe(i,"cherry",-.5,-.5,.13,"#f3b9c9",0,9),i}function Id(){let i=new ie;i.box(Is,1.3,.3,1.06,0,-.27,0,.012),i.box("#d8d1c0",1.32,.022,1.08,0,.016,0,.005),i.at(0,.036,-.04,0,()=>Ko(i,.86,.58,5,.24,{post:zi,deck:"#a87a50",lattice:"#6b4a32",doorC:T0,rail:!0,base:.05,floor:.07,steps:.26,gap:.16,roof:{c:Ad,h:.4,ox:.4,oz:.42,gable:.6,flare:.24}}));for(let t of[-1,1])Ps(i,t*.5,.03,.44,1.15);return Oe(i,"pine",-.6,-.42,.13,null,.02,3),Oe(i,"round",.62,-.4,.12,"#cc6b38",.02,5),i}function Pd(){let i=new ie;i.box(Is,.86,.3,.42,0,-.27,0,.012);for(let t of[-.27,-.09,.09,.27])for(let e of[-.09,.09])i.cyl(zi,.018,.017,.23,t,.03,e,12);for(let t of[-1,1]){i.box(Hi,.16,.19,.012,t*.18,.03,0),i.box(Hi,.012,.19,.16,t*.265,.03,0);for(let e=0;e<5;e++)i.box(T0,.008,.15,.01,t*.18+(e-2)*.03,.03,.09)}return i.box(T0,.68,.024,.3,0,.26,0,.004),Ve(i,[-.33,.145],[.33,.145],.282,.042,{top:zi,post:zi,pitch:.05}),Ve(i,[-.33,-.145],[.33,-.145],.282,.042,{top:zi,post:zi,pitch:.05}),i.at(0,.282,0,0,()=>Ko(i,.5,.18,3,.13,{post:zi,lattice:"#6b4a32",doorC:T0,base:0,floor:0,roof:{c:Ad,h:.24,ox:.36,oz:.36,gable:.66,flare:.24}})),i}function Sh(i,t,e=!1){let n=new ie;if(e)return oy(n,t[1]<0?-1:1),n;let s=2,r=.54,o=.215,a=.05+o*3,c=i.wall||"#f7f1e2",l="#fffdf6",h=i.bays||8;n.box("#b9b2a4",s+.05,.3,r+.05,0,-.26,0,.008),n.box(c,s,a,r,0,0,0,.012),n.box(ee(c,"#7d766a",.4),s+.012,.05,r+.012,0,0,0,.004);let f=i.tower*s,u=(d,x)=>x>0&&(Math.abs(d)<.2||Math.abs(d-f)<.17);for(let d of[1,-1]){for(let x=0;x<3;x++){let p=.05+x*o;n.box(l,s+.02,.016,.05,0,p+o-.022,d*(r/2+.014),.003),n.box("#e0dac9",s+.01,.012,.026,0,p+.052,d*(r/2+.006));for(let g=0;g<h;g++){let y=((g+.5)/h-.5)*(s-.06);if(u(y,d))continue;let S=(s-.06)/h-.045;n.box(Xt.glass,S,.112,.01,y,p+.064,d*(r/2-.001)),n.box(Xt.glassHi,S,.03,.0112,y,p+.142,d*(r/2-.001));for(let _ of[-.5,-.17,.17,.5])n.box(l,.007,.114,.018,y+_*S,p+.063,d*r/2);n.box(l,S,.007,.018,y,p+.138,d*r/2),(g*5+x*3)%7===2&&n.box("#f3ead0",S*.3,.1,.0116,y-S*.33,p+.07,d*(r/2-.001))}}for(let x=0;x<=h;x++){let p=(x/h-.5)*(s-.05);u(p,d)||n.box(l,.03,a,.036,p,0,d*(r/2+.008),.004)}}for(let d of[-1,1])for(let x=0;x<3;x++)Zt(n,.12,.1,d*s/2,.05+x*o+.12,-.12,d>0?1:2);for(let d=0;d<3;d++){let x=.05+d*o,p=s/2+.075;d&&(n.box("#9fa8a6",.14,.014,.2,p,x-.007,.13,.002),Ve(n,[p+.065,.03],[p+.065,.23],x,.07,{top:"#8d9795",post:"#8d9795"}),n.bar("#9fa8a6",[p,x-.004,.03],[p,x-o+.01,-.2],.1,.014),n.bar("#8d9795",[p+.06,x+.07,.03],[p+.06,x-o+.08,-.2],.01)),qn(n,s/2,x,.14,{ry:Math.PI/2,w:.07,h:.14,color:"#7a94a0"})}n.box(c,.42,.24,.12,0,0,r/2+.05,.008),n.box("#33424c",.32,.16,.012,0,.022,r/2+.108);for(let d of[-.12,-.04,.04,.12])n.box(Xt.glassHi,.066,.13,.014,d,.026,r/2+.108,.002);n.box(i.roof,.54,.026,.24,0,.23,r/2+.12,.006);for(let d of[-.23,.23])n.box(l,.026,.23,.026,d,0,r/2+.21,.004);n.box("#cfc9bb",.56,.02,.24,0,0,r/2+.16,.004);for(let d=1;d<3;d++)Zt(n,.24,.1,0,.05+d*o+.12,r/2,0,{n:3});n.box(i.acc,.3,a+.26,.42,f,0,.1,.012),n.box(l,.34,.03,.46,f,a+.255,.1,.006),n.box(Xt.glass,.09,a-.16,.012,f,.1,.309);for(let d=0;d<=7;d++)n.box(l,.1,.008,.018,f,.1+d*(a-.16)/7,.31);for(let d of[-1,1])n.box(l,.01,a-.15,.02,f+d*.05,.095,.31);n.cyl("#3b444a",.082,.082,.018,f,a+.125,.313,28,Math.PI/2),n.cyl("#fffdf4",.07,.07,.024,f,a+.122,.313,28,Math.PI/2);for(let d=0;d<12;d++){let x=d*Math.PI/6;n.box("#3b444a",.005,.01,.003,f+Math.sin(x)*.056,a+.129+Math.cos(x)*.056,.3265)}n.bar("#22292e",[f,a+.134,.328],[f+.028,a+.158,.328],.004,.007),n.bar("#22292e",[f,a+.134,.3285],[f-.012,a+.182,.3285],.004,.005),n.box("#cfd2ca",s-.05,.012,r-.05,0,a,0);for(let d of[-1,1])n.box(i.roof,s+.05,.05,.05,0,a-.006,d*r/2,.008),n.box(i.roof,.05,.05,r+.05,d*s/2,a-.006,0,.008);for(let d of[-1,1])Ve(n,[-s/2+.03,d*(r/2-.02)],[s/2-.03,d*(r/2-.02)],a+.04,.09,{top:"#b7c2bf",post:"#b7c2bf",pitch:.12});for(let d of[-1,1])Ve(n,[d*(s/2-.03),-r/2+.02],[d*(s/2-.03),r/2-.02],a+.04,.09,{top:"#b7c2bf",post:"#b7c2bf",pitch:.12});let m=f>0?-1:1;n.box("#e3e6e4",.16,.11,.14,m*.66,a+.05,-.06,.012);for(let d of[-1,1])for(let x of[-1,1])n.box("#8f989d",.012,.05,.012,m*.66+d*.06,a,-.06+x*.05);for(let d=0;d<3;d++)n.box("#c4cbca",.07,.06,.06,m*(.2+d*.1),a+.01,-.1,.006);for(let d=0;d<3;d++)n.box("#2f4d72",.13,.008,.16,m*(.2+d*.14),a+.06,.1,.002,0,.3);n.cyl("#e9ece9",.006,.005,.3,m*.9,a+.03,.14,8),n.sheet("#ffffff",[[0,1,2,3,4].map(d=>[m*.9+d*.03,a+.32,.14+Math.sin(d)*.008]),[0,1,2,3,4].map(d=>[m*.9+d*.03,a+.24,.14+Math.sin(d)*.008])],!1),n.sheet(i.roof,[[0,1,2,3,4].map(d=>[m*.9+d*.03,a+.32,.138+Math.sin(d)*.008]),[0,1,2,3,4].map(d=>[m*.9+d*.03,a+.24,.138+Math.sin(d)*.008])],!0),n.at(-1.32,0,0,0,()=>{n.box("#b9b2a4",.5+.04,.3,.74+.04,0,-.26,0,.008),n.box("#f1e8d4",.5,.34,.74,0,0,0,.01);for(let S of[-1,1])for(let _=0;_<=5;_++)n.box(l,.022,.34,.026,S*.5/2,0,(_/5-.5)*(.74-.03),.004);for(let S of[-1,1])for(let _=0;_<5;_++)n.box(Xt.glass,.012,.07,.74/5-.045,S*.5/2,.34-.11,((_+.5)/5-.5)*(.74-.03)),n.box(l,.018,.008,.74/5-.045,S*.5/2,.34-.079,((_+.5)/5-.5)*(.74-.03));let g=(S,_,M)=>wd(S,_,M,16,.34-.004),y=[...Array(7)].map((S,_)=>(_/6-.5)*(.74+.09));n.sheet(i.roof,y.map(S=>g(.5/2+.05,.16,S)),!1);for(let S of[-1,1]){let _=S*.415;n.sheet(l,[g(.5/2+.05,.16,_),g(.5/2+.026,.138,_)],S<0);let M=g(.5/2,.138,S*.74/2);for(let v=0;v<16;v++)n.tris("#f1e8d4",[S>0?[M[v+1],M[v],[0,.34-.004,S*.74/2]]:[M[v],M[v+1],[0,.34-.004,S*.74/2]]]);n.box(Xt.glass,.2,.05,.012,0,.34+.03,S*.74/2),n.box(l,.21,.007,.018,0,.34+.052,S*.74/2)}for(let S=0;S<=7;S++){let _=wd(.303,.164,(S/7-.5)*.81,12,.338);for(let M=0;M<12;M++)n.bar(ee(i.roof,"#ffffff",.2),_[M],_[M+1],.01,.007)}n.box("#7a94a0",.2,.2,.014,0,0,.74/2+.004,.003),n.box(l,.006,.2,.018,0,0,.74/2+.004),n.box(i.roof,.28,.02,.12,0,.215,.74/2+.05,.004);for(let S of[-.16,.16])Zt(n,.07,.08,S,.13,.74/2,0);n.box(i.roof,.1,.016,.14,.5/2+.04,.2,.02,.003)});for(let d of[-1,1])n.box("#c8b89a",.06,.14,.06,d*.24,0,.72,.008),n.box(l,.072,.014,.072,d*.24,.138,.72,.003),n.box("#cfc6b2",d<0?.9:.62,.075,.034,d*(d<0?.74:.6),0,.72,.006);n.box("#3f4a50",.006,.05,.03,-.24,.07,.753);for(let d=0;d<8;d++)n.box("#6d7a80",.006,.1,.008,.02+d*.026,.004,.7);n.box("#6d7a80",.2,.007,.01,.11,.1,.7),n.box("#d9d2c0",.3,.01,.42,0,0,.55,.002);for(let[d,x,p]of[[-.88,.6,.13],[-.52,.58,.12],[.5,.58,.125],[.84,.56,.13]])Oe(n,i.tree==="green"?"round":"cherry",d,x,p,i.tree==="green"?"#6cab54":"#f3b9c9",0,Math.round(d*20+40));for(let d of[-.7,.28,.66])Oe(n,"bush",d,.4,.045,"#5d9a4c",0,Math.round(d*30+60));return n}function oy(i,t){i.box("#8d8372",1.84+.06,.3,1.12+.06,0,-.285,0,.008),i.box("#d3b487",1.84,.02,1.12,0,.004,0,.003);let s=(a,c,l,h,f=.4)=>{let u=m=>[...Array(49)].map((d,x)=>{let p=x/48*Math.PI*2;return[Math.cos(p)*m+(Math.cos(p)>=0?f:-f),l,Math.sin(p)*m]});i.sheet(h,[u(a),u(c)],!0)};s(.28,.45,.0262,"#c08a5c");for(let a of[.28,.336,.394,.45])s(a-.004,a+.004,.0275,"#fdfaf0");i.box("#fdfaf0",.006,.002,.17,.1,.0262,.365),i.box("#fdfaf0",.006,.002,.5,0,.0245,0),s(.088,.095,.0265,"#fdfaf0",0);for(let a of[-1,1]){let c=a*.58;for(let l of[-.09,.09])i.cyl("#ffffff",.006,.006,.1,c,.024,l,8),i.bar("#e9ece9",[c,.122,l],[c+a*.06,.026,l],.005);i.bar("#ffffff",[c,.124,-.094],[c,.124,.094],.012);for(let l=1;l<5;l++)i.bar("#dfe4e2",[c,.122,-.09+l*.036],[c+a*.06,.026,-.09+l*.036],.0025)}for(let a=0;a<4;a++)i.cyl("#8f989d",.006,.006,.07+(a>1?.03:0),-.3+a*.11,.02,-.51,8);i.bar("#8f989d",[-.3,.088,-.51],[-.19,.088,-.51],.008),i.bar("#8f989d",[-.08,.118,-.51],[.03,.118,-.51],.008);let r="#5f8f78",o=(a,c,l,h)=>{Ve(i,a,c,.02,l,{top:r,post:r,pitch:h});let f=Math.round(l/.035);for(let u=1;u<f;u++)i.bar(ee(r,"#ffffff",.25),[a[0],.02+u*l/f,a[1]],[c[0],.02+u*l/f,c[1]],.003)};o([-1.84/2,t*1.12/2],[1.84/2,t*1.12/2],.11,.14);for(let a of[-1,1])o([a*1.84/2,-1.12/2],[a*1.84/2,1.12/2],.11,.14);o([1.84/2-.42,t*(1.12/2-.002)],[1.84/2,t*(1.12/2-.002)],.24,.14),o([1.84/2-.002,t*(1.12/2-.36)],[1.84/2-.002,t*1.12/2],.24,.12);for(let a of[-.82,-.6])Oe(i,"round",a,t*.46,.1,"#69a657",.02,Math.round(a*40+90))}function Nd(i){let s="#9b4c3b",r="#f3ead6";i.box("#b9b2a4",.86+.05,.34,1.7+.05,0,-.3,0,.01),i.box(r,.86,.44,1.7,0,0,0,.014),i.box("#b98a6a",.86+.014,.1,1.7+.014,0,0,0,.005),i.box("#fffaf0",.86+.02,.016,1.7+.02,0,.1,0,.003),Nn(i,1.7+.16,.86+.16,.3,0,.44-.01,0,s,{ry:Math.PI/2,end:.8});for(let o of[-1,1])for(let a=-2;a<=2;a++)o>0&&Math.abs(a)<1||Zt(i,.15,.19,o*.86/2,.255,a*.32,o>0?1:2,{bar:.2});for(let o of[0,3])for(let a of[-.22,.22])Zt(i,.15,.19,a,.255,(o?-1:1)*1.7/2,o,{bar:.2});for(let o of[-1,1])for(let a of[-.42,.42])i.at(o*.27,.44+.09,a,o>0?Math.PI/2:-Math.PI/2,()=>{i.box(r,.13,.1,.13,0,0,0,.004),Zt(i,.07,.055,0,.052,.066,0,{noSill:!0}),Nn(i,.19,.2,.06,0,.096,.01,s)});i.at(.86/2+.1,0,0,Math.PI/2,()=>{i.box(r,.54,.4,.2,0,0,-.02,.01),i.tris(r,[[[-.29,.4,.081],[.29,.4,.081],[0,.62,.081]]]);let o=[[-.33,.375],[0,.65],[.33,.375]];for(let a=0;a<2;a++){let[c,l]=[o[a],o[a+1]];for(let h=0;h<5;h++)i.bar(h%2?"#a9553f":s,[c[0],c[1],-.4+h*.105],[l[0],l[1],-.4+h*.105],.107,.03);i.bar("#fffaf0",[c[0],c[1]-.012,.128],[l[0],l[1]-.012,.128],.016,.05)}i.cyl("#6e3226",.05,.05,.01,0,.475,.082,24,Math.PI/2),i.cyl("#fffdf4",.04,.04,.014,0,.473,.082,24,Math.PI/2),i.bar("#22292e",[0,.48,.0925],[.016,.492,.0925],.003),i.bar("#22292e",[0,.48,.0928],[-.006,.508,.0928],.003),i.box("#33424c",.38,.24,.012,0,.01,.081);for(let a of[-.13,0,.13])i.box(Xt.glassHi,.105,.2,.014,a,.016,.082,.002);i.box("#6b6f75",.62,.026,.26,0,.29,.19,.006);for(let a of[-.27,.27])i.cyl("#6b6f75",.012,.012,.29,a,0,.29,10);i.box("#ffffff",.34,.05,.014,0,.33,.09,.003),i.box("#d5cfc0",.7,.02,.34,0,-.004,.22,.004)})}function Ld(i){let t="#f3ead6";i.box("#b9b2a4",.32,.14,.32,0,-.08,0,.012),i.box("#b98a6a",.25,.14,.25,0,.05,0,.01),i.box(t,.21,1-.1,.21,0,.1,0,.012);for(let n of[-1,1])for(let s of[-1,1])i.box("#fffaf0",.034,1-.1,.034,n*.098,.1,s*.098,.006);i.box("#d9cdb4",.29,.034,.29,0,1-.005,0,.008),Nn(i,.32,.32,.3,0,1+.02,0,"#7a3e33",{end:1}),i.cyl("#d9b54a",.006,.004,.09,0,1+.34,0,8),i.ball("#d9b54a",.016,0,1+.36,0,1,1,1,1);for(let n=0;n<4;n++)i.at(0,0,0,n*Math.PI/2,()=>{i.cyl("#7a3e33",.084,.084,.012,0,1-.146,.106,28,Math.PI/2),i.cyl("#fffdf4",.072,.072,.018,0,1-.149,.106,28,Math.PI/2);for(let s=0;s<12;s++){let r=s*Math.PI/6;i.box("#3b444a",.005,.012,.003,Math.sin(r)*.058,1-.146+Math.cos(r)*.058,.1155)}i.bar("#22292e",[0,1-.14,.117],[.03,1-.12,.117],.004,.008),i.bar("#22292e",[0,1-.14,.1175],[-.008,1-.088,.1175],.004,.006),Zt(i,.055,.13,0,.42,.105,0,{noSill:!0})})}var ay=(i,t)=>{let e=i.attributes.position;for(let n=0;n<e.count;n++)e.setXYZ(n,...t(e.getX(n),e.getY(n),e.getZ(n)));return i.computeVertexNormals(),i};function cy(i){let t=new ie,e=ws(i);for(let n=0;n<4;n++){let s=n*1.7+e(),r=.05+e()*.07,o=Math.cos(s)*r,a=Math.sin(s)*r,c=.82+e()*.24,l=(e()-.5)*.1,h=(e()-.5)*.1;t.bar(n%2?"#8fb653":"#7da648",[o,0,a],[o+l,c,a+h],.017);for(let f of[.18,.36,.54])t.add(new Te(.0125,.0125,.008,6),"#cddb94",o+l*f,c*f,a+h*f);for(let f=0;f<4;f++){let u=.56+f*.15,m=.105-f*.016;t.ball(["#79ad4b","#8fbf58","#6a9f45","#9cc766"][(n+f)%4],m,o+l*u+(e()-.5)*.07,c*u+.02,a+h*u+(e()-.5)*.07,.72,1,1,1)}}return os(t.build())}var ly=["#b9a27c","#a08a68","#c7b48e","#93805f","#b3a07b"];function hy(i){let t=new ie,e=ws(i);for(let n=0;n<5;n++){let s=1-n*.055+(e()-.5)*.1,r=.86-n*.075+(e()-.5)*.08,o=9,a=new De;for(let c=0;c<o;c++){let l=c/o*Math.PI*2+.2,h=.5*(.93+e()*.14),f=1/Math.max(Math.abs(Math.cos(l)),Math.abs(Math.sin(l)))**.55,u=Math.cos(l)*h*s*f,m=Math.sin(l)*h*r*f;c?a.lineTo(u,m):a.moveTo(u,m)}t.add(new Ye(a,{depth:.185,bevelEnabled:!0,bevelThickness:.015,bevelSize:.02,bevelSegments:1}).rotateX(-Math.PI/2),ly[(n+i)%5],0,n*.2,0,0,0,0,.86)}return os(t.build())}function Dd(i,t){let e=new ie,n=r=>{let o=new De;return o.moveTo(-.075*r,-.27*r),o.lineTo(.075*r,-.27*r),o.quadraticCurveTo(.125*r,.03,0,.35*r),o.quadraticCurveTo(-.125*r,.03,-.075*r,-.27*r),o},s=(r,o,a,c)=>e.add(new Ye(n(r),{depth:o,bevelEnabled:!1,curveSegments:10}).rotateX(-Math.PI/2).rotateY(Math.PI),c,0,a,0,0,0,0,.9);return s(.92,.05,-.03,"#2f4c63"),s(1,.06,.018,i),s(.9,.006,.078,"#d9b98a"),e.box("#ffffff",.1,.045,.2,0,.082,-.02,.012),e.box("#3d5f78",.104,.016,.15,0,.1,-.02,0),e.cyl("#e4e4de",.007,.005,.74,0,.08,.09,6),e.bar("#d9d5c8",[0,.19,.09],[0,.19,-.22],.01),t?(e.tris("#ffffff",[[[.004,.21,.08],[.004,.21,-.22],[.004,.79,.085]],[[-.004,.21,.08],[-.004,.79,.085],[-.004,.21,-.22]]]),e.tris("#f3d5c2",[[[.004,.17,.32],[.004,.2,.11],[.004,.7,.1]],[[-.004,.17,.32],[-.004,.7,.1],[-.004,.2,.11]]])):e.bar("#5a86a8",[0,.206,.07],[0,.206,-.21],.03,.026),e.bar("#b9bdbd",[0,.8,.09],[0,.09,.33],.0035),e.bar("#b9bdbd",[0,.8,.09],[0,.09,-.26],.0035),e}function Ud({B:i,H:t,L:e,occupy:n,free:s,shade:r,label:o,slab:a,disc:c,palm:l,clearOf:h,sight:f}){let u=ws(4711),m=e.scenery.east,d=(p,g,y,S,_=0)=>rs(i,p,g,y,S,_),x=(p,g)=>h(e,p,g).d;{let[p,g]=m.shrine,y=t(p,g),S=new ie;S.box("#a49d8d",1.12,.3,.86,0,-.26,-.06,.012),S.box("#d8d1c0",1.14,.02,.88,0,.036,-.06,.004),ri(S,"#c2bbab",.5,0,-.02,.62,.05,.38,3),S.box("#8a5c3c",.66,.045,.46,0,.056,-.1,.004);for(let M of[-.29,-.1,.1,.29])for(let v of[-.29,.08])S.cyl("#a8683f",.016,.015,.25,M,.1,v,10);S.box("#f6f0e0",.56,.23,.34,0,.1,-.11,.004),S.box("#6b4a32",.2,.17,.012,0,.1,.064,0);for(let M=-3;M<=3;M++)S.box("#4a3222",.006,.16,.014,M*.026,.1,.066,0);Cs(S,.66,.5,.3,0,.35,-.1,"#4f8f7b",{ox:.3,oz:.34,gable:.6,flare:.22});for(let M of[-1,1])Ps(S,M*.44,.05,.28,1.05);d(S,p,y,g),r(p,g,.75),n(p,g,.85);let _=g+1.12;d((M=>(E0(M,0,0,0,.62,"#f4f1ea"),M))(new ie),p,t(p,_),_),n(p,_,.4);for(let M=g+.72;x(p,M)>.66;M+=.155){let v=new ie;v.box(Math.round(M*13)%2?"#d5cfbf":"#c5beac",.36,.05,.14,0,-.02,0,.006),d(v,p,t(p,M),M),n(p,M,.2)}o("\u938C\u5009\u5BAE",p,y+1,g)}{let[p,g]=e.scenery.temples[e.scenery.temples.length-1],y=[3,8,21,34].map(cy);n(p,g,.95);for(let S=0,_=0;S<900&&_<74;S++){let M=p-2.7+u()*4.5,v=g-1.6+u()*3.1,b=.86+u()*.42,T=t(M,v);Math.abs(M-p)<.62&&v>g-.8||x(M,v)<.86||!s(M,v,.05)||!f(M,v,T+1.02*b,.1)||(i.add(y[Math.floor(u()*4)],null,M,T-.02,v,b,b,b,u()*6,.03),n(M,v,.13),r(M,v,.2,.22),_++)}o("\u7AF9\u306E\u5BFA",p,t(p,g)+1.3,g)}{let p=[],g=[2,6,11,15].map(hy),y=Hn(new en(1,1));for(let[_,M]of[["T97","T98"],["T98","T99"],["T99","T100"],["T100","T101"]]){let v=e.edge(_,M);for(let b=0;b<4;b++)for(let T of[-1,1])for(let[A,E]of[[1.06,.42],[1.5,.78]]){let I=v.atF((b+.5)/4),C=v.dirF((b+.5)/4),O=T*(A+u()*.07),N=I.x-C.z*O,H=I.z+C.x*O,J=.4+u()*.08,K=.56+u()*.12;if(T>0&&E>.5&&u()<.4)continue;let at=t(N,H)-.06,nt=E*(.82+u()*.3)*(T>0?.8:1);if(!(x(N,H)<.76||!s(N,H,.02))){for(;nt>.16&&!f(N,H,at+nt,J*.4);)nt-=.05;nt<=.16||(i.add(g[Math.floor(u()*4)],null,N,at,H,J,nt,K,Math.atan2(C.x,C.z)+(u()-.5)*.24),r(N,H,J*.6,.26),u()<.75&&i.add(y,["#6f9e4a","#5f9143","#86b058"][Math.floor(u()*3)],N,at+nt,H,J*.34,.045,K*.36,Math.atan2(C.x,C.z)))}}for(let b=0;b<4;b++)for(let T of[-1,1]){let A=v.atF((b+.5)/4),E=v.dirF((b+.5)/4);for(let I of[1.06,1.5])p.push([A.x-E.z*I*T,A.z+E.x*I*T])}}for(let[_,M]of p)n(_,M,.4);let S=e.tilePos("T99");o("\u5207\u901A\u3057",S.x,S.y+.9,S.z)}{let p=e.tilePos(e.def.goalTileId),g=e.land.plaza[e.def.goalTileId],y=Je("#e6dcc6",{roughness:.95}),S=Je("#cf8f6a",{roughness:.95}),_=a(c(g-.05,1.2),p.x,p.z,.02,y,-9,40);a(c(g-.12,g-.2),p.x,p.z,.026,S,_,40);let M=["#d9534a","#f0b93c","#3f8fb8","#5fa866","#b76fa6"];for(let v=0;v<16;v++){let b=(v+.5)/16*Math.PI*2,T=p.x+Math.cos(b)*(g-.16),A=p.z+Math.sin(b)*(g-.16);if(x(T,A)<.7||Math.abs(b-Math.PI/2)<.25)continue;if(v%2){l(p.x+Math.cos(b)*(g+.12),p.z+Math.sin(b)*(g+.12),.92+u()*.2);continue}let E=new ie,I=M[v/2%5];E.cyl("#c2bbab",.035,.03,.03,0,0,0,10),E.cyl("#f4f1e8",.009,.007,.56,0,.02,0,8),E.ball("#dcb44c",.014,0,.585,0,1,1,1,1);let C=[0,.33,.66,1].map(O=>[.008+O*.21,Math.sin(O*5)*.018]);E.sheet(I,[C.map(([O,N])=>[O,.56,N]),C.map(([O,N])=>[O,.42,N])]),E.sheet(I,[C.map(([O,N])=>[O,.56,N-.002]),C.map(([O,N])=>[O,.42,N-.002])],!0),d(E,T,_+.02,A,.4),r(T,A,.06,.2)}for(let v of[.75,2.4,5.5,3.9]){let b=p.x+Math.cos(v)*(g-.42),T=p.z+Math.sin(v)*(g-.42);if(x(b,T)<.7)continue;let A=new ie;A.box("#a87a50",.3,.014,.09,0,.06,0,.003),A.box("#a87a50",.3,.06,.012,0,.085,-.045,.003);for(let E of[-.11,.11])A.box("#6d7377",.014,.06,.08,E,0,0,0);d(A,b,_+.02,T,Math.PI*1.5-v)}n(p.x,p.z,g+.6);for(let v=p.z+g-.05;v<Ie(p.x)-1.62;v+=.115){let b=new ie;b.box(Math.round(v*17)%3?"#c9a878":"#b8956a",.62,.03,.105,0,0,0,0),d(b,p.x,t(p.x,v)+.004,v),n(p.x,v,.32)}o("\u6D77\u8FBA\u306E\u5E83\u5834",p.x,_+1,p.z)}{let[p,g]=m.club,y=t(p,g),S=new ie,_=1.5,M=.62;S.box("#c9c1ae",1.96,.24,.94,0,-.2,0,.01),S.box("#e6dcc6",1.98,.016,.96,0,.036,0,0),S.box("#fbf7ee",_,.27,M,-.12,.05,-.08,.012),S.box("#fbf7ee",.72,.52,M+.02,-.5,.05,-.08,.012),Nn(S,.72,M,.2,-.5,.565,-.08,"#c9764f",{o:.07}),Nn(S,.8,M,.17,.24,.315,-.08,"#c9764f",{o:.07});for(let v of[-.72,-.5,-.28])Zt(S,.13,.13,v,.44,M/2-.068),Zt(S,.13,.12,v,.44,-M/2-.092,3);for(let v of[-.68,-.34])Zt(S,.15,.13,v,.19,M/2-.068);for(let v of[.05,.27,.49])Zt(S,.16,.15,v,.19,M/2-.078),Zt(S,.14,.12,v,.2,-M/2-.082,3);qn(S,-.51,.05,M/2-.068,{color:"#3f86a3"});for(let v=0;v<7;v++)S.add(new fe(.1,.01,.17),v%2?"#fdfaf2":"#3f8fb8",-.03+v*.1,.3,M/2-0,0,.36,0,1);for(let[v,b]of[[.1,"#f2b63c"],[.46,"#e8574a"]])S.cyl("#f4f1e8",.007,.007,.2,v,.05,.38,6),S.add(new Qn(.12,.05,10),b,v,.262,.38),S.cyl("#ffffff",.045,.045,.01,v,.115,.38,10);d(S,p,y,g),r(p,g,.95);for(let v of[-.7,0,.7])n(p+v,g,.62);o("\u6D77\u8FBA\u306E\u30C6\u30E9\u30B9",p,y+.9,g)}{let p=m.marina,g=Ie(p)+.1,y=g+1.15,S="#c4a47a",_=(T,A,E,I)=>{let C=new ie;C.box(S,E,.035,I,0,.075,0,.004),C.box("#8f7552",E*.98,.04,I*.96,0,.036,0,0);let O=Math.max(1,Math.round(Math.max(E,I)/.6));for(let N=0;N<=O;N++)for(let H of[-1,1]){let J=(N/O-.5)*.96;E>I?C.cyl("#7a6248",.016,.016,.3,J*E,-.14,H*I/2,6):C.cyl("#7a6248",.016,.016,.3,H*E/2,-.14,J*I,6)}d(C,T,0,A)};_(p,(g-.45+y)/2,.22,y-g+.45),_(p,y,4.5,.2);let M=["#ffffff","#f7f3e8","#d9e8ef","#ffffff","#f3d9c9","#ffffff"];for(let T=0;T<6;T++){let A=p-2.05+T*.82;_(A,y+.42,.1,.66),d(Dd(M[T],!1),A+.27,.012,y+.46+T%2*.05,T%3===1?Math.PI:0)}for(let[T,A,E,I]of[[11.6,15.2,.7,"#ffffff"],[8.2,14.2,2.3,"#f3d9c9"],[21.4,16.4,-.8,"#d9e8ef"]])d(Dd(I,!0),T,.012,A,E);let v=[[p+3.7,g-.1],[p+3.9,g+2.6],[p+3.1,g+3.5],[p+.4,g+3.75]],b=Hn(ay(new en(1,1),(T,A,E)=>{let I=1+.17*Math.sin(T*3.3+1)*Math.cos(E*2.9)+.1*Math.sin(A*5);return[T*I,A*I*.7,E*I]}));for(let T=0;T+1<v.length;T++){let[A,E]=[v[T],v[T+1]],I=Math.hypot(E[0]-A[0],E[1]-A[1]),C=(E[0]-A[0])/I,O=(E[1]-A[1])/I,N=new ie;N.box("#d3cec0",.24,.1,I+.2,0,.08,0,.01),N.box("#bdb7a7",.05,.05,I+.16,C*0+.095,.17,0,.004),d(N,(A[0]+E[0])/2,0,(A[1]+E[1])/2,Math.atan2(C,O));for(let H=0;H<I;H+=.17)for(let J of[-1,1]){let K=.2+u()*.07,at=.075+u()*.05;i.add(b,["#a49d8d","#8f887a","#b9b2a2"][Math.floor(u()*3)],A[0]+C*H-O*J*K,.02+u()*.03,A[1]+O*H+C*J*K,at,at,at,u()*6)}}{let[T,A]=v[3],E=new ie;E.cyl("#cfcabd",.2,.19,.12,0,.07,0,20),E.cyl("#ffffff",.09,.062,.62,0,.19,0,20),E.cyl("#d2452f",.0835,.0755,.16,0,.36,0,20),E.cyl("#d2452f",.0725,.0665,.12,0,.63,0,20),E.cyl("#e4e0d4",.095,.095,.018,0,.81,0,20),E.cyl("#bfe3f2",.045,.045,.08,0,.828,0,14),E.cyl("#d2452f",.065,.004,.06,0,.908,0,14),d(E,T,0,A)}o("\u9017\u5B50\u306E\u6E2F",p,1.1,y)}}var bi="#2b3238",Rr="#33485a",zd="#7fa6bd",Fd="#8a9197",Od=null,fy=()=>Od=Od||new Ne({vertexColors:!0,roughness:.36,metalness:.06}),Ah=i=>{let t=new te(i.build(),fy());return t.castShadow=!0,t.receiveShadow=!0,t};function Th(i,t,e,n){let{w:s,lo:r,hi:o}=n,a=(r+o)/2,c=(o-r)/2,l=e/2,h=[],f=r+(o-r)*.5,u=r+(o-r)*.84,m=(_,M)=>{let v=[];for(let b=0;b<=6;b++){let T=b/6,A=Math.sin(T*Math.PI/2),E=1-Math.cos(T*Math.PI/2);v.push(rn(s*(.7+.3*A),c*(.88+.12*A),a,t+_*(l-M*E),.42))}return[rn(.001,.001,a,t+_*l,.42),rn(s*.42,c*.6,a,t+_*l,.42)].concat(v)},d=m(-1,n.nose[0]),x=m(1,n.nose[1]).reverse();h.push(...d,rn(s,c,a,t,.42),...x),i.loft(h.reverse(),(_,M,v)=>{let b=Math.sign(v-t);return n.nose[b>0?1:0]>.03&&Math.abs(v-t)>l-n.nose[b>0?1:0]*.62&&M>f-.004&&M<u+.006?Rr:M>o-.022?n.roof||Fd:M>n.belt?n.up:n.low},[[1,o-.022],[1,n.belt],[1,f-.004],[1,u+.006]].concat([[-1,n.nose[0]],[1,n.nose[1]]].filter(_=>_[1]>.03).map(([_,M])=>[2,t+_*(l-M*.62)])));let p=u-f,g=n.windows||5,y=n.doors||[-.36,.36],S=e-.12;for(let _ of[-1,1]){for(let M of y){let v=t+M*e;i.box(ee(n.up,"#5a6066",.18),.008,o-r-.05,.082,_*s,r+.014,v,.002);for(let b of[-1,1])i.box(Rr,.009,p,.026,_*(s+.001),f,v+b*.019,.002);i.box(bi,.01,o-r-.055,.003,_*s,r+.016,v)}for(let M=0;M<g;M++){let v=t+((M+.5)/g-.5)*S;if(y.some(T=>Math.abs(v-t-T*e)<.06))continue;let b=Math.min(.095,S/g-.016);i.box(Xt.frame,.006,p+.012,b+.012,_*s,f-.006,v,.002),i.box(Rr,.01,p,b,_*s,f,v,.002),i.box(zd,.0105,p*.28,b,_*s,f+p*.68,v),i.box(Xt.frame,.012,.004,b,_*s,f+p*.66,v)}i.box(n.line||"#e8c95c",.004,.006,e-.09,_*(s+.001),n.belt-.003,t),i.box(ee(n.low,"#1d2226",.35),.006,.02,e-.1,_*(s-.008),r-.006,t),i.box("#c9cdce",.012,.006,e-.08,_*(s-.026),o-.012,t)}for(let _ of[-1,1])if(n.nose[_>0?1:0]>.03){let M=t+_*l,v=M-_*.006;i.box("#f2efe4",.09,.02,.012,0,u+.004,v-_*.008,.004),i.box(Xt.frame,.006,p*.96,.01,0,f,v+_*.002);for(let b of[-1,1])i.cyl("#fff4c8",.014,.014,.012,b*s*.52,r+(n.belt-r)*.55-.006,v,12,Math.PI/2),i.box("#d8483c",.016,.01,.008,b*s*.52,r+(n.belt-r)*.18,v),i.bar(bi,[b*s*.12,f+.002,M+_*.002],[b*s*.42,f+p*.55,M-_*.001],.004);n.lamp&&(i.cyl("#d9d2bd",.021,.021,.02,0,o-.012,v-_*.006,14,Math.PI/2),i.cyl("#fff4c8",.015,.015,.026,0,o-.015,v-_*.004,14,Math.PI/2)),i.box(bi,s*1.3,.024,.03,0,r-.022,M-_*.018,.006),i.box(Fd,.03,.016,.045,0,r-.012,M+_*.008,.004)}}function Eh(i,t,e,n=.075){i.box(bi,e*1.5,.022,.15,0,.026,t,.005);for(let s of[-1,1]){for(let r of[-1,1])i.cyl("#4a5157",.026,.026,.014,s*n,.019,t+r*.05,14,0,Math.PI/2),i.cyl("#a9b0b4",.012,.012,.018,s*n,.017,t+r*.05,10,0,Math.PI/2);i.box("#5b6369",.012,.018,.13,s*(n+.02),.022,t,.003)}}function wh(i,t,e,n){i.box("#c5cacb",.13,.026,.16,0,e-.003,t+.11,.008);for(let s=0;s<4;s++)i.box("#9aa1a5",.11,.003,.008,0,e+.023,t+.06+s*.032);if(i.box("#b4babc",.09,.016,.07,0,e-.002,t-.22,.005),!!n){for(let s of[-1,1])i.cyl("#e9e6da",.007,.007,.018,s*.05,e,t-.1,8),i.cyl("#e9e6da",.007,.007,.018,s*.05,e,t-.03,8),i.bar(bi,[s*.05,e+.018,t-.1],[s*.042,e+.062,t-.02],.005),i.bar(bi,[s*.042,e+.062,t-.02],[s*.034,e+.104,t-.08],.005);i.bar(bi,[-.05,e+.018,t-.1],[.05,e+.018,t-.1],.005),i.bar(bi,[-.042,e+.062,t-.02],[.042,e+.062,t-.02],.005),i.bar("#59626a",[-.075,e+.106,t-.08],[.075,e+.106,t-.08],.012,.005)}}var Bd=(i,t,e,n,s)=>{for(let r=-2;r<=2;r++)i.box(r%2?"#3a4147":"#4a5259",e*1.72,s-n-.04,.008,0,n+.012,t+r*.01,.003)};function Hd(){let i=new ie,t={w:.138,lo:.052,hi:.318,belt:.182,low:"#2f7a4d",up:"#f1e6bd",line:"#d9b84e",roof:"#8b9390",windows:7,lamp:!0};Th(i,-.355,.67,Object.assign({},t,{nose:[.1,.02]})),Th(i,.355,.67,Object.assign({},t,{nose:[.02,.1]})),Bd(i,0,t.w,t.lo,t.hi);for(let e of[-.56,0,.56])Eh(i,e,.12);for(let e of[-.28,.28])i.box("#454d53",.2,.026,.2,0,.03,e,.006);return wh(i,.38,t.hi,!0),wh(i,-.34,t.hi,!1),Ah(i)}function Gd(i,t,e){let n=new ie,s={w:.12,lo:.05,hi:.3,belt:.13,low:e,up:t,line:e,roof:"#9aa1a6",windows:6,doors:[-.3,0,.3]};for(let r=0;r<i;r++){let o=-r*.6;Th(n,o,.575,Object.assign({},s,{nose:[r===i-1?.07:.02,r?.02:.07]})),Eh(n,o-.19,.11),Eh(n,o+.19,.11),wh(n,o,s.hi,r%2===1),r&&Bd(n,o+.3,s.w,s.lo,s.hi)}return Ah(n)}function Vd(){let i=new ie,t=(e,n)=>{let r=[],o=l=>Math.pow(1-Math.pow(1-l,2.4),.4166666666666667);for(let l=0;l<=11;l++){let h=l/11,f=l?Math.pow(Math.sin(h*Math.PI/2),.8):.004;r.push(rn(.146*f,.152*f,-.018*(1-f),e+n*(.292-.12*(1-Math.cos(h*Math.PI/2))),1-.4*h,32))}r.push(rn(.146,.152,0,e,.6,32),rn(.146,.152,0,e-n*(.292-.015),.6,32),rn(.146*.86,.152*.86,0,e-n*.292,.6,32),rn(.001,.001,0,e-n*.292,.6,32)),i.loft(r,(l,h,f)=>(f-e)*n>.292-.105&&h>-.012&&h<.106?Rr:h>.12?"#c9ced0":h<-.105?"#7d868c":h<-.052?"#d9502a":"#f6f5f0",[[1,.12],[1,.106],[1,-.012],[1,-.052],[1,-.105],[2,e+n*(.292-.105)]]);for(let l of[-1,1]){let h=l*.1465;for(let f of[-.17,.045]){let u=e+n*f;i.box("#e4e4de",.007,.2,.082,h,-.102,u,.002);for(let m of[-1,1])i.box(Rr,.009,.088,.027,h,-.002,u+m*.019,.002);i.box(bi,.01,.196,.003,h,-.1,u)}for(let f of[-.235,-.095,-.03,.12]){let u=e+n*f,m=f===-.235?.036:.056;i.box("#ffffff",.006,.094,m+.01,h,-.006,u,.002),i.box(Rr,.0095,.084,m,h,-.001,u,.002),i.box(zd,.01,.024,m,h,.056,u)}i.cyl("#fff4c8",.013,.013,.012,l*.075,-.083,e+n*(.292-.026),12,Math.PI/2),i.box("#c83c2c",.018,.008,.01,l*.075,-.103,e+n*(.292-.03))}i.box("#f6f5f0",.007,.112,.012,0,-.01,e+n*(.292-.012),.002),i.box("#aeb5b9",.15,.022,.13,0,.143,e-n*.05,.007);for(let l of[e-n*.16,e+n*.12]){i.box("#6f787e",.05,.14,.05,0,.14,l,.008),i.box("#8d959a",.13,.022,.1,0,.146,l,.006);for(let h of[-1,1])i.cyl("#59626a",.014,.014,.05,h*.045,.166,l,10);i.box("#59626a",.028,.13,.03,0,.26,l),i.box("#454d53",.05,.03,.12,0,.32,l,.005)}};t(.3,1),t(-.3,-1);for(let e=-1;e<=1;e++)i.loft([rn(.12,.125,0,e*.008-.004,.62,24),rn(.126,.131,0,e*.008,.62,24),rn(.12,.125,0,e*.008+.004,.62,24)].reverse(),"#3f474d");return Ah(i)}function kd(i){let t=[[-.036,-.05],[-.036,-.145],[-.092,-.145],[-.11,-.128],[-.11,-.104],[-.097,-.094],[-.097,.086],[-.11,.096],[-.11,.118],[-.096,.132],[.096,.132],[.11,.118],[.11,.096],[.097,.086],[.097,-.094],[.11,-.104],[.11,-.128],[.092,-.145],[.036,-.145],[.036,-.05],[-.036,-.05]],e=[0];for(let m=1;m<i.length;m++)e.push(e[m-1]+Math.hypot(i[m].x-i[m-1].x,i[m].z-i[m-1].z));let n=[],s=[],r=[],o=[],a=new Wt,c=(m,d,x)=>[m.x-m.sz*d,m.y+x,m.z+m.sx*d];for(let m=0;m+1<t.length;m++){let[d,x]=[t[m],t[m+1]],p=Math.hypot(x[0]-d[0],x[1]-d[1]),g=-(x[1]-d[1])/p,y=(x[0]-d[0])/p,S=n.length/3;a.set(m===0||m>=18?"#59626a":y>.5?"#e6e8e8":y<-.5?"#a9b0b4":m===5||m===13?"#cfd4d6":"#dfe2e3"),i.forEach(_=>{for(let M of[d,x])n.push(...c(_,M[0],M[1])),s.push(-_.sz*g,y,_.sx*g),r.push(a.r,a.g,a.b)});for(let _=0;_+1<i.length;_++){let M=S+_*2;o.push(M,M+1,M+2,M+1,M+3,M+2)}}let l=new xe;l.setAttribute("position",new Kt(n,3)),l.setAttribute("normal",new Kt(s,3)),l.setAttribute("color",new Kt(r,3)),l.setIndex(o);let h=new ie;i.forEach((m,d)=>{if(d%3||!d||d>i.length-3)return;let x=d%12===6,p=Math.atan2(m.sx,m.sz);h.at(m.x,m.y,m.z,p,()=>{for(let g of[-1,1])h.box(x?"#8f989d":"#c6ccce",x?.012:.014,.18,x?.05:.012,g*.1,-.094,0,.002);x&&h.box("#8f989d",.2,.008,.05,0,.13,0)})});let f=l.toNonIndexed();h.list.push(f);let u=new te(h.build(),new Ne({vertexColors:!0,roughness:.5,metalness:.08}));return u.castShadow=u.receiveShadow=!0,u}function Wd(i,t,e){let n="#a3b3ad",s="#84948e",r=e+.22;i.box("#c5c1b5",.26,.12,.26,t,-.07,0,.02),i.box("#8f989d",.18,.016,.18,t,.05,0,.003);for(let c of[-1,1])for(let l of[-1,1])i.cyl("#6d767b",.008,.008,.014,t+c*.07,.066,l*.07,6);i.add(new Te(.058,.082,r-.06,16),n,t,.06+(r-.06)/2,0);for(let c of[.35,.7])i.cyl(s,.076-c*.02,.076-c*.02,.016,t,.06+(r-.06)*c,0,16);let o=new De,a=Math.sign(t);o.moveTo(a*t+.06,-.17),o.lineTo(a*t-.05,-.17),o.quadraticCurveTo(a*t-.12,-.035,.06,-.035),o.lineTo(-.13,-.03),o.lineTo(-.13,.045),o.lineTo(a*t+.06,.055),o.closePath(),i.add(new Ye(o,{depth:.07,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:1,curveSegments:8}).translate(0,0,-.035),n,0,r,0,a<0?Math.PI:0),i.box(s,.13,.05,.13,0,e+.13,0,.008);for(let c of[-1,1])i.box(s,.016,.15,.09,c*.118,e+.02,0,.004);i.box(s,.25,.024,.1,0,e+.155,0,.005)}function Xd(i,t,e){i.under=!0;let n="#2f7d74",s="#f3eee1",r="#c7ced0",o=1.9,a=-.52,c=.6;i.box("#d4d0c5",1.16,.06,o,0,-.8,0,.012),i.box("#5e666b",.36,.01,o-.04,0,-.742,0);for(let u of[-1,1]){i.box("#dcd8cd",.36,.22,o,u*.38,-.74,0,.01),i.box("#c5c0b3",.35,.006,o-.02,u*.38,a,0),i.box("#f0c43c",.028,.008,o-.04,u*.236,a+.001,0),i.box("#fbfaf4",.02,.012,o,u*.206,a-.006,0),i.box(s,.02,.11,o,u*.555,a,0,.004),i.box("#a9cad4",.008,.18,o-.02,u*.555,a+.11,0),i.box(r,.026,.012,o,u*.555,a+.29,0);for(let m=0;m<=8;m++)i.box(r,.018,.44,.018,u*.555,a,-o/2+.01+(o-.02)*m/8,.003);for(let m of[-.5,.32]){i.box("#d08a4e",.06,.014,.24,u*.5,a+.07,m,.004),i.box("#d08a4e",.012,.06,.24,u*.534,a+.09,m,.004);for(let d of[-1,1])i.box(r,.05,.07,.012,u*.5,a,m+d*.09)}i.box("#ffffff",.01,.07,.3,u*.54,a+.18,-.09,.002),i.box(n,.0115,.014,.3,u*.54,a+.18,-.09),i.box("#33403f",.14,.05,.02,u*.38,-.12,.62,.004),i.bar(r,[u*.34,-.07,.62],[u*.34,.1,.62],.006),i.bar(r,[u*.42,-.07,.62],[u*.42,.07,.62],.006)}let l=(u,m,d,x=24)=>[...Array(x+1)].map((p,g)=>{let y=Math.PI*g/x;return[-Math.cos(y)*u,-.08+Math.pow(Math.sin(y),.8)*m,d]}),h=[...Array(11)].map((u,m)=>-o/2-.05+(o+.1)*m/10);i.sheet(n,h.map(u=>l(c+.02,.44,u)),!1),i.sheet(s,h.map(u=>l(c-.006,.415,u)),!0);for(let u of[-1,1]){let m=u*(o/2+.05);i.sheet(Xt.frame,[l(c+.02,.44,m),l(c-.006,.415,m)],u<0)}for(let u=0;u<=8;u++){let m=-o/2+o*u/8,d=l(c+.026,.446,m,12),x=l(c-.016,.402,m,12);for(let p=0;p<12;p++)i.bar("#246a62",d[p],d[p+1],.016,.01),u%2===0&&i.bar(r,x[p],x[p+1],.02,.014)}for(let u=0;u<6;u++)i.box("#d9ecee",.2,.012,.2,0,.352,-.72+u*.29,.003);for(let u of[-1,1])i.box("#fff6d8",.03,.012,o-.3,u*.33,.21,0,.003);let f=e?[-e*.78]:[-.78,.78];for(let u of f){for(let m of[-1,1]){let d=t(m*.46,u);i.box("#c5c1b5",.2,.12,.2,m*.46,d-.08,u,.015),i.box(r,.1,-.8-d,.1,m*.46,d,u,.012),i.bar(r,[m*.46,-.98,u],[m*.16,-.8,u],.035)}i.box("#aeb6b9",1.02,.07,.12,0,-.87,u,.01)}if(e){let u=e*1.22,m=.72,d=Math.min(t(.5,u),t(-.5,u),t(0,u))-.08,x=t(0,u+e*.5),p=.42;i.box("#b9b2a4",1.28,.16,m+.06,0,d,u,.012),i.box(s,1.22,p-d,m,0,d,u,.02),i.box(n,1.32,.05,m+.1,0,p,u,.01),i.box("#dfe3e2",1.22,.02,m,0,p+.05,u,.004),i.box(n,1.245,.06,m+.025,0,-.8,u,.006),i.box("#b7bfc1",.3,.1,.24,.3,p+.06,u,.01),i.box("#c9cfd0",.2,.08,.2,-.3,p+.06,u,.01);let g=e>0?0:3,y=u+e*m/2;for(let _ of[-.4,0,.4])Zt(i,.26,.4,_,-.24,y,g,{bar:.18});for(let _ of[-1,1])Zt(i,.42,.36,_*.61,-.26,u,_>0?1:2,{bar:.18}),Zt(i,.3,.2,_*.61,(x-.8)/2+.05,u,_>0?1:2);i.at(0,x,y,e>0?0:Math.PI,()=>{i.box("#3b4a53",.5,.3,.012,0,0,.004);for(let _ of[-.125,.125])i.box(Xt.glassHi,.2,.25,.014,_,.01,.006,.002);for(let _ of[-.25,0,.25])i.box(Xt.frame,.014,.3,.022,_,0,.008);i.box(n,.8,.034,.26,0,.34,.12,.008);for(let _ of[-.34,.34])i.cyl(r,.011,.011,.35,_,-.01,.22,10);i.box("#ffffff",.44,.07,.014,0,.42,.01,.003),i.box(n,.44,.012,.016,0,.42,.011),i.box("#c9c4b8",.9,.05,.34,0,-.045,.17,.008)});let S=u-e*(m/2+.004);i.box("#4a545b",.62,.5,.016,0,-.5,S),i.box("#e6b93e",.34,.07,.05,0,-.44,S-e*.03,.008);for(let _=-2;_<=2;_++)i.box(bi,.03,.072,.052,_*.066,-.441,S-e*.03)}else{let d=Math.min(t(.98,.12),t(1.18,.36),t(.78,-.12)),x=t(.98+.3,.12),p=.16,g=p-d;i.box("#b9b2a4",.44,.24,.52,.98,d-.12,.12,.012),i.box(s,.4,g,.48,.98,d,.12,.016),i.box(n,.47,.036,.55,.98,p,.12,.008),i.box("#dfe3e2",.38,.014,.46,.98,p+.034,.12,.003),i.box("#dcd8cd",.26,.05,.34,.68,a-.045,.12,.006);for(let y of[-1,1])i.box(s,.24,.1,.016,.68,a,.12+y*.165),i.box("#a9cad4",.24,.2,.006,.68,a+.1,.12+y*.165);i.box(n,.3,.024,.4,.68,a+.31,.12,.005);for(let y of[-1,1]){i.box(n,.41,.03,.49,.98,a-.03,.12,.004);let S=Math.max(2,Math.round(g/.42));for(let _=0;_<S;_++)Zt(i,.16,.2,.98,d+(_+.55)*g/S,.12+y*.24,y>0?0:3,{bar:.15}),_&&Zt(i,.26,.2,.98+.2,d+(_+.55)*g/S,.12,1,{bar:.15})}i.at(.98+.2,x,.12,Math.PI/2,()=>{i.box("#3b4a53",.26,.24,.012,0,0,.004);for(let y of[-.06,.06])i.box(Xt.glassHi,.1,.2,.014,y,.01,.006,.002);i.box(n,.4,.026,.2,0,.27,.09,.006);for(let y of[-.17,.17])i.cyl(r,.009,.009,.28,y,-.01,.17,8);i.box("#ffffff",.26,.05,.012,0,.32,.01,.003),i.box("#c9c4b8",.46,.05,.26,0,-.045,.13,.006)})}}var vi=.96,uy="#f3ead7",dy="#3b4048",{frame:Cr,wood:Ns,stone:qd,conc:Gi,hedge:$o,leaf:jo,pink:Ls,soil:py}=Xt;function Rh(i,t,e,n,s,r=.36,o=0,a=1){i.at(e,n,s,o,()=>{i.cyl("#d8d4c8",.024*a,.02*a,.014,0,0,0,12),i.cyl("#f7f5ee",.0085*a,.007*a,r,0,0,0,8),i.ball("#e0b445",.015*a,0,r+.008,0,1,1,1,1);let c=.17*a,l=.105*a,h=u=>.02*a*Math.sin(u*5.2)*u,f=(u,m)=>[...Array(9)].map((d,x)=>[.006+c*x/8,r-.008-l*u-.008*a*(x/8)**2,h(x/8)+m]);for(let[u,m]of[[.002,!1],[-.002,!0]])i.sheet(t,[f(0,u),f(1,u)],m);for(let[u,m]of[[.003,!1],[-.003,!0]])i.sheet(ee(t,"#ffffff",.75),[f(.74,u),f(.86,u)],m)})}function my(i,t,e=uy,n=dy,s="#e74c3c"){let r=new ie,o=ee(e,"#6f6a62",.45),a=ee(e,"#ffffff",.55),c=3,l=(M,v,b,T,A)=>Oe(r,"bush",b,A,v*1.05,M,Math.max(0,T-v*.6),++c),h=(M,v,b,T,A=0)=>Oe(r,M===Ls?"cherry":"round",v,b,T*.95,M,A,++c),f=(M,v,b,T=0)=>Oe(r,"pine",M,v,b,null,T,++c),u=(M,v,b,T,A,E=0)=>Zt(r,M,v,b,T,A,E,{bar:v>.11?.2:0}),m=(M,v,b)=>{qn(r,M,v,b),r.box("#e9e4d6",.022,.03,.016,M+.075,v+.12,b+.008)},d=(M,v,b,T,A,E)=>{r.box(o,M+.024,.034,b+.024,T,A,E,.006),r.box(e,M,v,b,T,A,E,.01);for(let C of[-1,1])for(let O of[-1,1])r.box(a,.022,v-.034,.022,T+C*(M/2-.007),A+.034,E+O*(b/2-.007),.004);v>.4&&r.box(a,M+.012,.014,b+.012,T,A+v*.5,E,.003);let I=M>.34?2:1;for(let C=0;C<(v>.4?2:1);C++)for(let O=0;O<I;O++)u(.1,.09,T+(O-(I-1)/2)*M*.46,A+(v>.4?v*(.27+C*.5):v*.56),E-b/2,3)},x=(M,v,b,T,A,E,I=!0)=>{let C=I?[v,M]:[M,v],O=I?Math.PI/2:0;yi(r,C[0]-.012,C[1]-.012,b*.9,T,A-.004,E,e,O),oi(r,C[0]+.1,C[1]+.09,b,T,A-.02,E,n,{ry:O})},p=(M,v,b,T,A,E)=>Nn(r,M+.13,v+.13,b,T,A-.012,E,n),g=(M,v,b,T,A,E,I)=>{let C=new De;C.moveTo(-v/2,0),C.lineTo(v/2,0),C.lineTo(v/2,T),C.lineTo(-v/2,b),C.closePath(),r.add(new Ye(C,{depth:M,bevelEnabled:!1}).translate(0,0,-M/2),e,A,E,I,Math.PI/2),r.box(o,M+.024,.034,v+.024,A,E,I,.006);for(let J of[-1,1])r.box(a,.022,b-.04,.022,A+J*(M/2-.007),E+.034,I+v/2-.007,.004),r.box(a,.022,T-.05,.022,A+J*(M/2-.007),E+.034,I-v/2+.007,.004);let O=Math.atan2(b-T,v),N=Math.hypot(v,b-T)+.15;r.at(A,E+(b+T)/2+.018,I,0,()=>{r.box(n,M+.12,.03,N,0,-.015,0,.007,0,-O),r.box(Ns,M+.1,.014,N-.03,0,-.03,0,.003,0,-O);let J=Math.round((M+.1)/.062);for(let K=0;K<=J;K++)r.add(new fe(.007,.01,N-.004),ee(n,"#ffffff",.12),(K/J-.5)*(M+.108),.0195*Math.cos(O),.0195*Math.sin(-O)*-1,0,-O);for(let K of[-1,1])r.box(Cr,M+.13,.042,.012,0,K*Math.sin(O)*N/2-.022,K*Math.cos(O)*N/2,.003)});let H=M>.34?2:1;for(let J=0;J<H;J++)u(.1,.08,A+(J-(H-1)/2)*M*.46,E+T*.6,I-v/2,3)},y=(M,v,b,T,A=.075)=>{let E=Math.hypot(b-M,T-v),I=Math.max(1,Math.round(E/.062));r.box(ee($o,"#2e5a2c",.4),Math.abs(b-M)+.036,A*.7,Math.abs(T-v)+.036,(M+b)/2,0,(v+T)/2,.012);for(let C=0;C<=I;C++)r.ball(C%3?$o:ee($o,"#8cc067",.35),.038,M+(b-M)*C/I,A*.62,v+(T-v)*C/I,A/.072,1,1,1)},S=(M,v,b,T=0)=>r.at(M,0,v,T,()=>{r.box(b,.1,.05,.19,0,.022,0,.018),r.box("#3c4a57",.084,.036,.1,0,.066,-.008,.012),r.box(b,.078,.008,.07,0,.1,-.008,.003);for(let A of[-1,1])for(let E of[-1,1])r.add(new Te(.02,.02,.016,10),"#2a2e33",A*.046,.02,E*.056,0,0,Math.PI/2);for(let A of[-1,1])r.box("#fff4cf",.018,.012,.004,A*.032,.042,.096)}),_=vi/2-.03;if(i==="west")if(t==="compact")d(.42,.29,.36,-.02,0,-.06),x(.42,.36,.2,-.02,.29,-.06,!1),m(-.1,0,.125),u(.1,.09,.09,.17,.122),u(.07,.06,-.02,.36,.118),u(.12,.09,.192,.17,-.08,1),r.box(n,.16,.014,.09,-.1,.2,.16,.004),y(-_,_,-.2,_),y(.04,_,_,_),h(Ls,.32,.26,.11);else if(t==="standard"){d(.48,.52,.38,-.12,0,-.1),x(.48,.38,.22,-.12,.52,-.1,!1),d(.26,.26,.3,.22,0,-.1),x(.26,.3,.13,.22,.26,-.1,!0),m(-.02,0,.095),r.box(n,.2,.018,.13,-.02,.21,.15,.005);for(let M of[-.1,.06])r.box(Cr,.016,.21,.016,M,0,.2,.004);u(.14,.12,-.23,.14,.092),u(.11,.1,-.23,.39,.092),u(.11,.1,-.01,.39,.092),u(.12,.1,.22,.15,.052),u(.13,.1,-.362,.39,-.1,2),r.box(Gi,.22,.012,.36,.3,0,.26,.003),S(.3,.25,"#e8e6df"),y(-_,0,-_,_),y(-_,_,-.1,_),h(Ls,-.35,.31,.125)}else d(.52,.56,.42,-.16,0,-.14),x(.52,.42,.24,-.16,.56,-.14,!1),d(.4,.5,.34,.24,0,-.18),x(.4,.34,.2,.24,.5,-.18,!0),d(.24,.24,.2,.06,0,.13),x(.24,.2,.12,.06,.24,.13,!1),m(.06,0,.236),u(.17,.13,-.28,.14,.072),u(.17,.12,-.16,.42,.072),u(.08,.07,-.16,.64,.068),u(.13,.12,.31,.14,-.008),u(.13,.11,.31,.38,-.008),u(.08,.1,.17,.38,-.008),u(.14,.11,.442,.38,-.2,1),r.box(Ns,.3,.03,.14,-.28,0,.15,.006),r.box(Gi,.24,.012,.42,.32,0,.24,.003),S(.27,.27,"#4a78a8"),S(.39,.27,"#d9d6cd"),y(-_,-.05,-_,_,.09),y(-_,_,-.02,_,.09),h(Ls,-.36,.33,.14),h(Ls,-.16,.36,.1),l($o,.05,.16,.04,.32);else if(i==="tebiro"){let M=(v,b,T,A)=>{r.box(py,T,.016,A*.06,v,0,b,.004);for(let E=0;E<A;E++)r.box(E%2?"#7cb84f":"#a3c94f",T-.04,.03,.022,v,.014,b+(E-(A-1)/2)*.056,.01)};if(t==="compact")d(.56,.24,.36,0,0,-.1),p(.56,.36,.17,0,.25,-.1),m(.16,0,.085),u(.2,.12,-.12,.12,.082),u(.12,.09,-.282,.14,-.1,2),r.box(Ns,.3,.03,.08,-.12,0,.13,.005),M(-.22,.34,.34,3),l(jo,.07,.34,.06,.3),r.box("#d9a441",.05,.05,.03,.24,0,.3,.006);else if(t==="standard")d(.66,.26,.44,-.04,0,-.14),p(.66,.44,.12,-.04,.27,-.14),d(.4,.2,.3,-.12,.3,-.16),p(.4,.3,.16,-.12,.5,-.16),m(.14,0,.085),r.box(n,.18,.016,.11,.14,.2,.13,.004),r.box(Cr,.015,.2,.015,.215,0,.17,.003),u(.24,.13,-.18,.13,.082),u(.12,.09,-.2,.41,-.008),u(.12,.09,-.03,.41,-.008),u(.14,.1,.292,.14,-.14,1),r.box(Ns,.34,.03,.08,-.18,0,.13,.005),r.box(Gi,.24,.012,.34,.33,0,.27,.003),S(.33,.27,"#e3b23c"),M(-.24,.35,.34,3),h(jo,.4,-.02,.09);else{d(.76,.27,.42,-.04,0,-.2),p(.76,.42,.12,-.04,.28,-.2),d(.5,.22,.32,-.12,.31,-.22),p(.5,.32,.18,-.12,.53,-.22),d(.28,.25,.28,-.28,0,.1),p(.28,.28,.14,-.28,.26,.1),m(.02,0,.015),r.box(n,.2,.018,.13,.02,.205,.07,.004),r.box(Cr,.016,.205,.016,.1,0,.12,.003),u(.16,.13,-.28,.13,.244),u(.16,.13,.21,.14,.014);for(let v of[-.28,-.12,.04])u(.1,.09,v,.43,-.058);u(.16,.1,.342,.15,-.2,1),r.box("#a9835c",.2,.19,.18,.36,0,-.34,.008),oi(r,.25,.23,.09,.36,.185,-.34,ee(n,"#777777",.3),{plain:!0}),r.box(Gi,.28,.012,.4,.31,0,.25,.003),S(.25,.26,"#f0efe9"),S(.38,.26,"#5a9a68"),M(-.27,.38,.32,2),M(.02,.34,.2,4),y(-_,-.2,-_,.3,.07),h(jo,-.42,-.4,.12)}}else{let M=(b,T,A,E,I)=>{r.box(ee(qd,"#6d675b",.35),b-.012,T,A-.012,E,0,I,.01),r.box("#a9cf80",b-.03,.01,A-.03,E,T-.002,I,.003);let C=Math.max(2,Math.round(T/.045)),O=T/C,N=(H,J)=>{for(let K=0;K<C;K++){let at=-H/2,nt=K;for(;at<H/2-.01;){let lt=Math.min(H/2-at,.075+(nt*7+K*5)%4*.016);J(at+lt/2,lt,K,[qd,"#c9c2b3","#a9a191","#beb5a2"][(nt*3+K)%4]),at+=lt,nt++}}};N(b,(H,J,K,at)=>{for(let nt of[-1,1])r.box(at,J-.006,O-.005,.02,E+H,K*O,I+nt*(A/2-.006),.005)}),N(A,(H,J,K,at)=>{for(let nt of[-1,1])r.box(at,.02,O-.005,J-.006,E+nt*(b/2-.006),K*O,I+H,.005)})},v=(b,T,A,E)=>Ve(r,[T-b/2,E],[T+b/2,E],A,.075,{pitch:.05});if(t==="compact"){M(.62,.1,.52,0,-.12),g(.42,.34,.4,.24,0,.1,-.14),m(.13,.1,.035),u(.18,.2,-.08,.1+.18,.033),u(.1,.07,-.212,.1+.16,-.16,2);for(let T=0;T<3;T++)r.box(Gi,.12,.034*(3-T),.05,.13,0,.165+T*.05,.004);f(-.34,.24,.13),l(jo,.06,-.14,.04,.28),l(jo,.05,.34,.04,.26)}else if(t==="standard"){M(.78,.13,.6,-.02,-.14),g(.42,.38,.62,.46,-.14,.13,-.2),g(.3,.32,.36,.24,.2,.13,-.17),u(.28,.17,-.14,.13+.13,-.008),u(.28,.15,-.14,.13+.42,-.008),m(.16,.13,-.005),u(.08,.13,.27,.13+.18,-.008),u(.14,.12,-.352,.13+.4,-.22,2),r.box(Ns,.44,.02,.13,-.14,.13+.27,.05,.004),v(.44,-.14,.13+.29,.11);for(let T of[-.34,.06])r.box(Cr,.016,.27,.016,T,.13,.1,.003);for(let T=0;T<4;T++)r.box(Gi,.12,.13*(4-T)/4,.045,.16,0,.18+T*.045,.004);r.box(Gi,.2,.012,.26,.36,0,.32,.003),S(.36,.32,"#8d99a6"),f(-.4,.3,.14);for(let[T,A]of[[-.24,.27],[-.1,.27],[.02,.28]])l($o,.052,T,.04,A);h(Ls,.42,-.02,.09)}else{M(.92,.1,.74,0,-.1),M(.88,.2,.44,0,-.24),g(.46,.4,.66,.5,-.16,.2,-.24),g(.36,.34,.42,.28,.24,.2,-.24),r.box(e,.3,.24,.2,.12,.1,.08,.012),r.box(n,.34,.024,.24,.12,.1+.24,.08,.006),u(.34,.18,-.16,.2+.14,-.038),u(.34,.17,-.16,.2+.44,-.038),u(.22,.16,.25,.2+.24,-.068),u(.12,.12,.18,.1+.12,.182),m(.05,.1,.185),u(.16,.14,-.392,.2+.42,-.26,2),r.box(Ns,.5,.022,.17,-.18,.2+.28,.04,.004),v(.5,-.18,.2+.302,.12);for(let A of[-.41,.03])r.box(Cr,.018,.38,.018,A,.1,.11,.003);r.box(Ns,.36,.018,.16,-.24,.1,.17,.004);for(let A=0;A<4;A++)r.box(Gi,.13,.1*(4-A)/4,.04,.05,0,.3+A*.04,.004);r.box(Gi,.24,.012,.2,.34,0,.36,.003),S(.33,.36,"#2f4858",Math.PI/2),f(-.41,.36,.15),f(.42,.06,.11,.1),y(-.3,.32,-.08,.32,.07),y(-.28,.43,-.04,.43,.06),h(Ls,-.42,.12,.1,.1)}}return Rh(r,s,-_+.02,0,_-.06,.34),r.build()}var Yd=null,Ir=()=>Yd=Yd||new Ne({vertexColors:!0,roughness:.74});function w0(i,t,e,n,s){let r=new te(my(i,t,e,n,s),Ir());return r.castShadow=!0,r.receiveShadow=!0,r}var Qo=.27,ta=.225,R0={condo:{hx:.96,hz:.68,top:1.42},"coast-0":{hx:.76,hz:.6,top:.72,anchor:[.52,.055,.42],look:[0,.3,0]},"coast-1":{hx:.76,hz:.6,top:.84,anchor:[-.56,.055,.44],look:[0,.32,0]},"hill-0":{hx:.76,hz:.62,top:.95,anchor:[.56,.14,.43],look:[0,.36,0]},"hill-1":{hx:.76,hz:.62,top:.82,anchor:[-.58,.02,.5],look:[0,.32,0]}},gy=i=>{let t=i>>1;return[(i%2?1:-1)*.6,Qo+t*ta+.03,.44]},Pr=i=>{let[t,e]=i.split("-");if(t!=="condo")return R0[i];let n=gy(+e||0);return Object.assign({anchor:n,look:[n[0]*.6,n[1]+.05,.2]},R0.condo)};function xy(i){let n=Qo+ta*4,s="#f3ead9",r="#b9694b",o="#fbf7ec",a="#e4dccb";i.box("#cfc9bb",1.86,.03,1.3,0,-.012,0,.01),i.box("#e2dccd",.42,.012,.5,0,.016,.4,.004);for(let c=0;c<5;c++)i.box(c%2?"#d3ccbc":"#eae4d6",.4,.006,.09,0,.026,.2+c*.1,.002);i.box(ee(s,"#6f6a62",.45),1.5+.02,.05,.62+.02,0,0,-.06,.008);for(let c of[-1,1])i.box(s,.62,n,.62,c*.44,0,-.06,.014);i.box(r,.3,n+.16,.62+.05,0,0,-.06,.012);for(let c=0;c<24;c++)i.add(new fe(.302,.004,.62+.052),ee(r,"#e8b89c",.35),0,.31+c*.044,-.06);for(let c=0;c<4;c++)Zt(i,.12,.13,0,Qo+c*ta+.12,.62/2-.034,0,{n:1}),Zt(i,.12,.1,0,Qo+c*ta+.12,-.62/2-.086,3);i.box(Xt.glass,.2,.19,.03,0,.02,.62/2-.036,.004);for(let c of[-.1,0,.1])i.box(Xt.frame,.01,.2,.036,c,.02,.62/2-.034);i.box(Xt.frame,.22,.012,.038,0,.21,.62/2-.034),i.box(o,.4,.024,.2,0,.225,.62/2+.05,.006);for(let c of[-.17,.17])i.cyl(Xt.metal,.009,.009,.21,c,.016,.62/2+.13,8);for(let c of[-1,1])for(let l=0;l<3;l++)Zt(i,.14,.14,c*(.24+l*.185),.135,.62/2-.06,0,{n:1,noSill:!0});for(let c=0;c<4;c++)for(let l of[-1,1]){let h=Qo+c*ta,f=l*.44,u=.62/2-.06;Zt(i,.26,.155,f+l*.05,h+.098,u,0,{n:3,noSill:!0}),Zt(i,.09,.09,f-l*.2,h+.125,u,0),i.box(a,.6,.022,.2,f,h-.012,u+.1,.005),i.box(o,.6,.016,.014,f,h+.074,u+.194,.003),i.box("#a9cbd6",.584,.058,.007,f,h+.012,u+.194);for(let m=0;m<5;m++)i.box(Xt.frame,.009,.072,.011,f-.29+m*.145,h+.006,u+.194);for(let m of[-1,1])i.box(a,.012,.084,.196,f+m*.298,h+.004,u+.1,.003);i.box("#eceae2",.06,.045,.03,f-l*.22,h+.01,u+.03,.005),i.cyl("#8f979b",.016,.016,.004,f-l*.22,h+.03,u+.047,10,Math.PI/2),(c+(l>0?1:0))%2?(i.cyl("#b06a48",.012,.016,.022,f+l*.2,h+.01,u+.15,8),i.ball("#5f9e4e",.024,f+l*.2,h+.045,u+.15,1.1,1,1,1)):(i.box(["#f7f3ea","#cfe0ea"][c%2],.09,.05,.004,f+l*.14,h+.09,u+.13),i.bar(Xt.metal,[f+l*.06,h+.142,u+.13],[f+l*.24,h+.142,u+.13],.005)),i.box(a,.63,.012,.62+.012,f,h-.012,-.06,.003);for(let m of[-.2,.06])Zt(i,.08,.1,l*.75,h+.12,m,l>0?1:2);i.box(a,.6,.02,.13,f,h-.012,-.62/2-.12,.004),Ve(i,[f-.3,-.62/2-.18],[f+.3,-.62/2-.18],h+.008,.075,{top:o,post:"#cfd3cf",pitch:.05}),qn(i,f+l*.1,h+.006,-.62/2-.062,{ry:Math.PI,w:.075,h:.15,color:"#5f7f8c"}),Zt(i,.1,.07,f-l*.12,h+.13,-.62/2-.06,3)}for(let c of[-1,1]){i.box("#c9cbc4",.6,.012,.62-.03,c*.44,n,-.06,.003);for(let l of[.62/2-.07,-.62/2-.05])i.box(o,.64,.05,.024,c*.44,n-.006,l,.005);i.box(o,.024,.05,.62,c*.742,n-.006,-.06,.005)}i.box(o,.34,.026,.62+.09,0,n+.155,-.06,.006);for(let c=0;c<3;c++)i.box("#2f4d72",.13,.008,.17,.28+c*.145,n+.05,-.05,.002,0,.32);for(let c=0;c<3;c++)i.box("#dfe3e2",.12,.034,.02,.28+c*.145,n+.01,-.11,.003);i.cyl("#dfe5e6",.075,.075,.1,-.56,n+.035,-.18,16),i.cyl("#c3cccd",.078,.03,.02,-.56,n+.135,-.18,16),i.box("#8fbf6a",.3,.02,.2,-.38,n+.008,.06,.004);for(let[c,l]of[[-.48,.06],[-.36,.1],[-.28,.02]])i.ball("#5f9e4e",.034,c,n+.045,l,.9,1,1,1);for(let c of[-1,1]){i.box("#8a6a4a",.56,.03,.1,c*.58,.01,.56,.006);for(let l=0;l<7;l++)i.ball(l%3===1?"#e58fa8":l%2?"#5d9a4c":"#6aa654",.04,c*.58+(l-3)*.08,.055,.56+l%2*.012,.9,1,1,1)}Oe(i,"round",.86,.42,.13,"#5f9e4e",.01,5),Oe(i,"round",-.86,.38,.14,"#69a657",.01,9),Oe(i,"round",.86,-.42,.12,"#5a9a4c",.01,12)}var _y=(i,t,e,n,s)=>{i.cyl("#f4f1e8",.006,.006,.2,t,s,e,6),i.add(new Qn(.11,.05,10),n,t,s+.21,e),i.add(new Qn(.112,.018,10),"#ffffff",t,s+.19,e)},A0=(i,t,e,n,s,r=0)=>i.at(t,s,e,r,()=>{i.box(Xt.wood,.05,.02,.15,0,0,0,.004),i.box(n,.046,.012,.1,0,.02,.022,.004),i.box(n,.046,.012,.06,0,.034,-.05,.004,0,.6)}),Ih=(i,t,e,n,s,r,o=.03)=>{i.box("#8a6442",t,o,e,n,s-o,r,.004);let a=Math.round(e/.034);for(let c=0;c<a;c++)i.box(c%2?"#c79a68":"#bb8d5c",t-.006,.006,e/a-.004,n,s-.002,r-e/2+(c+.5)*e/a)},C0=(i,t,e,n,s=0)=>{i.at(t,s,e,t*9,()=>{for(let r=0;r<6;r++)i.cyl(r%2?"#a08462":"#8c7252",.017*n*(1-r*.07),.015*n*(1-r*.07),.085*n,.006*r*r*n*.5,r*.08*n,0,7,0,-.05*r);for(let r=0;r<8;r++){let o=r/8*Math.PI*2,a=r%2?"#5aa04c":"#4a8a42",c=(h,f)=>{let u=.27*n*h,m=.036*n*Math.sin(Math.PI*Math.min(1,h*.9+.12))*f;return[.09*n+Math.cos(o)*u-Math.sin(o)*m,.49*n+.09*n*Math.sin(h*2.5)-.13*n*h*h-Math.abs(f)*.012*n,Math.sin(o)*u+Math.cos(o)*m]},l=[0,.25,.5,.75,1].map(h=>[c(h,-1),c(h,0),c(h,1)]);i.sheet(a,l),i.sheet(ee(a,"#2e5a2c",.4),l,!0)}i.ball("#8a5f3a",.02*n,.09*n,.475*n,.012,1,1,1,1)})},I0=(i,t="#d9d0ba")=>{i.box(ee(t,"#7d766a",.35),1.5,.3,1.18,0,-.29,0,.012),i.box("#a9cf80",1.46,.012,1.14,0,.008,0,.004)};function yy(i){I0(i);let t="#fbfaf4",e="#e9e4d6",n=.05;Ih(i,1.42,.52,0,n,.3),i.box(e,1.06,.03,.56,-.12,.02,-.24,.006),i.box(t,1.02,.25,.5,-.12,n,-.24,.014),i.box(t,.66,.23,.42,.06,n+.27,-.26,.014);for(let[s,r,o,a]of[[1.16,-.12,-.2,.25],[.8,.06,-.2,.5]])i.box(t,s,.03,a<.3?.66:.6,r,n+a,o,.008),i.box("#cfd4d0",s-.06,.006,a<.3?.58:.52,r,n+a+.028,o);Zt(i,.62,.17,-.26,n+.11,.01,0,{n:4,noSill:!0}),Zt(i,.22,.17,.22,n+.11,.01,0,{n:1,noSill:!0}),Zt(i,.5,.15,.06,n+.39,-.05,0,{n:3,noSill:!0}),Zt(i,.2,.12,.39,n+.13,-.24,1),Zt(i,.18,.1,.39,n+.39,-.26,1),Zt(i,.2,.12,-.63,n+.13,-.24,2),Zt(i,.18,.1,-.27,n+.39,-.26,2);for(let s of[-.42,0])Zt(i,.12,.1,s,n+.14,-.49,3);Zt(i,.2,.09,.1,n+.39,-.47,3),qn(i,.26,n,-.492,{ry:Math.PI,color:"#7a94a0"}),i.box("#bb8d5c",.03,.25,.02,.06,n,.014,.003);for(let s=0;s<4;s++)i.box("#bb8d5c",.018,.25,.05,.42+s*.03,n,-.02,.003);Ve(i,[-.66,.11],[-.3,.11],n+.28,.07,{panel:"#b7d5de",top:Xt.frame}),Ve(i,[-.66,.11],[-.66,-.5],n+.28,.07,{panel:"#b7d5de",top:Xt.frame}),A0(i,-.5,-.1,"#f2c14e",n+.285,.5),i.box("#eef0ea",.56,.022,.28,-.3,n-.004,.36,.006),i.box("#54b7cc",.5,.006,.22,-.3,n+.015,.36);for(let s of[-.42,-.3,-.18])i.box("#8fd6e2",.05,.002,.012,s,n+.021,.33+(s+.3)*.2);_y(i,.2,.34,"#e8574a",n),A0(i,.12,.36,"#ffffff",n),A0(i,.28,.36,"#ffffff",n),ri(i,"#d9cfb8",.24,.52,0,.62,n,.54,2,{base:-.2}),C0(i,.62,-.02,.8,.02),C0(i,-.68,-.42,.7,.02);for(let[s,r]of[[.56,-.34],[.64,-.46],[.48,-.46]])Oe(i,"bush",s,r,.06,"#5fa05a",.01,s*30);for(let s of[-.66,.66])i.ball("#f0a9b8",.03,s,.05,.5,.9,1,1,1)}function by(i){I0(i);let t="#fdfbf5",e="#3f7fa6",n=.05;Ih(i,1.36,.44,.02,n,.33);let s=(r,o,a,c,l,h)=>{i.box("#cfd3ce",r+.024,.036,a+.024,c,l-.03,h,.005),i.box(t,r,o,a,c,l,h,.008);let f=Math.round(o/.034);for(let u=1;u<f;u++)i.add(new fe(r+.004,.004,a+.004),"#dfe2da",c,l+u*o/f,h);for(let u of[-1,1])for(let m of[-1,1])i.box("#ffffff",.022,o,.022,c+u*(r/2-.006),l,h+m*(a/2-.006),.003)};s(.62,.47,.5,.14,n,-.2),yi(i,.61,.49,.2,.14,n+.466,-.2,t),oi(i,.76,.64,.235,.14,n+.44,-.18,e,{trim:"#ffffff"}),s(.46,.24,.4,-.38,n,-.24),yi(i,.39,.45,.15,-.38,n+.236,-.24,t,Math.PI/2),oi(i,.5,.52,.17,-.4,n+.22,-.24,e,{trim:"#ffffff",ry:Math.PI/2}),Zt(i,.36,.17,.12,n+.105,.05,0,{n:2,noSill:!0}),qn(i,.37,n,.052,{color:"#2f6d92"}),Zt(i,.3,.16,.14,n+.36,.05,0,{n:2,noSill:!0}),Zt(i,.1,.09,.14,n+.56,.048,0,{n:1}),Zt(i,.24,.12,-.38,n+.13,-.04,0);for(let r of[.14,.37])Zt(i,.12,.11,.45,n+r,-.12,1),Zt(i,.12,.11,.45,n+r,-.32,1),Zt(i,.12,.1,.06,n+r,-.45,3),Zt(i,.12,.1,.26,n+r,-.45,3);Zt(i,.14,.1,-.61,n+.13,-.24,2),Zt(i,.14,.1,-.38,n+.13,-.44,3),i.box("#e9e6dc",.66,.022,.19,.14,n+.252,.14,.004),Ve(i,[-.18,.225],[.46,.225],n+.274,.075,{top:"#ffffff"});for(let r of[-.18,.46])Ve(i,[r,.06],[r,.225],n+.274,.075,{top:"#ffffff"}),i.box("#ffffff",.022,.25,.022,r,n,.22,.003);for(let r of[-.24,.24])for(let o of[-.09,.09])i.box("#ffffff",.018,.2,.018,-.38+r,n,.27+o,.003);for(let r of[-.09,.09])i.box("#ffffff",.54,.018,.02,-.38,n+.2,.27+r,.003);for(let r=0;r<7;r++)i.box("#f4f2ea",.014,.014,.26,-.62+r*.08,n+.216,.27);for(let[r,o]of[[-.6,.2],[-.5,.33],[-.42,.22]])i.ball("#6aa654",.045,r,n+.24,o,.5,1,1,1);i.box(Xt.wood,.16,.012,.09,-.36,n+.075,.27,.004),i.cyl(Xt.wood,.01,.01,.075,-.36,n,.27,6);for(let r of[-.49,-.23])i.box("#3f7fa6",.045,.05,.05,r,n,.27,.006);for(let[r,o]of["#ff9f7a","#f7d774","#5fb8c9"].entries())i.add(new Ze(1,12,8).scale(.024,.12,.008),o,.52+r*.045,n+.12,.09,.3,-.16);ri(i,"#d9cfb8",.24,.3,0,.62,n,.55,2,{base:-.2}),A0(i,.58,.36,"#cfe6ee",n,-.2),C0(i,.66,-.4,.85,.02),C0(i,-.66,.06,.62,.02);for(let r=0;r<8;r++)i.ball(["#f0a9b8","#fff2a8","#ffffff","#8fa6e8"][r%4],.018,-.2+r*.05,.035,-.53,1,1,1,1)}var ea=(i,t,e,n,s,r,o)=>{i.box("#8f887a",t-.014,e,n-.014,s,r,o,.006);let a=["#b9b1a1","#cbc4b5","#a49c8c","#beb6a4","#d2c9b6"],c=Math.max(2,Math.round(e/.046)),l=e/c,h=(f,u)=>{for(let m=0;m<c;m++){let d=-f/2,x=m*3;for(;d<f/2-.008;){let p=.06+(x*7+m*11)%5*.014;f/2-d-p<.04&&(p=f/2-d),u(d+p/2,p,m,a[(x*3+m*2)%5]),d+=p,x++}}};h(t,(f,u,m,d)=>{for(let x of[-1,1])i.box(d,u-.006,l-.005,.024,s+f,r+m*l,o+x*(n/2-.007),0)}),h(n,(f,u,m,d)=>{for(let x of[-1,1])i.box(d,.024,l-.005,u-.006,s+x*(t/2-.007),r+m*l,o+f,0)})};function vy(i){I0(i,"#b9b1a1");let t="#a97b52",e="#6f4c31",n="#3f5a48",s=.14;ea(i,1.36,s-.02,.98,0,0,-.04),Ih(i,1.4,.44,0,s,.28,.026),i.box("#a9cf80",1.3,.008,.5,0,s-.022,-.26);let r=(c,l,h,f,u,m)=>{i.box(t,c,l,h,f,u,m,.01);let d=Math.round(l/.04);for(let x=1;x<d;x++)i.add(new fe(c+.005,.005,h+.005),e,f,u+x*l/d,m);for(let x of[-1,1])for(let p of[-1,1])i.box(e,.03,l,.03,f+x*(c/2-.006),u,m+p*(h/2-.006),.004)};r(.7,.27,.56,-.08,s,-.22),yi(i,.69,.54,.4,-.08,s+.268,-.22,t),oi(i,.9,.74,.47,-.08,s+.2,-.19,n,{trim:e,gutter:e});let o=.064,a=[[-.29,.26],[.29,.26],[0,.58]];i.tris("#7fb0c8",[a.map(([c,l])=>[c-.08,s+l,o])]),i.box("#86b8ce",.58,.2,.01,-.08,s+.05,o-.006);for(let[c,l]of[[0,1],[1,2],[2,0]])i.bar("#f4ead6",[a[c][0]-.08,s+a[c][1],o+.004],[a[l][0]-.08,s+a[l][1],o+.004],.016,.016);for(let c of[-.29,-.145,0,.145,.29])i.box("#f4ead6",.012,.21+(.29-Math.abs(c))*1.08,.016,c-.08,s+.048,o+.002);i.box("#f4ead6",.6,.014,.018,-.08,s+.04,o+.002),r(.36,.23,.4,.44,s,-.26),Nn(i,.5,.52,.14,.45,s+.22,-.26,n),qn(i,.42,s,-.058,{color:"#4a6a55"}),Zt(i,.08,.08,.55,s+.14,-.06,0),Zt(i,.12,.09,.62,s+.13,-.26,1),Zt(i,.12,.1,-.43,s+.14,-.12,2),Zt(i,.12,.1,-.43,s+.14,-.34,2);for(let c of[-.24,.06])Zt(i,.12,.1,c,s+.14,-.5,3);Zt(i,.12,.12,-.08,s+.4,-.49,3),ea(i,.12,.72,.12,.2,s,-.42),i.box("#8f887a",.15,.024,.15,.2,s+.72,-.42,.005),i.cyl("#b06a48",.024,.02,.04,.2,s+.744,-.42,10);for(let[c,l]of[[[-.69,.49],[.36,.49]],[[-.69,.49],[-.69,.07]],[[.69,.49],[.69,.07]]])Ve(i,c,l,s,.08,{top:e,post:"#c79a68",pitch:.055});i.cyl("#7a736a",.045,.05,.03,-.42,s,.3,10),i.ball("#e8913c",.024,-.42,s+.036,.3,1.2,1,1,1);for(let c=0;c<4;c++){let l=c*1.57+.4;i.box(e,.05,.035,.05,-.42+Math.cos(l)*.12,s,.3+Math.sin(l)*.12,.008,l)}ri(i,"#c7beac",.26,.5,0,.62,s,.49,4,{base:-.2}),Oe(i,"pine",-.62,-.42,.17,null,.1,4),Oe(i,"pine",.66,-.52,.14,null,.02,8),Oe(i,"cherry",-.66,.54,.09,Xt.pink,.01,6);for(let c of[.18,.06,-.3])Oe(i,"bush",c,.54,.05,"#5d9a4c",.01,c*50+60)}function My(i){I0(i,"#b9b1a1");let t="#ece3d0",e="#4a4f55",n="#6f4c31";ea(i,1.4,.1,1,0,0,-.06),ea(i,1.02,.2,.62,.16,0,-.24),i.box("#a9cf80",1.36,.008,.96,0,.098,-.06),i.box("#d5cdbb",.98,.01,.58,.16,.196,-.24);let s=.2;ea(i,.34,.42,.42,-.12,s,-.3),i.box(t,.58,.3,.44,.34,s,-.28,.01),i.box(ee(t,"#6f6a62",.4),.6,.03,.46,.34,s,-.28,.004);let r=(a,c,l,h,f,u)=>i.at(l,h,f,0,()=>{i.box(e,a,.03,c,0,0,0,.006,0,u),i.box("#a97b52",a-.02,.014,c-.02,0,-.018,0,.003,0,u);let m=Math.round(a/.064);for(let d=0;d<=m;d++)i.add(new fe(.008,.01,c),"#666c73",(d/m-.5)*(a-.012),.015+.018*Math.cos(u),.018*Math.sin(u),0,u);for(let d of[-1,1])i.box("#f0ead9",a+.006,.044,.012,0,-.008-d*Math.sin(u)*c/2,d*Math.cos(u)*c/2,.003)}),o=(a,c,l,h,f,u,m,d)=>{let x=new De;x.moveTo(-c/2,0),x.lineTo(c/2,0),x.lineTo(c/2,h),x.lineTo(-c/2,l),x.closePath(),i.add(new Ye(x,{depth:a,bevelEnabled:!1}).translate(0,0,-a/2),d,f,u,m,Math.PI/2)};o(.58,.44,.13,0,.34,s+.298,-.28,t),r(.72,.68,.35,s+.37,-.24,-.285),o(.33,.4,.09,0,-.12,s+.418,-.3,"#b9b1a1"),r(.46,.58,-.13,s+.47,-.27,-.22),Zt(i,.42,.24,.34,s+.16,-.06,0,{n:3,noSill:!0,frame:"#5b4636"}),Zt(i,.36,.05,.34,s+.345,-.06,0,{n:3,noSill:!0,frame:"#5b4636"}),qn(i,-.12,s,-.08,{color:n}),Zt(i,.18,.1,-.12,s+.31,-.088,0,{frame:"#5b4636"}),Zt(i,.14,.12,.63,s+.15,-.28,1,{frame:"#5b4636"}),Zt(i,.12,.12,-.29,s+.24,-.3,2,{frame:"#5b4636"});for(let a of[.22,.46])Zt(i,.12,.1,a,s+.15,-.5,3,{frame:"#5b4636"});Ve(i,[-.33,.06],[-.2,.06],s,.08,{panel:"#b7d5de",top:n}),Ve(i,[-.04,.06],[.66,.06],s,.08,{panel:"#b7d5de",top:n}),Ve(i,[.66,.06],[.66,-.06],s,.08,{panel:"#b7d5de",top:n}),i.box("#e6ddc8",.2,.05,.05,.5,s+.006,0,.01),i.box("#c98257",.19,.012,.046,.5,s+.054,0,.004),ri(i,"#c7beac",.15,-.12,.1,.24,s,.07,3,{base:.05}),ri(i,"#c7beac",.26,-.3,0,.62,.1,.44,4,{base:-.2});for(let a=0;a<5;a++)i.box(a%2?"#cfc6b3":"#bdb4a2",.1,.01,.06,-.3+a*.045,.104,.4-a*.035,.004,a*.3);i.cyl("#8f887a",.07,.075,.05,.36,.1,.28,12),i.cyl("#3a3733",.05,.05,.006,.36,.147,.28,12),i.ball("#e8913c",.024,.36,.166,.28,1.2,1,1,1);for(let a of[.3,1.9,3.5,5])i.box("#a97b52",.08,.035,.035,.36+Math.cos(a)*.15,.1,.28+Math.sin(a)*.15,.008,-a+Math.PI/2);Oe(i,"pine",-.56,-.38,.18,null,.09,7),Oe(i,"round",.62,.32,.1,"#7fb65c",.1,11),Oe(i,"cherry",-.6,.12,.1,Xt.pink,.1,13);for(let[a,c]of[[.1,.38],[.02,.36],[.56,.42],[-.46,-.12]])Oe(i,"bush",a,c,.05,"#5d9a4c",.09,a*40+50)}var Sy={condo:xy,"coast-0":yy,"coast-1":by,"hill-0":vy,"hill-1":My},Ch=new Map;function Ph(i){let t=i.startsWith("condo")?"condo":i;if(!Ch.has(t)){let e=new ie;Sy[t](e),Ch.set(t,e.build())}return Ch.get(t)}function Nh(i,t){let e=new ie,n=i.startsWith("condo");Rh(e,t,0,0,0,n?.2:.42,0,n?.86:1.35);let s=new te(e.build(),Ir());return s.castShadow=!0,n&&(s.rotation.x=.32),s}function Zd(i,t){let e=new Pe,n=new te(Ph(i),Ir()),s=Nh(i,t);return n.castShadow=n.receiveShadow=!0,s.position.set(...Pr(i).anchor),e.add(n,s),e.userData.dispose=()=>s.geometry.dispose(),e}function Ln(i,t,e,n,s,r,o=0,a=1,c=!0){i.at(n,s,r,[0,Math.PI/2,-Math.PI/2,Math.PI][o],()=>{i.box(Xt.frame,t+.022,e+.022,.014,0,-e/2-.011,.002,0),i.box(Xt.glass,t,e,.018,0,-e/2,.002,0),i.box(Xt.glassHi,t,e*.26,.0188,0,e*.24,.002,0);for(let l=0;l<a;l++)i.box(Xt.frame,.008,e,.024,((l+1)/(a+1)-.5)*t,-e/2,.002,0);c&&i.box("#e6e0d2",t+.04,.01,.034,0,-e/2-.02,.008,0)})}var Jd=(i,t,e,n,s=0)=>i.at(t,e,n,[0,Math.PI/2,-Math.PI/2,Math.PI][s],()=>{i.box("#e9e8e1",.07,.05,.034,0,0,.02,.004),i.cyl("#9aa3a6",.018,.018,.004,-.01,.023,.038,10,Math.PI/2)});function Kd({i,w:t,d:e,tall:n,wall:s,roof:r,kind:o}){let a=new ie,c=n?.52:.29,l=ee(s,"#ffffff",.6),h=ee(s,"#6f6a62",.45),f=e/2,u=t/2;a.box(h,t+.02,.036,e+.02,0,0,0,0),a.box(s,t,c,e,0,0,0,.012);for(let x of[-1,1])for(let p of[-1,1])a.box(l,.02,c-.036,.02,x*(u-.005),.036,p*(f-.005),0);n&&a.box(l,t+.01,.012,e+.01,0,.27,0,0),((x,p,g,y,S,_)=>{if(o==="shed"){let M=Math.atan2(.14,p),v=Math.hypot(p,.14)+.13,b=new De;b.moveTo(-p/2,0),b.lineTo(p/2,0),b.lineTo(p/2,.005),b.lineTo(-p/2,.14),b.closePath(),a.add(new Ye(b,{depth:x,bevelEnabled:!1}).translate(0,0,-x/2),s,g,y,S,Math.PI/2),a.at(g,y+.092,S,0,()=>{a.box(r,x+.12,.026,v,0,-.013,0,.006,0,-M),a.box("#a97b52",x+.1,.01,v-.02,0,-.026,0,0,0,-M);let T=Math.round(x/.09);for(let A=0;A<=T;A++)a.add(new fe(.008,.01,v-.004),ee(r,"#ffffff",.14),(A/T-.5)*(x+.11),.016*Math.cos(M),.016*Math.sin(M),0,-M);for(let A of[-1,1])a.box(Xt.frame,x+.126,.036,.01,0,A*Math.sin(M)*v/2-.02,A*Math.cos(M)*v/2,0)})}else o==="hip"?Nn(a,x+.13,p+.13,_*.8,g,y-.008,S,r):i%2?(yi(a,p-.01,x-.01,_*.9,g,y-.003,S,s,Math.PI/2),oi(a,p+.11,x+.09,_,g,y-.018,S,r,{ry:Math.PI/2})):(yi(a,x-.01,p-.01,_*.9,g,y-.003,S,s),oi(a,x+.11,p+.09,_,g,y-.018,S,r),Ln(a,.07,.06,g,y+_*.36,S+p/2,0,1,!1))})(t,e,0,c,0,i%2||o==="hip"?e*.46:t*.36);for(let x=0;x<(n?2:1);x++){let p=.17+x*.235;Ln(a,.13,.11,-t*.29,p,f,0),(x||i%3)&&Ln(a,.13,.11,t*.29,p,f,0);for(let g of[-.27,.05,.31])Ln(a,.09,g===.05?.06:.1,g*t,p+(g===.05?.02:0),-f,3);for(let g of[-1,1])Ln(a,.11,.1,g*u,p,i%2?.05:-.05,g>0?1:2)}let d=i%3?0:t*.27;if(a.box(Xt.frame,.108,.186,.012,d,0,f+.002,0),a.box(["#7a5438","#5d4a3a","#3f6070"][i%3],.084,.17,.02,d,0,f+.002,0),a.box(Xt.glassHi,.018,.1,.022,d-.022,.05,f+.002,0),a.box("#cfc9bb",.17,.016,.1,d,0,f+.05,0),a.box(r,.21,.02,.13,d,.206,f+.055,.004),i%2)for(let x of[-1,1])a.box(Xt.frame,.013,.2,.013,d+x*.09,.006,f+.105,0);return n&&i%3===1&&(a.box("#e7e1d2",t*.62,.016,.12,-t*.12,.266,f+.055,0),Ve(a,[-t*.43,f+.11],[t*.19,f+.11],.28,.066,{top:"#ffffff",panel:"#cfdde0"})),i%4===2&&(a.box(s,.19,.22,e*.66,u+.08,0,.02,.01),Ln(a,.1,.09,u+.08,.13,.02+e*.33,0),Ln(a,.12,.09,u+.175,.13,.02,1),o==="hip"?Nn(a,.28,e*.66+.1,.07,u+.08,.212,.02,r):a.at(u+.09,.25,.02,0,()=>a.box(r,.27,.022,e*.66+.09,0,-.01,0,.005,0,0,-.32))),i%4===3&&(a.box("#a8795c",.07,.2,.07,-t*.24,c+.04,-e*.12,.006),a.box("#8a5f46",.086,.016,.086,-t*.24,c+.235,-e*.12,0)),Jd(a,-t*.12,0,-f,3),a.cyl("#e9e6dc",.006,.006,c,-u-.006,0,f-.03,6),a.cyl("#e9e6dc",.006,.006,c,u+.006,0,-f+.03,6),a}function $d({i,w:t,d:e,fl:n,wall:s,awn:r,roof:o}){let a=new ie,c=.05+n*.24,l=e/2,h=t/2,f=ee(s,"#ffffff",.6);a.box(ee(s,"#6f6a62",.45),t+.02,.04,e+.02,0,0,0,0),a.box(s,t,c,e,0,0,0,.012);for(let d of[-1,1])for(let x of[-1,1])a.box(f,.024,c,.024,d*(h-.006),0,x*(l-.006),0);a.box(Xt.frame,t*.7,.172,.014,-t*.09,.016,l+.001,0),a.box("#e9d9a8",t*.67,.15,.018,-t*.09,.027,l+.001,0),a.box(Xt.glass,t*.67,.1,.02,-t*.09,.077,l+.001,0);for(let d=0;d<4;d++)a.box(Xt.frame,.009,.15,.026,-t*.09+(d/3-.5)*t*.67,.027,l+.001,0);for(let d=0;d<5;d++)a.box(["#d9534a","#f0c24d","#69a657","#ffffff","#5b86b0"][(d+i)%5],.036,.03+d%2*.012,.012,-t*.09+(d/5-.4)*t*.62,.03,l+.008,0);a.box(Xt.frame,.11,.186,.012,t*.36,0,l+.001,0),a.box("#6b4630",.088,.17,.018,t*.36,0,l+.001,0),a.box(Xt.glassHi,.05,.09,.02,t*.36,.06,l+.001,0),a.box("#cfc9bb",t+.02,.014,.1,0,0,l+.05,0);let u=8,m=t*.96;for(let d=0;d<u;d++){let x=d%2?"#fdfaf2":r,p=((d+.5)/u-.5)*m;a.add(new fe(m/u,.01,.15),x,p,.214,l+.068,0,.42,0,1),a.box(x,m/u,.022,.006,p,.166,l+.137,0)}a.box(r,t*.82,.062,.022,0,.248,l+.008,.004),a.box("#fffaf0",t*.5,.012,.025,-t*.05,.273,l+.008,0),a.box("#fffaf0",.034,.034,.025,-t*.35,.262,l+.008,0);for(let d=1;d<n;d++){let x=.17+d*.24;for(let p of[-.3,0,.3])Ln(a,t*.2,.11,p*t,x,l,0);for(let p of[-.26,.26])Ln(a,t*.18,.1,p*t,x,-l,3);for(let p of[-1,1])Ln(a,.13,.1,p*h,x,0,p>0?1:2)}for(let d of[-1,1])Ln(a,.12,.09,d*h,.16,-.06,d>0?1:2);if(a.box("#7f8a8e",.085,.16,.014,-t*.25,0,-l-.002,0),Jd(a,t*.1,0,-l,3),o)yi(a,e-.01,t-.01,.17,0,c-.003,0,s,Math.PI/2),oi(a,e+.13,t+.08,.2,0,c-.02,0,o,{ry:Math.PI/2});else{a.box("#b7bab6",t-.03,.01,e-.03,0,c,0,0);for(let d of[-1,1])a.box(f,t+.03,.04,.026,0,c-.01,d*(l-.002),.004),a.box(f,.026,.04,e+.03,d*(h-.002),c-.01,0,.004);a.box("#c9ccc9",.15,.08,.12,t*.2,c+.01,-.08,.006),a.cyl("#9aa3a6",.03,.03,.012,t*.2,c+.088,-.08,12),a.box("#8f979b",.08,.05,.08,-t*.22,c+.01,-.1,.005)}n>1&&(a.box(r,.018,.16,.075,h-.03,.33,l+.045,.003),a.box("#fffaf0",.02,.1,.05,h-.03,.36,l+.045,0));for(let d of[.2])a.cyl("#b06a48",.018,.024,.036,d*t,.012,l+.06,8),a.ball("#5f9e4e",.032,d*t,.07,l+.06,1.1,1,1,1);return a}function jd({i,w:t,d:e,floors:n,wall:s,acc:r,awn:o}){let a=new ie,c=.1+n*.2,l=e/2,h=t/2,f=ee(s,"#ffffff",.55),u=i%2===0;a.box("#aaa69c",t+.03,.05,e+.03,0,0,0,0),a.box(s,t,c,e,0,0,0,.014),u&&a.box(r,t*.2,c+.05,e+.026,t*.39,0,0,.008);let m=u?-t*.1:0,d=u?t*.76:t*.94;a.box(Xt.frame,d,.13,.014,m,.012,l+.001,0),a.box("#e9d9a8",d-.03,.05,.018,m,.02,l+.001,0),a.box(Xt.glass,d-.03,.07,.018,m,.066,l+.001,0);for(let x=0;x<=5;x++)a.box(Xt.frame,.01,.13,.024,m+(x/5-.5)*(d-.03),.012,l+.001,0);a.box(o,d+.02,.02,.1,m,.148,l+.045,.004),a.box(o,d*.6,.034,.02,m,.166,l+.02,.003);for(let x=1;x<n+0;x++){let p=.17+x*.2;if(a.box(f,t+.012,.012,e+.012,0,p-.075,0,0),u){a.box(Xt.frame,d-.02,.11,.012,m,p-.056,l,0);for(let g=0;g<4;g++){let y=m+((g+.5)/4-.5)*(d-.04);a.box(Xt.glass,(d-.04)/4-.02,.096,.016,y,p-.05,l,0),a.box(Xt.glassHi,(d-.04)/4-.02,.024,.0168,y,p+.022,l,0)}a.box("#e2dccd",d,.016,.1,m,p-.068,l+.046,0),a.box(i%4?"#f4efe3":"#b8d0d6",d,.044,.01,m,p-.052,l+.092,0),a.box(Xt.frame,d,.01,.014,m,p-.006,l+.092,0);for(let g of[-.5,0,.5])a.box("#f4efe3",.01,.06,.09,m+g*(d-.01),p-.06,l+.046,0);(x+i)%2&&a.box("#e9e8e1",.05,.035,.026,m-d*.34,p-.058,l+.03,0)}else for(let g=0;g<4;g++)Ln(a,t*.16,.11,(g-1.5)*t*.235,p,l,0,1);for(let g=0;g<3;g++)Ln(a,t*.15,.1,(g-1)*t*.28-t*.06,p,-l,3);for(let g of[-1,1])for(let y of[-.2,.18])Ln(a,.09,.1,g*h,p,y*e,g>0?1:2,0)}for(let x=1;x<n;x++){let p=.09+x*.2;a.box("#98a19f",.16,.01,.1,t*.36,p,-l-.05,0),a.bar("#98a19f",[t*.36+(x%2?.07:-.07),p,-l-.075],[t*.36+(x%2?-.07:.07),p-.2,-l-.075],.05,.01),a.box("#8d9795",.16,.007,.007,t*.36,p+.06,-l-.097,0)}a.box("#c3c6c1",t-.03,.01,e-.03,0,c,0,0);for(let x of[-1,1])a.box(f,t+.024,.045,.024,0,c-.008,x*(l-.002),.004),a.box(f,.024,.045,e+.024,x*(h-.002),c-.008,0,.004);if(a.box(ee(s,"#ffffff",.3),t*.26,.12,e*.34,-t*.2,c+.01,-.02,.008),a.box("#8f979b",t*.28,.014,e*.36,-t*.2,c+.128,-.02,0),a.box("#7f8a8e",.06,.09,.01,-t*.2,c+.01,e*.155,0),i%3)a.cyl("#dfe5e6",.055,.055,.08,t*.2,c+.03,.06,14),a.cyl("#c3cccd",.057,.02,.016,t*.2,c+.11,.06,14);else{a.box(o,t*.5,.13,.02,0,c+.05,l-.06,.003),a.box("#fffaf0",t*.4,.03,.023,0,c+.1,l-.06,0);for(let x of[-1,1])a.box("#8f989d",.01,.07,.01,x*t*.2,c,l-.07,0)}for(let x=0;x<3;x++)a.box("#b9c0c1",.06,.05,.05,t*(.02+x*.12),c+.01,-e*.3,.004);return a}function Lh(i=new ie,t="#ffffff"){i.box(t,.122,.044,.26,0,.026,0,.018),i.loft([0,1,2,3,4].map(e=>{let n=e/4,s=[.075,.04,-.03,-.085,-.11][e],r=[.066,.106,.112,.106,.068][e],o=[.05,.044,.043,.044,.05][e];return[[-o-.004,.062,s],[o+.004,.062,s],[o,r,s],[-o,r,s]]}),(e,n)=>n>.1?t:"#4d606e"),i.box(t,.08,.007,.088,0,.108,-.03,.002);for(let e of[-1,1]){for(let n of[-1,1])i.cyl("#2a2e33",.024,.024,.018,e*.055,.015,n*.078,12,0,Math.PI/2),i.cyl("#c9ced0",.012,.012,.021,e*.055,.0135,n*.078,8,0,Math.PI/2);i.box("#fff4cf",.022,.012,.006,e*.042,.046,.129,0),i.box("#d8483c",.022,.012,.006,e*.042,.048,-.129,0),i.box(t,.012,.01,.014,e*.064,.068,.05,0)}return i.box("#5c6468",.1,.012,.262,0,.024,0,0),i}function Qd(){let i=new ie;i.box("#ffffff",.145,.15,.46,0,.026,0,.022),i.box("#3f9a6a",.148,.026,.44,0,.05,0,.004),i.box("#dfe3e2",.12,.012,.36,0,.174,0,.004),i.box("#c5cbca",.08,.02,.12,0,.18,-.08,.005);for(let t of[-1,1]){for(let e=0;e<6;e++)i.box("#4d606e",.006,.05,.052,t*.0725,.1,(e-2.5)*.068,0);i.box("#8f9da6",.0065,.1,.05,t*.073,.044,.17,0);for(let e of[-.14,.14])i.cyl("#2a2e33",.026,.026,.02,t*.064,.016,e,12,0,Math.PI/2),i.cyl("#c9ced0",.012,.012,.023,t*.064,.0145,e,8,0,Math.PI/2);i.box("#fff4cf",.026,.014,.006,t*.05,.05,.23,0),i.box("#d8483c",.02,.02,.006,t*.056,.06,-.23,0)}return i.box("#4d606e",.126,.07,.006,0,.082,.229,0),i.box("#e8913c",.09,.016,.0065,0,.156,.229,0),i.box("#4d606e",.11,.045,.006,0,.1,-.229,0),i}var Dh={cream:"#f1e8d4",white:"#f7f5ef",vermilion:"#d4452f",copper:"#4d8a76",tile:"#474b52",wood:"#7a4f33",stone:"#bdb6a6",glass:"#5a83a0",bronze:"#5f8a78",brick:"#7a3e33"},Ue=(i,t,e,n)=>Math.max(i,t,e)>.7&&Math.min(i,t,e)>.2?Oi(i,t,e,n,2):Math.min(i,t,e)<.045?new fe(i,t,e):Oi(i,t,e,n,1),Ty=(i,t,e)=>({d:i.nearestPath(t,e).d-In}),Uh=new Map;function P0(i,t){let e=i+JSON.stringify(t||{});return Uh.has(e)||Uh.set(e,Je(i,t)),Uh.get(e)}function tp(i){let{group:t,H:e,occupy:n,label:s,L:r,shade:o}=i,a=(x,p,g,y,S,_=0,M)=>{let v=new te(x,typeof p=="string"?P0(p,M):p);return v.position.set(g,y,S),v.rotation.y=_,v.castShadow=!0,v.receiveShadow=!0,t.add(v),v},c=(x,p,g,y,S)=>{o(x,g,.6);let _=new ie;S(_),rs(i.B,_,x,p,g,y)},l=(x,p,g)=>(y,S)=>[x+Math.cos(g)*y+Math.sin(g)*S,p-Math.sin(g)*y+Math.cos(g)*S],h=(x,p,g=.22,y="#5f9e4e")=>{let S=e(x,p);a(Ed().scale(.05,g*1.3,.05),"#7a5a3c",x,S,p),a(vh(Math.floor(x*7+p*13)).scale(g,g*.9,g),y,x,S+g*1.6,p)};{let[x,p]=r.scenery.kamakura,g=.06,y=l(x,p,g),S=e(x,p);c(x,S,p,g,Nd);{let[b,T]=y(1,-.72);c(b,e(b,T),T,g,Ld),n(b,T,.2)}let _=-1.1;a(Ue(.26,.1,3,.03),"#c9c4b8",_-.38,e(_-.38,p)+.05,p+.4,.02),a(Ue(.32,.03,2.6,.015),"#7c8790",_-.38,e(_-.38,p)+.42,p+.4,.02);for(let b=-1;b<=1;b++)a(new Te(.015,.015,.32,6),"#7c8790",_-.38,e(_-.38,p)+.26,p+.4+b*1);t.add(i.train(_,p+1.4,Math.PI+.02,4,"#f2ede2","#2f5fa8"));let[M,v]=y(.85,.3);a(Ue(.55,.025,1.4,.01),"#cfc9bb",M,e(M,v)+.012,v,g),a(Ue(.16,.16,.5,.05),"#ffffff",M-.05,e(M,v)+.1,v+.35,g),a(Ue(.162,.05,.5,.02),"#2f9a5e",M-.05,e(M,v)+.06,v+.35,g);for(let b of[-.3,-.55])a(Ue(.1,.08,.18,.03),"#f2c230",M+.1,e(M,v)+.05,v+b,g);h(M+.15,v+.05,.13),n(x,p,1.25),n(M,v,.6),s("\u938C\u5009\u99C5",x,S+1.5,p)}let f=(x,p,g,y=0)=>{let S=i.monoY(x,p),_=i.monoDir(x,p),M=Math.atan2(_.x,_.z),v=l(x,p,M);c(x,S,p,M,b=>Xd(b,(T,A)=>e(...v(T,A))-S,y)),y?(n(...v(0,y*1.2),.8),n(...v(0,0),.65),n(...v(0,-y*.7),.6)):(n(x,p,.75),n(...v(.98,.12),.45)),s(g,x,S+.55,p)};{let x=i.mono,p=x[5],g=x[x.length-6];f(r.scenery.stationWest[0],r.scenery.stationWest[1],"\u897F\u938C\u5009\u99C5"),f(p.x,p.z,"\u5927\u8239\u99C5\uFF08\u30E2\u30CE\u30EC\u30FC\u30EB\uFF09",-1),f(g.x,g.z,"\u6E58\u5357\u6C5F\u306E\u5CF6\u99C5",1)}{let p=r.shrine,g=p?p.y:e(4.95,-.45),y=p?p.up:.75,S=g+y;for(let[v,b]of[[8.2,.8],[4.9,.7],[.35,.66]])c(4.95,e(4.95,v),v,0,T=>E0(T,0,0,0,b));c(4.95,g,-.45,0,v=>{let b=Rd(y);v.list.push(...b.list)});let _=6.3,M=.5;c(_,e(_,M),M,0,v=>v.list.push(...Cd().list));for(let v=7.1;v>1;v-=1.05)for(let b of[-1,1])c(4.95+b*.165,e(4.95,v)+.06,v,0,T=>Ps(T,0,0,0,.62));n(_,M,.8),n(4.95,-1.55,1.4),n(4.95,-2.2,1.3),n(4.95,-.45,.75),s("\u9DB4\u5CA1\u516B\u5E61\u5BAE",4.95,S+1.35,-1.6)}{let g=e(-2.4,6.4),y=.15,S=P0(Dh.bronze,{roughness:.5,metalness:.35});a(Ue(.95,.1,.85,.03),Dh.stone,-2.4,g+.05,6.4,y),a(new Te(.42,.46,.12,24),"#9f998a",-2.4,g+.16,6.4);let _=new Pe,M=(v,b,T,A,E=1,I=1,C=1)=>{let O=new te(v,S);return O.position.set(b,T,A),O.scale.set(E,I,C),O.castShadow=!0,_.add(O),O};M(new Ze(.36,28,16),0,.12,.06,1.25,.36,.85);for(let v of[-1,1])M(new Ze(.13,20,12),v*.3,.12,.2,1.2,.6,1);M(new Ze(.23,28,18),0,.37,-.05,1.08,1.2,.74),M(new Ze(.19,24,14),0,.5,-.07,1.5,.55,.85),M(new Ze(.11,18,10),0,.2,.18,1.35,.45,.8),M(new Ze(.115,24,16),0,.71,-.03,1,1.12,1),M(new en(.11,2),0,.76,-.045,1.04,.85,1.02),M(new Ze(.055,16,10),0,.84,-.05,1.1,.8,1.1);for(let v of[-1,1])M(new fo(.02,.1,4,8),v*.112,.68,-.02);_.position.set(-2.4,g+.22,6.4),_.rotation.y=y,_.scale.setScalar(1.25),t.add(_),n(-2.4,6.4,.8),s("\u9577\u8C37\u306E\u5927\u4ECF",-2.4,g+1.35,6.4)}{let g=new Ze(1,48,24,0,Math.PI*2,0,Math.PI/2),y=g.attributes.position,S=[];for(let E=0;E<y.count;E++){let I=y.getX(E),C=y.getY(E),O=y.getZ(E),N=1+.08*Math.sin(I*7+O*5)+.05*Math.sin(O*11);y.setXYZ(E,I*N,C*N,O*N);let H=new Wt(C<.18?"#b9a98a":C<.3?"#8aa35a":"#4f8a45");S.push(H.r,H.g,H.b)}g.setAttribute("color",new Kt(S,3)),g.computeVertexNormals();let _=new te(g,Je("#ffffff",{vertexColors:!0,roughness:.95}));_.scale.set(2.1,.95,1.5),_.position.set(-20.5,-.12,14.4),_.castShadow=_.receiveShadow=!0,t.add(_);let M=Ey(5);for(let E=0;E<26;E++){let I=M()*Math.PI*2,C=Math.sqrt(M())*.85,O=-20.5+Math.cos(I)*C*2,N=14.4+Math.sin(I)*C*1.4,H=-.12+.95*Math.sqrt(Math.max(0,1-C*C))-.05,J=.16+M()*.1;a(Td().scale(J,J,J),M()<.5?"#3f7d43":"#4f8f4a",O,H+J*.6,N,M()*6)}let v=.83;a(new Te(.035,.07,1,16),"#e8e8e6",-20.5+.2,v+.5,14.4-.1),a(new Te(.17,.12,.08,24),"#d8dade",-20.5+.2,v+.98,14.4-.1),a(new Te(.06,.06,.12,16),"#bfe3f2",-20.5+.2,v+1.08,14.4-.1,0,{roughness:.1,metalness:.3}),a(new Ze(.06,16,8,0,Math.PI*2,0,Math.PI/2),"#9aa0a8",-20.5+.2,v+1.14,14.4-.1);let b=-20.5+.9,T=14.4-1.2,A=10.2;a(Ue(.12,.04,T-A,.015),"#d9d4c6",b,.12,(T+A)/2,-.05),s("\u6C5F\u306E\u5CF6",-20.5,2,14.4)}{let g=e(-6.6,-18.4),y=l(-6.6,-18.4,.05),S=(_,M,v,b,T)=>{let[A,E]=y(v,T);return a(_,M,A,g+b,E,.05)};S(Ue(2.3,.62,.86,.04),"#f3ede0",-.35,.31,0),S(Ue(.95,1.2,.9,.04),"#f7f3ea",1.05,.6,0),S(Ue(.36,.86,.94,.03),"#7fb0c8",.42,.43,0);for(let _=0;_<3;_++)S(Ue(2,.09,.88,.01),"#6d95b0",-.45,.14+_*.19,0);for(let _=0;_<5;_++)S(Ue(.74,.09,.92,.01),"#6d95b0",1.05,.2+_*.2,0);S(Ue(.97,.05,.93,.01),"#c8683f",1.05,1.13,0),S(Ue(2.36,.05,.92,.02),"#cfd2cd",-.35,.64,0),S(Ue(1.5,.03,.56,.01),"#8fbf6a",-.55,.675,0);for(let[_,M]of[[-1.1,.1],[-.7,-.12],[-.3,.12],[.05,-.08]])S(vh(1).scale(.09,.08,.09),"#5f9e4e",_,.75,M);S(Ue(1,.06,.95,.02),"#b9bfc2",1.05,1.22,0),S(Ue(.34,.16,.4,.02),"#a9b1b5",1.12,1.32,0),S(Ue(2.5,.035,.3,.015),"#4f7f9c",-.2,.3,.55);for(let _ of[-1.3,-.6,.1,.8])S(new Te(.014,.014,.3,8),"#8b9296",_,.15,.67);S(Ue(.7,.14,.03,.01),"#2f7d74",-.35,.52,.45);for(let _ of[-.7,.05]){let[M,v]=y(_,1);a(Ue(.46,.15,.15,.03),"#ffffff",M,e(M,v)+.1,v,.05),a(Ue(.42,.05,.155,.01),"#5c6f7e",M,e(M,v)+.13,v,.05),a(Ue(.45,.03,.156,.01),"#d8662b",M,e(M,v)+.06,v,.05)}for(let[_,M]of[[-19.62,"#e7e1d2"]])a(Ue(4.2,.09,.22,.03),"#c9c4b8",-7.2,e(-7.2,_)+.05,_,.03),a(Ue(3.8,.03,.28,.015),"#7c8790",-7.2,e(-7.2,_)+.38,_,.03);t.add(i.train(-8.6,-19.38,Math.PI/2+.03,5,"#f2ede2","#d8662b")),n(-6.6,-18.4,1.7),s("\u5927\u8239\u99C5",-6.6,g+1.4,-18.4);{let v=e(-10.3,-21),b=P0("#f6f4ee",{roughness:.6}),T=new Pe,A=(I,C,O,N,H=1,J=1,K=1)=>{let at=new te(I,b);at.position.set(C,O,N),at.scale.set(H,J,K),at.castShadow=!0,T.add(at)};A(new Ze(.42,28,16,0,Math.PI*2,0,Math.PI/2),0,0,0,1.15,1.1,.85),A(new Te(.09,.12,.2,16),0,.5,0),A(new Ze(.2,24,16),0,.72,.02,.92,1.12,.95),A(new Ze(.24,28,18),0,.7,-.07,1.02,1.3,.95),A(new Ze(.3,28,14),0,.42,-.1,1.05,.9,.8),A(new Ze(.06,16,10),0,.98,-.05,1.2,.8,1.2);let E=new te(new Ze(.155,24,16),P0("#fbf8f1",{roughness:.5}));E.position.set(0,.7,.08),E.scale.set(.95,1.18,.8),T.add(E),T.position.set(-10.3,v+.02,-21),T.rotation.y=.5,t.add(T),a(Ue(1,.06,.8,.02),Dh.stone,-10.3,v+.01,-21),n(-10.3,-21,.7),s("\u5927\u8239\u89B3\u97F3",-10.3,v+1.45,-21)}}let u=(x,p,g,y,S)=>{let _=e(x,p),M=l(x,p,g);if(c(x,_,p,g,v=>v.list.push(...Id().list)),S){let[v,b]=M(0,1.35);c(v,e(v,b),b,g,T=>T.list.push(...Pd().list)),n(v,b,.5)}for(let v=0,b=S?1.62:.66;v<16;v++,b+=.15){let[T,A]=M(0,b);if(Ty(r,T,A).d<.74)break;let E=e(T,A);a(Ue(.6,.09,.165,.01),v%2?"#c9c4b6":"#b5b0a3",T,E+.035,A,g);for(let I of[-.35,.35]){let[C,O]=M(I,b);a(Ue(.07,.14,.17,.01),"#9c988c",C,e(C,O)+.05,O,g)}n(T,A,.4)}n(x,p,.85),y&&s(y,x,_+1.3,p)};r.scenery.temples.forEach(([x,p,g,y],S)=>u(x,p,g,S?null:"\u5BFA\u793E\u306E\u8C37\u6238",y));let m=(x,p,g,y,S,_)=>{let M=e(x,p),v=l(x,p,g);if(c(x,M+.01,p,g,b=>b.list.push(...Sh(_,null).list)),S){let[b,T]=v(S[0],S[1]);c(b,e(b,T)+.01,T,g,A=>{let E=Sh(_,S,!0);A.list.push(...E.list)}),n(b,T,1)}n(x,p,1.1);for(let b of[-1.32,.75])n(...v(b,.1),.5);s(y,x,M+1.35,p)},d=r.scenery.schools;m(d.nishi[0],d.nishi[1],r.street?0:.35,"\u897F\u938C\u5009\u5C0F\u5B66\u6821",d.nishi[2],{roof:"#7d9c6a",acc:"#d98a5a",tower:.3,bays:8}),m(d.tebiro[0],d.tebiro[1],r.street?0:-.2,"\u624B\u5E83\u4E2D\u5B66\u6821",d.tebiro[2],{roof:"#b77a55",acc:"#e3c98f",tower:-.26,bays:10,tree:"green",wall:"#f4ecdf"}),m(d.kamakura[0],d.kamakura[1],r.street?0:.25,"\u938C\u5009\u9AD8\u6821",d.kamakura[2],{roof:"#4a86a5",acc:"#8fb3c4",tower:.38,bays:8,tree:"green",wall:"#fbf8f0"}),m(d.shichiri[0],d.shichiri[1],r.street?0:.05,"\u4E03\u91CC\u30AC\u6D5C\u9AD8\u6821",d.shichiri[2],{roof:"#3f86a3",acc:"#e8b26a",tower:-.34,bays:9,tree:"green",wall:"#ffffff"}),r.street&&s("\u938C\u5009\u5C71",-6.95,e(-6.95,-3.9)+.75,-3.9),s("\u624B\u5E83\u4EA4\u5DEE\u70B9",-7.7,e(-7.7,-11.6)+.9,-11.6),s("\u7A32\u6751\u30F6\u5D0E",-3.5,e(-3.5,11.2)+1,11.2),s("\u7531\u6BD4\u30F6\u6D5C",.8,.9,10.9)}function Ey(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var N0=(i,t,e)=>i<t?t:i>e?e:i,Nr=class{constructor(t){this.p=t;let e=t.length,n=this.cum=new Float64Array(e),s=this.t=[];for(let r=1;r<e;r++)n[r]=n[r-1]+Math.hypot(t[r].x-t[r-1].x,t[r].y-t[r-1].y,t[r].z-t[r-1].z);this.len=n[e-1];for(let r=0;r<e;r++){let o=t[Math.max(0,r-1)],a=t[Math.min(e-1,r+1)],c=Math.hypot(a.x-o.x,a.y-o.y,a.z-o.z)||1;s.push({x:(a.x-o.x)/c,y:(a.y-o.y)/c,z:(a.z-o.z)/c})}}at(t,e={}){let n=this.cum,s=n.length;t=N0(t,0,this.len);let r=0,o=s-1;for(;o-r>1;){let S=r+o>>1;n[S]<=t?r=S:o=S}let a=n[o]-n[r]||1,c=(t-n[r])/a,l=c*c,h=l*c,f=this.p[r],u=this.p[o],m=this.t[r],d=this.t[o],x=2*h-3*l+1,p=(h-2*l+c)*a,g=3*l-2*h,y=(h-l)*a;return e.x=f.x*x+m.x*p+u.x*g+d.x*y,e.y=f.y*x+m.y*p+u.y*g+d.y*y,e.z=f.z*x+m.z*p+u.z*g+d.z*y,e.dx=m.x+(d.x-m.x)*c,e.dy=m.y+(d.y-m.y)*c,e.dz=m.z+(d.z-m.z)*c,e}},na=class{constructor(t,{v:e=.9,a:n=.28,dwell:s=2.5,start:r=0,from:o=0,to:a=t.len}={}){Object.assign(this,{rail:t,from:o,to:a,start:r});let c=this.D=a-o,l=Math.min(e/n,Math.sqrt(c/n));this.a=n,this.ta=l,this.v=n*l,this.run=2*l+Math.max(0,(c-n*l*l)/this.v),this.half=this.run+s}dist(t){let e=((t+this.start)%(this.half*2)+this.half*2)%(this.half*2),n=e>=this.half,s=Math.min(this.run,n?e-this.half:e),{a:r,ta:o,v:a,run:c,D:l}=this,h=s<o?r*s*s/2:s>c-o?l-r*(c-s)**2/2:r*o*o/2+a*(s-o);return this.from+(n?l-h:h)}},wy=.8,Ay=1/240,ia=class{constructor({id:t,arcs:e,stepMs:n=380,gates:s=[],start:r=0}){this.id=t,this.n=e.length,this.step=Math.max(60,n)/1e3,this.cum=[0];for(let o of e)this.cum.push(this.cum[this.cum.length-1]+o);this.total=this.cum[this.n],this.vc=this.total/this.n/this.step,this.acc=this.vc/(1.05*this.step),this.dec=this.vc*this.vc/(2*.52*this.total/this.n),this.gates=s,this.s=0,this.v=0,this.a=0,this.t=-.25*this.step,this.cursor=r,this.since=0,this.moving=!0,this.done=!1}sync(t,e){(t!==this.cursor||e!==this.moving)&&((t>this.cursor||!this.moving)&&(this.since=0),this.cursor=Math.max(this.cursor,t),this.moving=e)}resync(){let t=this.cum[Math.min(this.n,this.cursor)];this.s<t&&(this.s=t),this.v=0,this.done=this.s>=this.total-1e-6}get limit(){if(this.cursor>=this.n)return this.total;if(!this.moving)return Math.max(this.cum[this.cursor],Math.min(this.total,this.s+(this.s>this.cum[this.cursor]?this.v*this.v/(2*this.dec):0)));for(let t of this.gates)if(t>this.cursor)return this.cum[t];return this.total}advance(t){if(this.done)return this.s;let e=t;for(;e>1e-9&&!this.done;){let n=Math.min(Ay,e);if(e-=n,this.t+=n,this.since+=n,this.t<0)continue;let s=this.limit,r=s-this.s,o=this.cursor+(this.moving?Math.min(1,this.since/this.step):0),a=this.s/this.total*this.n-(Math.min(this.n,o)-wy),c=this.moving?N0(1-a*.3,.88,1.12):1;a<-2.2&&(c=1.9);let l=Math.sqrt(2*this.dec*Math.max(0,r)),h=Math.min(this.vc*c,l),f=this.v;this.v+=N0(h-this.v,-this.dec*1.35*n,this.acc*n),r<1e-4||r<.02&&this.v<.03?(this.s=Math.max(this.s,s),this.v=0):this.s=Math.min(s,this.s+(f+this.v)/2*n),this.s>=s&&(this.v=0),this.a=(this.v-f)/n,this.s>=this.total-1e-6&&this.cursor>=this.n&&(this.s=this.total,this.v=0,this.done=!0)}return this.s}where(t=this.s){let e=0;for(;e<this.n-1&&t>=this.cum[e+1];)e++;return{i:e,f:N0((t-this.cum[e])/(this.cum[e+1]-this.cum[e]),0,1)}}get resting(){return this.v<1e-4&&this.t>=0}};var un=(i,t,e)=>({d:i.nearestPath(t,e).d-In});function Ds(i,t,e,n,s,r=.2,o=.02,a=e,c=0,l=.02){let h=Qe(t,r),f=[],u=[],m=[[-e/2-l,-o],[-e/2,0],[e/2,0],[e/2+l,-o]];h.forEach(g=>{let y=-g.dz,S=g.dx,_=Math.max(i.height(g.x-y*a/2,g.z-S*a/2),i.height(g.x+y*a/2,g.z+S*a/2),i.height(g.x,g.z),.07)+n;for(let[M,v]of m)f.push(g.x+y*(M+c),_+v,g.z+S*(M+c))});let d=m.length;for(let g=0;g<h.length-1;g++)for(let y=0;y<d-1;y++){let S=g*d+y,_=S+1,M=S+d,v=M+1;u.push(S,_,M,_,v,M)}let x=new xe;x.setAttribute("position",new Kt(f,3)),x.setIndex(u),x.computeVertexNormals();let p=new te(x,s);return p.receiveShadow=!0,p}function Ry(i,t,e,n,s=.3,r=.3){let o=Qe(t,(s+r)/2),a=[];for(let c=0;c<o.length;c+=2){let l=o[c],h=new ti(.035,s);h.rotateX(-Math.PI/2),h.rotateY(Math.atan2(l.dx,l.dz)),h.translate(l.x,Math.max(i.height(l.x,l.z),.07)+e,l.z),a.push(h)}return new te(v0(a),n)}var Dr={uCam:{value:new G},uCar:{value:new G},uOn:{value:0},uTime:{value:0}};function L0(i,t=!1){i.userData.occl||(i.userData.occl=!0,i.onBeforeCompile=e=>{Object.assign(e.uniforms,Dr),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},i.customProgramCacheKey=()=>"occl"+t)}var ep={spring:["#7fb65c","#6ca851","#8cc067","#5f9a4c"],earlysummer:["#6fb257","#5aa24d","#88c05c","#4c9348"],summer:["#4f9a4c","#3f8a47","#62a855","#377c41"],autumn:["#7d9f50","#5f8f4a","#94a653"]},Cy={spring:["#f3b9c9","#f7c9d5","#eaa6bb"],earlysummer:["#b7d86a","#a3cf5e"],summer:["#79b84f","#8cc35b"],autumn:["#d98a3a","#cc6433","#e0ac47","#c24f38","#b9803a"]},Iy={spring:.16,earlysummer:.2,summer:.15,autumn:.34},Fh={west:"spring",yama:"spring",tebiro:"earlysummer",ofuna:"summer",coastwest:"summer",shichiri:"summer",kitakamakura:"autumn",central:"autumn",zushi:"summer"},Lr={west:{walls:["#fbf5e6","#f4ead2","#f7f3ea","#e9e1d0"],roofs:["#5b6675","#8b5a45","#4f6173","#6e7a80","#a0644c"],gable:.8,tall:.6},tebiro:{walls:["#f6efdd","#efe3c8","#e7ddca","#f2ece0"],roofs:["#6f7780","#7d5a48","#557263","#8a6a52"],gable:.35,tall:.4},ofuna:{walls:["#f4f0e8","#e6e4df","#dfe6ea","#f1e2cf","#e8d5c4"],roofs:["#8d949b","#6d7780","#7b6a5c"],gable:.5,tall:.8},kitakamakura:{walls:["#efe3cb","#d9c4a2","#e6d9c0"],roofs:["#50555c","#5b4a3f","#454b52"],gable:.75,tall:.2},yama:{walls:["#fbf8f0","#efe9dc","#e4ddd0","#dbe0dc"],roofs:["#5c5248","#4c5b52","#6b6f73"],gable:.25,tall:.6,shed:.6},coastwest:{walls:["#ffffff","#f4f7f8","#fbf3e2","#dfeef2"],roofs:["#4a7f9c","#5f97a6","#c98257","#5d6b78"],gable:.6,tall:.6},shichiri:{walls:["#ffffff","#f6fafa","#fdf2df","#d9ecf1"],roofs:["#3f86a3","#64a3b0","#cf8a5d","#6b7f8a"],gable:.55,tall:.6},central:{walls:["#f5ead4","#efe0c4","#f8f2e6","#e3d0b0"],roofs:["#565c63","#6e4f40","#4e5a55"],gable:.7,tall:.5},zushi:{walls:["#ffffff","#fbf6ea","#e6f0f3","#fdeede"],roofs:["#c9764f","#3f86a3","#d08f5c","#5c8f9c"],gable:.5,tall:.55}},Py=[[-6.25,-16.6,1.2],[-9.5,-18.3,1.2],[-18.2,7,1.3],[4.95,-1.4,1.7],[6.15,.55,.8],[-2.4,6.4,1],[-6.6,-18.4,2]];function np(i){i.street&&Ny(i);let t=Object.assign({west:[-11.9,0],tebiro:[-14.6,-10.6],yama:[-4.7,-4.3]},i.scenery.lots),e=vi/2,n=[],s=i.net.roads.map(f=>[f.pts,f.w/2+(i.land?.4:.14)]).concat(i.net.rails.map(f=>[f,.3]),[[i.scenery.monorail,.45]]).map(([f,u])=>[Qe(f,.15),u]),r=i.scenery,o=Object.values(r.schools).filter(f=>f[2]).map(([f,u,m])=>[f+m[0],u+m[1]]),[a,c]=r.kamakura,l=Py.concat([[a,c,1.5],[a+.9,c+.3,.8]],r.temples.map(([f,u])=>[f,u,1.1]),i.net.tunnels.map(f=>[f.x+f.dx*.8,f.z+f.dz*.8,f.w/2+.9]),[[r.stationWest[0],r.stationWest[1],1.3]],Object.values(r.schools).map(([f,u])=>[f,u,1.3]),o.map(([f,u])=>[f,u,1]));for(let f of i.tiles)f.visualScale&&l.push([f.anchor.x,f.anchor.z,Pn/2*f.visualScale+.34]);let h=(f,u)=>l.every(([m,d,x])=>(m-f)**2+(d-u)**2>x*x)&&s.every(([m,d])=>m.every(x=>(x.x-f)**2+(x.z-u)**2>d*d));i.estates=i.def.estate?Ly(i):[];for(let f of i.estates)for(let u=-f.hx;u<=f.hx+.01;u+=f.hx/2)for(let m=-f.hz;m<=f.hz+.01;m+=f.hz/2)l.push([f.x+u,f.z+m,.42]);i.plots={};for(let[f,[u,m]]of Object.entries(t)){let d=[];for(let p=-30;p<=30;p++)for(let g=-30;g<=30;g++){let y=u+p*.18,S=m+g*.18,_=1/0,M=-1/0,v=0,b=S<Ie(y)-2.6;for(let T=-1;b&&T<=1;T++)for(let A=-1;A<=1;A++){let E=y+T*e,I=S+A*e,C=i.height(E,I);if(_=Math.min(_,C),M=Math.max(M,C),v+=C/9,un(i,E,I).d<(i.street?.82:.68)||!h(E,I)){b=!1;break}}b&&M-_<1.1&&d.push({x:y,z:S,y:v,w:(p*p+g*g)*.03+(M-_)*9})}d.sort((p,g)=>p.w-g.w);let x=i.plots[f]=[];for(let p of d){if(x.length>=8)break;if(n.some(_=>Math.abs(_.x-p.x)<vi+.14&&Math.abs(_.z-p.z)<vi+.14))continue;let g=0,y=1/0;for(let _=0;_<4;_++){let M=_*Math.PI/2,v=un(i,p.x+Math.sin(M)*.9,p.z+Math.cos(M)*.9).d;v<y-.02&&(y=v,g=M)}let S={x:p.x,y:p.y+(i.street?.06:.02),z:p.z,ry:g,half:e};x.push(S),n.push(S)}}for(let f of n)i.flats.push({x:f.x,z:f.z,y:f.y-(i.street?.06:.02),half:e});return i.plots}function Ny(i){let t=(s,r,o,a,c=.26)=>{let l=0,h=0;for(let m of[-1,0,1])for(let d of[-1,0,1])l+=i.height(s+m*o,r+d*a),h++;let f=i.nearestPath(s,r),u=l/h;return f.d<2.8?Math.max(f.y-.06,Math.min(u,f.y+c)):u};for(let[s,r,o]of Object.values(i.scenery.schools)){let a={x:s-.26,z:r+.1,hx:1.36,hz:.52};if(a.y=t(a.x,a.z,a.hx,a.hz),i.flats.push(a),o){let c={x:s+o[0],z:r+o[1],hx:.98,hz:.6};c.y=Math.max(a.y-.2,Math.min(a.y+.2,t(c.x,c.z,c.hx,c.hz))),i.flats.push(c)}}for(let[s,r,o,a]of i.scenery.temples)if(i.flats.push({x:s,z:r,half:.78,y:t(s,r,.7,.7)}),a){let c=s+Math.sin(o)*1.35,l=r+Math.cos(o)*1.35;i.flats.push({x:c,z:l,half:.36,y:t(c,l,.4,.4)})}if(i.scenery.east)for(let[s,r,o]of[["shrine",.72,.62],["club",1.05,.5]]){let[a,c]=i.scenery.east[s];i.flats.push({x:a,z:c,hx:r,hz:o,y:t(a,c,r,o)})}let e=i.height(4.95,i.land?1.6:.3),n=.72;i.shrine={y:e,up:n},i.flats.push({x:4.95,z:-.54,hx:1,hz:.74,y:e-.01},{x:4.95,z:-2.18,hx:1.22,hz:.5,y:e+n-.04},{x:6.35,z:.5,hx:.6,hz:.5,y:e-.05})}function Ly(i){return Object.entries(i.scenery.estates||{}).map(([t,[e,n,s]])=>{let r=R0[t],o=s%2?r.hz:r.hx,a=s%2?r.hx:r.hz,c=i.nearestPath(e,n),l=0;for(let f=-1;f<=1.01;f+=.5)for(let u=-1;u<=1.01;u+=.5)l+=i.height(e+f*o,n+u*a)/25;let h=Math.max(c.y-.1,Math.min(l,c.d<2.6?c.y+.2:9));return i.flats.push({x:e,z:n,y:h,hx:o,hz:a}),{id:t,x:e,z:n,y:h+.05,ry:s*Math.PI/2,hx:o,hz:a,top:r.top}})}function ip(i){let t=new Pe;t.name="props";let e=new Pe,n=new Pe;t.add(n);let s=new b0,r=ws(20261219),o=()=>r(),a=new Map,c=(R,F)=>R*4099+F,l=0,h=(R,F,L)=>{let $=c(Math.floor(R),Math.floor(F));a.has($)||a.set($,[]),a.get($).push([R,F,L]),l=Math.max(l,L)},f=(R,F,L)=>{let $=Math.ceil(L+l),tt=Math.floor(R),it=Math.floor(F);for(let pt=-$;pt<=$;pt++)for(let mt=-$;mt<=$;mt++){let w=a.get(c(tt+pt,it+mt));if(w){for(let[D,Y,X]of w)if((D-R)**2+(Y-F)**2<=(X+L)**2)return!1}}return!0};for(let R of Object.values(i.plots))for(let F of R)for(let L of[-.35,0,.35])for(let $ of[-.35,0,.35])h(F.x+L,F.z+$,.24);for(let R of i.estates||[])for(let F=-R.hx;F<=R.hx+.01;F+=R.hx/2)for(let L=-R.hz;L<=R.hz+.01;L+=R.hz/2)h(R.x+F,R.z+L,.34);let u=(R,F)=>i.height(R,F),m=[],d=[],x=(R,F,L,$=.3)=>d.push([R,F,L,$]);for(let R of i.estates||[])for(let F of[-.5,0,.5])for(let L of[-.5,0,.5])x(R.x+F*R.hx,R.z+L*R.hz,.5);let p=(R,F,L,$)=>m.push({text:R,x:F,y:L,z:$});for(let R of i.tiles)(!R.next.length||!i.prev.get(R.id).length)&&h(R.anchor.x,R.anchor.z,i.land&&i.land.plaza[R.id]||1.25);for(let R of i.tiles)R.visualScale&&h(R.anchor.x,R.anchor.z,Pn/2*R.visualScale+.6);let g=Je("#85888d",{roughness:.92}),y=Je("#dcd7ca",{roughness:.95}),S=Je("#a9a9a4",{roughness:.95}),_=new jn({color:16052710}),M=i.net;for(let R of M.roads)t.add(Ds(i,R.pts,R.w+.2,.014,y,.12,.03));for(let R of M.roads){t.add(Ds(i,R.pts,R.w,.022,g,.12,.02,R.w+.2));let F=Qe(R.pts,.1),L=Math.round(R.cut[0]/.1),$=Math.round(R.cut[1]/.1);t.add(Ry(i,F.slice(L,F.length-$).map(tt=>[tt.x,tt.z]),.03,_));for(let tt of Qe(R.pts,.35))h(tt.x,tt.z,R.w/2+.14)}let v=(R,F,L,$,tt,it=-9,pt=10)=>{let mt=new fr(R,pt).rotateX(-Math.PI/2),w=mt.attributes.position,D=Math.max(it,u(F,L));for(let X=0;X<w.count;X++)D=Math.max(D,u(F+w.getX(X),L+w.getZ(X)));mt.translate(F,D+$,L);let Y=new te(mt,tt);return Y.receiveShadow=!0,t.add(Y),D},b=(R,F=0)=>{let L=new De;if(L.absarc(0,0,R,0,Math.PI*2),F){let $=new Ni;$.absarc(0,0,F,0,Math.PI*2,!0),L.holes.push($)}return L};{let[R,F]=M.plaza,L=v(b(.84),R,F,.02,y);v(b(.72,.25),R,F,.03,g,L),t.add(Ds(i,i.scenery.r304.filter(it=>it[1]<F+1),.56,.036,g,.12,.02,.76));let $=new te(new Te(.26,.27,.06,28),Je("#dcd7ca"));$.position.set(R,L+.02,F),e.add($);let tt=new te(new Te(.22,.22,.02,28),Je("#8fc063"));tt.position.set(R,L+.055,F),e.add(tt);for(let[it,pt,mt]of[[0,0,"#5a9a4c"],[.12,.04,"#f0c24d"],[-.1,.08,"#e58fa8"],[0,-.13,"#ffffff"]]){let w=new te(new en(it||pt?.05:.12,1),Je(mt));w.position.set(R+it,L+(it||pt?.08:.14),F+pt),e.add(w)}h(R,F,.95)}{let R=new De;R.moveTo(-.62,-.05),R.lineTo(.62,-.05),R.lineTo(.62,.86),R.lineTo(-.62,.86),R.closePath(),v(R,4.95,-.02,.018,Je("#d9d0bb",{roughness:.95}))}t.add(Ds(i,[[4.95,7.6],[4.95,-.2]],.24,.07,Je("#dccba4"),.2,.06)),t.add(Ds(i,nd(.17,...M.coastX),.08,.05,Je("#cfcabd"),.2,.16));let T=Je("#b8b2a5",{roughness:.9}),A=Je("#d6d1c4",{roughness:.9}),E=new jn({color:1909030});for(let R of M.tunnels){let F=Math.atan2(-R.dx,-R.dz),L=Math.cos(F),$=-Math.sin(F),tt=.56,it=new De;it.moveTo(-R.w/2,-.3),it.lineTo(R.w/2,-.3),it.lineTo(R.w/2,R.h),it.lineTo(-R.w/2,R.h),it.closePath();let pt=(mt,w,D,Y,X)=>{let Q=new te(mt,w);return Q.position.set(R.x+L*D+Math.sin(F)*X,R.y+Y,R.z+$*D+Math.cos(F)*X),Q.rotation.y=F,Q.castShadow=Q.receiveShadow=!0,e.add(Q),Q};for(let[mt,w]of R.holes){let D=(mt[0]-R.x)*L+(mt[1]-R.z)*$,Y=Math.min(.36,R.h-.16-w),X=(Ct,Tt)=>(Ct.moveTo(D-Tt,-.29),Ct.lineTo(D-Tt,Y),Ct.absarc(D,Y,Tt,Math.PI,0,!0),Ct.lineTo(D+Tt,-.29),Ct.closePath(),Ct);it.holes.push(X(new Ni,w));let Q=new te(new fr(X(new De,w+.03),16),E);Q.position.set(R.x-Math.sin(F)*.12,R.y,R.z-Math.cos(F)*.12),Q.rotation.y=F,t.add(Q);let Mt=X(new De,w+.06);Mt.holes.push(X(new Ni,w)),pt(new Ye(Mt,{depth:.05,bevelEnabled:!1,curveSegments:14}),A,0,0,0)}pt(new Ye(it,{depth:tt,bevelEnabled:!1,curveSegments:14}),T,0,0,-tt),pt(Oi(R.w+.12,.09,.2,.02),A,0,R.h+.03,-.05),h(R.x,R.z,R.w/2+.1),h(R.x+R.dx*.6,R.z+R.dz*.6,R.w/2+.2);for(let mt of[-.8,-1.6])h(R.x+R.dx*mt,R.z+R.dz*mt,R.w/2+.35)}let I=Je("#a89c8a",{roughness:1}),C=Je("#7d8288",{metalness:.55,roughness:.35}),O=Hn(new fe(1,1,1)),N=(R,F)=>{t.add(Ds(i,R,F-.06,.022,I,.2,.05,F));for(let L of[-.075,.075])t.add(Ds(i,R,.012,.046,C,.2,.018,F,L,.003));for(let L of Qe(R,.13)){let $=-L.dz,tt=L.dx,it=Math.max(u(L.x-$*F/2,L.z-tt*F/2),u(L.x+$*F/2,L.z+tt*F/2),u(L.x,L.z),.07);s.add(O,"#7a6553",L.x,it+.024,L.z,.235,.014,.05,Math.atan2(L.dx,L.dz))}for(let L of Qe(R,.35))h(L.x,L.z,F/2+.1)};for(let R of M.rails)N(R,.34);{let R=Qe(M.coastRail,1.55),F=R.map(L=>{let $=L.x-L.dz*.225,tt=L.z+L.dx*.225,it=Math.max(u($,tt),.07);return{p:L,x:$,z:tt,y:it,wy:Math.max(u(L.x,L.z),.07)+.475}});F.forEach((L,$)=>{let tt=new ie,it=.225;tt.box("#b9b5a8",.05,.05,.05,it,-.02,0,.004),tt.cyl("#7f8a86",.012,.009,.56,it,0,0,8),tt.bar("#7f8a86",[it,.52,0],[-.03,.52,0],.01),tt.bar("#7f8a86",[it,.42,0],[.05,.515,0],.006),tt.box("#e9e4d2",.014,.022,.014,0,.492,0),rs(s,tt,L.p.x,L.y,L.p.z,Math.atan2(L.p.dx,L.p.dz)+Math.PI);let pt=F[$+1];if(!pt)return;let mt=new ie,w=(D,Y)=>[(pt.p.x-L.p.x)*D,(pt.wy-L.wy)*D-Y*4*D*(1-D),(pt.p.z-L.p.z)*D];for(let D=0;D<4;D++){mt.bar("#454d52",w(D/4,.004),w((D+1)/4,.004),.005);let Y=w(D/4,.03),X=w((D+1)/4,.03);Y[1]+=.045,X[1]+=.045,mt.bar("#59625f",Y,X,.004)}rs(s,mt,L.p.x,L.wy,L.p.z)})}let H=Hd();t.add(H);let J=1.5,K=new cr(i.scenery.monorail.map(([R,F])=>new G(R,0,F)),!1,"centripetal"),at=Qe(K.getSpacedPoints(400).map(R=>[R.x,R.z]),.2);{let R=at.map(tt=>{let it=.1;for(let[pt,mt]of[[0,0],[.6,0],[-.6,0],[0,.6],[0,-.6]])it=Math.max(it,u(tt.x+pt,tt.z+mt));return it+J}),F=(tt,it,pt)=>tt.map((mt,w)=>pt(Array.from({length:it*2+1},(D,Y)=>tt[Math.max(0,Math.min(tt.length-1,w+Y-it))]))),L=tt=>tt.reduce((it,pt)=>it+pt,0)/tt.length,$=F(F(F(R,6,tt=>Math.max(...tt)),12,L),8,L);at.forEach((tt,it)=>{tt.y=$[it]});for(let tt=0;tt<at.length;tt++){let it=0,pt=0;for(let w=-3;w<=3;w++){let D=at[Math.max(0,Math.min(at.length-1,tt+w))];it+=D.dx,pt+=D.dz}let mt=Math.hypot(it,pt)||1;at[tt].sx=it/mt,at[tt].sz=pt/mt}}let nt=(R,F)=>{let L=at[0],$=1/0;for(let tt of at){let it=(tt.x-R)**2+(tt.z-F)**2;it<$&&($=it,L=tt)}return L},lt=(R,F)=>nt(R,F).y,ot=(R,F)=>{let L=nt(R,F);return{x:L.sx,z:L.sz}};t.add(kd(at));for(let R=0;R<at.length;R+=12){let F=at[R],L=.4,$=!1,tt,it;for(let w of[.4,-.4])if(tt=F.x-F.sz*w,it=F.z+F.sx*w,un(i,tt,it).d>=.8&&f(tt,it,.06)){L=w,$=!0;break}if(!$)continue;h(tt,it,.2);let pt=Math.max(u(tt,it),.05),mt=new ie;Wd(mt,L,F.y-pt),rs(s,mt,F.x,pt,F.z,Math.atan2(F.sx,F.sz)+Math.PI)}let dt=Vd();t.add(dt),tp({group:e,B:s,shade:x,H:u,occupy:h,free:f,label:p,L:i,monoY:lt,monoDir:ot,mono:at,train:(R,F,L,$,tt,it)=>{let pt=Gd($,tt,it);return pt.position.set(R,Math.max(u(R,F),.07)+.05,F),pt.rotation.y=L,t.add(pt),new Pe}});let U=(()=>{let R=[-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,.5,0,1,-.22,0,1,.22],F=[0,4,1,1,4,5,1,5,2,2,5,3,3,5,4,3,4,0],L=new xe;L.setAttribute("position",new Kt(R,3)),L.setIndex(F);let $=L.toNonIndexed();return $.computeVertexNormals(),Hn($)})(),z=R=>os(R),W=[3,17,29,41],V=R=>W.map(F=>z(R(F))),et={round:V(R=>_i.round(R)),roundL:V(R=>_i.round(R,!0)),tall:V(R=>_i.tall(R)),tallL:V(R=>_i.tall(R,!0)),cherry:V(R=>_i.cherry(R)),cherryL:V(R=>_i.cherry(R,!0)),pine:V(R=>M0(R)),pineL:V(R=>M0(R,!0)),cedar:V(R=>Mh(R)),cedarL:V(R=>Mh(R,!0)),bush:V(R=>_i.bush(R)),trunk:V(R=>Ar(R,3)),trunkL:V(R=>Ar(R,0)),pineT:V(R=>Ar(R,0,1.6))},j={wall:Hn(Oi(1,1,1,.035,1)),box:Hn(new fe(1,1,1)),hip:U,blob:Hn(new en(1,0)),cyl:Hn(new Te(.5,.5,1,8)),sail:Hn(new Qn(.5,1,3,1))},Z=R=>R[Math.floor(o()*R.length)],ft=(R,F,L,$,tt)=>[R+Math.cos(L)*$+Math.sin(L)*tt,F-Math.sin(L)*$+Math.cos(L)*tt],ct=(R,F,L,$,tt,it,pt,mt,w,D,Y,X,Q=0,Mt=0)=>{let[Ct,Tt]=ft(L,tt,it,pt,w);s.add(R,F,Ct,$+mt,Tt,D,Y,X,it+Q,Mt)},vt=(R,F,L,$=1,tt=!0,it=null)=>{let pt=u(R,F)-.012,mt=(.17+o()*.1)*$,w=it==null?o()<Iy[L]:it,D=o(),Y=Math.floor(o()*4),X=o()*6;x(R,F,mt*1.5,tt?.3:.22);let Q=ee(Z(w?Cy[L]:ep[L]),o()<.5?"#ffffff":"#3d5a2c",o()*.1),Mt=tt?"":"L";if(!w&&D<.2){s.add(et.trunkL[Y],"#6d5040",R,pt,F,mt*.1,mt*.8,mt*.1,X),s.add(et["cedar"+Mt][Y],ee(Q,"#2f6a45",.45),R,pt,F,mt*1.75,mt*3.3,mt*1.75,X,.012);return}let Ct=w&&L==="spring"?"cherry":D>.74&&!w?"tall":"round",Tt=Ct==="cherry"?"#6b4a3c":"#77583f",Et=Ct==="tall"?1.75:1.45;s.add((tt?et.trunk:et.trunkL)[Y],Tt,R,pt,F,mt*.125,mt*Et,mt*.125,X),s.add(et[Ct+Mt][Y],Q,R,pt+mt*(Et+(Ct==="tall"?.42:.3)),F,mt*.94,mt*.92,mt*.94,X,.026)},St=(R,F,L=.24)=>{let $=u(R,F)-.01,tt=Math.floor(o()*4),it=o()*6;s.add(et.pineT[tt],"#7a5a43",R,$,F,L*.11,L*2,L*.11,it),s.add(et.pine[tt],o()<.5?"#3f7d4a":"#4e8a50",R,$,F,L*1.6,L*2.5,L*1.6,it,.012)},st=os((()=>{let R=new ie;for(let F=0;F<7;F++)R.cyl(F%2?"#a08462":"#8c7252",.024*(1-F*.06),.02*(1-F*.06),.1,.003*F*F*.5,F*.095,0,7,0,-.03*F);for(let F=0;F<9;F++){let L=F/9*Math.PI*2,$=F%2?"#5aa04c":"#4a8a42",tt=(pt,mt)=>{let w=.34*pt,D=.044*Math.sin(Math.PI*Math.min(1,pt*.9+.12))*mt;return[.055+Math.cos(L)*w-Math.sin(L)*D,.665+.12*Math.sin(pt*2.5)-.17*pt*pt-Math.abs(mt)*.014,Math.sin(L)*w+Math.cos(L)*D]},it=[0,.25,.5,.75,1].map(pt=>[tt(pt,-1),tt(pt,0),tt(pt,1)]);R.sheet($,it),R.sheet(ee($,"#2e5a2c",.4),it,!0)}for(let[F,L]of[[.03,.02],[.07,-.02],[.05,.03]])R.ball("#8a5f3a",.02,F,.655,L,1.1,1,1,1);return R.build()})()),bt=(R,F,L=1)=>s.add(st,null,R,u(R,F)-.01,F,L,L,L,o()*6,.02),yt=(R,F,L,$=.09)=>s.add(et.bush[Math.floor(o()*4)],L,R,u(R,F)+$*.45,F,$,$*.85,$,o()*6,.006),Pt=(R,F,L,$,tt)=>{for(let it of R){let pt=i.tilePos(it),mt=i.tangent.get(it);for(let w of[-1,1])for(let D of L){let Y=pt.x-mt.z*w*F+mt.x*D,X=pt.z+mt.x*w*F+mt.z*D;un(i,Y,X).d>.7&&f(Y,X,.12)&&(vt(Y,X,$,tt,!0,!0),h(Y,X,.2))}}};Pt(["T02","T03","T04","T05"],i.street?1.2:.9,[0],"spring",.95),Pt(i.street?["T38","T39","T40","T41"]:["T38","T39","T40","T41","T43","T44"],i.street?1.05:.84,[0],"spring",1.05);for(let R=7.2;R>.9;R-=1.05)vt(4.95,R,"spring",.46,!0,!0);for(let R=7.4;R>.4;R-=1.8)for(let F of[-.38,.38])f(4.95+F*1.18,R,.02)&&(vt(4.95+F*1.18,R,"autumn",.55,!0,!0),h(4.95+F*1.18,R,.1));let Rt=i.plots,$t=[],kt=vi/2;for(let[R,F]of Object.entries(Rt))F.forEach((L,$)=>{s.add(j.wall,"#c3bbaa",L.x,L.y-.1,L.z,vi+.04,.2,vi+.04),s.add(j.box,"#a5cf78",L.x,L.y,L.z,vi-.02,.014,vi-.02),$t.push([R+"-"+$,L.x,L.y,L.z,L.ry])});let ne=new Ji(v0([new fe(.02,.18,.02).translate(0,.09,0),new fe(.2,.11,.016).translate(0,.18,.012)]),Je("#f7f0dc"),$t.length);ne.userData.index=new Map($t.map((R,F)=>[R[0],F])),$t.forEach(([,R,F,L,$],tt)=>{let[it,pt]=ft(R,L,$,.2,.3);ne.setMatrixAt(tt,new pe().makeRotationY($).setPosition(it,F,pt))}),ne.userData.base=ne.instanceMatrix.array.slice(),ne.castShadow=!0,ne.computeBoundingSphere(),t.add(ne);let he=(R,F,L,$)=>i.tiles.every(tt=>{let it=Math.hypot(tt.anchor.x-R,tt.anchor.z-F);return it>3.2||L-i.tileY.get(tt.id)<=Math.max(0,it-.4-$)*.95});i.land&&Ud({B:s,H:u,L:i,occupy:h,free:f,shade:x,label:p,slab:v,disc:b,palm:bt,clearOf:un,sight:he});let ve=[],q=(R,F,L)=>{h(R,F,L),ve.push([R,F,L])},Be=(R,F,L,$,tt,it=.62,pt=.34,mt=0)=>{let w=1/0,D=-1/0;for(let Y of[-.5,0,.5])for(let X of[-.5,0,.5]){let[Q,Mt]=ft(R,F,L,Y*$,X*tt),Ct=u(Q,Mt);if(w=Math.min(w,Ct),D=Math.max(D,Ct),un(i,Q,Mt).d<it||Mt>Ie(Q)-1.75)return null}return D-w>pt||!f(R,F,Math.min($,tt)*.5)||i.land&&ve.some(([Y,X,Q])=>Math.hypot(Y-R,X-F)<Q+Math.max($,tt)*.5+.2)||mt&&i.street&&!he(R,F,D+mt,Math.min($,tt)*.5)?null:{y:D+.01,lo:w}},ue=new Map,Me=(R,F)=>(ue.has(R)||ue.set(R,os(F().build())),ue.get(R)),Ot=(R,F,L,$,tt,it)=>(x(R,F,Math.max(tt,it)*.62),s.add(j.box,"#b9b2a4",R,($.y+.01+$.lo-.05)/2,F,tt+.05,$.y-$.lo+.06,it+.05,L)),He=0,jt=(R,F,L,$)=>{let tt=Lr[$]||Lr.west,it=Math.floor(o()*8),pt=o()<tt.tall&&un(i,R,F).d>1.45,mt=.56+it%4*.055,w=.47+it*3%5*.028,D=Be(R,F,L,mt+.12,w+.12,.62,.27,pt?.8:.55);if(!D)return!1;let Y=it*37%100/100,X=tt.shed&&Y<tt.shed?"shed":Y<(tt.shed||0)+tt.gable?"gable":"hip",Q=tt.walls[it%tt.walls.length],Mt=tt.roofs[(it*3+1)%tt.roofs.length];Ot(R,F,L,D,mt,w),s.add(Me(["h",$ in Lr?$:"west",it,pt].join(),()=>Kd({i:it,w:mt,d:w,tall:pt,wall:Q,roof:Mt,kind:X})),null,R,D.y,F,1,1,1,L);let Ct=o(),Tt=(Et,Gt)=>{let[ae,me]=ft(R,F,L,Et,Gt);return un(i,ae,me).d>.66&&f(ae,me,.03)?[ae,me]:null};for(let Et=0;Et<2;Et++){let Gt=Tt((it%3?0:mt*.27)+(Et%2?.02:-.02),w/2+.15+Et*.09);Gt&&s.add(j.cyl,"#cfc8b8",Gt[0],u(Gt[0],Gt[1])+.004,Gt[1],.085,.014,.07,L)}if(Ct<.55)for(let Et=0;Et<4;Et++){let Gt=Tt(-mt*.46+Et*.082,w/2+.17);Gt&&yt(Gt[0],Gt[1],Et%3===1?Z(["#e58fa8","#f0c24d","#ffffff","#6aa654"]):"#5d9a4c",.05)}if(Ct>.55){let Et=Tt(mt/2+.17,w*.25);Et&&s.add(Me("car"+it,()=>Lh(new ie,["#e9e7e0","#5a7fa8","#b84c42","#74808a","#e0b84a","#f2f1ec","#4f7a68","#a9b6bd"][it])),null,Et[0],u(Et[0],Et[1])+.006,Et[1],.95,.95,.95,L)}if(Ct>.4&&Ct<.72){let Et=Tt(-mt/2-.15,-w*.2);Et&&vt(Et[0],Et[1],Fh[$],.72)}return q(R,F,Math.max(mt,w)*.56),He++,!0},se=new pe,B=new G,P=["#d9534a","#3f8f7c","#e0a13a","#4a78a8","#b85f8f","#5a9a4f"],rt=(R,F,L,$)=>{let tt=Lr[$]||Lr.central,it=Math.floor(o()*6),pt=.6+it%4*.075,mt=.52,w=$==="ofuna"?2+it%2:1+it%2,D=Be(R,F,L,pt+.06,mt+.06);return D?(Ot(R,F,L,D,pt,mt),s.add(Me(["s",$,it].join(),()=>$d({i:it,w:pt,d:mt,fl:w,wall:tt.walls[it%tt.walls.length],awn:P[it],roof:$==="central"||$==="tebiro"?tt.roofs[it%tt.roofs.length]:null})),null,R,D.y,F,1,1,1,L),q(R,F,Math.max(pt,mt)*.55),!0):!1},wt=(R,F,L,$,tt="ofuna")=>{i.street&&($=Math.min($,Math.max(2,Math.floor((un(i,R,F).d-.4)/.5))));let it=Math.floor(o()*6),pt=.74+it%3*.13,mt=.62+it%2*.12,w=Be(R,F,L,pt+.05,mt+.05,.62,.36,.16+$*.2),D=Lr[tt].walls;return w?(Ot(R,F,L,w,pt,mt),s.add(Me(["b",it,$].join(),()=>jd({i:it,w:pt,d:mt,floors:$,wall:D[it%D.length],acc:["#b7674a","#5f7f98","#7d8a72","#c9a05c"][it%4],awn:P[(it+2)%6]})),null,R,w.y,F,1,1,1,L),q(R,F,Math.max(pt,mt)*.58),!0):!1},xt=(R,F,L,$)=>{let tt=Qe(R,L);for(let it of tt)for(let pt of[1,-1]){let mt=it.x-it.dz*pt*F,w=it.z+it.dx*pt*F,D=i.nearestTile(mt,w).tile.zone;$(mt,w,Math.atan2(it.dz*pt,-it.dx*pt),D,it)}};Qe(i.scenery.r304.filter(R=>R[1]>-7.4&&R[1]<3.4),1.7).forEach(R=>{for(let F of[-.54,.54]){let L=R.x-R.dz*F,$=R.z+R.dx*F;un(i,L,$).d>.74&&f(L,$,.03)&&(vt(L,$,"spring",.95,!0,!0),h(L,$,.3))}});let Nt=(R,F)=>i.scenery.r304.filter(L=>L[1]>R&&L[1]<F);{let R=[-5.5,-12];for(let[F,L]of[[0,0],[.62,-.2],[.35,.42],[-.5,.3]])f(R[0]+F,R[1]+L,.2)&&vt(R[0]+F,R[1]+L,"earlysummer",1.25,!0);h(R[0],R[1],.95),xt(i.net.loop,.84,1.3,(F,L,$)=>rt(F,L,$,"tebiro"))}xt(Nt(-16.2,-12.2),.92,1.45,(R,F,L)=>wt(R,F,L,3+Math.floor(o()*3))),xt(Nt(-12.6,-8),.86,1.5,(R,F,L)=>rt(R,F,L,"tebiro")),xt([[4.95,8.2],[4.95,.9]],1,1.3,(R,F,L)=>rt(R,F,L,"central")),xt(Nt(-8,9),.95,2.3,(R,F,L,$)=>o()<.25?rt(R,F,L,"tebiro"):jt(R,F,L,$));for(let[R,F,L]of[[-8.6,-16.7,3],[-9.9,-16.6,4],[-4.5,-16.7,4],[-3.3,-16.6,3],[-4.2,-18,5],[-2.9,-17.9,3],[-1.9,-16.7,4],[-11.1,-16.5,3]])wt(R,F,0,L);xt([[-5.9,3.1],[-2.4,3.1]],.82,1.12,(R,F,L,$)=>jt(R,F,L,$));let zt={west:.8,tebiro:.7,ofuna:0,yama:.6,coastwest:.85,shichiri:.85,central:.85,kitakamakura:.12,zushi:.8},ut=R=>{let F=[],L="T00";for(;;){let $=i.byId.get(L).next;if(!$.length)return F;let tt=$[R&&$.length>1?1:0],it=i.edge(L,tt);for(let pt=0;pt<10;pt++){let mt=it.atF(pt/10);F.push([mt.x,mt.z])}L=tt}};for(let R of[!1,!0])xt(ut(R),1.45+In,1.25,(F,L,$,tt)=>{o()<zt[tt]&&L<Ie(F)-1.9&&(o()<.14&&tt!=="west"&&tt!=="yama"?rt(F,L,$,tt):jt(F,L,$,tt))});{let R=Qe(i.scenery.r304,.05),F=Qe(i.net.loop,.05),L=i.net.loop[0],$=R.reduce((tt,it,pt)=>Math.hypot(it.x-L[0],it.z-L[1])<Math.hypot(R[tt].x-L[0],R[tt].z-L[1])?pt:tt,0);for(let[tt,it]of[[R[$-11],.56],[R[$+11],.56],[F[11],.46]]){let pt=Math.atan2(tt.dx,tt.dz);for(let mt=-2;mt<=2;mt++){let[w,D]=ft(tt.x,tt.z,pt,mt*it*.18,0);s.add(j.box,"#f7f5ec",w,u(w,D)+.036,D,.05,.008,.2,pt)}}for(let[tt,it]of[[R[$-14],.4],[R[$+14],-.4]]){let pt=tt.x-tt.dz*it,mt=tt.z+tt.dx*it,w=u(pt,mt);s.add(j.cyl,"#7f868a",pt,w+.3,mt,.024,.6,.024),s.add(j.box,"#4a5358",pt+.09,w+.58,mt,.2,.06,.04),["#4fae6a","#e6b93e","#d8483c"].forEach((D,Y)=>s.add(j.blob,D,pt+.03+Y*.06,w+.58,mt+.022,.022,.022,.014))}}for(let R=0,F=0;R<300&&F<4;R++){let L=-17+o()*9,$=-13.6+o()*6,tt=.2,it=Be(L,$,tt,1.15,.85,.7,.16);if(!it||i.nearestTile(L,$).tile.zone!=="tebiro"||!f(L,$,.6))continue;F++,h(L,$,.62),s.add(j.box,"#93714e",L,it.y-.02,$,1.1,.06,.8,tt);let pt=Z(["#7cbf4e","#a8cc52","#62aa52","#d9c04e"]);for(let mt=0;mt<7;mt++){let[w,D]=ft(L,$,tt,0,(mt-3)*.105);s.add(j.box,pt,w,it.y+.03,D,1,.05,.05,tt)}}let gt=(R,F)=>{for(let L=R;L<F;L+=1.15){let $=L+o()*.3,tt=Ie($),it=o();if(!(Math.abs($+3.5)<1.6)){if(it<.34){let pt=tt+.02,mt=Math.max(u($,pt),.03),w=Z(["#e8574a","#f2b63c","#4aa3c2","#ffffff","#f28ba8"]);s.add(j.cyl,"#f4f1e8",$,mt+.12,pt,.014,.24,.014),s.add(Me("parasol"+w,()=>{let D=new ie;for(let Y=0;Y<10;Y++){let X=Y/10*Math.PI*2,Q=(Y+1)/10*Math.PI*2,Mt=(Ct,Tt,Et)=>[Math.cos(Ct)*Tt,Et,Math.sin(Ct)*Tt];D.tris(Y%2?"#fffaf0":w,[[Mt(X,.09,.055),[0,.075,0],Mt(Q,.09,.055)],[Mt(X,.17,0),Mt(X,.09,.055),Mt(Q,.17,0)],[Mt(Q,.17,0),Mt(X,.09,.055),Mt(Q,.09,.055)]])}return D.ball("#fffaf0",.011,0,.078,0,1,1,1,1),D}),null,$,mt+.2,pt,1,1,1,o()*3),s.add(j.box,Z(["#fff3d6","#bfe0ea","#f7c9b8"]),$+.16,mt+.012,pt+.02,.1,.012,.22,o()),s.add(j.box,"#ffffff",$+.16,mt+.013,pt+.02,.03,.013,.215,0)}else if(it<.46){let pt=tt-.04,mt=u($,pt);s.add(j.wall,Z(["#fdf6e4","#ff9f7a","#5fb8c9"]),$,mt+.1,pt,.05,.24,.018,o())}}}};gt(-15,7);let Ft=(R,F)=>{for(let L=R;L<F;L+=2.1){let $=Ie(L)-1.62;Math.abs(L+3.5)>1.9&&f(L,$,-.1)&&(!i.land||un(i,L,$).d>1.12)&&bt(L,$,.85+o()*.3)}};Ft(-14.5,7);for(let[R,F,L]of[[-13,15.5,1],[-9.2,13.6,.8],[-6.4,16,1.1],[.8,14.4,.9],[3.4,13.2,.75],[-16.5,13.4,.7]])s.add(j.wall,"#ffffff",R,.05,F,.16*L,.09*L,.5*L,.5),s.add(j.sail,Z(["#ffffff","#f7d8c8","#cfe6ee"]),R,.42*L,F,.32*L,.7*L,.05*L,.5+Math.PI/2);{let R=[2,5,9].map(L=>{let $=new en(1,1),tt=$.attributes.position;for(let it=0;it<tt.count;it++){let pt=tt.getX(it),mt=tt.getY(it),w=tt.getZ(it),D=1+.16*Math.sin(pt*3.1+L)*Math.cos(w*2.7+L*2)+.1*Math.sin(mt*5+L);tt.setXYZ(it,pt*D,mt*D*.72,w*D)}return $.computeVertexNormals(),Hn($)}),F=(L,$,tt)=>{let it=Ie(L)+$,pt=Math.max(u(L,it),-.12);s.add(R[Math.floor(o()*3)],Z(["#a3937a","#8f8472","#b5a68b","#7f7768"]),L,pt+tt*.18,it,tt*(.9+o()*.4),tt,tt*(.9+o()*.4),o()*6)};for(let L=-5.9;L<-1.2;L+=.2){let $=Math.exp(-(((L+3.5)/1.5)**2));o()<.35+$&&F(L+o()*.14,.12+o()*.3,.07+o()*.1+$*.06),o()<$*.75&&F(L,.55+o()*.6,.05+o()*.1)}for(let L of[-16.6,-16.3,-15.9,5.9,6.3,6.5,7.4])F(L,.3+o()*.3,.07+o()*.08)}let k=(R,F)=>{let L=i.nearestTile(R,F);return L.d<6?L.tile.zone:F<-14?"kitakamakura":F>3?"central":"yama"},_t=(R,F,L,$)=>F>Ie(R)-1.75||un(i,R,F).d<1||!f(R,F,.2*L)||i.street&&!he(R,F,u(R,F)+.62*L,.2*L)?!1:(vt(R,F,Fh[k(R,F)],L,$),h(R,F,.24*L),!0),ht=(R,F)=>{for(let L=-18;L<=9;L+=2.1)for(let $=R;$<=F;$+=2.1){let tt=$+(o()-.5)*1.3,it=L+(o()-.5)*1.3,pt=un(i,tt,it).d,mt=2+Math.floor(o()*3),w=o()*6;if(!(pt<1||pt>3.8||o()<.14))for(let D=0;D<mt;D++)_t(tt+Math.cos(w+D*2.1)*.42*(D?1:0),it+Math.sin(w+D*2.1)*.42*(D?1:0),1.15+o()*.45,!0)}};ht(-17,8);let Lt=.86,It=(R,F)=>{for(let L=-25;L<=14;L+=Lt)for(let $=R;$<=F;$+=Lt){let tt=$+(o()-.5)*Lt*.8,it=L+(o()-.5)*Lt*.8,pt=un(i,tt,it).d;if(pt<2.2||it>Ie(tt)-1.75)continue;let mt=u(tt,it),w=.5+.5*Math.sin(tt*.62+Math.sin(it*.5)*1.6)*Math.cos(it*.55-tt*.2),D=pt>3.8;o()<(D?Ee(.3,.62,w)*.85:mt>1.5?.3:0)&&_t(tt,it,1.45+o()*.6,!D)}};It(-25,15);let Dt=(R,F,L)=>{for(let $=0;$<R;$++){let tt=F+o()*L,it=-18+o()*27,pt=un(i,tt,it).d;if(pt<.86||pt>3||it>Ie(tt)-1.7||!f(tt,it,.1))continue;let mt=Fh[k(tt,it)],w=o();if(w<.24)yt(tt,it,Z(ep[mt]),.08+o()*.05);else if(w<.4){let D=Z({spring:["#f7b6c6","#fff2a8","#ffffff"],earlysummer:["#8fa6e8","#b9a0e6","#ffffff"],summer:["#ffd24d","#ff9f6b","#ffffff"],autumn:["#e8964a","#d9645a","#f0d070"]}[mt]);for(let Y=0;Y<5;Y++){let X=tt+(o()-.5)*.26,Q=it+(o()-.5)*.26;s.add(j.blob,"#6aa04e",X,u(X,Q)+.008,Q,.022,.014,.022),s.add(j.blob,D,X,u(X,Q)+.026,Q,.017,.015,.017,Y)}}}};Dt(420,-18,26),i.land&&(r=ws(77041),gt(7.4,12.6),Ft(8.6,i.net.coastX[1]-1.6),ht(9.6,20),It(15.6,30),Dt(260,8,13));for(let R of i.net.tunnels)for(let[F,L]of[[1.2,-.4],[1.5,.35],[2.2,-.05],[2.5,.75],[2.4,-.8]]){let $=R.x+R.dx*F-R.dz*L,tt=R.z+R.dz*F+R.dx*L;u($,tt)>R.y+.7&&un(i,$,tt).d>1.2&&vt($,tt,"earlysummer",1.3,!0,!1)}let Jt=Lh().build(),de=Qd().build(),At=new Pe;n.add(At);let Qt=new Ne({vertexColors:!0,roughness:.5}),le=(R,F)=>{let[L,$]=[R[0],R[1]],[tt,it]=[R[R.length-2],R[R.length-1]],pt=(mt,w)=>{let D=Math.hypot(w[0]-mt[0],w[1]-mt[1]);return[w[0]+(w[0]-mt[0])/D*F,w[1]+(w[1]-mt[1])/D*F]};return[pt($,L),...R,pt(tt,it)]},[Bt,we]=i.net.coastX,We=(R,F)=>{let L=Math.max(Bt+.1,Math.min(we-.1,R));return L===R?u(R,F):u(L,F+Ie(L)-Ie(R))},Yn=[i.scenery.r304,le(i.net.coast,1.1)].map(R=>Qe(R,.08)),Ur=[];Yn.forEach((R,F)=>{for(let L=0;L<(F?9:8);L++)Ur.push({pts:R,dir:L%2?1:-1,off:L/(F?9:8),v:.42+L%3*.03,bus:L%5===3,c:["#f2f1ec","#d9584c","#5b86b0","#e8bf4c","#7d8891","#69a37e"][(L*5+F)%6]})}),Yn.forEach(R=>R.forEach(F=>{F.y=Math.max(We(F.x,F.z),We(F.x-F.dz*.14,F.z+F.dx*.14),We(F.x+F.dz*.14,F.z-F.dx*.14),.07)+.03,F.k=Ee(.68,.95,un(i,F.x,F.z).d)}));let Fr=[!1,!0].map(R=>{let F=Ur.filter($=>$.bus===R),L=new Ji(R?de:Jt,Qt,F.length);return F.forEach(($,tt)=>L.setColorAt(tt,new Wt(R?"#ffffff":$.c))),L.castShadow=!0,L.frustumCulled=!1,At.add(L),{m:L,d:F}}),sa=R=>{for(let{m:F,d:L}of Fr)L.forEach(($,tt)=>{let it=$.pts.length,pt=it*.08,mt=($.off*pt+R*$.v)%pt/.08;$.dir<0&&(mt=it-1-mt);let w=Math.max(0,Math.min(it-2,Math.floor(mt))),D=mt-w,Y=$.pts[w],X=$.pts[w+1],Q=Math.min(1,Math.min(mt,it-1-mt)*.08/.6),Mt=Math.max(.001,(Y.k+(X.k-Y.k)*D)*Q),Ct=Y.dx*$.dir,Tt=Y.dz*$.dir;se.makeRotationY(Math.atan2(Ct,Tt)).scale(B.setScalar(Mt)).setPosition(Y.x+(X.x-Y.x)*D+Tt*.14,Y.y+(X.y-Y.y)*D,Y.z+(X.z-Y.z)*D-Ct*.14),F.setMatrixAt(tt,se)}),F.instanceMatrix.needsUpdate=!0};sa(3),e.updateMatrixWorld(!0);let Or=[];e.traverse(R=>{R.isMesh&&!s.addMesh(R)&&Or.push(R)});for(let R of Or){R.updateWorldMatrix(!0,!1);let F=R.matrixWorld.clone();t.add(R),F.decompose(R.position,R.quaternion,R.scale)}let Os=new Ne({vertexColors:!0,roughness:.84,shadowSide:di});L0(Os,!0);for(let R of s.build(Os))t.add(R);t.traverse(R=>{R.isMesh&&R.material&&R.material!==Os&&!R.material.isMeshBasicMaterial&&L0(R.material)});let Gn=Qe(le(i.net.coastRail,1.9),.05),zs=new Nr(Gn.map(R=>({x:R.x,y:0,z:R.z})));Gn.forEach(R=>{R.y=Math.max(We(R.x,R.z),.07)+.047});{let R=Gn.map((F,L)=>{let $=0,tt=0;for(let it=-10;it<=10;it++){let pt=Gn[L+it];pt&&($+=pt.y,tt++)}return $/tt});zs.p.forEach((F,L)=>{F.y=R[L]})}let zr=new Nr(at),Br=[{o:H,dy:0,run:new na(new Nr(zs.p),{v:1.05,a:.3,dwell:2.4})},{o:dt,dy:-.4,run:new na(zr,{v:1.35,a:.3,dwell:2.6,start:9,from:.95,to:zr.len-.95})}],ls=R=>{for(let F of Br){let L=F.run.rail.at(F.run.dist(R),Dy);F.o.position.set(L.x,L.y+F.dy,L.z),F.o.rotation.set(-Math.atan2(L.dy,Math.hypot(L.dx,L.dz)),Math.atan2(L.dx,L.dz),0,"YXZ")}};ls(0);let Hr=!1,Gr=!1;return{group:t,ground:d,labels:m,plots:Rt,signs:ne,houseCount:He,rides:Br,setStill(R,F){Hr=R,Gr=!!F,At.visible=!R&&!F},update(R){Hr||(ls(R),!Gr&&(Dr.uTime.value=R,sa(R)))}}}var Dy={};var D0=null;function Uy(){if(D0)return D0;let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,4,32,32,30);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),D0=new $i(i),D0}var Bh={driver:[-.09,.172,-.012],partner:[.09,.172,-.012],kid0:[.082,.18,-.162],kid1:[-.082,.18,-.162]},sp=null,rp=null,Fy=()=>sp=sp||new Ne({vertexColors:!0,roughness:.32,metalness:.08}),Oy=()=>rp=rp||new Ne({vertexColors:!0,roughness:.62}),Oh=new Map,zh=new Map;function zy(i){if(Oh.has(i))return Oh.get(i);let t=new ie,e="#262c33",n="#c59a6e",s=ee(i,"#ffffff",.18),r=ee(i,"#1d2226",.22),o=[-.34,-.325,-.28,-.2,0,.18,.26,.315,.338],a=[.12,.175,.2,.208,.21,.208,.198,.17,.115],c=[.15,.185,.205,.214,.206,.212,.2,.178,.145],l=o.map((d,x)=>rn(a[x],(c[x]-.055)/2,(c[x]+.055)/2,d,.5,28));l.unshift(rn(.001,.001,.1,-.343,.5,28)),l.push(rn(.001,.001,.1,.341,.5,28)),l.reverse(),t.loft(l,(d,x)=>x<.082?r:i,[[1,.082]]),t.loft([.06,.1,.2,.29,.325].map((d,x)=>rn([.17,.172,.165,.13,.05][x],[.02,.03,.03,.022,.004][x],[.2,.202,.196,.178,.165][x],d,.6,20)).reverse(),s),t.loft([-.326,-.3,-.255,-.225].map((d,x)=>rn([.08,.15,.172,.17][x],[.006,.022,.03,.028][x],[.178,.194,.204,.206][x],d,.6,20)).reverse(),s);for(let d of[-1,1]){let x=[[-.24,.215],[-.14,.236],[-.02,.228],[.1,.232]];for(let p=0;p<3;p++)t.bar(i,[d*.186,x[p][1]-.034,x[p][0]-.004],[d*.186,x[p+1][1]-.034,x[p+1][0]+.004],.036,.082);t.box(ee(i,"#1d2226",.4),.003,.09,.004,d*.2095,.095,.07),t.box(ee(i,"#1d2226",.4),.003,.09,.004,d*.2095,.095,-.12),t.box("#e8ecef",.008,.01,.036,d*.211,.165,-.085,.003),t.box("#e8ecef",.004,.008,.36,d*.2095,.105,0),t.ball(i,.021,d*.216,.247,.092,.75,1.1,.8,1),t.box("#b9cdd6",.026,.02,.003,d*.216,.237,.076)}t.box(e,.34,.012,.32,0,.206,-.075),t.box(ee(i,"#1d2226",.55),.33,.032,.05,0,.21,.078,.012);for(let d=0;d<12;d++){let x=d/12*Math.PI*2,p=(d+1)/12*Math.PI*2,g=y=>[-.088+Math.cos(y)*.032,.252+Math.sin(y)*.026,.05-Math.sin(y)*.016];t.bar("#3a3f45",g(x),g(p),.008)}for(let d of[-.088,.088])t.box(n,.12,.026,.09,d,.212,-.012,.01),t.box(n,.12,.075,.026,d,.214,-.068,.011,0,-.12);t.box(n,.3,.03,.08,0,.212,-.16,.01),t.box(n,.3,.065,.026,0,.214,-.212,.011,0,-.12);for(let d of[-1,1])t.bar("#e8ecef",[d*.168,.224,.112],[d*.15,.318,.064],.011);t.bar("#e8ecef",[-.15,.318,.064],[.15,.318,.064],.012),t.bar("#bfe3f0",[-.16,.235,.107],[.16,.235,.107],.006,.018),t.bar("#d8f0f7",[-.152,.302,.0725],[.152,.302,.0725],.004,.02);for(let d of[-1,1])t.ball("#e8ecef",.036,d*.132,.147,.316,.92,1,.55),t.ball("#fff6cf",.029,d*.132,.147,.326,.92,1,.5),t.box("#d8392c",.062,.03,.02,d*.128,.142,-.335,.009),t.box("#ffb648",.018,.024,.021,d*.172,.142,-.323,.006);t.box("#e8ecef",.36,.034,.04,0,.058,.326,.016),t.box("#e8ecef",.36,.034,.04,0,.058,-.328,.016),t.box("#3c444b",.13,.026,.012,0,.118,.338,.005);for(let d=-2;d<=2;d++)t.box("#dfe4e7",.004,.022,.014,d*.024,.12,.339);t.box("#fbfaf5",.075,.032,.006,0,.11,-.345),t.cyl("#e8ecef",.01,.01,.03,.11,.045,-.345,10,Math.PI/2);for(let[d,x]of[[-.186,.215],[.186,.215],[-.186,-.215],[.186,-.215]]){let p=Math.sign(d);t.cyl(e,.075,.075,.062,d,.044,x,24,0,Math.PI/2),t.cyl("#eef1f3",.046,.046,.066,d,.042,x,20,0,Math.PI/2),t.cyl("#aeb7bd",.034,.034,.0675,d,.0415,x,16,0,Math.PI/2),t.cyl(i,.014,.014,.071,d,.0395,x,12,0,Math.PI/2);{let g=new De;g.absarc(0,0,.096,0,Math.PI,!1),g.absarc(0,0,.079,Math.PI,0,!0),t.add(new Ye(g,{depth:.044,bevelEnabled:!0,bevelThickness:.006,bevelSize:.004,bevelSegments:2,curveSegments:18}).translate(0,0,-.022),s,d+p*.008,.074,x,Math.PI/2)}}let h=t.build();Oh.set(i,h);let f=h.attributes.position,u=new Set,m=new G;for(let d=0;d<16;d++)for(let x of[-.6,0,.6]){let p=new G(Math.cos(d/8*Math.PI),x,Math.sin(d/8*Math.PI)),g=-9,y=0;for(let S=0;S<f.count;S++){let _=m.fromBufferAttribute(f,S).dot(p);_>g&&(g=_,y=S)}u.add(y)}return h.userData.hull=[...u].map(d=>new G().fromBufferAttribute(f,d)),h}var By=["#6d4a33","#3b3435","#a8683a","#7c5a42"],Hy=["#f6d3b3","#eebf98","#f3cba6","#e2ab82"];function Gy(i,t,e,n){let s=[i,t,e,n].join();if(zh.has(s))return zh.get(s);let r=new ie,o=i?.98:1.3,a=Hy[e%4],c=By[e%4],l=ee(t,"#ffffff",.45);if(r.loft([[.03,.022,0],[.046,.034,.012],[.045,.032,.05],[.036,.026,.078],[.016,.014,.09]].map(([f,u,m])=>[...Array(16)].map((d,x)=>{let p=x/16*Math.PI*2;return[Math.cos(p)*f*o,m*o,Math.sin(p)*u*o]})),t),r.cyl(l,.02*o,.017*o,.014*o,0,.081*o,0,12),r.ball(a,.043*o,0,.13*o,.002,1.04,1,.98,3),r.add(new Ze(.0465*o,18,12,0,Math.PI*2,0,Math.PI*.52).rotateX(-.42),c,0,.132*o,-.002*o,0,0,0,.9),e%4===1&&r.ball(c,.02*o,0,.18*o,-.018*o,1,1,1,2),e%4===2&&r.ball(c,.034*o,0,.115*o,-.026*o,1.15,1.15,.7,2),e%4===3)for(let f of[-1,1])r.ball(c,.016*o,f*.045*o,.128*o,-.012*o,1.3,.8,1,2);for(let f of[-1,1]){r.ball("#2c2723",.0052*o,f*.016*o,.13*o,.0425*o,1.3,1,.6,1),r.ball("#f0a08c",.007*o,f*.026*o,.117*o,.0365*o,.7,1,.5,1);let u=[f*.042*o,.064*o,.004],m=n?[f*.034,.066,.05]:[f*.034*o,.03*o,.034*o];r.bar(t,u,m,.018*o,.018*o),r.ball(a,.0115*o,m[0],m[1],m[2],1,1,1,1)}let h=r.build();return zh.set(s,h),h}function op(i){let t=new Pe,e=new Pe,n=zy(i),s=new te(n,Fy());s.castShadow=!0,s.receiveShadow=!1,e.add(s);let r=new te(new ti(.62,.86),new jn({map:Uy(),transparent:!0,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.y=.006,r.renderOrder=3,t.add(r,e),e.scale.setScalar(.92),t.userData={body:e,hull:n.userData.hull,riders:new Map},U0(t,"driver",{cloth:"#fbf6ea",i:0}),t}function U0(i,t,e){let{body:n,riders:s}=i.userData,r=s.get(t),o=e?e.cloth+e.i:"";if(r&&r.key===o)return r;if(r&&(n.remove(r.o),s.delete(t)),!e)return null;let a=new te(Gy(t.startsWith("kid"),e.cloth,e.i,t==="driver"),Oy()),c=Bh[t];a.castShadow=!0,a.position.set(c[0],c[1]+.06,c[2]),a.userData.seat=a.position.clone(),n.add(a);let l={o:a,key:o,id:t};return s.set(t,l),l}function ap(){let i=new Pe,t=new te(new hr(.48,.56,40),new jn({color:16777215,transparent:!0,opacity:.95,depthWrite:!1,side:Tn}));t.rotation.x=-Math.PI/2;let e=new te(new hr(.56,.7,40),new jn({color:16777215,transparent:!0,opacity:.35,depthWrite:!1,side:Tn}));return e.rotation.x=-Math.PI/2,t.renderOrder=e.renderOrder=4,i.add(t,e),i.userData={ring:t,glow:e},i}function Hh(i="#ffffff"){let t=new De;t.moveTo(0,.32),t.lineTo(.22,.06),t.lineTo(.09,.06),t.lineTo(.09,-.22),t.lineTo(-.09,-.22),t.lineTo(-.09,.06),t.lineTo(-.22,.06),t.closePath();let e=new Ye(t,{depth:.03,bevelEnabled:!0,bevelThickness:.01,bevelSize:.012,bevelSegments:3});e.rotateX(-Math.PI/2),e.rotateY(Math.PI);let n=new te(e,new bo({color:i,emissive:i,emissiveIntensity:.35}));return n.castShadow=!0,n}var Us=Math.PI/180,Fs=i=>{for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i},F0=class{constructor(t){this.camera=t,this.fov=45,this.pitch=59,this.dist=12,this.distNow=12,this.lookK=.15,this.yaw=0,this.yawVel=0,this.lookKNow=.15,this.pitchNow=59,this.yawTarget=0,this.target=new G,this.carPos=new G,this.carYaw=0,this.smoothAim=new G,this.manual={yaw:0,pitch:0,dist:0,active:!1},this.tween=null,this.mode="LOBBY",this.initialized=!1,this.free=null,this.area=null,this.ov=null,t.fov=this.fov,t.near=.1,t.far=160,t.updateProjectionMatrix()}setTarget(t,e){if(this.carPos.copy(t),this.ov){e&&(this.carYaw=Math.atan2(e.x,e.z));return}this.target.copy(t),e&&(this.yawTarget=Math.atan2(e.x,e.z))}focus(t,e,{far:n=!1,instant:s=!1}={}){if(this.setTarget(t,e),this.free)return;if(this.resetManual(),s||!this.initialized){this.snap();return}let r=this.smoothAim.clone(),o=n?950:560;this.tween={t0:performance.now(),dur:o,from:r,fromYaw:this.yaw,fromD:this.distNow,fromP:this.pitchNow,far:n}}get D(){return this.ov?this.ov.dist:this.dist}get P(){return this.ov?this.ov.pitch:this.pitch}get K(){return this.ov?0:this.lookK}goVisit(t,e,n,s){this.free||(this.resetManual(),this.ov={dist:n,pitch:s},this.target.copy(t),this.yawTarget=Math.atan2(e.x,e.z),this.tween={t0:performance.now(),dur:900,from:this.smoothAim.clone(),fromYaw:this.yaw,fromD:this.distNow,fromP:this.pitchNow,far:!0})}leaveVisit(){this.ov&&(this.ov=null,this.target.copy(this.carPos),this.yawTarget=this.carYaw,this.tween={t0:performance.now(),dur:900,from:this.smoothAim.clone(),fromYaw:this.yaw,fromD:this.distNow,fromP:this.pitchNow,far:!0})}enterFree(){if(this.free)return;let t=this.smoothAim;this.free={x:t.x,z:t.z,yaw:this.yaw,pitch:this.pitchNow,dist:this.distNow},this.ov=null,this.tween=null,this.yawVel=0,this.clampFree()}leaveFree(){this.free&&(this.free=null,this.resetManual(),this.target.copy(this.carPos),this.tween={t0:performance.now(),dur:900,from:this.smoothAim.clone(),fromYaw:this.yaw,fromD:this.distNow,fromP:this.pitchNow,far:!1})}clampFree(){let t=this.free,e=this.area;t.pitch=Math.max(42,Math.min(80,t.pitch)),t.dist=Math.max(8.5,Math.min(e?e.max:18,t.dist)),e&&(t.x=Math.max(e.x0,Math.min(e.x1,t.x)),t.z=Math.max(e.z0,Math.min(e.z1,t.z)))}pan(t,e,n){let s=this.free;if(!s)return;let r=2*this.distNow*Math.tan(this.fov*Us/2)/Math.max(1,n),o=Math.sin(this.yaw),a=Math.cos(this.yaw),c=e*r/Math.sin(this.pitchNow*Us),l=t*r;s.x+=o*c+a*l,s.z+=a*c-o*l,this.clampFree()}freeRotate(t,e){this.free.yaw=Fs(this.free.yaw+t),this.free.pitch+=e,this.clampFree()}freeZoom(t){this.free.dist*=t,this.clampFree()}updateFree(t){let e=this.free,n=1-Math.exp(-12*t),s=this.area?this.area.ground(e.x,e.z):this.smoothAim.y;this.yaw=Fs(this.yaw+Fs(e.yaw-this.yaw)*n),this.pitchNow+=(e.pitch-this.pitchNow)*n,this.distNow+=(e.dist-this.distNow)*n,this.smoothAim.x+=(e.x-this.smoothAim.x)*n,this.smoothAim.z+=(e.z-this.smoothAim.z)*n,this.smoothAim.y+=(s+.2-this.smoothAim.y)*(1-Math.exp(-5*t));let r=this.pitchNow*Us,o=this.camera.position.copy(this.smoothAim);o.x-=Math.sin(this.yaw)*this.distNow*Math.cos(r),o.z-=Math.cos(this.yaw)*this.distNow*Math.cos(r),o.y+=this.distNow*Math.sin(r),this.area&&(o.y=Math.max(o.y,this.area.ground(o.x,o.z)+1.2)),this.camera.lookAt(this.smoothAim)}resetManual(){this.manual={yaw:0,pitch:0,dist:0,active:!1}}manualRotate(t,e){this.manual.yaw=Fs(this.manual.yaw+t),this.manual.pitch=Math.max(55-this.pitch,Math.min(65-this.pitch,this.manual.pitch+e)),this.manual.active=!0}manualZoom(t){let e=this.dist;this.manual.dist=Math.max(8.5-e,Math.min(18-e,this.manual.dist+t)),this.manual.active=!0}pose(t,e,n,s,r){let o=new G(Math.sin(e),0,Math.cos(e)),a=s*Us,c=t.clone().addScaledVector(o,n*r);c.y+=.12;let l=c.clone().addScaledVector(o,-n*Math.cos(a));return l.y+=n*Math.sin(a),{aim:c,pos:l}}snap(){if(this.free)return;this.yaw=this.yawTarget+this.manual.yaw,this.distNow=this.dist+this.manual.dist;let{aim:t,pos:e}=this.pose(this.target,this.yaw,this.distNow,this.pitch+this.manual.pitch,this.lookK);this.camera.position.copy(e),this.smoothAim.copy(t),this.camera.lookAt(t),this.initialized=!0,this.tween=null,this.yawVel=0,this.lookKNow=this.lookK,this.pitchNow=this.pitch+this.manual.pitch}update(t){if(t=Math.min(t,.1),this.free){this.updateFree(t);return}let e=1-Math.exp(-12*t),n=this.yawTarget+this.manual.yaw;if(this.tween){let u=this.tween,m=Math.min(1,(performance.now()-u.t0)/u.dur),d=m<.5?4*m*m*m:1-Math.pow(-2*m+2,3)/2;this.yaw=u.fromYaw+Fs(n-u.fromYaw)*d;let x=u.far?Math.sin(m*Math.PI)*3:Math.sin(m*Math.PI)*.8;this.distNow=(u.fromD==null?this.D:u.fromD+(this.D-u.fromD)*d)+x,this.pitchNow=u.fromP==null?this.P:u.fromP+(this.P-u.fromP)*d;let p=this.pose(this.target,this.yaw,this.distNow,this.pitchNow,this.K),g=u.from.clone().lerp(p.aim,d),y=g.clone(),S=this.pitchNow*Us,_=new G(Math.sin(this.yaw),0,Math.cos(this.yaw));y.addScaledVector(_,-this.distNow*Math.cos(S)),y.y+=this.distNow*Math.sin(S),this.camera.position.copy(y),this.smoothAim.copy(g),this.camera.lookAt(g),m>=1&&(this.tween=null,this.yawVel=0,this.pitchNow=this.P,this.lookKNow=this.K);return}let s=Fs(n-this.yaw),r=this.manual.active?9:3.2;this.yawVel+=(r*r*s-2*r*this.yawVel)*t;let o=66*Us*(this.manual.active?4:1);this.yawVel=Math.max(-o,Math.min(o,this.yawVel)),this.yaw=Fs(this.yaw+this.yawVel*t);let a=this.D+this.manual.dist;this.distNow+=(a-this.distNow)*(1-Math.exp(-2.5*t)),this.lookKNow+=(this.K-this.lookKNow)*(1-Math.exp(-2*t));let c=this.P+this.manual.pitch;this.pitchNow+=(c-this.pitchNow)*(1-Math.exp(-8*t));let{aim:l}=this.pose(this.target,this.yaw,this.distNow,this.pitchNow,this.lookKNow);this.smoothAim.lerp(l,e);let h=this.pitchNow*Us,f=new G(Math.sin(this.yaw),0,Math.cos(this.yaw));this.camera.position.copy(this.smoothAim).addScaledVector(f,-this.distNow*Math.cos(h)),this.camera.position.y+=this.distNow*Math.sin(h),this.camera.lookAt(this.smoothAim)}adapt(t,e){this.free||this.manual.active||this.tween||this.ov||!t||(t.carY!=null&&(t.carY<.63?this.lookK=Math.min(.3,this.lookK+.05*e):t.carY>.73&&(this.lookK=Math.max(.04,this.lookK-.05*e))),t.visible>30?this.dist=Math.max(9,this.dist-(.8+(t.visible-30)*.12)*e):t.visible<15&&(this.dist=Math.min(16,this.dist+(.8+(15-t.visible)*.25)*e)),t.carWpct>3.8&&t.visible<30?this.dist=Math.min(16,this.dist+(.6+(t.carWpct-3.8)*3)*e):t.carWpct>0&&t.carWpct<2.4&&t.visible>15&&(this.dist=Math.max(9,this.dist-(.6+(2.4-t.carWpct)*3)*e)))}};var Gh=new G,Vy=new G,cp={x:0,z:0,s:1},Vh=.2,ky=.5,lp=9,hp=80,fp=i=>new G(i.x,i.y,i.z),Wy=5e6,Xy=i=>{if(i<=15)return Array.from({length:Math.ceil(i/5)},(e,n)=>Math.min(5,i-n*5));let t=[4,6,6,4];for(let e=20-i,n=0;e>0;e--,n++)t[[2,1,3,0][n%4]]--;return t},O0=class{constructor(){this.cars=new Map,this.houses=new Map,this.estates=new Map,this.owned=new Map,this.boarding=[],this.state=null,this.listeners={},this.offs=[]}on(t,e){(this.listeners[t]=this.listeners[t]||[]).push(e)}fire(t,e){(this.listeners[t]||[]).forEach(n=>n(e))}init({mount:t,overlay:e,def:n,quality:s="high",still:r=!1}){this.mount=t,this.overlay=e,this.def=n;let o=this.L=h0(n),a=this.renderer=new yr({antialias:!0,powerPreference:"high-performance"});a.shadowMap.enabled=!0,a.shadowMap.type=ys,a.toneMapping=Ms,a.toneMappingExposure=.92,a.domElement.className="k3d-canvas",t.appendChild(a.domElement),a.domElement.addEventListener("webglcontextlost",C=>{C.preventDefault(),this.fire("contextlost")});let c=this.scene=new gs,l=new Wt("#bfe3f2");c.background=l,c.fog=new io(l,30,66);let h=this.camera=new hn(45,16/9,.1,160);this.cam=new F0(h),c.add(new _s(15398143,9077864,1.5));let f=this.sun=new es(16773336,2.65);f.position.set(6,14,8),f.castShadow=!0,f.shadow.mapSize.set(2048,2048);let u=f.shadow.camera;u.left=-13,u.right=13,u.top=13,u.bottom=-13,u.near=1,u.far=50,f.shadow.bias=-5e-4,f.shadow.radius=3,f.shadow.normalBias=.02,c.add(f,f.target);let m=new es(15331839,.75);m.position.set(-7,6,-6),c.add(m),np(o);let d=[[-7,-17,2.6],[o.scenery.kamakura[0]+.7,o.scenery.kamakura[1],1.6],[-11.6,1.2,1.1]],x=od(o,{urban:d});c.add(x),this.sea=cd(o),c.add(this.sea);let p=this.rib=xd(o,a);c.add(p.group),this.props=ip(o),c.add(this.props.group),this.plots=this.props.plots,x.userData.shade(this.props.ground),this.placeEstates(),this.still=r,this.setQuality(s),this.puffs=qy(),c.add(this.puffs.mesh),this.ring=ap(),this.ring.visible=!1,c.add(this.ring),this.arrows=[Hh("#ffffff"),Hh("#ffffff")],this.arrows.forEach(C=>{C.visible=!1,c.add(C)}),this.forkLabels=[0,1].map(()=>{let C=document.createElement("div");return C.className="k3d-fork",C.hidden=!0,e.appendChild(C),C});{let C=o.bounds,O=1.6,N=Math.max((C.maxZ-C.minZ)/2+2.5,o.land?((C.maxX-C.minX)/2+2.5)/1.6:0);this.cam.area={x0:C.minX-O,x1:C.maxX+O,z0:C.minZ-O,z1:C.maxZ+O,max:Math.min(60,N/Math.tan(this.cam.fov*Math.PI/360)*1.05),ground:(H,J)=>o.height(H,J)}}let g=a.domElement,y=new Map,S=this.keys=new Set,_=null,M=null,v=!1,b=()=>{let[C,O]=[...y.values()];return{d:Math.hypot(C.x-O.x,C.y-O.y)||1,x:(C.x+O.x)/2,y:(C.y+O.y)/2}},T=C=>/^(INPUT|TEXTAREA|SELECT)$/.test(C.target&&C.target.tagName)||!!document.querySelector('[role="dialog"]:not([hidden])');g.addEventListener("contextmenu",C=>C.preventDefault()),g.addEventListener("pointerdown",C=>{if(y.set(C.pointerId,{x:C.clientX,y:C.clientY}),g.setPointerCapture(C.pointerId),C.button===1&&C.preventDefault(),y.size===2){_=null,M=b();return}if(y.size>2)return;let O=C.button===1||v||this.cam.free&&C.button===0&&!C.shiftKey;O&&this.setFree(!0),_={x:C.clientX,y:C.clientY,pan:O}}),g.addEventListener("pointermove",C=>{if(!y.has(C.pointerId))return;if(y.set(C.pointerId,{x:C.clientX,y:C.clientY}),M&&y.size===2){let H=b(),J=M.d/H.d;this.cam.free?(this.cam.freeZoom(J),this.cam.pan(H.x-M.x,H.y-M.y,this.vh)):this.manualAllowed()&&(this.cam.manualZoom(this.cam.distNow*(J-1)),this.fire("manual",!0)),M=H;return}if(!_)return;let O=C.clientX-_.x,N=C.clientY-_.y;_.x=C.clientX,_.y=C.clientY,_.pan?this.cam.pan(O,N,this.vh):this.cam.free?this.cam.freeRotate(-O*.006,N*.12):this.manualAllowed()&&(this.cam.manualRotate(-O*.006,N*.06),this.fire("manual",!0))});let A=C=>{y.delete(C.pointerId),M=null;let O=[...y.values()][0];_=O&&this.cam.free?{x:O.x,y:O.y,pan:!0}:null};g.addEventListener("pointerup",A),g.addEventListener("pointercancel",A),g.addEventListener("wheel",C=>{let O=C.deltaY*(C.deltaMode?16:1);if(this.cam.free){C.preventDefault(),this.cam.freeZoom(Math.exp(Math.max(-.4,Math.min(.4,O*(C.ctrlKey?.01:.0014)))));return}this.manualAllowed()&&(C.preventDefault(),this.cam.manualZoom(O*(C.ctrlKey?.06:.01)),this.fire("manual",!0))},{passive:!1});let E={ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1};this.offKeys=(()=>{let C=H=>{T(H)||(H.code==="Space"&&!/^(BUTTON|A)$/.test(H.target.tagName)?(v=!0,H.preventDefault()):this.cam.free&&E[H.key]?(S.add(H.key),H.preventDefault()):this.cam.free&&H.key==="Escape"&&this.setFree(!1))},O=H=>{H.code==="Space"&&(v=!1),S.delete(H.key)},N=()=>{v=!1,S.clear()};return window.addEventListener("keydown",C),window.addEventListener("keyup",O),window.addEventListener("blur",N),()=>{window.removeEventListener("keydown",C),window.removeEventListener("keyup",O),window.removeEventListener("blur",N)}})(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.resize(),this.lastAt=performance.now(),this.diagTimer=0,this.lobbyYaw=-1.9,this.focusAt("T00",{instant:!0});let I=()=>{if(this.raf=requestAnimationFrame(I),document.hidden||!this.onScreen){this.asleep=!0;return}let C=performance.now(),O=(C-this.lastAt)/1e3;this.lastAt=C,(this.asleep||O>.6)&&(this.asleep=!1,O=1/60,this.wake()),this.update(O)};return this.onScreen=!0,window.IntersectionObserver&&(this.io=new IntersectionObserver(C=>{this.onScreen=C[C.length-1].isIntersecting}),this.io.observe(t)),I(),this}setQuality(t){this.quality=t==="low"?"low":"high";let e=this.quality==="low";this.sun.castShadow=!e,this.props.setStill(this.still,e),this.vw&&this.resize()}setInsetRight(t){this.insetTarget=t||0}manualAllowed(){let t=this.state;return!t||t.phase!=="playing"||t.stage==="await_spin"||t.stage==="event"}resetView(){this.cam.resetManual(),this.fire("manual",!1)}get free(){return!!this.cam.free}setFree(t){!!t!==this.free&&(t?(this.cam.enterFree(),this.fire("manual",!1)):(this.keys.clear(),this.cam.leaveFree()),this.fire("free",!!t))}resize(){let t=this.mount.getBoundingClientRect(),e=Math.max(1,t.width),n=Math.max(1,t.height),s=Math.min(this.quality==="low"?1:1.5,window.devicePixelRatio||1);this.renderer.setPixelRatio(Math.min(s,Math.sqrt(Wy/(e*n)))),this.renderer.setSize(e,n,!1),this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.vw=e,this.vh=n}applySnapshot(t,{fast:e=!1}={}){let n=this.state;this.state=t;let s=this.L;this.stepMs=t.timing?t.timing.stepMs:380;let r=e||this.stepMs<40,o=new Set;t.players.forEach(h=>{o.add(h.id);let f=this.cars.get(h.id);if(s.byId.has(h.tileId)){if(!f||f.color!==h.color){f&&this.scene.remove(f.obj);let u=op(h.color);this.scene.add(u);let m=document.createElement("div");m.className="k3d-tag",this.overlay.appendChild(m),f&&f.tag&&f.tag.remove();{let d=s.tilePos(h.tileId),x=s.tangent.get(h.tileId);f={obj:u,color:h.color,tileId:h.tileId,rest:h.tileId,drive:null,edges:null,base:new G(d.x,d.y+tn,d.z),pos:new G(d.x,d.y+tn,d.z),off:{x:0,z:0},yaw:Math.atan2(x.x,x.z),grade:s.slope.get(h.tileId)||0,tag:m}}this.cars.set(h.id,f)}f.tag.textContent=h.name,f.tag.style.setProperty("--pc",h.color),f.offline=!h.connected,this.syncRiders(f,h),this.syncCar(f,h,t,r||!n)}});for(let[h,f]of this.cars)o.has(h)||(this.scene.remove(f.obj),f.tag.remove(),this.cars.delete(h));this.layoutSlots(),this.syncHouses(t),this.syncEstates(t),this.syncAppraisal(t,n);let a=t.players.find(h=>h.id===t.currentId),c=!n||n.turnId!==t.turnId||n.currentId!==t.currentId,l=!n||n.stage!==t.stage;if(t.phase==="lobby")this.cam.mode="LOBBY";else if(t.phase==="over")this.cam.mode="RESULT";else if(a&&(this.cam.mode=t.stage==="moving"?"FOLLOW":t.stage==="spinning"?"SPIN":t.stage==="choice"?"CHOICE":t.stage==="event"?"EVENT":"READY",l&&["spinning","moving"].includes(t.stage)&&!(this.visit&&this.visit.appraisal)&&this.endVisit(),l&&["spinning","moving","choice"].includes(t.stage)&&this.resetView(),c)){this.endVisit(),this.resetView();let h=this.cars.get(a.id),f=h?h.pos.distanceTo(this.cam.target)>7:!1,u=this.forwardFrom(a);this.lookF={x:u.x,z:u.z},this.cam.focus(h?h.base.clone():fp(s.tilePos(a.tileId)),u,{far:f,instant:!n})}t.phase==="playing"&&n&&n.phase!=="playing"&&this.resetView()}syncCar(t,e,n,s){let r=this.L,o=n.motion&&n.motion.playerId===e.id?n.motion:null;if(t.tileId=e.tileId,s){t.motionId=o?o.id:null,this.place(t,e.tileId);return}if(o&&o.id!==t.motionId){let a=[],c=Math.min(o.cursor||0,o.plannedPath.length),l=o.from||t.rest;for(let h of o.plannedPath){let f=r.edge(l,h);if(!f){a.length=0;break}a.push(f),l=h}if(t.motionId=o.id,t.drive&&this.place(t,o.from||t.rest,!0),a.length&&(o.from||t.rest)===t.rest){let h=[];o.plannedPath.forEach((f,u)=>{this.mayPause(f)&&h.push(u+1)}),t.edges=a,t.drive=new ia({id:o.id,arcs:a.map(f=>f.arc),stepMs:this.stepMs,gates:h,start:0}),c>1&&(t.drive.sync(c,!0),t.drive.resync())}else this.place(t,e.tileId)}if(t.drive)o?t.drive.sync(o.cursor,n.stage==="moving"):t.edges[t.edges.length-1].to===e.tileId?t.drive.sync(t.drive.n,!0):this.place(t,e.tileId);else if(t.rest!==e.tileId&&!(o&&o.id===t.motionId&&o.plannedPath.includes(t.rest)&&o.plannedPath.indexOf(t.rest)>=o.cursor)){let a=r.edge(t.rest,e.tileId);a?(t.edges=[a],t.drive=new ia({id:null,arcs:[a.arc],stepMs:this.stepMs}),t.drive.sync(1,!0)):this.place(t,e.tileId)}}mayPause(t){let e=this.L.byId.get(t),n=e.event,s=this.def.cards;return!!(n.timing==="pass"||n.type==="pay"||n.type==="maintenance"||n.stageUp||s&&(s.passGrantTiles||[]).includes(t))}place(t,e,n){let s=this.L.tilePos(e),r=this.L.tangent.get(e);t.drive=null,t.edges=null,t.rest=e,t.moving=!1,t.grade=this.L.slope.get(e)||0,t.base.set(s.x,s.y+tn,s.z),n||(t.off.x=t.slot?t.slot.x:0,t.off.z=t.slot?t.slot.z:0,t.yaw=Math.atan2(r.x,r.z))}wake(){for(let t of this.cars.values())t.drive&&(t.drive.resync(),t.drive.done&&this.place(t,t.edges[t.edges.length-1].to));this.cam.initialized=!1,this.wokeUp=!0}layoutSlots(){let t={},e=this.state&&this.state.motion;for(let[s,r]of this.cars){let o=e&&e.playerId===s&&r.drive?this.state.stage!=="moving"&&e.cursor?e.plannedPath[e.cursor-1]:e.plannedPath[e.plannedPath.length-1]:r.tileId;(t[o]=t[o]||[]).push(s)}this.overlay.classList.toggle("crowd",this.cars.size>10);let n=this.state?this.state.players.map(s=>s.id):[];for(let[s,r]of Object.entries(t)){r.sort((u,m)=>n.indexOf(u)-n.indexOf(m));let o=r.length,a=this.L.tangent.get(s),c=a.x,l=a.z,h=-l,f=c;r.forEach((u,m)=>{let d=this.cars.get(u),x=0,p=0,g=1,y=(this.L.byId.get(s).visualScale||0)/2.6;if(o!==1)if(y>.7&&o>4){let S=Xy(o),_=S.length,M=0,v=m;for(;v>=S[M];)v-=S[M++];x=(v-(S[M]-1)/2)*.4*y,p=((_-1)/2-M)*.56*y,g=.78*y}else if(o===2)x=m?.21:-.21;else if(o<=4)x=m%2?.21:-.21,p=m<2?.3:-.3,g=.92;else if(o>15){let S=Math.floor(m/4),_=Math.min(4,o-S*4);x=(m%4-(_-1)/2)*.24,p=.7-S*.35,g=.43}else if(o>10){let S=Math.floor(m/3),_=o-S*3;x=_>=3?(m%3-1)*.3:_===2?m%3?.17:-.17:0,p=.7-S*.35,g=.52}else o>8?(x=m%2?.2:-.2,p=.7-Math.floor(m/2)*.35,g=.6):o>4&&(x=m%2?.2:-.2,p=.66-Math.floor(m/2)*.44,g=.72);d.slot={x:h*x+c*p,z:f*x+l*p,s:g},d.tag.classList.toggle("pack",o>15)})}}houseLook(t){let e=t.house,n=this.def.housing,s=n&&(n.regions||[]).find(o=>o.id===e.regionId),r=(o,a,c)=>{let l=o&&(o.find(h=>h.id===a)||o.find(h=>h.id===c));return l?l.hex:void 0};return{wall:r(n&&n.wallColors,e.wall,s&&s.defaultWall),roof:r(n&&n.roofColors,e.roof,s&&s.defaultRoof)}}syncHouses(t){let e=new Map;t.players.forEach(s=>{s.house&&(s.house.owning||s.house.sold)&&s.house.plotId&&e.set(s.id,s)});let n=(s,r)=>{this.scene.remove(r.obj),r.obj.geometry.dispose(),r.el.remove(),this.houses.delete(s),this.showSign(r.plotId,!0),this.visit&&this.visit.id===s&&this.endVisit()};for(let[s,r]of this.houses){let o=e.get(s);(!o||r.key!==[o.house.plotId,o.house.gradeId,o.house.wall,o.house.roof,o.color].join())&&n(s,r)}for(let[s,r]of e){let o=this.houses.get(s);if(!o){let[c,l]=r.house.plotId.split("-"),h=(this.plots[c]||[])[+l]||(this.plots[c]||[])[0];if(!h)continue;let f=this.houseLook(r),u=w0(c,r.house.gradeId,f.wall,f.roof,r.color);u.position.set(h.x,h.y+.006,h.z),u.rotation.y=h.ry||0,this.scene.add(u);let m=document.createElement("button");m.type="button",m.className="k3d-house",m.style.setProperty("--pc",r.color),m.addEventListener("click",()=>this.fire("house",s)),this.overlay.appendChild(m),o={obj:u,el:m,plot:h,plotId:r.house.plotId,key:[r.house.plotId,r.house.gradeId,r.house.wall,r.house.roof,r.color].join(),top:new Rn().setFromObject(u).max.y},this.houses.set(s,o),this.showSign(o.plotId,!1)}let a=r.name+"\u306E\u5BB6"+(r.house.sold?"\uFF08\u58F2\u5374\u6E08\u307F\uFF09":"");o.el.textContent!==a&&(o.el.textContent=a),o.el.classList.toggle("sold",!!r.house.sold)}}showSign(t,e){let n=this.props.signs,s=n.userData.index.get(t);if(s!=null){for(let r=0;r<12;r++)n.instanceMatrix.array[s*16+r]=e?n.userData.base[s*16+r]:0;n.instanceMatrix.needsUpdate=!0}}playHouse(t){let e=this.houses.get(t);if(!e)return!1;this.resetView();let n=e.plot.ry||0,s=performance.now();return this.visit={id:t,t0:s,build0:s+900,build1:s+2700,end:s+4300},e.el.classList.add("building"),e.obj.scale.set(1,this.still?1:.001,1),this.cam.goVisit(new G(e.plot.x,e.plot.y+.1,e.plot.z),{x:-Math.sin(n+.35),z:-Math.cos(n+.35)},5.4,48),!0}endVisit(){let t=this.visit;if(!t)return;if(this.visit=null,t.unit){let n=this.owned.get(t.unit);n&&(n.flag.scale.setScalar(1),n.flag.position.copy(n.at)),n&&n.chip.classList.remove("fresh")}let e=this.houses.get(t.id);e&&(e.obj.scale.set(1,1,1),e.el.classList.remove("building","fresh")),this.puffs.mesh.visible=!1,this.cam.leaveVisit()}updateVisit(t){if(this.visit.family){t>this.visit.end&&this.endVisit();return}if(this.visit.unit){this.updateFlag(t);return}let e=this.visit,n=e&&this.houses.get(e.id);if(!n)return;let s=Math.max(0,Math.min(1,(t-e.build0)/(e.build1-e.build0))),r=s<.8?1-Math.pow(1-s/.8,2.2):1+.05*Math.sin((s-.8)/.2*Math.PI);this.still||n.obj.scale.set(1,Math.max(.001,r),1),this.puffs.play(n.plot,s,this.still),s>=1&&n.el.classList.contains("building")&&(n.el.classList.remove("building"),n.el.classList.add("fresh"),this.fire("built",e.id)),t>e.end&&this.endVisit()}placeEstates(){if(!this.L.estates||!this.L.estates.length)return;let t=this.estateMat=Ir().clone();L0(t);for(let e of this.L.estates){let n=new te(Ph(e.id),t);n.position.set(e.x,e.y,e.z),n.rotation.y=e.ry,n.castShadow=n.receiveShadow=!0,n.updateMatrixWorld(!0),n.matrixAutoUpdate=!1,this.scene.add(n);let s=document.createElement("div");s.className="k3d-estate",s.hidden=!0,this.overlay.appendChild(s),this.estates.set(e.id,{e,m:n,el:s,chips:new Map})}}estateOf(t){return this.estates.get(t.startsWith("condo")?"condo":t)}unitPoint(t,e){return new G(...e).applyMatrix4(this.estateOf(t).m.matrixWorld)}syncEstates(t){if(!this.estates.size)return;let e=new Map;t.players.forEach(n=>{for(let s of["primary","villa"]){let r=n.properties&&n.properties[s];r&&this.estateOf(r.id)&&e.set(r.id,{p:n,q:r,slot:s})}});for(let[n,s]of this.owned){let r=e.get(n);r&&r.p.id===s.playerId&&r.p.color===s.color||(this.visit&&this.visit.unit===n&&this.endVisit(),this.scene.remove(s.flag),s.flag.geometry.dispose(),s.chip.remove(),this.owned.delete(n))}for(let[n,{p:s,q:r,slot:o}]of e){let a=this.owned.get(n),c=this.estateOf(n);if(!a){let h=Nh(n,s.color),f=this.unitPoint(n,Pr(n).anchor);h.position.copy(f),h.rotation.y=c.e.ry,this.scene.add(h);let u=document.createElement("button");u.type="button",u.className="k3d-house",u.style.setProperty("--pc",s.color),u.addEventListener("click",()=>this.fire("estate",{playerId:s.id,slot:o})),c.el.appendChild(u),a={flag:h,at:f,chip:u,playerId:s.id,color:s.color,E:c},this.owned.set(n,a)}let l=s.name+(r.type==="villa"?"\u306E\u5225\u8358":"\u306E\u30DE\u30F3\u30B7\u30E7\u30F3")+(r.sold?"\uFF08\u58F2\u5374\u6E08\u307F\uFF09":"");a.chip.textContent!==l&&(a.chip.textContent=l),a.chip.classList.toggle("sold",!!r.sold)}for(let n of this.estates.values())n.n=n.el.childElementCount,n.el.hidden=!n.n}visitUnit(t,e,n){let s=this.estateOf(t),r=Pr(t),o=s.e.ry+(r.anchor[0]<0?-.4:.4);this.cam.goVisit(this.unitPoint(t,r.look),{x:-Math.sin(o),z:-Math.cos(o)},e,n)}playEstate(t,e){let n=this.owned.get(e);if(!n)return!1;this.endVisit(),this.resetView();let s=performance.now(),r=e.startsWith("condo");return this.visit={unit:e,id:t,t0:s,rise0:s+950,rise1:s+1750,end:s+3500},this.still||n.flag.scale.setScalar(.001),this.visitUnit(e,r?4.6:4.2,r?34:40),!0}updateFlag(t){let e=this.visit,n=this.owned.get(e.unit);if(!n){this.endVisit();return}if(e.end&&t>e.end){this.endVisit();return}if(!e.rise0)return;let s=Math.max(0,Math.min(1,(t-e.rise0)/(e.rise1-e.rise0))),r=1+2.2*Math.pow(s-1,3)+1.2*Math.pow(s-1,2);this.still||(n.flag.scale.setScalar(Math.max(.001,r)),n.flag.position.y=n.at.y+.18*Math.sin(Math.PI*Math.min(1,s*1.2))*(1-s)),s>=1&&!e.done&&(e.done=!0,n.chip.classList.add("fresh"),this.fire("built",e.id))}syncAppraisal(t,e){let n=t.event,s=n&&(n.kind==="appraisal"||n.kind==="appraisalDone")&&n.detail?n.detail.propertyId:null,r=this.appraising;if(s===r||(this.appraising=s,r&&this.visit&&this.visit.appraisal&&this.endVisit(),!s))return;let o=t.players.find(h=>h.id===t.currentId),a=o&&this.houses.get(o.id),c=this.estates.size&&this.estateOf(s)?s:null;if(!c&&!(a&&n.detail.type==="house"))return;if(this.endVisit(),this.resetView(),this.visit={id:o.id,unit:c||"house",appraisal:!0},c){this.visitUnit(c,c.startsWith("condo")?5.2:4.8,38);return}let l=a.plot.ry||0;this.visit={id:o.id,unit:"house",appraisal:!0,house:!0},this.cam.goVisit(new G(a.plot.x,a.plot.y+.25,a.plot.z),{x:-Math.sin(l+.35),z:-Math.cos(l+.35)},4.6,42)}syncRiders(t,e){let n=e.family,s=this.def.family,r=n?n.relationship==="partner"||n.relationship==="married":!!e.married,o=n?n.kids||0:e.kids||0,a=s&&s.partners||[{id:"a",color:"#e9a23b"}],c=Math.max(0,a.findIndex(h=>n&&h.id===n.partner)),l=new Set(t.obj.userData.riders.keys());U0(t.obj,"partner",r?{cloth:a[c].color,i:c+1}:null);for(let[h,f]of["kid0","kid1"].entries())U0(t.obj,f,o>h?{cloth:["#7cc6e0","#f2c14e"][h],i:c+2+h}:null);t.joined=[...t.obj.userData.riders.keys()].filter(h=>!l.has(h))}playFamily(t,e){let n=this.cars.get(t);if(!n||!e)return!1;let s=this.state;if(s&&s.currentId===t&&s.stage==="moving"){let h=performance.now();if(this.familyWait||(this.familyWait={playerId:t,join:e,until:h+1500}),h<this.familyWait.until&&this.familyWait.join===e){if(e!=="married")for(let f of e==="partner"?["partner"]:["kid0","kid1"]){let u=n.obj.userData.riders.get(f);u&&n.joined&&n.joined.includes(f)&&(u.o.visible=!1)}return!0}}this.familyWait=null;let r=n.obj.userData.riders,o=e==="partner"?["partner"]:e==="kids"?["kid0","kid1"].filter(h=>r.has(h)):[],a=performance.now(),c=250,l=this.state;if(l&&l.currentId===t&&!["moving","spinning"].includes(l.stage)&&!n.moving&&!(this.visit&&this.visit.appraisal)){this.endVisit(),this.resetView();let h=n.yaw+2.45;this.visit={id:t,family:!0,end:a+3600},c=850,this.cam.goVisit(Gh.set(n.base.x,n.base.y+.3,n.base.z),{x:Math.sin(h),z:Math.cos(h)},2.5,30)}if(this.still)return!0;if(o.forEach((h,f)=>{let u=r.get(h);!u||this.boarding.some(m=>m.r===u)||(this.boarding.push({r:u,side:Math.sign(Bh[h][0])||1,t0:a+c+f*380,dur:950}),u.o.visible=!1)}),e==="married")for(let h of["driver","partner"]){let f=r.get(h);f&&this.boarding.push({r:f,hop:!0,t0:a+c+(h==="partner"?120:0),dur:1300})}return!0}updateBoarding(t){if(this.familyWait){let e=this.familyWait;(t>=e.until||!this.state||this.state.stage!=="moving")&&this.playFamily(e.playerId,e.join)}this.boarding=this.boarding.filter(e=>{let n=e.r.o,s=n.userData.seat,r=(t-e.t0)/e.dur;if(!n.parent)return!1;if(r<0)return!0;if(r>=1)return n.visible=!0,n.position.copy(s),n.rotation.set(0,0,0),n.scale.setScalar(1),!1;if(n.visible=!0,e.hop)return n.position.y=s.y+Math.abs(Math.sin(r*Math.PI*3))*.05*(1-r),n.rotation.z=Math.sin(r*Math.PI*4)*.12*(1-r),!0;let o=r<.2?0:Math.min(1,(r-.2)/.62),a=o*o*(3-2*o),c=e.side*.42;return n.position.set(c+(s.x-c)*a,.03+(s.y-.03)*a+Math.sin(Math.PI*a)*.22-(r>.82?Math.sin((r-.82)/.18*Math.PI)*.018:0),s.z),n.scale.setScalar(Math.min(1,.2+r*5)),n.rotation.y=-e.side*(1-a)*Math.PI/2,!0})}forwardFrom(t){let e=this.L,n=e.tilePos(t.tileId),s=[t.tileId],r=(f,u)=>{let m=e.byId.get(f);if(!m||!u||!m.next.length)return[];let d;if(m.next.length>1){let x=t.forkChoices&&t.forkChoices[f];if(!x)return m.next.slice();d=x}else d=m.next[0];return[d].concat(r(d,u-1))};if(s=r(t.tileId,3),!s.length){let f=e.tangent.get(t.tileId);return{x:f.x,z:f.z}}let o=0,a=0,c=0;s.forEach((f,u)=>{let m=e.tilePos(f),d=1/(u+1);o+=(m.x-n.x)*d,a+=(m.z-n.z)*d,c+=d});let l=e.tangent.get(t.tileId);o=o/c+l.x*.8,a=a/c+l.z*.8;let h=Math.hypot(o,a)||1;return{x:o/h,z:a/h}}routePoint(t,e){let n=this.L,s=t.rest,r=e;if(t.drive){let l=t.drive.s+e;if(l<=t.drive.total){if(l<0){let f=t.edges[0],u=f.atF(0),m=f.dirF(0),d=n.slope.get(f.from)||0;return{x:u.x+m.x*l,y:u.y+d*l,z:u.z+m.z*l}}let h=t.drive.where(l);return t.edges[h.i].atF(h.f)}r=l-t.drive.total,s=t.edges[t.edges.length-1].to}if(r>0)for(let l of this.walkFrom(t,s,4)){let h=n.edge(s,l);if(!h)break;if(r<h.arc)return h.atF(r/h.arc);r-=h.arc,s=l}let o=n.tilePos(s),a=n.tangent.get(s),c=n.slope.get(s)||0;return{x:o.x+a.x*r,y:o.y+c*r,z:o.z+a.z*r}}walkFrom(t,e,n){let s=this.state,r=this.L,o=[],a=s&&s.players.find(c=>this.cars.get(c.id)===t);for(;o.length<n;){let c=r.byId.get(e);if(!c||!c.next.length)break;let l=a&&a.forkChoices&&a.forkChoices[e];if(c.next.length>1&&!l)break;e=c.next.length>1?l:c.next[0],o.push(e)}return o}lookDir(t,e,n){let s,r;if(e.moving){let l=e.base,h=0,f=0,u=0;for(let[m,d]of[[.9,1],[2,.8],[3.4,.6]]){let x=this.routePoint(e,m),p=x.x-l.x,g=x.z-l.z,y=Math.hypot(p,g);y>.001&&(h+=p/y*d,f+=g/y*d,u+=d)}u&&(s=h/u,r=f/u)}if(s==null){let l=this.forwardFrom(Object.assign({},t,{tileId:e.rest}));s=l.x,r=l.z}let o=Math.hypot(s,r)||1;s/=o,r/=o,this.lookF||(this.lookF={x:s,z:r});let a=1-Math.exp(-3.5*n);this.lookF.x+=(s-this.lookF.x)*a,this.lookF.z+=(r-this.lookF.z)*a;let c=Math.hypot(this.lookF.x,this.lookF.z)||1;return{x:this.lookF.x/c,z:this.lookF.z/c}}focusAt(t,e){let n=this.L.tilePos(t),s=this.L.tangent.get(t);this.cam.focus(new G(n.x,n.y+tn,n.z),s,e)}update(t){let e=performance.now(),n=e/1e3,s=this.L;!this.still&&this.quality!=="low"&&this.sea.userData.update(n),this.visit&&!this.visit.appraisal&&this.updateVisit(e),(this.boarding.length||this.familyWait)&&this.updateBoarding(e),this.props.update(n);let r=this.state;for(let[h,f]of this.cars){let u=f.obj.userData.body,m=null,d=0;if(f.moving=!!f.drive,f.drive){f.drive.advance(t),d=f.drive.a;let I=this.routePoint(f,0),C=this.routePoint(f,Vh),O=this.routePoint(f,-Vh),N=Math.hypot(C.x-O.x,C.z-O.z)||1,H=Math.min(ky,f.drive.s,f.drive.total-f.drive.s),J=I.x,K=I.z,at=C,nt=O;if(H>.01){let lt=this.routePoint(f,H),ot=this.routePoint(f,-H),dt=12;J=(lt.x+ot.x)/2,K=(lt.z+ot.z)/2;for(let U=1;U<dt;U++){let z=this.routePoint(f,(U/dt*2-1)*H);J+=z.x,K+=z.z}J/=dt,K/=dt,H>Vh&&(at=lt,nt=ot)}if(m=Math.atan2(at.x-nt.x,at.z-nt.z),f.grade=(C.y-O.y)/N,f.base.set(J,Math.max(I.y-.012,(C.y+O.y)/2)+tn,K),f.drive.done){let lt=f.edges[f.edges.length-1].to;f.drive=null,f.edges=null,f.rest=lt}else f.drive.resting&&f.drive.cursor&&!f.drive.moving&&(f.moving=!1)}if(!f.drive){let I=s.tilePos(f.rest),C=s.tangent.get(f.rest);m=Math.atan2(C.x,C.z),f.grade=s.slope.get(f.rest)||0,f.base.set(I.x,I.y+tn,I.z)}let x=f.moving?cp:f.slot||cp,p=1-Math.exp(-(f.moving?5:7)*t);f.off.x+=(x.x-f.off.x)*p,f.off.z+=(x.z-f.off.z)*p;let g=Math.sin(f.yaw),y=Math.cos(f.yaw);f.pos.set(f.base.x+f.off.x,f.base.y+(f.off.x*g+f.off.z*y)*f.grade,f.base.z+f.off.z);let S=m-f.yaw;for(;S>Math.PI;)S-=Math.PI*2;for(;S<-Math.PI;)S+=Math.PI*2;let _=Math.min(t,.05),M=Math.max(-lp,Math.min(lp,S*(f.moving?24:7))),v=f.yr||0;f.yr=Math.abs(M)>Math.abs(v)||M*v<0?v+Math.max(-hp*_,Math.min(hp*_,M-v)):M,f.yaw+=Math.abs(f.yr*_)>Math.abs(S)&&f.yr*S>0?S:f.yr*_;let b=f.moving?Math.max(-.05,Math.min(.05,-d*.005)):0;u.rotation.x+=(b-u.rotation.x)*(1-Math.exp(-8*t)),f.obj.scale.setScalar(f.obj.scale.x+(x.s-f.obj.scale.x)*p),f.obj.position.copy(f.pos);let T=-Math.atan(f.grade||0);f.lean=f.lean==null?T:f.lean+(T-f.lean)*(1-Math.exp(-30*t)),f.obj.rotation.set(f.lean,f.yaw,0,"YXZ");let E=r&&r.phase==="playing"&&r.currentId===h&&!f.moving&&!this.still?Math.abs(Math.sin(n*3.2))*.02:0;u.position.y+=(E-u.position.y)*(1-Math.exp(-12*t))}let o=r&&r.phase==="playing"?r.players.find(h=>h.id===r.currentId):null,a=o&&this.cars.get(o.id);if(o&&a){this.ring.visible=!0,this.ring.position.set(a.base.x,a.base.y+.012,a.base.z),this.ring.rotation.set(a.lean,a.yaw,0,"YXZ");let h=1+.06*Math.sin(n*5),f=!a.moving&&s.byId.get(a.rest).event.stop?1.25:1;this.ringS=this.ringS==null?f:this.ringS+(f-this.ringS)*(1-Math.exp(-8*t)),this.ring.scale.setScalar(h*this.ringS),this.ring.userData.ring.material.color.set(o.color),this.ring.userData.glow.material.color.set(o.color),this.updateArrows(o,r,n);let u=this.routePoint(a,1.9).y+tn,m=a.base.y+(u-a.base.y)*.5;(this.lookId!==o.id||this.lookY==null)&&(this.lookY=m,this.lookId=o.id),this.lookY+=(m-this.lookY)*(1-Math.exp(-4*t)),this.cam.setTarget(Gh.set(a.base.x,this.lookY,a.base.z),this.lookDir(o,a,t)),this.wokeUp&&(this.wokeUp=!1,this.cam.snap())}else if(this.ring.visible=!1,this.arrows.forEach(h=>{h.visible=!1}),this.forkLabels.forEach(h=>{h.hidden=!0}),this.debugCam){let h=this.debugCam;this.cam.dist=h.dist,this.cam.setTarget(new G(h.x,h.y,h.z),{x:Math.sin(h.yaw),z:Math.cos(h.yaw)})}else if(!r||r.phase==="lobby"){this.lobbyYaw+=t*.06;let h=s.tilePos("T00");this.cam.setTarget(new G(h.x,h.y,h.z),{x:Math.sin(this.lobbyYaw),z:Math.cos(this.lobbyYaw)})}if(this.cam.free&&this.keys.size){let h=this.keys,f=this.vh*.75*Math.min(t,.05);this.cam.pan(((h.has("ArrowLeft")?1:0)-(h.has("ArrowRight")?1:0))*f,((h.has("ArrowUp")?1:0)-(h.has("ArrowDown")?1:0))*f,this.vh)}this.cam.update(t);{let h=Math.max(1,this.cam.distNow/18);this.fogK!==h&&(this.fogK=h,this.scene.fog.near=30*h,this.scene.fog.far=66*h)}{let h=this.cam.yaw;this.rib.orient(Math.sin(h),Math.cos(h))}let c=this.cam.free?0:(this.insetTarget||0)*.32;this.inset=(this.inset||0)+(c-(this.inset||0))*(1-Math.exp(-6*t)),Math.abs(this.inset)>.5?this.camera.setViewOffset(this.vw,this.vh,this.inset,0,this.vw,this.vh):this.camera.view&&this.camera.view.enabled&&this.camera.clearViewOffset(),Dr.uOn.value=a&&!this.cam.free?1:0,a&&(Dr.uCam.value.copy(this.camera.position),Dr.uCar.value.copy(a.pos));let l=this.cam.smoothAim;if(this.sun.position.set(l.x+6,l.y+14,l.z+8),this.sun.target.position.copy(l),this.renderer.render(this.scene,this.camera),this.updateLabels(o),this.diagTimer+=t,this.diagTimer>.25){let h=this.diag();this.lastDiag=h,o&&!this.visit&&["READY","FOLLOW","EVENT"].includes(this.cam.mode)&&this.cam.adapt(h,this.diagTimer),this.diagTimer=0,this.fire("frame",h)}}updateArrows(t,e,n){let s=this.L,r=s.byId.get(t.tileId),o=e.stage==="await_spin"||e.stage==="choice",a=[];if(o&&r.next.length){let c=t.forkChoices&&t.forkChoices[r.id];a=r.next.length>1&&!c?r.next:[c||r.next[0]]}this.arrows.forEach((c,l)=>{let h=a[l];if(!h){c.visible=!1,this.forkLabels[l].hidden=!0;return}let f=s.edge(r.id,h),u=.5+(.045*Math.sin(n*3)-.08)/f.arc,m=f.at(u),d=f.dir(u);c.visible=!0,c.position.set(m.x,m.y+tn+.03,m.z),c.rotation.set(-Math.atan(f.gradF(u)),Math.atan2(d.x,d.z),0,"YXZ"),c.scale.setScalar(.82),c.material.color.set(a.length>1?"#ffffff":t.color),c.material.emissive.set(a.length>1?"#ffffff":t.color);let x=this.forkLabels[l];if(a.length>1){let p=(r.event.options||[]).find(y=>y.to===h);x.textContent=p?p.label:h,x.hidden=!1;let g=f.at(1);x.dataset.x=g.x,x.dataset.y=g.y+.45,x.dataset.z=g.z}else x.hidden=!0})}project(t){let e=t.clone().project(this.camera);return{x:(e.x+1)/2*this.vw,y:(1-e.y)/2*this.vh,z:e.z,inFront:e.z<1&&e.z>-1}}updateLabels(t){let e=this.camera.position;for(let[,n]of this.cars){let s=this.project(n.pos.clone().add(new G(0,.55,0))),r=t&&this.cars.get(t.id)===n,o=e.distanceTo(n.pos),a=s.inFront&&s.x>-50&&s.x<this.vw+50&&s.y>-50&&s.y<this.vh+50&&o<26;n.tag.style.display=a?"":"none",a&&(n.tag.style.transform=`translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -100%)`,n.tag.classList.toggle("active",!!r),n.tag.classList.toggle("offline",!!n.offline),n.tag.style.zIndex=r?5:2)}for(let[n,s]of this.houses){let r=new G(s.plot.x,s.top+.12,s.plot.z),o=this.project(r),a=e.distanceTo(r),c=this.visit&&this.visit.id===n,l=o.inFront&&o.x>0&&o.x<this.vw&&o.y>30&&o.y<this.vh&&a<30;s.el.style.display=l?"":"none",l&&(s.el.classList.toggle("far",a>14&&!c),s.el.style.transform=`translate(${o.x.toFixed(1)}px, ${o.y.toFixed(1)}px) translate(-50%, -100%)`)}for(let[n,s]of this.estates){if(!s.n)continue;let r=Vy.set(s.e.x,s.e.y+s.e.top+.16,s.e.z),o=e.distanceTo(r),a=this.project(r),c=this.visit&&this.visit.unit&&this.estates.size&&this.visit.unit!=="house"&&this.estateOf(this.visit.unit)===s,l=a.inFront&&a.x>0&&a.x<this.vw&&a.y>30&&a.y<this.vh&&o<30;if(s.el.style.display=l?"":"none",!l)continue;let h=o>(s.far?13:14)&&!c;h!==s.far&&(s.far=h,s.el.classList.toggle("far",h)),c!==s.here&&(s.here=c);for(let f of s.el.children)f.hidden=!1;if(c&&n==="condo")for(let[f,u]of this.owned)u.E===s&&(u.chip.hidden=f!==this.visit.unit);s.el.style.transform=`translate(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px) translate(-50%, -100%)`}for(let n of this.forkLabels){if(n.hidden)continue;let s=this.project(new G(+n.dataset.x,+n.dataset.y,+n.dataset.z));n.style.transform=`translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -100%)`}}diag(){let t=this.state,e=this.camera;e.updateMatrixWorld();let n=0,s=new Set;for(let c of this.L.tiles){let l=this.project(fp(this.L.tilePos(c.id)));l.inFront&&l.x>=0&&l.x<=this.vw&&l.y>=0&&l.y<=this.vh&&(n++,s.add(c.id))}let r={visible:n,fov:this.cam.fov,pitch:this.cam.pitch+this.cam.manual.pitch,dist:+this.cam.distNow.toFixed(2),lookK:+this.cam.lookK.toFixed(3),mode:this.cam.mode,vw:this.vw,vh:this.vh},o=t&&t.players.find(c=>c.id===t.currentId),a=o&&this.cars.get(o.id);if(a){let c=this.project(a.pos);r.carX=+(c.x/this.vw).toFixed(3),r.carY=+(c.y/this.vh).toFixed(3);let l=1/0,h=-1/0,f=Gh,u=a.obj.userData.body.matrixWorld;for(let x of a.obj.userData.hull){let p=(f.copy(x).applyMatrix4(u).project(e).x+1)/2*this.vw;l=Math.min(l,p),h=Math.max(h,p)}r.carWpx=Math.round(h-l),r.carWpct=+((h-l)/this.vw*100).toFixed(2);let m=0,d=a.tileId;for(let x=0;x<30;x++){let p=this.L.byId.get(d);if(!p||!p.next.length)break;if(d=p.next.length>1&&o.forkChoices[d]||p.next[0],s.has(d))m++;else break}r.ahead=m,r.tileId=a.tileId}return r}viewPolygon(){let t=new Eo,e=new Fn(new G(0,1,0),-.3),n=[];for(let[s,r]of[[-1,1],[1,1],[1,-1],[-1,-1]]){t.setFromCamera(new Ut(s,r*(r>0?.85:1)),this.camera);let o=new G;if(!t.ray.intersectPlane(e,o))return null;let a=o.x-this.camera.position.x,c=o.z-this.camera.position.z,l=Math.hypot(a,c);l>40&&(o.x=this.camera.position.x+a/l*40,o.z=this.camera.position.z+c/l*40),n.push({x:o.x,z:o.z})}return n}dispose(){this.offKeys&&this.offKeys(),cancelAnimationFrame(this.raf),this.ro.disconnect(),this.io&&this.io.disconnect(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose();let e=t.material;e&&(e.map&&e.map.dispose(),e.dispose()),t.isInstancedMesh&&t.dispose()}),this.sun.shadow.map&&this.sun.shadow.map.dispose(),this.renderer.dispose(),this.overlay.textContent="",this.mount.removeChild(this.renderer.domElement)}};function qy(){let t=new Ji(new en(.05,1),new Ne({roughness:1}),26),e=new pe,n=new G,s=["#efe6d2","#efe6d2","#f7d774","#f28ba8","#7cc6e0"];for(let r=0;r<26;r++)t.setColorAt(r,new Wt(s[r%5]));return t.visible=!1,t.frustumCulled=!1,{mesh:t,play(r,o,a){if(t.visible=!a&&o>0&&o<1,!!t.visible){for(let c=0;c<26;c++){let l=c%5<2,h=c*2.4,f=(o*(l?2.6:1)+c*.13)%1,u=l?.4+f*.35:.2+f*.6,m=l?.04+f*.12:.5+f*1.1-f*f*1.1,d=l?1.2*(1-f):o>.7?.45*(1-f):.001;e.makeRotationY(h).scale(n.setScalar(Math.max(.001,d))).setPosition(r.x+Math.cos(h)*u,r.y+m,r.z+Math.sin(h)*u),t.setMatrixAt(c,e)}t.instanceMatrix.needsUpdate=!0}}}}function up(){try{let i=document.createElement("canvas");return!!(window.WebGL2RenderingContext&&i.getContext("webgl2"))||!!i.getContext("webgl")}catch{return!1}}function Yy(i,t,e,n,s,r,o){i.fillStyle="#dcebc9",i.fillRect(0,0,s,r);for(let[a,c,l,h]of t.hills){let[f,u]=e(a,c),m=i.createRadialGradient(f,u,0,f,u,l*n*1.4);m.addColorStop(0,`rgba(96,150,80,${Math.min(.55,h*.18)})`),m.addColorStop(1,"rgba(96,150,80,0)"),i.fillStyle=m,i.beginPath(),i.arc(f,u,l*n*1.4,0,Math.PI*2),i.fill()}i.beginPath();for(let a=o.x0-2;a<=o.x1+2;a+=.3){let[c,l]=e(a,Ie(a));a===o.x0-2?i.moveTo(c,l):i.lineTo(c,l)}i.lineTo(s+10,r+10),i.lineTo(-10,r+10),i.closePath(),i.fillStyle="#8fcbd3",i.fill(),i.strokeStyle="#f3dfa6",i.lineWidth=Math.max(2,n*.35),i.stroke(),i.setLineDash([n*.4,n*.35]),i.strokeStyle="rgba(110,110,110,0.55)",i.lineWidth=Math.max(1,n*.12);for(let a of[t.scenery.r304,t.scenery.wakamiya,t.scenery.monorail])i.beginPath(),a.forEach(([c,l],h)=>{let[f,u]=e(c,l);h?i.lineTo(f,u):i.moveTo(f,u)}),i.stroke();i.setLineDash([])}var z0=class{constructor(t,e,n={}){this.cv=t,this.L=e,this.big=!!n.big,this.pad=n.pad||(this.big?40:10);let s=e.bounds;this.world={x0:s.minX-2.2,x1:s.maxX+2.4,z0:s.minZ-2.2,z1:s.maxZ+2.6}}resize(){let t=this.cv.getBoundingClientRect(),e=Math.min(2,window.devicePixelRatio||1);this.w=Math.max(10,t.width),this.h=Math.max(10,t.height),this.cv.width=Math.round(this.w*e),this.cv.height=Math.round(this.h*e),this.dpr=e;let n=this.world,s=(this.w-this.pad*2)/(n.x1-n.x0),r=(this.h-this.pad*2)/(n.z1-n.z0);this.fit=Math.min(s,r),this.place()}place(){let t=this.world,e=this.look,n=(t.x0+t.x1)/2,s=(t.z0+t.z1)/2;if(e){e.k=Math.max(1,Math.min(8,e.k));let r=(c,l)=>Math.max(0,(c-l)/2+(e.k>1?l*.25:0)),o=r(t.x1-t.x0,this.w/(this.fit*e.k)),a=r(t.z1-t.z0,this.h/(this.fit*e.k));e.x=Math.max(n-o,Math.min(n+o,e.x)),e.z=Math.max(s-a,Math.min(s+a,e.z))}this.s=this.fit*(e?e.k:1),this.ox=this.w/2-(e?e.x:n)*this.s,this.oz=this.h/2-(e?e.z:s)*this.s}enablePan(t){let e=this.cv,n=new Map,s=this.world,r=null,o=()=>{this.look||(this.look={k:1,x:(s.x0+s.x1)/2,z:(s.z0+s.z1)/2})},a=()=>{let h=[...n.values()];return h.length>1?{x:(h[0].x+h[1].x)/2,y:(h[0].y+h[1].y)/2,d:Math.hypot(h[0].x-h[1].x,h[0].y-h[1].y)||1}:h.length?{x:h[0].x,y:h[0].y,d:0}:null};this.zoomAt=(h,f,u)=>{o();let m=this.look,d=(f-this.ox)/this.s,x=(u-this.oz)/this.s;m.k=Math.max(1,Math.min(8,m.k*h));let p=this.fit*m.k;m.x=d+(this.w/2-f)/p,m.z=x+(this.h/2-u)/p,this.place(),t(!0)},this.panBy=(h,f)=>{o(),this.look.x-=h/this.s,this.look.z-=f/this.s,this.place(),t(!0)},this.home=()=>{this.look=null,this.place(),t(!1)};let c=h=>{let f=e.getBoundingClientRect();return{x:h.clientX-f.left,y:h.clientY-f.top}},l={pointerdown:h=>{e.setPointerCapture(h.pointerId),n.set(h.pointerId,c(h)),r=a()},pointermove:h=>{if(!n.has(h.pointerId))return;n.set(h.pointerId,c(h));let f=a();r&&f&&(f.d&&r.d&&this.zoomAt(f.d/r.d,f.x,f.y),(f.x!==r.x||f.y!==r.y)&&this.panBy(f.x-r.x,f.y-r.y)),r=f},pointerup:h=>{n.delete(h.pointerId),r=a()},pointercancel:h=>{n.delete(h.pointerId),r=a()},wheel:h=>{h.preventDefault();let f=c(h);this.zoomAt(Math.exp(-Math.max(-60,Math.min(60,h.deltaY))*(h.ctrlKey?.01:.004)),f.x,f.y)}};for(let h in l)e.addEventListener(h,l[h],{passive:!1});this.offPan=()=>{for(let h in l)e.removeEventListener(h,l[h])}}P(t,e){return[this.ox+t*this.s,this.oz+e*this.s]}draw(t,e){if(this.w||this.resize(),!(this.s>0))return;let n=this.cv.getContext("2d"),s=this.L,r=this.s;n.setTransform(this.dpr,0,0,this.dpr,0,0),n.clearRect(0,0,this.w,this.h),Yy(n,s,(h,f)=>this.P(h,f),r,this.w,this.h,this.world);let o={},a=t&&t.players?t.players.find(h=>h.id===t.currentId):null;for(let h of s.edges){let f=s.byId.get(h.from).zone;n.strokeStyle="#ffffff",n.lineWidth=Math.max(3,r*.55),n.lineCap="round",n.beginPath();for(let u=0;u<=12;u++){let m=h.at(u/12),[d,x]=this.P(m.x,m.z);u?n.lineTo(d,x):n.moveTo(d,x)}n.stroke(),n.strokeStyle=_h[f],n.lineWidth=Math.max(2,r*.32),n.stroke()}if(a&&a.forkChoices)for(let[h,f]of Object.entries(a.forkChoices)){let u=s.edge(h,f);if(u){n.strokeStyle=a.color,n.lineWidth=Math.max(3,r*.42),n.beginPath();for(let m=0;m<=12;m++){let d=u.at(m/12),[x,p]=this.P(d.x,d.z);m?n.lineTo(x,p):n.moveTo(x,p)}n.stroke()}}for(let h of s.tiles){let[f,u]=this.P(h.anchor.x,h.anchor.z),m=h.event,d=m.stop||m.type==="start",x=Fi[Sr(m)]||Fi.moneyPlus,p=h.visualScale?Math.max(4,r*Pn/2*h.visualScale*.9):d?Math.max(4,r*.42):Math.max(2,r*(this.big?.3:.2));n.fillStyle=this.big||d?x.fill:"#ffffff",n.strokeStyle=d?x.border||"#1f4d2b":this.big?"#4b4030":_h[h.zone],n.lineWidth=d?2:1.2,n.beginPath(),n.arc(f,u,p,0,Math.PI*2),n.fill(),n.stroke()}if(e&&e.length===4&&(n.beginPath(),e.forEach((h,f)=>{let[u,m]=this.P(h.x,h.z);f?n.lineTo(u,m):n.moveTo(u,m)}),n.closePath(),n.fillStyle="rgba(255,255,255,0.18)",n.fill(),n.strokeStyle="rgba(30,60,40,0.85)",n.lineWidth=1.5,n.stroke()),t&&t.players){let h={};t.players.forEach(f=>{(h[f.tileId]=h[f.tileId]||[]).push(f)});for(let[f,u]of Object.entries(h)){let m=s.byId.get(f);m&&u.forEach((d,x)=>{let[p,g]=this.P(m.anchor.x,m.anchor.z),y=u.length>8,S=y?Math.floor(u.length/3):0,_=!y||x>=S,M=(_?(x-S)/(u.length-S):x/S)*Math.PI*2,v=u.length>1?Math.max(4,r*.35)*(y?_?Math.max(2,(u.length-S)*.2):.85:1):0,b=p+Math.cos(M)*v,T=g+Math.sin(M)*v,A=t.currentId===d.id,E=(A?1.5:1)*Math.max(4,r*(this.big?.42:.3));A&&(n.fillStyle="rgba(255,255,255,0.85)",n.beginPath(),n.arc(b,T,E+4,0,Math.PI*2),n.fill()),n.fillStyle=d.color,n.strokeStyle="#1b1b1b",n.lineWidth=2,n.beginPath(),n.arc(b,T,E,0,Math.PI*2),n.fill(),n.stroke(),this.big&&(n.fillStyle="#1b1b1b",n.font=`800 ${Math.max(10,E*1.1)}px "M PLUS Rounded 1c", sans-serif`,n.fillText(Array.from(d.name)[0]||"?",b,T+.5))})}}let c=this.w-(this.big?34:16),l=this.big?34:16;n.fillStyle="#1f4d2b",n.font=`800 ${this.big?16:11}px sans-serif`,n.textAlign="center",n.beginPath(),n.moveTo(c,l-(this.big?14:9)),n.lineTo(c+(this.big?7:5),l+2),n.lineTo(c-(this.big?7:5),l+2),n.closePath(),n.fill(),n.fillText("N",c,l+(this.big?14:10))}};function dp(i){let t;try{t=new yr({antialias:!0,alpha:!0,powerPreference:"low-power"})}catch{return null}t.toneMapping=Ms,t.toneMappingExposure=.92,t.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),t.shadowMap.enabled=!0;let e=t.domElement,n=new gs,s=new hn(32,1.8,.1,20);n.add(new _s(15398143,9077864,1.5));let r=new es(16773336,2.65);r.position.set(1.6,3.6,2.6),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.bias=-8e-4,r.shadow.normalBias=.01,Object.assign(r.shadow.camera,{left:-1,right:1,top:1,bottom:-1,near:.5,far:9}),n.add(r);let o=new Pe;n.add(o);let a=new te(new Te(.72,.75,.05,48),new Ne({color:"#8fc163",roughness:1}));a.position.y=-.026,a.receiveShadow=!0,o.add(a);let c=null,l=1,h=.24,f=0,u=.5,m=null,d=0,x=0,p=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;function g(){c&&(o.remove(c),c.geometry?c.geometry.dispose():c.userData.dispose(),c=null)}function y(_){g(),c=_.estate?Zd(_.estate,_.color):w0(_.regionId,_.gradeId,_.wall,_.roof,_.color);let M=_.estate?Pr(_.estate):null;l=M?M.top>1.2?1.75:1.42:1,h=M?M.top*.42:.24,a.scale.set(M?1.5:1,1,M?1.5:1),Object.assign(r.shadow.camera,{left:-l,right:l,top:l,bottom:-l}),r.shadow.camera.updateProjectionMatrix(),o.add(c)}y(i),e.addEventListener("pointerdown",_=>{m=_.clientX,e.setPointerCapture(_.pointerId)}),e.addEventListener("pointermove",_=>{m!=null&&(u+=(_.clientX-m)*.012,m=_.clientX,d=0)}),e.addEventListener("pointerup",()=>{m=null}),e.addEventListener("pointercancel",()=>{m=null});function S(_){if(f=requestAnimationFrame(S),document.hidden)return;let M=Math.min(.1,(_-x)/1e3);x=_,d+=M;let v=e.parentNode?e.parentNode.clientWidth:0,b=e.parentNode?e.parentNode.clientHeight:0;!v||!b||(e.dataset.s!==v+"x"+b&&(e.dataset.s=v+"x"+b,t.setSize(v,b,!1),s.aspect=v/b,s.updateProjectionMatrix()),!p&&m==null&&d>1.5&&(u+=M*.35),o.rotation.y=u,s.position.set(0,h+1.26*l,2.35*l),s.lookAt(0,h,0),t.render(n,s))}return{canvas:e,set:y,start(){x=performance.now(),f=requestAnimationFrame(S)},dispose(){cancelAnimationFrame(f),g(),a.geometry.dispose(),a.material.dispose(),t.dispose(),t.forceContextLoss&&t.forceContextLoss()}}}window.K3D={BoardView3D:O0,MiniMap:z0,buildLayout:h0,webglAvailable:up,createHousePreview:dp};})();
