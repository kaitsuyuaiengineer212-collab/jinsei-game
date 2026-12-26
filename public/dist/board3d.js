(()=>{var Xd=Object.create;var Wh=Object.defineProperty;var qd=Object.getOwnPropertyDescriptor;var Yd=Object.getOwnPropertyNames;var Zd=Object.getPrototypeOf,Jd=Object.prototype.hasOwnProperty;var $d=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Kd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Yd(t))!Jd.call(i,s)&&s!==e&&Wh(i,s,{get:()=>t[s],enumerable:!(n=qd(t,s))||n.enumerable});return i};var jd=(i,t,e)=>(e=i!=null?Xd(Zd(i)):{},Kd(t||!i||!i.__esModule?Wh(e,"default",{value:i,enumerable:!0}):e,i));var Jf=$d((Zf,Rl)=>{(function(i,t){typeof Rl=="object"&&Rl.exports?Rl.exports=t():i.JGMoney=t()})(typeof self!="undefined"?self:Zf,function(){"use strict";var i=function(e){return String(Math.abs(Math.round(e))).replace(/\B(?=(\d{3})+(?!\d))/g,",")};function t(e){if(e==="USD")return{usd:!0,fmt:function(s){return(s<0?"\u2212":"")+"$"+i(s)},signed:function(s){return(s>0?"+":s<0?"\u2212":"")+"$"+i(s)},list:function(s){return s.map(function(r){return(r<0?"\u2212":"")+"$"+i(r)}).join("\uFF0F")},signedList:function(s){return s.map(this.signed).join("\uFF0F")}};var n=function(s){return(s>0?"+":s<0?"\u2212":"\xB1")+Math.abs(s)};return{usd:!1,fmt:function(s){return s+"\u4E07\u5186"},signed:function(s){return n(s)+"\u4E07\u5186"},list:function(s){return s.join("\uFF0F")+"\u4E07\u5186"},signedList:function(s){return s.map(n).join("\uFF0F")+"\u4E07\u5186"}}}return{make:t,usd:t("USD"),yen:t("JPY")}})});var Eu=0,Nc=1,Tu=2;var no=1,Da=2,js=3,ui=0,An=1,nn=2,ls=0,Qs=1,Dc=2,Uc=3,Fc=4,wu=5;var cs=100,Au=101,Ru=102,Cu=103,Iu=104,Pu=200,Lu=201,Nu=202,Du=203,Oc=204,Bc=205,Uu=206,Fu=207,Ou=208,Bu=209,zu=210,ku=211,Hu=212,Gu=213,Vu=214,Ko=0,jo=1,Qo=2,Bs=3,ta=4,ea=5,na=6,ia=7,Ua=0,Wu=1,Xu=2,fi=0,zc=1,kc=2,Hc=3,hs=4,Gc=5,Vc=6,Wc=7;var Xc=300,us=301,tr=302,Fa=303,Oa=304,sa=1e3,ri=1001,ra=1002,cn=1003,qu=1004;var io=1005;var En=1006,Ba=1007;var Ii=1008;var Pn=1009,qc=1010,Yc=1011,er=1012,za=1013,jn=1014,Xn=1015,Qn=1016,ka=1017,Ha=1018,fs=1020,Zc=35902,Jc=35899,$c=1021,Kc=1022,ti=1023,Ti=1026,Pi=1027,Ga=1028,Va=1029,Ki=1030,Wa=1031;var Xa=1033,so=33776,ro=33777,oo=33778,ao=33779,qa=35840,Ya=35841,Za=35842,Ja=35843,$a=36196,Ka=37492,ja=37496,Qa=37488,tl=37489,lo=37490,el=37491,nl=37808,il=37809,sl=37810,rl=37811,ol=37812,al=37813,ll=37814,cl=37815,hl=37816,ul=37817,fl=37818,dl=37819,pl=37820,ml=37821,gl=36492,xl=36494,_l=36495,yl=36283,vl=36284,co=36285,Ml=36286;var Ar=2300,oa=2301,Jo=2302,Sc=2303,bc=2400,Ec=2401,Tc=2402;var Yu=3200;var ho=0,Zu=1,Li="",ln="srgb",Rr="srgb-linear",Cr="linear",De="srgb";var $o=7680;var Ju=519,$u=512,Ku=513,ju=514,jc=515,Qu=516,tf=517,Qc=518,th=519,ef=35044;var eh="300 es",Gn=2e3,zs=2001;function Qd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function tp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nf(){let i=Ir("canvas");return i.style.display="block",i}var Xh={},ks=null;function nh(...i){let t="THREE."+i.shift();ks?ks("log",t,...i):console.log(t,...i)}function sf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ie(...i){i=sf(i);let t="THREE."+i.shift();if(ks)ks("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function se(...i){i=sf(i);let t="THREE."+i.shift();if(ks)ks("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Er(...i){let t=i.join(" ");t in Xh||(Xh[t]=!0,ie(...i))}function rf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var of={[Ko]:Ko,[Qo]:na,[ta]:ta,[Bs]:ea,[jo]:jo,[na]:Qo,[ia]:ia,[ea]:Bs},ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Kl=Math.PI/180,aa=180/Math.PI;function nr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function ep(i,t){return(i%t+t)%t}function jl(i,t,e){return(1-e)*i+e*t}function af(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ih(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function np(i,t){if(t.constructor===Float32Array)return i;let e=ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ip(i,t){if(t.constructor===Float32Array)return i;let e=ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ch=class ch{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ch.prototype.isVector2=!0;var wt=ch,Vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],p=r[o+0],f=r[o+1],d=r[o+2],x=r[o+3];if(h!==x||c!==p||l!==f||u!==d){let m=c*p+l*f+u*d+h*x;m<0&&(p=-p,f=-f,d=-d,x=-x,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,a=Math.sin(a*_)/M,c=c*g+p*a,l=l*g+f*a,u=u*g+d*a,h=h*g+x*a}else{c=c*g+p*a,l=l*g+f*a,u=u*g+d*a,h=h*g+x*a;let _=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=_,l*=_,u*=_,h*=_}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],p=r[o+1],f=r[o+2],d=r[o+3];return t[e]=a*d+u*h+c*f-l*p,t[e+1]=c*d+u*p+l*h-a*f,t[e+2]=l*d+u*f+a*p-c*h,t[e+3]=u*d-a*h-c*p-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),p=c(n/2),f=c(s/2),d=c(r/2);switch(o){case"XYZ":this._x=p*u*h+l*f*d,this._y=l*f*h-p*u*d,this._z=l*u*d+p*f*h,this._w=l*u*h-p*f*d;break;case"YXZ":this._x=p*u*h+l*f*d,this._y=l*f*h-p*u*d,this._z=l*u*d-p*f*h,this._w=l*u*h+p*f*d;break;case"ZXY":this._x=p*u*h-l*f*d,this._y=l*f*h+p*u*d,this._z=l*u*d+p*f*h,this._w=l*u*h-p*f*d;break;case"ZYX":this._x=p*u*h-l*f*d,this._y=l*f*h+p*u*d,this._z=l*u*d-p*f*h,this._w=l*u*h+p*f*d;break;case"YZX":this._x=p*u*h+l*f*d,this._y=l*f*h+p*u*d,this._z=l*u*d-p*f*h,this._w=l*u*h-p*f*d;break;case"XZY":this._x=p*u*h-l*f*d,this._y=l*f*h-p*u*d,this._z=l*u*d+p*f*h,this._w=l*u*h+p*f*d;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],p=n+a+h;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hh=class hh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ql.copy(this).projectOnVector(t),this.sub(Ql)}reflect(t){return this.sub(Ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hh.prototype.isVector3=!0;var B=hh,Ql=new B,qh=new Vn,uh=class uh{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],p=n[2],f=n[5],d=n[8],x=s[0],m=s[3],g=s[6],_=s[1],M=s[4],y=s[7],S=s[2],b=s[5],v=s[8];return r[0]=o*x+a*_+c*S,r[3]=o*m+a*M+c*b,r[6]=o*g+a*y+c*v,r[1]=l*x+u*_+h*S,r[4]=l*m+u*M+h*b,r[7]=l*g+u*y+h*v,r[2]=p*x+f*_+d*S,r[5]=p*m+f*M+d*b,r[8]=p*g+f*y+d*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,p=a*c-u*r,f=l*r-o*c,d=e*h+n*p+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=h*x,t[1]=(s*l-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=p*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tc.makeScale(t,e)),this}rotate(t){return Er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tc.makeRotation(-t)),this}translate(t,e){return Er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};uh.prototype.isMatrix3=!0;var oe=uh,tc=new oe,Yh=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sp(){let i={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===De&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===De&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rr]:{primaries:t,whitePoint:n,transfer:Cr,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:De,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var Me=sp();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bs,la=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bs===void 0&&(bs=Ir("canvas")),bs.width=t.width,bs.height=t.height;let s=bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ir("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rp=0,Hs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=nr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ec(s[o].image)):r.push(ec(s[o]))}else r=ec(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ec(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?la.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var op=0,nc=new B,Tn=class i extends ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ri,s=ri,r=En,o=Ii,a=ti,c=Pn,l=i.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=nr(),this.name="",this.source=new Hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nc).x}get height(){return this.source.getSize(nc).y}get depth(){return this.source.getSize(nc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sa:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sa:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Xc;Tn.DEFAULT_ANISOTROPY=1;var fh=class fh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],p=c[1],f=c[5],d=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(u-p)<.01&&Math.abs(h-x)<.01&&Math.abs(d-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+x)<.1&&Math.abs(d+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,y=(f+1)/2,S=(g+1)/2,b=(u+p)/4,v=(h+x)/4,E=(d+m)/4;return M>y&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=v/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=v/r,s=E/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-d)*(m-d)+(h-x)*(h-x)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(m-d)/_,this.y=(h-x)/_,this.z=(p-u)/_,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fh.prototype.isVector4=!0;var Ge=fh,ca=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends ca{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pr=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ha=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Na=class Na{constructor(t,e,n,s,r,o,a,c,l,u,h,p,f,d,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,p,f,d,x,m)}set(t,e,n,s,r,o,a,c,l,u,h,p,f,d,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=p,g[3]=f,g[7]=d,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Na().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),o=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let p=o*u,f=o*h,d=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+d*l,e[5]=p-x*l,e[9]=-a*c,e[2]=x-p*l,e[6]=d+f*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*u,f=c*h,d=l*u,x=l*h;e[0]=p+x*a,e[4]=d*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-d,e[6]=x+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*u,f=c*h,d=l*u,x=l*h;e[0]=p-x*a,e[4]=-o*h,e[8]=d+f*a,e[1]=f+d*a,e[5]=o*u,e[9]=x-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*u,f=o*h,d=a*u,x=a*h;e[0]=c*u,e[4]=d*l-f,e[8]=p*l+x,e[1]=c*h,e[5]=x*l+p,e[9]=f*l-d,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,f=o*l,d=a*c,x=a*l;e[0]=c*u,e[4]=x-p*h,e[8]=d*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+d,e[10]=p-x*h}else if(t.order==="XZY"){let p=o*c,f=o*l,d=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=p*h+x,e[5]=o*u,e[9]=f*h-d,e[2]=d*h-f,e[6]=a*u,e[10]=x*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ap,t,lp)}lookAt(t,e,n){let s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Bi.crossVectors(n,Nn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Bi.crossVectors(n,Nn)),Bi.normalize(),wo.crossVectors(Nn,Bi),s[0]=Bi.x,s[4]=wo.x,s[8]=Nn.x,s[1]=Bi.y,s[5]=wo.y,s[9]=Nn.y,s[2]=Bi.z,s[6]=wo.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],p=n[9],f=n[13],d=n[2],x=n[6],m=n[10],g=n[14],_=n[3],M=n[7],y=n[11],S=n[15],b=s[0],v=s[4],E=s[8],C=s[12],w=s[1],I=s[5],D=s[9],k=s[13],N=s[2],W=s[6],K=s[10],Y=s[14],ft=s[3],st=s[7],F=s[11],G=s[15];return r[0]=o*b+a*w+c*N+l*ft,r[4]=o*v+a*I+c*W+l*st,r[8]=o*E+a*D+c*K+l*F,r[12]=o*C+a*k+c*Y+l*G,r[1]=u*b+h*w+p*N+f*ft,r[5]=u*v+h*I+p*W+f*st,r[9]=u*E+h*D+p*K+f*F,r[13]=u*C+h*k+p*Y+f*G,r[2]=d*b+x*w+m*N+g*ft,r[6]=d*v+x*I+m*W+g*st,r[10]=d*E+x*D+m*K+g*F,r[14]=d*C+x*k+m*Y+g*G,r[3]=_*b+M*w+y*N+S*ft,r[7]=_*v+M*I+y*W+S*st,r[11]=_*E+M*D+y*K+S*F,r[15]=_*C+M*k+y*Y+S*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],p=t[10],f=t[14],d=t[3],x=t[7],m=t[11],g=t[15],_=c*f-l*p,M=a*f-l*h,y=a*p-c*h,S=o*f-l*u,b=o*p-c*u,v=o*h-a*u;return e*(x*_-m*M+g*y)-n*(d*_-m*S+g*b)+s*(d*M-x*S+g*v)-r*(d*y-x*b+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],u=t[10];return e*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],p=t[10],f=t[11],d=t[12],x=t[13],m=t[14],g=t[15],_=e*a-n*o,M=e*c-s*o,y=e*l-r*o,S=n*c-s*a,b=n*l-r*a,v=s*l-r*c,E=u*x-h*d,C=u*m-p*d,w=u*g-f*d,I=h*m-p*x,D=h*g-f*x,k=p*g-f*m,N=_*k-M*D+y*I+S*w-b*C+v*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/N;return t[0]=(a*k-c*D+l*I)*W,t[1]=(s*D-n*k-r*I)*W,t[2]=(x*v-m*b+g*S)*W,t[3]=(p*b-h*v-f*S)*W,t[4]=(c*w-o*k-l*C)*W,t[5]=(e*k-s*w+r*C)*W,t[6]=(m*y-d*v-g*M)*W,t[7]=(u*v-p*y+f*M)*W,t[8]=(o*D-a*w+l*E)*W,t[9]=(n*w-e*D-r*E)*W,t[10]=(d*b-x*y+g*_)*W,t[11]=(h*y-u*b-f*_)*W,t[12]=(a*C-o*I-c*E)*W,t[13]=(e*I-n*C+s*E)*W,t[14]=(x*M-d*S-m*_)*W,t[15]=(u*S-h*M+p*_)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,p=r*l,f=r*u,d=r*h,x=o*u,m=o*h,g=a*h,_=c*l,M=c*u,y=c*h,S=n.x,b=n.y,v=n.z;return s[0]=(1-(x+g))*S,s[1]=(f+y)*S,s[2]=(d-M)*S,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(p+g))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(d+M)*v,s[9]=(m-_)*v,s[10]=(1-(p+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Es.set(s[0],s[1],s[2]).length(),a=Es.set(s[4],s[5],s[6]).length(),c=Es.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Jn.copy(this);let l=1/o,u=1/a,h=1/c;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,e.setFromRotationMatrix(Jn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Gn,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),d,x;if(c)d=r/(o-r),x=o*r/(o-r);else if(a===Gn)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===zs)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Gn,c=!1){let l=this.elements,u=2/(e-t),h=2/(n-s),p=-(e+t)/(e-t),f=-(n+s)/(n-s),d,x;if(c)d=1/(o-r),x=o/(o-r);else if(a===Gn)d=-2/(o-r),x=-(o+r)/(o-r);else if(a===zs)d=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Na.prototype.isMatrix4=!0;var ge=Na,Es=new B,Jn=new ge,ap=new B(0,0,0),lp=new B(1,1,1),Bi=new B,wo=new B,Nn=new B,Jh=new ge,$h=new Vn,_n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $h.setFromEuler(this),this.setFromQuaternion($h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cp=0,Kh=new B,Ts=new Vn,yi=new ge,Ao=new B,xr=new B,hp=new B,up=new Vn,jh=new B(1,0,0),Qh=new B(0,1,0),tu=new B(0,0,1),eu={type:"added"},fp={type:"removed"},ws={type:"childadded",child:null},ic={type:"childremoved",child:null},yn=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new _n,n=new Vn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new oe}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(jh,t)}rotateY(t){return this.rotateOnAxis(Qh,t)}rotateZ(t){return this.rotateOnAxis(tu,t)}translateOnAxis(t,e){return Kh.copy(t).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jh,t)}translateY(t){return this.translateOnAxis(Qh,t)}translateZ(t){return this.translateOnAxis(tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ao.copy(t):Ao.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(xr,Ao,this.up):yi.lookAt(Ao,xr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(yi),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eu),ws.child=t,this.dispatchEvent(ws),ws.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fp),ic.child=t,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eu),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,up,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),p=o(t.skeletons),f=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yn.DEFAULT_UP=new B(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Re=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},dp={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=u.position.distanceTo(h.position),f=.02,d=.005;l.inputState.pinching&&p>f+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=f-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function sc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=ep(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=sc(o,r,t+1/3),this.g=sc(o,r,t),this.b=sc(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Me.workingToColorSpace(xn.copy(this),t),Math.round(_e(xn.r*255,0,255))*65536+Math.round(_e(xn.g*255,0,255))*256+Math.round(_e(xn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=ln){Me.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Ro);let n=jl(zi.h,Ro.h,e),s=jl(zi.s,Ro.s,e),r=jl(zi.l,Ro.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Jt;Jt.NAMES=lf;var Lr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rs=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$n=new B,vi=new B,rc=new B,Mi=new B,As=new B,Rs=new B,nu=new B,oc=new B,ac=new B,lc=new B,cc=new Ge,hc=new Ge,uc=new Ge,Vi=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),vi.subVectors(n,e),rc.subVectors(t,e);let o=$n.dot($n),a=$n.dot(vi),c=$n.dot(rc),l=vi.dot(vi),u=vi.dot(rc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let p=1/h,f=(l*c-a*u)*p,d=(o*u-a*c)*p;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(o,Mi.y),c.addScaledVector(a,Mi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return cc.setScalar(0),hc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(t,e),hc.fromBufferAttribute(t,n),uc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(cc,r.x),o.addScaledVector(hc,r.y),o.addScaledVector(uc,r.z),o}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),vi.subVectors(t,e),$n.cross(vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),$n.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;As.subVectors(s,n),Rs.subVectors(r,n),oc.subVectors(t,n);let c=As.dot(oc),l=Rs.dot(oc);if(c<=0&&l<=0)return e.copy(n);ac.subVectors(t,s);let u=As.dot(ac),h=Rs.dot(ac);if(u>=0&&h<=u)return e.copy(s);let p=c*h-u*l;if(p<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),e.copy(n).addScaledVector(As,o);lc.subVectors(t,r);let f=As.dot(lc),d=Rs.dot(lc);if(d>=0&&f<=d)return e.copy(r);let x=f*l-c*d;if(x<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(n).addScaledVector(Rs,a);let m=u*d-f*h;if(m<=0&&h-u>=0&&f-d>=0)return nu.subVectors(r,s),a=(h-u)/(h-u+(f-d)),e.copy(s).addScaledVector(nu,a);let g=1/(m+x+p);return o=x*g,a=p*g,e.copy(n).addScaledVector(As,o).addScaledVector(Rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},In=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Co.copy(n.boundingBox)),Co.applyMatrix4(t.matrixWorld),this.union(Co)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),Io.subVectors(this.max,_r),Cs.subVectors(t.a,_r),Is.subVectors(t.b,_r),Ps.subVectors(t.c,_r),ki.subVectors(Is,Cs),Hi.subVectors(Ps,Is),es.subVectors(Cs,Ps);let e=[0,-ki.z,ki.y,0,-Hi.z,Hi.y,0,-es.z,es.y,ki.z,0,-ki.x,Hi.z,0,-Hi.x,es.z,0,-es.x,-ki.y,ki.x,0,-Hi.y,Hi.x,0,-es.y,es.x,0];return!fc(e,Cs,Is,Ps,Io)||(e=[1,0,0,0,1,0,0,0,1],!fc(e,Cs,Is,Ps,Io))?!1:(Po.crossVectors(ki,Hi),e=[Po.x,Po.y,Po.z],fc(e,Cs,Is,Ps,Io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Si=[new B,new B,new B,new B,new B,new B,new B,new B],Kn=new B,Co=new In,Cs=new B,Is=new B,Ps=new B,ki=new B,Hi=new B,es=new B,_r=new B,Io=new B,Po=new B,ns=new B;function fc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ns.fromArray(i,r);let a=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),c=t.dot(ns),l=e.dot(ns),u=n.dot(ns);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var je=new B,Lo=new wt,pp=0,Se=class extends ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ef,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=t!==void 0?ih(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lo.fromBufferAttribute(this,e),Lo.applyMatrix3(t),this.setXY(e,Lo.x,Lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):np(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ip(t,this.array)}};var Nr=class extends Se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Dr=class extends Se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends Se{constructor(t,e,n){super(new Float32Array(t),e,n)}},mp=new In,yr=new B,dc=new B,li=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(dc)),this.expandByPoint(yr.copy(t.center).sub(dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gp=0,Hn=new ge,pc=new yn,Ls=new B,Dn=new In,vr=new In,an=new B,Te=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qd(t)?Dr:Nr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return pc.lookAt(t),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Dn.min,vr.min),Dn.expandByPoint(an),an.addVectors(Dn.max,vr.max),Dn.expandByPoint(an)):(Dn.expandByPoint(vr.min),Dn.expandByPoint(vr.max))}Dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)an.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(an));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)an.fromBufferAttribute(a,l),c&&(Ls.fromBufferAttribute(t,l),an.add(Ls)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Se(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new B,c[C]=new B;let u=new B,h=new B,p=new B,f=new wt,d=new wt,x=new wt,m=new B,g=new B;function _(C,w,I){l[C]=l[w]=l[I]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),p.fromBufferAttribute(n,I),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,w),x.fromBufferAttribute(r,I),h.sub(u),p.sub(u),d.sub(f),x.sub(f);let D=1/(d.x*x.y-x.x*d.y);isFinite(D)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(p,-d.y).multiplyScalar(D),g.copy(p).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(D),a[C].add(m),a[w].add(m),a[I].add(m),c[C].add(g),c[w].add(g),c[I].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,w=M.length;C<w;++C){let I=M[C],D=I.start,k=I.count;for(let N=D,W=D+k;N<W;N+=3)_(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new B,S=new B,b=new B,v=new B;function E(C){b.fromBufferAttribute(s,C),v.copy(b);let w=a[C];y.copy(w),y.sub(b.multiplyScalar(b.dot(w))).normalize(),S.crossVectors(v,w);let D=S.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,D)}for(let C=0,w=n.count;C<w;++C)l[C]&&E(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,u=new B,h=new B;if(t)for(let p=0,f=t.count;p<f;p+=3){let d=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,d),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,p=new l.constructor(c.length*u),f=0,d=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let g=0;g<u;g++)p[d++]=l[f++]}return new Se(p,u,h)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let p=l[u],f=t(p,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,p=l.length;h<p;h++){let f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let p=0,f=h.length;p<f;p++)u.push(h[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mc=new B,xp=new B,_p=new oe,Un=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=mc.subVectors(n,e).cross(xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(mc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_p.getNormalMatrix(t),s=this.coplanarPoint(mc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yp=0,wi=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=Qs,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Bc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$o,this.stencilZFail=$o,this.stencilZPass=$o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var bi=new B,gc=new B,No=new B,Do=new B,Ur=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gc.copy(t).add(e).multiplyScalar(.5),No.copy(e).sub(t).normalize(),Do.copy(this.origin).sub(gc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(No),a=Do.dot(this.direction),c=-Do.dot(No),l=Do.lengthSq(),u=Math.abs(1-o*o),h,p,f,d;if(u>0)if(h=o*c-a,p=o*a-c,d=r*u,h>=0)if(p>=-d)if(p<=d){let x=1/u;h*=x,p*=x,f=h*(h+o*p+2*a)+p*(o*h+p+2*c)+l}else p=r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;else p=-r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;else p<=-d?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+p*(p+2*c)+l):p<=d?(h=0,p=Math.min(Math.max(-r,-c),r),f=p*(p+2*c)+l):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+p*(p+2*c)+l);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(gc).addScaledVector(No,p),f}intersectSphere(t,e){if(t.radius<0)return null;bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-p.z)*h,c=(t.max.z-p.z)*h):(a=(t.max.z-p.z)*h,c=(t.min.z-p.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=t.x-o.x,p=t.y-o.y,f=t.z-o.z,d=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,_=n.y-o.y,M=n.z-o.z,y=Math.abs(c),S=Math.abs(l),b=Math.abs(u),v,E,C,w,I,D,k,N,W,K,Y,ft;if(y>=S&&y>=b?(C=c,D=h,W=d,ft=g,c>=0?(v=l,E=u,w=p,I=f,k=x,N=m,K=_,Y=M):(v=u,E=l,w=f,I=p,k=m,N=x,K=M,Y=_)):S>=b?(C=l,D=p,W=x,ft=_,l>=0?(v=u,E=c,w=f,I=h,k=m,N=d,K=M,Y=g):(v=c,E=u,w=h,I=f,k=d,N=m,K=g,Y=M)):(C=u,D=f,W=m,ft=M,u>=0?(v=c,E=l,w=h,I=p,k=d,N=x,K=g,Y=_):(v=l,E=c,w=p,I=h,k=x,N=d,K=_,Y=g)),C===0)return null;let st=v/C,F=E/C,G=1/C,tt=w-st*D,ct=I-F*D,O=k-st*W,X=N-F*W,nt=K-st*ft,j=Y-F*ft,at=nt*X-j*O,yt=tt*j-ct*nt,Wt=O*ct-X*tt;if(s){if(at<0||yt<0||Wt<0)return null}else if((at<0||yt<0||Wt<0)&&(at>0||yt>0||Wt>0))return null;let St=at+yt+Wt;if(St===0)return null;let te=G*(at*D+yt*W+Wt*ft);return(St>0?te<0:te>0)?null:this.at(te/St,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},On=class extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},iu=new ge,is=new Ur,Uo=new li,su=new B,Fo=new B,Oo=new B,Bo=new B,xc=new B,zo=new B,ru=new B,ko=new B,Nt=class extends yn{constructor(t=new Te,e=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){zo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(xc.fromBufferAttribute(h,t),o?zo.addScaledVector(xc,u):zo.addScaledVector(xc.sub(e),u))}e.add(zo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(Uo.containsPoint(is.origin)===!1&&(is.intersectSphere(Uo,su)===null||is.origin.distanceToSquared(su)>(t.far-t.near)**2))&&(iu.copy(r).invert(),is.copy(t.ray).applyMatrix4(iu),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,x=p.length;d<x;d++){let m=p[d],g=o[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,S=M;y<S;y+=3){let b=a.getX(y),v=a.getX(y+1),E=a.getX(y+2);s=Ho(this,g,t,n,l,u,h,b,v,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=d,g=x;m<g;m+=3){let _=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=Ho(this,o,t,n,l,u,h,_,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let d=0,x=p.length;d<x;d++){let m=p[d],g=o[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,S=M;y<S;y+=3){let b=y,v=y+1,E=y+2;s=Ho(this,g,t,n,l,u,h,b,v,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=d,g=x;m<g;m+=3){let _=m,M=m+1,y=m+2;s=Ho(this,o,t,n,l,u,h,_,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function vp(i,t,e,n,s,r,o,a){let c;if(t.side===An?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ui,a),c===null)return null;ko.copy(a),ko.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ko);return l<e.near||l>e.far?null:{distance:l,point:ko.clone(),object:i}}function Ho(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Fo),i.getVertexPosition(c,Oo),i.getVertexPosition(l,Bo);let u=vp(i,t,e,n,Fo,Oo,Bo,ru);if(u){let h=new B;Vi.getBarycoord(ru,Fo,Oo,Bo,h),s&&(u.uv=Vi.getInterpolatedAttribute(s,a,c,l,h,new wt)),r&&(u.uv1=Vi.getInterpolatedAttribute(r,a,c,l,h,new wt)),o&&(u.normal=Vi.getInterpolatedAttribute(o,a,c,l,h,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new B,materialIndex:0};Vi.getNormal(Fo,Oo,Bo,p.normal),u.face=p,u.barycoord=h}return u}var Fr=class extends Tn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=cn,u=cn,h,p){super(null,o,a,c,l,u,s,r,h,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ws=class extends Se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new ge,ou=new ge,Go=[],au=new In,Mp=new ge,Mr=new Nt,Sr=new li,Wi=class extends Nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new In),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),au.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(au)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Sr.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),t.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),ou.multiplyMatrices(n,Ns),Mr.matrixWorld=ou,Mr.raycast(t,Go);for(let o=0,a=Go.length;o<a;o++){let c=Go[o];c.instanceId=r,c.object=this,e.push(c)}Go.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(s*this.count),s,this.count,Ga,Xn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ss=new li,Sp=new wt(.5,.5),Vo=new B,Xi=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,o=new Un){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],p=r[6],f=r[7],d=r[8],x=r[9],m=r[10],g=r[11],_=r[12],M=r[13],y=r[14],S=r[15];if(s[0].setComponents(l-o,f-u,g-d,S-_).normalize(),s[1].setComponents(l+o,f+u,g+d,S+_).normalize(),s[2].setComponents(l+a,f+h,g+x,S+M).normalize(),s[3].setComponents(l-a,f-h,g-x,S-M).normalize(),n)s[4].setComponents(c,p,m,y).normalize(),s[5].setComponents(l-c,f-p,g-m,S-y).normalize();else if(s[4].setComponents(l-c,f-p,g-m,S-y).normalize(),e===Gn)s[5].setComponents(l+c,f+p,g+m,S+y).normalize();else if(e===zs)s[5].setComponents(c,p,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){ss.center.set(0,0,0);let e=Sp.distanceTo(t.center);return ss.radius=.7071067811865476+e,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Vo.x=s.normal.x>0?t.max.x:t.min.x,Vo.y=s.normal.y>0?t.max.y:t.min.y,Vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lu=new ge,ua=class i{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];lu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xi),n[s].setFromProjectionMatrix(lu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Xi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Or=class extends Tn{constructor(t=[],e=us,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ci=class extends Tn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends Tn{constructor(t,e,n=jn,s,r,o,a=cn,c=cn,l,u=Ti,h=1){if(u!==Ti&&u!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:h};super(p,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Br=class extends Ai{constructor(t,e=jn,n=us,s,r,o=cn,a=cn,c,l=Ti){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},zr=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},en=class i extends Te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],p=0,f=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(h,2));function d(x,m,g,_,M,y,S,b,v,E,C){let w=y/v,I=S/E,D=y/2,k=S/2,N=b/2,W=v+1,K=E+1,Y=0,ft=0,st=new B;for(let F=0;F<K;F++){let G=F*I-k;for(let tt=0;tt<W;tt++){let ct=tt*w-D;st[x]=ct*_,st[m]=G*M,st[g]=N,l.push(st.x,st.y,st.z),st[x]=0,st[m]=0,st[g]=b>0?1:-1,u.push(st.x,st.y,st.z),h.push(tt/v),h.push(1-F/E),Y+=1}}for(let F=0;F<E;F++)for(let G=0;G<v;G++){let tt=p+G+W*F,ct=p+G+W*(F+1),O=p+(G+1)+W*(F+1),X=p+(G+1)+W*F;c.push(tt,ct,X),c.push(ct,O,X),ft+=6}a.addGroup(f,ft,C),f+=ft,p+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ri=class i extends Te{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,p=e,f=2*h+p,d=n*2+r,x=s+1,m=new B,g=new B;for(let _=0;_<=d;_++){let M=0,y=0,S=0,b=0;if(_<=n){let C=_/n,w=C*Math.PI/2;y=-u-t*Math.cos(w),S=t*Math.sin(w),b=-t*Math.cos(w),M=C*h}else if(_<=n+r){let C=(_-n)/r;y=-u+C*e,S=t,b=0,M=h+C*p}else{let C=(_-n-r)/n,w=C*Math.PI/2;y=u+t*Math.sin(w),S=t*Math.cos(w),b=t*Math.sin(w),M=h+p+C*h}let v=Math.max(0,Math.min(1,M/f)),E=0;_===0?E=.5/s:_===d&&(E=-.5/s);for(let C=0;C<=s;C++){let w=C/s,I=w*Math.PI*2,D=Math.sin(I),k=Math.cos(I);g.x=-S*k,g.y=y,g.z=S*D,a.push(g.x,g.y,g.z),m.set(-S*k,b,S*D),m.normalize(),c.push(m.x,m.y,m.z),l.push(w+E,v)}if(_>0){let C=(_-1)*x;for(let w=0;w<s;w++){let I=C+w,D=C+w+1,k=_*x+w,N=_*x+w+1;o.push(I,D,k),o.push(D,N,k)}}}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Xs=class i extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new B,u=new wt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,p=3;h<=e;h++,p+=3){let f=n+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[p]/t+1)/2,u.y=(o[p+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},be=class i extends Te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],p=[],f=[],d=0,x=[],m=n/2,g=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(p,3)),this.setAttribute("uv",new ee(f,2));function _(){let y=new B,S=new B,b=0,v=(e-t)/n;for(let E=0;E<=r;E++){let C=[],w=E/r,I=w*(e-t)+t;for(let D=0;D<=s;D++){let k=D/s,N=k*c+a,W=Math.sin(N),K=Math.cos(N);S.x=I*W,S.y=-w*n+m,S.z=I*K,h.push(S.x,S.y,S.z),y.set(W,v,K).normalize(),p.push(y.x,y.y,y.z),f.push(k,1-w),C.push(d++)}x.push(C)}for(let E=0;E<s;E++)for(let C=0;C<r;C++){let w=x[C][E],I=x[C+1][E],D=x[C+1][E+1],k=x[C][E+1];(t>0||C!==0)&&(u.push(w,I,k),b+=3),(e>0||C!==r-1)&&(u.push(I,D,k),b+=3)}l.addGroup(g,b,0),g+=b}function M(y){let S=d,b=new wt,v=new B,E=0,C=y===!0?t:e,w=y===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,m*w,0),p.push(0,w,0),f.push(.5,.5),d++;let I=d;for(let D=0;D<=s;D++){let N=D/s*c+a,W=Math.cos(N),K=Math.sin(N);v.x=C*K,v.y=m*w,v.z=C*W,h.push(v.x,v.y,v.z),p.push(0,w,0),b.x=W*.5+.5,b.y=K*.5*w+.5,f.push(b.x,b.y),d++}for(let D=0;D<s;D++){let k=S+D,N=I+D;y===!0?u.push(N,N+1,k):u.push(N+1,N,k),E+=3}l.addGroup(g,E,y===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wn=class i extends be{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fa=class i extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new B,y=new B,S=new B;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],y),f(e[b+2],S),c(M,y,S,_)}function c(_,M,y,S){let b=S+1,v=[];for(let E=0;E<=b;E++){v[E]=[];let C=_.clone().lerp(y,E/b),w=M.clone().lerp(y,E/b),I=b-E;for(let D=0;D<=I;D++)D===0&&E===b?v[E][D]=C:v[E][D]=C.clone().lerp(w,D/I)}for(let E=0;E<b;E++)for(let C=0;C<2*(b-E)-1;C++){let w=Math.floor(C/2);C%2===0?(p(v[E][w+1]),p(v[E+1][w]),p(v[E][w])):(p(v[E][w+1]),p(v[E+1][w+1]),p(v[E+1][w]))}}function l(_){let M=new B;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let _=new B;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=m(_)/2/Math.PI+.5,S=g(_)/Math.PI+.5;o.push(y,1-S)}d(),h()}function h(){for(let _=0;_<o.length;_+=6){let M=o[_+0],y=o[_+2],S=o[_+4],b=Math.max(M,y,S),v=Math.min(M,y,S);b>.9&&v<.1&&(M<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function f(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function d(){let _=new B,M=new B,y=new B,S=new B,b=new wt,v=new wt,E=new wt;for(let C=0,w=0;C<r.length;C+=9,w+=6){_.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),b.set(o[w+0],o[w+1]),v.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),S.copy(_).add(M).add(y).divideScalar(3);let I=m(S);x(b,w+0,_,I),x(v,w+2,M,I),x(E,w+4,y,I)}}function x(_,M,y,S){S<0&&_.x===1&&(o[M]=_.x-1),y.x===0&&y.z===0&&(o[M]=S/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],p=n[s+1]-u,f=(o-u)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new wt:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],o=[],a=new B,c=new ge;for(let f=0;f<=t;f++){let d=f/t;s[f]=this.getTangentAt(d,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(_e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,d))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(_e(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let d=1;d<=t;d++)r[d].applyMatrix4(c.makeRotationAxis(s[d],f*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},qs=class extends Bn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new wt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*u-f*h+this.aX,l=p*h+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},da=class extends qs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let p=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;p*=u,f*=u,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var cu=new B,hu=new B,_c=new sh,yc=new sh,vc=new sh,qi=class extends Bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(hu.subVectors(s[0],s[1]).add(s[0]),l=hu);let h=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(cu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=cu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(u),f);x<1e-4&&(x=1),d<1e-4&&(d=x),m<1e-4&&(m=x),_c.initNonuniformCatmullRom(l.x,h.x,p.x,u.x,d,x,m),yc.initNonuniformCatmullRom(l.y,h.y,p.y,u.y,d,x,m),vc.initNonuniformCatmullRom(l.z,h.z,p.z,u.z,d,x,m)}else this.curveType==="catmullrom"&&(_c.initCatmullRom(l.x,h.x,p.x,u.x,this.tension),yc.initCatmullRom(l.y,h.y,p.y,u.y,this.tension),vc.initCatmullRom(l.z,h.z,p.z,u.z,this.tension));return n.set(_c.calc(c),yc.calc(c),vc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function uu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function bp(i,t){let e=1-i;return e*e*t}function Ep(i,t){return 2*(1-i)*i*t}function Tp(i,t){return i*i*t}function Tr(i,t,e,n){return bp(i,t)+Ep(i,e)+Tp(i,n)}function wp(i,t){let e=1-i;return e*e*e*t}function Ap(i,t){let e=1-i;return 3*e*e*i*t}function Rp(i,t){return 3*(1-i)*i*i*t}function Cp(i,t){return i*i*i*t}function wr(i,t,e,n,s){return wp(i,t)+Ap(i,e)+Rp(i,n)+Cp(i,s)}var kr=class extends Bn{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wr(t,s.x,r.x,o.x,a.x),wr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pa=class extends Bn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wr(t,s.x,r.x,o.x,a.x),wr(t,s.y,r.y,o.y,a.y),wr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hr=class extends Bn{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends Bn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends Bn{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Tr(t,s.x,r.x,o.x),Tr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vr=class extends Bn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Tr(t,s.x,r.x,o.x),Tr(t,s.y,r.y,o.y),Tr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(uu(a,c.x,l.x,u.x,h.x),uu(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},ga=Object.freeze({__proto__:null,ArcCurve:da,CatmullRomCurve3:qi,CubicBezierCurve:kr,CubicBezierCurve3:pa,EllipseCurve:qs,LineCurve:Hr,LineCurve3:ma,QuadraticBezierCurve:Gr,QuadraticBezierCurve3:Vr,SplineCurve:Wr}),xa=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ga[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ga[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ci=class extends xa{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Hr(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Gr(this.currentPoint.clone(),new wt(t,e),new wt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new kr(this.currentPoint.clone(),new wt(t,e),new wt(n,s),new wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Wr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new qs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ze=class extends Ci{constructor(t){super(t),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ci().fromJSON(s))}return this}};function Ip(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=cf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Up(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let u=a,h=c;for(let p=e;p<s;p+=e){let f=i[p],d=i[p+1];f<a&&(a=f),d<c&&(c=d),f>u&&(u=f),d>h&&(h=d)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Xr(r,o,e,a,c,l,0),o}function cf(i,t,e,n,s){let r;if(s===qp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=fu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=fu(o/n|0,i[o],i[o+1],r);return r&&Ys(r,r.next)&&(Yr(r),r=r.next),r}function os(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ys(e,e.next)||Xe(e.prev,e,e.next)===0)){if(Yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&kp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Lp(i,n,s,r):Pp(i)){t.push(c.i,i.i,l.i),Yr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Np(os(i),t),Xr(i,t,e,n,s,r,2)):o===2&&Dp(i,t,e,n,s,r):Xr(os(i),t,e,n,s,r,1);break}}}function Pp(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),p=Math.max(s,r,o),f=Math.max(a,c,l),d=n.next;for(;d!==t;){if(d.x>=u&&d.x<=p&&d.y>=h&&d.y<=f&&br(s,a,r,c,o,l,d.x,d.y)&&Xe(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Lp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Xe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,p=o.y,f=Math.min(a,c,l),d=Math.min(u,h,p),x=Math.max(a,c,l),m=Math.max(u,h,p),g=wc(f,d,t,e,n),_=wc(x,m,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=_;){if(M.x>=f&&M.x<=x&&M.y>=d&&M.y<=m&&M!==s&&M!==o&&br(a,u,c,h,l,p,M.x,M.y)&&Xe(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=x&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&br(a,u,c,h,l,p,y.x,y.y)&&Xe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=d&&M.y<=m&&M!==s&&M!==o&&br(a,u,c,h,l,p,M.x,M.y)&&Xe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&br(a,u,c,h,l,p,y.x,y.y)&&Xe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Np(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ys(n,s)&&uf(n,e,e.next,s)&&qr(n,s)&&qr(s,n)&&(t.push(n.i,e.i,s.i),Yr(e),Yr(e.next),e=i=s),e=e.next}while(e!==i);return os(e)}function Dp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vp(o,a)){let c=ff(o,a);o=os(o,o.next),c=os(c,c.next),Xr(o,t,e,n,s,r,0),Xr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Up(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=cf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Gp(l))}s.sort(Fp);for(let r=0;r<s.length;r++)e=Op(s[r],e);return e}function Fp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Op(i,t){let e=Bp(i,t);if(!e)return t;let n=ff(e,i);return os(n,n.next),os(e,e.next)}function Bp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ys(i,e))return e;do{if(Ys(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&hf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);qr(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&zp(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function zp(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function kp(i,t,e,n){let s=i;do s.z===0&&(s.z=wc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hp(s)}function Hp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function wc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Gp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function hf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function br(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&hf(i,t,e,n,s,r,o,a)}function Vp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Wp(i,t)&&(qr(i,t)&&qr(t,i)&&Xp(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||Ys(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ys(i,t){return i.x===t.x&&i.y===t.y}function uf(i,t,e,n){let s=Xo(Xe(i,t,e)),r=Xo(Xe(i,t,n)),o=Xo(Xe(e,n,i)),a=Xo(Xe(e,n,t));return!!(s!==r&&o!==a||s===0&&Wo(i,e,t)||r===0&&Wo(i,n,t)||o===0&&Wo(e,i,n)||a===0&&Wo(e,t,n))}function Wo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Xo(i){return i>0?1:i<0?-1:0}function Wp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&uf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qr(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function Xp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ff(i,t){let e=Ac(i.i,i.x,i.y),n=Ac(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function fu(i,t,e,n){let s=Ac(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ac(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Rc=class{static triangulate(t,e,n=2){return Ip(t,e,n)}},oi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];du(t),pu(n,t);let o=t.length;e.forEach(du);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,pu(n,e[c]);let a=Rc.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function du(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function pu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var dn=class i extends Te{constructor(t=new Ze([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Yp,M,y=!1,S,b,v,E;if(g){M=g.getSpacedPoints(u),y=!0,p=!1;let ht=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(u,ht),b=new B,v=new B,E=new B}p||(m=0,f=0,d=0,x=0);let C=a.extractPoints(l),w=C.shape,I=C.holes;if(!oi.isClockWise(w)){w=w.reverse();for(let ht=0,Et=I.length;ht<Et;ht++){let xt=I[ht];oi.isClockWise(xt)&&(I[ht]=xt.reverse())}}function k(ht){let xt=10000000000000001e-36,Bt=ht[0];for(let Tt=1;Tt<=ht.length;Tt++){let $t=Tt%ht.length,Gt=ht[$t],le=Gt.x-Bt.x,de=Gt.y-Bt.y,ye=le*le+de*de,V=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(Bt.x),Math.abs(Bt.y)),qe=xt*V*V;if(ye<=qe){ht.splice($t,1),Tt--;continue}Bt=Gt}}k(w),I.forEach(k);let N=I.length,W=w;for(let ht=0;ht<N;ht++){let Et=I[ht];w=w.concat(Et)}function K(ht,Et,xt){return Et||se("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(Et,xt)}let Y=w.length;function ft(ht,Et,xt){let Bt,Tt,$t,Gt=ht.x-Et.x,le=ht.y-Et.y,de=xt.x-ht.x,ye=xt.y-ht.y,V=Gt*Gt+le*le,qe=Gt*ye-le*de;if(Math.abs(qe)>Number.EPSILON){let ue=Math.sqrt(V),Le=Math.sqrt(de*de+ye*ye),At=Et.x-le/ue,ke=Et.y+Gt/ue,Zt=xt.x-ye/Le,ne=xt.y+de/Le,U=((Zt-At)*ye-(ne-ke)*de)/(Gt*ye-le*de);Bt=At+Gt*U-ht.x,Tt=ke+le*U-ht.y;let A=Bt*Bt+Tt*Tt;if(A<=2)return new wt(Bt,Tt);$t=Math.sqrt(A/2)}else{let ue=!1;Gt>Number.EPSILON?de>Number.EPSILON&&(ue=!0):Gt<-Number.EPSILON?de<-Number.EPSILON&&(ue=!0):Math.sign(le)===Math.sign(ye)&&(ue=!0),ue?(Bt=-le,Tt=Gt,$t=Math.sqrt(V)):(Bt=Gt,Tt=le,$t=Math.sqrt(V/2))}return new wt(Bt/$t,Tt/$t)}let st=[];for(let ht=0,Et=W.length,xt=Et-1,Bt=ht+1;ht<Et;ht++,xt++,Bt++)xt===Et&&(xt=0),Bt===Et&&(Bt=0),st[ht]=ft(W[ht],W[xt],W[Bt]);let F=[],G,tt=st.concat();for(let ht=0,Et=N;ht<Et;ht++){let xt=I[ht];G=[];for(let Bt=0,Tt=xt.length,$t=Tt-1,Gt=Bt+1;Bt<Tt;Bt++,$t++,Gt++)$t===Tt&&($t=0),Gt===Tt&&(Gt=0),G[Bt]=ft(xt[Bt],xt[$t],xt[Gt]);F.push(G),tt=tt.concat(G)}let ct;if(m===0)ct=oi.triangulateShape(W,I);else{let ht=[],Et=[];for(let xt=0;xt<m;xt++){let Bt=xt/m,Tt=f*Math.cos(Bt*Math.PI/2),$t=d*Math.sin(Bt*Math.PI/2)+x;for(let Gt=0,le=W.length;Gt<le;Gt++){let de=K(W[Gt],st[Gt],$t);yt(de.x,de.y,-Tt),Bt===0&&ht.push(de)}for(let Gt=0,le=N;Gt<le;Gt++){let de=I[Gt];G=F[Gt];let ye=[];for(let V=0,qe=de.length;V<qe;V++){let ue=K(de[V],G[V],$t);yt(ue.x,ue.y,-Tt),Bt===0&&ye.push(ue)}Bt===0&&Et.push(ye)}}ct=oi.triangulateShape(ht,Et)}let O=ct.length,X=d+x;for(let ht=0;ht<Y;ht++){let Et=p?K(w[ht],tt[ht],X):w[ht];y?(v.copy(S.normals[0]).multiplyScalar(Et.x),b.copy(S.binormals[0]).multiplyScalar(Et.y),E.copy(M[0]).add(v).add(b),yt(E.x,E.y,E.z)):yt(Et.x,Et.y,0)}for(let ht=1;ht<=u;ht++)for(let Et=0;Et<Y;Et++){let xt=p?K(w[Et],tt[Et],X):w[Et];y?(v.copy(S.normals[ht]).multiplyScalar(xt.x),b.copy(S.binormals[ht]).multiplyScalar(xt.y),E.copy(M[ht]).add(v).add(b),yt(E.x,E.y,E.z)):yt(xt.x,xt.y,h/u*ht)}for(let ht=m-1;ht>=0;ht--){let Et=ht/m,xt=f*Math.cos(Et*Math.PI/2),Bt=d*Math.sin(Et*Math.PI/2)+x;for(let Tt=0,$t=W.length;Tt<$t;Tt++){let Gt=K(W[Tt],st[Tt],Bt);yt(Gt.x,Gt.y,h+xt)}for(let Tt=0,$t=I.length;Tt<$t;Tt++){let Gt=I[Tt];G=F[Tt];for(let le=0,de=Gt.length;le<de;le++){let ye=K(Gt[le],G[le],Bt);y?yt(ye.x,ye.y+M[u-1].y,M[u-1].x+xt):yt(ye.x,ye.y,h+xt)}}}nt(),j();function nt(){let ht=s.length/3;if(p){let Et=0,xt=Y*Et;for(let Bt=0;Bt<O;Bt++){let Tt=ct[Bt];Wt(Tt[2]+xt,Tt[1]+xt,Tt[0]+xt)}Et=u+m*2,xt=Y*Et;for(let Bt=0;Bt<O;Bt++){let Tt=ct[Bt];Wt(Tt[0]+xt,Tt[1]+xt,Tt[2]+xt)}}else{for(let Et=0;Et<O;Et++){let xt=ct[Et];Wt(xt[2],xt[1],xt[0])}for(let Et=0;Et<O;Et++){let xt=ct[Et];Wt(xt[0]+Y*u,xt[1]+Y*u,xt[2]+Y*u)}}n.addGroup(ht,s.length/3-ht,0)}function j(){let ht=s.length/3,Et=0;at(W,Et),Et+=W.length;for(let xt=0,Bt=I.length;xt<Bt;xt++){let Tt=I[xt];at(Tt,Et),Et+=Tt.length}n.addGroup(ht,s.length/3-ht,1)}function at(ht,Et){let xt=ht.length;for(;--xt>=0;){let Bt=xt,Tt=xt-1;Tt<0&&(Tt=ht.length-1);for(let $t=0,Gt=u+m*2;$t<Gt;$t++){let le=Y*$t,de=Y*($t+1),ye=Et+Bt+le,V=Et+Tt+le,qe=Et+Tt+de,ue=Et+Bt+de;St(ye,V,qe,ue)}}}function yt(ht,Et,xt){c.push(ht),c.push(Et),c.push(xt)}function Wt(ht,Et,xt){te(ht),te(Et),te(xt);let Bt=s.length/3,Tt=_.generateTopUV(n,s,Bt-3,Bt-2,Bt-1);jt(Tt[0]),jt(Tt[1]),jt(Tt[2])}function St(ht,Et,xt,Bt){te(ht),te(Et),te(Bt),te(Et),te(xt),te(Bt);let Tt=s.length/3,$t=_.generateSideWallUV(n,s,Tt-6,Tt-3,Tt-2,Tt-1);jt($t[0]),jt($t[1]),jt($t[3]),jt($t[1]),jt($t[2]),jt($t[3])}function te(ht){s.push(c[ht*3+0]),s.push(c[ht*3+1]),s.push(c[ht*3+2])}function jt(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Zp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ga[s.type]().fromJSON(s)),new i(n,t.options)}},Yp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new wt(r,o),new wt(a,c),new wt(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],p=t[s*3],f=t[s*3+1],d=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new wt(o,1-c),new wt(l,1-h),new wt(p,1-d),new wt(x,1-g)]:[new wt(a,1-c),new wt(u,1-h),new wt(f,1-d),new wt(m,1-g)]}};function Zp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var wn=class i extends fa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var zn=class i extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,p=e/c,f=[],d=[],x=[],m=[];for(let g=0;g<u;g++){let _=g*p-o;for(let M=0;M<l;M++){let y=M*h-r;d.push(y,-_,0),x.push(0,0,1),m.push(M/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){let M=_+l*g,y=_+l*(g+1),S=_+1+l*(g+1),b=_+1+l*g;f.push(M,y,b),f.push(y,S,b)}this.setIndex(f),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Zs=class i extends Te{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=t,p=(e-t)/s,f=new B,d=new wt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=h*Math.cos(g),f.y=h*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),d.x=(f.x/e+1)/2,d.y=(f.y/e+1)/2,u.push(d.x,d.y)}h+=p}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let _=g+m,M=_,y=_+n+1,S=_+n+2,b=_+1;a.push(M,y,b),a.push(y,S,b)}}this.setIndex(a),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Js=class i extends Te{constructor(t=new Ze([new wt(0,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(o,2));function l(u){let h=s.length/3,p=u.extractPoints(e),f=p.shape,d=p.holes;oi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=d.length;m<g;m++){let _=d[m];oi.isClockWise(_)===!0&&(d[m]=_.reverse())}let x=oi.triangulateShape(f,d);for(let m=0,g=d.length;m<g;m++){let _=d[m];f=f.concat(_)}for(let m=0,g=f.length;m<g;m++){let _=f[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=x.length;m<g;m++){let _=x[m],M=_[0]+h,y=_[1]+h,S=_[2]+h;n.push(M,y,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Jp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Jp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var $e=class i extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new B,p=new B,f=[],d=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],M=g/n,y=o+M*a,S=t*Math.cos(y),b=Math.sqrt(t*t-S*S),v=0;g===0&&o===0?v=.5/e:g===n&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let C=E/e,w=s+C*r;h.x=-b*Math.cos(w),h.y=S,h.z=b*Math.sin(w),d.push(h.x,h.y,h.z),p.copy(h).normalize(),x.push(p.x,p.y,p.z),m.push(C+v,1-M),_.push(l++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let M=u[g][_+1],y=u[g][_],S=u[g+1][_],b=u[g+1][_+1];(g!==0||o>0)&&f.push(M,y,b),(g!==n-1||c<Math.PI)&&f.push(y,S,b)}this.setIndex(f),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $s=class i extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],p=new B,f=new B,d=new B;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let _=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),p.x=t*Math.cos(_),p.y=t*Math.sin(_),d.subVectors(f,p).normalize(),u.push(d.x,d.y,d.z),h.push(g/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,y=(s+1)*x+m;c.push(g,_,y),c.push(_,M,y)}this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Zr=class i extends Te{constructor(t=new Vr(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,c=new B,l=new wt,u=new B,h=[],p=[],f=[],d=[];x(),this.setIndex(d),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(p,3)),this.setAttribute("uv",new ee(f,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),_(),g()}function m(M){u=t.getPointAt(M/e,u);let y=o.normals[M],S=o.binormals[M];for(let b=0;b<=s;b++){let v=b/s*Math.PI*2,E=Math.sin(v),C=-Math.cos(v);c.x=C*y.x+E*S.x,c.y=C*y.y+E*S.y,c.z=C*y.z+E*S.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){let S=(s+1)*(M-1)+(y-1),b=(s+1)*M+(y-1),v=(s+1)*M+y,E=(s+1)*(M-1)+y;d.push(S,b,E),d.push(b,v,E)}}function _(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)l.x=M/e,l.y=y/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ga[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(mu(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(mu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=ds(i[e]);for(let s in n)t[s]=n[s]}return t}function mu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $p(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var df={clone:ds,merge:vn},Kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kp,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=$p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_a=class extends hi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},we=class extends wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ho,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Jr=class extends wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ho,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Ua,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ya=class extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},va=class extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ds(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function qo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Yi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ma=class extends Yi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bc,endingEnd:bc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ec:r=t,a=2*e-n;break;case Tc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ec:o=t,c=2*n-e;break;case Tc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,f=this._weightNext,d=(n-e)/(s-e),x=d*d,m=x*d,g=-p*m+2*p*x-p*d,_=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*d+1,M=(-1-f)*m+(1.5+f)*x+.5*d,y=f*m-f*x;for(let S=0;S!==a;++S)r[S]=g*o[u+S]+_*o[l+S]+M*o[c+S]+y*o[h+S];return r}},Sa=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let p=0;p!==a;++p)r[p]=o[l+p]*h+o[c+p]*u;return r}},ba=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ea=class extends Yi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let d=(n-e)/(s-e),x=1-d;for(let m=0;m!==a;++m)r[m]=o[l+m]*x+o[c+m]*d;return r}let p=a*2,f=t-1;for(let d=0;d!==a;++d){let x=o[l+d],m=o[c+d],g=f*p+d*2,_=h[g],M=h[g+1],y=t*p+d*2,S=u[y],b=u[y+1],v=t0(n,e,_,S,s);r[d]=pf(v,x,M,b,m)}return r}};function pf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Qp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function t0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=pf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Qp(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ds(e,this.TimeBufferType),this.values=Ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ds(t.times,Array),values:Ds(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),qo(t.settings)&&(n.settings={inTangents:Ds(t.settings.inTangents,Array),outTangents:Ds(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ea(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ar:e=this.InterpolantFactoryMethodDiscrete;break;case oa:e=this.InterpolantFactoryMethodLinear;break;case Jo:e=this.InterpolantFactoryMethodSmooth;break;case Sc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return oa;case this.InterpolantFactoryMethodSmooth:return Jo;case this.InterpolantFactoryMethodBezier:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;qo(this.settings)&&(gu(this.settings.inTangents,t),gu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;qo(this.settings)&&(xu(this.settings.inTangents,t),xu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){se("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){se("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&tp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){se("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,p=h-n,f=h+n;for(let d=0;d!==n;++d){let x=e[h+d];if(x!==e[p+d]||x!==e[f+d]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,qo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function xu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=oa;var Zi=class extends kn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Ar;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};Ta.prototype.ValueTypeName="color";var wa=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};wa.prototype.ValueTypeName="number";var Aa=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Vn.slerpFlat(r,0,o,l-a,o,l,c);return r}},$r=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends kn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ar;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};Ra.prototype.ValueTypeName="vector";var Ca=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=l.length;h<p;h+=2){let f=l[h],d=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mf=new Ca,Ia=class{constructor(t){this.manager=t!==void 0?t:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends yn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},as=class extends Kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mc=new ge,_u=new B,yu=new B,Pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;_u.setFromMatrixPosition(t.matrixWorld),e.position.copy(_u),yu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Mc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===zs||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Yo=new B,Zo=new Vn,si=new B,jr=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yo,Zo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Zo,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Yo,Zo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Zo,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gi=new B,vu=new wt,Mu=new wt,fn=class extends jr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=aa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Kl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return aa*2*Math.atan(Math.tan(Kl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,vu,Mu),e.subVectors(Mu,vu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Kl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Qr=class extends jr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Cc=class extends Pa{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$i=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Cc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Us=-90,Fs=1,Ks=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Us,Fs,t,e);s.layers=this.layers,this.add(s);let r=new fn(Us,Fs,t,e);r.layers=this.layers,this.add(r);let o=new fn(Us,Fs,t,e);o.layers=this.layers,this.add(o);let a=new fn(Us,Fs,t,e);a.layers=this.layers,this.add(a);let c=new fn(Us,Fs,t,e);c.layers=this.layers,this.add(c);let l=new fn(Us,Fs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,p,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},La=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var oh="\\[\\]\\.:\\/",e0=new RegExp("["+oh+"]","g"),ah="[^"+oh+"]",n0="[^"+oh.replace("\\.","")+"]",i0=/((?:WC+[\/:])*)/.source.replace("WC",ah),s0=/(WCOD+)?/.source.replace("WCOD",n0),r0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah),o0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah),a0=new RegExp("^"+i0+s0+r0+o0+"$"),l0=["material","materials","bones","map"],Ic=class{constructor(t,e,n){let s=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(e0,"")}static parseTrackName(t){let e=a0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);l0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;se("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=Ic;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nv=new Float32Array(1);var Su=new ge,to=class{constructor(t,e,n=0,s=1/0){this.ray=new Ur(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Su.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Su),this}intersectObject(t,e=!0,n=[]){return Pc(t,this,n,e),n.sort(bu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Pc(t[s],this,n,e);return n.sort(bu),n}};function bu(i,t){return i.distance-t.distance}function Pc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Pc(r[o],t,e,!0)}}var eo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ie("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var dh=class dh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};dh.prototype.isMatrix2=!0;var Lc=dh;function lh(i,t,e,n){let s=c0(n);switch(e){case $c:return i*t;case Ga:return i*t/s.components*s.byteLength;case Va:return i*t/s.components*s.byteLength;case Ki:return i*t*2/s.components*s.byteLength;case Wa:return i*t*2/s.components*s.byteLength;case Kc:return i*t*3/s.components*s.byteLength;case ti:return i*t*4/s.components*s.byteLength;case Xa:return i*t*4/s.components*s.byteLength;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oo:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:case Ja:return Math.max(i,16)*Math.max(t,8)/4;case qa:case Za:return Math.max(i,8)*Math.max(t,8)/2;case $a:case Ka:case Qa:case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ja:case lo:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case gl:case xl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yl:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case co:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function c0(i){switch(i){case Pn:case qc:return{byteLength:1,components:1};case er:case Yc:case Qn:return{byteLength:2,components:1};case ka:case Ha:return{byteLength:2,components:4};case jn:case za:case Xn:return{byteLength:4,components:1};case Zc:case Jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Of(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function x0(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,d)=>f.start-d.start);let p=0;for(let f=1;f<h.length;f++){let d=h[p],x=h[f];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++p,h[p]=x)}h.length=p+1;for(let f=0,d=h.length;f<d;f++){let x=h[f];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var _0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,v0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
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
#endif`,T0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w0=`#ifdef USE_BATCHING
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
#endif`,A0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,L0=`#ifdef USE_BUMPMAP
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,H0=`#define PI 3.141592653589793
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
} // validated`,G0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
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
#endif`,mm=`uniform sampler2D dfgLUT;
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
}`,gm=`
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`#ifdef USE_MORPHTARGETS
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
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$m=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ng=`float getShadowMask() {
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
}`,ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_g=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform float backgroundBlurriness;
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`#include <common>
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
}`,Eg=`#if DEPTH_PACKING == 3200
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
}`,Tg=`#define DISTANCE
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
}`,wg=`#define DISTANCE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`uniform float scale;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Ng=`#define LAMBERT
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
}`,Dg=`#define LAMBERT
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
}`,Ug=`#define MATCAP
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
}`,Fg=`#define MATCAP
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
}`,Og=`#define NORMAL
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
}`,Bg=`#define NORMAL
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
}`,zg=`#define PHONG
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
}`,kg=`#define PHONG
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
}`,Hg=`#define STANDARD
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
}`,Gg=`#define STANDARD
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
}`,Vg=`#define TOON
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
}`,Wg=`#define TOON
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
}`,Xg=`uniform float size;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,Zg=`uniform vec3 color;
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
}`,Jg=`uniform float rotation;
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
}`,$g=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:_0,alphahash_pars_fragment:y0,alphamap_fragment:v0,alphamap_pars_fragment:M0,alphatest_fragment:S0,alphatest_pars_fragment:b0,aomap_fragment:E0,aomap_pars_fragment:T0,batching_pars_vertex:w0,batching_vertex:A0,begin_vertex:R0,beginnormal_vertex:C0,bsdfs:I0,iridescence_fragment:P0,bumpmap_pars_fragment:L0,clipping_planes_fragment:N0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:U0,clipping_planes_vertex:F0,color_fragment:O0,color_pars_fragment:B0,color_pars_vertex:z0,color_vertex:k0,common:H0,defaultnormal_vertex:G0,displacementmap_pars_vertex:V0,displacementmap_vertex:W0,emissivemap_fragment:X0,emissivemap_pars_fragment:q0,colorspace_fragment:Y0,colorspace_pars_fragment:Z0,envmap_fragment:J0,envmap_common_pars_fragment:$0,envmap_pars_fragment:K0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:cm,envmap_vertex:Q0,fog_vertex:tm,fog_pars_vertex:em,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:om,lights_lambert_pars_fragment:am,lights_pars_begin:lm,lights_toon_fragment:hm,lights_toon_pars_fragment:um,lights_phong_fragment:fm,lights_phong_pars_fragment:dm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:xm,lights_fragment_end:_m,lightprobes_pars_fragment:ym,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:bm,map_fragment:Em,map_pars_fragment:Tm,map_particle_fragment:wm,map_particle_pars_fragment:Am,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Im,morphcolor_vertex:Pm,morphnormal_vertex:Lm,morphtarget_pars_vertex:Nm,morphtarget_vertex:Dm,normal_fragment_begin:Um,normal_fragment_maps:Fm,normal_pars_fragment:Om,normal_pars_vertex:Bm,normal_vertex:zm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Gm,clearcoat_pars_fragment:Vm,iridescence_pars_fragment:Wm,opaque_fragment:Xm,packing:qm,premultiplied_alpha_fragment:Ym,project_vertex:Zm,dithering_fragment:Jm,dithering_pars_fragment:$m,roughnessmap_fragment:Km,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:tg,shadowmap_vertex:eg,shadowmask_pars_fragment:ng,skinbase_vertex:ig,skinning_pars_vertex:sg,skinning_vertex:rg,skinnormal_vertex:og,specularmap_fragment:ag,specularmap_pars_fragment:lg,tonemapping_fragment:cg,tonemapping_pars_fragment:hg,transmission_fragment:ug,transmission_pars_fragment:fg,uv_pars_fragment:dg,uv_pars_vertex:pg,uv_vertex:mg,worldpos_vertex:gg,background_vert:xg,background_frag:_g,backgroundCube_vert:yg,backgroundCube_frag:vg,cube_vert:Mg,cube_frag:Sg,depth_vert:bg,depth_frag:Eg,distance_vert:Tg,distance_frag:wg,equirect_vert:Ag,equirect_frag:Rg,linedashed_vert:Cg,linedashed_frag:Ig,meshbasic_vert:Pg,meshbasic_frag:Lg,meshlambert_vert:Ng,meshlambert_frag:Dg,meshmatcap_vert:Ug,meshmatcap_frag:Fg,meshnormal_vert:Og,meshnormal_frag:Bg,meshphong_vert:zg,meshphong_frag:kg,meshphysical_vert:Hg,meshphysical_frag:Gg,meshtoon_vert:Vg,meshtoon_frag:Wg,points_vert:Xg,points_frag:qg,shadow_vert:Yg,shadow_frag:Zg,sprite_vert:Jg,sprite_frag:$g},zt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},pi={basic:{uniforms:vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:vn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:vn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:vn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:vn([zt.points,zt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:vn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:vn([zt.common,zt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:vn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:vn([zt.sprite,zt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:vn([zt.common,zt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:vn([zt.lights,zt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};pi.physical={uniforms:vn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Sl={r:0,b:0,g:0},Kg=new ge,Bf=new oe;Bf.set(-1,0,0,0,1,0,0,0,1);function jg(i,t,e,n,s,r){let o=new Jt(0),a=s===!0?0:1,c,l,u=null,h=0,p=null;function f(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let y=_.backgroundBlurriness>0;M=t.get(M,y)}return M}function d(_){let M=!1,y=f(_);y===null?m(o,a):y&&y.isColor&&(m(y,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,M){let y=f(M);y&&y.isCubeTexture?(l===void 0&&(l=new Nt(new en(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:ds(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Bf),l.material.toneMapped=Me.getTransfer(y.colorSpace)!==De,(u!==y||h!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,p=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Nt(new zn(2,2),new hi({name:"BackgroundMaterial",uniforms:ds(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Me.getTransfer(y.colorSpace)!==De,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,p=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,M){_.getRGB(Sl,rh(i)),e.buffers.color.setClear(Sl.r,Sl.g,Sl.b,M,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:d,addToRenderList:x,dispose:g}}function Qg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(I,D,k,N,W){let K=!1,Y=h(I,N,k,D);r!==Y&&(r=Y,l(r.object)),K=f(I,N,k,W),K&&d(I,N,k,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,y(I,D,k,N),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function h(I,D,k,N){let W=N.wireframe===!0,K=n[D.id];K===void 0&&(K={},n[D.id]=K);let Y=I.isInstancedMesh===!0?I.id:0,ft=K[Y];ft===void 0&&(ft={},K[Y]=ft);let st=ft[k.id];st===void 0&&(st={},ft[k.id]=st);let F=st[W];return F===void 0&&(F=p(c()),st[W]=F),F}function p(I){let D=[],k=[],N=[];for(let W=0;W<e;W++)D[W]=0,k[W]=0,N[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:N,object:I,attributes:{},index:null}}function f(I,D,k,N){let W=r.attributes,K=D.attributes,Y=0,ft=k.getAttributes();for(let st in ft)if(ft[st].location>=0){let G=W[st],tt=K[st];if(tt===void 0&&(st==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),st==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor)),G===void 0||G.attribute!==tt||tt&&G.data!==tt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==N}function d(I,D,k,N){let W={},K=D.attributes,Y=0,ft=k.getAttributes();for(let st in ft)if(ft[st].location>=0){let G=K[st];G===void 0&&(st==="instanceMatrix"&&I.instanceMatrix&&(G=I.instanceMatrix),st==="instanceColor"&&I.instanceColor&&(G=I.instanceColor));let tt={};tt.attribute=G,G&&G.data&&(tt.data=G.data),W[st]=tt,Y++}r.attributes=W,r.attributesNum=Y,r.index=N}function x(){let I=r.newAttributes;for(let D=0,k=I.length;D<k;D++)I[D]=0}function m(I){g(I,0)}function g(I,D){let k=r.newAttributes,N=r.enabledAttributes,W=r.attributeDivisors;k[I]=1,N[I]===0&&(i.enableVertexAttribArray(I),N[I]=1),W[I]!==D&&(i.vertexAttribDivisor(I,D),W[I]=D)}function _(){let I=r.newAttributes,D=r.enabledAttributes;for(let k=0,N=D.length;k<N;k++)D[k]!==I[k]&&(i.disableVertexAttribArray(k),D[k]=0)}function M(I,D,k,N,W,K,Y){Y===!0?i.vertexAttribIPointer(I,D,k,W,K):i.vertexAttribPointer(I,D,k,N,W,K)}function y(I,D,k,N){x();let W=N.attributes,K=k.getAttributes(),Y=D.defaultAttributeValues;for(let ft in K){let st=K[ft];if(st.location>=0){let F=W[ft];if(F===void 0&&(ft==="instanceMatrix"&&I.instanceMatrix&&(F=I.instanceMatrix),ft==="instanceColor"&&I.instanceColor&&(F=I.instanceColor)),F!==void 0){let G=F.normalized,tt=F.itemSize,ct=t.get(F);if(ct===void 0)continue;let O=ct.buffer,X=ct.type,nt=ct.bytesPerElement,j=X===i.INT||X===i.UNSIGNED_INT||F.gpuType===za;if(F.isInterleavedBufferAttribute){let at=F.data,yt=at.isInterleavedBuffer===!0?at.stride:at.itemSize,Wt=F.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let St=0;St<st.locationSize;St++)g(st.location+St,at.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let St=0;St<st.locationSize;St++)m(st.location+St);i.bindBuffer(i.ARRAY_BUFFER,O);for(let St=0;St<st.locationSize;St++)M(st.location+St,tt/st.locationSize,X,G,yt*nt,(Wt+tt/st.locationSize*St)*nt,j)}else{if(F.isInstancedBufferAttribute){for(let at=0;at<st.locationSize;at++)g(st.location+at,F.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let at=0;at<st.locationSize;at++)m(st.location+at);i.bindBuffer(i.ARRAY_BUFFER,O);for(let at=0;at<st.locationSize;at++)M(st.location+at,tt/st.locationSize,X,G,tt*nt,tt/st.locationSize*at*nt,j)}}else if(Y!==void 0){let G=Y[ft];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(st.location,G);break;case 3:i.vertexAttrib3fv(st.location,G);break;case 4:i.vertexAttrib4fv(st.location,G);break;default:i.vertexAttrib1fv(st.location,G)}}}}_()}function S(){C();for(let I in n){let D=n[I];for(let k in D){let N=D[k];for(let W in N){let K=N[W];for(let Y in K)u(K[Y].object),delete K[Y];delete N[W]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let D=n[I.id];for(let k in D){let N=D[k];for(let W in N){let K=N[W];for(let Y in K)u(K[Y].object),delete K[Y];delete N[W]}}delete n[I.id]}function v(I){for(let D in n){let k=n[D];for(let N in k){let W=k[N];if(W[I.id]===void 0)continue;let K=W[I.id];for(let Y in K)u(K[Y].object),delete K[Y];delete W[I.id]}}}function E(I){for(let D in n){let k=n[D],N=I.isInstancedMesh===!0?I.id:0,W=k[N];if(W!==void 0){for(let K in W){let Y=W[K];for(let ft in Y)u(Y[ft].object),delete Y[ft];delete W[K]}delete k[N],Object.keys(k).length===0&&delete n[D]}}}function C(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function tx(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function a(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let p=0;for(let f=0;f<u;f++)p+=l[f];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ex(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==ti&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let E=v===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Pn&&v!==Xn&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(ie("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:S,samples:b}}function nx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Un,a=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let f=h.length!==0||p||n!==0||s;return s=p,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){e=u(h,p,0)},this.setState=function(h,p,f){let d=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||d===null||d.length===0||r&&!m)r?u(null):l();else{let _=r?0:n,M=_*4,y=g.clippingState||null;c.value=y,y=u(d,p,M,f);for(let S=0;S!==M;++S)y[S]=e[S];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,p,f,d){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,d!==!0||m===null){let g=f+x*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=f;M!==x;++M,y+=4)o.copy(h[M]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var po=class extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Or(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:ls});r.uniforms.tEquirect.value=e;let o=new Nt(s,r),a=e.minFilter;return e.minFilter===Ii&&(e.minFilter=En),new Ks(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},gf=256,ix=3,sx=20,zf=256,kf=16,rx=3,ox=new B,ax=new Jt,El=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new Nt(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=ox}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,p=c.autoClearColor,f=c.autoClearDepth,d=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(ax));let m=new Ks(n,s,u);return m.position.copy(a),m.update(c,t),c.autoClear=h,c.autoClearColor=p,c.autoClearDepth=f,c.autoClearStencil=d,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gf,af(t))}_fromTexture(t,e){t.mapping===us||t.mapping===tr?this._setSize(t.image.length===0?gf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=xf(t,!1,!1),n=Math.log2(t)-ix;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===us||t.mapping===tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_f()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lx(),this._integrationMaterial=cx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/kf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-rx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(zf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=hx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function xf(i,t,e){return new po(i,{minFilter:Ii,generateMipmaps:t,type:Qn,colorSpace:Rr,depthBuffer:e})}function mo(i,t,e){return new hi({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:An,blending:ls,depthTest:!1,depthWrite:!1})}function lx(){return mo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zf}u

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
	`)}function cx(){return mo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kf}},`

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
	`)}function hx(){return mo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sx}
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
	`)}function _f(){return mo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yf(){return mo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ux(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,f=!1){return p==null?null:f?o(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===Fa||f===Oa)if(t.has(p)){let d=t.get(p).texture;return a(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let x=new po(d.height);return x.fromEquirectangularTexture(i,p),t.set(p,x),p.addEventListener("dispose",l),a(x.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,d=f===Fa||f===Oa,x=f===us||f===tr;if(d||x){let m=e.get(p),g=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return n===null&&(n=new El(i)),m=d?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let _=p.image;return d&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new El(i)),m=d?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",u),m.texture):null}}}return p}function a(p,f){return f===Fa?p.mapping=us:f===Oa&&(p.mapping=tr),p}function c(p){let f=0,d=6;for(let x=0;x<d;x++)p[x]!==void 0&&f++;return f===d}function l(p){let f=p.target;f.removeEventListener("dispose",l);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function u(p){let f=p.target;f.removeEventListener("dispose",u);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function fx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Er("WebGLRenderer: "+n+" extension not supported."),s}}}function dx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){c(d.target)}function c(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function l(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function u(d){let x=d.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function h(d){let x=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?Dr:Nr,y=new M(Math.ceil(_/3)*6,1),S=y.array;if(x!==null){let v=x.array;g=x.version;for(let E=0,C=0;E<_;E+=3){let w=v[E+0],I=v[E+1],D=v[E+2];S[C++]=w,S[C++]=I,S[C++]=I,S[C++]=D,S[C++]=D,S[C++]=w}}else{g=m.version;for(let v=0,E=0;v<_;v+=3){let C=v+0,w=v+1,I=v+2;S[E++]=C,S[E++]=w,S[E++]=w,S[E++]=I,S[E++]=I,S[E++]=C}}y.version=g;let b=r.get(d);b&&t.remove(b),r.set(d,y)}function p(d){let x=r.get(d);if(x){let m=d.index;m!==null&&x.version<m.version&&h(d)}else h(d);return r.get(d)}function f(){for(let d in s){let x=s[d].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:p,dispose:f}}function px(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,p){i.drawElements(n,p,r,h*o),e.update(p,n,1)}function l(h,p,f){f!==0&&(i.drawElementsInstanced(n,p,r,h*o,f),e.update(p,n,f))}function u(h,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,f);let x=0;for(let m=0;m<f;m++)x+=p[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function mx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:se("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gx(i,t,e){let n=new WeakMap,s=new Ge;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==h){let C=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",C)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;f===!0&&(M=1),d===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*S*4*h),v=new Pr(b,y,S,h);v.type=Xn,v.needsUpdate=!0;let E=M*4;for(let w=0;w<h;w++){let I=m[w],D=g[w],k=_[w],N=y*S*4*w;for(let W=0;W<I.count;W++){let K=W*E;f===!0&&(s.fromBufferAttribute(I,W),b[N+K+0]=s.x,b[N+K+1]=s.y,b[N+K+2]=s.z,b[N+K+3]=0),d===!0&&(s.fromBufferAttribute(D,W),b[N+K+4]=s.x,b[N+K+5]=s.y,b[N+K+6]=s.z,b[N+K+7]=0),x===!0&&(s.fromBufferAttribute(k,W),b[N+K+8]=s.x,b[N+K+9]=s.y,b[N+K+10]=s.z,b[N+K+11]=k.itemSize===4?s.w:1)}}p={count:h,texture:v,size:new wt(y,S)},n.set(a,p),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let d=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",d),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function xx(i,t,e,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,p=t.get(l,h);if(r.get(p)!==u&&(t.update(p),r.set(p,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return p}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var _x={[zc]:"LINEAR_TONE_MAPPING",[kc]:"REINHARD_TONE_MAPPING",[Hc]:"CINEON_TONE_MAPPING",[hs]:"ACES_FILMIC_TONE_MAPPING",[Vc]:"AGX_TONE_MAPPING",[Wc]:"NEUTRAL_TONE_MAPPING",[Gc]:"CUSTOM_TONE_MAPPING"};function yx(i,t,e,n,s,r){let o=new Fn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new Te;u.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ee([0,2,0,0,2,0],2));let h=new _a({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Nt(u,h),f=new Qr(-1,1,1,-1,0,1),d=null,x=null,m=!1,g,_=null,M=[],y=!1;this.setSize=function(S,b){o.setSize(S,b),a!==null&&a.setSize(S,b),c!==null&&c.setSize(S,b);for(let v=0;v<M.length;v++){let E=M[v];E.setSize&&E.setSize(S,b)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let b=o.width,v=o.height;M.length>0&&a===null&&(a=new Fn(b,v,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),c=new Fn(b,v,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&M.some(C=>C.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&l===null&&(l=new Ai(b,v),r===!0&&(l.format=Pi,l.type=fs)),o.dispose(),o.depthTexture=E?l:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let C=0;C<M.length;C++){let w=M[C];w.setSize&&w.setSize(b,v),E&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(l)}},this.begin=function(S,b){if(m||S.toneMapping===fi&&M.length===0)return!1;if(_=b,b!==null){let v=b.width,E=b.height;(o.width!==v||o.height!==E)&&this.setSize(v,E)}return y===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=fi,!0},this.hasRenderPass=function(){return y},this.end=function(S,b){S.toneMapping=g,m=!0;let v=o,E=a;for(let C=0;C<M.length;C++){let w=M[C];w.enabled!==!1&&(w.render(S,E,v,b),w.needsSwap!==!1&&(v=E,E=E===a?c:a))}if(d!==S.outputColorSpace||x!==S.toneMapping){d=S.outputColorSpace,x=S.toneMapping,h.defines={},Me.getTransfer(d)===De&&(h.defines.SRGB_TRANSFER="");let C=_x[x];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(_),S.render(p,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Hf=new Tn,Gf=new Ai(1,1),Vf=new Br(1),Wf=new Pr,Xf=new ha,qf=new Or,vf=[],Mf=[],Sf=new Float32Array(16),bf=new Float32Array(9),Ef=new Float32Array(4);function rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vf[s];if(r===void 0&&(r=new Float32Array(s),vf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Tl(i,t){let e=Mf[t];e===void 0&&(e=new Int32Array(t),Mf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function Ex(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Ef.set(n),i.uniformMatrix2fv(this.addr,!1,Ef),rn(e,n)}}function Tx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;bf.set(n),i.uniformMatrix3fv(this.addr,!1,bf),rn(e,n)}}function wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Sf.set(n),i.uniformMatrix4fv(this.addr,!1,Sf),rn(e,n)}}function Ax(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function Px(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function Nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function wl(i){return i.version===0&&(i.compareFunction=th,i.needsUpdate=!0),i}function Ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=wl(Gf):r=Hf,e.setTexture2D(t||r,s)}function Fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xf,s)}function Ox(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=wl(Vf):r=qf,e.setTextureCube(t||r,s)}function Bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wf,s)}function zx(i){switch(i){case 5126:return vx;case 35664:return Mx;case 35665:return Sx;case 35666:return bx;case 35674:return Ex;case 35675:return Tx;case 35676:return wx;case 5124:case 35670:return Ax;case 35667:case 35671:return Rx;case 35668:case 35672:return Cx;case 35669:case 35673:return Ix;case 5125:return Px;case 36294:return Lx;case 36295:return Nx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return Bx}}function kx(i,t){i.uniform1fv(this.addr,t)}function Hx(i,t){let e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function Gx(i,t){let e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function Vx(i,t){let e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function Wx(i,t){let e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xx(i,t){let e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qx(i,t){let e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yx(i,t){i.uniform1iv(this.addr,t)}function Zx(i,t){i.uniform2iv(this.addr,t)}function Jx(i,t){i.uniform3iv(this.addr,t)}function $x(i,t){i.uniform4iv(this.addr,t)}function Kx(i,t){i.uniform1uiv(this.addr,t)}function jx(i,t){i.uniform2uiv(this.addr,t)}function Qx(i,t){i.uniform3uiv(this.addr,t)}function t_(i,t){i.uniform4uiv(this.addr,t)}function e_(i,t,e){let n=this.cache,s=t.length,r=Tl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=wl(Gf):o=Hf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function n_(i,t,e){let n=this.cache,s=t.length,r=Tl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xf,r[o])}function i_(i,t,e){let n=this.cache,s=t.length,r=Tl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=wl(Vf):o=qf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function s_(i,t,e){let n=this.cache,s=t.length,r=Tl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Wf,r[o])}function r_(i){switch(i){case 5126:return kx;case 35664:return Hx;case 35665:return Gx;case 35666:return Vx;case 35674:return Wx;case 35675:return Xx;case 35676:return qx;case 5124:case 35670:return Yx;case 35667:case 35671:return Zx;case 35668:case 35672:return Jx;case 35669:case 35673:return $x;case 5125:return Kx;case 36294:return jx;case 36295:return Qx;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}var gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zx(e.type)}},xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=r_(e.type)}},_h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function Tf(i,t){i.seq.push(t),i.map[t.id]=t}function o_(i,t,e){let n=i.name,s=n.length;for(ph.lastIndex=0;;){let r=ph.exec(n),o=ph.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Tf(e,l===void 0?new gh(a,i,t):new xh(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new _h(a),Tf(e,h)),e=h}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);o_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function wf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var a_=37297,l_=0;function c_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Af=new oe;function h_(i){Me._getMatrix(Af,Me.workingColorSpace,i);let t=`mat3( ${Af.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case Cr:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Rf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+c_(i.getShaderSource(t),a)}else return r}function u_(i,t){let e=h_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var f_={[zc]:"Linear",[kc]:"Reinhard",[Hc]:"Cineon",[hs]:"ACESFilmic",[Vc]:"AgX",[Wc]:"Neutral",[Gc]:"Custom"};function d_(i,t){let e=f_[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bl=new B;function p_(){Me.getLuminanceCoefficients(bl);let i=bl.x.toFixed(4),t=bl.y.toFixed(4),e=bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function g_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function x_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function fo(i){return i!==""}function Cf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function If(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var __=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(i){return i.replace(__,y_)}function y_(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yh(e)}var v_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(i){return i.replace(v_,M_)}function M_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var S_={[no]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};function b_(i){return S_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var E_={[tr]:"ENVMAP_MODE_REFRACTION"};function T_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":E_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w_={[Ua]:"ENVMAP_BLENDING_MULTIPLY",[Wu]:"ENVMAP_BLENDING_MIX",[Xu]:"ENVMAP_BLENDING_ADD"};function A_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":w_[i.combine]||"ENVMAP_BLENDING_NONE"}function R_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=b_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=T_(e),h=A_(e),p=m_(e),f=g_(r),d=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fo).join(`
`),m.length>0&&(m+=`
`)):(x=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),m=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?fe.tonemapping_pars_fragment:"",e.toneMapping!==fi?d_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,u_("linearToOutputTexel",e.outputColorSpace),p_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fo).join(`
`)),o=yh(o),o=Cf(o,e),o=If(o,e),a=yh(a),a=Cf(a,e),a=If(a,e),o=Pf(o),a=Pf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+o,M=g+m+a,y=wf(s,s.VERTEX_SHADER,_),S=wf(s,s.FRAGMENT_SHADER,M);s.attachShader(d,y),s.attachShader(d,S),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function b(w){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(d)||"",D=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(S)||"",N=I.trim(),W=D.trim(),K=k.trim(),Y=!0,ft=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,y,S);else{let st=Rf(s,y,"vertex"),F=Rf(s,S,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+N+`
`+st+`
`+F)}else N!==""?ie("WebGLProgram: Program Info Log:",N):(W===""||K==="")&&(ft=!1);ft&&(w.diagnostics={runnable:Y,programLog:N,vertexShader:{log:W,prefix:x},fragmentShader:{log:K,prefix:m}})}s.deleteShader(y),s.deleteShader(S),v=new ir(s,d),E=x_(s,d)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(d,a_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=l_++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=S,this}var C_=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mh(t),e.set(t,n)),n}},Mh=class{constructor(t){this.id=C_++,this.code=t,this.usedTimes=0}};function I_(i){return i===Ki||i===lo||i===co}function P_(i,t,e,n,s,r){let o=new Gs,a=new vh,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function d(v,E,C,w,I,D){let k=w.fog,N=I.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Y=t.get(v.envMap||W,K),ft=p[v.type],st=n.precision;v.precision!==null&&(st=n.getMaxPrecision(v.precision),st!==v.precision&&ie("WebGLProgram.getParameters:",v.precision,"not supported, using",st,"instead."));let F=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,G=F!==void 0?F.length:0,tt=0;N.morphAttributes.position!==void 0&&(tt=1),N.morphAttributes.normal!==void 0&&(tt=2),N.morphAttributes.color!==void 0&&(tt=3);let ct,O,X,nt;if(ft){let Ft=pi[ft];ct=Ft.vertexShader,O=Ft.fragmentShader}else{ct=v.vertexShader,O=v.fragmentShader;let Ft=a.getVertexShaderStage(v),Ce=a.getFragmentShaderStage(v);a.update(v,Ft,Ce),X=Ft.id,nt=Ce.id}let j=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),yt=I.isInstancedMesh===!0,Wt=I.isBatchedMesh===!0,St=!!v.map,te=!!v.matcap,jt=!!Y,ht=jt&&Y.isPMREMTexture===!0,Et=!!v.aoMap,xt=!!v.lightMap,Bt=!!v.bumpMap&&v.wireframe===!1,Tt=!!v.normalMap,$t=!!v.displacementMap,Gt=!!v.emissiveMap,le=!!v.metalnessMap,de=!!v.roughnessMap,ye=v.anisotropy>0,V=v.clearcoat>0,qe=v.diffuseRoughness>0,ue=v.dispersion>0,Le=v.retroreflectivity>0,At=v.iridescence>0,ke=v.sheen>0,Zt=v.transmission>0,ne=ye&&!!v.anisotropyMap,U=V&&!!v.clearcoatMap,A=V&&!!v.clearcoatNormalMap,Q=V&&!!v.clearcoatRoughnessMap,vt=qe&&!!v.diffuseRoughnessMap,mt=At&&!!v.iridescenceMap,Rt=At&&!!v.iridescenceThicknessMap,Ut=ke&&!!v.sheenColorMap,ut=ke&&!!v.sheenRoughnessMap,dt=!!v.specularMap,Ct=!!v.specularColorMap,z=!!v.specularIntensityMap,pt=Zt&&!!v.transmissionMap,lt=Zt&&!!v.thicknessMap,It=!!v.gradientMap,bt=!!v.alphaMap,Pt=v.alphaTest>0,Kt=!!v.alphaHash,he=!!v.extensions,Mt=fi;v.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let Qt=ht?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,ce={shaderID:ft,shaderType:v.type,shaderName:v.name,vertexShader:ct,fragmentShader:O,defines:v.defines,customVertexShaderID:X,customFragmentShaderID:nt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:st,batching:Wt,batchingColor:Wt&&I._colorsTexture!==null,instancing:yt,instancingColor:yt&&I.instanceColor!==null,instancingMorph:yt&&I.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:St,matcap:te,envMap:jt,envMapMode:jt&&Y.mapping,envMapPMREM:ht,envMapMaxLod:ht?Qt.length-1:null,envMapSize:ht?Qt[0].width:null,aoMap:Et,lightMap:xt,bumpMap:Bt,normalMap:Tt,displacementMap:$t,emissiveMap:Gt,normalMapObjectSpace:Tt&&v.normalMapType===Zu,normalMapTangentSpace:Tt&&v.normalMapType===ho,packedNormalMap:Tt&&v.normalMapType===ho&&I_(v.normalMap.format),metalnessMap:le,roughnessMap:de,anisotropy:ye,anisotropyMap:ne,clearcoat:V,clearcoatMap:U,clearcoatNormalMap:A,clearcoatRoughnessMap:Q,diffuseRoughness:qe,diffuseRoughnessMap:vt,dispersion:ue,retroreflection:Le,iridescence:At,iridescenceMap:mt,iridescenceThicknessMap:Rt,sheen:ke,sheenColorMap:Ut,sheenRoughnessMap:ut,specularMap:dt,specularColorMap:Ct,specularIntensityMap:z,transmission:Zt,transmissionMap:pt,thicknessMap:lt,gradientMap:It,opaque:v.transparent===!1&&v.blending===Qs&&v.alphaToCoverage===!1,alphaMap:bt,alphaTest:Pt,alphaHash:Kt,combine:v.combine,mapUv:St&&f(v.map.channel),aoMapUv:Et&&f(v.aoMap.channel),lightMapUv:xt&&f(v.lightMap.channel),bumpMapUv:Bt&&f(v.bumpMap.channel),normalMapUv:Tt&&f(v.normalMap.channel),displacementMapUv:$t&&f(v.displacementMap.channel),emissiveMapUv:Gt&&f(v.emissiveMap.channel),metalnessMapUv:le&&f(v.metalnessMap.channel),roughnessMapUv:de&&f(v.roughnessMap.channel),anisotropyMapUv:ne&&f(v.anisotropyMap.channel),clearcoatMapUv:U&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:ut&&f(v.sheenRoughnessMap.channel),specularMapUv:dt&&f(v.specularMap.channel),specularColorMapUv:Ct&&f(v.specularColorMap.channel),specularIntensityMapUv:z&&f(v.specularIntensityMap.channel),transmissionMapUv:pt&&f(v.transmissionMap.channel),thicknessMapUv:lt&&f(v.thicknessMap.channel),alphaMapUv:bt&&f(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Tt||ye),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(St||bt),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&Tt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:at,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:tt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:D.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:St&&v.map.isVideoTexture===!0&&Me.getTransfer(v.map.colorSpace)===De,decodeVideoTextureEmissive:Gt&&v.emissiveMap.isVideoTexture===!0&&Me.getTransfer(v.emissiveMap.colorSpace)===De,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===nn,flipSided:v.side===An,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:he&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&v.extensions.multiDraw===!0||Wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ce.vertexUv1s=c.has(1),ce.vertexUv2s=c.has(2),ce.vertexUv3s=c.has(3),c.clear(),ce}function x(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)E.push(C),E.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(m(E,v),g(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function m(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function g(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let E=p[v.type],C;if(E){let w=pi[E];C=df.clone(w.uniforms)}else C=v.uniforms;return C}function M(v,E){let C=u.get(E);return C!==void 0?++C.usedTimes:(C=new R_(i,E,v,s),l.push(C),u.set(E,C)),C}function y(v){if(--v.usedTimes===0){let E=l.indexOf(v);l[E]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function S(v){a.remove(v)}function b(){a.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:S,programs:l,dispose:b}}function L_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function N_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Nf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Df(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function a(p,f,d,x,m,g){let _=i[t];return _===void 0?(_={id:p.id,object:p,geometry:f,material:d,materialVariant:o(p),groupOrder:x,renderOrder:p.renderOrder,z:m,group:g},i[t]=_):(_.id=p.id,_.object=p,_.geometry=f,_.material=d,_.materialVariant=o(p),_.groupOrder=x,_.renderOrder=p.renderOrder,_.z=m,_.group=g),t++,_}function c(p,f,d,x,m,g,_){_.reversedDepth===!0&&(m=-m);let M=a(p,f,d,x,m,g);d.transmission>0?n.push(M):d.transparent===!0?s.push(M):e.push(M)}function l(p,f,d,x,m,g){let _=a(p,f,d,x,m,g);d.transmission>0?n.unshift(_):d.transparent===!0?s.unshift(_):e.unshift(_)}function u(p,f){e.length>1&&e.sort(p||N_),n.length>1&&n.sort(f||Nf),s.length>1&&s.sort(f||Nf)}function h(){for(let p=t,f=i.length;p<f;p++){let d=i[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function D_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Df,i.set(n,[o])):s>=r.length?(o=new Df,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function U_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Jt};break;case"SpotLight":e={position:new B,direction:new B,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function F_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var O_=0;function B_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function z_(i){let t=new U_,e=F_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let s=new B,r=new ge,o=new ge;function a(l){let u=0,h=0,p=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,d=0,x=0,m=0,g=0,_=0,M=0,y=0,S=0,b=0,v=0,E=0,C=0,w=0;l.sort(B_);for(let D=0,k=l.length;D<k;D++){let N=l[D],W=N.color,K=N.intensity,Y=N.distance,ft=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ki?ft=N.shadow.map.texture:ft=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=W.r*K,h+=W.g*K,p+=W.b*K;else if(N.isLightProbe){for(let st=0;st<9;st++)n.probe[st].addScaledVector(N.sh.coefficients[st],K);w++}else if(N.isSunLight){let st=t.get(N);if(st.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let F=N.shadow,G=e.get(N);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[d]=G,n.sunShadowMap[d]=ft;let tt=F.getViewportCount();for(let ct=0;ct<tt;ct++)n.sunShadowMatrix[x+ct]=F.getMatrix(ct),n.sunShadowCascade[x+ct]=F._cascadeData[ct];x+=tt,d++}n.sun[f]=st,f++}else if(N.isDirectionalLight){let st=t.get(N);if(st.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let F=N.shadow,G=e.get(N);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=ft,n.directionalShadowMatrix[m]=N.shadow.matrix,S++}n.directional[m]=st,m++}else if(N.isSpotLight){let st=t.get(N);st.position.setFromMatrixPosition(N.matrixWorld),st.color.copy(W).multiplyScalar(K),st.distance=Y,st.coneCos=Math.cos(N.angle),st.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),st.decay=N.decay,n.spot[_]=st;let F=N.shadow;if(N.map&&(n.spotLightMap[E]=N.map,E++,F.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[_]=F.matrix,N.castShadow){let G=e.get(N);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=ft,v++}_++}else if(N.isRectAreaLight){let st=t.get(N);st.color.copy(W).multiplyScalar(K),st.halfWidth.set(N.width*.5,0,0),st.halfHeight.set(0,N.height*.5,0),n.rectArea[M]=st,M++}else if(N.isPointLight){let st=t.get(N);if(st.color.copy(N.color).multiplyScalar(N.intensity),st.distance=N.distance,st.decay=N.decay,N.castShadow){let F=N.shadow,G=e.get(N);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,G.shadowCameraNear=F.camera.near,G.shadowCameraFar=F.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=ft,n.pointShadowMatrix[g]=N.shadow.matrix,b++}n.point[g]=st,g++}else if(N.isHemisphereLight){let st=t.get(N);st.skyColor.copy(N.color).multiplyScalar(K),st.groundColor.copy(N.groundColor).multiplyScalar(K),n.hemi[y]=st,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;let I=n.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==M||I.hemiLength!==y||I.numSunShadows!==d||I.numDirectionalShadows!==S||I.numPointShadows!==b||I.numSpotShadows!==v||I.numSpotMaps!==E||I.numLightProbes!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=w,I.sunLength=f,I.directionalLength=m,I.pointLength=g,I.spotLength=_,I.rectAreaLength=M,I.hemiLength=y,I.numSunShadows=d,I.numDirectionalShadows=S,I.numPointShadows=b,I.numSpotShadows=v,I.numSpotMaps=E,I.numLightProbes=w,n.version=O_++)}function c(l,u){let h=0,p=0,f=0,d=0,x=0,m=0,g=u.matrixWorldInverse;for(let _=0,M=l.length;_<M;_++){let y=l[_];if(y.isSunLight){let S=n.sun[h];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let S=n.directional[p];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(y.isSpotLight){let S=n.spot[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function Uf(i){let t=new z_(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function c(){t.setup(e),s.sort((h,p)=>h.priority-p.priority||h.id-p.id)}function l(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function k_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Uf(i),t.set(s,[a])):r>=o.length?(a=new Uf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var H_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G_=`uniform sampler2D shadow_pass;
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
}`,V_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],W_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Ff=new ge,uo=new B,mh=new B;function X_(i,t,e){let n=new Xi,s=new wt,r=new wt,o=new Ge,a=new ya,c=new va,l={},u=e.maxTextureSize,h={[ui]:An,[An]:ui,[nn]:nn},p=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:H_,fragmentShader:G_}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let d=new Te;d.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Nt(d,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=no;let g=this.type;this.render=function(b,v,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Da&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=no);let C=i.getRenderTarget(),w=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ls),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let k=g!==this.type;k&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(W=>W.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,W=b.length;N<W;N++){let K=b[N],Y=K.shadow;if(Y===void 0){ie("WebGLShadowMap:",K,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ft=Y.getFrameExtents();s.multiply(ft),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ft.x),s.x=r.x*ft.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ft.y),s.y=r.y*ft.y,Y.mapSize.y=r.y));let st=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=st,Y.map===null||k===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===js){if(K.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Fn(s.x,s.y,{format:Ki,type:Qn,minFilter:En,magFilter:En,generateMipmaps:!1}),Y.map.texture.name=K.name+".shadowMap",Y.map.depthTexture=new Ai(s.x,s.y,Xn),Y.map.depthTexture.name=K.name+".shadowMapDepth",Y.map.depthTexture.format=Ti,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=cn,Y.map.depthTexture.magFilter=cn}else K.isPointLight?(Y.map=new po(s.x),Y.map.depthTexture=new Br(s.x,jn)):(Y.map=new Fn(s.x,s.y),Y.map.depthTexture=new Ai(s.x,s.y,jn)),Y.map.depthTexture.name=K.name+".shadowMap",Y.map.depthTexture.format=Ti,this.type===no?(Y.map.depthTexture.compareFunction=st?Qc:jc,Y.map.depthTexture.minFilter=En,Y.map.depthTexture.magFilter=En):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=cn,Y.map.depthTexture.magFilter=cn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let F=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();K.isPointLight!==!0&&Y.updateMatrices(K,E);let G=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:E.layers;for(let tt=0;tt<F;tt++){let ct=Y.getCamera(tt);if(K.isPointLight){let O=Y.camera,X=Y.matrix,nt=K.distance||O.far;nt!==O.far&&(O.far=nt,O.updateProjectionMatrix()),uo.setFromMatrixPosition(K.matrixWorld),O.position.copy(uo),mh.copy(O.position),mh.add(V_[tt]),O.up.copy(W_[tt]),O.lookAt(mh),O.updateMatrixWorld(),X.makeTranslation(-uo.x,-uo.y,-uo.z),Ff.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Ff,O.coordinateSystem,O.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,tt),i.clear();else{tt===0&&(i.setRenderTarget(Y.map),i.clear());let O=Y.getViewport(tt);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),D.viewport(o)}n=Y.getFrustum(tt),y(v,E,ct,K,G,this.type)}Y.isPointLightShadow!==!0&&this.type===js&&_(Y,E),Y.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,w,I)};function _(b,v){let E=t.update(x);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Fn(s.x,s.y,{format:Ki,type:Qn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),p.uniforms.shadow_pass.value=b.map.depthTexture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,E,p,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,E,f,x,null)}function M(b,v,E,C){let w=null,I=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)w=I;else if(w=E.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let D=w.uuid,k=v.uuid,N=l[D];N===void 0&&(N={},l[D]=N);let W=N[k];W===void 0&&(W=w.clone(),N[k]=W,v.addEventListener("dispose",S)),w=W}if(w.visible=v.visible,w.wireframe=v.wireframe,C===js?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:h[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=i.properties.get(w);D.light=E}return w}function y(b,v,E,C,w,I){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===js)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let N=t.update(b),W=b.material;if(Array.isArray(W)){let K=N.groups;for(let Y=0,ft=K.length;Y<ft;Y++){let st=K[Y],F=W[st.materialIndex];if(F&&F.visible){let G=M(b,F,C,I);b.onBeforeShadow(i,b,v,E,N,G,st),i.renderBufferDirect(E,null,N,G,b,st),b.onAfterShadow(i,b,v,E,N,G,st)}}}else if(W.visible){let K=M(b,W,C,I);b.onBeforeShadow(i,b,v,E,N,K,null),i.renderBufferDirect(E,null,N,K,b,null),b.onAfterShadow(i,b,v,E,N,K,null)}}let k=b.children;for(let N=0,W=k.length;N<W;N++)y(k[N],v,E,C,w,I)}function S(b){b.target.removeEventListener("dispose",S);for(let E in l){let C=l[E],w=b.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function q_(i,t){function e(){let z=!1,pt=new Ge,lt=null,It=new Ge(0,0,0,0);return{setMask:function(bt){lt!==bt&&!z&&(i.colorMask(bt,bt,bt,bt),lt=bt)},setLocked:function(bt){z=bt},setClear:function(bt,Pt,Kt,he,Mt){Mt===!0&&(bt*=he,Pt*=he,Kt*=he),pt.set(bt,Pt,Kt,he),It.equals(pt)===!1&&(i.clearColor(bt,Pt,Kt,he),It.copy(pt))},reset:function(){z=!1,lt=null,It.set(-1,0,0,0)}}}function n(){let z=!1,pt=!1,lt=null,It=null,bt=null;return{setReversed:function(Pt){if(pt!==Pt){let Kt=t.get("EXT_clip_control");Pt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),pt=Pt;let he=bt;bt=null,this.setClear(he)}},getReversed:function(){return pt},setTest:function(Pt){Pt?at(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(Pt){lt!==Pt&&!z&&(i.depthMask(Pt),lt=Pt)},setFunc:function(Pt){if(pt&&(Pt=of[Pt]),It!==Pt){switch(Pt){case Ko:i.depthFunc(i.NEVER);break;case jo:i.depthFunc(i.ALWAYS);break;case Qo:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case ta:i.depthFunc(i.EQUAL);break;case ea:i.depthFunc(i.GEQUAL);break;case na:i.depthFunc(i.GREATER);break;case ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=Pt}},setLocked:function(Pt){z=Pt},setClear:function(Pt){bt!==Pt&&(bt=Pt,pt&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){z=!1,lt=null,It=null,bt=null,pt=!1}}}function s(){let z=!1,pt=null,lt=null,It=null,bt=null,Pt=null,Kt=null,he=null,Mt=null;return{setTest:function(Qt){z||(Qt?at(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(Qt){pt!==Qt&&!z&&(i.stencilMask(Qt),pt=Qt)},setFunc:function(Qt,ce,Ft){(lt!==Qt||It!==ce||bt!==Ft)&&(i.stencilFunc(Qt,ce,Ft),lt=Qt,It=ce,bt=Ft)},setOp:function(Qt,ce,Ft){(Pt!==Qt||Kt!==ce||he!==Ft)&&(i.stencilOp(Qt,ce,Ft),Pt=Qt,Kt=ce,he=Ft)},setLocked:function(Qt){z=Qt},setClear:function(Qt){Mt!==Qt&&(i.clearStencil(Qt),Mt=Qt)},reset:function(){z=!1,pt=null,lt=null,It=null,bt=null,Pt=null,Kt=null,he=null,Mt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,u={},h={},p={},f=new WeakMap,d=[],x=null,m=!1,g=null,_=null,M=null,y=null,S=null,b=null,v=null,E=new Jt(0,0,0),C=0,w=!1,I=null,D=null,k=null,N=null,W=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ft=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(st)[1]),Y=ft>=1):st.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),Y=ft>=2);let F=null,G={},tt=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),O=new Ge().fromArray(tt),X=new Ge().fromArray(ct);function nt(z,pt,lt,It){let bt=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(z,Pt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<lt;Kt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(pt+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return Pt}let j={};j[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(i.DEPTH_TEST),o.setFunc(Bs),Bt(!1),Tt(Nc),at(i.CULL_FACE),Et(ls);function at(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function yt(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function Wt(z,pt){return p[z]!==pt?(i.bindFramebuffer(z,pt),p[z]=pt,z===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=pt),z===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function St(z,pt){let lt=d,It=!1;if(z){lt=f.get(pt),lt===void 0&&(lt=[],f.set(pt,lt));let bt=z.textures;if(lt.length!==bt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,Kt=bt.length;Pt<Kt;Pt++)lt[Pt]=i.COLOR_ATTACHMENT0+Pt;lt.length=bt.length,It=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,It=!0);It&&i.drawBuffers(lt)}function te(z){return x!==z?(i.useProgram(z),x=z,!0):!1}let jt={[cs]:i.FUNC_ADD,[Au]:i.FUNC_SUBTRACT,[Ru]:i.FUNC_REVERSE_SUBTRACT};jt[Cu]=i.MIN,jt[Iu]=i.MAX;let ht={[Pu]:i.ZERO,[Lu]:i.ONE,[Nu]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[zu]:i.SRC_ALPHA_SATURATE,[Ou]:i.DST_COLOR,[Uu]:i.DST_ALPHA,[Du]:i.ONE_MINUS_SRC_COLOR,[Bc]:i.ONE_MINUS_SRC_ALPHA,[Bu]:i.ONE_MINUS_DST_COLOR,[Fu]:i.ONE_MINUS_DST_ALPHA,[ku]:i.CONSTANT_COLOR,[Hu]:i.ONE_MINUS_CONSTANT_COLOR,[Gu]:i.CONSTANT_ALPHA,[Vu]:i.ONE_MINUS_CONSTANT_ALPHA};function Et(z,pt,lt,It,bt,Pt,Kt,he,Mt,Qt){if(z===ls){m===!0&&(yt(i.BLEND),m=!1);return}if(m===!1&&(at(i.BLEND),m=!0),z!==wu){if(z!==g||Qt!==w){if((_!==cs||S!==cs)&&(i.blendEquation(i.FUNC_ADD),_=cs,S=cs),Qt)switch(z){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dc:i.blendFunc(i.ONE,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:se("WebGLState: Invalid blending: ",z);break}else switch(z){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uc:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",z);break}M=null,y=null,b=null,v=null,E.set(0,0,0),C=0,g=z,w=Qt}return}bt=bt||pt,Pt=Pt||lt,Kt=Kt||It,(pt!==_||bt!==S)&&(i.blendEquationSeparate(jt[pt],jt[bt]),_=pt,S=bt),(lt!==M||It!==y||Pt!==b||Kt!==v)&&(i.blendFuncSeparate(ht[lt],ht[It],ht[Pt],ht[Kt]),M=lt,y=It,b=Pt,v=Kt),(he.equals(E)===!1||Mt!==C)&&(i.blendColor(he.r,he.g,he.b,Mt),E.copy(he),C=Mt),g=z,w=!1}function xt(z,pt){z.side===nn?yt(i.CULL_FACE):at(i.CULL_FACE);let lt=z.side===An;pt&&(lt=!lt),Bt(lt),z.blending===Qs&&z.transparent===!1?Et(ls):Et(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let It=z.stencilWrite;a.setTest(It),It&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Gt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(z){I!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),I=z)}function Tt(z){z!==Eu?(at(i.CULL_FACE),z!==D&&(z===Nc?i.cullFace(i.BACK):z===Tu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),D=z}function $t(z){z!==k&&(Y&&i.lineWidth(z),k=z)}function Gt(z,pt,lt){z?(at(i.POLYGON_OFFSET_FILL),(N!==pt||W!==lt)&&(N=pt,W=lt,o.getReversed()&&(pt=-pt,lt=-lt),i.polygonOffset(pt,lt))):yt(i.POLYGON_OFFSET_FILL)}function le(z){z?at(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function de(z){z===void 0&&(z=i.TEXTURE0+K-1),F!==z&&(i.activeTexture(z),F=z)}function ye(z,pt,lt){lt===void 0&&(F===null?lt=i.TEXTURE0+K-1:lt=F);let It=G[lt];It===void 0&&(It={type:void 0,texture:void 0},G[lt]=It),(It.type!==z||It.texture!==pt)&&(F!==lt&&(i.activeTexture(lt),F=lt),i.bindTexture(z,pt||j[z]),It.type=z,It.texture=pt)}function V(){let z=G[F];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function qe(){try{i.compressedTexImage2D(...arguments)}catch(z){se("WebGLState:",z)}}function ue(){try{i.compressedTexImage3D(...arguments)}catch(z){se("WebGLState:",z)}}function Le(){try{i.texSubImage2D(...arguments)}catch(z){se("WebGLState:",z)}}function At(){try{i.texSubImage3D(...arguments)}catch(z){se("WebGLState:",z)}}function ke(){try{i.compressedTexSubImage2D(...arguments)}catch(z){se("WebGLState:",z)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){se("WebGLState:",z)}}function ne(){try{i.texStorage2D(...arguments)}catch(z){se("WebGLState:",z)}}function U(){try{i.texStorage3D(...arguments)}catch(z){se("WebGLState:",z)}}function A(){try{i.texImage2D(...arguments)}catch(z){se("WebGLState:",z)}}function Q(){try{i.texImage3D(...arguments)}catch(z){se("WebGLState:",z)}}function vt(z){return h[z]!==void 0?h[z]:i.getParameter(z)}function mt(z,pt){h[z]!==pt&&(i.pixelStorei(z,pt),h[z]=pt)}function Rt(z){O.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),O.copy(z))}function Ut(z){X.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),X.copy(z))}function ut(z,pt){let lt=l.get(pt);lt===void 0&&(lt=new WeakMap,l.set(pt,lt));let It=lt.get(z);It===void 0&&(It=i.getUniformBlockIndex(pt,z.name),i.uniformBlockBinding(pt,It,It),lt.set(z,It))}function dt(z,pt,lt){let bt=l.get(pt).get(z);c[bt]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,bt,lt),c[bt]=lt)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},F=null,G={},p={},c={},f=new WeakMap,d=[],x=null,m=!1,g=null,_=null,M=null,y=null,S=null,b=null,v=null,E=new Jt(0,0,0),C=0,w=!1,I=null,D=null,k=null,N=null,W=null,O.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:yt,bindFramebuffer:Wt,drawBuffers:St,useProgram:te,setBlending:Et,setMaterial:xt,setFlipSided:Bt,setCullFace:Tt,setLineWidth:$t,setPolygonOffset:Gt,setScissorTest:le,activeTexture:de,bindTexture:ye,unbindTexture:V,compressedTexImage2D:qe,compressedTexImage3D:ue,texImage2D:A,texImage3D:Q,pixelStorei:mt,getParameter:vt,updateUBOMapping:ut,uniformBlockBinding:dt,texStorage2D:ne,texStorage3D:U,texSubImage2D:Le,texSubImage3D:At,compressedTexSubImage2D:ke,compressedTexSubImage3D:Zt,scissor:Rt,viewport:Ut,reset:Ct}}function Y_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new wt,u=new WeakMap,h=new Set,p,f=new WeakMap,d=new Set,x=new FinalizationRegistry(U=>d.delete(U)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,A){return m?new OffscreenCanvas(U,A):Ir("canvas")}function _(U,A,Q){let vt=1,mt=ne(U);if((mt.width>Q||mt.height>Q)&&(vt=Q/Math.max(mt.width,mt.height)),vt<1)if(typeof HTMLImageElement!="undefined"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&U instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&U instanceof ImageBitmap||typeof VideoFrame!="undefined"&&U instanceof VideoFrame){let Rt=Math.floor(vt*mt.width),Ut=Math.floor(vt*mt.height);p===void 0&&(p=g(Rt,Ut));let ut=A?g(Rt,Ut):p;return ut.width=Rt,ut.height=Ut,ut.getContext("2d").drawImage(U,0,0,Rt,Ut),ie("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Rt+"x"+Ut+")."),ut}else return"data"in U&&ie("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),U;return U}function M(U){return U.generateMipmaps}function y(U){i.generateMipmap(U)}function S(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(U,A,Q,vt,mt,Rt=!1){if(U!==null){if(i[U]!==void 0)return i[U];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ut;vt&&(Ut=t.get("EXT_texture_norm16"),Ut||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=A;if(A===i.RED&&(Q===i.FLOAT&&(ut=i.R32F),Q===i.HALF_FLOAT&&(ut=i.R16F),Q===i.UNSIGNED_BYTE&&(ut=i.R8),Q===i.UNSIGNED_SHORT&&Ut&&(ut=Ut.R16_EXT),Q===i.SHORT&&Ut&&(ut=Ut.R16_SNORM_EXT)),A===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.R8UI),Q===i.UNSIGNED_SHORT&&(ut=i.R16UI),Q===i.UNSIGNED_INT&&(ut=i.R32UI),Q===i.BYTE&&(ut=i.R8I),Q===i.SHORT&&(ut=i.R16I),Q===i.INT&&(ut=i.R32I)),A===i.RG&&(Q===i.FLOAT&&(ut=i.RG32F),Q===i.HALF_FLOAT&&(ut=i.RG16F),Q===i.UNSIGNED_BYTE&&(ut=i.RG8),Q===i.UNSIGNED_SHORT&&Ut&&(ut=Ut.RG16_EXT),Q===i.SHORT&&Ut&&(ut=Ut.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ut=i.RG16UI),Q===i.UNSIGNED_INT&&(ut=i.RG32UI),Q===i.BYTE&&(ut=i.RG8I),Q===i.SHORT&&(ut=i.RG16I),Q===i.INT&&(ut=i.RG32I)),A===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),Q===i.UNSIGNED_INT&&(ut=i.RGB32UI),Q===i.BYTE&&(ut=i.RGB8I),Q===i.SHORT&&(ut=i.RGB16I),Q===i.INT&&(ut=i.RGB32I)),A===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ut=i.RGBA32UI),Q===i.BYTE&&(ut=i.RGBA8I),Q===i.SHORT&&(ut=i.RGBA16I),Q===i.INT&&(ut=i.RGBA32I)),A===i.RGB&&(Q===i.UNSIGNED_SHORT&&Ut&&(ut=Ut.RGB16_EXT),Q===i.SHORT&&Ut&&(ut=Ut.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ut=i.R11F_G11F_B10F)),A===i.RGBA){let dt=Rt?Cr:Me.getTransfer(mt);Q===i.FLOAT&&(ut=i.RGBA32F),Q===i.HALF_FLOAT&&(ut=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ut=dt===De?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&Ut&&(ut=Ut.RGBA16_EXT),Q===i.SHORT&&Ut&&(ut=Ut.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function v(U,A){let Q;return U?A===null||A===jn||A===fs?Q=i.DEPTH24_STENCIL8:A===Xn?Q=i.DEPTH32F_STENCIL8:A===er&&(Q=i.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===jn||A===fs?Q=i.DEPTH_COMPONENT24:A===Xn?Q=i.DEPTH_COMPONENT32F:A===er&&(Q=i.DEPTH_COMPONENT16),Q}function E(U,A){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==cn&&U.minFilter!==En?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function C(U){let A=new WeakRef(U);n.get(U).__ref=A,d.add(A),x.register(U,A,A)}function w(U){let A=n.get(U).__ref;A!==void 0&&(d.delete(A),x.unregister(A))}function I(U){k(U.target)}function D(U){N(U.target)}function k(U){U.removeEventListener("dispose",I),w(U),K(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&h.delete(U)}function N(U){U.removeEventListener("dispose",D),w(U),ft(U)}function W(){for(let U of d){let A=U.deref();A!==void 0&&(A.isRenderTarget===!0?N(A):k(A))}d.clear(),h.clear()}function K(U){let A=n.get(U);if(A.__webglInit===void 0)return;let Q=U.source,vt=f.get(Q);if(vt){let mt=vt[A.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&Y(U),Object.keys(vt).length===0&&f.delete(Q)}n.remove(U)}function Y(U){let A=n.get(U);i.deleteTexture(A.__webglTexture);let Q=U.source,vt=f.get(Q);delete vt[A.__cacheKey],o.memory.textures--}function ft(U){let A=n.get(U);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Q=U.depthTexture;if(Q&&Q.renderTarget===U&&k(Q),U.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(A.__webglFramebuffer[mt]))for(let Rt=0;Rt<A.__webglFramebuffer[mt].length;Rt++)i.deleteFramebuffer(A.__webglFramebuffer[mt][Rt]);else i.deleteFramebuffer(A.__webglFramebuffer[mt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[mt])}else{if(Array.isArray(A.__webglFramebuffer))for(let mt=0;mt<A.__webglFramebuffer.length;mt++)i.deleteFramebuffer(A.__webglFramebuffer[mt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let mt=0;mt<A.__webglColorRenderbuffer.length;mt++)A.__webglColorRenderbuffer[mt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[mt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let vt=U.textures;for(let mt=0,Rt=vt.length;mt<Rt;mt++){let Ut=n.get(vt[mt]);Ut.__webglTexture&&(i.deleteTexture(Ut.__webglTexture),o.memory.textures--),n.remove(vt[mt])}n.remove(U)}let st=0;function F(){st=0}function G(){return st}function tt(U){st=U}function ct(){let U=st;return U>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),st+=1,U}function O(U){let A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.mipmapsAutoUpdate),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function X(U,A){let Q=n.get(U);if(U.isVideoTexture&&ke(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Q.__version!==U.version){let vt=U.image;if(vt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(Q,U,A);return}}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+A)}function nt(U,A){let Q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){xt(Q,U,A);return}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+A)}function j(U,A){let Q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){xt(Q,U,A);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+A)}function at(U,A){let Q=n.get(U);if(U.version>0&&Q.__version!==U.version){Bt(Q,U,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+A)}let yt={[sa]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[ra]:i.MIRRORED_REPEAT},Wt={[cn]:i.NEAREST,[qu]:i.NEAREST_MIPMAP_NEAREST,[io]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[Ba]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},St={[$u]:i.NEVER,[th]:i.ALWAYS,[Ku]:i.LESS,[jc]:i.LEQUAL,[ju]:i.EQUAL,[Qc]:i.GEQUAL,[Qu]:i.GREATER,[tf]:i.NOTEQUAL};function te(U,A){if(A.type===Xn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===En||A.magFilter===Ba||A.magFilter===io||A.magFilter===Ii||A.minFilter===En||A.minFilter===Ba||A.minFilter===io||A.minFilter===Ii)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,yt[A.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,yt[A.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,yt[A.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,Wt[A.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,Wt[A.minFilter]),A.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,St[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===cn||A.minFilter!==io&&A.minFilter!==Ii||A.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function jt(U,A){let Q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",I),C(A));let vt=A.source,mt=f.get(vt);mt===void 0&&(mt={},f.set(vt,mt));let Rt=O(A);if(Rt!==U.__cacheKey){mt[Rt]===void 0&&(mt[Rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),mt[Rt].usedTimes++;let Ut=mt[U.__cacheKey];Ut!==void 0&&(mt[U.__cacheKey].usedTimes--,Ut.usedTimes===0&&Y(A)),U.__cacheKey=Rt,U.__webglTexture=mt[Rt].texture}return Q}function ht(U,A,Q){return Math.floor(Math.floor(U/Q)/A)}function Et(U,A,Q,vt){let Rt=U.updateRanges;if(Rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Q,vt,A.data);else{Rt.sort((z,pt)=>z.start-pt.start);let Ut=0;for(let z=1;z<Rt.length;z++){let pt=Rt[Ut],lt=Rt[z],It=pt.start+pt.count,bt=ht(lt.start,A.width,4),Pt=ht(pt.start,A.width,4);lt.start<=It+1&&bt===Pt&&ht(lt.start+lt.count-1,A.width,4)===bt?pt.count=Math.max(pt.count,lt.start+lt.count-pt.start):(++Ut,Rt[Ut]=lt)}Rt.length=Ut+1;let ut=e.getParameter(i.UNPACK_ROW_LENGTH),dt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let z=0,pt=Rt.length;z<pt;z++){let lt=Rt[z],It=Math.floor(lt.start/4),bt=Math.ceil(lt.count/4),Pt=It%A.width,Kt=Math.floor(It/A.width),he=bt,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Kt),e.texSubImage2D(i.TEXTURE_2D,0,Pt,Kt,he,Mt,Q,vt,A.data)}U.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ut),e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function xt(U,A,Q){let vt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(vt=i.TEXTURE_3D);let mt=jt(U,A),Rt=A.source;e.bindTexture(vt,U.__webglTexture,i.TEXTURE0+Q);let Ut=n.get(Rt);if(Rt.version!==Ut.__version||mt===!0){if(e.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap!="undefined"&&A.image instanceof ImageBitmap)===!1){let Mt=Me.getPrimaries(Me.workingColorSpace),Qt=A.colorSpace===Li?null:Me.getPrimaries(A.colorSpace),ce=A.colorSpace===Li||Mt===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let dt=_(A.image,!1,s.maxTextureSize);dt=Zt(A,dt);let Ct=r.convert(A.format,A.colorSpace),z=r.convert(A.type),pt=b(A.internalFormat,Ct,z,A.normalized,A.colorSpace,A.isVideoTexture);te(vt,A);let lt,It=A.mipmaps,bt=A.isVideoTexture!==!0,Pt=Ut.__version===void 0||mt===!0,Kt=Rt.dataReady,he=E(A,dt);if(A.isDepthTexture)pt=v(A.format===Pi,A.type),Pt&&(bt?e.texStorage2D(i.TEXTURE_2D,1,pt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,pt,dt.width,dt.height,0,Ct,z,null));else if(A.isDataTexture)if(It.length>0){bt&&Pt&&e.texStorage2D(i.TEXTURE_2D,he,pt,It[0].width,It[0].height);for(let Mt=0,Qt=It.length;Mt<Qt;Mt++)lt=It[Mt],bt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,lt.width,lt.height,Ct,z,lt.data):e.texImage2D(i.TEXTURE_2D,Mt,pt,lt.width,lt.height,0,Ct,z,lt.data);A.generateMipmaps=!1}else bt?(Pt&&e.texStorage2D(i.TEXTURE_2D,he,pt,dt.width,dt.height),Kt&&Et(A,dt,Ct,z)):e.texImage2D(i.TEXTURE_2D,0,pt,dt.width,dt.height,0,Ct,z,dt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){bt&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,he,pt,It[0].width,It[0].height,dt.depth);for(let Mt=0,Qt=It.length;Mt<Qt;Mt++)if(lt=It[Mt],A.format!==ti)if(Ct!==null)if(bt){if(Kt)if(A.layerUpdates.size>0){let ce=lh(lt.width,lt.height,A.format,A.type);for(let Ft of A.layerUpdates){let Ce=lt.data.subarray(Ft*ce/lt.data.BYTES_PER_ELEMENT,(Ft+1)*ce/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,Ft,lt.width,lt.height,1,Ct,Ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,lt.width,lt.height,dt.depth,Ct,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,pt,lt.width,lt.height,dt.depth,0,lt.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,lt.width,lt.height,dt.depth,Ct,z,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,pt,lt.width,lt.height,dt.depth,0,Ct,z,lt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{bt&&Pt&&e.texStorage2D(i.TEXTURE_2D,he,pt,It[0].width,It[0].height);for(let Mt=0,Qt=It.length;Mt<Qt;Mt++)lt=It[Mt],A.format!==ti?Ct!==null?bt?Kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,lt.width,lt.height,Ct,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,pt,lt.width,lt.height,0,lt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,lt.width,lt.height,Ct,z,lt.data):e.texImage2D(i.TEXTURE_2D,Mt,pt,lt.width,lt.height,0,Ct,z,lt.data)}else if(A.isDataArrayTexture)if(bt){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,he,pt,dt.width,dt.height,dt.depth),Kt)if(A.layerUpdates.size>0){let Mt=lh(dt.width,dt.height,A.format,A.type);for(let Qt of A.layerUpdates){let ce=dt.data.subarray(Qt*Mt/dt.data.BYTES_PER_ELEMENT,(Qt+1)*Mt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qt,dt.width,dt.height,1,Ct,z,ce)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Ct,z,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,pt,dt.width,dt.height,dt.depth,0,Ct,z,dt.data);else if(A.isData3DTexture)bt?(Pt&&e.texStorage3D(i.TEXTURE_3D,he,pt,dt.width,dt.height,dt.depth),Kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Ct,z,dt.data)):e.texImage3D(i.TEXTURE_3D,0,pt,dt.width,dt.height,dt.depth,0,Ct,z,dt.data);else if(A.isFramebufferTexture){if(Pt)if(bt)e.texStorage2D(i.TEXTURE_2D,he,pt,dt.width,dt.height);else{let Mt=dt.width,Qt=dt.height;for(let ce=0;ce<he;ce++)e.texImage2D(i.TEXTURE_2D,ce,pt,Mt,Qt,0,Ct,z,null),Mt>>=1,Qt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let Mt=i.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),dt.parentNode!==Mt){Mt.appendChild(dt),h.add(A),Mt.onpaint=Qt=>{let ce=Qt.changedElements;for(let Ft of h)ce.includes(Ft.image)&&(Ft.needsUpdate=!0)},Mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,dt);else{let ce=i.RGBA,Ft=i.RGBA,Ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ce,Ft,Ce,dt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(It.length>0){if(bt&&Pt){let Mt=ne(It[0]);e.texStorage2D(i.TEXTURE_2D,he,pt,Mt.width,Mt.height)}for(let Mt=0,Qt=It.length;Mt<Qt;Mt++)lt=It[Mt],bt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Ct,z,lt):e.texImage2D(i.TEXTURE_2D,Mt,pt,Ct,z,lt);A.generateMipmaps=!1}else if(bt){if(Pt){let Mt=ne(dt);e.texStorage2D(i.TEXTURE_2D,he,pt,Mt.width,Mt.height)}Kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,z,dt)}else e.texImage2D(i.TEXTURE_2D,0,pt,Ct,z,dt);M(A)&&A.mipmapsAutoUpdate===!0&&y(vt),Ut.__version=Rt.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Bt(U,A,Q){if(A.image.length!==6)return;let vt=jt(U,A),mt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Q);let Rt=n.get(mt);if(mt.version!==Rt.__version||vt===!0){e.activeTexture(i.TEXTURE0+Q);let Ut=Me.getPrimaries(Me.workingColorSpace),ut=A.colorSpace===Li?null:Me.getPrimaries(A.colorSpace),dt=A.colorSpace===Li||Ut===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Ct=A.isCompressedTexture||A.image[0].isCompressedTexture,z=A.image[0]&&A.image[0].isDataTexture,pt=[];for(let Ft=0;Ft<6;Ft++)!Ct&&!z?pt[Ft]=_(A.image[Ft],!0,s.maxCubemapSize):pt[Ft]=z?A.image[Ft].image:A.image[Ft],pt[Ft]=Zt(A,pt[Ft]);let lt=pt[0],It=r.convert(A.format,A.colorSpace),bt=r.convert(A.type),Pt=b(A.internalFormat,It,bt,A.normalized,A.colorSpace),Kt=A.isVideoTexture!==!0,he=Rt.__version===void 0||vt===!0,Mt=mt.dataReady,Qt=E(A,lt);te(i.TEXTURE_CUBE_MAP,A);let ce;if(A.isDepthTexture){if(Pt=v(A.format===Pi,A.type),he)if(Kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pt,lt.width,lt.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Pt,lt.width,lt.height,0,It,bt,null)}else if(Ct){Kt&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,Pt,lt.width,lt.height);for(let Ft=0;Ft<6;Ft++){ce=pt[Ft].mipmaps;for(let Ce=0;Ce<ce.length;Ce++){let Je=ce[Ce];A.format!==ti?It!==null?Kt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ce,0,0,Je.width,Je.height,It,Je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ce,Pt,Je.width,Je.height,0,Je.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ce,0,0,Je.width,Je.height,It,bt,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ce,Pt,Je.width,Je.height,0,It,bt,Je.data)}}}else{if(ce=A.mipmaps,Kt&&he){ce.length>0&&Qt++;let Ft=ne(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,Pt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(z){Kt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,pt[Ft].width,pt[Ft].height,It,bt,pt[Ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Pt,pt[Ft].width,pt[Ft].height,0,It,bt,pt[Ft].data);for(let Ce=0;Ce<ce.length;Ce++){let Yn=ce[Ce].image[Ft].image;Kt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ce+1,0,0,Yn.width,Yn.height,It,bt,Yn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ce+1,Pt,Yn.width,Yn.height,0,It,bt,Yn.data)}}else{Kt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,It,bt,pt[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Pt,It,bt,pt[Ft]);for(let Ce=0;Ce<ce.length;Ce++){let Je=ce[Ce];Kt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ce+1,0,0,It,bt,Je.image[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ce+1,Pt,It,bt,Je.image[Ft])}}}M(A)&&A.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Rt.__version=mt.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Tt(U,A,Q,vt,mt,Rt){let Ut=r.convert(Q.format,Q.colorSpace),ut=r.convert(Q.type),dt=b(Q.internalFormat,Ut,ut,Q.normalized,Q.colorSpace),Ct=n.get(A),z=n.get(Q);if(z.__renderTarget=A,!Ct.__hasExternalTextures){let pt=Math.max(1,A.width>>Rt),lt=Math.max(1,A.height>>Rt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,Rt,dt,pt,lt,A.depth,0,Ut,ut,null):e.texImage2D(mt,Rt,dt,pt,lt,0,Ut,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),At(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,mt,z.__webglTexture,0,Le(A)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,mt,z.__webglTexture,Rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(U,A,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,U),A.depthBuffer){let vt=A.depthTexture,mt=vt&&vt.isDepthTexture?vt.type:null,Rt=v(A.stencilBuffer,mt),Ut=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(A),Rt,A.width,A.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(A),Rt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,U)}else{let vt=A.textures;for(let mt=0;mt<vt.length;mt++){let Rt=vt[mt],Ut=r.convert(Rt.format,Rt.colorSpace),ut=r.convert(Rt.type),dt=b(Rt.internalFormat,Ut,ut,Rt.normalized,Rt.colorSpace);At(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(A),dt,A.width,A.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(A),dt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,dt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(U,A,Q){let vt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=n.get(A.depthTexture);mt.__renderTarget=A;let Rt=vt?A.depthTexture.image[0]:A.depthTexture.image;(!mt.__webglTexture||Rt.width!==A.width||Rt.height!==A.height)&&(Rt.width=A.width,Rt.height=A.height,A.depthTexture.needsUpdate=!0),vt?at(A.depthTexture,0):X(A.depthTexture,0);let Ut=mt.__webglTexture,ut=Le(A),dt=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,Ct=A.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ti)At(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,dt,Ut,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,dt,Ut,0);else if(A.depthTexture.format===Pi)At(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,dt,Ut,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,dt,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(U){let A=n.get(U),Q=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){let vt=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),vt){let mt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,vt.removeEventListener("dispose",mt)};vt.addEventListener("dispose",mt),A.__depthDisposeCallback=mt}A.__boundDepthTexture=vt}if(U.depthTexture&&!A.__autoAllocateDepthBuffer)if(Q)for(let vt=0;vt<6;vt++)Gt(A.__webglFramebuffer[vt],U,vt);else U.texture.mipmaps.length>0?Gt(A.__webglFramebuffer[0],U,0):Gt(A.__webglFramebuffer,U,0);else if(Q){A.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[vt]),A.__webglDepthbuffer[vt]===void 0)A.__webglDepthbuffer[vt]=i.createRenderbuffer(),$t(A.__webglDepthbuffer[vt],U,!1);else{let mt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=A.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,Rt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),$t(A.__webglDepthbuffer,U,!1);else{let mt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,Rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function de(U,A,Q){let vt=n.get(U);A!==void 0&&Tt(vt.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&le(U)}function ye(U){let A=U.texture,Q=n.get(U),vt=n.get(A);U.addEventListener("dispose",D),C(U);let mt=U.textures,Rt=U.isWebGLCubeRenderTarget===!0,Ut=mt.length>1;if(Ut||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=A.version,o.memory.textures++),Rt){Q.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(A.mipmaps.length>0){Q.__webglFramebuffer[ut]=[];for(let dt=0;dt<A.mipmaps.length;dt++)Q.__webglFramebuffer[ut][dt]=i.createFramebuffer()}else Q.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(A.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ut=0;ut<A.mipmaps.length;ut++)Q.__webglFramebuffer[ut]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let ut=0,dt=mt.length;ut<dt;ut++){let Ct=n.get(mt[ut]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&At(U)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ut=0;ut<mt.length;ut++){let dt=mt[ut];Q.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[ut]);let Ct=r.convert(dt.format,dt.colorSpace),z=r.convert(dt.type),pt=b(dt.internalFormat,Ct,z,dt.normalized,dt.colorSpace,U.isXRRenderTarget===!0),lt=Le(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,pt,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),$t(Q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),te(i.TEXTURE_CUBE_MAP,A);for(let ut=0;ut<6;ut++)if(A.mipmaps.length>0)for(let dt=0;dt<A.mipmaps.length;dt++)Tt(Q.__webglFramebuffer[ut][dt],U,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,dt);else Tt(Q.__webglFramebuffer[ut],U,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);M(A)?y(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let ut=0,dt=mt.length;ut<dt;ut++){let Ct=mt[ut],z=n.get(Ct),pt=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(pt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,z.__webglTexture),te(pt,Ct),Tt(Q.__webglFramebuffer,U,Ct,i.COLOR_ATTACHMENT0+ut,pt,0),M(Ct)&&y(pt)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ut=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,vt.__webglTexture),te(ut,A),A.mipmaps.length>0)for(let dt=0;dt<A.mipmaps.length;dt++)Tt(Q.__webglFramebuffer[dt],U,A,i.COLOR_ATTACHMENT0,ut,dt);else Tt(Q.__webglFramebuffer,U,A,i.COLOR_ATTACHMENT0,ut,0);M(A)?y(ut):A.mipmaps.length>0&&i.texParameteri(ut,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&le(U)}function V(U){let A=U.textures;for(let Q=0,vt=A.length;Q<vt;Q++){let mt=A[Q];if(M(mt)&&mt.mipmapsAutoUpdate===!0){let Rt=S(U),Ut=n.get(mt).__webglTexture;e.bindTexture(Rt,Ut),y(Rt),e.unbindTexture()}}}let qe=[];function ue(U){if(U.samples>0){if(At(U)===!1){let A=U.textures,Q=U.width,vt=U.height,mt=i.COLOR_BUFFER_BIT,Rt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(U),ut=A.length>1;if(ut)for(let Ct=0;Ct<A.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Ct=0;Ct<A.length;Ct++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ct]);let z=n.get(A[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,Q,vt,0,0,Q,vt,mt,i.NEAREST),c===!0&&(qe.length=0,qe.push(i.COLOR_ATTACHMENT0+Ct),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&qe.push(Rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let Ct=0;Ct<A.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ct]);let z=n.get(A[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,z,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){let A=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Le(U){return Math.min(s.maxSamples,U.samples)}function At(U){let A=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ke(U){let A=o.render.frame;u.get(U)!==A&&(u.set(U,A),U.update())}function Zt(U,A){let Q=U.colorSpace,vt=U.format,mt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Q!==Rr&&Q!==Li&&(Me.getTransfer(Q)===De?(vt!==ti||mt!==Pn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",Q)),A}function ne(U){return typeof HTMLImageElement!="undefined"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame!="undefined"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=ct,this.resetTextureUnits=F,this.getTextureUnits=G,this.setTextureUnits=tt,this.setTexture2D=X,this.setTexture2DArray=nt,this.setTexture3D=j,this.setTextureCube=at,this.rebindTextures=de,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=At,this.dispose=W}function Z_(i,t){function e(n,s=Li){let r,o=Me.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qc)return i.BYTE;if(n===Yc)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===za)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===$c)return i.ALPHA;if(n===Kc)return i.RGB;if(n===ti)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===Ga)return i.RED;if(n===Va)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===Wa)return i.RG_INTEGER;if(n===Xa)return i.RGBA_INTEGER;if(n===so||n===ro||n===oo||n===ao)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===so)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===so)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Ya||n===Za||n===Ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Ka||n===ja||n===Qa||n===tl||n===lo||n===el)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===Ka)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ja)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qa)return r.COMPRESSED_R11_EAC;if(n===tl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===lo)return r.COMPRESSED_RG11_EAC;if(n===el)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===il)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ll)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ul)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ml)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gl||n===xl||n===_l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===gl)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yl||n===vl||n===co||n===Ml)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var J_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$_=`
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

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hi({vertexShader:J_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends ai{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,p=null,f=null,d=null,x=typeof XRWebGLBinding!="undefined",m=new Sh,g={},_=e.getContextAttributes(),M=null,y=null,S=[],b=[],v=new wt,E=null,C=null,w=new fn;w.viewport=new Ge;let I=new fn;I.viewport=new Ge;let D=[w,I],k=new La,N=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let X=S[O];return X===void 0&&(X=new Vs,S[O]=X),X.getTargetRaySpace()},this.getControllerGrip=function(O){let X=S[O];return X===void 0&&(X=new Vs,S[O]=X),X.getGripSpace()},this.getHand=function(O){let X=S[O];return X===void 0&&(X=new Vs,S[O]=X),X.getHandSpace()};function K(O){let X=b.indexOf(O.inputSource);if(X===-1)return;let nt=S[X];nt!==void 0&&(nt.update(O.inputSource,O.frame,l||o),nt.dispatchEvent({type:O.type,data:O.inputSource}))}function Y(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ft);for(let O=0;O<S.length;O++){let X=b[O];X!==null&&(b[O]=null,S[O].disconnect(X))}N=null,W=null,m.reset();for(let O in g)delete g[O];if(t.setRenderTarget(M),f=null,p=null,h=null,s=null,y=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),C!==null){let O=C.camera;O.fov=C.fov,O.zoom=C.zoom,O.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ft),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,j=null,at=null;_.depth&&(at=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=_.stencil?Pi:Ti,j=_.stencil?fs:jn);let yt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(yt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new Fn(p.textureWidth,p.textureHeight,{format:ti,type:Pn,depthTexture:new Ai(p.textureWidth,p.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let nt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Fn(f.framebufferWidth,f.framebufferHeight,{format:ti,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ft(O){for(let X=0;X<O.removed.length;X++){let nt=O.removed[X],j=b.indexOf(nt);j>=0&&(b[j]=null,S[j].disconnect(nt))}for(let X=0;X<O.added.length;X++){let nt=O.added[X],j=b.indexOf(nt);if(j===-1){for(let yt=0;yt<S.length;yt++)if(yt>=b.length){b.push(nt),j=yt;break}else if(b[yt]===null){b[yt]=nt,j=yt;break}if(j===-1)break}let at=S[j];at&&at.connect(nt)}}function st(O,X){X===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(X.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let X=O.near,nt=O.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&(nt=m.depthFar)),k.near=I.near=w.near=X,k.far=I.far=w.far=nt,(N!==k.near||W!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),N=k.near,W=k.far),k.layers.mask=O.layers.mask|6,w.layers.mask=k.layers.mask&-5,I.layers.mask=k.layers.mask&-3;let j=O.parent,at=k.cameras;st(k,j);for(let yt=0;yt<at.length;yt++)st(at[yt],j);k.projectionMatrix.copy(w.projectionMatrix),k.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&O.isPerspectiveCamera&&(C={camera:O,fov:O.fov,zoom:O.zoom}),F(O,k,j)};function F(O,X,nt){nt===null?O.matrix.copy(X.matrixWorld):(O.matrix.copy(nt.matrixWorld),O.matrix.invert(),O.matrix.multiply(X.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(X.projectionMatrix),O.projectionMatrixInverse.copy(X.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=aa*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(O){c=O,p!==null&&(p.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(O){return g[O]};let G=null;function tt(O,X){if(u=X.getViewerPose(l||o),d=X,u!==null){let nt=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let j=!1;nt.length!==k.cameras.length&&(k.cameras.length=0,j=!0);for(let St=0;St<nt.length;St++){let te=nt[St],jt=null;if(f!==null)jt=f.getViewport(te);else{let Et=h.getViewSubImage(p,te);jt=Et.viewport,St===0&&(t.setRenderTargetTextures(y,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(y))}let ht=D[St];ht===void 0&&(ht=new fn,ht.layers.enable(St),ht.viewport=new Ge,D[St]=ht),ht.matrix.fromArray(te.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(te.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(jt.x,jt.y,jt.width,jt.height),St===0&&(k.matrix.copy(ht.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),j===!0&&k.cameras.push(ht)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let St=h.getDepthInformation(nt[0]);St&&St.isValid&&St.texture&&m.init(St,s.renderState)}if(at&&at.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let St=0;St<nt.length;St++){let te=nt[St].camera;if(te){let jt=g[te];jt||(jt=new zr,g[te]=jt);let ht=h.getCameraImage(te);jt.sourceTexture=ht}}}}for(let nt=0;nt<S.length;nt++){let j=b[nt],at=S[nt];j!==null&&at!==void 0&&at.update(j,X,l||o)}G&&G(O,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),d=null}let ct=new Of;ct.setAnimationLoop(tt),this.setAnimationLoop=function(O){G=O},this.dispose=function(){}}},K_=new ge,Yf=new oe;Yf.set(-1,0,0,0,1,0,0,0,1);function j_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,rh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),p(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,_,M):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===An&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===An&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(K_.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Yf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function p(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===An&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q_(i,t,e,n){let s={},r={};function o(_,M){let y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,M){let y=s[_.id];y===void 0&&(d(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",m));let S=M.program;n.updateUBOMapping(_,S);let b=t.render.frame;r[_.id]!==b&&(l(_),r[_.id]=b)}function c(_){let M=i.createBuffer(),y=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(_){let M=s[_.id],y=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,v=y.length;b<v;b++){let E=y[b];if(Array.isArray(E))for(let C=0,w=E.length;C<w;C++)u(E[C],b,C,S);else u(E,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,M,y,S){if(p(_,M,y,S)===!0){let b=_.__offset,v=_.value;if(Array.isArray(v)){let E=0;for(let C=0;C<v.length;C++){let w=v[C],I=x(w,!0);h(w,_.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function h(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function p(_,M,y,S){let b=_.value,v=M+"_"+y;if(Array.isArray(b)){S[v]===void 0&&(S[v]=[]);let E=S[v],C=!1;for(let w=0;w<b.length;w++)f(b[w],E,w)===!0&&(C=!0);return C}return f(b,S,v)}function f(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let S=M[y];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function d(_){let M=_.uniforms,y=0,S=16;for(let v=0,E=M.length;v<E;v++){let C=Array.isArray(M[v])?M[v]:[M[v]];for(let w=0,I=C.length;w<I;w++){let D=C[w],k=Array.isArray(D.value)?D.value:[D.value],N=Array.isArray(M[v])||Array.isArray(D.value),W=y;for(let Y=0,ft=k.length;Y<ft;Y++){let st=k[Y],F=x(st,N),G=y%S,tt=G%F.boundary,ct=G+tt;y+=tt,ct!==0&&S-ct<F.storage&&(y+=S-ct),Y===0&&(W=y),y+=F.storage}let K=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new K((y-W)/Float32Array.BYTES_PER_ELEMENT),D.__offset=W}}let b=y%S;return b>0&&(y+=S-b),_.__size=y,_.__cache={},this}function x(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var ty=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function ey(){return di===null&&(di=new Fr(ty,16,16,Ki,Qn),di.name="DFG_LUT",di.minFilter=En,di.magFilter=En,di.wrapS=ri,di.wrapT=ri,di.generateMipmaps=!1,di.needsUpdate=!0),di}var sr=class{constructor(t={}){let{canvas:e=nf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1,outputBufferType:f=Pn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=f,m=new Set([Xa,Wa,Va]),g=new Set([Pn,jn,er,fs,ka,Ha]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,b=null,v=[],E=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,I=!1,D=null,k=null,N=null,W=null;this._outputColorSpace=ln;let K=0,Y=0,ft=null,st=-1,F=null,G=new Ge,tt=new Ge,ct=null,O=new Jt(0),X=0,nt=e.width,j=e.height,at=1,yt=null,Wt=null,St=new Ge(0,0,nt,j),te=new Ge(0,0,nt,j),jt=!1,ht=new Xi,Et=new ua,xt=!1,Bt=!1,Tt=new ge,$t=new B,Gt=new Ge,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function ye(){return ft===null?at:1}let V=n;function qe(R,H){return e.getContext(R,H)}let ue,Le,At,ke,Zt,ne,U,A,Q,vt,mt,Rt,Ut,ut,dt,Ct,z,pt,lt,It,bt,Pt,Kt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",ce,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),V===null){let H="webgl2";if(V=qe(H,R),V===null)throw qe(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(R){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),se("WebGLRenderer: "+R.message),R}function he(){ue=new fx(V),ue.init(),bt=new Z_(V,ue),Le=new ex(V,ue,t,bt),At=new q_(V,ue),Le.reversedDepthBuffer&&p&&At.buffers.depth.setReversed(!0),k=V.createFramebuffer(),N=V.createFramebuffer(),W=V.createFramebuffer(),ke=new mx(V),Zt=new L_,ne=new Y_(V,ue,At,Zt,Le,bt,ke),U=new ux(w),A=new x0(V),Pt=new Qg(V,A),Q=new dx(V,A,ke,Pt),vt=new xx(V,Q,A,Pt,ke),pt=new gx(V,Le,ne),dt=new nx(Zt),mt=new P_(w,U,ue,Le,Pt,dt),Rt=new j_(w,Zt),Ut=new D_,ut=new k_(ue),z=new jg(w,U,At,vt,d,c),Ct=new X_(w,vt,Le),Kt=new Q_(V,ke,Le,At),lt=new tx(V,ue,ke),It=new px(V,ue,ke),ke.programs=mt.programs,w.capabilities=Le,w.extensions=ue,w.properties=Zt,w.renderLists=Ut,w.shadowMap=Ct,w.state=At,w.info=ke}x!==Pn&&(C=new yx(x,e.width,e.height,a,s,r));let Mt=new bh(w,V);this.xr=Mt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let R=ue.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ue.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(R){R!==void 0&&(at=R,this.setSize(nt,j,!1))},this.getSize=function(R){return R.set(nt,j)},this.setSize=function(R,H,it=!0){if(Mt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=R,j=H,e.width=Math.floor(R*at),e.height=Math.floor(H*at),it===!0&&(e.style.width=R+"px",e.style.height=H+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(nt*at,j*at).floor()},this.setDrawingBufferSize=function(R,H,it){nt=R,j=H,at=it,e.width=Math.floor(R*it),e.height=Math.floor(H*it),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(x===Pn){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(G)},this.getViewport=function(R){return R.copy(St)},this.setViewport=function(R,H,it,$){R.isVector4?St.set(R.x,R.y,R.z,R.w):St.set(R,H,it,$),At.viewport(G.copy(St).multiplyScalar(ye()).round())},this.getScissor=function(R){return R.copy(te)},this.setScissor=function(R,H,it,$){R.isVector4?te.set(R.x,R.y,R.z,R.w):te.set(R,H,it,$),At.scissor(tt.copy(te).multiplyScalar(ye()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(R){At.setScissorTest(jt=R)},this.setOpaqueSort=function(R){yt=R},this.setTransparentSort=function(R){Wt=R},this.getClearColor=function(R){return R.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,it=!0){let $=0;if(R){let et=!1;if(ft!==null){let Dt=ft.texture.format;et=m.has(Dt)}if(et){let Dt=ft.texture.type,Vt=g.has(Dt),Lt=z.getClearColor(),Ot=z.getClearAlpha(),Xt=Lt.r,ae=Lt.g,me=Lt.b;Vt?(_[0]=Xt,_[1]=ae,_[2]=me,_[3]=Ot,V.clearBufferuiv(V.COLOR,0,_)):(M[0]=Xt,M[1]=ae,M[2]=me,M[3]=Ot,V.clearBufferiv(V.COLOR,0,M))}else $|=V.COLOR_BUFFER_BIT}H&&($|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&($|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&V.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),z.dispose(),Ut.dispose(),ut.dispose(),ne.dispose(),Zt.dispose(),U.dispose(),vt.dispose(),Q.dispose(),Pt.dispose(),Kt.dispose(),mt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",L),Mt.removeEventListener("sessionend",Z),J.stop()};function Qt(R){R.preventDefault(),nh("WebGLRenderer: Context Lost."),I=!0}function ce(){nh("WebGLRenderer: Context Restored."),I=!1;let R=ke.autoReset,H=Ct.enabled,it=Ct.autoUpdate,$=Ct.needsUpdate,et=Ct.type;he(),ke.autoReset=R,Ct.enabled=H,Ct.autoUpdate=it,Ct.needsUpdate=$,Ct.type=et}function Ft(R){se("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ce(R){let H=R.target;H.removeEventListener("dispose",Ce),Je(H)}function Je(R){Yn(R),Zt.remove(R)}function Yn(R){let H=Zt.get(R).programs;H!==void 0&&(H.forEach(function(it){mt.releaseProgram(it)}),R.isShaderMaterial&&mt.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,it,$,et,Dt){H===null&&(H=le);let Vt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Lt=tn(R,H,it,$,et);At.setMaterial($,Vt);let Ot=it.index,Xt=1;if($.wireframe===!0){if(Ot=Q.getWireframeAttribute(it),Ot===void 0)return;Xt=2}let ae=it.drawRange,me=it.attributes.position,qt=ae.start*Xt,ve=(ae.start+ae.count)*Xt;Dt!==null&&(qt=Math.max(qt,Dt.start*Xt),ve=Math.min(ve,(Dt.start+Dt.count)*Xt)),Ot!==null?(qt=Math.max(qt,0),ve=Math.min(ve,Ot.count)):me!=null&&(qt=Math.max(qt,0),ve=Math.min(ve,me.count));let Ke=ve-qt;if(Ke<0||Ke===1/0)return;Pt.setup(et,$,Lt,it,Ot);let Be,Oe=lt;if(Ot!==null&&(Be=A.get(Ot),Oe=It,Oe.setIndex(Be)),et.isMesh)$.wireframe===!0?(At.setLineWidth($.wireframeLinewidth*ye()),Oe.setMode(V.LINES)):Oe.setMode(V.TRIANGLES);else if(et.isLine){let pn=$.linewidth;pn===void 0&&(pn=1),At.setLineWidth(pn*ye()),et.isLineSegments?Oe.setMode(V.LINES):et.isLineLoop?Oe.setMode(V.LINE_LOOP):Oe.setMode(V.LINE_STRIP)}else et.isPoints?Oe.setMode(V.POINTS):et.isSprite&&Oe.setMode(V.TRIANGLES);if(et.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Oe.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let pn=et._multiDrawStarts,Yt=et._multiDrawCounts,bn=et._multiDrawCount,Ne=Ot?A.get(Ot).bytesPerElement:1,Qi=Zt.get($).currentProgram.getUniforms();for(let mn=0;mn<bn;mn++)Qi.setValue(V,"_gl_DrawID",mn),Oe.render(pn[mn]/Ne,Yt[mn])}else if(et.isInstancedMesh)Oe.renderInstances(qt,Ke,et.count);else if(it.isInstancedBufferGeometry){let pn=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Yt=Math.min(it.instanceCount,pn);Oe.renderInstances(qt,Ke,Yt)}else Oe.render(qt,Ke)};function gr(R,H,it,$){D!==null&&R.isNodeMaterial&&D.setObject($,R),xt===!0&&dt.setState(R,it,!1),R.transparent===!0&&R.side===nn&&R.forceSinglePass===!1?(R.side=An,R.needsUpdate=!0,re(R,H,$),R.side=ui,R.needsUpdate=!0,re(R,H,$),R.side=nn):re(R,H,$)}this.compile=function(R,H,it=null){it===null&&(it=R),D!==null&&D.renderStart(R,H,it),b=ut.get(it),b.init(H),E.push(b),it.traverseVisible(function(et){et.isLight&&et.layers.test(H.layers)&&(b.pushLight(et),et.castShadow&&b.pushShadow(et))}),R!==it&&R.traverseVisible(function(et){et.isLight&&et.layers.test(H.layers)&&(b.pushLight(et),et.castShadow&&b.pushShadow(et))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),Bt=this.localClippingEnabled,xt=dt.init(this.clippingPlanes,Bt),xt===!0&&dt.setGlobalState(this.clippingPlanes,H),D!==null&&Ct.render(b.state.shadowsArray,it,H);let $=new Set;return R.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Dt=et.material;if(Dt)if(Array.isArray(Dt))for(let Vt=0;Vt<Dt.length;Vt++){let Lt=Dt[Vt];gr(Lt,it,H,et),$.add(Lt)}else gr(Dt,it,H,et),$.add(Dt)}),b=E.pop(),D!==null&&D.renderEnd(),$},this.compileAsync=function(R,H,it=null){let $=this.compile(R,H,it);return new Promise(et=>{function Dt(){if($.forEach(function(Vt){let Ot=Zt.get(Vt).currentProgram;(Ot===void 0||Ot.isReady())&&$.delete(Vt)}),$.size===0){et(R);return}setTimeout(Dt,10)}ue.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let T=null;function P(R){T&&T(R)}function L(){J.stop()}function Z(){J.start()}let J=new Of;J.setAnimationLoop(P),typeof self!="undefined"&&J.setContext(self),this.setAnimationLoop=function(R){T=R,Mt.setAnimationLoop(R),R===null?J.stop():J.start()},Mt.addEventListener("sessionstart",L),Mt.addEventListener("sessionend",Z),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(R,H);let it=Mt.enabled===!0&&Mt.isPresenting===!0,$=C!==null&&(ft===null||it)&&C.begin(w,ft);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(H),H=Mt.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,H,ft),b=ut.get(R,E.length),b.init(H),b.state.textureUnits=ne.getTextureUnits(),E.push(b),Tt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Et.setFromArrayCamera(H):ht.setFromProjectionMatrix(Tt,Gn,H.reversedDepth),Bt=this.localClippingEnabled,xt=dt.init(this.clippingPlanes,Bt),S=Ut.get(R,v.length),S.init(),v.push(S),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Vt=w.xr.getDepthSensingMesh();Vt!==null&&q(Vt,H,-1/0,w.sortObjects)}q(R,H,0,w.sortObjects),S.finish(),D!==null&&D.updateLights(b.state.lightsArray),w.sortObjects===!0&&S.sort(yt,Wt),de=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,de&&z.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),xt===!0&&dt.beginShadows();let et=b.state.shadowsArray;if(Ct.render(et,R,H),xt===!0&&dt.endShadows(),($&&C.hasRenderPass())===!1){let Vt=S.opaque,Lt=S.transmissive;if(b.setupLights(),H.isArrayCamera){let Ot=H.cameras;if(Lt.length>0)for(let Xt=0,ae=Ot.length;Xt<ae;Xt++){let me=Ot[Xt];ot(Vt,Lt,R,me)}de&&z.render(R);for(let Xt=0,ae=Ot.length;Xt<ae;Xt++){let me=Ot[Xt];rt(S,R,me,me.viewport)}}else Lt.length>0&&ot(Vt,Lt,R,H),de&&z.render(R),rt(S,R,H)}ft!==null&&Y===0&&(ne.updateMultisampleRenderTarget(ft),ne.updateRenderTargetMipmap(ft)),$&&C.end(w),R.isScene===!0&&R.onAfterRender(w,R,H),Pt.resetDefaultState(),st=-1,F=null,E.pop(),E.length>0?(b=E[E.length-1],ne.setTextureUnits(b.state.textureUnits),xt===!0&&dt.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,D!==null&&D.renderEnd()};function q(R,H,it,$){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)it=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Vt=H.isArrayCamera?Et:ht;if(!R.frustumCulled||R.intersectsFrustum(Vt)){$&&Gt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Tt);let Lt=vt.update(R),Ot=R.material;Ot.visible&&S.push(R,Lt,Ot,it,Gt.z,null,H)}}else if(R.isMesh||R.isLine||R.isPoints){let Vt=H.isArrayCamera?Et:ht;if(!R.frustumCulled||R.intersectsFrustum(Vt)){let Lt=vt.update(R),Ot=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Gt.copy(R.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Gt.copy(Lt.boundingSphere.center)),Gt.applyMatrix4(R.matrixWorld).applyMatrix4(Tt)),Array.isArray(Ot)){let Xt=Lt.groups;for(let ae=0,me=Xt.length;ae<me;ae++){let qt=Xt[ae],ve=Ot[qt.materialIndex];ve&&ve.visible&&S.push(R,Lt,ve,it,Gt.z,qt,H)}}else Ot.visible&&S.push(R,Lt,Ot,it,Gt.z,null,H)}}}let Dt=R.children;for(let Vt=0,Lt=Dt.length;Vt<Lt;Vt++)q(Dt[Vt],H,it,$)}function rt(R,H,it,$){let{opaque:et,transmissive:Dt,transparent:Vt}=R;b.setupLightsView(it),xt===!0&&dt.setGlobalState(w.clippingPlanes,it),$&&At.viewport(G.copy($)),et.length>0&&gt(et,H,it),Dt.length>0&&gt(Dt,H,it),Vt.length>0&&gt(Vt,H,it),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function ot(R,H,it,$){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[$.id]===void 0){let qt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[$.id]=new Fn(1,1,{generateMipmaps:!0,type:qt?Qn:Pn,minFilter:Ii,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Dt=b.state.transmissionRenderTarget[$.id],Vt=$.viewport||G;Dt.setSize(Vt.z*w.transmissionResolutionScale,Vt.w*w.transmissionResolutionScale);let Lt=w.getRenderTarget(),Ot=w.getActiveCubeFace(),Xt=w.getActiveMipmapLevel();w.setRenderTarget(Dt),w.getClearColor(O),X=w.getClearAlpha(),X<1&&w.setClearColor(16777215,.5),w.clear(),de&&z.render(it);let ae=w.toneMapping;w.toneMapping=fi;let me=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),b.setupLightsView($),xt===!0&&dt.setGlobalState(w.clippingPlanes,$),gt(R,it,$),ne.updateMultisampleRenderTarget(Dt),ne.updateRenderTargetMipmap(Dt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let ve=0,Ke=H.length;ve<Ke;ve++){let Be=H[ve],{object:Oe,geometry:pn,material:Yt,group:bn}=Be;if(Yt.side===nn&&Oe.layers.test($.layers)){let Ne=Yt.side;Yt.side=An,Yt.needsUpdate=!0,_t(Oe,it,$,pn,Yt,bn),Yt.side=Ne,Yt.needsUpdate=!0,qt=!0}}qt===!0&&(ne.updateMultisampleRenderTarget(Dt),ne.updateRenderTargetMipmap(Dt))}w.setRenderTarget(Lt,Ot,Xt),w.setClearColor(O,X),me!==void 0&&($.viewport=me),w.toneMapping=ae}function gt(R,H,it){let $=H.isScene===!0?H.overrideMaterial:null;for(let et=0,Dt=R.length;et<Dt;et++){let Vt=R[et],{object:Lt,geometry:Ot,group:Xt}=Vt,ae=Vt.material;ae.allowOverride===!0&&$!==null&&(ae=$),Lt.layers.test(it.layers)&&_t(Lt,H,it,Ot,ae,Xt)}}function _t(R,H,it,$,et,Dt){D!==null&&et.isNodeMaterial&&D.setObject(R,et),R.onBeforeRender(w,H,it,$,et,Dt),R.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),et.onBeforeRender(w,H,it,$,R,Dt),et.transparent===!0&&et.side===nn&&et.forceSinglePass===!1?(et.side=An,et.needsUpdate=!0,w.renderBufferDirect(it,H,$,et,R,Dt),et.side=ui,et.needsUpdate=!0,w.renderBufferDirect(it,H,$,et,R,Dt),et.side=nn):w.renderBufferDirect(it,H,$,et,R,Dt),R.onAfterRender(w,H,it,$,et,Dt)}function Ht(R){let H=0;for(let it of R)it.texture!==null&&H++;return H}function re(R,H,it){H.isScene!==!0&&(H=le);let $=Zt.get(R),et=b.state.lights,Dt=b.state.shadowsArray,Vt=et.state.version,Lt=mt.getParameters(R,et.state,Dt,H,it,b.state.lightProbeGridArray),Ot=mt.getProgramCacheKey(Lt),Xt=$.programs;$.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,$.fog=H.fog;let ae=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;$.envMap=U.get(R.envMap||$.environment,ae),$.envMapRotation=$.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Xt===void 0&&(R.addEventListener("dispose",Ce),Xt=new Map,$.programs=Xt,$.programVariants=new Map);let me=Xt.get(Ot);if(me!==void 0){if($.currentProgram===me&&$.lightsStateVersion===Vt)return Ye(R,Lt),me}else Lt.uniforms=mt.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,it,Lt),R.onBeforeCompile(Lt,w),me=mt.acquireProgram(Lt,Ot),Xt.set(Ot,me),$.uniforms=Lt.uniforms;let qt=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(qt.clippingPlanes=dt.uniform),Ye(R,Lt),$.needsLights=Ss(R),$.lightsStateVersion=Vt,$.needsLights&&(qt.ambientLightColor.value=et.state.ambient,qt.lightProbe.value=et.state.probe,qt.sunLights.value=et.state.sun,qt.sunLightShadows.value=et.state.sunShadow,qt.directionalLights.value=et.state.directional,qt.directionalLightShadows.value=et.state.directionalShadow,qt.spotLights.value=et.state.spot,qt.spotLightShadows.value=et.state.spotShadow,qt.rectAreaLights.value=et.state.rectArea,qt.ltc_1.value=et.state.rectAreaLTC1,qt.ltc_2.value=et.state.rectAreaLTC2,qt.pointLights.value=et.state.point,qt.pointLightShadows.value=et.state.pointShadow,qt.hemisphereLights.value=et.state.hemi,qt.sunShadowMatrix.value=et.state.sunShadowMatrix,qt.sunShadowCascade.value=et.state.sunShadowCascade,qt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,qt.spotLightMatrix.value=et.state.spotLightMatrix,qt.spotLightMap.value=et.state.spotLightMap,qt.pointShadowMatrix.value=et.state.pointShadowMatrix),$.numLightProbeGrids=Ht(b.state.lightProbeGridArray),$.currentProgram=me,$.uniformsList=null,me}function pe(R,H,it,$,et){let Dt=Zt.get(R),Vt=Dt.currentProgram.id+","+$+","+et,Lt=Dt.programVariants.get(Vt);return Lt===void 0?(Lt=re(R,H,it),Dt.programVariants.set(Vt,Lt)):(Dt.currentProgram=Lt,Dt.uniformsList=null,Dt.outputColorSpace=$,Dt.toneMapping=et),Lt}function Ie(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=ir.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Ye(R,H){let it=Zt.get(R);it.outputColorSpace=H.outputColorSpace,it.batching=H.batching,it.batchingColor=H.batchingColor,it.instancing=H.instancing,it.instancingColor=H.instancingColor,it.instancingMorph=H.instancingMorph,it.skinning=H.skinning,it.morphTargets=H.morphTargets,it.morphNormals=H.morphNormals,it.morphColors=H.morphColors,it.morphTargetsCount=H.morphTargetsCount,it.numClippingPlanes=H.numClippingPlanes,it.numIntersection=H.numClipIntersection,it.vertexAlphas=H.vertexAlphas,it.vertexTangents=H.vertexTangents,it.toneMapping=H.toneMapping}function tn(R,H,it,$,et){H.isScene!==!0&&(H=le),ne.resetTextureUnits();let Dt=H.fog,Vt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?H.environment:null,Lt=ft===null?w.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Me.workingColorSpace,Ot=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Xt=U.get($.envMap||Vt,Ot),ae=$.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,me=!!it.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),qt=!!it.morphAttributes.position,ve=!!it.morphAttributes.normal,Ke=!!it.morphAttributes.color,Be=fi;$.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Be=w.toneMapping);let Oe=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,pn=Oe!==void 0?Oe.length:0,Yt=Zt.get($),bn=b.state.lights;if(xt===!0&&(Bt===!0||R!==F)){let We=R===F&&$.id===st;dt.setState($,R,We)}let Ne=!1,Qi=!1;$.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==bn.state.version||et.isBatchedMesh&&Yt.batching===!1||!et.isBatchedMesh&&Yt.batching===!0||et.isBatchedMesh&&Yt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Yt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Yt.instancing===!1||!et.isInstancedMesh&&Yt.instancing===!0||et.isSkinnedMesh&&Yt.skinning===!1||!et.isSkinnedMesh&&Yt.skinning===!0||et.isInstancedMesh&&Yt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Yt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Yt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Yt.instancingMorph===!1&&et.morphTexture!==null||Yt.envMap!==Xt||$.fog===!0&&Yt.fog!==Dt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==dt.numPlanes||Yt.numIntersection!==dt.numIntersection)||Yt.vertexAlphas!==ae||Yt.vertexTangents!==me||Yt.morphTargets!==qt||Yt.morphNormals!==ve||Yt.morphColors!==Ke||Yt.morphTargetsCount!==pn||Yt.numLightProbeGrids!==Ht(b.state.lightProbeGridArray)?Ne=!0:(Yt.outputColorSpace!==Lt||Yt.toneMapping!==Be)&&(Qi=!0):(Ne=!0,Yt.__version=$.version);let mn=Yt.currentProgram;(Ne===!0||Qi===!0)&&(mn=Qi===!0?pe($,H,et,Lt,Be):re($,H,et),D&&$.isNodeMaterial&&D.onUpdateProgram($,mn,Yt));let To=!1,Oi=!1,ts=!1,Ae=mn.getUniforms(),un=Yt.uniforms;if(At.useProgram(mn.program)&&(To=!0,Oi=!0,ts=!0),$.id!==st&&(st=$.id,Oi=!0),To||F!==R){At.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ae.setValue(V,"projectionMatrix",R.projectionMatrix),Ae.setValue(V,"viewMatrix",R.matrixWorldInverse);let on=Ae.map.cameraPosition;on!==void 0&&on.setValue(V,$t.setFromMatrixPosition(R.matrixWorld)),Le.logarithmicDepthBuffer&&Ae.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ae.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),F!==R&&(F=R,Oi=!0,ts=!0)}if(Yt.needsLights&&(bn.state.sunShadowMap.length>0&&Ae.setValue(V,"sunShadowMap",bn.state.sunShadowMap,ne),bn.state.directionalShadowMap.length>0&&Ae.setValue(V,"directionalShadowMap",bn.state.directionalShadowMap,ne),bn.state.spotShadowMap.length>0&&Ae.setValue(V,"spotShadowMap",bn.state.spotShadowMap,ne),bn.state.pointShadowMap.length>0&&Ae.setValue(V,"pointShadowMap",bn.state.pointShadowMap,ne)),et.isSkinnedMesh){Ae.setOptional(V,et,"bindMatrix"),Ae.setOptional(V,et,"bindMatrixInverse");let We=et.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Ae.setValue(V,"boneTexture",We.boneTexture,ne))}et.isBatchedMesh&&(Ae.setOptional(V,et,"batchingTexture"),Ae.setValue(V,"batchingTexture",et._matricesTexture,ne),Ae.setOptional(V,et,"batchingIdTexture"),Ae.setValue(V,"batchingIdTexture",et._indirectTexture,ne),Ae.setOptional(V,et,"batchingColorTexture"),et._colorsTexture!==null&&Ae.setValue(V,"batchingColorTexture",et._colorsTexture,ne));let Zn=it.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&pt.update(et,it,mn),(Oi||Yt.receiveShadow!==et.receiveShadow)&&(Yt.receiveShadow=et.receiveShadow,Ae.setValue(V,"receiveShadow",et.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&H.environment!==null&&(un.envMapIntensity.value=H.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=ey()),Oi){if(Ae.setValue(V,"toneMappingExposure",w.toneMappingExposure),Yt.needsLights&&ii(un,ts),Dt&&$.fog===!0&&Rt.refreshFogUniforms(un,Dt),Rt.refreshMaterialUniforms(un,$,at,j,b.state.transmissionRenderTarget[R.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){let We=y,on=0;for(let _i of b.state.lightProbeGridArray)_i.texture!==null&&(We.textures[on]=_i.texture,We.min[on]=_i.boundingBox.min,We.max[on]=_i.boundingBox.max,We.resolution[on]=_i.resolution,on++);for(let _i in We)We[_i].length=on;un.probesSH.value=We.textures,un.probesMin.value=We.min,un.probesMax.value=We.max,un.probesResolution.value=We.resolution}ir.upload(V,Ie(Yt),un,ne)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ir.upload(V,Ie(Yt),un,ne),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ae.setValue(V,"center",et.center),Ae.setValue(V,"modelViewMatrix",et.modelViewMatrix),Ae.setValue(V,"normalMatrix",et.normalMatrix),Ae.setValue(V,"modelMatrix",et.matrixWorld),$.uniformsGroups!==void 0){let We=$.uniformsGroups;for(let on=0,_i=We.length;on<_i;on++){let Vh=We[on];Kt.update(Vh,mn),Kt.bind(Vh,mn)}}return mn}function ii(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.sunLights.needsUpdate=H,R.sunLightShadows.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function Ss(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ft},this.setRenderTargetTextures=function(R,H,it){let $=Zt.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Zt.get(R.texture).__webglTexture=H,Zt.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:it,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let it=Zt.get(R);it.__webglFramebuffer=H,it.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,it=0){ft=R,K=H,Y=it;let $=null,et=!1,Dt=!1;if(R){let Lt=Zt.get(R);if(Lt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(V.FRAMEBUFFER,Lt.__webglFramebuffer),G.copy(R.viewport),tt.copy(R.scissor),ct=R.scissorTest,At.viewport(G),At.scissor(tt),At.setScissorTest(ct),st=-1;return}else if(Lt.__webglFramebuffer===void 0)ne.setupRenderTarget(R);else if(Lt.__hasExternalTextures)ne.rebindTextures(R,Zt.get(R.texture).__webglTexture,Zt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ae=R.depthTexture;if(Lt.__boundDepthTexture!==ae){if(ae!==null&&Zt.has(ae)&&(R.width!==ae.image.width||R.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(R)}}let Ot=R.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Dt=!0);let Xt=Zt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xt[H])?$=Xt[H][it]:$=Xt[H],et=!0):R.samples>0&&ne.useMultisampledRTT(R)===!1?$=Zt.get(R).__webglMultisampledFramebuffer:Array.isArray(Xt)?$=Xt[it]:$=Xt,G.copy(R.viewport),tt.copy(R.scissor),ct=R.scissorTest}else G.copy(St).multiplyScalar(at).floor(),tt.copy(te).multiplyScalar(at).floor(),ct=jt;if(it!==0&&($=k),At.bindFramebuffer(V.FRAMEBUFFER,$)&&At.drawBuffers(R,$),At.viewport(G),At.scissor(tt),At.setScissorTest(ct),et){let Lt=Zt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+H,Lt.__webglTexture,it)}else if(Dt){let Lt=H;for(let Ot=0;Ot<R.textures.length;Ot++){let Xt=Zt.get(R.textures[Ot]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ot,Xt.__webglTexture,it,Lt)}}else if(R!==null&&it!==0){let Lt=Zt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Lt.__webglTexture,it)}st=-1};function Fe(R){let H=Zt.get(R);return(H.__readFormat!==R.format||H.__readType!==R.type)&&(H.__readFormat=R.format,H.__readType=R.type,H.__formatReadable=Le.textureFormatReadable(R.format),H.__typeReadable=Le.textureTypeReadable(R.type)),H}this.readRenderTargetPixels=function(R,H,it,$,et,Dt,Vt,Lt=0){if(!(R&&R.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ot=Ot[Vt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){At.bindFramebuffer(V.FRAMEBUFFER,Ot);try{let Xt=R.textures[Lt],ae=Xt.format,me=Xt.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Lt);let qt=Fe(Xt);if(qt.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-$&&it>=0&&it<=R.height-et&&V.readPixels(H,it,$,et,bt.convert(ae),bt.convert(me),Dt)}finally{let Xt=ft!==null?Zt.get(ft).__webglFramebuffer:null;At.bindFramebuffer(V.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(R,H,it,$,et,Dt,Vt,Lt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ot=Ot[Vt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(H>=0&&H<=R.width-$&&it>=0&&it<=R.height-et){At.bindFramebuffer(V.FRAMEBUFFER,Ot);let Xt=R.textures[Lt],ae=Xt.format,me=Xt.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Lt);let qt=Fe(Xt);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ve),V.bufferData(V.PIXEL_PACK_BUFFER,Dt.byteLength,V.STREAM_READ),V.readPixels(H,it,$,et,bt.convert(ae),bt.convert(me),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Ke=ft!==null?Zt.get(ft).__webglFramebuffer:null;At.bindFramebuffer(V.FRAMEBUFFER,Ke);let Be=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await rf(V,Be,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ve),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Dt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(ve),V.deleteSync(Be),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,it=0){let $=Math.pow(2,-it),et=Math.floor(R.image.width*$),Dt=Math.floor(R.image.height*$),Vt=H!==null?H.x:0,Lt=H!==null?H.y:0;ne.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,it,0,0,Vt,Lt,et,Dt),At.unbindTexture()},this.copyTextureToTexture=function(R,H,it=null,$=null,et=0,Dt=0){let Vt,Lt,Ot,Xt,ae,me,qt,ve,Ke,Be=R.isCompressedTexture?R.mipmaps[Dt]:R.image;if(it!==null)Vt=it.max.x-it.min.x,Lt=it.max.y-it.min.y,Ot=it.isBox3?it.max.z-it.min.z:1,Xt=it.min.x,ae=it.min.y,me=it.isBox3?it.min.z:0;else{let Ae=Math.pow(2,-et);Vt=Math.floor(Be.width*Ae),Lt=Math.floor(Be.height*Ae),R.isDataArrayTexture?Ot=Be.depth:R.isData3DTexture?Ot=Math.floor(Be.depth*Ae):Ot=1,Xt=0,ae=0,me=0}$!==null?(qt=$.x,ve=$.y,Ke=$.z):(qt=0,ve=0,Ke=0);let Oe=bt.convert(H.format),pn=bt.convert(H.type),Yt;H.isData3DTexture?(ne.setTexture3D(H,0),Yt=V.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ne.setTexture2DArray(H,0),Yt=V.TEXTURE_2D_ARRAY):(ne.setTexture2D(H,0),Yt=V.TEXTURE_2D),At.activeTexture(V.TEXTURE0),At.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,H.flipY),At.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),At.pixelStorei(V.UNPACK_ALIGNMENT,H.unpackAlignment);let bn=At.getParameter(V.UNPACK_ROW_LENGTH),Ne=At.getParameter(V.UNPACK_IMAGE_HEIGHT),Qi=At.getParameter(V.UNPACK_SKIP_PIXELS),mn=At.getParameter(V.UNPACK_SKIP_ROWS),To=At.getParameter(V.UNPACK_SKIP_IMAGES);At.pixelStorei(V.UNPACK_ROW_LENGTH,Be.width),At.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Be.height),At.pixelStorei(V.UNPACK_SKIP_PIXELS,Xt),At.pixelStorei(V.UNPACK_SKIP_ROWS,ae),At.pixelStorei(V.UNPACK_SKIP_IMAGES,me);let Oi=R.isDataArrayTexture||R.isData3DTexture,ts=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let Ae=Zt.get(R),un=Zt.get(H),Zn=Zt.get(Ae.__renderTarget),We=Zt.get(un.__renderTarget);At.bindFramebuffer(V.READ_FRAMEBUFFER,Zn.__webglFramebuffer),At.bindFramebuffer(V.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let on=0;on<Ot;on++)Oi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Zt.get(R).__webglTexture,et,me+on),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Zt.get(H).__webglTexture,Dt,Ke+on)),V.blitFramebuffer(Xt,ae,Xt+Vt,ae+Lt,qt,ve,qt+Vt,ve+Lt,V.DEPTH_BUFFER_BIT,V.NEAREST);At.bindFramebuffer(V.READ_FRAMEBUFFER,null),At.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(et!==0||R.isRenderTargetTexture||Zt.has(R)){let Ae=Zt.get(R),un=Zt.get(H);At.bindFramebuffer(V.READ_FRAMEBUFFER,N),At.bindFramebuffer(V.DRAW_FRAMEBUFFER,W);for(let Zn=0;Zn<Ot;Zn++)Oi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ae.__webglTexture,et,me+Zn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ae.__webglTexture,et),ts?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,un.__webglTexture,Dt,Ke+Zn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,un.__webglTexture,Dt),et!==0?V.blitFramebuffer(Xt,ae,Xt+Vt,ae+Lt,qt,ve,qt+Vt,ve+Lt,V.COLOR_BUFFER_BIT,V.NEAREST):ts?V.copyTexSubImage3D(Yt,Dt,qt,ve,Ke+Zn,Xt,ae,Vt,Lt):V.copyTexSubImage2D(Yt,Dt,qt,ve,Xt,ae,Vt,Lt);At.bindFramebuffer(V.READ_FRAMEBUFFER,null),At.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ts?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(Yt,Dt,qt,ve,Ke,Vt,Lt,Ot,Oe,pn,Be.data):H.isCompressedArrayTexture?V.compressedTexSubImage3D(Yt,Dt,qt,ve,Ke,Vt,Lt,Ot,Oe,Be.data):V.texSubImage3D(Yt,Dt,qt,ve,Ke,Vt,Lt,Ot,Oe,pn,Be):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Dt,qt,ve,Vt,Lt,Oe,pn,Be.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Dt,qt,ve,Be.width,Be.height,Oe,Be.data):V.texSubImage2D(V.TEXTURE_2D,Dt,qt,ve,Vt,Lt,Oe,pn,Be);At.pixelStorei(V.UNPACK_ROW_LENGTH,bn),At.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ne),At.pixelStorei(V.UNPACK_SKIP_PIXELS,Qi),At.pixelStorei(V.UNPACK_SKIP_ROWS,mn),At.pixelStorei(V.UNPACK_SKIP_IMAGES,To),Dt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&V.generateMipmap(Yt),At.unbindTexture()},this.initRenderTarget=function(R){Zt.get(R).__webglFramebuffer===void 0&&ne.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ne.setTextureCube(R,0):R.isData3DTexture?ne.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ne.setTexture2DArray(R,0):ne.setTexture2D(R,0),At.unbindTexture()},this.resetState=function(){K=0,Y=0,ft=null,At.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var hn="corner",Ue="curve",Al={"kamakura-72-v2":{baseY:.42,r:.6,hills:[[-7,-3.9,.85,.7]],tiles:{T00:{at:[-11.15,1.45]},T01:{at:[-12.31,1.45]},T02:{at:[-13.6,1.45],turn:hn},T03:{at:[-13.6,.124]},T04:{at:[-13.6,-1.073],rise:.1},T05:{at:[-13.6,-2.4],turn:hn},T06:{at:[-12.214,-2.4]},T07:{at:[-10.957,-2.4]},T08:{at:[-9.7,-2.4]},T09:{at:[-9.7,-3.66]},T10:{at:[-9.7,-5.05],turn:hn},T11:{at:[-11.1,-5.05]},T12:{at:[-12.5,-5.05],turn:hn},T13:{at:[-12.5,-6.75]},T14:{at:[-12.5,-8.29]},T15:{at:[-12.5,-9.83]},T16:{at:[-12.5,-11.5],turn:hn},T17:{at:[-11.085,-11.5]},T18:{at:[-11.215,-6.75]},T19:{at:[-9.8,-6.75],turn:hn},T20:{at:[-9.8,-8.42]},T21:{at:[-9.8,-9.96]},T22:{at:[-9.8,-11.5]},T23:{at:[-9.8,-13.135],rise:-.1},T24:{at:[-9.8,-14.9],turn:hn},T25:{at:[-8.2,-14.9]},T26:{at:[-6.735,-14.9]},T27:{at:[-5.268,-14.9]},T28:{at:[-3.8,-14.9]},T29:{at:[-2.35,-14.9]},T30:{at:[-.9,-14.5],turn:Ue},T31:{at:[.15,-13.45],turn:Ue},T32:{at:[.5,-12.05],turn:Ue},T33:{at:[.2,-10.62],turn:Ue},T34:{at:[-.78,-9.42]},T35:{at:[-1.87,-8.33],rise:.45},T36:{at:[-3,-7.2]},T37:{at:[-4.435,-7.2],rise:.42},T38:{at:[-6,-7.2],turn:hn},T39:{at:[-6,-5.43],rise:.48},T40:{at:[-6,-3.785]},T41:{at:[-6,-2.143],rise:-.5},T42:{at:[-3,-5.557]},T43:{at:[-3,-3.914]},T44:{at:[-3,-2.271],rise:.4},T45:{at:[-3,-.5],turn:hn},T46:{at:[-4.565,-.5]},T47:{at:[-6,-.5]},T48:{at:[-7.06,.56],rise:-.46},T49:{at:[-8.12,1.62],rise:-.39},T50:{at:[-9.18,2.68]},T51:{at:[-10.24,3.74]},T52:{at:[-11.2,4.7]},T53:{at:[-11.9,5.85],turn:Ue},T54:{at:[-11.75,7.2],turn:Ue},T55:{at:[-10.6,7.95],turn:Ue},T56:{at:[-9.15,7.97],turn:Ue},T57:{at:[-7.65,7.87],turn:Ue},T58:{at:[-6.12,7.9],turn:Ue},T59:{at:[-4.58,8.1],turn:Ue},T60:{at:[-3.04,8.3],turn:Ue},T61:{at:[-1.5,8.35],turn:Ue},T62:{at:[.04,8.3]},T63:{at:[1.56,8.3]},T64:{at:[3.2,8.3],turn:hn},T65:{at:[3.2,6.843]},T66:{at:[3.2,5.515]},T67:{at:[3.2,4.187]},T68:{at:[3.2,2.859]},T69:{at:[3.2,1.4],turn:hn},T70:{at:[1.5,1.4],turn:hn},T71:{at:[1.5,3]}},fences:[[["T36","T37","T38","T39","T40","T41","T47"],1],[["T43","T44","T45","T46"],-1],[["T47","T48","T49"],1]],scenery:{r304:[[-14.6,10.2],[-13.7,8.6],[-13.25,6.9],[-12.95,5.3],[-12,4.04],[-11,3.04],[-9.6,1.64],[-8.45,.49],[-7.85,-.9],[-7.75,-2.6],[-7.85,-4.7],[-8.1,-6.8],[-8.15,-9],[-7.5,-12],[-6.35,-14],[-6.02,-15.6],[-6.2,-19.5]],monorail:[[-8.55,-18.36],[-9.6,-18.26],[-10.9,-17.9],[-12.6,-16.9],[-15.2,-14.4],[-16.1,-9.6],[-16,-5.2],[-15.8,-.6],[-15.6,2.6],[-14.95,4.9],[-15.7,6.05],[-17,6.75],[-18.2,6.95],[-19.2,7]],stationWest:[-14.95,4.9],schools:{nishi:[-14.4,-4.25,[.2,-1.3]],tebiro:[-14.6,-7.6,[.2,-1.35]],kamakura:[-15.3,7.6,null],shichiri:[-7.9,5.4,[.1,-1.25]]}}}},or=Al["kamakura-72-v2"];Al["kamakura-82-v3"]={baseY:or.baseY,r:or.r,hills:or.hills.concat([[-1.7,-11.2,1.7,-1.35]]),tiles:Object.assign({},or.tiles,{T72:{at:[-12.5,-6.42]},T13:{at:[-12.5,-7.85]},T14:{at:[-12.5,-9.32]},T15:{at:[-12.5,-10.7]},T16:{at:[-12.5,-12.2],turn:hn},T17:{at:[-11.1,-12.2]},T18:{at:[-11.2,-7.85]},T19:{at:[-9.8,-7.85],turn:hn},T20:{at:[-9.8,-9.32]},T21:{at:[-9.8,-10.7]},T22:{at:[-9.8,-12.2]},T23:{at:[-9.8,-13.55],rise:-.1},T24:{at:[-9.8,-14.9],turn:hn},T25:{at:[-8.3,-14.9]},T26:{at:[-6.92,-14.9]},T27:{at:[-5.55,-14.9]},T28:{at:[-4.12,-14.9]},T29:{at:[-2.7,-14.9]},T73:{at:[-1.35,-14.9]},T30:{at:[0,-14.88],turn:Ue},T74:{at:[1.3,-14.5],turn:Ue},T31:{at:[2.12,-13.45],turn:Ue},T32:{at:[2.02,-12.12],turn:Ue},T75:{at:[1.14,-11.12],turn:Ue},T33:{at:[.15,-10.35]},T34:{at:[-.9,-9.3]},T35:{at:[-1.92,-8.28],rise:.45},T36:{at:[-3,-7.2]},T48:{at:[-6.98,.48],rise:-.38},T49:{at:[-7.9,1.4],rise:-.3},T76:{at:[-8.83,2.33],rise:-.17},T50:{at:[-9.76,3.26]},T51:{at:[-10.69,4.19]},T52:{at:[-11.6,5.1]},T77:{at:[-12.33,6.12],turn:Ue},T53:{at:[-12.42,7.35],turn:Ue},T54:{at:[-11.5,8.12],turn:Ue},T55:{at:[-10.3,8.17],turn:Ue},T78:{at:[-9.1,8.05],turn:Ue},T56:{at:[-7.92,7.92],turn:Ue},T57:{at:[-6.74,7.9],turn:Ue},T58:{at:[-5.56,8.05],turn:Ue},T59:{at:[-4.38,8.28],turn:Ue},T79:{at:[-3.2,8.52],turn:Ue},T60:{at:[-2.02,8.7],turn:Ue},T61:{at:[-.84,8.76],turn:Ue},T62:{at:[.4,8.76]},T63:{at:[1.65,8.76]},T64:{at:[3.2,8.76],turn:hn},T65:{at:[3.2,7.3]},T66:{at:[3.2,6.05]},T80:{at:[3.2,4.8]},T67:{at:[3.2,3.55]},T81:{at:[3.2,2.3]},T68:{at:[3.2,1.05]},T69:{at:[3.2,-.4],turn:hn},T70:{at:[1.62,-.4],turn:hn},T71:{at:[1.62,1.3]}}),fences:or.fences,scenery:Object.assign({},or.scenery,{r304:[[-15.1,10.2],[-14.3,8.7],[-13.85,7.2],[-13.6,5.9],[-12.85,4.75],[-11.8,3.75],[-9.6,1.64],[-8.45,.49],[-7.85,-.9],[-7.75,-2.6],[-7.85,-4.7],[-8.1,-6.8],[-8.15,-9],[-7.5,-12],[-6.5,-14],[-6.2,-15.6],[-6.25,-19.5]],kamakura:[-.3,1.5],temples:[[4.75,-13.9,-1.45,!0],[3.7,-10.4,-2.3,!1]]})};var td=jd(Jf()),ms=1.02,Ln=(ms-.9)/2,Qe=.194,Ah=.12,Rh=Qe-Ah;function ed(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Cl(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function $f(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=f=>f*f*(3-2*f),a=Cl(e,n),c=Cl(e+1,n),l=Cl(e,n+1),u=Cl(e+1,n+1),h=o(s),p=o(r);return a+(c-a)*h+(l-a)*p+(a-c-l+u)*h*p}var Ve=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},Ni=(i,t,e)=>i+(t-i)*e,wh=[[-4.6,-4.4,2.2,2.3],[-.2,-3.6,1.8,1.9],[3.8,-12.6,2.6,3.2],[-1.7,-11.2,1.7,2],[2.4,-17.8,2.6,3],[-11.1,-10.9,.9,.7],[-17.6,-12,3,3],[-17.2,-3,2.8,2.6],[-15.3,4.6,1.5,1.2],[-6.2,3.6,2.4,1.6],[-1.6,4.2,1.9,1.7],[-3.5,10.9,1.2,1.3],[4.7,-2.7,2,2.2],[8.4,1.8,3,3.2],[7.6,-6.6,3.4,3.6],[-12.4,-.4,1.6,.35]];function ze(i){return 10.2+.06*(i+14)+1.25*Math.exp(-Math.pow((i+3.5)/1.3,2))}function ny(i,t,e){let n=.32+.22*$f(i*.42+11,t*.42-7)+.1*$f(i*1.1,t*1.1);for(let[r,o,a,c]of wh){let l=((i-r)*(i-r)+(t-o)*(t-o))/(a*a);l<9&&(n+=c*Math.exp(-l))}if(e)for(let[r,o,a,c]of e)n+=c*Math.exp(-((i-r)**2+(t-o)**2)/(a*a));t<-18.5&&(n+=(-18.5-t)*.55),i>8.5&&(n+=(i-8.5)*.5),i<-18.5&&(n+=(-18.5-i)*.45);let s=t-ze(i);return s>0?.06-Math.min(s,6)*.32:.06+(n-.06)*Ve(0,-1.8,s)}var Pl=i=>({x:-i.z,z:i.x}),ps=.7,iy=.12,sy=.5,Kf=ms/2;function ry(i,t,e,n){let s=t.x*e.z-t.z*e.x>0?1:-1,r=Pl(t),o=Pl(e),a=h=>{let p=s*h;return Math.max(.05,p>0?Ni(n,iy,Math.min(1.2,p/Kf)):Ni(n,sy,-p/Kf))},c=ps-n+n*Math.PI/4,l=(h,p)=>{let f=h>1,d=f?2-h:h,x=a(p),m=s*p+x,g=ps-m,_=d*(g+x*Math.PI/4),M=f?{x:-e.x,z:-e.z}:t,y=f?o:r;if(_<=g)return{x:i.x-M.x*(ps-_)+y.x*p,z:i.z-M.z*(ps-_)+y.z*p};let S=(_-g)/x,b=i.x-M.x*m+y.x*(p+s*x),v=i.z-M.z*m+y.z*(p+s*x);return{x:b+x*(-s*y.x*Math.cos(S)+M.x*Math.sin(S)),z:v+x*(-s*y.z*Math.cos(S)+M.z*Math.sin(S))}};return{V:i,r:n,half:c,at:l,dir:h=>{let p=h>1?2-h:h,f=Math.max(0,(p*c-(ps-n))/n),d=h>1?Math.PI/2-f:f;return{x:t.x*Math.cos(d)+e.x*Math.sin(d),z:t.z*Math.cos(d)+e.z*Math.sin(d)}},side:s,mid:l(1,0),inward:{x:(e.x-t.x)*Math.SQRT1_2,z:(e.z-t.z)*Math.SQRT1_2}}}function oy(i,t,e,n){let s=Math.hypot(t.x-i.x,t.z-i.z),r=s*.95,o=64,a=f=>{let d=f*f,x=d*f,m=2*x-3*d+1,g=x-2*d+f,_=-2*x+3*d,M=x-d;return{x:m*i.x+g*r*e.x+_*t.x+M*r*n.x,z:m*i.z+g*r*e.z+_*t.z+M*r*n.z}},c=[0],l=a(0);for(let f=1;f<=o;f++){let d=a(f/o);c.push(c[f-1]+Math.hypot(d.x-l.x,d.z-l.z)),l=d}let u=c[o],h=f=>{let d=Math.max(0,Math.min(1,f))*u,x=0,m=o;for(;m-x>1;){let g=x+m>>1;c[g]<d?x=g:m=g}return(x+(d-c[x])/(c[m]-c[x]||1))/o},p=f=>{let d=a(Math.max(0,f-.002)),x=a(Math.min(1,f+.002)),m=x.x-d.x,g=x.z-d.z,_=Math.hypot(m,g)||1;return{x:m/_,z:g/_}};return{arc:u,uOf:h,at:(f,d)=>{let x=h(f),m=a(x);if(!d)return m;let g=Pl(p(x));return{x:m.x+g.x*d,z:m.z+g.z*d}},dir:f=>p(h(f))}}function ay(i,t,e){let n=new Map(i.map(o=>[o.id,e.get(o.id).length])),s=i.filter(o=>!n.get(o.id)),r=[];for(;s.length;){let o=s.shift();r.push(o);for(let a of o.next)n.set(a,n.get(a)-1),n.get(a)||s.push(t.get(a))}return r}function Ll(i){let t=Al[i.boardId]||null,e=(F,G)=>ny(F,G,t&&t.hills),n=t&&t.scenery||{},s=Object.assign({},cy,n,n.r304?{r304:go(n.r304)}:null),r=uy(s),o=new Map(i.tiles.map(F=>[F.id,[]]));for(let F of i.tiles)for(let G of F.next)o.get(G).push(F.id);let a=new Map,c=i.tiles;if(t){let F=tt=>{let[ct,O]=t.tiles[tt].at;return{x:ct,z:O}},G=(tt,ct)=>{let O=ct.x-tt.x,X=ct.z-tt.z,nt=Math.hypot(O,X)||1;return{x:O/nt,z:X/nt}};for(let tt of i.tiles)t.tiles[tt.id].turn==="corner"&&a.set(tt.id,ry(F(tt.id),G(F(o.get(tt.id)[0]),F(tt.id)),G(F(tt.id),F(tt.next[0])),t.r));c=i.tiles.map(tt=>{let ct=a.get(tt.id),O=ct?ct.mid:F(tt.id);return Object.assign({},tt,{anchor:{x:O.x,z:O.z}})})}let l=new Map(c.map(F=>[F.id,F])),u=F=>l.get(F).anchor,h=F=>a.has(F)?a.get(F).V:u(F),p=new Map;for(let F of c){let G=h(F.id),tt=(at,yt)=>{let Wt=0,St=0;for(let te of at){let jt=h(te),ht=(jt.x-G.x)*yt,Et=(jt.z-G.z)*yt,xt=t&&Math.hypot(ht,Et)||1;Wt+=ht/xt/at.length,St+=Et/xt/at.length}return{x:Wt,z:St}},ct=tt(F.next,1),O=tt(o.get(F.id),-1);if(t&&!t.tiles[F.id].turn&&F.next.length===1&&o.get(F.id).length===1){let at=t.tiles[o.get(F.id)[0]].turn==="curve",yt=t.tiles[F.next[0]].turn==="curve";yt&&!at?ct=O:at&&!yt&&(O=ct)}let X=ct.x+O.x,nt=ct.z+O.z,j=Math.hypot(X,nt)||1;p.set(F.id,{x:X/j,z:nt/j})}let f=[],d=new Map;for(let F of c)for(let G of F.next){let tt=a.get(F.id),ct=a.get(G),O=F.anchor,X=u(G),nt;if(!t||t.tiles[F.id].turn==="curve"||t.tiles[G].turn==="curve")nt=oy(O,X,p.get(F.id),p.get(G));else{let at=h(F.id),yt=h(G),Wt=Math.hypot(yt.x-at.x,yt.z-at.z),St={x:(yt.x-at.x)/Wt,z:(yt.z-at.z)/Wt},te=Pl(St),jt=tt?tt.half:0,ht=ct?ct.half:0,Et=tt?ps:0,xt=Wt-Et-(ct?ps:0),Bt=jt+xt+ht;nt={arc:Bt,uOf:Tt=>Tt,at:(Tt,$t=0)=>{let Gt=Tt*Bt;if(Gt<jt)return tt.at(1+Gt/jt,$t);if(Gt>jt+xt&&ht)return ct.at((Gt-jt-xt)/ht,$t);let le=Et+Gt-jt;return{x:at.x+St.x*le+te.x*$t,z:at.z+St.z*le+te.z*$t}},dir:Tt=>{let $t=Tt*Bt;return $t<jt?tt.dir(1+$t/jt):$t>jt+xt&&ht?ct.dir(($t-jt-xt)/ht):St}}}let j={from:F.id,to:G,len:Math.hypot(X.x-O.x,X.z-O.z),arc:nt.arc,plan:nt};f.push(j),d.set(F.id+">"+G,j)}let x=new Map,m=new Map;if(t){let F=tt=>{let ct=o.get(tt).map(X=>d.get(X+">"+tt).arc/2),O=l.get(tt).next.map(X=>d.get(tt+">"+X).arc/2);return[ct[0]||0,O[0]||0]},G=new Map([[c[0].id,t.baseY]]);for(let tt of ay(c,l,o)){let ct=G.get(tt.id),O=t.tiles[tt.id].rise||0,[X,nt]=F(tt.id);m.set(tt.id,O/(X+nt||1)),x.set(tt.id,ct+O*X/(X+nt||1));for(let j of tt.next)G.set(j,ct+O)}}else{for(let F of c){let{x:G,z:tt}=F.anchor,ct=e(G,tt)*2,O=2;for(let X=0;X<8;X++){let nt=X/8*Math.PI*2;ct+=e(G+Math.cos(nt)*.9,tt+Math.sin(nt)*.9),O+=1}x.set(F.id,Math.max(.18,ct/O))}for(let F=0;F<2;F++){let G=new Map;for(let tt of c){let ct=tt.next.concat(o.get(tt.id)),O=x.get(tt.id)*2;for(let X of ct)O+=x.get(X);G.set(tt.id,O/(2+ct.length))}for(let[tt,ct]of G)x.set(tt,ct)}for(let F of c)m.set(F.id,0)}let g=.12;for(let F of f){let{plan:G,arc:tt}=F,ct=x.get(F.from),O=x.get(F.to),X=m.get(F.from),nt=m.get(F.to),j=t?at=>{let yt=at*tt,Wt=yt-tt/2,St=Wt<=-g?0:Wt>=g?Wt:(Wt+g)**2/(4*g);return ct+X*yt+(nt-X)*St}:at=>Ni(ct,O,Ve(0,1,G.uOf(at)));F.atF=(at,yt)=>{let Wt=Math.max(0,Math.min(1,at)),St=G.at(Wt,yt);return St.y=j(Wt),St},F.dirF=at=>G.dir(Math.max(0,Math.min(1,at))),F.gradF=at=>{let yt=Math.max(0,at-.02),Wt=Math.min(1,at+.02);return(j(Wt)-j(yt))/((Wt-yt)*tt||1)},F.uOf=G.uOf,F.at=F.atF,F.dir=F.dirF}let _=[];for(let F of f){let G=Math.max(8,Math.ceil(F.len/.12));for(let tt=0;tt<=G;tt++){let ct=F.at(tt/G);_.push(ct)}}for(let[F,G]of a)_.push({x:G.V.x,y:x.get(F),z:G.V.z});let M=1,y=new Map,S=(F,G)=>F*10007+G;for(let F of _){let G=S(Math.floor(F.x/M),Math.floor(F.z/M));y.has(G)||y.set(G,[]),y.get(G).push(F)}function b(F,G,tt=3){let ct=Math.floor(F/M),O=Math.floor(G/M),X=1/0,nt=0;for(let j=-tt;j<=tt;j++)for(let at=-tt;at<=tt;at++){let yt=y.get(S(ct+j,O+at));if(yt)for(let Wt of yt){let St=(Wt.x-F)*(Wt.x-F)+(Wt.z-G)*(Wt.z-G);St<X&&(X=St,nt=Wt.y)}}return{d:Math.sqrt(X),y:nt}}function v(F,G){let tt=Math.floor(F/M),ct=Math.floor(G/M),O=0,X=0;for(let nt=-3;nt<=3;nt++)for(let j=-3;j<=3;j++){let at=y.get(S(tt+nt,ct+j));if(at)for(let yt of at){let Wt=(yt.x-F)**2+(yt.z-G)**2+.01,St=1/(Wt*Wt*Wt);O+=yt.y*St,X+=St}}return O/X}function E(F,G){let tt=e(F,G),ct=b(F,G);return ct.d===1/0?tt:(t&&ct.d>.75+Ln&&ct.d<2.1&&(ct.y=Ni(ct.y,v(F,G),Ve(.75+Ln,1+Ln,ct.d))),Ni(ct.y-.02,tt,Ve((t?.82:.62)+Ln,2.1,ct.d)))}let C=new Map;r.beds.forEach((F,G)=>{let tt=Rn(F.pts,.15),ct=(nt,j)=>nt.map((at,yt)=>{let Wt=0;for(let St=-j;St<=j;St++)Wt+=nt[Math.max(0,Math.min(nt.length-1,yt+St))];return Wt/(j*2+1)}),O=tt.map(nt=>{let j=0;for(let at of[-.5,-.25,0,.25,.5])j+=E(nt.x-nt.dz*at,nt.z+nt.dx*at);return j/5});if(F.cap){let nt=F.cap*.15;for(let j=1;j<O.length;j++)O[j]=Math.min(O[j],O[j-1]+nt);for(let j=O.length-2;j>=0;j--)O[j]=Math.min(O[j],O[j+1]+nt)}let X=ct(ct(O,6),F.soft||1);F.line=tt.map((nt,j)=>({x:nt.x,z:nt.z,dx:nt.dx,dz:nt.dz,y:Math.max(F.min||.07,X[j]),line:G,flat:F.flat||.5}));for(let nt of F.line){let j=S(Math.floor(nt.x/M),Math.floor(nt.z/M));C.has(j)||C.set(j,[]),C.get(j).push(nt)}});for(let F of r.tunnels){let G=r.beds[F.bed].line;F.y=G[F.end?G.length-1:0].y}function w(F,G){let tt=Math.floor(F/M),ct=Math.floor(G/M),O=new Map;for(let at=-2;at<=2;at++)for(let yt=-2;yt<=2;yt++){let Wt=C.get(S(tt+at,ct+yt));if(Wt)for(let St of Wt){let te=Math.max(0,Math.hypot(St.x-F,St.z-G)-St.flat+.5),jt=O.get(St.line);(!jt||te<jt.d)&&O.set(St.line,{d:te,y:St.y})}}let X=1/0,nt=0,j=0;for(let at of O.values()){let yt=1/(at.d**4+.004);X=Math.min(X,at.d),nt+=at.y*yt,j+=yt}return{d:X,y:j?nt/j:0}}let I=(F,G,tt)=>({u:(G-F.x)*F.dx+(tt-F.z)*F.dz,a:Math.abs((tt-F.z)*F.dx-(G-F.x)*F.dz)});function D(F,G,tt){for(let ct of r.tunnels){let{u:O,a:X}=I(ct,G,tt),nt=Math.max(0,X-ct.w/2);if(O<.3||O>ct.len||nt>2.4)continue;let j=Ve(.34,.62,O-.6*nt)*(1-Ve(.25,2.4,nt))*(1-Ve(ct.len*.5,ct.len,O))*Ve(.75+Ln,1.5,b(G,tt).d);F=Math.max(F,Ni(F,ct.y+ct.h+.3+.55*Ve(.5,2.4,O),j))}return F}let k=[];function N(F,G){let tt=G-ze(F),ct=tt>-.15&&tt<1.2?Math.max(W(F,G),.13-.27*Math.max(0,tt)):W(F,G),O=null,X=.45;for(let nt of k){let j=Math.max(Math.abs(F-nt.x),Math.abs(G-nt.z))-nt.half;j<X&&(X=j,O=nt)}return O?Ni(ct,Ni(O.y,ct,Ve(.12,.45,X)),Ve((t?.68:.58)+Ln,(t?.82:.72)+Ln,b(F,G,1).d)):ct}function W(F,G){let tt=E(F,G),ct=w(F,G);if(!(ct.d<1.5))return D(tt,F,G);let O=b(F,G),X=1-Ve(.55+Ln,.8+Ln,O.d),nt=Math.max(Ve(.5,1.5,ct.d),X);for(let j of r.tunnels){let{u:at,a:yt}=I(j,F,G);at>.34&&at<j.len&&yt<j.w/2+2&&(nt=Math.max(nt,Ve(.34,.7,at)))}return D(Ni(ct.y-.01,tt,nt),F,G)}function K(F,G){let tt=null,ct=1/0;for(let O of c){let X=(O.anchor.x-F)**2+(O.anchor.z-G)**2;X<ct&&(ct=X,tt=O)}return{tile:tt,d:Math.sqrt(ct)}}let Y=c.map(F=>F.anchor.x),ft=c.map(F=>F.anchor.z),st={minX:Math.min(...Y),maxX:Math.max(...Y),minZ:Math.min(...ft),maxZ:Math.max(...ft)};return{def:i,tiles:c,byId:l,prev:o,tileY:x,slope:m,tangent:p,corners:a,street:!!t,scenery:s,net:r,fences:t&&t.fences||[],hills:t?wh.concat(t.hills):wh,edges:f,edgeMap:d,samples:_,nearestPath:b,height:N,nearestTile:K,bounds:st,flats:k,edge:(F,G)=>d.get(F+">"+G)||null,tilePos:F=>{let G=l.get(F);return{x:G.anchor.x,y:x.get(F),z:G.anchor.z}}}}function go(i,t=8){let e=[];for(let n=0;n<i.length-1;n++){let s=i[Math.max(0,n-1)],r=i[n],o=i[n+1],a=i[Math.min(i.length-1,n+2)];for(let c=0;c<t;c++){let l=c/t,u=h=>.5*(2*r[h]+(o[h]-s[h])*l+(2*s[h]-5*r[h]+4*o[h]-a[h])*l*l+(3*r[h]-s[h]-3*o[h]+a[h])*l*l*l);e.push([u(0),u(1)])}}return e.push(i[i.length-1]),e}var jf={r304:go([[-14.8,10.2],[-14.2,6.9],[-12.6,3.05],[-10.95,.1],[-8.6,-1.7],[-8.15,-4.5],[-8.9,-7.1],[-8.2,-9],[-7.5,-12],[-6.35,-14.3],[-6.2,-19.5]]),wakamiya:[[4.95,ze(4.95)-.62],[4.95,-.1]]},ly=[[-8.55,-18.36],[-9.6,-18.26],[-10.9,-17.9],[-12.6,-16.9],[-15.2,-14.4],[-16.2,-9.6],[-15.9,-5.2],[-15.6,-.6],[-14.4,2.4],[-14.3,5],[-15.7,6.05],[-17,6.75],[-18.2,6.95],[-19.2,7]],cy={r304:jf.r304,wakamiya:jf.wakamiya,monorail:ly,stationWest:[-14.3,5],kamakura:[-.3,3.2],temples:[[1.9,-14.9,.4,!0],[2.6,-10.2,-.3,!1]],schools:{nishi:[-14.3,-4.3,[.3,1.25]],tebiro:[-14.6,-7.6,[.2,-1.35]],kamakura:[-14.7,7,null],shichiri:[-8.4,5.2,[.1,-1.25]]}};function nd(i,t=-19.2,e=9.6,n=.3){let s=[];for(let r=t;r<=e;r+=n)s.push([r,ze(r)-i]);return s}var Qf=[-19.2,9.6],Eh=.62,Th=1.32,hy=.95;function uy(i){let[t,e]=Qf,n=(m,g=t,_=e)=>{let M=Math.ceil((_-g)/.3),y=[];for(let S=0;S<=M;S++){let b=g+(_-g)*S/M;y.push([b,ze(b)-m])}return y},s=(m,g)=>m.reduce((_,M)=>Math.abs(M[1]-g)<Math.abs(_[1]-g)?M:_),r=i.r304[0][0],o=[-6.25,-16.35];i.r304=[[r,ze(r)-Eh]].concat(i.r304.filter(m=>m[1]<ze(m[0])-Eh-.3&&m[1]>o[1]+.3),[o]);let a=go([s(i.r304,-11.2),[-6.3,-10.95],[-4.75,-10.7],[-3.95,-11.3],[-3.95,-12.5],[-4.7,-13.15],[-5.9,-13.2],s(i.r304,-13.2)]),c=n(Eh),l=n(Th),u=go([[-16.6,-19.8],[-14.2,-19.45],[-10.5,-19.38],[-6.6,-19.38],[-2.4,-19.34],[.4,-19.3]]),h=go([[-.86,-2.3],[-1.02,-1],[-1.1,.3],[-1.1,2.2],[-1.1,4],[-1.1,5.6],[-1.2,7.2],[-1.62,8.75],[-2.4,9.85],[-3.35,ze(-3.35)-Th-.12],[-4.1,ze(-4.1)-Th]]),p=[{pts:i.r304,flat:.66},{pts:[i.wakamiya[0],[4.95,-.9]],flat:.62},{pts:a,flat:.62},{pts:n(hy),flat:.86,min:.2,soft:9},{pts:u,soft:6,flat:.62,cap:.14},{pts:h,soft:5,flat:.62,cap:.16}],f=(m,g,_)=>{let M=p[m].pts,y=g?M[M.length-1]:M[0],S=g?M[M.length-2]:M[1],b=Math.hypot(y[0]-S[0],y[1]-S[1]);return Object.assign({bed:m,end:g,x:y[0],z:y[1],dx:(y[0]-S[0])/b,dz:(y[1]-S[1])/b,holes:[[y,.25]]},_)},d=m=>[[m?c[c.length-1]:c[0],.36],[m?l[l.length-1]:l[0],.23]],x=[f(3,0,{w:1.86,h:.86,len:6,holes:d(0)}),f(3,1,{w:1.86,h:.86,len:6,holes:d(1)}),f(4,0,{w:1,h:.78,len:4}),f(4,1,{w:1,h:.78,len:4}),f(5,0,{w:.95,h:.74,len:3})];return{roads:[{pts:i.r304,w:.56,cut:[.75,.9]},{pts:i.wakamiya,w:.6,cut:[.75,0]},{pts:c,w:.62,cut:[0,0]},{pts:a,w:.46,cut:[.6,.6]}],rails:[l,u,h],coast:c,coastRail:l,main:u,kama:h,loop:a,plaza:o,beds:p,tunnels:x,coastX:Qf}}function Rn(i,t){let e=[],n=0;for(let o=0;o<i.length-1;o++){let[a,c]=i[o],[l,u]=i[o+1],h=Math.hypot(l-a,u-c);h<1e-6||(e.push({x0:a,z0:c,dx:(l-a)/h,dz:(u-c)/h,l:h,start:n}),n+=h)}let s=[],r=0;for(let o=0;o<=n+1e-6;o+=t){for(;r<e.length-1&&o>e[r].start+e[r].l;)r++;let a=e[r],c=Math.min(a.l,o-a.start);s.push({x:a.x0+a.dx*c,z:a.z0+a.dz*c,dx:a.dx,dz:a.dz,s:o})}return s}var Di={start:{fill:"#ffe489",ink:"#2c2a10",border:"#245d40"},goal:{fill:"#ffe489",ink:"#2c2a10",border:"#c23b26"},moneyPlus:{fill:"#f3bd35",ink:"#3a2a04"},moneyMinus:{fill:"#ee735a",ink:"#3a0c04",pill:"#7f1a0e"},pay:{fill:"#58bd80",ink:"#062d19",pill:"#0b4a2a"},job:{fill:"#64aee2",ink:"#05263f"},training:{fill:"#8cc7ec",ink:"#05263f"},card:{fill:"#f08fb0",ink:"#470d25"},talk:{fill:"#c3d0da",ink:"#1f2e3b"},chance:{fill:"#bda2ea",ink:"#2a1056"},fork:{fill:"#fff3c4",ink:"#173d26",border:"#1f6b3a"},house:{fill:"#d0a06a",ink:"#331d07",border:"#7a4a1c"},maintenance:{fill:"#dcb48a",ink:"#3a2109"},treasure:{fill:"#f09a2e",ink:"#3b1d00",border:"#8a4b06"},insurance:{fill:"#23827f",ink:"#ffffff",pill:"#0c3f3e"},accident:{fill:"#f08e74",ink:"#3a0c04",pill:"#7f1a0e"},stock:{fill:"#41609f",ink:"#ffffff",pill:"#1a2f5c"}};function ar(i){return i.type==="money"?i.delta>=0?"moneyPlus":"moneyMinus":i.type}var id={start:"station",goal:"flag",money:"coin",talk:"talk",pay:"pay",chance:"dice",job:"job",fork:"fork",house:"house",training:"study",maintenance:"wrench",card:"card",treasure:"chest",insurance:"shield",accident:"alert",stock:"stock"},Il={fmt:i=>i+"\u4E07",signed:i=>(i>0?"+":"\u2212")+Math.abs(i)+"\u4E07"},Nl=i=>i&&i.currency==="USD"?td.default.usd:Il;function sd(i,t=Il){switch(i.type){case"money":return t.signed(i.delta);case"pay":return"\u7D66\u6599";case"chance":return t===Il?"+"+i.win+"\uFF0F\u2212"+Math.abs(i.lose):t.signed(i.win)+" / "+t.signed(-Math.abs(i.lose));case"training":return i.salaryBonus?t.signed(-i.cost)+" \u7D66\u6599+"+(t===Il?i.salaryBonus:t.fmt(i.salaryBonus)):"\u7814\u4FEE";case"maintenance":return"\u7DAD\u6301\u8CBB";case"card":return"\u30AB\u30FC\u30C9";case"talk":return"\u30C8\u30FC\u30AF";case"job":case"fork":case"house":return"STOP";case"goal":return"GOAL";case"start":return"START";case"treasure":return"\u304A\u5B9D";case"insurance":return"\u4FDD\u967A";case"accident":return"\u5099\u3048\u78BA\u8A8D";case"stock":return"\u682A\u53D6\u5F15"}return""}var Ch={west:"#1f8a80",tebiro:"#3b73b0",ofuna:"#7660ad",kitakamakura:"#a8693f",yama:"#4d8f4f",coastwest:"#c4664a",shichiri:"#25809a",central:"#946238"},Ih={west:"#8cc35a",tebiro:"#74b552",ofuna:"#7fb257",kitakamakura:"#a7ad57",yama:"#86c05a",coastwest:"#80b955",shichiri:"#86bc58",central:"#a3ab5a"};var Mn=i=>new Jt(i),fy=Mn("#9c7a3c"),dy=Mn("#6da055"),py=Mn("#a69a82"),my=Mn("#f0dfae"),gy=Mn("#d8c48a"),xy=Mn("#7cc0bd"),_y=Mn("#c9c6bb"),od={x0:-30,x1:20,z0:-32,z1:26};function ad(i,t={}){let{x0:e,x1:n,z0:s,z1:r}=od,o=t.step||.3,a=Math.ceil((n-e)/o),c=Math.ceil((r-s)/o),l=Object.keys(Ih),u=Object.fromEntries(l.map(C=>[C,Mn(Ih[C])])),h=t.urban||[],p=(C,w)=>{let I=new Jt(0,0,0),D=0;for(let k of i.tiles){let N=(k.anchor.x-C)**2+(k.anchor.z-w)**2,W=Math.exp(-N/9);W<1e-4||(I.r+=u[k.zone].r*W,I.g+=u[k.zone].g*W,I.b+=u[k.zone].b*W,D+=W)}return D<.001?Mn("#86b85c"):(I.multiplyScalar(1/D),D<.6&&I.lerp(Mn("#86b85c"),1-D/.6),I)},f=(C,w)=>{let I=0,D=0;for(let k of i.tiles){let N=Math.exp(-((k.anchor.x-C)**2+(k.anchor.z-w)**2)/12);I+=N*(k.zone==="kitakamakura"||k.zone==="central"?1:0),D+=N}return D>.001?I/D:0},d=new Float32Array((a+1)*(c+1)*3),x=new Float32Array((a+1)*(c+1)*3),m=new Jt;for(let C=0;C<=c;C++)for(let w=0;w<=a;w++){let I=C*(a+1)+w;d[I*3]=e+w*o,d[I*3+1]=i.height(e+w*o,s+C*o),d[I*3+2]=s+C*o}let g=(C,w)=>d[(Math.max(0,Math.min(c,w))*(a+1)+Math.max(0,Math.min(a,C)))*3+1];for(let C=0;C<=c;C++)for(let w=0;w<=a;w++){let I=C*(a+1)+w,D=e+w*o,k=s+C*o,N=d[I*3+1],W=(g(w+1,C)-g(w-1,C))/(2*o),K=(g(w,C+1)-g(w,C-1))/(2*o),Y=1/Math.hypot(W,1,K),ft=k-ze(D),st=rd(D*.9,k*.9),F=rd(D*3.1+7,k*3.1-3);if(ft>.62&&N<.3)m.copy(xy).lerp(Mn("#3f8fa6"),Math.min(1,ft/3));else if(ft>-1.1&&N<.5||N<.12)m.copy(my).lerp(Mn("#f3e6bd"),F*.5),ft>.2&&m.lerp(gy,Ve(.2,.5,ft)*.8);else{m.copy(p(D,k)),m.lerp(Mn("#6f9e4a"),st*.35),m.offsetHSL(0,-.04,(F-.5)*.05);let G=f(D,k),tt=Ve(1,2.4,N),ct=dy.clone().lerp(fy,G*.3);m.lerp(ct,tt*.8),Y<.82&&m.lerp(py,Ve(.76,.56,Y)*.55);for(let X of h){let nt=Math.hypot(D-X[0],k-X[1]);nt<X[2]&&m.lerp(_y,Ve(X[2],X[2]*.55,nt)*.8)}let O=i.nearestPath(D,k,1);O.d<1&&m.lerp(Mn("#a7cf78"),Ve(1,.6,O.d)*.35)}x[I*3]=m.r,x[I*3+1]=m.g,x[I*3+2]=m.b}let _=new we({vertexColors:!0,roughness:.95,metalness:0}),M=new Se(d,3),y=new Se(x,3),S=new Float32Array(d.length);for(let C=0;C<=c;C++)for(let w=0;w<=a;w++){let I=(g(w+1,C)-g(w-1,C))/(2*o),D=(g(w,C+1)-g(w,C-1))/(2*o),k=Math.hypot(I,1,D),N=(C*(a+1)+w)*3;S[N]=-I/k,S[N+1]=1/k,S[N+2]=-D/k}let b=new Se(S,3),v=new Re,E=28;v.name="terrain";for(let C=0;C<c;C+=E)for(let w=0;w<a;w+=E){let I=[],D=new In,k=new B;for(let K=C;K<Math.min(c,C+E);K++)for(let Y=w;Y<Math.min(a,w+E);Y++){let ft=K*(a+1)+Y,st=ft+1,F=ft+a+1,G=F+1;I.push(ft,F,st,st,F,G),D.expandByPoint(k.fromArray(d,ft*3)),D.expandByPoint(k.fromArray(d,G*3))}let N=new Te;N.setAttribute("position",M),N.setAttribute("normal",b),N.setAttribute("color",y),N.setIndex(I),N.boundingSphere=D.getBoundingSphere(new li);let W=new Nt(N,_);W.receiveShadow=!0,v.add(W)}return v}function Dl(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function rd(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),c=Dl(e,n),l=Dl(e+1,n),u=Dl(e,n+1),h=Dl(e+1,n+1);return c+(l-c)*o+(u-c)*a+(c-l-u+h)*o*a}function ld(){let{x0:i,x1:t}=od,e=t-i+40,n=34,s=new zn(e,n,100,44);s.rotateX(-Math.PI/2),s.translate((i+t)/2,0,8+n/2);let r=s.attributes.position.array,o=new Float32Array(s.attributes.position.count*3),a=Mn("#5fc4cf"),c=Mn("#1f6f9a"),l=new Jt;for(let d=0;d<s.attributes.position.count;d++){let x=r[d*3],g=r[d*3+2]-ze(x);l.copy(a).lerp(c,Ve(.2,6,g)),o[d*3]=l.r,o[d*3+1]=l.g,o[d*3+2]=l.b}s.setAttribute("color",new Se(o,3));let u=new we({vertexColors:!0,transparent:!0,opacity:.9,roughness:.5,metalness:0}),h={value:0};u.onBeforeCompile=d=>{d.uniforms.uT=h,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;
varying vec2 vSea;`).replace("#include <beginnormal_vertex>","vec3 objectNormal = normalize(vec3(-(0.024 * cos(position.x * 0.8 + uT * 0.9) + 0.0075 * cos(position.z * 1.1 - uT * 0.7 + position.x * 0.3)), 1.0, -0.0275 * cos(position.z * 1.1 - uT * 0.7 + position.x * 0.3)));").replace("#include <begin_vertex>",`#include <begin_vertex>
        vSea = position.xz;
        transformed.y += 0.03 * sin(position.x * 0.8 + uT * 0.9) + 0.025 * sin(position.z * 1.1 - uT * 0.7 + position.x * 0.3);`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT;
varying vec2 vSea;`).replace("#include <color_fragment>",`#include <color_fragment>
        float w1 = sin(vSea.y * 5.0 + 1.3 * sin(vSea.x * 0.9 + uT * 0.25) - uT * 0.9);
        float w2 = sin(vSea.x * 1.7 + vSea.y * 0.6 + uT * 0.2) * sin(vSea.x * 0.53 - 1.7);
        diffuseColor.rgb += 0.16 * smoothstep(0.93, 1.0, w1) * smoothstep(0.25, 0.8, w2);`)};let p=new Nt(s,u);p.name="sea",p.receiveShadow=!0;let f=[.1,.45].map((d,x)=>{let m=[];for(let M=i-10;M<=t+10;M+=.4)m.push(new B(M,.03,ze(M)+d));let g=new Zr(new qi(m),400,x?.035:.06,6,!1);g.scale(1,.25,1),g.translate(0,.02,0);let _=new Nt(g,new On({color:16055295,transparent:!0,opacity:.85,depthWrite:!1}));return p.add(_),_});return p.userData.update=d=>{h.value=d,f.forEach((x,m)=>{let g=d*.6+m*1.7;x.position.z=Math.sin(g)*.12,x.material.opacity=.45+.4*(.5+.5*Math.sin(g+1.2))})},p}var ni={size:.95,title:.181,amount:.188,icon:.222,line:1.05,pillH:.21,pillPad:.056},lr=304,gs=lr/ni.size,yy='"M PLUS Rounded 1c"',vy='"Hiragino Maru Gothic ProN", "Hiragino Sans", "Yu Gothic", "Meiryo", "Noto Sans JP", sans-serif',Fl=(i,t)=>`${t} ${(i*gs).toFixed(1)}px ${yy}, ${vy}`,cd={\u5730\u57DF\u30D5\u30EA\u30FC\u30DE\u30FC\u30B1\u30C3\u30C8:["\u5730\u57DF\u306E","\u30D5\u30EA\u30DE"],\u5C06\u6765\u306E\u4ED5\u4E8B\u3092\u6C7A\u3081\u308B:["\u4ED5\u4E8B\u3092","\u6C7A\u3081\u308B"],\u5C06\u6765\u306E\u4ED5\u4E8B\u3092\u9078\u3076:["\u4ED5\u4E8B\u3092","\u9078\u3076"],\u3061\u3087\u3063\u3068\u3057\u305F\u8D08\u308A\u7269:["\u3061\u3087\u3063\u3068","\u3057\u305F\u8D08\u308A\u7269"],\u6D77\u8FBA\u306E\u30EF\u30FC\u30AF\u30B7\u30E7\u30C3\u30D7:["\u6D77\u8FBA\u306E","\u30EF\u30FC\u30AF","\u30B7\u30E7\u30C3\u30D7"],\u6280\u80FD\u3092\u78E8\u304F:["\u6280\u80FD\u3092","\u78E8\u304F"],\u307E\u3061\u3092\u6B69\u304F:["\u307E\u3061\u3092","\u6B69\u304F"],\u751F\u6D3B\u9053\u5177\u306E\u6545\u969C:["\u751F\u6D3B\u9053\u5177","\u306E\u6545\u969C"],\u65B0\u3057\u3044\u6280\u80FD:["\u65B0\u3057\u3044","\u6280\u80FD"],\u99C5\u5468\u8FBA\u3067\u8CB7\u3044\u7269:["\u99C5\u5468\u8FBA\u3067","\u8CB7\u3044\u7269"],\u5730\u57DF\u30B5\u30FC\u30D3\u30B9:["\u5730\u57DF","\u30B5\u30FC\u30D3\u30B9"],\u897F\u938C\u5009\u99C5\u304B\u3089\u51FA\u767A:["\u897F\u938C\u5009\u99C5","\u304B\u3089\u51FA\u767A"],\u4E18\u3092\u4E0B\u308B\u7D66\u6599\u65E5:["\u4E18\u3092\u4E0B\u308B","\u7D66\u6599\u65E5"],\u5730\u57DF\u30B3\u30FC\u30B9\u5408\u6D41:["\u5730\u57DF\u30B3\u30FC\u30B9","\u5408\u6D41"],\u4E8C\u5EA6\u76EE\u306E\u4F4F\u307E\u3044\u70B9\u691C:["\u4E8C\u5EA6\u76EE\u306E","\u4F4F\u307E\u3044\u70B9\u691C"],\u307E\u3061\u3065\u304F\u308A\u682A:["\u307E\u3061","\u3065\u304F\u308A\u682A"],\u682A\u306E\u8FFD\u52A0\u53D6\u5F15:["\u682A\u306E","\u8FFD\u52A0\u53D6\u5F15"],\u8ECA\u306E\u30C8\u30E9\u30D6\u30EB:["\u8ECA\u306E","\u30C8\u30E9\u30D6\u30EB"],\u4F4F\u307E\u3044\u306E\u5099\u3048:["\u4F4F\u307E\u3044\u306E","\u5099\u3048"],\u3082\u3057\u3082\u306E\u5099\u3048:["\u3082\u3057\u3082\u306E","\u5099\u3048"]},My="\u30FC\u3063\u3083\u3085\u3087\u30C3\u30E3\u30E5\u30E7\u3001\u3002\uFF09\u300D";function ud(i){if(cd[i])return cd[i];if(i.length<=5&&!/[のをに].{2,}$/.test(i.slice(1)))return[i];let t=null;for(let e=1;e<i.length;e++){let n=i.slice(0,e),s=i.slice(e);if(My.includes(s[0]))continue;let o=(Math.max(0,n.length-5)+Math.max(0,s.length-5))*20+Math.abs(n.length-s.length)+(/[のをにとへ・]$/.test(n)?0:/^[のをに]/.test(s)?3:6)+(s.length<2?6:0);(!t||o<t.cost)&&(t={cost:o,l:[n,s]})}return t?t.l:[i]}var fd=(i,t=Nl(null))=>i.type==="training"?i.cost?t.signed(-i.cost):"\u7814\u4FEE":sd(i,t);function Sy(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}var hd=i=>i.stop?"#b62f22":i.type==="money"?i.delta>=0?"#14693a":"#b0301c":i.type==="pay"?"#14693a":"#3b4650";function by(i,t,e,n,s){let r=n.event,o=Di[ar(r)]||Di.moneyPlus,a=lr,c=t+a/2,l=fd(r,s),u=r.type==="chance"&&l.includes(" / ")?l.split(" / "):null,h=ud(r.title),p=ni.title*ni.line*gs*(h.length>2||u?.95:1),f=h.length*p,d=ni.pillH*gs*(u?.93:1),x=ni.icon*gs*(u?.76:1),m=h.length>2||u?.006*gs:.026*gs,g=x+f+(u?d*2+m:d)+m*2,_=e+(a-g)/2;i.textBaseline="middle",i.fillStyle=o.ink,typeof window!="undefined"&&window.JGIcons&&window.JGIcons.draw(i,id[r.type]||"star",c,_+x/2,x,o.ink),_+=x+m,i.textAlign="center",i.font=Fl(ni.title,800);let M=0;for(let[v,E]of h.entries())i.fillText(E,c,_+p*(v+.5)+1),M=Math.max(M,i.measureText(E).width-a);_+=f+m;let y=ni.pillPad*2*gs,S=(v,E,C)=>{i.font=Fl(ni.amount,800);let w=i.measureText(v).width;return w+y>a*.96&&(i.font=Fl(ni.amount*(a*.96-y)/w,800),w=i.measureText(v).width),i.fillStyle=E,Sy(i,c-(w+y)/2,C,w+y,d,d*.3),i.fill(),i.fillStyle="#fff",i.fillText(v,c,C+d/2+2),w+y},b=u?Math.max(S(u[0],"#14693a",_),S(u[1],"#b0301c",_+d+m)):S(l,r.stop?hd(r):o.pill||hd(r),_);return Math.max(M,b-a)}var Ey=Math.PI/4+.2,Ul=i=>{for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i};function dd(i,t,e){let n=i.length,s=Math.ceil(Math.sqrt(n)),r=Math.ceil(n/s),o=document.createElement("canvas");o.width=s*lr,o.height=r*lr;let a=o.getContext("2d"),c={overflow:[],webfont:!1,count:n},l=()=>{a.clearRect(0,0,o.width,o.height),c.overflow=[],i.forEach((S,b)=>{by(a,b%s*lr,Math.floor(b/s)*lr,S.tile,e)>0&&c.overflow.push(S.tile.id)})};l();let u=new ci(o);u.colorSpace=ln,u.anisotropy=t?t.capabilities.getMaxAnisotropy():4,u.premultiplyAlpha=!0;let h=!0;if(document.fonts&&document.fonts.load){let S=[...new Set(i.map(b=>b.tile.event.title+ud(b.tile.event.title).join("")+fd(b.tile.event,e)).join(""))].join("");document.fonts.load(Fl(ni.title,800),S).then(b=>{h&&b.length&&(c.webfont=!0,l(),u.needsUpdate=!0)}).catch(()=>{})}let p=new Float32Array(n*12),f=new Float32Array(n*12),d=new Float32Array(n*8),x=[],m=i.map((S,b)=>{let v=Math.cos(Math.atan(S.slope||0)),E=Math.sin(Math.atan(S.slope||0)),C=b%s/s,w=1-Math.floor(b/s)/r,I=1/s,D=1/r;d.set([C,w-D,C+I,w-D,C+I,w,C,w],b*8),x.push(b*4,b*4+1,b*4+2,b*4,b*4+2,b*4+3);let k=[-S.fwd.x*E,v,-S.fwd.z*E];for(let N=0;N<4;N++)f.set(k,b*12+N*3);return{s:S,F:[S.fwd.x*v,E,S.fwd.z*v],R:[-S.fwd.z,0,S.fwd.x],yaw:Math.atan2(S.fwd.x,S.fwd.z),k:0,a:null}}),g=(S,b)=>{let v=ni.size/2,E=Math.cos(S.a),C=Math.sin(S.a),{F:w,R:I,s:D}=S;[[-v,-v],[v,-v],[v,v],[-v,v]].forEach(([k,N],W)=>{let K=k*E+N*C,Y=N*E-k*C,ft=b*12+W*3;p[ft]=D.pos.x+I[0]*K+w[0]*Y,p[ft+1]=D.pos.y+I[1]*K+w[1]*Y,p[ft+2]=D.pos.z+I[2]*K+w[2]*Y})},_=new Te;_.setAttribute("position",new Se(p,3)),_.setAttribute("normal",new Se(f,3)),_.setAttribute("uv",new Se(d,2)),_.setIndex(x);let M=new Nt(_,new we({map:u,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));M.name="tile-labels",M.receiveShadow=!0,M.frustumCulled=!1,M.renderOrder=2;let y=performance.now();return{mesh:M,info:c,marks:m,dispose(){h=!1},orient(S,b){let v=Math.atan2(S,b),E=performance.now(),C=Math.min(.1,(E-y)/1e3);y=E;let w=!1;m.forEach((I,D)=>{let k=Ul(I.yaw-v),N;I.s.free?N=k:((I.a==null||Math.abs(Ul(k-I.k*Math.PI/2))>Ey)&&(I.k=Math.round(k/(Math.PI/2))),N=I.k*Math.PI/2);let W=I.a==null?0:Ul(N-I.a),K=I.a==null||I.s.free||Math.abs(W)<.002?N:I.a+W*(1-Math.exp(-9*C));(I.a==null||Math.abs(Ul(K-I.a))>1e-4)&&(I.a=K,g(I,D),w=!0)}),w&&(_.attributes.position.needsUpdate=!0)}}}var Ty=ms+.18,wy=ms/2+.012,pd=.03,cr=.12,xs=.016,md=.034,gd=-Ah-.02,Ay=ms*.74,xo=class{constructor(){this.pos=[],this.col=[],this.idx=[]}add(t,e,n,s){return this.pos.push(t,e,n),s&&this.col.push(s.r,s.g,s.b),this.pos.length/3-1}geometry(){let t=new Te;return t.setAttribute("position",new ee(this.pos,3)),this.col.length&&t.setAttribute("color",new ee(this.col,3)),t.setIndex(this.idx),t.computeVertexNormals(),t}};function Ry(i,t,e,n,s){let r=n.length,o=i.pos.length/3;for(let a=0;a<=e;a++)for(let[c,l]of n){let u=t.atF(a/e,c);i.add(u.x,s(u)+l,u.z)}for(let a=0;a<e;a++)for(let c=0;c<r-1;c++){let l=o+a*r+c,u=l+1,h=l+r,p=h+1;i.idx.push(l,u,h,u,p,h)}}function Ph(i,t,e){let n=t.map(r=>r.pts.map(o=>i.add(o[0],o[1],o[2],r.c))),s=n[0].length;for(let r=0;r+1<n.length;r++)if(!t[r+1].seam)for(let o=0;o<s;o++){let a=(o+1)%s,c=n[r][o],l=n[r][a],u=n[r+1][o],h=n[r+1][a];i.idx.push(c,u,l,l,u,h)}e(n[n.length-1],s)}var Ol=(i,t,e=1)=>{let n=new Jt(i),s={};return n.getHSL(s),n.setHSL(s.h,Math.min(1,s.s*e),Math.max(0,Math.min(1,s.l+t)))};function xd(i,t){let e=new Re;e.name="ribbon";let n=new Map;for(let d of i.tiles){let x=i.prev.get(d.id).length,m=d.next.length,g=i.street||d.event.stop||!x||!m;(x!==1||m!==1||d.event.stop)&&n.set(d.id,g?Ay:ms*.62)}let s=d=>Di[ar(d.event)]||Di.moneyPlus,r=new xo,o=Ty/2,a=[[-o-.03,-Qe-.05],[-o-.012,-.035],[-o,-.01],[-o+.02,0],[0,0],[o-.02,0],[o,-.01],[o+.012,-.035],[o+.03,-Qe-.05]];for(let d of i.edges){let x=[d.from,d.to].filter(m=>n.has(m)).map(m=>[i.tilePos(m),n.get(m)]);Ry(r,d,Math.max(16,Math.ceil(d.arc/.045)),a,m=>{let g=m.y;for(let[_,M]of x){let y=Math.max(0,Math.min(1,(Math.hypot(m.x-_.x,m.z-_.z)-M-.1)/.45));g>_.y-.012&&(g=_.y-.012+(g-_.y+.012)*y)}return g+Rh})}let c=(d,x,m,g=56)=>Array.from({length:g},(_,M)=>{let y=M/g*Math.PI*2;return[d.x+Math.cos(y)*x,m,d.z+Math.sin(y)*x]}),l=d=>(x,m)=>{for(let g=1;g<m-1;g++)d.idx.push(x[0],x[g+1],x[g])};for(let[d,x]of n){let m=i.tilePos(d),g=x+(i.street?.12:.09),_=m.y+Rh;Ph(r,[[g+.03,-Qe-.05],[g+.012,-.035],[g,-.01],[g-.02,.001]].map(([M,y])=>({pts:c(m,M,_+y)})),l(r))}let u=new xo,h=[];for(let d of i.tiles){let x=i.tilePos(d.id),m=s(d),g=Ol(m.fill,-.02,1.16),_=Ol(m.fill,-.2),M=Ol(m.fill,-.07),y=Ol(m.fill,-.1);if(n.has(d.id)){let X=n.get(d.id),nt=x.y+Qe,j=m.border?new Jt(m.border):null,at=[{pts:c(x,X,nt+gd),c:_},{pts:c(x,X,nt-xs*.8),c:_},{pts:c(x,X-xs,nt),c:M},{pts:c(x,X-xs,nt),c:j||y,seam:!0}],yt=j?.066:xs+md;at.push({pts:c(x,X-yt,nt),c:j||y},{pts:c(x,X-yt,nt),c:g,seam:!0}),Ph(u,at,l(u)),h.push({tile:d,pos:{x:x.x,y:nt+.004,z:x.z},fwd:i.tangent.get(d.id),slope:0,free:!0});continue}let S=i.edge(i.prev.get(d.id)[0],d.id),b=i.edge(d.id,d.next[0]),v=n.get(S.from),E=n.get(b.to),C=v?Math.min(.85*S.arc,v+.045):S.arc/2+pd,w=E?Math.max(.15*b.arc,b.arc-E-.045):b.arc/2-pd,I=S.arc-C,D=I+w,k=i.slope.get(d.id),N=(X,nt)=>{let j=X<=I?S.atF((C+X)/S.arc,nt):b.atF((X-I)/b.arc,nt);return i.street&&(j.y=x.y+k*(X-I)),j},W=[];for(let X=0;X<=7;X++)W.push(cr*(1-Math.cos(X/7*Math.PI/2)));let K=Math.max(6,Math.ceil((D-cr*2)/.05));for(let X=1;X<K;X++)W.push(cr+(D-cr*2)*X/K);for(let X=7;X>=0;X--)W.push(D-cr*(1-Math.cos(X/7*Math.PI/2)));let Y=(X,nt)=>{let j=cr-X,at=yt=>W.map(Wt=>{let St=X+(D-X*2)*(Wt/D),te=Math.min(St-X,D-X-St),jt=te<j?j-Math.sqrt(Math.max(0,j*j-(j-te)**2)):0,ht=N(St,yt*(wy-X-jt));return[ht.x,ht.y+Qe+nt,ht.z]});return at(-1).concat(at(1).reverse())},ft=Y(xs,0),st=Y(xs+md,0);Ph(u,[{pts:Y(0,gd),c:_},{pts:Y(0,-xs*.8),c:_},{pts:ft,c:M},{pts:ft,c:y,seam:!0},{pts:st,c:y},{pts:st,c:g,seam:!0}],(X,nt)=>{for(let j=0;j<nt/2-1;j++){let at=X[j],yt=X[j+1],Wt=X[nt-1-j],St=X[nt-2-j];u.idx.push(at,Wt,yt,Wt,St,yt)}});let F=i.corners.get(d.id),G=N(D/2,0),tt=D/2<=I?S.dirF((C+D/2)/S.arc):b.dirF((D/2-I)/b.arc);F&&(G.x=F.V.x+F.inward.x*.07,G.z=F.V.z+F.inward.z*.07,G.y=x.y);let ct=F?{x:Math.round(S.dirF(.5).x*1e6)/1e6,z:S.dirF(.5).z}:tt,O=i.street?k:(N(D/2+.2,0).y-N(D/2-.2,0).y)/.4;h.push({tile:d,pos:{x:G.x,y:G.y+Qe+.004,z:G.z},fwd:ct,slope:O,free:!1})}let p=(d,x)=>{let m=new Nt(d.geometry(),x);return m.receiveShadow=!0,m.castShadow=!0,e.add(m),m};if(p(r,new we({color:14863260,roughness:.9})).name="under",p(u,new we({vertexColors:!0,roughness:.7})).name="plates",i.fences.length){let d=new xo,x=[[-.013,.1],[-.013,.13],[.013,.13],[.013,.1],[-.013,.1]],m=[...n].map(([_,M])=>[i.tilePos(_),M+.17]);for(let[_,M]of i.fences)for(let y=0;y+1<_.length;y++){let S=i.edge(_[y],_[y+1]),b=M*(o+.07),v=C=>{let w=S.atF(C,b);return m.every(([I,D])=>Math.hypot(w.x-I.x,w.z-I.z)>D)},E=Math.ceil(S.arc/.06);for(let C=0;C<E;C++)if(!(!v(C/E)||!v((C+1)/E))){for(let w of[0,-.055]){let I=d.pos.length/3;for(let D of[C/E,(C+1)/E])for(let[k,N]of x){let W=S.atF(D,b+k);d.add(W.x,W.y+N+w+Qe-.05,W.z)}for(let D=0;D<4;D++)d.idx.push(I+D,I+D+1,I+D+5,I+D+1,I+D+6,I+D+5)}if(C%5===0){let w=S.atF(C/E,b),I=.022,D=d.pos.length/3;for(let k of[-.12,Qe+.105])for(let[N,W]of[[-I,-I],[I,-I],[I,I],[-I,I]])d.add(w.x+N,w.y+k,w.z+W);for(let k=0;k<4;k++){let N=(k+1)%4;d.idx.push(D+k,D+k+4,D+N,D+N,D+k+4,D+N+4)}d.idx.push(D+4,D+6,D+5,D+4,D+7,D+6)}}}let g=p(d,new we({color:12160867,roughness:.9,flatShading:!0}));g.name="fence",g.castShadow=!0}let f=dd(h,t,Nl(i.def));return e.add(f.mesh),{group:e,spots:h,labels:f,orient:f.orient,dispose:f.dispose}}var _o=new B;function qn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;_o.copy(t),_o[n]=0,_o.normalize();let l=.5*o/(o+a),u=1-_o.angleTo(i)/c;return Math.sign(_o[e])===1?u*l:a/(o+a)+l+l*(1-u)}var mi=class i extends en{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new B,l=new B,u=new B(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,x=new B,m=.5/o;for(let g=0,_=0;g<h.length;g+=3,_+=2)switch(c.fromArray(h,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[g+0]=u.x*Math.sign(c.x)+l.x*r,h[g+1]=u.y*Math.sign(c.y)+l.y*r,h[g+2]=u.z*Math.sign(c.z)+l.z*r,p[g+0]=l.x,p[g+1]=l.y,p[g+2]=l.z,Math.floor(g/d)){case 0:x.set(1,0,0),f[_+0]=qn(x,l,"z","y",r,n),f[_+1]=1-qn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),f[_+0]=1-qn(x,l,"z","y",r,n),f[_+1]=1-qn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),f[_+0]=1-qn(x,l,"x","z",r,t),f[_+1]=qn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[_+0]=1-qn(x,l,"x","z",r,t),f[_+1]=1-qn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[_+0]=1-qn(x,l,"x","y",r,t),f[_+1]=1-qn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),f[_+0]=qn(x,l,"x","y",r,t),f[_+1]=1-qn(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function yo(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Te;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let h=i[u],p=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0,h=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let d=0;d<f.count;++d)h.push(f.getX(d)+u);u+=i[p].attributes.position.count}c.setIndex(h)}for(let u in r){let h=_d(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<h;++p){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][p]);let d=_d(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(d)}}}return c}function _d(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Se(o,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/e;for(let p=0,f=u.count;p<f;p++)for(let d=0;d<e;d++){let x=u.getComponent(p,d);a.setComponent(p+h,d,x)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function Lh(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),c=[],l=new Map,u=[],h=["getX","getY","getZ","getW"],p=t*.5,f=Math.log10(1/t),d=Math.pow(10,f),x=p*d;for(let g=0;g<r;g++){let _=n?n.getX(g):g,M="";for(let y=0,S=a.length;y<S;y++){let b=a[y],v=i.getAttribute(b),E=v.itemSize;for(let C=0;C<E;C++)M+=`${Math.trunc(v[h[C]](_)*d+x)},`}M in e?u.push(e[M]):(c.push(_),e[M]=o,u.push(o),o++)}let m=i.clone();for(let g in i.attributes)m.setAttribute(g,yd(i.attributes[g],c,l));for(let g in i.morphAttributes)m.morphAttributes[g]=i.morphAttributes[g].map(_=>yd(_,c,l));return m.setIndex(u),m}function yd(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?e.get(s):void 0;if(o===void 0){let c=new s.array.constructor(t.length*r);for(let l=0;l<t.length;l++)for(let u=0;u<r;u++)c[l*r+u]=s.array[t[l]*r+u];o=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&e.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var Ee=(i,t={})=>new we(Object.assign({color:i,roughness:.82,metalness:0},t));function Pe(i,t,e,n=.03,s=2){let r=Math.max(.001,Math.min(n,i/2-.001,t/2-.001,e/2-.001));return new mi(i,t,e,s,r)}function _s(i){let t=i.map(e=>{let n=e.index?e.toNonIndexed():e.clone();for(let s of Object.keys(n.attributes))s!=="position"&&s!=="normal"&&n.deleteAttribute(s);return n.attributes.normal||n.computeVertexNormals(),n});return yo(t,!1)}function ur(){let t=new Ze;t.moveTo(-.5,0),t.lineTo(0,1),t.lineTo(.5,0),t.lineTo(.5-.12*.9,0),t.lineTo(0,1-.12*1.6),t.lineTo(-.5+.12*.9,0),t.closePath();let e=new dn(t,{depth:1,bevelEnabled:!0,bevelThickness:.02,bevelSize:.015,bevelSegments:2,curveSegments:1});return e.translate(0,0,-.5),e}function fr(){let i=new Ze;i.moveTo(-.5,0),i.lineTo(0,1),i.lineTo(.5,0),i.closePath();let t=new dn(i,{depth:1,bevelEnabled:!1});return t.translate(0,0,-.5),t}function Hl(i=.36){let t=i/2,e=[-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,.5,0,1,-t,0,1,t],n=[0,4,1,1,4,5,1,5,2,2,5,3,3,5,4,3,4,0,0,1,2,0,2,3],s=new Te;s.setAttribute("position",new ee(e,3)),s.setIndex(n);let r=s.toNonIndexed();r.computeVertexNormals();let o=Pe(1,.07,1,.03,2);return o.translate(0,0,0),_s([r,o])}function gi(i,t,e,n=.18){let s=new Ze,r=10,o=[];for(let h=0;h<=r;h++){let p=h/r,f=i/2*(1-p),d=e*Math.pow(p,1.7)+n*e*Math.pow(1-p,3)*.6;o.push([f,d])}let a=e*.12;s.moveTo(-o[0][0],o[0][1]);for(let h=1;h<=r;h++)s.lineTo(-o[h][0],o[h][1]);for(let h=r-1;h>=0;h--)s.lineTo(o[h][0],o[h][1]);for(let h=0;h<=r;h++)s.lineTo(o[h][0]*.97,o[h][1]-a);for(let h=r-1;h>=0;h--)s.lineTo(-o[h][0]*.97,o[h][1]-a);s.closePath();let c=new dn(s,{depth:t,bevelEnabled:!0,bevelThickness:.02,bevelSize:.012,bevelSegments:2,curveSegments:2});c.translate(0,a,-t/2);let l=c.attributes.position;for(let h=0;h<l.count;h++){let p=l.getZ(h),f=l.getX(h),d=Math.pow(Math.abs(p)/(t/2+.02),4),x=Math.pow(Math.abs(f)/(i/2+.02),4);l.setY(h,l.getY(h)+n*e*.35*d*(.4+x))}c.computeVertexNormals();let u=Pe(Math.max(.035,i*.07),Math.max(.025,e*.16),t*.94,.012);return u.translate(0,e+a*.9,0),_s([c,u])}function hr(i,t,e,n,s=1,r=1){let o=new wn(i,r);return o.scale(1,s,1),o.translate(t,e,n),o}function bd(i){let t=_s(i);t.deleteAttribute("normal");let e=Lh(t,1e-4);return e.computeVertexNormals(),e}function Nh(i=0){let t=Cy(i+11),e=[hr(.78,0,0,0,.92)];for(let n=0;n<4;n++){let s=n/4*Math.PI*2+t()*.8;e.push(hr(.5+t()*.12,Math.cos(s)*.48,.05+t()*.25,Math.sin(s)*.48,.9))}return e.push(hr(.5,0,.42,0,.9)),bd(e)}function Ed(){let i=new Wn(.5,.7,12,1);i.translate(0,.35,0);let t=new Wn(.38,.6,12,1);return t.translate(0,.72,0),_s([i,t])}function Td(){return bd([hr(.6,0,0,0,.42),hr(.45,.42,.28,.1,.4),hr(.4,-.35,.45,-.05,.4)])}function Gl(){let i=new be(.6,1,1,7,1);return i.translate(0,.5,0),i}function wd(i=1,t="#d2402f",e="#2b2b2b"){let n=new Re,s=Ee(t,{roughness:.6}),r=Ee(e,{roughness:.5});for(let d of[-.42,.42]){let x=new Nt(new be(.045,.055,.92,12),s);x.position.set(d,.46,0),x.rotation.z=-d*.06,n.add(x);let m=new Nt(new be(.07,.075,.07,12),r);m.position.set(d,.035,0),n.add(m)}let o=new Ze,a=.68,c=12,l=[];for(let d=0;d<=c;d++){let x=-a+2*a*d/c;l.push([x,.075+Math.pow(Math.abs(x)/a,3)*.09])}o.moveTo(l[0][0],l[0][1]);for(let[d,x]of l)o.lineTo(d,x);for(let d=c;d>=0;d--){let[x,m]=l[d];o.lineTo(x*.96,m-.075+(Math.abs(x)>a*.9?.02:0))}o.closePath();let u=new Nt(new dn(o,{depth:.12,bevelEnabled:!0,bevelThickness:.01,bevelSize:.01,bevelSegments:2}),r);u.position.set(0,.93,-.06),n.add(u);let h=new Nt(Pe(1.18,.06,.1,.02),s);h.position.y=.93,n.add(h);let p=new Nt(Pe(1.05,.055,.07,.02),s);p.position.y=.74,n.add(p);let f=new Nt(Pe(.12,.16,.04,.015),r);return f.position.y=.84,n.add(f),n.scale.setScalar(i),n.traverse(d=>{d.isMesh&&(d.castShadow=!0,d.receiveShadow=!0)}),n}function Ad(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d");t.fillStyle="#fbf7ec",t.beginPath(),t.arc(64,64,60,0,Math.PI*2),t.fill(),t.strokeStyle="#3a3a3a",t.lineWidth=6,t.stroke(),t.lineCap="round";for(let n=0;n<12;n++){let s=n/12*Math.PI*2;t.lineWidth=4,t.beginPath(),t.moveTo(64+Math.sin(s)*46,64-Math.cos(s)*46),t.lineTo(64+Math.sin(s)*54,64-Math.cos(s)*54),t.stroke()}t.lineWidth=6,t.beginPath(),t.moveTo(64,64),t.lineTo(90,46),t.stroke(),t.lineWidth=4,t.beginPath(),t.moveTo(64,64),t.lineTo(58,20),t.stroke();let e=new ci(i);return e.colorSpace=ln,e}function Rd(){let i=document.createElement("canvas");i.width=256,i.height=160;let t=i.getContext("2d");t.fillStyle="#cfae7f",t.fillRect(0,0,256,160);for(let n=0;n<400;n++)t.fillStyle=`rgba(120,90,50,${Math.random()*.08})`,t.fillRect(Math.random()*256,Math.random()*160,3,3);t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=3;for(let n of[0,12])t.beginPath(),t.roundRect(30+n,24+n,196-2*n,112-2*n,56-n),t.stroke();let e=new ci(i);return e.colorSpace=ln,e}function Cy(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var vd=8,Bl=new Jt,vo=new B,zl=new B,Md=new ge,Iy=new Vn,Py=new _n,Ly=new B,Ny=new B,Sd=new oe;function Cn(i){let t=i.index?i.toNonIndexed():i.clone();for(let n of Object.keys(t.attributes))n!=="position"&&n!=="normal"&&t.deleteAttribute(n);t.attributes.normal||t.computeVertexNormals();let e=Lh(t,1e-4);return{pos:e.attributes.position.array,nor:e.attributes.normal.array,idx:e.index.array}}var kl=class{constructor(){this.cells=new Map,this.tris=0}add(t,e,n,s,r,o=1,a=1,c=1,l=0,u=0){Md.compose(Ny.set(n,s,r),Iy.setFromEuler(Py.set(0,l,0)),Ly.set(o,a,c)),this.addM(t,e,Md,u)}addM(t,e,n,s=0){let r=n.elements,o=Math.floor(r[12]/vd)+","+Math.floor(r[14]/vd),a=this.cells.get(o);a||this.cells.set(o,a={parts:[],nv:0,ni:0}),Sd.getNormalMatrix(n);let c=t.pos.length/3,l=new Float32Array(c*3),u=new Int8Array(c*4),h=1/0,p=-1/0;for(let x=0;x<c;x++)vo.fromArray(t.pos,x*3).applyMatrix4(n).toArray(l,x*3),zl.fromArray(t.nor,x*3).applyMatrix3(Sd).normalize(),u[x*4]=zl.x*127,u[x*4+1]=zl.y*127,u[x*4+2]=zl.z*127,vo.y<h&&(h=vo.y),vo.y>p&&(p=vo.y);let f=t.idx,d=[];for(let x=0;x<f.length;x+=3){let m=f[x]*3,g=f[x+1]*3,_=f[x+2]*3,M=l[g]-l[m],y=l[g+1]-l[m+1],S=l[g+2]-l[m+2],b=l[_]-l[m],v=l[_+1]-l[m+1],E=l[_+2]-l[m+2],C=y*E-S*v,w=S*b-M*E,I=M*v-y*b,D=Math.hypot(C,w,I);D>1e-12&&w/D>-.55&&d.push(f[x],f[x+1],f[x+2])}Bl.set(e),a.parts.push({pos:l,nor:u,idx:d,col:[Bl.r*255,Bl.g*255,Bl.b*255],sway:s,y0:h,y1:p}),a.nv+=c,a.ni+=d.length,this.tris+=d.length/3}addMesh(t,e){return!t.isMesh||t.isInstancedMesh||!t.material||t.material.map||t.material.transparent||t.material.vertexColors||t.material.side===nn||t.material.isMeshBasicMaterial?!1:(t.updateWorldMatrix(!0,!1),this.addM(Cn(t.geometry),e||t.material.color,t.matrixWorld),!0)}build(t){let e=[];for(let n of this.cells.values()){let s=new Float32Array(n.nv*3),r=new Int8Array(n.nv*4),o=new Uint8Array(n.nv*4),a=new Float32Array(n.nv),c=new Uint32Array(n.ni),l=0,u=0;for(let f of n.parts){s.set(f.pos,l*3),r.set(f.nor,l*4);let d=f.pos.length/3,x=f.y1-f.y0||1;for(let m=0;m<d;m++){let g=(f.pos[m*3+1]-f.y0)/x,_=f.sway?.86+.2*g:1;for(let M=0;M<3;M++)o[(l+m)*4+M]=Math.min(255,f.col[M]*_);o[(l+m)*4+3]=255,a[l+m]=f.sway*g}for(let m=0;m<f.idx.length;m++)c[u+m]=f.idx[m]+l;l+=d,u+=f.idx.length}let h=new Te;h.setAttribute("position",new Se(s,3)),h.setAttribute("normal",new Se(r,4,!0)),h.setAttribute("color",new Se(o,4,!0)),h.setAttribute("aSway",new Se(a,1)),h.setIndex(new Se(c,1)),h.computeBoundingSphere();let p=new Nt(h,t);p.castShadow=p.receiveShadow=!0,p.matrixAutoUpdate=!1,e.push(p)}return this.cells.clear(),e}};function ji(i,t){let e=[];i.updateMatrixWorld(!0);let n=i.matrixWorld.clone().invert();i.traverse(r=>{if(!r.isMesh)return;let o=Cn(r.geometry),a=new Te,c=o.pos.length/3,l=new Float32Array(c*3),u=r.material.color;a.setAttribute("position",new Se(o.pos.slice(),3)),a.setAttribute("normal",new Se(o.nor.slice(),3));for(let h=0;h<c;h++)l[h*3]=u.r,l[h*3+1]=u.g,l[h*3+2]=u.b;a.setAttribute("color",new Se(l,3)),a.setIndex(new Se(new Uint32Array(o.idx),1)),a.applyMatrix4(n.clone().multiply(r.matrixWorld)),e.push(a)});let s=new Nt(yo(e,!1),t||new we({vertexColors:!0,roughness:.42,metalness:.08}));return s.castShadow=!0,s}var xe={cream:"#f1e8d4",white:"#f7f5ef",vermilion:"#d4452f",copper:"#4d8a76",tile:"#474b52",wood:"#7a4f33",stone:"#bdb6a6",glass:"#5a83a0",bronze:"#5f8a78",brick:"#7a3e33"},kt=(i,t,e,n)=>Math.max(i,t,e)>.7&&Math.min(i,t,e)>.2?Pe(i,t,e,n,2):Math.min(i,t,e)<.045?new en(i,t,e):Pe(i,t,e,n,1),Cd=(i,t,e)=>({d:i.nearestPath(t,e).d-Ln}),Dh=new Map;function ys(i,t){let e=i+JSON.stringify(t||{});return Dh.has(e)||Dh.set(e,Ee(i,t)),Dh.get(e)}function Id(i){let{group:t,H:e,occupy:n,label:s,L:r}=i,o=(f,d,x,m,g,_=0,M)=>{let y=new Nt(f,typeof d=="string"?ys(d,M):d);return y.position.set(x,m,g),y.rotation.y=_,y.castShadow=!0,y.receiveShadow=!0,t.add(y),y},a=(f,d,x)=>(m,g)=>[f+Math.cos(x)*m+Math.sin(x)*g,d-Math.sin(x)*m+Math.cos(x)*g],c=(f,d,x=.22,m="#5f9e4e")=>{let g=e(f,d);o(Gl().scale(.05,x*1.3,.05),"#7a5a3c",f,g,d),o(Nh(Math.floor(f*7+d*13)).scale(x,x*.9,x),m,f,g+x*1.6,d)};{let[f,d]=r.scenery.kamakura,x=.06,m=a(f,d,x),g=e(f,d);o(kt(.9,.48,1.75,.05),xe.cream,f,g+.24,d,x),o(Hl(.9).scale(1.02,.26,1.88),"#9b4c3b",f,g+.48,d,x),o(kt(.05,.035,.8,.015),"#6e3226",f,g+.745,d,x);for(let S of[-1,1])for(let b of[-1,0,1]){let[v,E]=m(S*.27,b*.42);o(kt(.1,.1,.12,.02),xe.cream,v,g+.6,E,x),o(kt(.012,.06,.07,.004),xe.glass,...m(S*.326,b*.42).flatMap((C,w)=>w===0?[C,g+.6]:[C]),x,{roughness:.2}),o(ur().scale(.13,.07,.17),"#6e3226",v,g+.65,E,x+Math.PI/2)}for(let S=-2;S<=2;S++){let[b,v]=m(.452,S*.3);o(kt(.02,.2,.16,.01),xe.glass,b,g+.27,v,x,{roughness:.2,metalness:.2})}{let[S,b]=m(.58,.2);o(kt(.3,.04,.8,.02),"#6b6f75",S,g+.38,b,x);for(let v of[-.35,.35]){let[E,C]=m(.7,.2+v);o(new be(.015,.015,.36,8),"#6b6f75",E,g+.18,C)}}{let[S,b]=m(.5,-.1);o(ur().scale(.62,.22,.36),xe.brick,S,g+.48,b,x+Math.PI/2),o(fr().scale(.58,.19,.3),xe.cream,S,g+.48,b,x+Math.PI/2)}{let[S,b]=m(1,-.62),v=e(S,b);o(kt(.22,1.05,.22,.04),xe.cream,S,v+.525,b,x),o(kt(.26,.06,.26,.02),"#d9cdb4",S,v+1.05,b,x);let E=new Wn(.2,.34,4,1);E.rotateY(Math.PI/4),o(E,xe.brick,S,v+1.08+.17,b,x);let C=new we({map:Ad(),roughness:.6});for(let w=0;w<4;w++){let I=x+w*Math.PI/2,D=new Nt(new Xs(.075,24),C);D.position.set(S+Math.sin(I)*.112,v+.9,b+Math.cos(I)*.112),D.rotation.y=I,t.add(D)}n(S,b,.2)}let _=-1.1;o(kt(.26,.1,3,.03),"#c9c4b8",_-.38,e(_-.38,d)+.05,d+.4,.02),o(kt(.32,.03,2.6,.015),"#7c8790",_-.38,e(_-.38,d)+.42,d+.4,.02);for(let S=-1;S<=1;S++)o(new be(.015,.015,.32,6),"#7c8790",_-.38,e(_-.38,d)+.26,d+.4+S*1);t.add(i.train(_,d+1.4,Math.PI+.02,4,"#f2ede2","#2f5fa8"));let[M,y]=m(.85,.3);o(kt(.55,.025,1.4,.01),"#cfc9bb",M,e(M,y)+.012,y,x),o(kt(.16,.16,.5,.05),"#ffffff",M-.05,e(M,y)+.1,y+.35,x),o(kt(.162,.05,.5,.02),"#2f9a5e",M-.05,e(M,y)+.06,y+.35,x);for(let S of[-.3,-.55])o(kt(.1,.08,.18,.03),"#f2c230",M+.1,e(M,y)+.05,y+S,x);c(M+.15,y+.05,.13),n(f,d,1.25),n(M,y,.6),s("\u938C\u5009\u99C5",f,g+1.5,d)}let l=(f,d,x,m=0)=>{let g=i.monoY(f,d),_=i.monoDir(f,d),M=Math.atan2(_.x,_.z),y=a(f,d,M),S=g-.78,b={transparent:!0,opacity:.6,roughness:.1},v=(w,I,D,k,N,W)=>{let[K,Y]=y(D,N);return o(w,I,K,k,Y,M,W)};v(kt(.9,.08,1.9,.03),"#e8e4da",0,S,0);for(let w of[-1,1])v(kt(.03,.22,1.85,.012),"#a9c4cf",w*.42,S+.15,0,b);let E=new be(.5,.5,2,24,1,!0,-Math.PI/2,Math.PI);E.rotateZ(Math.PI/2),E.rotateY(Math.PI/2),v(E,"#2f7d74",0,g-.05,0,{side:nn,roughness:.55}).scale.set(1,.55,1);let C=m?[[-.4,-m*.8],[.4,-m*.8]]:[[-.4,-.8],[.4,-.8],[-.4,.8],[.4,.8]];for(let[w,I]of C){let[D,k]=y(w,I),N=e(D,k);o(kt(.1,S-N,.1,.03),"#c7cbd1",D,(N+S)/2,k)}if(m){let w=m*1.2,[I,D]=y(0,w),k=Math.min(e(I,D),e(...y(.5,w)),e(...y(-.5,w)))-.05,N=g+.34,W=N-k;v(kt(1.2,W,.72,.05),"#f1ece0",0,k+W/2,w),v(kt(1.3,.08,.82,.03),"#2f7d74",0,N+.03,w),v(kt(1.22,.07,.74,.02),"#2f7d74",0,S-.02,w);for(let K of[-1,1])for(let[Y,ft]of[[S+.42,.34],[(k+S)/2+.12,.26]])v(kt(.02,ft,.44,.008),xe.glass,K*.602,Y,w,{roughness:.2,metalness:.2});v(kt(.86,.34,.02,.008),xe.glass,0,S+.42,w+m*.362,{roughness:.2,metalness:.2}),v(kt(.5,.36,.03,.01),"#4a5a63",0,e(I,D)+.2,w+m*.362),v(kt(.8,.04,.26,.015),"#2f7d74",0,e(I,D)+.44,w+m*.46),v(kt(.5,.5,.02,.01),"#2b333a",0,g-.3,w-m*.362),v(kt(.34,.12,.03,.01),"#e6b93e",0,g-.42,w-m*.378),n(...y(0,w),.75),n(...y(0,0),.6),n(...y(0,-m*.7),.5)}else{let[w,I]=y(.75,.3),D=e(w,I);o(kt(.36,S-D+.2,.5,.05),"#e9e6df",w,(D+S+.2)/2,I,M),o(kt(.42,.04,.56,.02),"#2f7d74",w,S+.22,I,M),n(f,d,.6),n(w,I,.35)}s(x,f,g+.55,d)};{let f=i.mono,d=f[5],x=f[f.length-6];l(r.scenery.stationWest[0],r.scenery.stationWest[1],"\u897F\u938C\u5009\u99C5"),l(d.x,d.z,"\u5927\u8239\u99C5\uFF08\u30E2\u30CE\u30EC\u30FC\u30EB\uFF09",-1),l(x.x,x.z,"\u6E58\u5357\u6C5F\u306E\u5CF6\u99C5",1)}{for(let[m,g]of[[8.2,.78],[4.9,.68],[.35,.62]]){let _=wd(g);_.position.set(4.95,e(4.95,m),m),t.add(_)}{let _=new Nt(new Xs(.62,40),ys("#5aaec0",{roughness:.2,metalness:.1}));_.scale.set(1,.68,1),_.rotation.x=-Math.PI/2,_.position.set(6.15,e(6.15,.55)+.03,.55),t.add(_);let M=new Nt(new $s(.62,.03,6,40),ys(xe.stone));M.scale.set(1,.68,1),M.rotation.x=-Math.PI/2,M.position.copy(_.position),t.add(M),c(6.15+.1,.55,.12,"#ffb7c9");let y=new Nt(new $s(.22,.03,6,16,Math.PI),ys(xe.vermilion));y.position.set(4.95+.55,e(4.95+.55,.55)+.02,.55),y.rotation.y=Math.PI/2,y.scale.set(1,.6,1.6),t.add(y),n(6.15,.55,.7)}{let _=e(4.95,-.45);o(kt(.62,.08,.46,.02),"#d8cfbf",4.95,_+.04,-.45);for(let[M,y]of[[-.26,-.18],[.26,-.18],[-.26,.18],[.26,.18]])o(new be(.018,.018,.26,8),xe.vermilion,4.95+M,_+.21,-.45+y);o(gi(.6,.78,.22),xe.copper,4.95,_+.32,-.45,Math.PI/2)}let d=-1.75,x=e(4.95,d)+.05;{let M=e(4.95,-.85);for(let y=0;y<9;y++){let S=y/8,b=-.85+(-1.3- -.85)*S,v=M+(x-M)*S;o(kt(.5,Math.max(.04,v-M+.04),.07,.01),xe.stone,4.95,(M+v)/2,b)}}o(kt(2.3,.14,1.3,.04),"#cfc6b4",4.95,x-.02,d-.15);{o(kt(.7,.36,.3,.02),xe.vermilion,4.95,x+.18,-1.42),o(kt(.26,.26,.32,.01),"#2b2b2b",4.95,x+.13,-1.42);for(let g of[-.24,.24])o(kt(.14,.18,.31,.01),"#f4eedf",4.95+g,x+.2,-1.42);o(gi(.44,.84,.12,.12),xe.copper,4.95,x+.36,-1.42,Math.PI/2),o(kt(.56,.2,.24,.02),xe.vermilion,4.95,x+.56,-1.42),o(gi(.42,.74,.22),xe.copper,4.95,x+.66,-1.42,Math.PI/2);for(let g of[-1,1])o(kt(.62,.18,.12,.02),xe.vermilion,4.95+g*.72,x+.09,-1.42),o(kt(.6,.1,.125,.01),"#f4eedf",4.95+g*.72,x+.1,-1.42),o(gi(.26,.66,.07,.08),xe.copper,4.95+g*.72,x+.18,-1.42,Math.PI/2),o(kt(.12,.18,.62,.02),xe.vermilion,4.95+g*1.02,x+.09,-1.42-.36),o(gi(.26,.66,.07,.08),xe.copper,4.95+g*1.02,x+.18,-1.42-.36,0)}{o(kt(1,.36,.44,.02),xe.vermilion,4.95,x+.18,-2);for(let g=-2;g<=2;g++)o(kt(.14,.2,.02,.005),"#f4eedf",4.95+g*.19,x+.2,-2+.23);o(gi(.62,1.16,.28),xe.copper,4.95,x+.36,-2,Math.PI/2)}n(4.95,-1.55,1.4),n(4.95,-.45,.45),s("\u9DB4\u5CA1\u516B\u5E61\u5BAE",4.95,x+1.35,-1.6)}{let x=e(-2.4,6.4),m=.15,g=ys(xe.bronze,{roughness:.5,metalness:.35});o(kt(.95,.1,.85,.03),xe.stone,-2.4,x+.05,6.4,m),o(new be(.42,.46,.12,24),"#9f998a",-2.4,x+.16,6.4);let _=new Re,M=(y,S,b,v,E=1,C=1,w=1)=>{let I=new Nt(y,g);return I.position.set(S,b,v),I.scale.set(E,C,w),I.castShadow=!0,_.add(I),I};M(new $e(.36,28,16),0,.12,.06,1.25,.36,.85);for(let y of[-1,1])M(new $e(.13,20,12),y*.3,.12,.2,1.2,.6,1);M(new $e(.23,28,18),0,.37,-.05,1.08,1.2,.74),M(new $e(.19,24,14),0,.5,-.07,1.5,.55,.85),M(new $e(.11,18,10),0,.2,.18,1.35,.45,.8),M(new $e(.115,24,16),0,.71,-.03,1,1.12,1),M(new wn(.11,2),0,.76,-.045,1.04,.85,1.02),M(new $e(.055,16,10),0,.84,-.05,1.1,.8,1.1);for(let y of[-1,1])M(new Ri(.02,.1,4,8),y*.112,.68,-.02);_.position.set(-2.4,x+.22,6.4),_.rotation.y=m,_.scale.setScalar(1.25),t.add(_),n(-2.4,6.4,.8),s("\u9577\u8C37\u306E\u5927\u4ECF",-2.4,x+1.35,6.4)}{let x=new $e(1,48,24,0,Math.PI*2,0,Math.PI/2),m=x.attributes.position,g=[];for(let E=0;E<m.count;E++){let C=m.getX(E),w=m.getY(E),I=m.getZ(E),D=1+.08*Math.sin(C*7+I*5)+.05*Math.sin(I*11);m.setXYZ(E,C*D,w*D,I*D);let k=new Jt(w<.18?"#b9a98a":w<.3?"#8aa35a":"#4f8a45");g.push(k.r,k.g,k.b)}x.setAttribute("color",new ee(g,3)),x.computeVertexNormals();let _=new Nt(x,Ee("#ffffff",{vertexColors:!0,roughness:.95}));_.scale.set(2.1,.95,1.5),_.position.set(-20.5,-.12,14.4),_.castShadow=_.receiveShadow=!0,t.add(_);let M=Dy(5);for(let E=0;E<26;E++){let C=M()*Math.PI*2,w=Math.sqrt(M())*.85,I=-20.5+Math.cos(C)*w*2,D=14.4+Math.sin(C)*w*1.4,k=-.12+.95*Math.sqrt(Math.max(0,1-w*w))-.05,N=.16+M()*.1;o(Td().scale(N,N,N),M()<.5?"#3f7d43":"#4f8f4a",I,k+N*.6,D,M()*6)}let y=.83;o(new be(.035,.07,1,16),"#e8e8e6",-20.5+.2,y+.5,14.4-.1),o(new be(.17,.12,.08,24),"#d8dade",-20.5+.2,y+.98,14.4-.1),o(new be(.06,.06,.12,16),"#bfe3f2",-20.5+.2,y+1.08,14.4-.1,0,{roughness:.1,metalness:.3}),o(new $e(.06,16,8,0,Math.PI*2,0,Math.PI/2),"#9aa0a8",-20.5+.2,y+1.14,14.4-.1);let S=-20.5+.9,b=14.4-1.2,v=10.2;o(kt(.12,.04,b-v,.015),"#d9d4c6",S,.12,(b+v)/2,-.05),s("\u6C5F\u306E\u5CF6",-20.5,2,14.4)}{let x=e(-6.6,-18.4),m=a(-6.6,-18.4,.05),g=(_,M,y,S,b)=>{let[v,E]=m(y,b);return o(_,M,v,x+S,E,.05)};g(kt(2.3,.62,.86,.04),"#f3ede0",-.35,.31,0),g(kt(.95,1.2,.9,.04),"#f7f3ea",1.05,.6,0),g(kt(.36,.86,.94,.03),"#7fb0c8",.42,.43,0);for(let _=0;_<3;_++)g(kt(2,.09,.88,.01),"#6d95b0",-.45,.14+_*.19,0);for(let _=0;_<5;_++)g(kt(.74,.09,.92,.01),"#6d95b0",1.05,.2+_*.2,0);g(kt(.97,.05,.93,.01),"#c8683f",1.05,1.13,0),g(kt(2.36,.05,.92,.02),"#cfd2cd",-.35,.64,0),g(kt(1.5,.03,.56,.01),"#8fbf6a",-.55,.675,0);for(let[_,M]of[[-1.1,.1],[-.7,-.12],[-.3,.12],[.05,-.08]])g(Nh(1).scale(.09,.08,.09),"#5f9e4e",_,.75,M);g(kt(1,.06,.95,.02),"#b9bfc2",1.05,1.22,0),g(kt(.34,.16,.4,.02),"#a9b1b5",1.12,1.32,0),g(kt(2.5,.035,.3,.015),"#4f7f9c",-.2,.3,.55);for(let _ of[-1.3,-.6,.1,.8])g(new be(.014,.014,.3,8),"#8b9296",_,.15,.67);g(kt(.7,.14,.03,.01),"#2f7d74",-.35,.52,.45);for(let _ of[-.7,.05]){let[M,y]=m(_,1);o(kt(.46,.15,.15,.03),"#ffffff",M,e(M,y)+.1,y,.05),o(kt(.42,.05,.155,.01),"#5c6f7e",M,e(M,y)+.13,y,.05),o(kt(.45,.03,.156,.01),"#d8662b",M,e(M,y)+.06,y,.05)}for(let[_,M]of[[-19.62,"#e7e1d2"]])o(kt(4.2,.09,.22,.03),"#c9c4b8",-7.2,e(-7.2,_)+.05,_,.03),o(kt(3.8,.03,.28,.015),"#7c8790",-7.2,e(-7.2,_)+.38,_,.03);t.add(i.train(-8.6,-19.38,Math.PI/2+.03,5,"#f2ede2","#d8662b")),n(-6.6,-18.4,1.7),s("\u5927\u8239\u99C5",-6.6,x+1.4,-18.4);{let y=e(-10.3,-21),S=ys("#f6f4ee",{roughness:.6}),b=new Re,v=(C,w,I,D,k=1,N=1,W=1)=>{let K=new Nt(C,S);K.position.set(w,I,D),K.scale.set(k,N,W),K.castShadow=!0,b.add(K)};v(new $e(.42,28,16,0,Math.PI*2,0,Math.PI/2),0,0,0,1.15,1.1,.85),v(new be(.09,.12,.2,16),0,.5,0),v(new $e(.2,24,16),0,.72,.02,.92,1.12,.95),v(new $e(.24,28,18),0,.7,-.07,1.02,1.3,.95),v(new $e(.3,28,14),0,.42,-.1,1.05,.9,.8),v(new $e(.06,16,10),0,.98,-.05,1.2,.8,1.2);let E=new Nt(new $e(.155,24,16),ys("#fbf8f1",{roughness:.5}));E.position.set(0,.7,.08),E.scale.set(.95,1.18,.8),b.add(E),b.position.set(-10.3,y+.02,-21),b.rotation.y=.5,t.add(b),o(kt(1,.06,.8,.02),xe.stone,-10.3,y+.01,-21),n(-10.3,-21,.7),s("\u5927\u8239\u89B3\u97F3",-10.3,y+1.45,-21)}}let u=(f,d,x,m,g)=>{let _=e(f,d),M=a(f,d,x);o(kt(1.25,.12,1,.03),xe.stone,f,_+.04,d,x),o(kt(.95,.38,.7,.02),xe.wood,f,_+.29,d,x),o(kt(.6,.22,.02,.005),"#efe6d0",...(()=>{let[y,S]=M(0,.36);return[y,_+.27,S]})(),x),o(gi(.92,1.18,.4),xe.tile,f,_+.47,d,x+Math.PI/2);for(let y of[-.35,.35]){let[S,b]=M(y,.75),v=e(S,b);o(new be(.025,.035,.16,8),xe.stone,S,v+.08,b),o(new Wn(.06,.06,6),xe.stone,S,v+.19,b)}if(g){let[y,S]=M(0,1.35),b=e(y,S);o(kt(.7,.3,.3,.02),xe.wood,y,b+.15,S,x),o(gi(.46,.86,.15,.12),xe.tile,y,b+.3,S,x+Math.PI/2),o(kt(.56,.18,.24,.02),xe.wood,y,b+.48,S,x),o(gi(.42,.78,.22),xe.tile,y,b+.57,S,x+Math.PI/2),n(y,S,.5)}for(let y=0,S=g?1.62:.66;y<16;y++,S+=.15){let[b,v]=M(0,S);if(Cd(r,b,v).d<.74)break;let E=e(b,v);o(kt(.6,.09,.165,.01),y%2?"#c9c4b6":"#b5b0a3",b,E+.035,v,x);for(let C of[-.35,.35]){let[w,I]=M(C,S);o(kt(.07,.14,.17,.01),"#9c988c",w,e(w,I)+.05,I,x)}n(b,v,.4)}n(f,d,.85),m&&s(m,f,_+1.3,d)};r.scenery.temples.forEach(([f,d,x,m],g)=>u(f,d,x,g?null:"\u5BFA\u793E\u306E\u8C37\u6238",m));let h=(f,d,x,m,g,_="#5f8fa0",M="#f3b9c9")=>{let y=e(f,d),S=a(f,d,x);o(kt(2,.7,.6,.03),"#f7f1e2",f,y+.31,d,x);{let[b,v]=S(-1.28,.05),E=e(b,v);o(kt(.5,.36,.7,.03),"#efe6d2",b,E+.18,v,x);let C=new be(.29,.29,.76,20,1,!1,0,Math.PI);C.rotateZ(Math.PI/2),C.rotateY(Math.PI/2),C.scale(1,.5,1),o(C,_,b,E+.35,v,x),n(b,v,.45)}{let[b,v]=S(.75,.19),E=o(new be(.075,.075,.02,20).rotateX(Math.PI/2),"#ffffff",b,y+.77,v,x);E.name="clock",o(kt(.012,.05,.024,.003),"#333b42",...(()=>{let[C,w]=S(.75,.195);return[C,y+.79,w]})(),x)}for(let b of[-.8,-.45,.35]){let[v,E]=S(b,.52);Cd(r,v,E).d>.75&&c(v,E,.13,M)}for(let b=0;b<3;b++)for(let v of[-1,1]){let[E,C]=S(0,v*.302);o(kt(1.8,.07,.01,.004),xe.glass,E,y+.14+b*.19,C,x,{roughness:.2,metalness:.2})}o(kt(2.06,.05,.66,.02),_,f,y+.68,d,x),o(kt(1.84,.02,.5,.01),"#d9dbd3",f,y+.71,d,x);{let[b,v]=S(.75,0);o(kt(.3,.86,.36,.04),"#f2ede2",b,e(b,v)+.43,v,x)}if(g){let[b,v]=S(g[0],g[1]),E=new Nt(new zn(1.8,1.1),new we({map:Rd(),roughness:1}));E.rotation.order="YXZ",E.rotation.y=x,E.rotation.x=-Math.PI/2,E.position.set(b,e(b,v)+.03,v),E.receiveShadow=!0,t.add(E),n(b,v,.95)}n(f,d,1.15),s(m,f,y+1.35,d)},p=r.scenery.schools;h(p.nishi[0],p.nishi[1],r.street?0:.35,"\u897F\u938C\u5009\u5C0F\u5B66\u6821",p.nishi[2],"#7d9c6a"),h(p.tebiro[0],p.tebiro[1],r.street?0:-.2,"\u624B\u5E83\u4E2D\u5B66\u6821",p.tebiro[2],"#b77a55","#6fb257"),h(p.kamakura[0],p.kamakura[1],.25,"\u938C\u5009\u9AD8\u6821",p.kamakura[2],"#4a86a5","#5aa24d"),h(p.shichiri[0],p.shichiri[1],.05,"\u4E03\u91CC\u30AC\u6D5C\u9AD8\u6821",p.shichiri[2],"#3f86a3","#5aa24d"),r.street&&s("\u938C\u5009\u5C71",-6.95,e(-6.95,-3.9)+.75,-3.9),s("\u624B\u5E83\u4EA4\u5DEE\u70B9",-7.7,e(-7.7,-11.6)+.9,-11.6),s("\u7A32\u6751\u30F6\u5D0E",-3.5,e(-3.5,11.2)+1,11.2),s("\u7531\u6BD4\u30F6\u6D5C",.8,.9,10.9)}function Dy(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var xi=.96,Uy="#f3ead7",Fy="#3b4048",zh=class{constructor(){this.list=[],this.c=new Jt,this.m=new ge,this.e=new _n}add(t,e,n,s,r,o=0,a=0,c=0){let l=t.index?t.toNonIndexed():t;for(let p of Object.keys(l.attributes))p!=="position"&&p!=="normal"&&l.deleteAttribute(p);l.attributes.normal||l.computeVertexNormals(),l.applyMatrix4(this.m.makeRotationFromEuler(this.e.set(a,o,c,"YXZ")).setPosition(n,s,r));let u=l.attributes.position.count,h=new Float32Array(u*3);this.c.set(e);for(let p=0;p<u;p++)h[p*3]=this.c.r,h[p*3+1]=this.c.g,h[p*3+2]=this.c.b;return l.setAttribute("color",new Se(h,3)),this.list.push(l),this}box(t,e,n,s,r,o,a,c=.012,l=0){return this.add(Pe(e,n,s,c,1),t,r,o+n/2,a,l)}build(){return yo(this.list,!1)}},Uh=(i,t,e)=>"#"+new Jt(i).lerp(new Jt(t),e).getHexString(),Oy="#5c87a5",Ui="#fbfaf5",vs="#9a6b43",By="#6b4630",Pd="#b9b1a1",Fi="#cfcdc6",Fh="#4f8a45",Mo="#69a657",dr="#f3b3c6",Ld="#3f7d4a",Oh="#8a6a4a";function zy(i,t,e=Uy,n=Fy,s="#e74c3c"){let r=new zh,o=Uh(e,"#6f6a62",.45),a=(M,y,S,b,v,E=.9)=>r.add(new wn(y,2).scale(1,E,1),M,S,b,v),c=(M,y,S,b,v=0)=>{r.add(new be(b*.12,b*.18,b*1.3,6),Oh,y,v+b*.65,S),a(M,b*.72,y,v+b*1.6,S),a(M,b*.5,y+b*.45,v+b*1.35,S+b*.2),a(M,b*.46,y-b*.4,v+b*1.4,S-b*.15)},l=(M,y,S,b=0)=>{r.add(new be(S*.1,S*.16,S*2,6),Oh,M,b+S,y),a(Ld,S*.7,M,b+S*1.9,y,.42),a(Ld,S*.5,M+S*.3,b+S*2.35,y,.42)},u=(M,y,S,b,v,E=0)=>{let C=E?Math.PI/2:0;r.add(Pe(M+.026,y+.026,.02,.006,1),Ui,S,b,v,C),r.add(Pe(M,y,.026,.004,1),Oy,S,b,v,C),r.add(Pe(.008,y,.03,.002,1),Ui,S,b,v,C)},h=(M,y,S)=>{r.box(By,.085,.165,.02,M,y,S),r.box(Ui,.105,.012,.03,M,y+.165,S)},p=(M,y,S,b,v,E)=>{r.box(o,M+.02,.03,S+.02,b,v,E,.006),r.box(e,M,y,S,b,v,E,.018)},f=(M,y,S,b,v,E,C=!0)=>{let w=C?[y,M]:[M,y],I=C?Math.PI/2:0;r.add(fr().scale(w[0]-.012,S*.86,w[1]-.012),e,b,v-.004,E,I),r.add(ur().scale(w[0]+.11,S,w[1]+.08),n,b,v-.012,E,I)},d=(M,y,S,b,v,E)=>r.add(Hl(.45).scale(y+.13,S,M+.13),n,b,v,E,Math.PI/2),x=(M,y,S,b,v,E,C)=>{let w=new Ze;w.moveTo(-y/2,0),w.lineTo(y/2,0),w.lineTo(y/2,b),w.lineTo(-y/2,S),w.closePath();let I=new dn(w,{depth:M,bevelEnabled:!1});I.translate(0,0,-M/2),r.add(I,e,v,E,C,Math.PI/2);let D=Math.hypot(y,S-b)+.13;r.add(Pe(M+.12,.032,D,.01,1),n,v,E+(S+b)/2+.018,C,0,-Math.atan2(S-b,y))},m=(M,y,S,b,v=.075)=>{let E=Math.abs(S-M)+.05,C=Math.abs(b-y)+.05;r.box(Fh,E,v,C,(M+S)/2,0,(y+b)/2,.022)},g=(M,y,S,b=0)=>{r.box(S,.1,.05,.19,M,.018,y,.018,b),r.box("#3c4a57",.086,.036,.1,M,.06,y,.012,b)},_=xi/2-.03;if(i==="west")if(t==="compact")p(.42,.29,.36,-.02,0,-.06),f(.42,.36,.2,-.02,.29,-.06,!1),h(-.1,0,.125),u(.1,.09,.09,.17,.122),u(.07,.06,-.02,.36,.118),u(.12,.09,.192,.17,-.08,1),r.box(n,.16,.014,.09,-.1,.2,.16,.004),m(-_,_,-.2,_),m(.04,_,_,_),c(dr,.32,.26,.11);else if(t==="standard"){p(.48,.52,.38,-.12,0,-.1),f(.48,.38,.22,-.12,.52,-.1,!1),p(.26,.26,.3,.22,0,-.1),f(.26,.3,.13,.22,.26,-.1,!0),h(-.02,0,.095),r.box(n,.2,.018,.13,-.02,.21,.15,.005);for(let M of[-.1,.06])r.box(Ui,.016,.21,.016,M,0,.2,.004);u(.14,.12,-.23,.14,.092),u(.11,.1,-.23,.39,.092),u(.11,.1,-.01,.39,.092),u(.12,.1,.22,.15,.052),u(.13,.1,-.362,.39,-.1,2),r.box(Fi,.22,.012,.36,.3,0,.26,.003),g(.3,.25,"#e8e6df"),m(-_,0,-_,_),m(-_,_,-.1,_),c(dr,-.35,.31,.125)}else p(.52,.56,.42,-.16,0,-.14),f(.52,.42,.24,-.16,.56,-.14,!1),p(.4,.5,.34,.24,0,-.18),f(.4,.34,.2,.24,.5,-.18,!0),p(.24,.24,.2,.06,0,.13),f(.24,.2,.12,.06,.24,.13,!1),h(.06,0,.236),u(.17,.13,-.28,.14,.072),u(.17,.12,-.16,.42,.072),u(.08,.07,-.16,.64,.068),u(.13,.12,.31,.14,-.008),u(.13,.11,.31,.38,-.008),u(.08,.1,.17,.38,-.008),u(.14,.11,.442,.38,-.2,1),r.box(vs,.3,.03,.14,-.28,0,.15,.006),r.box(Fi,.24,.012,.42,.32,0,.24,.003),g(.27,.27,"#4a78a8"),g(.39,.27,"#d9d6cd"),m(-_,-.05,-_,_,.09),m(-_,_,-.02,_,.09),c(dr,-.36,.33,.14),c(dr,-.16,.36,.1),a(Fh,.05,.16,.04,.32);else if(i==="tebiro"){let M=(y,S,b,v)=>{r.box(Oh,b,.016,v*.06,y,0,S,.004);for(let E=0;E<v;E++)r.box(E%2?"#7cb84f":"#a3c94f",b-.04,.03,.022,y,.014,S+(E-(v-1)/2)*.056,.01)};if(t==="compact")p(.56,.24,.36,0,0,-.1),d(.56,.36,.17,0,.25,-.1),h(.16,0,.085),u(.2,.12,-.12,.12,.082),u(.12,.09,-.282,.14,-.1,2),r.box(vs,.3,.03,.08,-.12,0,.13,.005),M(-.22,.34,.34,3),a(Mo,.07,.34,.06,.3),r.box("#d9a441",.05,.05,.03,.24,0,.3,.006);else if(t==="standard")p(.66,.26,.44,-.04,0,-.14),d(.66,.44,.12,-.04,.27,-.14),p(.4,.2,.3,-.12,.3,-.16),d(.4,.3,.16,-.12,.5,-.16),h(.14,0,.085),r.box(n,.18,.016,.11,.14,.2,.13,.004),r.box(Ui,.015,.2,.015,.215,0,.17,.003),u(.24,.13,-.18,.13,.082),u(.12,.09,-.2,.41,-.008),u(.12,.09,-.03,.41,-.008),u(.14,.1,.292,.14,-.14,1),r.box(vs,.34,.03,.08,-.18,0,.13,.005),r.box(Fi,.24,.012,.34,.33,0,.27,.003),g(.33,.27,"#e3b23c"),M(-.24,.35,.34,3),c(Mo,.4,-.02,.09);else{p(.76,.27,.42,-.04,0,-.2),d(.76,.42,.12,-.04,.28,-.2),p(.5,.22,.32,-.12,.31,-.22),d(.5,.32,.18,-.12,.53,-.22),p(.28,.25,.28,-.28,0,.1),d(.28,.28,.14,-.28,.26,.1),h(.02,0,.015),r.box(n,.2,.018,.13,.02,.205,.07,.004),r.box(Ui,.016,.205,.016,.1,0,.12,.003),u(.16,.13,-.28,.13,.244),u(.16,.13,.21,.14,.014);for(let y of[-.28,-.12,.04])u(.1,.09,y,.43,-.058);u(.16,.1,.342,.15,-.2,1),r.box("#a9835c",.2,.19,.18,.36,0,-.34,.008),r.add(ur().scale(.23,.1,.24),Uh(n,"#777777",.3),.36,.185,-.34),r.box(Fi,.28,.012,.4,.31,0,.25,.003),g(.25,.26,"#f0efe9"),g(.38,.26,"#5a9a68"),M(-.27,.38,.32,2),M(.02,.34,.2,4),m(-_,-.2,-_,.3,.07),c(Mo,-.42,-.4,.12)}}else{let M=(S,b,v,E,C)=>{r.box(Pd,S,b,v,E,0,C,.014);for(let w=0;w<4;w++)r.box(Uh(Pd,"#7d7668",.35),S*.96,.006,.008,E,b*(w+.6)/4,C+v/2,.002)},y=(S,b,v,E)=>{r.box(vs,S,.012,.012,b,v+.07,E,.003);let C=Math.max(3,Math.round(S/.07));for(let w=0;w<C;w++)r.box(Ui,.008,.07,.008,b-S/2+.006+w*(S-.012)/(C-1),v,E,.002)};if(t==="compact"){M(.62,.1,.52,0,-.12),x(.42,.34,.4,.24,0,.1,-.14),h(.13,.1,.035),u(.18,.2,-.08,.1+.18,.033),u(.1,.07,-.212,.1+.16,-.16,2);for(let b=0;b<3;b++)r.box(Fi,.12,.034*(3-b),.05,.13,0,.165+b*.05,.004);l(-.34,.24,.13),a(Mo,.06,-.14,.04,.28),a(Mo,.05,.34,.04,.26)}else if(t==="standard"){M(.78,.13,.6,-.02,-.14),x(.42,.38,.62,.46,-.14,.13,-.2),x(.3,.32,.36,.24,.2,.13,-.17),u(.28,.17,-.14,.13+.13,-.008),u(.28,.15,-.14,.13+.42,-.008),h(.16,.13,-.005),u(.08,.13,.27,.13+.18,-.008),u(.14,.12,-.352,.13+.4,-.22,2),r.box(vs,.44,.02,.13,-.14,.13+.27,.05,.004),y(.44,-.14,.13+.29,.11);for(let b of[-.34,.06])r.box(Ui,.016,.27,.016,b,.13,.1,.003);for(let b=0;b<4;b++)r.box(Fi,.12,.13*(4-b)/4,.045,.16,0,.18+b*.045,.004);r.box(Fi,.2,.012,.26,.36,0,.32,.003),g(.36,.32,"#8d99a6"),l(-.4,.3,.14);for(let[b,v]of[[-.24,.27],[-.1,.27],[.02,.28]])a(Fh,.052,b,.04,v);c(dr,.42,-.02,.09)}else{M(.92,.1,.74,0,-.1),M(.88,.2,.44,0,-.24),x(.46,.4,.66,.5,-.16,.2,-.24),x(.36,.34,.42,.28,.24,.2,-.24),r.box(e,.3,.24,.2,.12,.1,.08,.012),r.box(n,.34,.024,.24,.12,.1+.24,.08,.006),u(.34,.18,-.16,.2+.14,-.038),u(.34,.17,-.16,.2+.44,-.038),u(.22,.16,.25,.2+.24,-.068),u(.12,.12,.18,.1+.12,.182),h(.05,.1,.185),u(.16,.14,-.392,.2+.42,-.26,2),r.box(vs,.5,.022,.17,-.18,.2+.28,.04,.004),y(.5,-.18,.2+.302,.12);for(let v of[-.41,.03])r.box(Ui,.018,.38,.018,v,.1,.11,.003);r.box(vs,.36,.018,.16,-.24,.1,.17,.004);for(let v=0;v<4;v++)r.box(Fi,.13,.1*(4-v)/4,.04,.05,0,.3+v*.04,.004);r.box(Fi,.24,.012,.2,.34,0,.36,.003),g(.33,.36,"#2f4858",Math.PI/2),l(-.41,.36,.15),l(.42,.06,.11,.1),m(-.3,.32,-.08,.32,.07),m(-.28,.43,-.04,.43,.06),c(dr,-.42,.12,.1,.1)}}return r.add(new be(.008,.008,.34,6),"#ffffff",-_+.02,.17,_-.06),r.add(Pe(.13,.08,.012,.004,1),s,-_+.09,.3,_-.06),r.build()}var Bh=null;function Vl(i,t,e,n,s){Bh=Bh||new we({vertexColors:!0,roughness:.78});let r=new Nt(zy(i,t,e,n,s),Bh);return r.castShadow=!0,r.receiveShadow=!0,r}var Wl=(i,t,e)=>i<t?t:i>e?e:i,pr=class{constructor(t){this.p=t;let e=t.length,n=this.cum=new Float64Array(e),s=this.t=[];for(let r=1;r<e;r++)n[r]=n[r-1]+Math.hypot(t[r].x-t[r-1].x,t[r].y-t[r-1].y,t[r].z-t[r-1].z);this.len=n[e-1];for(let r=0;r<e;r++){let o=t[Math.max(0,r-1)],a=t[Math.min(e-1,r+1)],c=Math.hypot(a.x-o.x,a.y-o.y,a.z-o.z)||1;s.push({x:(a.x-o.x)/c,y:(a.y-o.y)/c,z:(a.z-o.z)/c})}}at(t,e={}){let n=this.cum,s=n.length;t=Wl(t,0,this.len);let r=0,o=s-1;for(;o-r>1;){let M=r+o>>1;n[M]<=t?r=M:o=M}let a=n[o]-n[r]||1,c=(t-n[r])/a,l=c*c,u=l*c,h=this.p[r],p=this.p[o],f=this.t[r],d=this.t[o],x=2*u-3*l+1,m=(u-2*l+c)*a,g=3*l-2*u,_=(u-l)*a;return e.x=h.x*x+f.x*m+p.x*g+d.x*_,e.y=h.y*x+f.y*m+p.y*g+d.y*_,e.z=h.z*x+f.z*m+p.z*g+d.z*_,e.dx=f.x+(d.x-f.x)*c,e.dy=f.y+(d.y-f.y)*c,e.dz=f.z+(d.z-f.z)*c,e}},So=class{constructor(t,{v:e=.9,a:n=.28,dwell:s=2.5,start:r=0,from:o=0,to:a=t.len}={}){Object.assign(this,{rail:t,from:o,to:a,start:r});let c=this.D=a-o,l=Math.min(e/n,Math.sqrt(c/n));this.a=n,this.ta=l,this.v=n*l,this.run=2*l+Math.max(0,(c-n*l*l)/this.v),this.half=this.run+s}dist(t){let e=((t+this.start)%(this.half*2)+this.half*2)%(this.half*2),n=e>=this.half,s=Math.min(this.run,n?e-this.half:e),{a:r,ta:o,v:a,run:c,D:l}=this,u=s<o?r*s*s/2:s>c-o?l-r*(c-s)**2/2:r*o*o/2+a*(s-o);return this.from+(n?l-u:u)}},ky=.8,Hy=1/240,bo=class{constructor({id:t,arcs:e,stepMs:n=380,gates:s=[],start:r=0}){this.id=t,this.n=e.length,this.step=Math.max(60,n)/1e3,this.cum=[0];for(let o of e)this.cum.push(this.cum[this.cum.length-1]+o);this.total=this.cum[this.n],this.vc=this.total/this.n/this.step,this.acc=this.vc/(1.05*this.step),this.dec=this.vc*this.vc/(2*.52*this.total/this.n),this.gates=s,this.s=0,this.v=0,this.a=0,this.t=-.25*this.step,this.cursor=r,this.since=0,this.moving=!0,this.done=!1}sync(t,e){(t!==this.cursor||e!==this.moving)&&((t>this.cursor||!this.moving)&&(this.since=0),this.cursor=Math.max(this.cursor,t),this.moving=e)}resync(){let t=this.cum[Math.min(this.n,this.cursor)];this.s<t&&(this.s=t),this.v=0,this.done=this.s>=this.total-1e-6}get limit(){if(this.cursor>=this.n)return this.total;if(!this.moving)return Math.max(this.cum[this.cursor],Math.min(this.total,this.s+(this.s>this.cum[this.cursor]?this.v*this.v/(2*this.dec):0)));for(let t of this.gates)if(t>this.cursor)return this.cum[t];return this.total}advance(t){if(this.done)return this.s;let e=t;for(;e>1e-9&&!this.done;){let n=Math.min(Hy,e);if(e-=n,this.t+=n,this.since+=n,this.t<0)continue;let s=this.limit,r=s-this.s,o=this.cursor+(this.moving?Math.min(1,this.since/this.step):0),a=this.s/this.total*this.n-(Math.min(this.n,o)-ky),c=this.moving?Wl(1-a*.3,.88,1.12):1;a<-2.2&&(c=1.9);let l=Math.sqrt(2*this.dec*Math.max(0,r)),u=Math.min(this.vc*c,l),h=this.v;this.v+=Wl(u-this.v,-this.dec*1.35*n,this.acc*n),r<1e-4||r<.02&&this.v<.03?(this.s=Math.max(this.s,s),this.v=0):this.s=Math.min(s,this.s+(h+this.v)/2*n),this.s>=s&&(this.v=0),this.a=(this.v-h)/n,this.s>=this.total-1e-6&&this.cursor>=this.n&&(this.s=this.total,this.v=0,this.done=!0)}return this.s}where(t=this.s){let e=0;for(;e<this.n-1&&t>=this.cum[e+1];)e++;return{i:e,f:Wl((t-this.cum[e])/(this.cum[e+1]-this.cum[e]),0,1)}}get resting(){return this.v<1e-4&&this.t>=0}};var Sn=(i,t,e)=>({d:i.nearestPath(t,e).d-Ln});function Ms(i,t,e,n,s,r=.2,o=.02,a=e,c=0){let l=Rn(t,r),u=[],h=[],p=[[-e/2-.02,-o],[-e/2,0],[e/2,0],[e/2+.02,-o]];l.forEach(m=>{let g=-m.dz,_=m.dx,M=Math.max(i.height(m.x-g*a/2,m.z-_*a/2),i.height(m.x+g*a/2,m.z+_*a/2),i.height(m.x,m.z),.07)+n;for(let[y,S]of p)u.push(m.x+g*(y+c),M+S,m.z+_*(y+c))});let f=p.length;for(let m=0;m<l.length-1;m++)for(let g=0;g<f-1;g++){let _=m*f+g,M=_+1,y=_+f,S=y+1;h.push(_,M,y,M,S,y)}let d=new Te;d.setAttribute("position",new ee(u,3)),d.setIndex(h),d.computeVertexNormals();let x=new Nt(d,s);return x.receiveShadow=!0,x}function Gy(i,t,e,n,s=.3,r=.3){let o=Rn(t,(s+r)/2),a=[];for(let c=0;c<o.length;c+=2){let l=o[c],u=new zn(.035,s);u.rotateX(-Math.PI/2),u.rotateY(Math.atan2(l.dx,l.dz)),u.translate(l.x,Math.max(i.height(l.x,l.z),.07)+e,l.z),a.push(u)}return new Nt(_s(a),n)}var mr={uCam:{value:new B},uCar:{value:new B},uOn:{value:0},uTime:{value:0}};function Nd(i,t=!1){i.userData.occl||(i.userData.occl=!0,i.onBeforeCompile=e=>{Object.assign(e.uniforms,mr),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},i.customProgramCacheKey=()=>"occl"+t)}var Dd={spring:["#7fb65c","#6ca851","#8cc067","#5f9a4c"],earlysummer:["#6fb257","#5aa24d","#88c05c","#4c9348"],summer:["#4f9a4c","#3f8a47","#62a855","#377c41"],autumn:["#7d9f50","#5f8f4a","#94a653"]},Vy={spring:["#f3b9c9","#f7c9d5","#eaa6bb"],earlysummer:["#b7d86a","#a3cf5e"],summer:["#79b84f","#8cc35b"],autumn:["#d98a3a","#cc6433","#e0ac47","#c24f38","#b9803a"]},Wy={spring:.16,earlysummer:.2,summer:.15,autumn:.34},kh={west:"spring",yama:"spring",tebiro:"earlysummer",ofuna:"summer",coastwest:"summer",shichiri:"summer",kitakamakura:"autumn",central:"autumn"},Eo={west:{walls:["#fbf5e6","#f4ead2","#f7f3ea","#e9e1d0"],roofs:["#5b6675","#8b5a45","#4f6173","#6e7a80","#a0644c"],gable:.8,tall:.6},tebiro:{walls:["#f6efdd","#efe3c8","#e7ddca","#f2ece0"],roofs:["#6f7780","#7d5a48","#557263","#8a6a52"],gable:.35,tall:.4},ofuna:{walls:["#f4f0e8","#e6e4df","#dfe6ea","#f1e2cf","#e8d5c4"],roofs:["#8d949b","#6d7780","#7b6a5c"],gable:.5,tall:.8},kitakamakura:{walls:["#efe3cb","#d9c4a2","#e6d9c0"],roofs:["#50555c","#5b4a3f","#454b52"],gable:.75,tall:.2},yama:{walls:["#fbf8f0","#efe9dc","#e4ddd0","#dbe0dc"],roofs:["#5c5248","#4c5b52","#6b6f73"],gable:.25,tall:.6,shed:.6},coastwest:{walls:["#ffffff","#f4f7f8","#fbf3e2","#dfeef2"],roofs:["#4a7f9c","#5f97a6","#c98257","#5d6b78"],gable:.6,tall:.6},shichiri:{walls:["#ffffff","#f6fafa","#fdf2df","#d9ecf1"],roofs:["#3f86a3","#64a3b0","#cf8a5d","#6b7f8a"],gable:.55,tall:.6},central:{walls:["#f5ead4","#efe0c4","#f8f2e6","#e3d0b0"],roofs:["#565c63","#6e4f40","#4e5a55"],gable:.7,tall:.5}};function Xy(i,t,e){let n=new Re,s=Ee(t,{roughness:.45}),r=Ee(e,{roughness:.5}),o=Ee("#2b3a4a",{roughness:.15,metalness:.3}),a=Ee("#8e959c",{roughness:.6});for(let c=0;c<i;c++){let l=-c*.6,u=new Nt(Pe(.24,.24,.56,.06),s);u.position.set(0,.16,l);let h=new Nt(Pe(.245,.04,.54,.015),r);h.position.set(0,.11,l);let p=new Nt(Pe(.245,.06,.48,.02),o);p.position.set(0,.2,l);let f=new Nt(Pe(.2,.03,.5,.012),a);f.position.set(0,.29,l),n.add(u,h,p,f)}return ji(n)}function qy(){let i=new Re,t=Ee("#2f7d4e",{roughness:.45}),e=Ee("#efe3b5",{roughness:.45}),n=Ee("#2b3a4a",{roughness:.15,metalness:.3}),s=Ee("#7d838a");for(let o of[-.36,.36]){let a=new Nt(Pe(.28,.14,.68,.06,3),t);a.position.set(0,.12,o);let c=new Nt(Pe(.28,.13,.68,.06,3),e);c.position.set(0,.25,o);let l=new Nt(Pe(.285,.06,.56,.025),n);l.position.set(0,.25,o);let u=new Nt(Pe(.24,.03,.6,.015),s);u.position.set(0,.325,o),i.add(a,c,l,u)}let r=new Nt(new en(.02,.1,.12),s);return r.position.set(0,.38,.36),r.rotation.x=.5,i.add(r),ji(i)}function Yy(){let i=new Re,t=Ee("#f5f5f2",{roughness:.35}),e=Ee("#d9502a",{roughness:.45}),n=Ee("#2b3a4a",{roughness:.15,metalness:.3}),s=Ee("#8f969e");for(let r of[-.3,.3]){let o=new Nt(new Ri(.15,.42,6,14),t);o.rotation.x=Math.PI/2,o.position.set(0,0,r);let a=new Nt(new Ri(.153,.42,6,14),e);a.rotation.x=Math.PI/2,a.scale.set(1,1,.25),a.position.set(0,-.06,r);let c=new Nt(new Ri(.152,.38,6,14),n);c.rotation.x=Math.PI/2,c.scale.set(1,1,.35),c.position.set(0,.05,r);let l=new Nt(Pe(.08,.2,.18,.03),s);l.position.set(0,.24,r),i.add(o,a,c,l)}return ji(i)}var Zy=[[-6.25,-16.6,1.2],[-9.5,-18.3,1.2],[-18.2,7,1.3],[4.95,-1.4,1.7],[6.15,.55,.8],[-2.4,6.4,1],[-6.6,-18.4,2]];function Ud(i){let t={west:[-11.9,0],tebiro:[-14.6,-10.6],yama:[-4.7,-4.3]},e=xi/2,n=[],s=i.net.roads.map(h=>[h.pts,h.w/2+.14]).concat(i.net.rails.map(h=>[h,.3]),[[i.scenery.monorail,.45]]).map(([h,p])=>[Rn(h,.15),p]),r=i.scenery,o=Object.values(r.schools).filter(h=>h[2]).map(([h,p,f])=>[h+f[0],p+f[1]]),[a,c]=r.kamakura,l=Zy.concat([[a,c,1.5],[a+.9,c+.3,.8]],r.temples.map(([h,p])=>[h,p,1.1]),i.net.tunnels.map(h=>[h.x+h.dx*.8,h.z+h.dz*.8,h.w/2+.9]),[[r.stationWest[0],r.stationWest[1],1.3]],Object.values(r.schools).map(([h,p])=>[h,p,1.3]),o.map(([h,p])=>[h,p,1])),u=(h,p)=>l.every(([f,d,x])=>(f-h)**2+(d-p)**2>x*x)&&s.every(([f,d])=>f.every(x=>(x.x-h)**2+(x.z-p)**2>d*d));i.plots={};for(let[h,[p,f]]of Object.entries(t)){let d=[];for(let m=-30;m<=30;m++)for(let g=-30;g<=30;g++){let _=p+m*.18,M=f+g*.18,y=1/0,S=-1/0,b=0,v=M<ze(_)-2.6;for(let E=-1;v&&E<=1;E++)for(let C=-1;C<=1;C++){let w=_+E*e,I=M+C*e,D=i.height(w,I);if(y=Math.min(y,D),S=Math.max(S,D),b+=D/9,Sn(i,w,I).d<(i.street?.82:.68)||!u(w,I)){v=!1;break}}v&&S-y<1.1&&d.push({x:_,z:M,y:b,w:(m*m+g*g)*.03+(S-y)*9})}d.sort((m,g)=>m.w-g.w);let x=i.plots[h]=[];for(let m of d){if(x.length>=8)break;if(n.some(y=>Math.abs(y.x-m.x)<xi+.14&&Math.abs(y.z-m.z)<xi+.14))continue;let g=0,_=1/0;for(let y=0;y<4;y++){let S=y*Math.PI/2,b=Sn(i,m.x+Math.sin(S)*.9,m.z+Math.cos(S)*.9).d;b<_-.02&&(_=b,g=S)}let M={x:m.x,y:m.y+(i.street?.06:.02),z:m.z,ry:g,half:e};x.push(M),n.push(M)}}if(i.street)for(let[h,p]of o){let f=i.nearestPath(h,p);i.flats.push({x:h,z:p,y:f.d<2.6?Math.min(i.height(h,p),f.y+.22):i.height(h,p),half:.95})}for(let h of n)i.flats.push({x:h.x,z:h.z,y:h.y-(i.street?.06:.02),half:e});return i.plots}function Fd(i){let t=new Re;t.name="props";let e=new Re,n=new Re;t.add(n);let s=new kl,r=ed(20261219),o=new Map,a=(T,P)=>T*4099+P,c=0,l=(T,P,L)=>{let Z=a(Math.floor(T),Math.floor(P));o.has(Z)||o.set(Z,[]),o.get(Z).push([T,P,L]),c=Math.max(c,L)},u=(T,P,L)=>{let Z=Math.ceil(L+c),J=Math.floor(T),q=Math.floor(P);for(let rt=-Z;rt<=Z;rt++)for(let ot=-Z;ot<=Z;ot++){let gt=o.get(a(J+rt,q+ot));if(gt){for(let[_t,Ht,re]of gt)if((_t-T)**2+(Ht-P)**2<=(re+L)**2)return!1}}return!0};for(let T of Object.values(i.plots))for(let P of T)for(let L of[-.35,0,.35])for(let Z of[-.35,0,.35])l(P.x+L,P.z+Z,.24);let h=(T,P)=>i.height(T,P),p=[],f=(T,P,L,Z)=>p.push({text:T,x:P,y:L,z:Z});for(let T of i.tiles)(!T.next.length||!i.prev.get(T.id).length)&&l(T.anchor.x,T.anchor.z,1.25);let d=Ee("#85888d",{roughness:.92}),x=Ee("#dcd7ca",{roughness:.95}),m=Ee("#a9a9a4",{roughness:.95}),g=new On({color:16052710}),_=i.net;for(let T of _.roads)t.add(Ms(i,T.pts,T.w+.2,.014,x,.12,.03));for(let T of _.roads){t.add(Ms(i,T.pts,T.w,.022,d,.12,.02,T.w+.2));let P=Rn(T.pts,.1),L=Math.round(T.cut[0]/.1),Z=Math.round(T.cut[1]/.1);t.add(Gy(i,P.slice(L,P.length-Z).map(J=>[J.x,J.z]),.03,g));for(let J of Rn(T.pts,.35))l(J.x,J.z,T.w/2+.14)}let M=(T,P,L,Z,J,q=-9)=>{let rt=new Js(T,10).rotateX(-Math.PI/2),ot=rt.attributes.position,gt=Math.max(q,h(P,L));for(let Ht=0;Ht<ot.count;Ht++)gt=Math.max(gt,h(P+ot.getX(Ht),L+ot.getZ(Ht)));rt.translate(P,gt+Z,L);let _t=new Nt(rt,J);return _t.receiveShadow=!0,t.add(_t),gt},y=(T,P=0)=>{let L=new Ze;if(L.absarc(0,0,T,0,Math.PI*2),P){let Z=new Ci;Z.absarc(0,0,P,0,Math.PI*2,!0),L.holes.push(Z)}return L};{let[T,P]=_.plaza,L=M(y(.84),T,P,.02,x);M(y(.72,.25),T,P,.03,d,L),t.add(Ms(i,i.scenery.r304.filter(q=>q[1]<P+1),.56,.036,d,.12,.02,.76));let Z=new Nt(new be(.26,.27,.06,28),Ee("#dcd7ca"));Z.position.set(T,L+.02,P),e.add(Z);let J=new Nt(new be(.22,.22,.02,28),Ee("#8fc063"));J.position.set(T,L+.055,P),e.add(J);for(let[q,rt,ot]of[[0,0,"#5a9a4c"],[.12,.04,"#f0c24d"],[-.1,.08,"#e58fa8"],[0,-.13,"#ffffff"]]){let gt=new Nt(new wn(q||rt?.05:.12,1),Ee(ot));gt.position.set(T+q,L+(q||rt?.08:.14),P+rt),e.add(gt)}l(T,P,.95)}{let T=new Ze;T.moveTo(-.62,-.05),T.lineTo(.62,-.05),T.lineTo(.62,.86),T.lineTo(-.62,.86),T.closePath(),M(T,4.95,-.02,.018,Ee("#d9d0bb",{roughness:.95}))}t.add(Ms(i,[[4.95,7.6],[4.95,-.2]],.24,.07,Ee("#dccba4"),.2,.06)),t.add(Ms(i,nd(.17),.08,.05,Ee("#cfcabd"),.2,.16));let S=Ee("#b8b2a5",{roughness:.9}),b=Ee("#d6d1c4",{roughness:.9}),v=new On({color:1909030});for(let T of _.tunnels){let P=Math.atan2(-T.dx,-T.dz),L=Math.cos(P),Z=-Math.sin(P),J=.56,q=new Ze;q.moveTo(-T.w/2,-.3),q.lineTo(T.w/2,-.3),q.lineTo(T.w/2,T.h),q.lineTo(-T.w/2,T.h),q.closePath();let rt=(ot,gt,_t,Ht,re)=>{let pe=new Nt(ot,gt);return pe.position.set(T.x+L*_t+Math.sin(P)*re,T.y+Ht,T.z+Z*_t+Math.cos(P)*re),pe.rotation.y=P,pe.castShadow=pe.receiveShadow=!0,e.add(pe),pe};for(let[ot,gt]of T.holes){let _t=(ot[0]-T.x)*L+(ot[1]-T.z)*Z,Ht=Math.min(.36,T.h-.16-gt),re=(Ye,tn)=>(Ye.moveTo(_t-tn,-.29),Ye.lineTo(_t-tn,Ht),Ye.absarc(_t,Ht,tn,Math.PI,0,!0),Ye.lineTo(_t+tn,-.29),Ye.closePath(),Ye);q.holes.push(re(new Ci,gt));let pe=new Nt(new Js(re(new Ze,gt+.03),16),v);pe.position.set(T.x-Math.sin(P)*.12,T.y,T.z-Math.cos(P)*.12),pe.rotation.y=P,t.add(pe);let Ie=re(new Ze,gt+.06);Ie.holes.push(re(new Ci,gt)),rt(new dn(Ie,{depth:.05,bevelEnabled:!1,curveSegments:14}),b,0,0,0)}rt(new dn(q,{depth:J,bevelEnabled:!1,curveSegments:14}),S,0,0,-J),rt(Pe(T.w+.12,.09,.2,.02),b,0,T.h+.03,-.05),l(T.x,T.z,T.w/2+.1),l(T.x+T.dx*.6,T.z+T.dz*.6,T.w/2+.2);for(let ot of[-.8,-1.6])l(T.x+T.dx*ot,T.z+T.dz*ot,T.w/2+.35)}let E=Ee("#a39785",{roughness:1}),C=Ee("#6e7075",{metalness:.5,roughness:.4}),w=(T,P)=>{t.add(Ms(i,T,P,.012,E));for(let L of[-.075,.075])t.add(Ms(i,T,.02,.03,C,.2,.005,P,L));for(let L of Rn(T,.35))l(L.x,L.z,P/2+.1)};for(let T of _.rails)w(T,.34);let I=qy();t.add(I);let D=1.5,k=new qi(i.scenery.monorail.map(([T,P])=>new B(T,0,P)),!1,"centripetal"),N=Rn(k.getSpacedPoints(400).map(T=>[T.x,T.z]),.2);{let T=N.map(J=>{let q=.1;for(let[rt,ot]of[[0,0],[.6,0],[-.6,0],[0,.6],[0,-.6]])q=Math.max(q,h(J.x+rt,J.z+ot));return q+D}),P=(J,q,rt)=>J.map((ot,gt)=>rt(Array.from({length:q*2+1},(_t,Ht)=>J[Math.max(0,Math.min(J.length-1,gt+Ht-q))]))),L=J=>J.reduce((q,rt)=>q+rt,0)/J.length,Z=P(P(P(T,6,J=>Math.max(...J)),12,L),8,L);N.forEach((J,q)=>{J.y=Z[q]});for(let J=0;J<N.length;J++){let q=0,rt=0;for(let gt=-3;gt<=3;gt++){let _t=N[Math.max(0,Math.min(N.length-1,J+gt))];q+=_t.dx,rt+=_t.dz}let ot=Math.hypot(q,rt)||1;N[J].sx=q/ot,N[J].sz=rt/ot}}let W=(T,P)=>{let L=N[0],Z=1/0;for(let J of N){let q=(J.x-T)**2+(J.z-P)**2;q<Z&&(Z=q,L=J)}return L},K=(T,P)=>W(T,P).y,Y=(T,P)=>{let L=W(T,P);return{x:L.sx,z:L.sz}};{let T=[[-.1,-.14],[-.11,-.12],[-.11,.1],[-.09,.12],[.09,.12],[.11,.1],[.11,-.12],[.1,-.14],[-.1,-.14]],P=[],L=[];N.forEach(rt=>{for(let[ot,gt]of T)P.push(rt.x-rt.sz*ot,rt.y+gt,rt.z+rt.sx*ot)});let Z=T.length;for(let rt=0;rt<N.length-1;rt++)for(let ot=0;ot<Z-1;ot++){let gt=rt*Z+ot,_t=gt+1,Ht=gt+Z,re=Ht+1;L.push(gt,_t,Ht,_t,re,Ht)}let J=new Te;J.setAttribute("position",new ee(P,3)),J.setIndex(L),J.computeVertexNormals();let q=new Nt(J,Ee("#d9dce1",{roughness:.55,side:nn}));q.castShadow=!0,t.add(q)}let ft=Ee("#9fb0a8",{roughness:.55,metalness:.2});for(let T=0;T<N.length;T+=12){let P=N[T],L=.36,Z=P.x+P.sz*L,J=P.z-P.sx*L;if(Sn(i,Z,J).d<.8||!u(Z,J,.02))continue;l(Z,J,.2);let q=Math.max(h(Z,J),.05),rt=P.y+.2,ot=new Nt(new be(.06,.08,rt-q,12),ft);ot.position.set(Z,(q+rt)/2,J),ot.castShadow=!0,e.add(ot);let gt=new Nt(Pe(L+.14,.08,.1,.03),ft);gt.position.set((Z+P.x)/2,rt,(J+P.z)/2),gt.rotation.y=Math.atan2(P.sx,P.sz)+Math.PI/2,gt.castShadow=!0,e.add(gt);let _t=new Nt(Pe(.08,.1,.12,.03),ft);_t.position.set(P.x,rt-.08,P.z),e.add(_t)}let st=Yy();t.add(st),Id({group:e,H:h,occupy:l,free:u,label:f,L:i,monoY:K,monoDir:Y,mono:N,train:(T,P,L,Z,J,q)=>{let rt=Xy(Z,J,q);return rt.position.set(T,Math.max(h(T,P),.07)+.02,P),rt.rotation.y=L,t.add(rt),new Re}});let F=T=>{T.deleteAttribute("normal"),T.deleteAttribute("uv");let P=T.attributes.position,L=new Float32Array(P.count*3),Z=new B;for(let J=0;J<P.count;J++)Z.fromBufferAttribute(P,J).normalize().toArray(L,J*3);return T.setAttribute("normal",new Se(L,3)),Cn(T)},G=(()=>{let T=[-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,.5,0,1,-.22,0,1,.22],P=[0,4,1,1,4,5,1,5,2,2,5,3,3,5,4,3,4,0],L=new Te;L.setAttribute("position",new ee(T,3)),L.setIndex(P);let Z=L.toNonIndexed();return Z.computeVertexNormals(),Cn(Z)})(),tt=(()=>{let T=new Ze;T.moveTo(-.5,0),T.lineTo(0,1),T.lineTo(.5,0),T.lineTo(.42,0),T.lineTo(0,.84),T.lineTo(-.42,0),T.closePath();let P=new dn(T,{depth:1,bevelEnabled:!1});return P.translate(0,0,-.5),Cn(P)})(),ct=(()=>{let T=new Ze;T.moveTo(-.5,0),T.lineTo(.5,0),T.lineTo(.5,1),T.closePath();let P=new dn(T,{depth:1,bevelEnabled:!1});return P.translate(0,0,-.5),P.rotateY(-Math.PI/2),Cn(P)})(),O={wall:Cn(Pe(1,1,1,.035,1)),box:Cn(new en(1,1,1)),gable:tt,fill:Cn(fr()),hip:G,shed:ct,trunk:Cn(Gl()),blob:F(new wn(1,1)),bush:F(new wn(1,0)),cone:Cn(Ed()),cyl:Cn(new be(.5,.5,1,8)),leaf:Cn(new Wn(.16,1,4,1).rotateX(Math.PI/2).translate(0,0,.5)),sail:Cn(new Wn(.5,1,3,1))},X=T=>T[Math.floor(r()*T.length)],nt=(T,P,L,Z,J)=>[T+Math.cos(L)*Z+Math.sin(L)*J,P-Math.sin(L)*Z+Math.cos(L)*J],j=(T,P,L,Z,J,q,rt,ot,gt,_t,Ht,re,pe=0,Ie=0)=>{let[Ye,tn]=nt(L,J,q,rt,gt);s.add(T,P,Ye,Z+ot,tn,_t,Ht,re,q+pe,Ie)},at=(T,P,L,Z=1,J=!0,q=null)=>{let rt=h(T,P)-.02,ot=(.17+r()*.1)*Z,gt=q==null?r()<Wy[L]:q,_t=X(gt?Vy[L]:Dd[L]),Ht=r()*6;if(!gt&&L!=="earlysummer"&&r()<.16){s.add(O.trunk,"#7d5c40",T,rt,P,ot*.2,ot*.8,ot*.2),s.add(O.cone,_t,T,rt+ot*.4,P,ot*1.7,ot*3,ot*1.7,Ht,.012);return}s.add(O.trunk,gt&&L==="spring"?"#6b4a3c":"#7d5c40",T,rt,P,ot*.18,ot*1.5,ot*.18);let re=rt+ot*1.75,pe=.03;J?(s.add(O.blob,_t,T,re,P,ot*.86,ot*.78,ot*.86,Ht,pe),s.add(O.blob,_t,T+Math.cos(Ht)*ot*.55,re-ot*.12,P+Math.sin(Ht)*ot*.55,ot*.6,ot*.52,ot*.6,Ht,pe),s.add(O.bush,_t,T+Math.cos(Ht+2.3)*ot*.55,re+ot*.22,P+Math.sin(Ht+2.3)*ot*.55,ot*.58,ot*.5,ot*.58,Ht,pe)):(s.add(O.blob,_t,T,re,P,ot*.92,ot*.8,ot*.92,Ht,pe),s.add(O.bush,_t,T+Math.cos(Ht)*ot*.6,re-ot*.1,P+Math.sin(Ht)*ot*.6,ot*.66,ot*.56,ot*.66,Ht,pe))},yt=(T,P,L=.24)=>{let Z=h(T,P),J=r()<.5?"#3f7a49":"#4e8a50",q=r()*6;s.add(O.trunk,"#7a5a43",T,Z,P,L*.16,L*2.4,L*.16),s.add(O.blob,J,T,Z+L*2.3,P,L*.75,L*.3,L*.75,q,.015),s.add(O.blob,J,T+Math.cos(q)*L*.5,Z+L*1.75,P+Math.sin(q)*L*.5,L*.5,L*.22,L*.5,q,.012)},Wt=(T,P,L=1)=>{let Z=h(T,P);s.add(O.trunk,"#96795a",T,Z,P,.028*L,.62*L,.028*L);for(let J=0;J<7;J++){let q=J/7*Math.PI*2;s.add(O.leaf,J%2?"#5aa04c":"#4c8f45",T,Z+.62*L,P,.42*L,.1*L,.26*L,q,.03)}s.add(O.bush,"#5aa04c",T,Z+.63*L,P,.05*L,.05*L,.05*L)},St=(T,P,L,Z=.09)=>s.add(O.bush,L,T,h(T,P)+Z*.4,P,Z,Z*.8,Z,r()*6,.006),te=(T,P,L,Z,J)=>{for(let q of T){let rt=i.tilePos(q),ot=i.tangent.get(q);for(let gt of[-1,1])for(let _t of L){let Ht=rt.x-ot.z*gt*P+ot.x*_t,re=rt.z+ot.x*gt*P+ot.z*_t;Sn(i,Ht,re).d>.7&&u(Ht,re,.12)&&(at(Ht,re,Z,J,!0,!0),l(Ht,re,.2))}}};te(["T02","T03","T04","T05"],i.street?1.2:.9,[0],"spring",.95),te(i.street?["T38","T39","T40","T41"]:["T38","T39","T40","T41","T43","T44"],i.street?1.05:.84,[0],"spring",1.05);for(let T=7.2;T>.9;T-=1.05)at(4.95,T,"spring",.46,!0,!0);for(let T=7.4;T>.4;T-=1.8)for(let P of[-.38,.38])u(4.95+P*1.18,T,.02)&&(at(4.95+P*1.18,T,"autumn",.55,!0,!0),l(4.95+P*1.18,T,.1));let jt=i.plots,ht=[],Et=xi/2;for(let[T,P]of Object.entries(jt))P.forEach((L,Z)=>{s.add(O.wall,"#c3bbaa",L.x,L.y-.1,L.z,xi+.04,.2,xi+.04),s.add(O.box,"#a5cf78",L.x,L.y,L.z,xi-.02,.014,xi-.02),ht.push([T+"-"+Z,L.x,L.y,L.z,L.ry])});let xt=new Wi(_s([new en(.02,.18,.02).translate(0,.09,0),new en(.2,.11,.016).translate(0,.18,.012)]),Ee("#f7f0dc"),ht.length);xt.userData.index=new Map(ht.map((T,P)=>[T[0],P])),ht.forEach(([,T,P,L,Z],J)=>{let[q,rt]=nt(T,L,Z,.2,.3);xt.setMatrixAt(J,new ge().makeRotationY(Z).setPosition(q,P,rt))}),xt.userData.base=xt.instanceMatrix.array.slice(),xt.castShadow=!0,xt.computeBoundingSphere(),t.add(xt);let Bt=(T,P,L,Z)=>i.tiles.every(J=>{let q=Math.hypot(J.anchor.x-T,J.anchor.z-P);return q>3.2||L-i.tileY.get(J.id)<=Math.max(0,q-.4-Z)*.95}),Tt=(T,P,L,Z,J,q=.62,rt=.34,ot=0)=>{let gt=1/0,_t=-1/0;for(let Ht of[-.5,0,.5])for(let re of[-.5,0,.5]){let[pe,Ie]=nt(T,P,L,Ht*Z,re*J),Ye=h(pe,Ie);if(gt=Math.min(gt,Ye),_t=Math.max(_t,Ye),Sn(i,pe,Ie).d<q||Ie>ze(pe)-1.75)return null}return _t-gt>rt||!u(T,P,Math.min(Z,J)*.5)||ot&&i.street&&!Bt(T,P,_t+ot,Math.min(Z,J)*.5)?null:{y:_t+.01,lo:gt}},$t="#6d95b0",Gt="#fbfaf5",le=(T,P,L,Z,J,q,rt,ot)=>{for(let gt of[1,-1])for(let _t=0;_t<ot;_t++){let Ht=((_t+.5)/ot-.5)*J*.92;j(O.box,Gt,T,P,L,Z,Ht,rt,gt*q/2,J*.2+.024,.124,.014),j(O.box,$t,T,P,L,Z,Ht,rt,gt*q/2,J*.2,.1,.022)}for(let gt of[1,-1])j(O.box,$t,T,P,L,Z,gt*J/2,rt,0,.02,.1,q*.32)},de=0,ye=(T,P,L,Z)=>{let J=Eo[Z]||Eo.west,q=.56+r()*.2,rt=.46+r()*.12,ot=r()<J.tall&&Sn(i,T,P).d>1.45,gt=Tt(T,P,L,q+.12,rt+.12,.62,.36,ot?.8:.55);if(!gt)return!1;let _t=gt.y,Ht=ot?.52:.29,re=X(J.walls),pe=X(J.roofs);s.add(O.box,"#b9b2a4",T,(_t+.03+gt.lo-.05)/2,P,q+.03,_t-gt.lo+.08,rt+.03,L),j(O.wall,re,T,_t,P,L,0,Ht/2+.02,0,q,Ht,rt);let Ie=Ht+.02;((Fe,R,H,it,$,et)=>{let Dt=r();if(J.shed&&Dt<J.shed){j(O.shed,re,T,_t,P,L,H,$,it,Fe,.14,R);let[ae,me]=nt(T,P,L,H,it);V.makeRotationFromEuler(qe.set(-Math.atan2(.14,R),L,0,"YXZ")).scale(ue.set(Fe+.12,.03,Math.hypot(R,.14)+.12)).setPosition(ae,_t+$+.085,me),s.addM(O.box,pe,V);return}let Vt=Fe>=R,Lt=Vt?R:Fe,Ot=Vt?Fe:R,Xt=Vt?Math.PI/2:0;Dt<(J.shed||0)+J.gable?(j(O.fill,re,T,_t,P,L,H,$-.005,it,Lt-.01,et*.84,Ot-.01,Xt),j(O.gable,pe,T,_t,P,L,H,$-.02,it,Lt+.14,et,Ot+.11,Xt)):(j(O.box,pe,T,_t,P,L,H,$+.008,it,Fe+.13,.024,R+.13),j(O.hip,pe,T,_t,P,L,H,$+.02,it,Lt+.13,et*.82,Ot+.13,Xt))})(q,rt,0,0,Ie,rt*.44),le(T,_t,P,L,q,rt,.2,2),ot&&le(T,_t,P,L,q,rt,.42,2),j(O.box,"#7a5438",T,_t,P,L,0,.1,rt/2,.09,.17,.024);let tn=r();if(tn<.35)j(O.box,pe,T,_t,P,L,0,.215,rt/2+.05,.2,.02,.12);else if(tn<.6&&ot)j(O.box,Gt,T,_t,P,L,q*.1,.3,rt/2+.045,q*.6,.07,.09),j(O.box,"#9fb4bf",T,_t,P,L,q*.1,.325,rt/2+.04,q*.55,.03,.08);else if(tn<.75){let[Fe,R]=nt(T,P,L,q*.5+.1,.05);Sn(i,Fe,R).d>.75&&(j(O.wall,re,T,_t,P,L,q*.5+.06,.12,.04,.2,.24,rt*.7),j(O.box,pe,T,_t,P,L,q*.5+.06,.25,.04,.27,.025,rt*.7+.08))}let ii=r(),Ss=(Fe,R)=>{let[H,it]=nt(T,P,L,Fe,R);return Sn(i,H,it).d>.66&&u(H,it,.03)?[H,it]:null};if(ii<.4){let Fe=Ss(-q*.42,rt/2+.13);Fe&&St(Fe[0],Fe[1],"#5d9a4c",.075);let R=Ss(-q*.2,rt/2+.14);R&&St(R[0],R[1],X(["#6aa654","#e58fa8","#f0c24d"]),.06)}if(ii>.55){let Fe=Ss(q/2+.17,rt*.25);if(Fe){let R=h(Fe[0],Fe[1]),H=X(["#e9e7e0","#5a7fa8","#b84c42","#74808a","#e0b84a"]);s.add(O.wall,H,Fe[0],R+.055,Fe[1],.11,.06,.23,L),s.add(O.wall,"#465461",Fe[0],R+.095,Fe[1],.095,.04,.12,L)}}if(ii>.45&&ii<.7){let Fe=Ss(-q/2-.14,-rt*.2);Fe&&at(Fe[0],Fe[1],kh[Z],.8)}return l(T,P,Math.max(q,rt)*.56),de++,!0},V=new ge,qe=new _n,ue=new B,Le=["#d9534a","#3f8f7c","#e0a13a","#4a78a8","#b85f8f","#5a9a4f"],At=(T,P,L,Z)=>{let J=Eo[Z]||Eo.central,q=.6+r()*.24,rt=.52,ot=Tt(T,P,L,q+.06,rt+.06);if(!ot)return!1;let gt=ot.y,_t=Z==="ofuna"?2+Math.floor(r()*2):1+Math.floor(r()*2),Ht=.05+_t*.24,re=X(J.walls),pe=X(Le);s.add(O.box,"#b9b2a4",T,(gt+ot.lo-.05)/2,P,q+.03,gt-ot.lo+.06,rt+.03,L),j(O.wall,re,T,gt,P,L,0,Ht/2,0,q,Ht,rt),j(O.box,$t,T,gt,P,L,-q*.08,.095,rt/2,q*.7,.15,.02),j(O.box,"#7a5438",T,gt,P,L,q*.36,.09,rt/2,.1,.17,.024);for(let Ie=0;Ie<6;Ie++)j(O.box,Ie%2?"#fdfaf2":pe,T,gt,P,L,(Ie-2.5)*q/6,.215,rt/2+.06,q/6,.026,.14);j(O.box,pe,T,gt,P,L,0,.27,rt/2+.012,q*.8,.06,.03);for(let Ie=1;Ie<_t;Ie++)le(T,gt,P,L,q,rt,.17+Ie*.24,3);if(Z==="central"||Z==="tebiro"){let Ie=X(J.roofs);j(O.fill,re,T,gt,P,L,0,Ht-.004,0,rt-.01,.17,q-.01,Math.PI/2),j(O.gable,Ie,T,gt,P,L,0,Ht-.015,0,rt+.13,.21,q+.08,Math.PI/2)}else j(O.box,"#9aa0a4",T,gt,P,L,0,Ht+.012,0,q+.03,.03,rt+.03),j(O.box,"#c9ccc9",T,gt,P,L,q*.2,Ht+.07,-.08,.16,.09,.14);return l(T,P,Math.max(q,rt)*.55),!0},ke=(T,P,L,Z,J="ofuna")=>{i.street&&(Z=Math.min(Z,Math.max(2,Math.floor((Sn(i,T,P).d-.4)/.5))));let q=.72+r()*.34,rt=.6+r()*.18,ot=Tt(T,P,L,q+.05,rt+.05,.62,.36,.16+Z*.2);if(!ot)return!1;let gt=ot.y,_t=.1+Z*.2,Ht=X(Eo[J].walls),re=r(),pe=X(["#b7674a","#5f7f98","#7d8a72","#c9a05c"]);s.add(O.box,"#b5b1a8",T,(gt+ot.lo-.05)/2,P,q+.05,gt-ot.lo+.06,rt+.05,L),j(O.wall,Ht,T,gt,P,L,0,_t/2,0,q,_t,rt),re<.5&&j(O.box,pe,T,gt,P,L,q*.38,_t/2+.03,0,q*.2,_t+.06,rt+.03);for(let Ie=0;Ie<Z;Ie++)for(let Ye of[1,-1]){let tn=.17+Ie*.2;if(re<.55)j(O.box,$t,T,gt,P,L,-q*.08,tn+.03,Ye*rt/2,q*.72,.09,.02),j(O.box,Gt,T,gt,P,L,-q*.08,tn-.035,Ye*(rt/2+.03),q*.76,.045,.06);else for(let ii=0;ii<4;ii++)j(O.box,$t,T,gt,P,L,(ii-1.5)*q*.23,tn+.02,Ye*rt/2,q*.15,.11,.02)}for(let Ie of[1,-1])j(O.box,$t,T,gt,P,L,Ie*q/2,_t*.55,0,.02,_t*.6,.09);return j(O.box,X(Le),T,gt,P,L,0,.11,rt/2+.03,q*.92,.035,.08),j(O.box,"#a7abad",T,gt,P,L,0,_t+.015,0,q+.03,.035,rt+.03),j(O.box,"#d5d6d2",T,gt,P,L,0,_t+.03,0,q-.06,.02,rt-.06),j(O.wall,"#c4c8c8",T,gt,P,L,-q*.22,_t+.09,0,q*.26,.13,rt*.36),j(O.box,"#8f979b",T,gt,P,L,q*.15,_t+.06,.06,.12,.07,.1),r()<.45&&j(O.box,X(Le),T,gt,P,L,0,_t+.13,rt/2-.04,q*.5,.15,.025),l(T,P,Math.max(q,rt)*.58),!0},Zt=(T,P,L,Z)=>{let J=Rn(T,L);for(let q of J)for(let rt of[1,-1]){let ot=q.x-q.dz*rt*P,gt=q.z+q.dx*rt*P,_t=i.nearestTile(ot,gt).tile.zone;Z(ot,gt,Math.atan2(q.dz*rt,-q.dx*rt),_t,q)}};Rn(i.scenery.r304.filter(T=>T[1]>-7.4&&T[1]<3.4),1.7).forEach(T=>{for(let P of[-.54,.54]){let L=T.x-T.dz*P,Z=T.z+T.dx*P;Sn(i,L,Z).d>.74&&u(L,Z,.03)&&(at(L,Z,"spring",.95,!0,!0),l(L,Z,.3))}});let ne=(T,P)=>i.scenery.r304.filter(L=>L[1]>T&&L[1]<P);{let T=[-5.5,-12];for(let[P,L]of[[0,0],[.62,-.2],[.35,.42],[-.5,.3]])u(T[0]+P,T[1]+L,.2)&&at(T[0]+P,T[1]+L,"earlysummer",1.25,!0);l(T[0],T[1],.95),Zt(i.net.loop,.84,1.3,(P,L,Z)=>At(P,L,Z,"tebiro"))}Zt(ne(-16.2,-12.2),.92,1.45,(T,P,L)=>ke(T,P,L,3+Math.floor(r()*3))),Zt(ne(-12.6,-8),.86,1.5,(T,P,L)=>At(T,P,L,"tebiro")),Zt([[4.95,8.2],[4.95,.9]],1,1.3,(T,P,L)=>At(T,P,L,"central")),Zt(ne(-8,9),.95,2.3,(T,P,L,Z)=>r()<.25?At(T,P,L,"tebiro"):ye(T,P,L,Z));for(let[T,P,L]of[[-8.6,-16.7,3],[-9.9,-16.6,4],[-4.5,-16.7,4],[-3.3,-16.6,3],[-4.2,-18,5],[-2.9,-17.9,3],[-1.9,-16.7,4],[-11.1,-16.5,3]])ke(T,P,0,L);Zt([[-5.9,3.1],[-2.4,3.1]],.82,1.12,(T,P,L,Z)=>ye(T,P,L,Z));let U={west:.8,tebiro:.7,ofuna:0,yama:.6,coastwest:.85,shichiri:.85,central:.85,kitakamakura:.12},A=T=>{let P=[],L="T00";for(;;){let Z=i.byId.get(L).next;if(!Z.length)return P;let J=Z[T&&Z.length>1?1:0],q=i.edge(L,J);for(let rt=0;rt<10;rt++){let ot=q.atF(rt/10);P.push([ot.x,ot.z])}L=J}};for(let T of[!1,!0])Zt(A(T),1.45+Ln,1.25,(P,L,Z,J)=>{r()<U[J]&&L<ze(P)-1.9&&(r()<.14&&J!=="west"&&J!=="yama"?At(P,L,Z,J):ye(P,L,Z,J))});{let T=Rn(i.scenery.r304,.05),P=Rn(i.net.loop,.05),L=i.net.loop[0],Z=T.reduce((J,q,rt)=>Math.hypot(q.x-L[0],q.z-L[1])<Math.hypot(T[J].x-L[0],T[J].z-L[1])?rt:J,0);for(let[J,q]of[[T[Z-11],.56],[T[Z+11],.56],[P[11],.46]]){let rt=Math.atan2(J.dx,J.dz);for(let ot=-2;ot<=2;ot++){let[gt,_t]=nt(J.x,J.z,rt,ot*q*.18,0);s.add(O.box,"#f7f5ec",gt,h(gt,_t)+.036,_t,.05,.008,.2,rt)}}for(let[J,q]of[[T[Z-14],.4],[T[Z+14],-.4]]){let rt=J.x-J.dz*q,ot=J.z+J.dx*q,gt=h(rt,ot);s.add(O.cyl,"#7f868a",rt,gt+.3,ot,.024,.6,.024),s.add(O.box,"#4a5358",rt+.09,gt+.58,ot,.2,.06,.04),["#4fae6a","#e6b93e","#d8483c"].forEach((_t,Ht)=>s.add(O.bush,_t,rt+.03+Ht*.06,gt+.58,ot+.022,.022,.022,.014))}}for(let T=0,P=0;T<300&&P<4;T++){let L=-17+r()*9,Z=-13.6+r()*6,J=.2,q=Tt(L,Z,J,1.15,.85,.7,.16);if(!q||i.nearestTile(L,Z).tile.zone!=="tebiro"||!u(L,Z,.6))continue;P++,l(L,Z,.62),s.add(O.box,"#93714e",L,q.y-.02,Z,1.1,.06,.8,J);let rt=X(["#7cbf4e","#a8cc52","#62aa52","#d9c04e"]);for(let ot=0;ot<7;ot++){let[gt,_t]=nt(L,Z,J,0,(ot-3)*.105);s.add(O.box,rt,gt,q.y+.03,_t,1,.05,.05,J)}}for(let T=-15;T<7;T+=1.15){let P=T+r()*.3,L=ze(P),Z=r();if(!(Math.abs(P+3.5)<1.6)){if(Z<.34){let J=L+.02,q=Math.max(h(P,J),.03),rt=X(["#e8574a","#f2b63c","#4aa3c2","#ffffff","#f28ba8"]);s.add(O.cyl,"#f4f1e8",P,q+.12,J,.014,.24,.014),s.add(O.hip,rt,P,q+.2,J,.28,.09,.28,r()*3),s.add(O.box,X(["#fff3d6","#bfe0ea","#f7c9b8"]),P+.16,q+.012,J+.02,.1,.012,.22,r())}else if(Z<.46){let J=L-.04,q=h(P,J);s.add(O.wall,X(["#fdf6e4","#ff9f7a","#5fb8c9"]),P,q+.1,J,.05,.24,.018,r())}}}for(let T=-14.5;T<7;T+=2.1){let P=ze(T)-1.62;Math.abs(T+3.5)>1.9&&u(T,P,-.1)&&Wt(T,P,.85+r()*.3)}for(let[T,P,L]of[[-13,15.5,1],[-9.2,13.6,.8],[-6.4,16,1.1],[.8,14.4,.9],[3.4,13.2,.75],[-16.5,13.4,.7]])s.add(O.wall,"#ffffff",T,.05,P,.16*L,.09*L,.5*L,.5),s.add(O.sail,X(["#ffffff","#f7d8c8","#cfe6ee"]),T,.42*L,P,.32*L,.7*L,.05*L,.5+Math.PI/2);let Q=(T,P)=>{let L=i.nearestTile(T,P);return L.d<6?L.tile.zone:P<-14?"kitakamakura":P>3?"central":"yama"},vt=(T,P,L,Z)=>P>ze(T)-1.75||Sn(i,T,P).d<1||!u(T,P,.2*L)||i.street&&!Bt(T,P,h(T,P)+.62*L,.2*L)?!1:(at(T,P,kh[Q(T,P)],L,Z),l(T,P,.24*L),!0);for(let T=-18;T<=9;T+=2.1)for(let P=-17;P<=8;P+=2.1){let L=P+(r()-.5)*1.3,Z=T+(r()-.5)*1.3,J=Sn(i,L,Z).d,q=2+Math.floor(r()*3),rt=r()*6;if(!(J<1||J>3.8||r()<.14))for(let ot=0;ot<q;ot++)vt(L+Math.cos(rt+ot*2.1)*.42*(ot?1:0),Z+Math.sin(rt+ot*2.1)*.42*(ot?1:0),1.15+r()*.45,!0)}let mt=.86;for(let T=-25;T<=14;T+=mt)for(let P=-25;P<=15;P+=mt){let L=P+(r()-.5)*mt*.8,Z=T+(r()-.5)*mt*.8,J=Sn(i,L,Z).d;if(J<2.2||Z>ze(L)-1.75)continue;let q=h(L,Z),rt=.5+.5*Math.sin(L*.62+Math.sin(Z*.5)*1.6)*Math.cos(Z*.55-L*.2),ot=J>3.8;r()<(ot?Ve(.3,.62,rt)*.85:q>1.5?.3:0)&&vt(L,Z,1.45+r()*.6,!ot)}for(let T=0;T<420;T++){let P=-18+r()*26,L=-18+r()*27,Z=Sn(i,P,L).d;if(Z<.86||Z>3||L>ze(P)-1.7||!u(P,L,.1))continue;let J=kh[Q(P,L)],q=r();if(q<.24)St(P,L,X(Dd[J]),.08+r()*.05);else if(q<.4){let rt=X({spring:["#f7b6c6","#fff2a8","#ffffff"],earlysummer:["#8fa6e8","#b9a0e6","#ffffff"],summer:["#ffd24d","#ff9f6b","#ffffff"],autumn:["#e8964a","#d9645a","#f0d070"]}[J]);for(let ot=0;ot<5;ot++){let gt=P+(r()-.5)*.26,_t=L+(r()-.5)*.26;s.add(O.bush,rt,gt,h(gt,_t)+.022,_t,.024,.022,.024)}}}for(let T of i.net.tunnels)for(let[P,L]of[[1.2,-.4],[1.5,.35],[2.2,-.05],[2.5,.75],[2.4,-.8]]){let Z=T.x+T.dx*P-T.dz*L,J=T.z+T.dz*P+T.dx*L;h(Z,J)>T.y+.7&&Sn(i,Z,J).d>1.2&&at(Z,J,"earlysummer",1.3,!0,!1)}let Rt=(()=>{let T=new Re,P=(L,Z,J,q,rt)=>{let ot=new Nt(L,Ee(Z));ot.position.set(J,q,rt),T.add(ot)};return P(Pe(.12,.06,.25,.022,1),"#ffffff",0,.05,0),P(Pe(.105,.05,.13,.018,1),"#5c6f7e",0,.095,-.01),P(new en(.128,.03,.045),"#30363c",0,.026,.075),P(new en(.128,.03,.045),"#30363c",0,.026,-.075),ji(T).geometry})(),Ut=(()=>{let T=new Re,P=(L,Z,J,q,rt)=>{let ot=new Nt(L,Ee(Z));ot.position.set(J,q,rt),T.add(ot)};return P(Pe(.14,.15,.44,.022,1),"#ffffff",0,.105,0),P(new en(.145,.05,.4),"#5c6f7e",0,.13,0),P(new en(.146,.025,.43),"#3f9a6a",0,.07,0),ji(T).geometry})(),ut=new Re;n.add(ut);let dt=new we({vertexColors:!0,roughness:.5}),Ct=(T,P)=>{let[L,Z]=[T[0],T[1]],[J,q]=[T[T.length-2],T[T.length-1]],rt=(ot,gt)=>{let _t=Math.hypot(gt[0]-ot[0],gt[1]-ot[1]);return[gt[0]+(gt[0]-ot[0])/_t*P,gt[1]+(gt[1]-ot[1])/_t*P]};return[rt(Z,L),...T,rt(J,q)]},[z,pt]=i.net.coastX,lt=(T,P)=>{let L=Math.max(z+.1,Math.min(pt-.1,T));return L===T?h(T,P):h(L,P+ze(L)-ze(T))},It=[i.scenery.r304,Ct(i.net.coast,1.1)].map(T=>Rn(T,.08)),bt=[];It.forEach((T,P)=>{for(let L=0;L<(P?9:8);L++)bt.push({pts:T,dir:L%2?1:-1,off:L/(P?9:8),v:.42+L%3*.03,bus:L%5===3,c:["#f2f1ec","#d9584c","#5b86b0","#e8bf4c","#7d8891","#69a37e"][(L*5+P)%6]})}),It.forEach(T=>T.forEach(P=>{P.y=Math.max(lt(P.x,P.z),lt(P.x-P.dz*.14,P.z+P.dx*.14),lt(P.x+P.dz*.14,P.z-P.dx*.14),.07)+.03,P.k=Ve(.68,.95,Sn(i,P.x,P.z).d)}));let Pt=[!1,!0].map(T=>{let P=bt.filter(Z=>Z.bus===T),L=new Wi(T?Ut:Rt,dt,P.length);return P.forEach((Z,J)=>L.setColorAt(J,new Jt(T?"#ffffff":Z.c))),L.castShadow=!0,L.frustumCulled=!1,ut.add(L),{m:L,d:P}}),Kt=T=>{for(let{m:P,d:L}of Pt)L.forEach((Z,J)=>{let q=Z.pts.length,rt=q*.08,ot=(Z.off*rt+T*Z.v)%rt/.08;Z.dir<0&&(ot=q-1-ot);let gt=Math.max(0,Math.min(q-2,Math.floor(ot))),_t=ot-gt,Ht=Z.pts[gt],re=Z.pts[gt+1],pe=Math.min(1,Math.min(ot,q-1-ot)*.08/.6),Ie=Math.max(.001,(Ht.k+(re.k-Ht.k)*_t)*pe),Ye=Ht.dx*Z.dir,tn=Ht.dz*Z.dir;V.makeRotationY(Math.atan2(Ye,tn)).scale(ue.setScalar(Ie)).setPosition(Ht.x+(re.x-Ht.x)*_t+tn*.14,Ht.y+(re.y-Ht.y)*_t,Ht.z+(re.z-Ht.z)*_t-Ye*.14),P.setMatrixAt(J,V)}),P.instanceMatrix.needsUpdate=!0};Kt(3),e.updateMatrixWorld(!0);let he=[];e.traverse(T=>{T.isMesh&&!s.addMesh(T)&&he.push(T)});for(let T of he){T.updateWorldMatrix(!0,!1);let P=T.matrixWorld.clone();t.add(T),P.decompose(T.position,T.quaternion,T.scale)}let Mt=new we({vertexColors:!0,roughness:.84,shadowSide:ui});Nd(Mt,!0);for(let T of s.build(Mt))t.add(T);t.traverse(T=>{T.isMesh&&T.material&&T.material!==Mt&&!T.material.isMeshBasicMaterial&&Nd(T.material)});let Qt=Rn(Ct(i.net.coastRail,1.9),.05),ce=new pr(Qt.map(T=>({x:T.x,y:0,z:T.z})));Qt.forEach(T=>{T.y=Math.max(lt(T.x,T.z),.07)+.035});{let T=Qt.map((P,L)=>{let Z=0,J=0;for(let q=-10;q<=10;q++){let rt=Qt[L+q];rt&&(Z+=rt.y,J++)}return Z/J});ce.p.forEach((P,L)=>{P.y=T[L]})}let Ft=new pr(N),Ce=[{o:I,dy:0,run:new So(new pr(ce.p),{v:1.05,a:.3,dwell:2.4})},{o:st,dy:-.4,run:new So(Ft,{v:1.35,a:.3,dwell:2.6,start:9,from:.95,to:Ft.len-.95})}],Je=T=>{for(let P of Ce){let L=P.run.rail.at(P.run.dist(T),Jy);P.o.position.set(L.x,L.y+P.dy,L.z),P.o.rotation.set(-Math.atan2(L.dy,Math.hypot(L.dx,L.dz)),Math.atan2(L.dx,L.dz),0,"YXZ")}};Je(0);let Yn=!1,gr=!1;return{group:t,labels:p,plots:jt,signs:xt,houseCount:de,rides:Ce,setStill(T,P){Yn=T,gr=!!P,ut.visible=!T&&!P},update(T){Yn||(Je(T),!gr&&(mr.uTime.value=T,Kt(T)))}}}var Jy={};var Xl=null;function $y(){if(Xl)return Xl;let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,4,32,32,30);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Xl=new ci(i),Xl}function Od(i){let t=new Re,e=new Re,n=new we({color:i,roughness:.32,metalness:.15}),s=new we({color:"#262c33",roughness:.7}),r=new we({color:"#9fd3f0",roughness:.08,metalness:.4}),o=new we({color:"#e8ecef",roughness:.25,metalness:.8}),a=new Nt(new mi(.42,.16,.68,4,.07),n);a.position.y=.135;let c=new mi(.36,.16,.4,4,.07),l=c.attributes.position;for(let _=0;_<l.count;_++)l.getY(_)>0&&(l.setX(_,l.getX(_)*.88),l.setZ(_,l.getZ(_)*.82));c.computeVertexNormals();let u=new Nt(c,r);u.position.set(0,.27,-.04);let h=new Nt(new mi(.3,.035,.3,3,.015),n);h.position.set(0,.35,-.05);let p=new we({color:"#fff7d1",emissive:"#fff1b0",emissiveIntensity:.5,roughness:.2}),f=new we({color:"#e0453a",emissive:"#a01e14",emissiveIntensity:.3,roughness:.3});for(let _ of[-.13,.13]){let M=new Nt(new $e(.035,16,10),p);M.scale.set(1.2,.8,.5),M.position.set(_,.15,.338),e.add(M);let y=new Nt(new mi(.07,.035,.02,2,.008),f);y.position.set(_,.16,-.342),e.add(y)}for(let _ of[.335,-.335]){let M=new Nt(new mi(.4,.04,.04,2,.018),o);M.position.set(0,.075,_),e.add(M)}e.add(a,u,h);let d=new be(.075,.075,.07,20);d.rotateZ(Math.PI/2);let x=new be(.04,.04,.074,16);x.rotateZ(Math.PI/2);for(let[_,M]of[[-.19,.22],[.19,.22],[-.19,-.22],[.19,-.22]]){let y=new Nt(d,s);y.position.set(_,.075,M);let S=new Nt(x,o);S.position.set(_,.075,M),e.add(y,S)}let m=ji(e);e.clear(),e.add(m);let g=new Nt(new zn(.62,.86),new On({map:$y(),transparent:!0,depthWrite:!1}));return g.rotation.x=-Math.PI/2,g.position.y=.006,g.renderOrder=3,t.add(g),t.add(e),e.scale.setScalar(.92),t.userData={body:e},t}function Bd(){let i=new Re,t=new Nt(new Zs(.48,.56,40),new On({color:16777215,transparent:!0,opacity:.95,depthWrite:!1,side:nn}));t.rotation.x=-Math.PI/2;let e=new Nt(new Zs(.56,.7,40),new On({color:16777215,transparent:!0,opacity:.35,depthWrite:!1,side:nn}));return e.rotation.x=-Math.PI/2,t.renderOrder=e.renderOrder=4,i.add(t,e),i.userData={ring:t,glow:e},i}function Hh(i="#ffffff"){let t=new Ze;t.moveTo(0,.32),t.lineTo(.22,.06),t.lineTo(.09,.06),t.lineTo(.09,-.22),t.lineTo(-.09,-.22),t.lineTo(-.09,.06),t.lineTo(-.22,.06),t.closePath();let e=new dn(t,{depth:.03,bevelEnabled:!0,bevelThickness:.01,bevelSize:.012,bevelSegments:3});e.rotateX(-Math.PI/2),e.rotateY(Math.PI);let n=new Nt(e,new Jr({color:i,emissive:i,emissiveIntensity:.35}));return n.castShadow=!0,n}var ql=Math.PI/180,Yl=i=>{for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i},Zl=class{constructor(t){this.camera=t,this.fov=45,this.pitch=59,this.dist=12,this.distNow=12,this.lookK=.15,this.yaw=0,this.yawVel=0,this.lookKNow=.15,this.pitchNow=59,this.yawTarget=0,this.target=new B,this.carPos=new B,this.carYaw=0,this.smoothAim=new B,this.manual={yaw:0,pitch:0,dist:0,active:!1},this.tween=null,this.mode="LOBBY",this.initialized=!1,this.ov=null,t.fov=this.fov,t.near=.1,t.far=160,t.updateProjectionMatrix()}setTarget(t,e){if(this.carPos.copy(t),this.ov){e&&(this.carYaw=Math.atan2(e.x,e.z));return}this.target.copy(t),e&&(this.yawTarget=Math.atan2(e.x,e.z))}focus(t,e,{far:n=!1,instant:s=!1}={}){if(this.setTarget(t,e),this.resetManual(),s||!this.initialized){this.snap();return}let r=this.smoothAim.clone(),o=n?950:560;this.tween={t0:performance.now(),dur:o,from:r,fromYaw:this.yaw,fromD:this.distNow,fromP:this.pitchNow,far:n}}get D(){return this.ov?this.ov.dist:this.dist}get P(){return this.ov?this.ov.pitch:this.pitch}get K(){return this.ov?0:this.lookK}goVisit(t,e,n,s){this.resetManual(),this.ov={dist:n,pitch:s},this.target.copy(t),this.yawTarget=Math.atan2(e.x,e.z),this.tween={t0:performance.now(),dur:900,from:this.smoothAim.clone(),fromYaw:this.yaw,fromD:this.distNow,fromP:this.pitchNow,far:!0}}leaveVisit(){this.ov&&(this.ov=null,this.target.copy(this.carPos),this.yawTarget=this.carYaw,this.tween={t0:performance.now(),dur:900,from:this.smoothAim.clone(),fromYaw:this.yaw,fromD:this.distNow,fromP:this.pitchNow,far:!0})}resetManual(){this.manual={yaw:0,pitch:0,dist:0,active:!1}}manualRotate(t,e){this.manual.yaw=Yl(this.manual.yaw+t),this.manual.pitch=Math.max(55-this.pitch,Math.min(65-this.pitch,this.manual.pitch+e)),this.manual.active=!0}manualZoom(t){let e=this.dist;this.manual.dist=Math.max(8.5-e,Math.min(18-e,this.manual.dist+t)),this.manual.active=!0}pose(t,e,n,s,r){let o=new B(Math.sin(e),0,Math.cos(e)),a=s*ql,c=t.clone().addScaledVector(o,n*r);c.y+=.12;let l=c.clone().addScaledVector(o,-n*Math.cos(a));return l.y+=n*Math.sin(a),{aim:c,pos:l}}snap(){this.yaw=this.yawTarget+this.manual.yaw,this.distNow=this.dist+this.manual.dist;let{aim:t,pos:e}=this.pose(this.target,this.yaw,this.distNow,this.pitch+this.manual.pitch,this.lookK);this.camera.position.copy(e),this.smoothAim.copy(t),this.camera.lookAt(t),this.initialized=!0,this.tween=null,this.yawVel=0,this.lookKNow=this.lookK,this.pitchNow=this.pitch+this.manual.pitch}update(t){t=Math.min(t,.1);let e=1-Math.exp(-12*t),n=this.yawTarget+this.manual.yaw;if(this.tween){let p=this.tween,f=Math.min(1,(performance.now()-p.t0)/p.dur),d=f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2;this.yaw=p.fromYaw+Yl(n-p.fromYaw)*d;let x=p.far?Math.sin(f*Math.PI)*3:Math.sin(f*Math.PI)*.8;this.distNow=(p.fromD==null?this.D:p.fromD+(this.D-p.fromD)*d)+x,this.pitchNow=p.fromP==null?this.P:p.fromP+(this.P-p.fromP)*d;let m=this.pose(this.target,this.yaw,this.distNow,this.pitchNow,this.K),g=p.from.clone().lerp(m.aim,d),_=g.clone(),M=this.pitchNow*ql,y=new B(Math.sin(this.yaw),0,Math.cos(this.yaw));_.addScaledVector(y,-this.distNow*Math.cos(M)),_.y+=this.distNow*Math.sin(M),this.camera.position.copy(_),this.smoothAim.copy(g),this.camera.lookAt(g),f>=1&&(this.tween=null,this.yawVel=0,this.pitchNow=this.P,this.lookKNow=this.K);return}let s=Yl(n-this.yaw),r=this.manual.active?9:3.2;this.yawVel+=(r*r*s-2*r*this.yawVel)*t;let o=66*ql*(this.manual.active?4:1);this.yawVel=Math.max(-o,Math.min(o,this.yawVel)),this.yaw=Yl(this.yaw+this.yawVel*t);let a=this.D+this.manual.dist;this.distNow+=(a-this.distNow)*(1-Math.exp(-2.5*t)),this.lookKNow+=(this.K-this.lookKNow)*(1-Math.exp(-2*t));let c=this.P+this.manual.pitch;this.pitchNow+=(c-this.pitchNow)*(1-Math.exp(-8*t));let{aim:l}=this.pose(this.target,this.yaw,this.distNow,this.pitchNow,this.lookKNow);this.smoothAim.lerp(l,e);let u=this.pitchNow*ql,h=new B(Math.sin(this.yaw),0,Math.cos(this.yaw));this.camera.position.copy(this.smoothAim).addScaledVector(h,-this.distNow*Math.cos(u)),this.camera.position.y+=this.distNow*Math.sin(u),this.camera.lookAt(this.smoothAim)}adapt(t,e){this.manual.active||this.tween||this.ov||!t||(t.carY!=null&&(t.carY<.63?this.lookK=Math.min(.3,this.lookK+.05*e):t.carY>.73&&(this.lookK=Math.max(.04,this.lookK-.05*e))),t.visible>30?this.dist=Math.max(9,this.dist-(.8+(t.visible-30)*.12)*e):t.visible<15&&(this.dist=Math.min(16,this.dist+(.8+(15-t.visible)*.25)*e)),t.carWpct>3.8&&t.visible<30?this.dist=Math.min(16,this.dist+(.6+(t.carWpct-3.8)*3)*e):t.carWpct>0&&t.carWpct<2.4&&t.visible>15&&(this.dist=Math.max(9,this.dist-(.6+(2.4-t.carWpct)*3)*e)))}};var Ky=new B,zd={x:0,z:0,s:1},Gh=.2,jy=.5,kd=9,Hd=80,Gd=i=>new B(i.x,i.y,i.z),Jl=class{constructor(){this.cars=new Map,this.houses=new Map,this.state=null,this.listeners={},this.offs=[]}on(t,e){(this.listeners[t]=this.listeners[t]||[]).push(e)}fire(t,e){(this.listeners[t]||[]).forEach(n=>n(e))}init({mount:t,overlay:e,def:n,quality:s="high",still:r=!1}){this.mount=t,this.overlay=e,this.def=n;let o=this.L=Ll(n),a=this.renderer=new sr({antialias:!0,powerPreference:"high-performance"});a.shadowMap.enabled=!0,a.shadowMap.type=Da,a.toneMapping=hs,a.toneMappingExposure=.92,a.domElement.className="k3d-canvas",t.appendChild(a.domElement),a.domElement.addEventListener("webglcontextlost",M=>{M.preventDefault(),this.fire("contextlost")});let c=this.scene=new rs,l=new Jt("#bfe3f2");c.background=l,c.fog=new Lr(l,30,66);let u=this.camera=new fn(45,16/9,.1,160);this.cam=new Zl(u),c.add(new as(15398143,9077864,1.5));let h=this.sun=new $i(16773336,2.65);h.position.set(6,14,8),h.castShadow=!0,h.shadow.mapSize.set(2048,2048);let p=h.shadow.camera;p.left=-13,p.right=13,p.top=13,p.bottom=-13,p.near=1,p.far=50,h.shadow.bias=-5e-4,h.shadow.radius=3,h.shadow.normalBias=.02,c.add(h,h.target);let f=new $i(15331839,.75);f.position.set(-7,6,-6),c.add(f),Ud(o);let d=[[-7,-17,2.6],[o.scenery.kamakura[0]+.7,o.scenery.kamakura[1],1.6],[-11.6,1.2,1.1]];c.add(ad(o,{urban:d})),this.sea=ld(),c.add(this.sea);let x=this.rib=xd(o,a);c.add(x.group),this.props=Fd(o),c.add(this.props.group),this.plots=this.props.plots,this.still=r,this.setQuality(s),this.puffs=Qy(),c.add(this.puffs.mesh),this.ring=Bd(),this.ring.visible=!1,c.add(this.ring),this.arrows=[Hh("#ffffff"),Hh("#ffffff")],this.arrows.forEach(M=>{M.visible=!1,c.add(M)}),this.forkLabels=[0,1].map(()=>{let M=document.createElement("div");return M.className="k3d-fork",M.hidden=!0,e.appendChild(M),M});let m=a.domElement,g=null;m.addEventListener("pointerdown",M=>{g={x:M.clientX,y:M.clientY},m.setPointerCapture(M.pointerId)}),m.addEventListener("pointermove",M=>{if(!g||!this.manualAllowed())return;let y=M.clientX-g.x,S=M.clientY-g.y;g={x:M.clientX,y:M.clientY},this.cam.manualRotate(-y*.006,S*.06),this.fire("manual",!0)}),m.addEventListener("pointerup",()=>{g=null}),m.addEventListener("wheel",M=>{this.manualAllowed()&&(M.preventDefault(),this.cam.manualZoom(M.deltaY*.01),this.fire("manual",!0))},{passive:!1}),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.resize(),this.clock=new eo,this.diagTimer=0,this.lobbyYaw=-1.9,this.focusAt("T00",{instant:!0});let _=()=>{if(this.raf=requestAnimationFrame(_),document.hidden||!this.onScreen){this.asleep=!0;return}let M=this.clock.getDelta();(this.asleep||M>.6)&&(this.asleep=!1,M=1/60,this.wake()),this.update(M)};return this.onScreen=!0,window.IntersectionObserver&&(this.io=new IntersectionObserver(M=>{this.onScreen=M[M.length-1].isIntersecting}),this.io.observe(t)),_(),this}setQuality(t){this.quality=t==="low"?"low":"high";let e=this.quality==="low";this.renderer.setPixelRatio(Math.min(e?1:1.5,window.devicePixelRatio||1)),this.sun.castShadow=!e,this.props.setStill(this.still,e),this.vw&&this.resize()}setInsetRight(t){this.insetTarget=t||0}manualAllowed(){let t=this.state;return!t||t.phase!=="playing"||t.stage==="await_spin"||t.stage==="event"}resetView(){this.cam.resetManual(),this.fire("manual",!1)}resize(){let t=this.mount.getBoundingClientRect(),e=Math.max(1,t.width),n=Math.max(1,t.height);this.renderer.setSize(e,n,!1),this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.vw=e,this.vh=n}applySnapshot(t,{fast:e=!1}={}){let n=this.state;this.state=t;let s=this.L;this.stepMs=t.timing?t.timing.stepMs:380;let r=e||this.stepMs<40,o=new Set;t.players.forEach(u=>{o.add(u.id);let h=this.cars.get(u.id);if(s.byId.has(u.tileId)){if(!h||h.color!==u.color){h&&this.scene.remove(h.obj);let p=Od(u.color);this.scene.add(p);let f=document.createElement("div");f.className="k3d-tag",this.overlay.appendChild(f),h&&h.tag&&h.tag.remove();{let d=s.tilePos(u.tileId),x=s.tangent.get(u.tileId);h={obj:p,color:u.color,tileId:u.tileId,rest:u.tileId,drive:null,edges:null,base:new B(d.x,d.y+Qe,d.z),pos:new B(d.x,d.y+Qe,d.z),off:{x:0,z:0},yaw:Math.atan2(x.x,x.z),grade:s.slope.get(u.tileId)||0,tag:f}}this.cars.set(u.id,h)}h.tag.textContent=u.name,h.tag.style.setProperty("--pc",u.color),h.offline=!u.connected,this.syncCar(h,u,t,r||!n)}});for(let[u,h]of this.cars)o.has(u)||(this.scene.remove(h.obj),h.tag.remove(),this.cars.delete(u));this.layoutSlots(),this.syncHouses(t);let a=t.players.find(u=>u.id===t.currentId),c=!n||n.turnId!==t.turnId||n.currentId!==t.currentId,l=!n||n.stage!==t.stage;if(t.phase==="lobby")this.cam.mode="LOBBY";else if(t.phase==="over")this.cam.mode="RESULT";else if(a&&(this.cam.mode=t.stage==="moving"?"FOLLOW":t.stage==="spinning"?"SPIN":t.stage==="choice"?"CHOICE":t.stage==="event"?"EVENT":"READY",l&&["spinning","moving"].includes(t.stage)&&this.endVisit(),l&&["spinning","moving","choice"].includes(t.stage)&&this.resetView(),c)){this.endVisit(),this.resetView();let u=this.cars.get(a.id),h=u?u.pos.distanceTo(this.cam.target)>7:!1,p=this.forwardFrom(a);this.lookF={x:p.x,z:p.z},this.cam.focus(u?u.base.clone():Gd(s.tilePos(a.tileId)),p,{far:h,instant:!n})}t.phase==="playing"&&n&&n.phase!=="playing"&&this.resetView()}syncCar(t,e,n,s){let r=this.L,o=n.motion&&n.motion.playerId===e.id?n.motion:null;if(t.tileId=e.tileId,s){t.motionId=o?o.id:null,this.place(t,e.tileId);return}if(o&&o.id!==t.motionId){let a=[],c=Math.min(o.cursor||0,o.plannedPath.length),l=o.from||t.rest;for(let u of o.plannedPath){let h=r.edge(l,u);if(!h){a.length=0;break}a.push(h),l=u}if(t.motionId=o.id,t.drive&&this.place(t,o.from||t.rest,!0),a.length&&(o.from||t.rest)===t.rest){let u=[];o.plannedPath.forEach((h,p)=>{this.mayPause(h)&&u.push(p+1)}),t.edges=a,t.drive=new bo({id:o.id,arcs:a.map(h=>h.arc),stepMs:this.stepMs,gates:u,start:0}),c>1&&(t.drive.sync(c,!0),t.drive.resync())}else this.place(t,e.tileId)}if(t.drive)o?t.drive.sync(o.cursor,n.stage==="moving"):t.edges[t.edges.length-1].to===e.tileId?t.drive.sync(t.drive.n,!0):this.place(t,e.tileId);else if(t.rest!==e.tileId&&!(o&&o.id===t.motionId&&o.plannedPath.includes(t.rest)&&o.plannedPath.indexOf(t.rest)>=o.cursor)){let a=r.edge(t.rest,e.tileId);a?(t.edges=[a],t.drive=new bo({id:null,arcs:[a.arc],stepMs:this.stepMs}),t.drive.sync(1,!0)):this.place(t,e.tileId)}}mayPause(t){let e=this.L.byId.get(t),n=e.event,s=this.def.cards;return!!(n.timing==="pass"||n.type==="pay"||n.type==="maintenance"||n.stageUp||s&&(s.passGrantTiles||[]).includes(t))}place(t,e,n){let s=this.L.tilePos(e),r=this.L.tangent.get(e);t.drive=null,t.edges=null,t.rest=e,t.moving=!1,t.grade=this.L.slope.get(e)||0,t.base.set(s.x,s.y+Qe,s.z),n||(t.off.x=t.slot?t.slot.x:0,t.off.z=t.slot?t.slot.z:0,t.yaw=Math.atan2(r.x,r.z))}wake(){for(let t of this.cars.values())t.drive&&(t.drive.resync(),t.drive.done&&this.place(t,t.edges[t.edges.length-1].to));this.cam.initialized=!1,this.wokeUp=!0}layoutSlots(){let t={},e=this.state&&this.state.motion;for(let[s,r]of this.cars){let o=e&&e.playerId===s&&r.drive?this.state.stage!=="moving"&&e.cursor?e.plannedPath[e.cursor-1]:e.plannedPath[e.plannedPath.length-1]:r.tileId;(t[o]=t[o]||[]).push(s)}let n=this.state?this.state.players.map(s=>s.id):[];for(let[s,r]of Object.entries(t)){r.sort((p,f)=>n.indexOf(p)-n.indexOf(f));let o=r.length,a=this.L.tangent.get(s),c=a.x,l=a.z,u=-l,h=c;r.forEach((p,f)=>{let d=this.cars.get(p),x=0,m=0,g=1;o===1||(o===2?x=f?.21:-.21:o<=4?(x=f%2?.21:-.21,m=f<2?.3:-.3,g=.92):o>4&&(x=f%2?.2:-.2,m=.66-Math.floor(f/2)*.44,g=.72)),d.slot={x:u*x+c*m,z:h*x+l*m,s:g}})}}houseLook(t){let e=t.house,n=this.def.housing,s=n&&(n.regions||[]).find(o=>o.id===e.regionId),r=(o,a,c)=>{let l=o&&(o.find(u=>u.id===a)||o.find(u=>u.id===c));return l?l.hex:void 0};return{wall:r(n&&n.wallColors,e.wall,s&&s.defaultWall),roof:r(n&&n.roofColors,e.roof,s&&s.defaultRoof)}}syncHouses(t){let e=new Map;t.players.forEach(s=>{s.house&&(s.house.owning||s.house.sold)&&s.house.plotId&&e.set(s.id,s)});let n=(s,r)=>{this.scene.remove(r.obj),r.obj.geometry.dispose(),r.el.remove(),this.houses.delete(s),this.showSign(r.plotId,!0),this.visit&&this.visit.id===s&&this.endVisit()};for(let[s,r]of this.houses){let o=e.get(s);(!o||r.key!==[o.house.plotId,o.house.gradeId,o.house.wall,o.house.roof,o.color].join())&&n(s,r)}for(let[s,r]of e){let o=this.houses.get(s);if(!o){let[c,l]=r.house.plotId.split("-"),u=(this.plots[c]||[])[+l]||(this.plots[c]||[])[0];if(!u)continue;let h=this.houseLook(r),p=Vl(c,r.house.gradeId,h.wall,h.roof,r.color);p.position.set(u.x,u.y+.006,u.z),p.rotation.y=u.ry||0,this.scene.add(p);let f=document.createElement("button");f.type="button",f.className="k3d-house",f.style.setProperty("--pc",r.color),f.addEventListener("click",()=>this.fire("house",s)),this.overlay.appendChild(f),o={obj:p,el:f,plot:u,plotId:r.house.plotId,key:[r.house.plotId,r.house.gradeId,r.house.wall,r.house.roof,r.color].join(),top:new In().setFromObject(p).max.y},this.houses.set(s,o),this.showSign(o.plotId,!1)}let a=r.name+"\u306E\u5BB6"+(r.house.sold?"\uFF08\u58F2\u5374\u6E08\u307F\uFF09":"");o.el.textContent!==a&&(o.el.textContent=a),o.el.classList.toggle("sold",!!r.house.sold)}}showSign(t,e){let n=this.props.signs,s=n.userData.index.get(t);if(s!=null){for(let r=0;r<12;r++)n.instanceMatrix.array[s*16+r]=e?n.userData.base[s*16+r]:0;n.instanceMatrix.needsUpdate=!0}}playHouse(t){let e=this.houses.get(t);if(!e)return!1;this.resetView();let n=e.plot.ry||0,s=performance.now();return this.visit={id:t,t0:s,build0:s+900,build1:s+2700,end:s+4300},e.el.classList.add("building"),e.obj.scale.set(1,this.still?1:.001,1),this.cam.goVisit(new B(e.plot.x,e.plot.y+.1,e.plot.z),{x:-Math.sin(n+.35),z:-Math.cos(n+.35)},5.4,48),!0}endVisit(){let t=this.visit;if(!t)return;this.visit=null;let e=this.houses.get(t.id);e&&(e.obj.scale.set(1,1,1),e.el.classList.remove("building","fresh")),this.puffs.mesh.visible=!1,this.cam.leaveVisit()}updateVisit(t){let e=this.visit,n=e&&this.houses.get(e.id);if(!n)return;let s=Math.max(0,Math.min(1,(t-e.build0)/(e.build1-e.build0))),r=s<.8?1-Math.pow(1-s/.8,2.2):1+.05*Math.sin((s-.8)/.2*Math.PI);this.still||n.obj.scale.set(1,Math.max(.001,r),1),this.puffs.play(n.plot,s,this.still),s>=1&&n.el.classList.contains("building")&&(n.el.classList.remove("building"),n.el.classList.add("fresh"),this.fire("built",e.id)),t>e.end&&this.endVisit()}forwardFrom(t){let e=this.L,n=e.tilePos(t.tileId),s=[t.tileId],r=(h,p)=>{let f=e.byId.get(h);if(!f||!p||!f.next.length)return[];let d;if(f.next.length>1){let x=t.forkChoices&&t.forkChoices[h];if(!x)return f.next.slice();d=x}else d=f.next[0];return[d].concat(r(d,p-1))};if(s=r(t.tileId,3),!s.length){let h=e.tangent.get(t.tileId);return{x:h.x,z:h.z}}let o=0,a=0,c=0;s.forEach((h,p)=>{let f=e.tilePos(h),d=1/(p+1);o+=(f.x-n.x)*d,a+=(f.z-n.z)*d,c+=d});let l=e.tangent.get(t.tileId);o=o/c+l.x*.8,a=a/c+l.z*.8;let u=Math.hypot(o,a)||1;return{x:o/u,z:a/u}}routePoint(t,e){let n=this.L,s=t.rest,r=e;if(t.drive){let l=t.drive.s+e;if(l<=t.drive.total){if(l<0){let h=t.edges[0],p=h.atF(0),f=h.dirF(0),d=n.slope.get(h.from)||0;return{x:p.x+f.x*l,y:p.y+d*l,z:p.z+f.z*l}}let u=t.drive.where(l);return t.edges[u.i].atF(u.f)}r=l-t.drive.total,s=t.edges[t.edges.length-1].to}if(r>0)for(let l of this.walkFrom(t,s,4)){let u=n.edge(s,l);if(!u)break;if(r<u.arc)return u.atF(r/u.arc);r-=u.arc,s=l}let o=n.tilePos(s),a=n.tangent.get(s),c=n.slope.get(s)||0;return{x:o.x+a.x*r,y:o.y+c*r,z:o.z+a.z*r}}walkFrom(t,e,n){let s=this.state,r=this.L,o=[],a=s&&s.players.find(c=>this.cars.get(c.id)===t);for(;o.length<n;){let c=r.byId.get(e);if(!c||!c.next.length)break;let l=a&&a.forkChoices&&a.forkChoices[e];if(c.next.length>1&&!l)break;e=c.next.length>1?l:c.next[0],o.push(e)}return o}lookDir(t,e,n){let s,r;if(e.moving){let l=e.base,u=0,h=0,p=0;for(let[f,d]of[[.9,1],[2,.8],[3.4,.6]]){let x=this.routePoint(e,f),m=x.x-l.x,g=x.z-l.z,_=Math.hypot(m,g);_>.001&&(u+=m/_*d,h+=g/_*d,p+=d)}p&&(s=u/p,r=h/p)}if(s==null){let l=this.forwardFrom(Object.assign({},t,{tileId:e.rest}));s=l.x,r=l.z}let o=Math.hypot(s,r)||1;s/=o,r/=o,this.lookF||(this.lookF={x:s,z:r});let a=1-Math.exp(-3.5*n);this.lookF.x+=(s-this.lookF.x)*a,this.lookF.z+=(r-this.lookF.z)*a;let c=Math.hypot(this.lookF.x,this.lookF.z)||1;return{x:this.lookF.x/c,z:this.lookF.z/c}}focusAt(t,e){let n=this.L.tilePos(t),s=this.L.tangent.get(t);this.cam.focus(new B(n.x,n.y+Qe,n.z),s,e)}update(t){let e=performance.now(),n=e/1e3,s=this.L;!this.still&&this.quality!=="low"&&this.sea.userData.update(n),this.visit&&this.updateVisit(e),this.props.update(n);let r=this.state;for(let[u,h]of this.cars){let p=h.obj.userData.body,f=null,d=0;if(h.moving=!!h.drive,h.drive){h.drive.advance(t),d=h.drive.a;let I=this.routePoint(h,0),D=this.routePoint(h,Gh),k=this.routePoint(h,-Gh),N=Math.hypot(D.x-k.x,D.z-k.z)||1,W=Math.min(jy,h.drive.s,h.drive.total-h.drive.s),K=I.x,Y=I.z,ft=D,st=k;if(W>.01){let F=this.routePoint(h,W),G=this.routePoint(h,-W),tt=12;K=(F.x+G.x)/2,Y=(F.z+G.z)/2;for(let ct=1;ct<tt;ct++){let O=this.routePoint(h,(ct/tt*2-1)*W);K+=O.x,Y+=O.z}K/=tt,Y/=tt,W>Gh&&(ft=F,st=G)}if(f=Math.atan2(ft.x-st.x,ft.z-st.z),h.grade=(D.y-k.y)/N,h.base.set(K,Math.max(I.y-.012,(D.y+k.y)/2)+Qe,Y),h.drive.done){let F=h.edges[h.edges.length-1].to;h.drive=null,h.edges=null,h.rest=F}else h.drive.resting&&h.drive.cursor&&!h.drive.moving&&(h.moving=!1)}if(!h.drive){let I=s.tilePos(h.rest),D=s.tangent.get(h.rest);f=Math.atan2(D.x,D.z),h.grade=s.slope.get(h.rest)||0,h.base.set(I.x,I.y+Qe,I.z)}let x=h.moving?zd:h.slot||zd,m=1-Math.exp(-(h.moving?5:7)*t);h.off.x+=(x.x-h.off.x)*m,h.off.z+=(x.z-h.off.z)*m;let g=Math.sin(h.yaw),_=Math.cos(h.yaw);h.pos.set(h.base.x+h.off.x,h.base.y+(h.off.x*g+h.off.z*_)*h.grade,h.base.z+h.off.z);let M=f-h.yaw;for(;M>Math.PI;)M-=Math.PI*2;for(;M<-Math.PI;)M+=Math.PI*2;let y=Math.min(t,.05),S=Math.max(-kd,Math.min(kd,M*(h.moving?24:7))),b=h.yr||0;h.yr=Math.abs(S)>Math.abs(b)||S*b<0?b+Math.max(-Hd*y,Math.min(Hd*y,S-b)):S,h.yaw+=Math.abs(h.yr*y)>Math.abs(M)&&h.yr*M>0?M:h.yr*y;let v=h.moving?Math.max(-.05,Math.min(.05,-d*.005)):0;p.rotation.x+=(v-p.rotation.x)*(1-Math.exp(-8*t)),h.obj.scale.setScalar(h.obj.scale.x+(x.s-h.obj.scale.x)*m),h.obj.position.copy(h.pos);let E=-Math.atan(h.grade||0);h.lean=h.lean==null?E:h.lean+(E-h.lean)*(1-Math.exp(-30*t)),h.obj.rotation.set(h.lean,h.yaw,0,"YXZ");let w=r&&r.phase==="playing"&&r.currentId===u&&!h.moving&&!this.still?Math.abs(Math.sin(n*3.2))*.02:0;p.position.y+=(w-p.position.y)*(1-Math.exp(-12*t))}let o=r&&r.phase==="playing"?r.players.find(u=>u.id===r.currentId):null,a=o&&this.cars.get(o.id);if(o&&a){this.ring.visible=!0,this.ring.position.set(a.base.x,a.base.y+.012,a.base.z),this.ring.rotation.set(a.lean,a.yaw,0,"YXZ");let u=1+.06*Math.sin(n*5),h=!a.moving&&s.byId.get(a.rest).event.stop?1.25:1;this.ringS=this.ringS==null?h:this.ringS+(h-this.ringS)*(1-Math.exp(-8*t)),this.ring.scale.setScalar(u*this.ringS),this.ring.userData.ring.material.color.set(o.color),this.ring.userData.glow.material.color.set(o.color),this.updateArrows(o,r,n);let p=this.routePoint(a,1.9).y+Qe,f=a.base.y+(p-a.base.y)*.5;(this.lookId!==o.id||this.lookY==null)&&(this.lookY=f,this.lookId=o.id),this.lookY+=(f-this.lookY)*(1-Math.exp(-4*t)),this.cam.setTarget(Ky.set(a.base.x,this.lookY,a.base.z),this.lookDir(o,a,t)),this.wokeUp&&(this.wokeUp=!1,this.cam.snap())}else if(this.ring.visible=!1,this.arrows.forEach(u=>{u.visible=!1}),this.forkLabels.forEach(u=>{u.hidden=!0}),this.debugCam){let u=this.debugCam;this.cam.dist=u.dist,this.cam.setTarget(new B(u.x,u.y,u.z),{x:Math.sin(u.yaw),z:Math.cos(u.yaw)})}else if(!r||r.phase==="lobby"){this.lobbyYaw+=t*.06;let u=s.tilePos("T00");this.cam.setTarget(new B(u.x,u.y,u.z),{x:Math.sin(this.lobbyYaw),z:Math.cos(this.lobbyYaw)})}this.cam.update(t);{let u=this.cam.yaw;this.rib.orient(Math.sin(u),Math.cos(u))}let c=(this.insetTarget||0)*.32;this.inset=(this.inset||0)+(c-(this.inset||0))*(1-Math.exp(-6*t)),Math.abs(this.inset)>.5?this.camera.setViewOffset(this.vw,this.vh,this.inset,0,this.vw,this.vh):this.camera.view&&this.camera.view.enabled&&this.camera.clearViewOffset(),mr.uOn.value=a?1:0,a&&(mr.uCam.value.copy(this.camera.position),mr.uCar.value.copy(a.pos));let l=this.cam.smoothAim;if(this.sun.position.set(l.x+6,l.y+14,l.z+8),this.sun.target.position.copy(l),this.renderer.render(this.scene,this.camera),this.updateLabels(o),this.diagTimer+=t,this.diagTimer>.25){let u=this.diag();this.lastDiag=u,o&&!this.visit&&["READY","FOLLOW","EVENT"].includes(this.cam.mode)&&this.cam.adapt(u,this.diagTimer),this.diagTimer=0,this.fire("frame",u)}}updateArrows(t,e,n){let s=this.L,r=s.byId.get(t.tileId),o=e.stage==="await_spin"||e.stage==="choice",a=[];if(o&&r.next.length){let c=t.forkChoices&&t.forkChoices[r.id];a=r.next.length>1&&!c?r.next:[c||r.next[0]]}this.arrows.forEach((c,l)=>{let u=a[l];if(!u){c.visible=!1,this.forkLabels[l].hidden=!0;return}let h=s.edge(r.id,u),p=.5+(.045*Math.sin(n*3)-.08)/h.arc,f=h.at(p),d=h.dir(p);c.visible=!0,c.position.set(f.x,f.y+Qe+.03,f.z),c.rotation.set(-Math.atan(h.gradF(p)),Math.atan2(d.x,d.z),0,"YXZ"),c.scale.setScalar(.82),c.material.color.set(a.length>1?"#ffffff":t.color),c.material.emissive.set(a.length>1?"#ffffff":t.color);let x=this.forkLabels[l];if(a.length>1){let m=(r.event.options||[]).find(_=>_.to===u);x.textContent=m?m.label:u,x.hidden=!1;let g=h.at(1);x.dataset.x=g.x,x.dataset.y=g.y+.45,x.dataset.z=g.z}else x.hidden=!0})}project(t){let e=t.clone().project(this.camera);return{x:(e.x+1)/2*this.vw,y:(1-e.y)/2*this.vh,z:e.z,inFront:e.z<1&&e.z>-1}}updateLabels(t){let e=this.camera.position;for(let[,n]of this.cars){let s=this.project(n.pos.clone().add(new B(0,.55,0))),r=t&&this.cars.get(t.id)===n,o=e.distanceTo(n.pos),a=s.inFront&&s.x>-50&&s.x<this.vw+50&&s.y>-50&&s.y<this.vh+50&&o<26;n.tag.style.display=a?"":"none",a&&(n.tag.style.transform=`translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -100%)`,n.tag.classList.toggle("active",!!r),n.tag.classList.toggle("offline",!!n.offline),n.tag.style.zIndex=r?5:2)}for(let[n,s]of this.houses){let r=new B(s.plot.x,s.top+.12,s.plot.z),o=this.project(r),a=e.distanceTo(r),c=this.visit&&this.visit.id===n,l=o.inFront&&o.x>0&&o.x<this.vw&&o.y>30&&o.y<this.vh&&a<30;s.el.style.display=l?"":"none",l&&(s.el.classList.toggle("far",a>14&&!c),s.el.style.transform=`translate(${o.x.toFixed(1)}px, ${o.y.toFixed(1)}px) translate(-50%, -100%)`)}for(let n of this.forkLabels){if(n.hidden)continue;let s=this.project(new B(+n.dataset.x,+n.dataset.y,+n.dataset.z));n.style.transform=`translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -100%)`}}diag(){let t=this.state;this.camera.updateMatrixWorld();let n=0,s=new Set;for(let c of this.L.tiles){let l=this.project(Gd(this.L.tilePos(c.id)));l.inFront&&l.x>=0&&l.x<=this.vw&&l.y>=0&&l.y<=this.vh&&(n++,s.add(c.id))}let r={visible:n,fov:this.cam.fov,pitch:this.cam.pitch+this.cam.manual.pitch,dist:+this.cam.distNow.toFixed(2),lookK:+this.cam.lookK.toFixed(3),mode:this.cam.mode,vw:this.vw,vh:this.vh},o=t&&t.players.find(c=>c.id===t.currentId),a=o&&this.cars.get(o.id);if(a){let c=this.project(a.pos);r.carX=+(c.x/this.vw).toFixed(3),r.carY=+(c.y/this.vh).toFixed(3);let l=1/0,u=-1/0,h=new B;a.obj.userData.body.updateMatrixWorld(!0),a.obj.userData.body.traverse(d=>{if(!d.isMesh)return;let x=d.geometry.attributes.position;for(let m=0;m<x.count;m++){h.fromBufferAttribute(x,m).applyMatrix4(d.matrixWorld);let g=this.project(h);l=Math.min(l,g.x),u=Math.max(u,g.x)}}),r.carWpx=Math.round(u-l),r.carWpct=+((u-l)/this.vw*100).toFixed(2);let p=0,f=a.tileId;for(let d=0;d<30;d++){let x=this.L.byId.get(f);if(!x||!x.next.length)break;if(f=x.next.length>1&&o.forkChoices[f]||x.next[0],s.has(f))p++;else break}r.ahead=p,r.tileId=a.tileId}return r}viewPolygon(){let t=new to,e=new Un(new B(0,1,0),-.3),n=[];for(let[s,r]of[[-1,1],[1,1],[1,-1],[-1,-1]]){t.setFromCamera(new wt(s,r*(r>0?.85:1)),this.camera);let o=new B;if(!t.ray.intersectPlane(e,o))return null;let a=o.x-this.camera.position.x,c=o.z-this.camera.position.z,l=Math.hypot(a,c);l>40&&(o.x=this.camera.position.x+a/l*40,o.z=this.camera.position.z+c/l*40),n.push({x:o.x,z:o.z})}return n}dispose(){cancelAnimationFrame(this.raf),this.ro.disconnect(),this.io&&this.io.disconnect(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose();let e=t.material;e&&(e.map&&e.map.dispose(),e.dispose()),t.isInstancedMesh&&t.dispose()}),this.sun.shadow.map&&this.sun.shadow.map.dispose(),this.renderer.dispose(),this.overlay.textContent="",this.mount.removeChild(this.renderer.domElement)}};function Qy(){let t=new Wi(new wn(.05,1),new we({roughness:1}),26),e=new ge,n=new B,s=["#efe6d2","#efe6d2","#f7d774","#f28ba8","#7cc6e0"];for(let r=0;r<26;r++)t.setColorAt(r,new Jt(s[r%5]));return t.visible=!1,t.frustumCulled=!1,{mesh:t,play(r,o,a){if(t.visible=!a&&o>0&&o<1,!!t.visible){for(let c=0;c<26;c++){let l=c%5<2,u=c*2.4,h=(o*(l?2.6:1)+c*.13)%1,p=l?.4+h*.35:.2+h*.6,f=l?.04+h*.12:.5+h*1.1-h*h*1.1,d=l?1.2*(1-h):o>.7?.45*(1-h):.001;e.makeRotationY(u).scale(n.setScalar(Math.max(.001,d))).setPosition(r.x+Math.cos(u)*p,r.y+f,r.z+Math.sin(u)*p),t.setMatrixAt(c,e)}t.instanceMatrix.needsUpdate=!0}}}}function Vd(){try{let i=document.createElement("canvas");return!!(window.WebGL2RenderingContext&&i.getContext("webgl2"))||!!i.getContext("webgl")}catch{return!1}}function tv(i,t,e,n,s,r,o){i.fillStyle="#dcebc9",i.fillRect(0,0,s,r);for(let[a,c,l,u]of t.hills){let[h,p]=e(a,c),f=i.createRadialGradient(h,p,0,h,p,l*n*1.4);f.addColorStop(0,`rgba(96,150,80,${Math.min(.55,u*.18)})`),f.addColorStop(1,"rgba(96,150,80,0)"),i.fillStyle=f,i.beginPath(),i.arc(h,p,l*n*1.4,0,Math.PI*2),i.fill()}i.beginPath();for(let a=o.x0-2;a<=o.x1+2;a+=.3){let[c,l]=e(a,ze(a));a===o.x0-2?i.moveTo(c,l):i.lineTo(c,l)}i.lineTo(s+10,r+10),i.lineTo(-10,r+10),i.closePath(),i.fillStyle="#8fcbd3",i.fill(),i.strokeStyle="#f3dfa6",i.lineWidth=Math.max(2,n*.35),i.stroke(),i.setLineDash([n*.4,n*.35]),i.strokeStyle="rgba(110,110,110,0.55)",i.lineWidth=Math.max(1,n*.12);for(let a of[t.scenery.r304,t.scenery.wakamiya,t.scenery.monorail])i.beginPath(),a.forEach(([c,l],u)=>{let[h,p]=e(c,l);u?i.lineTo(h,p):i.moveTo(h,p)}),i.stroke();i.setLineDash([])}var $l=class{constructor(t,e,n={}){this.cv=t,this.L=e,this.big=!!n.big,this.pad=n.pad||(this.big?40:10);let s=e.bounds;this.world={x0:s.minX-2.2,x1:s.maxX+2.4,z0:s.minZ-2.2,z1:s.maxZ+2.6}}resize(){let t=this.cv.getBoundingClientRect(),e=Math.min(2,window.devicePixelRatio||1);this.w=Math.max(10,t.width),this.h=Math.max(10,t.height),this.cv.width=Math.round(this.w*e),this.cv.height=Math.round(this.h*e),this.dpr=e;let n=this.world,s=(this.w-this.pad*2)/(n.x1-n.x0),r=(this.h-this.pad*2)/(n.z1-n.z0);this.s=Math.min(s,r),this.ox=(this.w-(n.x1-n.x0)*this.s)/2-n.x0*this.s,this.oz=(this.h-(n.z1-n.z0)*this.s)/2-n.z0*this.s}P(t,e){return[this.ox+t*this.s,this.oz+e*this.s]}draw(t,e){if(this.w||this.resize(),!(this.s>0))return;let n=this.cv.getContext("2d"),s=this.L,r=this.s;n.setTransform(this.dpr,0,0,this.dpr,0,0),n.clearRect(0,0,this.w,this.h),tv(n,s,(u,h)=>this.P(u,h),r,this.w,this.h,this.world);let o={},a=t&&t.players?t.players.find(u=>u.id===t.currentId):null;for(let u of s.edges){let h=s.byId.get(u.from).zone;n.strokeStyle="#ffffff",n.lineWidth=Math.max(3,r*.55),n.lineCap="round",n.beginPath();for(let p=0;p<=12;p++){let f=u.at(p/12),[d,x]=this.P(f.x,f.z);p?n.lineTo(d,x):n.moveTo(d,x)}n.stroke(),n.strokeStyle=Ch[h],n.lineWidth=Math.max(2,r*.32),n.stroke()}if(a&&a.forkChoices)for(let[u,h]of Object.entries(a.forkChoices)){let p=s.edge(u,h);if(p){n.strokeStyle=a.color,n.lineWidth=Math.max(3,r*.42),n.beginPath();for(let f=0;f<=12;f++){let d=p.at(f/12),[x,m]=this.P(d.x,d.z);f?n.lineTo(x,m):n.moveTo(x,m)}n.stroke()}}for(let u of s.tiles){let[h,p]=this.P(u.anchor.x,u.anchor.z),f=u.event,d=f.stop||f.type==="start",x=Di[ar(f)]||Di.moneyPlus,m=d?Math.max(4,r*.42):Math.max(2,r*(this.big?.3:.2));n.fillStyle=this.big||d?x.fill:"#ffffff",n.strokeStyle=d?x.border||"#1f4d2b":this.big?"#4b4030":Ch[u.zone],n.lineWidth=d?2:1.2,n.beginPath(),n.arc(h,p,m,0,Math.PI*2),n.fill(),n.stroke()}if(e&&e.length===4&&(n.beginPath(),e.forEach((u,h)=>{let[p,f]=this.P(u.x,u.z);h?n.lineTo(p,f):n.moveTo(p,f)}),n.closePath(),n.fillStyle="rgba(255,255,255,0.18)",n.fill(),n.strokeStyle="rgba(30,60,40,0.85)",n.lineWidth=1.5,n.stroke()),t&&t.players){let u={};t.players.forEach(h=>{(u[h.tileId]=u[h.tileId]||[]).push(h)});for(let[h,p]of Object.entries(u)){let f=s.byId.get(h);f&&p.forEach((d,x)=>{let[m,g]=this.P(f.anchor.x,f.anchor.z),_=x/p.length*Math.PI*2,M=p.length>1?Math.max(4,r*.35):0,y=m+Math.cos(_)*M,S=g+Math.sin(_)*M,b=t.currentId===d.id,v=(b?1.5:1)*Math.max(4,r*(this.big?.42:.3));b&&(n.fillStyle="rgba(255,255,255,0.85)",n.beginPath(),n.arc(y,S,v+4,0,Math.PI*2),n.fill()),n.fillStyle=d.color,n.strokeStyle="#1b1b1b",n.lineWidth=2,n.beginPath(),n.arc(y,S,v,0,Math.PI*2),n.fill(),n.stroke(),this.big&&(n.fillStyle="#1b1b1b",n.font=`800 ${Math.max(10,v*1.1)}px "M PLUS Rounded 1c", sans-serif`,n.fillText(Array.from(d.name)[0]||"?",y,S+.5))})}}let c=this.w-(this.big?34:16),l=this.big?34:16;n.fillStyle="#1f4d2b",n.font=`800 ${this.big?16:11}px sans-serif`,n.textAlign="center",n.beginPath(),n.moveTo(c,l-(this.big?14:9)),n.lineTo(c+(this.big?7:5),l+2),n.lineTo(c-(this.big?7:5),l+2),n.closePath(),n.fill(),n.fillText("N",c,l+(this.big?14:10))}};function Wd(i){let t;try{t=new sr({antialias:!0,alpha:!0,powerPreference:"low-power"})}catch{return null}t.toneMapping=hs,t.toneMappingExposure=.92,t.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),t.shadowMap.enabled=!0;let e=t.domElement,n=new rs,s=new fn(32,1.8,.1,20);n.add(new as(15398143,9077864,1.5));let r=new $i(16773336,2.65);r.position.set(1.6,3.6,2.6),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.bias=-8e-4,r.shadow.normalBias=.01,Object.assign(r.shadow.camera,{left:-1,right:1,top:1,bottom:-1,near:.5,far:9}),n.add(r);let o=new Re;n.add(o);let a=new Nt(new be(.72,.75,.05,48),new we({color:"#8fc163",roughness:1}));a.position.y=-.026,a.receiveShadow=!0,o.add(a);let c=null,l=0,u=.5,h=null,p=0,f=0,d=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;function x(g){c&&(o.remove(c),c.geometry.dispose()),c=Vl(g.regionId,g.gradeId,g.wall,g.roof,g.color),o.add(c)}x(i),e.addEventListener("pointerdown",g=>{h=g.clientX,e.setPointerCapture(g.pointerId)}),e.addEventListener("pointermove",g=>{h!=null&&(u+=(g.clientX-h)*.012,h=g.clientX,p=0)}),e.addEventListener("pointerup",()=>{h=null}),e.addEventListener("pointercancel",()=>{h=null});function m(g){if(l=requestAnimationFrame(m),document.hidden)return;let _=Math.min(.1,(g-f)/1e3);f=g,p+=_;let M=e.parentNode?e.parentNode.clientWidth:0,y=e.parentNode?e.parentNode.clientHeight:0;!M||!y||(e.dataset.s!==M+"x"+y&&(e.dataset.s=M+"x"+y,t.setSize(M,y,!1),s.aspect=M/y,s.updateProjectionMatrix()),!d&&h==null&&p>1.5&&(u+=_*.35),o.rotation.y=u,s.position.set(0,1.5,2.35),s.lookAt(0,.24,0),t.render(n,s))}return{canvas:e,set:x,start(){f=performance.now(),l=requestAnimationFrame(m)},dispose(){cancelAnimationFrame(l),c&&c.geometry.dispose(),a.geometry.dispose(),a.material.dispose(),t.dispose(),t.forceContextLoss&&t.forceContextLoss()}}}window.K3D={BoardView3D:Jl,MiniMap:$l,buildLayout:Ll,webglAvailable:Vd,createHousePreview:Wd};})();
