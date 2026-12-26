(()=>{var Bd=Object.create;var zh=Object.defineProperty;var zd=Object.getOwnPropertyDescriptor;var kd=Object.getOwnPropertyNames;var Hd=Object.getPrototypeOf,Gd=Object.prototype.hasOwnProperty;var Vd=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Wd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of kd(t))!Gd.call(i,s)&&s!==e&&zh(i,s,{get:()=>t[s],enumerable:!(n=zd(t,s))||n.enumerable});return i};var Xd=(i,t,e)=>(e=i!=null?Bd(Hd(i)):{},Wd(t||!i||!i.__esModule?zh(e,"default",{value:i,enumerable:!0}):e,i));var Wf=Vd((Vf,Tl)=>{(function(i,t){typeof Tl=="object"&&Tl.exports?Tl.exports=t():i.JGMoney=t()})(typeof self!="undefined"?self:Vf,function(){"use strict";var i=function(e){return String(Math.abs(Math.round(e))).replace(/\B(?=(\d{3})+(?!\d))/g,",")};function t(e){if(e==="USD")return{usd:!0,fmt:function(s){return(s<0?"\u2212":"")+"$"+i(s)},signed:function(s){return(s>0?"+":s<0?"\u2212":"")+"$"+i(s)},list:function(s){return s.map(function(r){return(r<0?"\u2212":"")+"$"+i(r)}).join("\uFF0F")},signedList:function(s){return s.map(this.signed).join("\uFF0F")}};var n=function(s){return(s>0?"+":s<0?"\u2212":"\xB1")+Math.abs(s)};return{usd:!1,fmt:function(s){return s+"\u4E07\u5186"},signed:function(s){return n(s)+"\u4E07\u5186"},list:function(s){return s.join("\uFF0F")+"\u4E07\u5186"},signedList:function(s){return s.map(n).join("\uFF0F")+"\u4E07\u5186"}}}return{make:t,usd:t("USD"),yen:t("JPY")}})});var yu=0,Ic=1,vu=2;var to=1,Pa=2,qs=3,ai=0,Sn=1,$e=2,os=0,Ys=1,Pc=2,Lc=3,Nc=4,Mu=5;var as=100,Su=101,bu=102,Eu=103,Tu=104,wu=200,Au=201,Ru=202,Cu=203,Dc=204,Uc=205,Iu=206,Pu=207,Lu=208,Nu=209,Du=210,Uu=211,Fu=212,Ou=213,Bu=214,Zo=0,Jo=1,$o=2,Ns=3,Ko=4,jo=5,Qo=6,ta=7,La=0,zu=1,ku=2,li=0,Fc=1,Oc=2,Bc=3,ls=4,zc=5,kc=6,Hc=7;var Gc=300,cs=301,Zs=302,Na=303,Da=304,ea=1e3,ni=1001,na=1002,nn=1003,Hu=1004;var eo=1005;var yn=1006,Ua=1007;var Ti=1008;var Cn=1009,Vc=1010,Wc=1011,Js=1012,Fa=1013,Jn=1014,Vn=1015,$n=1016,Oa=1017,Ba=1018,hs=1020,Xc=35902,qc=35899,Yc=1021,Zc=1022,Kn=1023,Mi=1026,wi=1027,za=1028,ka=1029,qi=1030,Ha=1031;var Ga=1033,no=33776,io=33777,so=33778,ro=33779,Va=35840,Wa=35841,Xa=35842,qa=35843,Ya=36196,Za=37492,Ja=37496,$a=37488,Ka=37489,oo=37490,ja=37491,Qa=37808,tl=37809,el=37810,nl=37811,il=37812,sl=37813,rl=37814,ol=37815,al=37816,ll=37817,cl=37818,hl=37819,ul=37820,fl=37821,dl=36492,pl=36494,ml=36495,gl=36283,xl=36284,ao=36285,_l=36286;var Er=2300,ia=2301,qo=2302,yc=2303,vc=2400,Mc=2401,Sc=2402;var Gu=3200;var lo=0,Vu=1,Ai="",en="srgb",Tr="srgb-linear",wr="linear",Pe="srgb";var Yo=7680;var Wu=519,Xu=512,qu=513,Yu=514,Jc=515,Zu=516,Ju=517,$c=518,Kc=519,$u=35044;var jc="300 es",zn=2e3,Ds=2001;function qd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ku(){let i=Ar("canvas");return i.style.display="block",i}var kh={},Us=null;function Qc(...i){let t="THREE."+i.shift();Us?Us("log",t,...i):console.log(t,...i)}function ju(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=ju(i);let t="THREE."+i.shift();if(Us)Us("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ne(...i){i=ju(i);let t="THREE."+i.shift();if(Us)Us("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Mr(...i){let t=i.join(" ");t in kh||(kh[t]=!0,jt(...i))}function Qu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var tf={[Zo]:Zo,[$o]:Qo,[Ko]:Ko,[Ns]:jo,[Jo]:Jo,[Qo]:$o,[ta]:ta,[jo]:Ns},ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zl=Math.PI/180,sa=180/Math.PI;function $s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function Zd(i,t){return(i%t+t)%t}function Jl(i,t,e){return(1-e)*i+e*t}function ef(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jd(i,t){if(t.constructor===Float32Array)return i;let e=th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function $d(i,t){if(t.constructor===Float32Array)return i;let e=th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var oh=class oh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};oh.prototype.isVector2=!0;var Ct=oh,kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],p=r[o+1],f=r[o+2],_=r[o+3];if(h!==_||c!==d||l!==p||u!==f){let m=c*d+l*p+u*f+h*_;m<0&&(d=-d,p=-p,f=-f,_=-_,m=-m);let g=1-a;if(m<.9995){let x=Math.acos(m),y=Math.sin(x);g=Math.sin(g*x)/y,a=Math.sin(a*x)/y,c=c*g+d*a,l=l*g+p*a,u=u*g+f*a,h=h*g+_*a}else{c=c*g+d*a,l=l*g+p*a,u=u*g+f*a,h=h*g+_*a;let x=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=x,l*=x,u*=x,h*=x}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],p=r[o+2],f=r[o+3];return t[e]=a*f+u*h+c*p-l*d,t[e+1]=c*f+u*d+l*h-a*p,t[e+2]=l*f+u*p+a*d-c*h,t[e+3]=u*f-a*h-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),p=c(s/2),f=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*p*f,this._y=l*p*h-d*u*f,this._z=l*u*f+d*p*h,this._w=l*u*h-d*p*f;break;case"YXZ":this._x=d*u*h+l*p*f,this._y=l*p*h-d*u*f,this._z=l*u*f-d*p*h,this._w=l*u*h+d*p*f;break;case"ZXY":this._x=d*u*h-l*p*f,this._y=l*p*h+d*u*f,this._z=l*u*f+d*p*h,this._w=l*u*h-d*p*f;break;case"ZYX":this._x=d*u*h-l*p*f,this._y=l*p*h+d*u*f,this._z=l*u*f-d*p*h,this._w=l*u*h+d*p*f;break;case"YZX":this._x=d*u*h+l*p*f,this._y=l*p*h+d*u*f,this._z=l*u*f-d*p*h,this._w=l*u*h-d*p*f;break;case"XZY":this._x=d*u*h-l*p*f,this._y=l*p*h-d*u*f,this._z=l*u*f+d*p*h,this._w=l*u*h+d*p*f;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ah=class ah{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $l.copy(this).projectOnVector(t),this.sub($l)}reflect(t){return this.sub($l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ah.prototype.isVector3=!0;var O=ah,$l=new O,Hh=new kn,lh=class lh{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],p=n[5],f=n[8],_=s[0],m=s[3],g=s[6],x=s[1],y=s[4],M=s[7],S=s[2],b=s[5],v=s[8];return r[0]=o*_+a*x+c*S,r[3]=o*m+a*y+c*b,r[6]=o*g+a*M+c*v,r[1]=l*_+u*x+h*S,r[4]=l*m+u*y+h*b,r[7]=l*g+u*M+h*v,r[2]=d*_+p*x+f*S,r[5]=d*m+p*y+f*b,r[8]=d*g+p*M+f*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,d=a*c-u*r,p=l*r-o*c,f=e*h+n*d+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return t[0]=h*_,t[1]=(s*l-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kl.makeScale(t,e)),this}rotate(t){return Mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kl.makeRotation(-t)),this}translate(t,e){return Mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};lh.prototype.isMatrix3=!0;var ie=lh,Kl=new ie,Gh=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kd(){let i={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tr]:{primaries:t,whitePoint:n,transfer:wr,toXYZ:Gh,fromXYZ:Vh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:Gh,fromXYZ:Vh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var _e=Kd();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,ra=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_s===void 0&&(_s=Ar("canvas")),_s.width=t.width,_s.height=t.height;let s=_s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jd=0,Fs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jl(s[o].image)):r.push(jl(s[o]))}else r=jl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Qd=0,Ql=new O,vn=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ni,s=ni,r=yn,o=Ti,a=Kn,c=Cn,l=i.DEFAULT_ANISOTROPY,u=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=$s(),this.name="",this.source=new Fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ea:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ea:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Gc;vn.DEFAULT_ANISOTROPY=1;var ch=class ch{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],f=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(f-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(f+m)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,M=(p+1)/2,S=(g+1)/2,b=(u+d)/4,v=(h+_)/4,E=(f+m)/4;return y>M&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=v/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=v/r,s=E/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-f)*(m-f)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(h-_)/x,this.z=(d-u)/x,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ch.prototype.isVector4=!0;var ze=ch,oa=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends oa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rr=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var aa=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ia=class Ia{constructor(t,e,n,s,r,o,a,c,l,u,h,d,p,f,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,d,p,f,_,m)}set(t,e,n,s,r,o,a,c,l,u,h,d,p,f,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=d,g[3]=p,g[7]=f,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ia().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),o=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,p=o*h,f=a*u,_=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=p+f*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=f+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,p=c*h,f=l*u,_=l*h;e[0]=d+_*a,e[4]=f*a-p,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-f,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,p=c*h,f=l*u,_=l*h;e[0]=d-_*a,e[4]=-o*h,e[8]=f+p*a,e[1]=p+f*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,p=o*h,f=a*u,_=a*h;e[0]=c*u,e[4]=f*l-p,e[8]=d*l+_,e[1]=c*h,e[5]=_*l+d,e[9]=p*l-f,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,f=a*c,_=a*l;e[0]=c*u,e[4]=_-d*h,e[8]=f*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*h+f,e[10]=d-_*h}else if(t.order==="XZY"){let d=o*c,p=o*l,f=a*c,_=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+_,e[5]=o*u,e[9]=p*h-f,e[2]=f*h-p,e[6]=a*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tp,t,ep)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Ni.crossVectors(n,In),Ni.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ni.crossVectors(n,In)),Ni.normalize(),bo.crossVectors(In,Ni),s[0]=Ni.x,s[4]=bo.x,s[8]=In.x,s[1]=Ni.y,s[5]=bo.y,s[9]=In.y,s[2]=Ni.z,s[6]=bo.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],p=n[13],f=n[2],_=n[6],m=n[10],g=n[14],x=n[3],y=n[7],M=n[11],S=n[15],b=s[0],v=s[4],E=s[8],I=s[12],w=s[1],P=s[5],F=s[9],V=s[13],N=s[2],Y=s[6],et=s[10],D=s[14],X=s[3],z=s[7],H=s[11],Z=s[15];return r[0]=o*b+a*w+c*N+l*X,r[4]=o*v+a*P+c*Y+l*z,r[8]=o*E+a*F+c*et+l*H,r[12]=o*I+a*V+c*D+l*Z,r[1]=u*b+h*w+d*N+p*X,r[5]=u*v+h*P+d*Y+p*z,r[9]=u*E+h*F+d*et+p*H,r[13]=u*I+h*V+d*D+p*Z,r[2]=f*b+_*w+m*N+g*X,r[6]=f*v+_*P+m*Y+g*z,r[10]=f*E+_*F+m*et+g*H,r[14]=f*I+_*V+m*D+g*Z,r[3]=x*b+y*w+M*N+S*X,r[7]=x*v+y*P+M*Y+S*z,r[11]=x*E+y*F+M*et+S*H,r[15]=x*I+y*V+M*D+S*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],p=t[14],f=t[3],_=t[7],m=t[11],g=t[15],x=c*p-l*d,y=a*p-l*h,M=a*d-c*h,S=o*p-l*u,b=o*d-c*u,v=o*h-a*u;return e*(_*x-m*y+g*M)-n*(f*x-m*S+g*b)+s*(f*y-_*S+g*v)-r*(f*M-_*b+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],u=t[10];return e*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],p=t[11],f=t[12],_=t[13],m=t[14],g=t[15],x=e*a-n*o,y=e*c-s*o,M=e*l-r*o,S=n*c-s*a,b=n*l-r*a,v=s*l-r*c,E=u*_-h*f,I=u*m-d*f,w=u*g-p*f,P=h*m-d*_,F=h*g-p*_,V=d*g-p*m,N=x*V-y*F+M*P+S*w-b*I+v*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/N;return t[0]=(a*V-c*F+l*P)*Y,t[1]=(s*F-n*V-r*P)*Y,t[2]=(_*v-m*b+g*S)*Y,t[3]=(d*b-h*v-p*S)*Y,t[4]=(c*w-o*V-l*I)*Y,t[5]=(e*V-s*w+r*I)*Y,t[6]=(m*M-f*v-g*y)*Y,t[7]=(u*v-d*M+p*y)*Y,t[8]=(o*F-a*w+l*E)*Y,t[9]=(n*w-e*F-r*E)*Y,t[10]=(f*b-_*M+g*x)*Y,t[11]=(h*M-u*b-p*x)*Y,t[12]=(a*I-o*P-c*E)*Y,t[13]=(e*P-n*I+s*E)*Y,t[14]=(_*y-f*S-m*x)*Y,t[15]=(u*S-h*y+d*x)*Y,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,d=r*l,p=r*u,f=r*h,_=o*u,m=o*h,g=a*h,x=c*l,y=c*u,M=c*h,S=n.x,b=n.y,v=n.z;return s[0]=(1-(_+g))*S,s[1]=(p+M)*S,s[2]=(f-y)*S,s[3]=0,s[4]=(p-M)*b,s[5]=(1-(d+g))*b,s[6]=(m+x)*b,s[7]=0,s[8]=(f+y)*v,s[9]=(m-x)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ys.set(s[0],s[1],s[2]).length(),a=ys.set(s[4],s[5],s[6]).length(),c=ys.set(s[8],s[9],s[10]).length();r<0&&(o=-o),qn.copy(this);let l=1/o,u=1/a,h=1/c;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=h,qn.elements[9]*=h,qn.elements[10]*=h,e.setFromRotationMatrix(qn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=zn,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),f,_;if(c)f=r/(o-r),_=o*r/(o-r);else if(a===zn)f=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ds)f=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=zn,c=!1){let l=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),f,_;if(c)f=1/(o-r),_=o/(o-r);else if(a===zn)f=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ds)f=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ia.prototype.isMatrix4=!0;var de=Ia,ys=new O,qn=new de,tp=new O(0,0,0),ep=new O(1,1,1),Ni=new O,bo=new O,In=new O,Wh=new de,Xh=new kn,fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},np=0,qh=new O,vs=new kn,mi=new de,Eo=new O,pr=new O,ip=new O,sp=new kn,Yh=new O(1,0,0),Zh=new O(0,1,0),Jh=new O(0,0,1),$h={type:"added"},rp={type:"removed"},Ms={type:"childadded",child:null},tc={type:"childremoved",child:null},dn=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new fn,n=new kn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new ie}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.multiply(vs),this}rotateOnWorldAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.premultiply(vs),this}rotateX(t){return this.rotateOnAxis(Yh,t)}rotateY(t){return this.rotateOnAxis(Zh,t)}rotateZ(t){return this.rotateOnAxis(Jh,t)}translateOnAxis(t,e){return qh.copy(t).applyQuaternion(this.quaternion),this.position.add(qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yh,t)}translateY(t){return this.translateOnAxis(Zh,t)}translateZ(t){return this.translateOnAxis(Jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Eo.copy(t):Eo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(pr,Eo,this.up):mi.lookAt(Eo,pr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(mi),this.quaternion.premultiply(vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rp),tc.child=t,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),p=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};dn.DEFAULT_UP=new O(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Te=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},op={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,f=.005;l.inputState.pinching&&d>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(op)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},To={h:0,s:0,l:0};function ec(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=Zd(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ec(o,r,t+1/3),this.g=ec(o,r,t),this.b=ec(o,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return _e.workingToColorSpace(un.copy(this),t),Math.round(me(un.r*255,0,255))*65536+Math.round(me(un.g*255,0,255))*256+Math.round(me(un.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=en){_e.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(To);let n=Jl(Di.h,To.h,e),s=Jl(Di.s,To.s,e),r=Jl(Di.l,To.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new qt;qt.NAMES=nf;var Cr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},is=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yn=new O,gi=new O,nc=new O,xi=new O,Ss=new O,bs=new O,Kh=new O,ic=new O,sc=new O,rc=new O,oc=new ze,ac=new ze,lc=new ze,Bi=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),gi.subVectors(n,e),nc.subVectors(t,e);let o=Yn.dot(Yn),a=Yn.dot(gi),c=Yn.dot(nc),l=gi.dot(gi),u=gi.dot(nc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(l*c-a*u)*d,f=(o*u-a*c)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xi.x),c.addScaledVector(o,xi.y),c.addScaledVector(a,xi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return oc.setScalar(0),ac.setScalar(0),lc.setScalar(0),oc.fromBufferAttribute(t,e),ac.fromBufferAttribute(t,n),lc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(oc,r.x),o.addScaledVector(ac,r.y),o.addScaledVector(lc,r.z),o}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),gi.subVectors(t,e),Yn.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Yn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ss.subVectors(s,n),bs.subVectors(r,n),ic.subVectors(t,n);let c=Ss.dot(ic),l=bs.dot(ic);if(c<=0&&l<=0)return e.copy(n);sc.subVectors(t,s);let u=Ss.dot(sc),h=bs.dot(sc);if(u>=0&&h<=u)return e.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),e.copy(n).addScaledVector(Ss,o);rc.subVectors(t,r);let p=Ss.dot(rc),f=bs.dot(rc);if(f>=0&&p<=f)return e.copy(r);let _=p*l-c*f;if(_<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(n).addScaledVector(bs,a);let m=u*f-p*h;if(m<=0&&h-u>=0&&p-f>=0)return Kh.subVectors(r,s),a=(h-u)/(h-u+(p-f)),e.copy(s).addScaledVector(Kh,a);let g=1/(m+_+d);return o=_*g,a=d*g,e.copy(n).addScaledVector(Ss,o).addScaledVector(bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},An=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mr),Ao.subVectors(this.max,mr),Es.subVectors(t.a,mr),Ts.subVectors(t.b,mr),ws.subVectors(t.c,mr),Ui.subVectors(Ts,Es),Fi.subVectors(ws,Ts),ji.subVectors(Es,ws);let e=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-ji.z,ji.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,ji.z,0,-ji.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-ji.y,ji.x,0];return!cc(e,Es,Ts,ws,Ao)||(e=[1,0,0,0,1,0,0,0,1],!cc(e,Es,Ts,ws,Ao))?!1:(Ro.crossVectors(Ui,Fi),e=[Ro.x,Ro.y,Ro.z],cc(e,Es,Ts,ws,Ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new O,new O,new O,new O,new O,new O,new O,new O],Zn=new O,wo=new An,Es=new O,Ts=new O,ws=new O,Ui=new O,Fi=new O,ji=new O,mr=new O,Ao=new O,Ro=new O,Qi=new O;function cc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qi.fromArray(i,r);let a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),c=t.dot(Qi),l=e.dot(Qi),u=n.dot(Qi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Ye=new O,Co=new Ct,ap=0,ye=class extends ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ap++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$u,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=t!==void 0?th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Co.fromBufferAttribute(this,e),Co.applyMatrix3(t),this.setXY(e,Co.x,Co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$d(t,this.array)}};var Ir=class extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pr=class extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},lp=new An,gr=new O,hc=new O,si=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):lp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);let e=gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(hc)),this.expandByPoint(gr.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cp=0,Bn=new de,uc=new dn,As=new O,Pn=new An,xr=new An,tn=new O,we=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qd(t)?Pr:Ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return uc.lookAt(t),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];xr.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Pn.min,xr.min),Pn.expandByPoint(tn),tn.addVectors(Pn.max,xr.max),Pn.expandByPoint(tn)):(Pn.expandByPoint(xr.min),Pn.expandByPoint(xr.max))}Pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)tn.fromBufferAttribute(a,l),c&&(As.fromBufferAttribute(t,l),tn.add(As)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new O,c[I]=new O;let u=new O,h=new O,d=new O,p=new Ct,f=new Ct,_=new Ct,m=new O,g=new O;function x(I,w,P){l[I]=l[w]=l[P]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,P),p.fromBufferAttribute(r,I),f.fromBufferAttribute(r,w),_.fromBufferAttribute(r,P),h.sub(u),d.sub(u),f.sub(p),_.sub(p);let F=1/(f.x*_.y-_.x*f.y);isFinite(F)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(F),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(F),a[I].add(m),a[w].add(m),a[P].add(m),c[I].add(g),c[w].add(g),c[P].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,w=y.length;I<w;++I){let P=y[I],F=P.start,V=P.count;for(let N=F,Y=F+V;N<Y;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new O,S=new O,b=new O,v=new O;function E(I){b.fromBufferAttribute(s,I),v.copy(b);let w=a[I];M.copy(w),M.sub(b.multiplyScalar(b.dot(w))).normalize(),S.crossVectors(v,w);let F=S.dot(c[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,F)}for(let I=0,w=n.count;I<w;++I)l[I]&&E(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,u=new O,h=new O;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,f),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),p=0,f=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*u;for(let g=0;g<u;g++)d[f++]=l[p++]}return new ye(d,u,h)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var fc=new O,hp=new O,up=new ie,Ln=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=fc.subVectors(n,e).cross(hp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||up.getNormalMatrix(t),s=this.coplanarPoint(fc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},fp=0,Si=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=Ys,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Uc,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yo,this.stencilZFail=Yo,this.stencilZPass=Yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ln().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var yi=new O,dc=new O,Io=new O,Po=new O,Lr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){dc.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),Po.copy(this.origin).sub(dc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Io),a=Po.dot(this.direction),c=-Po.dot(Io),l=Po.lengthSq(),u=Math.abs(1-o*o),h,d,p,f;if(u>0)if(h=o*c-a,d=o*a-c,f=r*u,h>=0)if(d>=-f)if(d<=f){let _=1/u;h*=_,d*=_,p=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d<=-f?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l):d<=f?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(dc).addScaledVector(Io,d),p}intersectSphere(t,e){if(t.radius<0)return null;yi.subVectors(t.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=t.x-o.x,d=t.y-o.y,p=t.z-o.z,f=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=n.x-o.x,x=n.y-o.y,y=n.z-o.z,M=Math.abs(c),S=Math.abs(l),b=Math.abs(u),v,E,I,w,P,F,V,N,Y,et,D,X;if(M>=S&&M>=b?(I=c,F=h,Y=f,X=g,c>=0?(v=l,E=u,w=d,P=p,V=_,N=m,et=x,D=y):(v=u,E=l,w=p,P=d,V=m,N=_,et=y,D=x)):S>=b?(I=l,F=d,Y=_,X=x,l>=0?(v=u,E=c,w=p,P=h,V=m,N=f,et=y,D=g):(v=c,E=u,w=h,P=p,V=f,N=m,et=g,D=y)):(I=u,F=p,Y=m,X=y,u>=0?(v=c,E=l,w=h,P=d,V=f,N=_,et=g,D=x):(v=l,E=c,w=d,P=h,V=_,N=f,et=x,D=g)),I===0)return null;let z=v/I,H=E/I,Z=1/I,at=w-z*F,mt=P-H*F,B=V-z*Y,J=N-H*Y,lt=et-z*X,st=D-H*X,pt=lt*J-st*B,zt=at*st-mt*lt,se=B*mt-J*at;if(s){if(pt<0||zt<0||se<0)return null}else if((pt<0||zt<0||se<0)&&(pt>0||zt>0||se>0))return null;let Bt=pt+zt+se;if(Bt===0)return null;let $t=Z*(pt*F+zt*Y+se*X);return(Bt>0?$t<0:$t>0)?null:this.at($t/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hn=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=La,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jh=new de,ts=new Lr,Lo=new si,Qh=new O,No=new O,Do=new O,Uo=new O,pc=new O,Fo=new O,tu=new O,Oo=new O,Nt=class extends dn{constructor(t=new we,e=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Fo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(pc.fromBufferAttribute(h,t),o?Fo.addScaledVector(pc,u):Fo.addScaledVector(pc.sub(e),u))}e.add(Fo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(Lo.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Lo,Qh)===null||ts.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&(jh.copy(r).invert(),ts.copy(t.ray).applyMatrix4(jh),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,_=d.length;f<_;f++){let m=d[f],g=o[m.materialIndex],x=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=x,S=y;M<S;M+=3){let b=a.getX(M),v=a.getX(M+1),E=a.getX(M+2);s=Bo(this,g,t,n,l,u,h,b,v,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=f,g=_;m<g;m+=3){let x=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=Bo(this,o,t,n,l,u,h,x,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let f=0,_=d.length;f<_;f++){let m=d[f],g=o[m.materialIndex],x=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=x,S=y;M<S;M+=3){let b=M,v=M+1,E=M+2;s=Bo(this,g,t,n,l,u,h,b,v,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=f,g=_;m<g;m+=3){let x=m,y=m+1,M=m+2;s=Bo(this,o,t,n,l,u,h,x,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function dp(i,t,e,n,s,r,o,a){let c;if(t.side===Sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ai,a),c===null)return null;Oo.copy(a),Oo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Oo);return l<e.near||l>e.far?null:{distance:l,point:Oo.clone(),object:i}}function Bo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,No),i.getVertexPosition(c,Do),i.getVertexPosition(l,Uo);let u=dp(i,t,e,n,No,Do,Uo,tu);if(u){let h=new O;Bi.getBarycoord(tu,No,Do,Uo,h),s&&(u.uv=Bi.getInterpolatedAttribute(s,a,c,l,h,new Ct)),r&&(u.uv1=Bi.getInterpolatedAttribute(r,a,c,l,h,new Ct)),o&&(u.normal=Bi.getInterpolatedAttribute(o,a,c,l,h,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new O,materialIndex:0};Bi.getNormal(No,Do,Uo,d.normal),u.face=d,u.barycoord=h}return u}var Nr=class extends vn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=nn,u=nn,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zs=class extends ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rs=new de,eu=new de,zo=[],nu=new An,pp=new de,_r=new Nt,yr=new si,zi=class extends Nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new An),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),nu.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(nu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),yr.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),t.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),eu.multiplyMatrices(n,Rs),_r.matrixWorld=eu,_r.raycast(t,zo);for(let o=0,a=zo.length;o<a;o++){let c=zo[o];c.instanceId=r,c.object=this,e.push(c)}zo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nr(new Float32Array(s*this.count),s,this.count,za,Vn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},es=new si,mp=new Ct(.5,.5),ko=new O,ki=class{constructor(t=new Ln,e=new Ln,n=new Ln,s=new Ln,r=new Ln,o=new Ln){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],p=r[7],f=r[8],_=r[9],m=r[10],g=r[11],x=r[12],y=r[13],M=r[14],S=r[15];if(s[0].setComponents(l-o,p-u,g-f,S-x).normalize(),s[1].setComponents(l+o,p+u,g+f,S+x).normalize(),s[2].setComponents(l+a,p+h,g+_,S+y).normalize(),s[3].setComponents(l-a,p-h,g-_,S-y).normalize(),n)s[4].setComponents(c,d,m,M).normalize(),s[5].setComponents(l-c,p-d,g-m,S-M).normalize();else if(s[4].setComponents(l-c,p-d,g-m,S-M).normalize(),e===zn)s[5].setComponents(l+c,p+d,g+m,S+M).normalize();else if(e===Ds)s[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){es.center.set(0,0,0);let e=mp.distanceTo(t.center);return es.radius=.7071067811865476+e,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ko.x=s.normal.x>0?t.max.x:t.min.x,ko.y=s.normal.y>0?t.max.y:t.min.y,ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},iu=new de,la=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];iu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ki),n[s].setFromProjectionMatrix(iu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Dr=class extends vn{constructor(t=[],e=cs,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ri=class extends vn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends vn{constructor(t,e,n=Jn,s,r,o,a=nn,c=nn,l,u=Mi,h=1){if(u!==Mi&&u!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ur=class extends bi{constructor(t,e=Jn,n=cs,s,r,o=nn,a=nn,c,l=Mi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fr=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Je=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,p=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,s,o,2),f("x","z","y",1,-1,t,n,-e,s,o,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(h,2));function f(_,m,g,x,y,M,S,b,v,E,I){let w=M/v,P=S/E,F=M/2,V=S/2,N=b/2,Y=v+1,et=E+1,D=0,X=0,z=new O;for(let H=0;H<et;H++){let Z=H*P-V;for(let at=0;at<Y;at++){let mt=at*w-F;z[_]=mt*x,z[m]=Z*y,z[g]=N,l.push(z.x,z.y,z.z),z[_]=0,z[m]=0,z[g]=b>0?1:-1,u.push(z.x,z.y,z.z),h.push(at/v),h.push(1-H/E),D+=1}}for(let H=0;H<E;H++)for(let Z=0;Z<v;Z++){let at=d+Z+Y*H,mt=d+Z+Y*(H+1),B=d+(Z+1)+Y*(H+1),J=d+(Z+1)+Y*H;c.push(at,mt,J),c.push(mt,B,J),X+=6}a.addGroup(p,X,I),p+=X,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ei=class i extends we{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,d=e,p=2*h+d,f=n*2+r,_=s+1,m=new O,g=new O;for(let x=0;x<=f;x++){let y=0,M=0,S=0,b=0;if(x<=n){let I=x/n,w=I*Math.PI/2;M=-u-t*Math.cos(w),S=t*Math.sin(w),b=-t*Math.cos(w),y=I*h}else if(x<=n+r){let I=(x-n)/r;M=-u+I*e,S=t,b=0,y=h+I*d}else{let I=(x-n-r)/n,w=I*Math.PI/2;M=u+t*Math.sin(w),S=t*Math.cos(w),b=t*Math.sin(w),y=h+d+I*h}let v=Math.max(0,Math.min(1,y/p)),E=0;x===0?E=.5/s:x===f&&(E=-.5/s);for(let I=0;I<=s;I++){let w=I/s,P=w*Math.PI*2,F=Math.sin(P),V=Math.cos(P);g.x=-S*V,g.y=M,g.z=S*F,a.push(g.x,g.y,g.z),m.set(-S*V,b,S*F),m.normalize(),c.push(m.x,m.y,m.z),l.push(w+E,v)}if(x>0){let I=(x-1)*_;for(let w=0;w<s;w++){let P=I+w,F=I+w+1,V=x*_+w,N=x*_+w+1;o.push(P,F,V),o.push(F,N,V)}}}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ks=class i extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new O,u=new Ct;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let p=n+h/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Se=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],p=[],f=0,_=[],m=n/2,g=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new te(h,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(p,2));function x(){let M=new O,S=new O,b=0,v=(e-t)/n;for(let E=0;E<=r;E++){let I=[],w=E/r,P=w*(e-t)+t;for(let F=0;F<=s;F++){let V=F/s,N=V*c+a,Y=Math.sin(N),et=Math.cos(N);S.x=P*Y,S.y=-w*n+m,S.z=P*et,h.push(S.x,S.y,S.z),M.set(Y,v,et).normalize(),d.push(M.x,M.y,M.z),p.push(V,1-w),I.push(f++)}_.push(I)}for(let E=0;E<s;E++)for(let I=0;I<r;I++){let w=_[I][E],P=_[I+1][E],F=_[I+1][E+1],V=_[I][E+1];(t>0||I!==0)&&(u.push(w,P,V),b+=3),(e>0||I!==r-1)&&(u.push(P,F,V),b+=3)}l.addGroup(g,b,0),g+=b}function y(M){let S=f,b=new Ct,v=new O,E=0,I=M===!0?t:e,w=M===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,m*w,0),d.push(0,w,0),p.push(.5,.5),f++;let P=f;for(let F=0;F<=s;F++){let N=F/s*c+a,Y=Math.cos(N),et=Math.sin(N);v.x=I*et,v.y=m*w,v.z=I*Y,h.push(v.x,v.y,v.z),d.push(0,w,0),b.x=Y*.5+.5,b.y=et*.5*w+.5,p.push(b.x,b.y),f++}for(let F=0;F<s;F++){let V=S+F,N=P+F;M===!0?u.push(N,N+1,V):u.push(N+1,N,V),E+=3}l.addGroup(g,E,M===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gn=class i extends Se{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ca=class i extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let y=new O,M=new O,S=new O;for(let b=0;b<e.length;b+=3)p(e[b+0],y),p(e[b+1],M),p(e[b+2],S),c(y,M,S,x)}function c(x,y,M,S){let b=S+1,v=[];for(let E=0;E<=b;E++){v[E]=[];let I=x.clone().lerp(M,E/b),w=y.clone().lerp(M,E/b),P=b-E;for(let F=0;F<=P;F++)F===0&&E===b?v[E][F]=I:v[E][F]=I.clone().lerp(w,F/P)}for(let E=0;E<b;E++)for(let I=0;I<2*(b-E)-1;I++){let w=Math.floor(I/2);I%2===0?(d(v[E][w+1]),d(v[E+1][w]),d(v[E][w])):(d(v[E][w+1]),d(v[E+1][w+1]),d(v[E+1][w]))}}function l(x){let y=new O;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(x),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){let x=new O;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let M=m(x)/2/Math.PI+.5,S=g(x)/Math.PI+.5;o.push(M,1-S)}f(),h()}function h(){for(let x=0;x<o.length;x+=6){let y=o[x+0],M=o[x+2],S=o[x+4],b=Math.max(y,M,S),v=Math.min(y,M,S);b>.9&&v<.1&&(y<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function p(x,y){let M=x*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function f(){let x=new O,y=new O,M=new O,S=new O,b=new Ct,v=new Ct,E=new Ct;for(let I=0,w=0;I<r.length;I+=9,w+=6){x.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),b.set(o[w+0],o[w+1]),v.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),S.copy(x).add(y).add(M).divideScalar(3);let P=m(S);_(b,w+0,x,P),_(v,w+2,y,P),_(E,w+4,M,P)}}function _(x,y,M,S){S<0&&x.x===1&&(o[y]=x.x-1),M.x===0&&M.z===0&&(o[y]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,p=(o-u)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ct:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],o=[],a=new O,c=new de;for(let p=0;p<=t;p++){let f=p/t;s[p]=this.getTangentAt(f,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(me(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,f))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(me(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(c.makeRotationAxis(s[f],p*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Hs=class extends Dn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*u-p*h+this.aX,l=d*h+p*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ha=class extends Hs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function eh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,p*=u,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var su=new O,ru=new O,mc=new eh,gc=new eh,xc=new eh,Hi=class extends Dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(ru.subVectors(s[0],s[1]).add(s[0]),l=ru);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(su.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=su),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);_<1e-4&&(_=1),f<1e-4&&(f=_),m<1e-4&&(m=_),mc.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,f,_,m),gc.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,f,_,m),xc.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,f,_,m)}else this.curveType==="catmullrom"&&(mc.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),gc.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),xc.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(mc.calc(c),gc.calc(c),xc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ou(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function gp(i,t){let e=1-i;return e*e*t}function xp(i,t){return 2*(1-i)*i*t}function _p(i,t){return i*i*t}function Sr(i,t,e,n){return gp(i,t)+xp(i,e)+_p(i,n)}function yp(i,t){let e=1-i;return e*e*e*t}function vp(i,t){let e=1-i;return 3*e*e*i*t}function Mp(i,t){return 3*(1-i)*i*i*t}function Sp(i,t){return i*i*i*t}function br(i,t,e,n,s){return yp(i,t)+vp(i,e)+Mp(i,n)+Sp(i,s)}var Or=class extends Dn{constructor(t=new Ct,e=new Ct,n=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(t,s.x,r.x,o.x,a.x),br(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ua=class extends Dn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(t,s.x,r.x,o.x,a.x),br(t,s.y,r.y,o.y,a.y),br(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Br=class extends Dn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends Dn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends Dn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Sr(t,s.x,r.x,o.x),Sr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends Dn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Sr(t,s.x,r.x,o.x),Sr(t,s.y,r.y,o.y),Sr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hr=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(ou(a,c.x,l.x,u.x,h.x),ou(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},da=Object.freeze({__proto__:null,ArcCurve:ha,CatmullRomCurve3:Hi,CubicBezierCurve:Or,CubicBezierCurve3:ua,EllipseCurve:Hs,LineCurve:Br,LineCurve3:fa,QuadraticBezierCurve:zr,QuadraticBezierCurve3:kr,SplineCurve:Hr}),pa=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new da[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new da[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Gr=class extends pa{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Br(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new zr(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Or(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s),new Ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Hr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Hs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},pn=class extends Gr{constructor(t){super(t),this.uuid=$s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Gr().fromJSON(s))}return this}};function bp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=sf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Rp(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let u=a,h=c;for(let d=e;d<s;d+=e){let p=i[d],f=i[d+1];p<a&&(a=p),f<c&&(c=f),p>u&&(u=p),f>h&&(h=f)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Vr(r,o,e,a,c,l,0),o}function sf(i,t,e,n,s){let r;if(s===zp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=au(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=au(o/n|0,i[o],i[o+1],r);return r&&Gs(r,r.next)&&(Xr(r),r=r.next),r}function ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Gs(e,e.next)||He(e.prev,e,e.next)===0)){if(Xr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Np(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Tp(i,n,s,r):Ep(i)){t.push(c.i,i.i,l.i),Xr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=wp(ss(i),t),Vr(i,t,e,n,s,r,2)):o===2&&Ap(i,t,e,n,s,r):Vr(ss(i),t,e,n,s,r,1);break}}}function Ep(i){let t=i.prev,e=i,n=i.next;if(He(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l),f=n.next;for(;f!==t;){if(f.x>=u&&f.x<=d&&f.y>=h&&f.y<=p&&vr(s,a,r,c,o,l,f.x,f.y)&&He(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Tp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(He(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,p=Math.min(a,c,l),f=Math.min(u,h,d),_=Math.max(a,c,l),m=Math.max(u,h,d),g=bc(p,f,t,e,n),x=bc(_,m,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=g&&M&&M.z<=x;){if(y.x>=p&&y.x<=_&&y.y>=f&&y.y<=m&&y!==s&&y!==o&&vr(a,u,c,h,l,d,y.x,y.y)&&He(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=_&&M.y>=f&&M.y<=m&&M!==s&&M!==o&&vr(a,u,c,h,l,d,M.x,M.y)&&He(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=_&&y.y>=f&&y.y<=m&&y!==s&&y!==o&&vr(a,u,c,h,l,d,y.x,y.y)&&He(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=x;){if(M.x>=p&&M.x<=_&&M.y>=f&&M.y<=m&&M!==s&&M!==o&&vr(a,u,c,h,l,d,M.x,M.y)&&He(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function wp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Gs(n,s)&&of(n,e,e.next,s)&&Wr(n,s)&&Wr(s,n)&&(t.push(n.i,e.i,s.i),Xr(e),Xr(e.next),e=i=s),e=e.next}while(e!==i);return ss(e)}function Ap(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fp(o,a)){let c=af(o,a);o=ss(o,o.next),c=ss(c,c.next),Vr(o,t,e,n,s,r,0),Vr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Rp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=sf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Up(l))}s.sort(Cp);for(let r=0;r<s.length;r++)e=Ip(s[r],e);return e}function Cp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ip(i,t){let e=Pp(i,t);if(!e)return t;let n=af(e,i);return ss(n,n.next),ss(e,e.next)}function Pp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Gs(i,e))return e;do{if(Gs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&rf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Wr(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Lp(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Lp(i,t){return He(i.prev,i,t.prev)<0&&He(t.next,i,i.next)<0}function Np(i,t,e,n){let s=i;do s.z===0&&(s.z=bc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dp(s)}function Dp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function bc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Up(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function rf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function vr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&rf(i,t,e,n,s,r,o,a)}function Fp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Op(i,t)&&(Wr(i,t)&&Wr(t,i)&&Bp(i,t)&&(He(i.prev,i,t.prev)||He(i,t.prev,t))||Gs(i,t)&&He(i.prev,i,i.next)>0&&He(t.prev,t,t.next)>0)}function He(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Gs(i,t){return i.x===t.x&&i.y===t.y}function of(i,t,e,n){let s=Go(He(i,t,e)),r=Go(He(i,t,n)),o=Go(He(e,n,i)),a=Go(He(e,n,t));return!!(s!==r&&o!==a||s===0&&Ho(i,e,t)||r===0&&Ho(i,n,t)||o===0&&Ho(e,i,n)||a===0&&Ho(e,t,n))}function Ho(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Go(i){return i>0?1:i<0?-1:0}function Op(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&of(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Wr(i,t){return He(i.prev,i,i.next)<0?He(i,t,i.next)>=0&&He(i,i.prev,t)>=0:He(i,t,i.prev)<0||He(i,i.next,t)<0}function Bp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function af(i,t){let e=Ec(i.i,i.x,i.y),n=Ec(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function au(i,t,e,n){let s=Ec(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ec(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Tc=class{static triangulate(t,e,n=2){return bp(t,e,n)}},ns=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];lu(t),cu(n,t);let o=t.length;e.forEach(lu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,cu(n,e[c]);let a=Tc.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function lu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function cu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Mn=class i extends we{constructor(t=new pn([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:kp,y,M=!1,S,b,v,E;if(g){y=g.getSpacedPoints(u),M=!0,d=!1;let ct=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(u,ct),b=new O,v=new O,E=new O}d||(m=0,p=0,f=0,_=0);let I=a.extractPoints(l),w=I.shape,P=I.holes;if(!ns.isClockWise(w)){w=w.reverse();for(let ct=0,vt=P.length;ct<vt;ct++){let gt=P[ct];ns.isClockWise(gt)&&(P[ct]=gt.reverse())}}function V(ct){let gt=10000000000000001e-36,Dt=ct[0];for(let Et=1;Et<=ct.length;Et++){let Qt=Et%ct.length,Wt=ct[Qt],le=Wt.x-Dt.x,fe=Wt.y-Dt.y,pe=le*le+fe*fe,W=Math.max(Math.abs(Wt.x),Math.abs(Wt.y),Math.abs(Dt.x),Math.abs(Dt.y)),Ge=gt*W*W;if(pe<=Ge){ct.splice(Qt,1),Et--;continue}Dt=Wt}}V(w),P.forEach(V);let N=P.length,Y=w;for(let ct=0;ct<N;ct++){let vt=P[ct];w=w.concat(vt)}function et(ct,vt,gt){return vt||ne("ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(vt,gt)}let D=w.length;function X(ct,vt,gt){let Dt,Et,Qt,Wt=ct.x-vt.x,le=ct.y-vt.y,fe=gt.x-ct.x,pe=gt.y-ct.y,W=Wt*Wt+le*le,Ge=Wt*pe-le*fe;if(Math.abs(Ge)>Number.EPSILON){let ce=Math.sqrt(W),Ae=Math.sqrt(fe*fe+pe*pe),Mt=vt.x-le/ce,Oe=vt.y+Wt/ce,Xt=gt.x-pe/Ae,ee=gt.y+fe/Ae,U=((Xt-Mt)*pe-(ee-Oe)*fe)/(Wt*pe-le*fe);Dt=Mt+Wt*U-ct.x,Et=Oe+le*U-ct.y;let T=Dt*Dt+Et*Et;if(T<=2)return new Ct(Dt,Et);Qt=Math.sqrt(T/2)}else{let ce=!1;Wt>Number.EPSILON?fe>Number.EPSILON&&(ce=!0):Wt<-Number.EPSILON?fe<-Number.EPSILON&&(ce=!0):Math.sign(le)===Math.sign(pe)&&(ce=!0),ce?(Dt=-le,Et=Wt,Qt=Math.sqrt(W)):(Dt=Wt,Et=le,Qt=Math.sqrt(W/2))}return new Ct(Dt/Qt,Et/Qt)}let z=[];for(let ct=0,vt=Y.length,gt=vt-1,Dt=ct+1;ct<vt;ct++,gt++,Dt++)gt===vt&&(gt=0),Dt===vt&&(Dt=0),z[ct]=X(Y[ct],Y[gt],Y[Dt]);let H=[],Z,at=z.concat();for(let ct=0,vt=N;ct<vt;ct++){let gt=P[ct];Z=[];for(let Dt=0,Et=gt.length,Qt=Et-1,Wt=Dt+1;Dt<Et;Dt++,Qt++,Wt++)Qt===Et&&(Qt=0),Wt===Et&&(Wt=0),Z[Dt]=X(gt[Dt],gt[Qt],gt[Wt]);H.push(Z),at=at.concat(Z)}let mt;if(m===0)mt=ns.triangulateShape(Y,P);else{let ct=[],vt=[];for(let gt=0;gt<m;gt++){let Dt=gt/m,Et=p*Math.cos(Dt*Math.PI/2),Qt=f*Math.sin(Dt*Math.PI/2)+_;for(let Wt=0,le=Y.length;Wt<le;Wt++){let fe=et(Y[Wt],z[Wt],Qt);zt(fe.x,fe.y,-Et),Dt===0&&ct.push(fe)}for(let Wt=0,le=N;Wt<le;Wt++){let fe=P[Wt];Z=H[Wt];let pe=[];for(let W=0,Ge=fe.length;W<Ge;W++){let ce=et(fe[W],Z[W],Qt);zt(ce.x,ce.y,-Et),Dt===0&&pe.push(ce)}Dt===0&&vt.push(pe)}}mt=ns.triangulateShape(ct,vt)}let B=mt.length,J=f+_;for(let ct=0;ct<D;ct++){let vt=d?et(w[ct],at[ct],J):w[ct];M?(v.copy(S.normals[0]).multiplyScalar(vt.x),b.copy(S.binormals[0]).multiplyScalar(vt.y),E.copy(y[0]).add(v).add(b),zt(E.x,E.y,E.z)):zt(vt.x,vt.y,0)}for(let ct=1;ct<=u;ct++)for(let vt=0;vt<D;vt++){let gt=d?et(w[vt],at[vt],J):w[vt];M?(v.copy(S.normals[ct]).multiplyScalar(gt.x),b.copy(S.binormals[ct]).multiplyScalar(gt.y),E.copy(y[ct]).add(v).add(b),zt(E.x,E.y,E.z)):zt(gt.x,gt.y,h/u*ct)}for(let ct=m-1;ct>=0;ct--){let vt=ct/m,gt=p*Math.cos(vt*Math.PI/2),Dt=f*Math.sin(vt*Math.PI/2)+_;for(let Et=0,Qt=Y.length;Et<Qt;Et++){let Wt=et(Y[Et],z[Et],Dt);zt(Wt.x,Wt.y,h+gt)}for(let Et=0,Qt=P.length;Et<Qt;Et++){let Wt=P[Et];Z=H[Et];for(let le=0,fe=Wt.length;le<fe;le++){let pe=et(Wt[le],Z[le],Dt);M?zt(pe.x,pe.y+y[u-1].y,y[u-1].x+gt):zt(pe.x,pe.y,h+gt)}}}lt(),st();function lt(){let ct=s.length/3;if(d){let vt=0,gt=D*vt;for(let Dt=0;Dt<B;Dt++){let Et=mt[Dt];se(Et[2]+gt,Et[1]+gt,Et[0]+gt)}vt=u+m*2,gt=D*vt;for(let Dt=0;Dt<B;Dt++){let Et=mt[Dt];se(Et[0]+gt,Et[1]+gt,Et[2]+gt)}}else{for(let vt=0;vt<B;vt++){let gt=mt[vt];se(gt[2],gt[1],gt[0])}for(let vt=0;vt<B;vt++){let gt=mt[vt];se(gt[0]+D*u,gt[1]+D*u,gt[2]+D*u)}}n.addGroup(ct,s.length/3-ct,0)}function st(){let ct=s.length/3,vt=0;pt(Y,vt),vt+=Y.length;for(let gt=0,Dt=P.length;gt<Dt;gt++){let Et=P[gt];pt(Et,vt),vt+=Et.length}n.addGroup(ct,s.length/3-ct,1)}function pt(ct,vt){let gt=ct.length;for(;--gt>=0;){let Dt=gt,Et=gt-1;Et<0&&(Et=ct.length-1);for(let Qt=0,Wt=u+m*2;Qt<Wt;Qt++){let le=D*Qt,fe=D*(Qt+1),pe=vt+Dt+le,W=vt+Et+le,Ge=vt+Et+fe,ce=vt+Dt+fe;Bt(pe,W,Ge,ce)}}}function zt(ct,vt,gt){c.push(ct),c.push(vt),c.push(gt)}function se(ct,vt,gt){$t(ct),$t(vt),$t(gt);let Dt=s.length/3,Et=x.generateTopUV(n,s,Dt-3,Dt-2,Dt-1);Kt(Et[0]),Kt(Et[1]),Kt(Et[2])}function Bt(ct,vt,gt,Dt){$t(ct),$t(vt),$t(Dt),$t(vt),$t(gt),$t(Dt);let Et=s.length/3,Qt=x.generateSideWallUV(n,s,Et-6,Et-3,Et-2,Et-1);Kt(Qt[0]),Kt(Qt[1]),Kt(Qt[3]),Kt(Qt[1]),Kt(Qt[2]),Kt(Qt[3])}function $t(ct){s.push(c[ct*3+0]),s.push(c[ct*3+1]),s.push(c[ct*3+2])}function Kt(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Hp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new da[s.type]().fromJSON(s)),new i(n,t.options)}},kp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new Ct(r,o),new Ct(a,c),new Ct(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],p=t[s*3+1],f=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ct(o,1-c),new Ct(l,1-h),new Ct(d,1-f),new Ct(_,1-g)]:[new Ct(a,1-c),new Ct(u,1-h),new Ct(p,1-f),new Ct(m,1-g)]}};function Hp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Rn=class i extends ca{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Un=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,d=e/c,p=[],f=[],_=[],m=[];for(let g=0;g<u;g++){let x=g*d-o;for(let y=0;y<l;y++){let M=y*h-r;f.push(M,-x,0),_.push(0,0,1),m.push(y/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<a;x++){let y=x+l*g,M=x+l*(g+1),S=x+1+l*(g+1),b=x+1+l*g;p.push(y,M,b),p.push(M,S,b)}this.setIndex(p),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Vs=class i extends we{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=t,d=(e-t)/s,p=new O,f=new Ct;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*o;p.x=h*Math.cos(g),p.y=h*Math.sin(g),c.push(p.x,p.y,p.z),l.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,u.push(f.x,f.y)}h+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let x=g+m,y=x,M=x+n+1,S=x+n+2,b=x+1;a.push(y,M,b),a.push(M,S,b)}}this.setIndex(a),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var We=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new O,d=new O,p=[],f=[],_=[],m=[];for(let g=0;g<=n;g++){let x=[],y=g/n,M=o+y*a,S=t*Math.cos(M),b=Math.sqrt(t*t-S*S),v=0;g===0&&o===0?v=.5/e:g===n&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let I=E/e,w=s+I*r;h.x=-b*Math.cos(w),h.y=S,h.z=b*Math.sin(w),f.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(I+v,1-y),x.push(l++)}u.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let y=u[g][x+1],M=u[g][x],S=u[g+1][x],b=u[g+1][x+1];(g!==0||o>0)&&p.push(y,M,b),(g!==n-1||c<Math.PI)&&p.push(M,S,b)}this.setIndex(p),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ws=class i extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],d=new O,p=new O,f=new O;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=s;g++){let x=g/s*r;p.x=(t+e*Math.cos(m))*Math.cos(x),p.y=(t+e*Math.cos(m))*Math.sin(x),p.z=e*Math.sin(m),l.push(p.x,p.y,p.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),f.subVectors(p,d).normalize(),u.push(f.x,f.y,f.z),h.push(g/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,x=(s+1)*(_-1)+m-1,y=(s+1)*(_-1)+m,M=(s+1)*_+m;c.push(g,x,M),c.push(x,y,M)}this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var qr=class i extends we{constructor(t=new kr(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new Ct,u=new O,h=[],d=[],p=[],f=[];_(),this.setIndex(f),this.setAttribute("position",new te(h,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(p,2));function _(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),x(),g()}function m(y){u=t.getPointAt(y/e,u);let M=o.normals[y],S=o.binormals[y];for(let b=0;b<=s;b++){let v=b/s*Math.PI*2,E=Math.sin(v),I=-Math.cos(v);c.x=I*M.x+E*S.x,c.y=I*M.y+E*S.y,c.z=I*M.z+E*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){let S=(s+1)*(y-1)+(M-1),b=(s+1)*y+(M-1),v=(s+1)*y+M,E=(s+1)*(y-1)+M;f.push(S,b,E),f.push(b,v,E)}}function x(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)l.x=y/e,l.y=M/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new da[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function us(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(hu(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(hu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=us(i[e]);for(let s in n)t[s]=n[s]}return t}function hu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var lf={clone:us,merge:mn},Vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vp,this.fragmentShader=Wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=Gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ma=class extends oi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},be=class extends Si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Yr=class extends Si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=La,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ga=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xa=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Vo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_a=class extends Gi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vc,endingEnd:vc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mc:r=t,a=2*e-n;break;case Sc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Mc:o=t,c=2*n-e;break;case Sc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-e)/(s-e),_=f*f,m=_*f,g=-d*m+2*d*_-d*f,x=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*f+1,y=(-1-p)*m+(1.5+p)*_+.5*f,M=p*m-p*_;for(let S=0;S!==a;++S)r[S]=g*o[u+S]+x*o[l+S]+y*o[c+S]+M*o[h+S];return r}},ya=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},va=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ma=class extends Gi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let f=(n-e)/(s-e),_=1-f;for(let m=0;m!==a;++m)r[m]=o[l+m]*_+o[c+m]*f;return r}let d=a*2,p=t-1;for(let f=0;f!==a;++f){let _=o[l+f],m=o[c+f],g=p*d+f*2,x=h[g],y=h[g+1],M=t*d+f*2,S=u[M],b=u[M+1],v=qp(n,e,x,S,s);r[f]=cf(v,_,y,b,m)}return r}};function cf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Xp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function qp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=cf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Xp(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cs(e,this.TimeBufferType),this.values=Cs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cs(t.times,Array),values:Cs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Vo(t.settings)&&(n.settings={inTangents:Cs(t.settings.inTangents,Array),outTangents:Cs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ma(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Er:e=this.InterpolantFactoryMethodDiscrete;break;case ia:e=this.InterpolantFactoryMethodLinear;break;case qo:e=this.InterpolantFactoryMethodSmooth;break;case yc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return ia;case this.InterpolantFactoryMethodSmooth:return qo;case this.InterpolantFactoryMethodBezier:return yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Vo(this.settings)&&(uu(this.settings.inTangents,t),uu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Vo(this.settings)&&(fu(this.settings.inTangents,t),fu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ne("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){ne("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Yd(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ne("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,d=h-n,p=h+n;for(let f=0;f!==n;++f){let _=e[h+f];if(_!==e[d+f]||_!==e[p+f]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Vo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function fu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=ia;var Vi=class extends Fn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Er;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Sa.prototype.ValueTypeName="color";var ba=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};ba.prototype.ValueTypeName="number";var Ea=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)kn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Zr=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ea(this.times,this.values,this.getValueSize(),t)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Fn{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Er;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Ta.prototype.ValueTypeName="vector";var wa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],f=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hf=new wa,Aa=class{constructor(t){this.manager=t!==void 0?t:hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Aa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jr=class extends dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},rs=class extends Jr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},_c=new de,du=new O,pu=new O,Ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ki,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;du.setFromMatrixPosition(t.matrixWorld),e.position.copy(du),pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){_c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(_c,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ds||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(_c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wo=new O,Xo=new kn,ei=new O,$r=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wo,Xo,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wo,Xo,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Wo,Xo,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wo,Xo,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Oi=new O,mu=new Ct,gu=new Ct,on=class extends $r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sa*2*Math.atan(Math.tan(Zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,mu,gu),e.subVectors(gu,mu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Kr=class extends $r{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wc=class extends Ra{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xi=class extends Jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new wc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Is=-90,Ps=1,Xs=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(Is,Ps,t,e);s.layers=this.layers,this.add(s);let r=new on(Is,Ps,t,e);r.layers=this.layers,this.add(r);let o=new on(Is,Ps,t,e);o.layers=this.layers,this.add(o);let a=new on(Is,Ps,t,e);a.layers=this.layers,this.add(a);let c=new on(Is,Ps,t,e);c.layers=this.layers,this.add(c);let l=new on(Is,Ps,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Ca=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ih="\\[\\]\\.:\\/",Yp=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",Zp="[^"+ih.replace("\\.","")+"]",Jp=/((?:WC+[\/:])*)/.source.replace("WC",sh),$p=/(WCOD+)?/.source.replace("WCOD",Zp),Kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),Qp=new RegExp("^"+Jp+$p+Kp+jp+"$"),t0=["material","materials","bones","map"],Ac=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yp,"")}static parseTrackName(t){let e=Qp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);t0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Ac;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qy=new Float32Array(1);var xu=new de,jr=class{constructor(t,e,n=0,s=1/0){this.ray=new Lr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xu),this}intersectObject(t,e=!0,n=[]){return Rc(t,this,n,e),n.sort(_u),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Rc(t[s],this,n,e);return n.sort(_u),n}};function _u(i,t){return i.distance-t.distance}function Rc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Rc(r[o],t,e,!0)}}var Qr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,jt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var hh=class hh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};hh.prototype.isMatrix2=!0;var Cc=hh;function rh(i,t,e,n){let s=e0(n);switch(e){case Yc:return i*t;case za:return i*t/s.components*s.byteLength;case ka:return i*t/s.components*s.byteLength;case qi:return i*t*2/s.components*s.byteLength;case Ha:return i*t*2/s.components*s.byteLength;case Zc:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case Ga:return i*t*4/s.components*s.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wa:case qa:return Math.max(i,16)*Math.max(t,8)/4;case Va:case Xa:return Math.max(i,8)*Math.max(t,8)/2;case Ya:case Za:case $a:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ja:case oo:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case dl:case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gl:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ao:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function e0(i){switch(i){case Cn:case Vc:return{byteLength:1,components:1};case Js:case Wc:case $n:return{byteLength:2,components:1};case Oa:case Ba:return{byteLength:2,components:4};case Jn:case Fa:case Vn:return{byteLength:4,components:1};case Xc:case qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Lf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function c0(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,f)=>p.start-f.start);let d=0;for(let p=1;p<h.length;p++){let f=h[d],_=h[p];_.start<=f.start+f.count+1?f.count=Math.max(f.count,_.start+_.count-f.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,f=h.length;p<f;p++){let _=h[p];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var h0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u0=`#ifdef USE_ALPHAHASH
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
#endif`,f0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g0=`#ifdef USE_AOMAP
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
#endif`,x0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_0=`#ifdef USE_BATCHING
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
#endif`,y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b0=`#ifdef USE_IRIDESCENCE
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
#endif`,E0=`#ifdef USE_BUMPMAP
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,N0=`#define PI 3.141592653589793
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
} // validated`,D0=`vec3 transformedNormal = objectNormal;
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
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",k0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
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
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,om=`PhysicalMaterial material;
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
#endif`,am=`uniform sampler2D dfgLUT;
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
}`,lm=`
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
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
#endif`,hm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,um=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ym=`#if defined( USE_POINTS_UV )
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
#endif`,vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`#ifdef USE_MORPHTARGETS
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
#endif`,wm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lm=`#ifdef USE_NORMALMAP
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
#endif`,Nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Om=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zm=`float getShadowMask() {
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
}`,Jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jm=`#ifdef USE_SKINNING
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
#endif`,Qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hg=`uniform sampler2D t2D;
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`uniform float backgroundBlurriness;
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`#include <common>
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
}`,gg=`#if DEPTH_PACKING == 3200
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
}`,xg=`#define DISTANCE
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
}`,_g=`#define DISTANCE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`uniform float scale;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Tg=`#define LAMBERT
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
}`,wg=`#define LAMBERT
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Cg=`#define NORMAL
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
}`,Ig=`#define NORMAL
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
}`,Pg=`#define PHONG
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
}`,Lg=`#define PHONG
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
}`,Ng=`#define STANDARD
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
}`,Dg=`#define STANDARD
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
}`,Ug=`#define TOON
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
}`,Fg=`#define TOON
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
}`,Og=`uniform float size;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,kg=`uniform vec3 color;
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
}`,Hg=`uniform float rotation;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:h0,alphahash_pars_fragment:u0,alphamap_fragment:f0,alphamap_pars_fragment:d0,alphatest_fragment:p0,alphatest_pars_fragment:m0,aomap_fragment:g0,aomap_pars_fragment:x0,batching_pars_vertex:_0,batching_vertex:y0,begin_vertex:v0,beginnormal_vertex:M0,bsdfs:S0,iridescence_fragment:b0,bumpmap_pars_fragment:E0,clipping_planes_fragment:T0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:A0,clipping_planes_vertex:R0,color_fragment:C0,color_pars_fragment:I0,color_pars_vertex:P0,color_vertex:L0,common:N0,defaultnormal_vertex:D0,displacementmap_pars_vertex:U0,displacementmap_vertex:F0,emissivemap_fragment:O0,emissivemap_pars_fragment:B0,colorspace_fragment:z0,colorspace_pars_fragment:k0,envmap_fragment:H0,envmap_common_pars_fragment:G0,envmap_pars_fragment:V0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:em,envmap_vertex:X0,fog_vertex:q0,fog_pars_vertex:Y0,fog_fragment:Z0,fog_pars_fragment:J0,gradientmap_pars_fragment:$0,lightmap_pars_fragment:K0,lights_lambert_fragment:j0,lights_lambert_pars_fragment:Q0,lights_pars_begin:tm,lights_toon_fragment:nm,lights_toon_pars_fragment:im,lights_phong_fragment:sm,lights_phong_pars_fragment:rm,lights_physical_fragment:om,lights_physical_pars_fragment:am,lights_fragment_begin:lm,lights_fragment_maps:cm,lights_fragment_end:hm,lightprobes_pars_fragment:um,logdepthbuf_fragment:fm,logdepthbuf_pars_fragment:dm,logdepthbuf_pars_vertex:pm,logdepthbuf_vertex:mm,map_fragment:gm,map_pars_fragment:xm,map_particle_fragment:_m,map_particle_pars_fragment:ym,metalnessmap_fragment:vm,metalnessmap_pars_fragment:Mm,morphinstance_vertex:Sm,morphcolor_vertex:bm,morphnormal_vertex:Em,morphtarget_pars_vertex:Tm,morphtarget_vertex:wm,normal_fragment_begin:Am,normal_fragment_maps:Rm,normal_pars_fragment:Cm,normal_pars_vertex:Im,normal_vertex:Pm,normalmap_pars_fragment:Lm,clearcoat_normal_fragment_begin:Nm,clearcoat_normal_fragment_maps:Dm,clearcoat_pars_fragment:Um,iridescence_pars_fragment:Fm,opaque_fragment:Om,packing:Bm,premultiplied_alpha_fragment:zm,project_vertex:km,dithering_fragment:Hm,dithering_pars_fragment:Gm,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Wm,shadowmap_pars_fragment:Xm,shadowmap_pars_vertex:qm,shadowmap_vertex:Ym,shadowmask_pars_fragment:Zm,skinbase_vertex:Jm,skinning_pars_vertex:$m,skinning_vertex:Km,skinnormal_vertex:jm,specularmap_fragment:Qm,specularmap_pars_fragment:tg,tonemapping_fragment:eg,tonemapping_pars_fragment:ng,transmission_fragment:ig,transmission_pars_fragment:sg,uv_pars_fragment:rg,uv_pars_vertex:og,uv_vertex:ag,worldpos_vertex:lg,background_vert:cg,background_frag:hg,backgroundCube_vert:ug,backgroundCube_frag:fg,cube_vert:dg,cube_frag:pg,depth_vert:mg,depth_frag:gg,distance_vert:xg,distance_frag:_g,equirect_vert:yg,equirect_frag:vg,linedashed_vert:Mg,linedashed_frag:Sg,meshbasic_vert:bg,meshbasic_frag:Eg,meshlambert_vert:Tg,meshlambert_frag:wg,meshmatcap_vert:Ag,meshmatcap_frag:Rg,meshnormal_vert:Cg,meshnormal_frag:Ig,meshphong_vert:Pg,meshphong_frag:Lg,meshphysical_vert:Ng,meshphysical_frag:Dg,meshtoon_vert:Ug,meshtoon_frag:Fg,points_vert:Og,points_frag:Bg,shadow_vert:zg,shadow_frag:kg,sprite_vert:Hg,sprite_frag:Gg},Ut={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},hi={basic:{uniforms:mn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:mn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:mn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:mn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:mn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new qt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:mn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:mn([Ut.points,Ut.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:mn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:mn([Ut.common,Ut.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:mn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:mn([Ut.sprite,Ut.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:mn([Ut.common,Ut.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:mn([Ut.lights,Ut.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};hi.physical={uniforms:mn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var yl={r:0,b:0,g:0},Vg=new de,Nf=new ie;Nf.set(-1,0,0,0,1,0,0,0,1);function Wg(i,t,e,n,s,r){let o=new qt(0),a=s===!0?0:1,c,l,u=null,h=0,d=null;function p(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let M=x.backgroundBlurriness>0;y=t.get(y,M)}return y}function f(x){let y=!1,M=p(x);M===null?m(o,a):M&&M.isColor&&(m(M,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,y){let M=p(y);M&&M.isCubeTexture?(l===void 0&&(l=new Nt(new Je(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:us(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Nf),l.material.toneMapped=_e.getTransfer(M.colorSpace)!==Pe,(u!==M||h!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Nt(new Un(2,2),new oi({name:"BackgroundMaterial",uniforms:us(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=_e.getTransfer(M.colorSpace)!==Pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,y){x.getRGB(yl,nh(i)),e.buffers.color.setClear(yl.r,yl.g,yl.b,y,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:f,addToRenderList:_,dispose:g}}function Xg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(P,F,V,N,Y){let et=!1,D=h(P,N,V,F);r!==D&&(r=D,l(r.object)),et=p(P,N,V,Y),et&&f(P,N,V,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,M(P,F,V,N),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,F,V,N){let Y=N.wireframe===!0,et=n[F.id];et===void 0&&(et={},n[F.id]=et);let D=P.isInstancedMesh===!0?P.id:0,X=et[D];X===void 0&&(X={},et[D]=X);let z=X[V.id];z===void 0&&(z={},X[V.id]=z);let H=z[Y];return H===void 0&&(H=d(c()),z[Y]=H),H}function d(P){let F=[],V=[],N=[];for(let Y=0;Y<e;Y++)F[Y]=0,V[Y]=0,N[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:V,attributeDivisors:N,object:P,attributes:{},index:null}}function p(P,F,V,N){let Y=r.attributes,et=F.attributes,D=0,X=V.getAttributes();for(let z in X)if(X[z].location>=0){let Z=Y[z],at=et[z];if(at===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(at=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(at=P.instanceColor)),Z===void 0||Z.attribute!==at||at&&Z.data!==at.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function f(P,F,V,N){let Y={},et=F.attributes,D=0,X=V.getAttributes();for(let z in X)if(X[z].location>=0){let Z=et[z];Z===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor));let at={};at.attribute=Z,Z&&Z.data&&(at.data=Z.data),Y[z]=at,D++}r.attributes=Y,r.attributesNum=D,r.index=N}function _(){let P=r.newAttributes;for(let F=0,V=P.length;F<V;F++)P[F]=0}function m(P){g(P,0)}function g(P,F){let V=r.newAttributes,N=r.enabledAttributes,Y=r.attributeDivisors;V[P]=1,N[P]===0&&(i.enableVertexAttribArray(P),N[P]=1),Y[P]!==F&&(i.vertexAttribDivisor(P,F),Y[P]=F)}function x(){let P=r.newAttributes,F=r.enabledAttributes;for(let V=0,N=F.length;V<N;V++)F[V]!==P[V]&&(i.disableVertexAttribArray(V),F[V]=0)}function y(P,F,V,N,Y,et,D){D===!0?i.vertexAttribIPointer(P,F,V,Y,et):i.vertexAttribPointer(P,F,V,N,Y,et)}function M(P,F,V,N){_();let Y=N.attributes,et=V.getAttributes(),D=F.defaultAttributeValues;for(let X in et){let z=et[X];if(z.location>=0){let H=Y[X];if(H===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(H=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(H=P.instanceColor)),H!==void 0){let Z=H.normalized,at=H.itemSize,mt=t.get(H);if(mt===void 0)continue;let B=mt.buffer,J=mt.type,lt=mt.bytesPerElement,st=J===i.INT||J===i.UNSIGNED_INT||H.gpuType===Fa;if(H.isInterleavedBufferAttribute){let pt=H.data,zt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,se=H.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Bt=0;Bt<z.locationSize;Bt++)g(z.location+Bt,pt.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Bt=0;Bt<z.locationSize;Bt++)m(z.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Bt=0;Bt<z.locationSize;Bt++)y(z.location+Bt,at/z.locationSize,J,Z,zt*lt,(se+at/z.locationSize*Bt)*lt,st)}else{if(H.isInstancedBufferAttribute){for(let pt=0;pt<z.locationSize;pt++)g(z.location+pt,H.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let pt=0;pt<z.locationSize;pt++)m(z.location+pt);i.bindBuffer(i.ARRAY_BUFFER,B);for(let pt=0;pt<z.locationSize;pt++)y(z.location+pt,at/z.locationSize,J,Z,at*lt,at/z.locationSize*pt*lt,st)}}else if(D!==void 0){let Z=D[X];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(z.location,Z);break;case 3:i.vertexAttrib3fv(z.location,Z);break;case 4:i.vertexAttrib4fv(z.location,Z);break;default:i.vertexAttrib1fv(z.location,Z)}}}}x()}function S(){I();for(let P in n){let F=n[P];for(let V in F){let N=F[V];for(let Y in N){let et=N[Y];for(let D in et)u(et[D].object),delete et[D];delete N[Y]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let F=n[P.id];for(let V in F){let N=F[V];for(let Y in N){let et=N[Y];for(let D in et)u(et[D].object),delete et[D];delete N[Y]}}delete n[P.id]}function v(P){for(let F in n){let V=n[F];for(let N in V){let Y=V[N];if(Y[P.id]===void 0)continue;let et=Y[P.id];for(let D in et)u(et[D].object),delete et[D];delete Y[P.id]}}}function E(P){for(let F in n){let V=n[F],N=P.isInstancedMesh===!0?P.id:0,Y=V[N];if(Y!==void 0){for(let et in Y){let D=Y[et];for(let X in D)u(D[X].object),delete D[X];delete Y[et]}delete V[N],Object.keys(V).length===0&&delete n[F]}}}function I(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function qg(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function a(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let p=0;p<u;p++)d+=l[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Yg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Kn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let E=v===$n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Cn&&v!==Vn&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(jt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:S,samples:b}}function Zg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ln,a=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,p){let f=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||f===null||f.length===0||r&&!m)r?u(null):l();else{let x=r?0:n,y=x*4,M=g.clippingState||null;c.value=M,M=u(f,d,y,p);for(let S=0;S!==y;++S)M[S]=e[S];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,p,f){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=c.value,f!==!0||m===null){let g=p+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,M=p;y!==_;++y,M+=4)o.copy(h[y]).applyMatrix4(x,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var uo=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Dr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Je(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:os});r.uniforms.tEquirect.value=e;let o=new Nt(s,r),a=e.minFilter;return e.minFilter===Ti&&(e.minFilter=yn),new Xs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},uf=256,Jg=3,$g=20,Df=256,Uf=16,Kg=3,jg=new O,Qg=new qt,Ml=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new Nt(new Je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=jg}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,f=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(Qg));let m=new Xs(n,s,u);return m.position.copy(a),m.update(c,t),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=f,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(uf,ef(t))}_fromTexture(t,e){t.mapping===cs||t.mapping===Zs?this._setSize(t.image.length===0?uf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ff(t,!1,!1),n=Math.log2(t)-Jg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ff(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===cs||t.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tx(),this._integrationMaterial=ex());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Uf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Kg)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Df*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=nx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function ff(i,t,e){return new uo(i,{minFilter:Ti,generateMipmaps:t,type:$n,colorSpace:Tr,depthBuffer:e})}function fo(i,t,e){return new oi({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:Sn,blending:os,depthTest:!1,depthWrite:!1})}function tx(){return fo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Df}u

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
	`)}function ex(){return fo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uf}},`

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
	`)}function nx(){return fo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$g}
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
	`)}function df(){return fo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pf(){return fo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ix(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Na||p===Da)if(t.has(d)){let f=t.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let _=new uo(f.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",l),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===Na||p===Da,_=p===cs||p===Zs;if(f||_){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ml(i)),m=f?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return f&&x&&x.height>0||_&&x&&c(x)?(n===null&&(n=new Ml(i)),m=f?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,p){return p===Na?d.mapping=cs:p===Da&&(d.mapping=Zs),d}function c(d){let p=0,f=6;for(let _=0;_<f;_++)d[_]!==void 0&&p++;return p===f}function l(d){let p=d.target;p.removeEventListener("dispose",l);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function sx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Mr("WebGLRenderer: "+n+" extension not supported."),s}}}function rx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){c(f.target)}function c(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let _=r.get(f);_&&(t.remove(_),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(f,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(f){let _=f.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function h(f){let _=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let x=_!==null?_.array.length:m.array.length/3-1,y=m.count>=65535?Pr:Ir,M=new y(Math.ceil(x/3)*6,1),S=M.array;if(_!==null){let v=_.array;g=_.version;for(let E=0,I=0;E<x;E+=3){let w=v[E+0],P=v[E+1],F=v[E+2];S[I++]=w,S[I++]=P,S[I++]=P,S[I++]=F,S[I++]=F,S[I++]=w}}else{g=m.version;for(let v=0,E=0;v<x;v+=3){let I=v+0,w=v+1,P=v+2;S[E++]=I,S[E++]=w,S[E++]=w,S[E++]=P,S[E++]=P,S[E++]=I}}M.version=g;let b=r.get(f);b&&t.remove(b),r.set(f,M)}function d(f){let _=r.get(f);if(_){let m=f.index;m!==null&&_.version<m.version&&h(f)}else h(f);return r.get(f)}function p(){for(let f in s){let _=s[f].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:d,dispose:p}}function ox(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function l(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*o,p),e.update(d,n,p))}function u(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let _=0;for(let m=0;m<p;m++)_+=d[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function ax(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function lx(i,t,e){let n=new WeakMap,s=new ze;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let I=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;p===!0&&(y=1),f===!0&&(y=2),_===!0&&(y=3);let M=a.attributes.position.count*y,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*S*4*h),v=new Rr(b,M,S,h);v.type=Vn,v.needsUpdate=!0;let E=y*4;for(let w=0;w<h;w++){let P=m[w],F=g[w],V=x[w],N=M*S*4*w;for(let Y=0;Y<P.count;Y++){let et=Y*E;p===!0&&(s.fromBufferAttribute(P,Y),b[N+et+0]=s.x,b[N+et+1]=s.y,b[N+et+2]=s.z,b[N+et+3]=0),f===!0&&(s.fromBufferAttribute(F,Y),b[N+et+4]=s.x,b[N+et+5]=s.y,b[N+et+6]=s.z,b[N+et+7]=0),_===!0&&(s.fromBufferAttribute(V,Y),b[N+et+8]=s.x,b[N+et+9]=s.y,b[N+et+10]=s.z,b[N+et+11]=V.itemSize===4?s.w:1)}}d={count:h,texture:v,size:new Ct(M,S)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let f=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",f),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function cx(i,t,e,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,d=t.get(l,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var hx={[Fc]:"LINEAR_TONE_MAPPING",[Oc]:"REINHARD_TONE_MAPPING",[Bc]:"CINEON_TONE_MAPPING",[ls]:"ACES_FILMIC_TONE_MAPPING",[kc]:"AGX_TONE_MAPPING",[Hc]:"NEUTRAL_TONE_MAPPING",[zc]:"CUSTOM_TONE_MAPPING"};function ux(i,t,e,n,s,r){let o=new Nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new we;u.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new te([0,2,0,0,2,0],2));let h=new ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Nt(u,h),p=new Kr(-1,1,1,-1,0,1),f=null,_=null,m=!1,g,x=null,y=[],M=!1;this.setSize=function(S,b){o.setSize(S,b),a!==null&&a.setSize(S,b),c!==null&&c.setSize(S,b);for(let v=0;v<y.length;v++){let E=y[v];E.setSize&&E.setSize(S,b)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let b=o.width,v=o.height;y.length>0&&a===null&&(a=new Nn(b,v,{type:$n,depthBuffer:!1,stencilBuffer:!1}),c=new Nn(b,v,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&y.some(I=>I.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&l===null&&(l=new bi(b,v),r===!0&&(l.format=wi,l.type=hs)),o.dispose(),o.depthTexture=E?l:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let I=0;I<y.length;I++){let w=y[I];w.setSize&&w.setSize(b,v),E&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(l)}},this.begin=function(S,b){if(m||S.toneMapping===li&&y.length===0)return!1;if(x=b,b!==null){let v=b.width,E=b.height;(o.width!==v||o.height!==E)&&this.setSize(v,E)}return M===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=li,!0},this.hasRenderPass=function(){return M},this.end=function(S,b){S.toneMapping=g,m=!0;let v=o,E=a;for(let I=0;I<y.length;I++){let w=y[I];w.enabled!==!1&&(w.render(S,E,v,b),w.needsSwap!==!1&&(v=E,E=E===a?c:a))}if(f!==S.outputColorSpace||_!==S.toneMapping){f=S.outputColorSpace,_=S.toneMapping,h.defines={},_e.getTransfer(f)===Pe&&(h.defines.SRGB_TRANSFER="");let I=hx[_];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(x),S.render(d,p),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Ff=new vn,Of=new bi(1,1),Bf=new Ur(1),zf=new Rr,kf=new aa,Hf=new Dr,mf=[],gf=[],xf=new Float32Array(16),_f=new Float32Array(9),yf=new Float32Array(4);function Qs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=mf[s];if(r===void 0&&(r=new Float32Array(s),mf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sl(i,t){let e=gf[t];e===void 0&&(e=new Int32Array(t),gf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function gx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;yf.set(n),i.uniformMatrix2fv(this.addr,!1,yf),je(e,n)}}function xx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;_f.set(n),i.uniformMatrix3fv(this.addr,!1,_f),je(e,n)}}function _x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;xf.set(n),i.uniformMatrix4fv(this.addr,!1,xf),je(e,n)}}function yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function bx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function bl(i){return i.version===0&&(i.compareFunction=Kc,i.needsUpdate=!0),i}function Ax(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bl(Of):r=Ff,e.setTexture2D(t||r,s)}function Rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kf,s)}function Cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bl(Bf):r=Hf,e.setTextureCube(t||r,s)}function Ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zf,s)}function Px(i){switch(i){case 5126:return fx;case 35664:return dx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return xx;case 35676:return _x;case 5124:case 35670:return yx;case 35667:case 35671:return vx;case 35668:case 35672:return Mx;case 35669:case 35673:return Sx;case 5125:return bx;case 36294:return Ex;case 36295:return Tx;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Ix}}function Lx(i,t){i.uniform1fv(this.addr,t)}function Nx(i,t){let e=Qs(t,this.size,2);i.uniform2fv(this.addr,e)}function Dx(i,t){let e=Qs(t,this.size,3);i.uniform3fv(this.addr,e)}function Ux(i,t){let e=Qs(t,this.size,4);i.uniform4fv(this.addr,e)}function Fx(i,t){let e=Qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ox(i,t){let e=Qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bx(i,t){let e=Qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zx(i,t){i.uniform1iv(this.addr,t)}function kx(i,t){i.uniform2iv(this.addr,t)}function Hx(i,t){i.uniform3iv(this.addr,t)}function Gx(i,t){i.uniform4iv(this.addr,t)}function Vx(i,t){i.uniform1uiv(this.addr,t)}function Wx(i,t){i.uniform2uiv(this.addr,t)}function Xx(i,t){i.uniform3uiv(this.addr,t)}function qx(i,t){i.uniform4uiv(this.addr,t)}function Yx(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=bl(Of):o=Ff;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Zx(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||kf,r[o])}function Jx(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=bl(Bf):o=Hf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function $x(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||zf,r[o])}function Kx(i){switch(i){case 5126:return Lx;case 35664:return Nx;case 35665:return Dx;case 35666:return Ux;case 35674:return Fx;case 35675:return Ox;case 35676:return Bx;case 5124:case 35670:return zx;case 35667:case 35671:return kx;case 35668:case 35672:return Hx;case 35669:case 35673:return Gx;case 5125:return Vx;case 36294:return Wx;case 36295:return Xx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return $x}}var dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Px(e.type)}},ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kx(e.type)}},mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},uh=/(\w+)(\])?(\[|\.)?/g;function vf(i,t){i.seq.push(t),i.map[t.id]=t}function jx(i,t,e){let n=i.name,s=n.length;for(uh.lastIndex=0;;){let r=uh.exec(n),o=uh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){vf(e,l===void 0?new dh(a,i,t):new ph(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new mh(a),vf(e,h)),e=h}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);jx(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Mf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Qx=37297,t_=0;function e_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Sf=new ie;function n_(i){_e._getMatrix(Sf,_e.workingColorSpace,i);let t=`mat3( ${Sf.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case wr:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+e_(i.getShaderSource(t),a)}else return r}function i_(i,t){let e=n_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var s_={[Fc]:"Linear",[Oc]:"Reinhard",[Bc]:"Cineon",[ls]:"ACESFilmic",[kc]:"AgX",[Hc]:"Neutral",[zc]:"Custom"};function r_(i,t){let e=s_[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vl=new O;function o_(){_e.getLuminanceCoefficients(vl);let i=vl.x.toFixed(4),t=vl.y.toFixed(4),e=vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function l_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function c_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ho(i){return i!==""}function Ef(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(i){return i.replace(h_,u_)}function u_(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gh(e)}var f_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wf(i){return i.replace(f_,d_)}function d_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Af(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var p_={[to]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function m_(i){return p_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var g_={[Zs]:"ENVMAP_MODE_REFRACTION"};function x_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":g_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var __={[La]:"ENVMAP_BLENDING_MULTIPLY",[zu]:"ENVMAP_BLENDING_MIX",[ku]:"ENVMAP_BLENDING_ADD"};function y_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":__[i.combine]||"ENVMAP_BLENDING_NONE"}function v_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=m_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=x_(e),h=y_(e),d=a_(e),p=l_(r),f=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ho).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ho).join(`
`),m.length>0&&(m+=`
`)):(_=[Af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),m=[Af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?ue.tonemapping_pars_fragment:"",e.toneMapping!==li?r_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,i_("linearToOutputTexel",e.outputColorSpace),o_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ho).join(`
`)),o=gh(o),o=Ef(o,e),o=Tf(o,e),a=gh(a),a=Ef(a,e),a=Tf(a,e),o=wf(o),a=wf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+_+o,y=g+m+a,M=Mf(s,s.VERTEX_SHADER,x),S=Mf(s,s.FRAGMENT_SHADER,y);s.attachShader(f,M),s.attachShader(f,S),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function b(w){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(f)||"",F=s.getShaderInfoLog(M)||"",V=s.getShaderInfoLog(S)||"",N=P.trim(),Y=F.trim(),et=V.trim(),D=!0,X=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,M,S);else{let z=bf(s,M,"vertex"),H=bf(s,S,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+N+`
`+z+`
`+H)}else N!==""?jt("WebGLProgram: Program Info Log:",N):(Y===""||et==="")&&(X=!1);X&&(w.diagnostics={runnable:D,programLog:N,vertexShader:{log:Y,prefix:_},fragmentShader:{log:et,prefix:m}})}s.deleteShader(M),s.deleteShader(S),v=new Ks(s,f),E=c_(s,f)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(f,Qx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=t_++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=S,this}var M_=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _h(t),e.set(t,n)),n}},_h=class{constructor(t){this.id=M_++,this.code=t,this.usedTimes=0}};function S_(i){return i===qi||i===oo||i===ao}function b_(i,t,e,n,s,r){let o=new Os,a=new xh,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function f(v,E,I,w,P,F){let V=w.fog,N=P.geometry,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,et=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,D=t.get(v.envMap||Y,et),X=d[v.type],z=n.precision;v.precision!==null&&(z=n.getMaxPrecision(v.precision),z!==v.precision&&jt("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let H=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Z=H!==void 0?H.length:0,at=0;N.morphAttributes.position!==void 0&&(at=1),N.morphAttributes.normal!==void 0&&(at=2),N.morphAttributes.color!==void 0&&(at=3);let mt,B,J,lt;if(X){let A=hi[X];mt=A.vertexShader,B=A.fragmentShader}else{mt=v.vertexShader,B=v.fragmentShader;let A=a.getVertexShaderStage(v),L=a.getFragmentShaderStage(v);a.update(v,A,L),J=A.id,lt=L.id}let st=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),zt=P.isInstancedMesh===!0,se=P.isBatchedMesh===!0,Bt=!!v.map,$t=!!v.matcap,Kt=!!D,ct=Kt&&D.isPMREMTexture===!0,vt=!!v.aoMap,gt=!!v.lightMap,Dt=!!v.bumpMap&&v.wireframe===!1,Et=!!v.normalMap,Qt=!!v.displacementMap,Wt=!!v.emissiveMap,le=!!v.metalnessMap,fe=!!v.roughnessMap,pe=v.anisotropy>0,W=v.clearcoat>0,Ge=v.diffuseRoughness>0,ce=v.dispersion>0,Ae=v.retroreflectivity>0,Mt=v.iridescence>0,Oe=v.sheen>0,Xt=v.transmission>0,ee=pe&&!!v.anisotropyMap,U=W&&!!v.clearcoatMap,T=W&&!!v.clearcoatNormalMap,Q=W&&!!v.clearcoatRoughnessMap,xt=Ge&&!!v.diffuseRoughnessMap,ft=Mt&&!!v.iridescenceMap,wt=Mt&&!!v.iridescenceThicknessMap,It=Oe&&!!v.sheenColorMap,ot=Oe&&!!v.sheenRoughnessMap,ht=!!v.specularMap,At=!!v.specularColorMap,k=!!v.specularIntensityMap,ut=Xt&&!!v.transmissionMap,rt=Xt&&!!v.thicknessMap,Rt=!!v.gradientMap,yt=!!v.alphaMap,Tt=v.alphaTest>0,Yt=!!v.alphaHash,oe=!!v.extensions,_t=li;v.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(_t=i.toneMapping);let Jt=ct?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,C={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:mt,fragmentShader:B,defines:v.defines,customVertexShaderID:J,customFragmentShaderID:lt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:se,batchingColor:se&&P._colorsTexture!==null,instancing:zt,instancingColor:zt&&P.instanceColor!==null,instancingMorph:zt&&P.morphTexture!==null,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Bt,matcap:$t,envMap:Kt,envMapMode:Kt&&D.mapping,envMapPMREM:ct,envMapMaxLod:ct?Jt.length-1:null,envMapSize:ct?Jt[0].width:null,aoMap:vt,lightMap:gt,bumpMap:Dt,normalMap:Et,displacementMap:Qt,emissiveMap:Wt,normalMapObjectSpace:Et&&v.normalMapType===Vu,normalMapTangentSpace:Et&&v.normalMapType===lo,packedNormalMap:Et&&v.normalMapType===lo&&S_(v.normalMap.format),metalnessMap:le,roughnessMap:fe,anisotropy:pe,anisotropyMap:ee,clearcoat:W,clearcoatMap:U,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:Ge,diffuseRoughnessMap:xt,dispersion:ce,retroreflection:Ae,iridescence:Mt,iridescenceMap:ft,iridescenceThicknessMap:wt,sheen:Oe,sheenColorMap:It,sheenRoughnessMap:ot,specularMap:ht,specularColorMap:At,specularIntensityMap:k,transmission:Xt,transmissionMap:ut,thicknessMap:rt,gradientMap:Rt,opaque:v.transparent===!1&&v.blending===Ys&&v.alphaToCoverage===!1,alphaMap:yt,alphaTest:Tt,alphaHash:Yt,combine:v.combine,mapUv:Bt&&p(v.map.channel),aoMapUv:vt&&p(v.aoMap.channel),lightMapUv:gt&&p(v.lightMap.channel),bumpMapUv:Dt&&p(v.bumpMap.channel),normalMapUv:Et&&p(v.normalMap.channel),displacementMapUv:Qt&&p(v.displacementMap.channel),emissiveMapUv:Wt&&p(v.emissiveMap.channel),metalnessMapUv:le&&p(v.metalnessMap.channel),roughnessMapUv:fe&&p(v.roughnessMap.channel),anisotropyMapUv:ee&&p(v.anisotropyMap.channel),clearcoatMapUv:U&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xt&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:It&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ot&&p(v.sheenRoughnessMap.channel),specularMapUv:ht&&p(v.specularMap.channel),specularColorMapUv:At&&p(v.specularColorMap.channel),specularIntensityMapUv:k&&p(v.specularIntensityMap.channel),transmissionMapUv:ut&&p(v.transmissionMap.channel),thicknessMapUv:rt&&p(v.thicknessMap.channel),alphaMapUv:yt&&p(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Et||pe),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(Bt||yt),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&Et===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:at,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:F.filter(A=>A.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:Bt&&v.map.isVideoTexture===!0&&_e.getTransfer(v.map.colorSpace)===Pe,decodeVideoTextureEmissive:Wt&&v.emissiveMap.isVideoTexture===!0&&_e.getTransfer(v.emissiveMap.colorSpace)===Pe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===$e,flipSided:v.side===Sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:oe&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&v.extensions.multiDraw===!0||se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return C.vertexUv1s=c.has(1),C.vertexUv2s=c.has(2),C.vertexUv3s=c.has(3),c.clear(),C}function _(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)E.push(I),E.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(m(E,v),g(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function m(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function g(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){let E=d[v.type],I;if(E){let w=hi[E];I=lf.clone(w.uniforms)}else I=v.uniforms;return I}function y(v,E){let I=u.get(E);return I!==void 0?++I.usedTimes:(I=new v_(i,E,v,s),l.push(I),u.set(E,I)),I}function M(v){if(--v.usedTimes===0){let E=l.indexOf(v);l[E]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function S(v){a.remove(v)}function b(){a.dispose()}return{getParameters:f,getProgramCacheKey:_,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:S,programs:l,dispose:b}}function E_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function T_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Rf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,f,_,m,g){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:p,material:f,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},i[t]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=f,x.materialVariant=o(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=m,x.group=g),t++,x}function c(d,p,f,_,m,g,x){x.reversedDepth===!0&&(m=-m);let y=a(d,p,f,_,m,g);f.transmission>0?n.push(y):f.transparent===!0?s.push(y):e.push(y)}function l(d,p,f,_,m,g){let x=a(d,p,f,_,m,g);f.transmission>0?n.unshift(x):f.transparent===!0?s.unshift(x):e.unshift(x)}function u(d,p){e.length>1&&e.sort(d||T_),n.length>1&&n.sort(p||Rf),s.length>1&&s.sort(p||Rf)}function h(){for(let d=t,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function w_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Cf,i.set(n,[o])):s>=r.length?(o=new Cf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function A_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new qt};break;case"SpotLight":e={position:new O,direction:new O,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function R_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var C_=0;function I_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function P_(i){let t=new A_,e=R_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new de,o=new de;function a(l){let u=0,h=0,d=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let p=0,f=0,_=0,m=0,g=0,x=0,y=0,M=0,S=0,b=0,v=0,E=0,I=0,w=0;l.sort(I_);for(let F=0,V=l.length;F<V;F++){let N=l[F],Y=N.color,et=N.intensity,D=N.distance,X=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===qi?X=N.shadow.map.texture:X=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=Y.r*et,h+=Y.g*et,d+=Y.b*et;else if(N.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(N.sh.coefficients[z],et);w++}else if(N.isSunLight){let z=t.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,Z=e.get(N);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[f]=Z,n.sunShadowMap[f]=X;let at=H.getViewportCount();for(let mt=0;mt<at;mt++)n.sunShadowMatrix[_+mt]=H.getMatrix(mt),n.sunShadowCascade[_+mt]=H._cascadeData[mt];_+=at,f++}n.sun[p]=z,p++}else if(N.isDirectionalLight){let z=t.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,Z=e.get(N);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=N.shadow.matrix,S++}n.directional[m]=z,m++}else if(N.isSpotLight){let z=t.get(N);z.position.setFromMatrixPosition(N.matrixWorld),z.color.copy(Y).multiplyScalar(et),z.distance=D,z.coneCos=Math.cos(N.angle),z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),z.decay=N.decay,n.spot[x]=z;let H=N.shadow;if(N.map&&(n.spotLightMap[E]=N.map,E++,H.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[x]=H.matrix,N.castShadow){let Z=e.get(N);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=X,v++}x++}else if(N.isRectAreaLight){let z=t.get(N);z.color.copy(Y).multiplyScalar(et),z.halfWidth.set(N.width*.5,0,0),z.halfHeight.set(0,N.height*.5,0),n.rectArea[y]=z,y++}else if(N.isPointLight){let z=t.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),z.distance=N.distance,z.decay=N.decay,N.castShadow){let H=N.shadow,Z=e.get(N);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,Z.shadowCameraNear=H.camera.near,Z.shadowCameraFar=H.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=N.shadow.matrix,b++}n.point[g]=z,g++}else if(N.isHemisphereLight){let z=t.get(N);z.skyColor.copy(N.color).multiplyScalar(et),z.groundColor.copy(N.groundColor).multiplyScalar(et),n.hemi[M]=z,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let P=n.hash;(P.sunLength!==p||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==y||P.hemiLength!==M||P.numSunShadows!==f||P.numDirectionalShadows!==S||P.numPointShadows!==b||P.numSpotShadows!==v||P.numSpotMaps!==E||P.numLightProbes!==w)&&(n.sun.length=p,n.directional.length=m,n.spot.length=x,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=w,P.sunLength=p,P.directionalLength=m,P.pointLength=g,P.spotLength=x,P.rectAreaLength=y,P.hemiLength=M,P.numSunShadows=f,P.numDirectionalShadows=S,P.numPointShadows=b,P.numSpotShadows=v,P.numSpotMaps=E,P.numLightProbes=w,n.version=C_++)}function c(l,u){let h=0,d=0,p=0,f=0,_=0,m=0,g=u.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){let M=l[x];if(M.isSunLight){let S=n.sun[h];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(M.isSpotLight){let S=n.spot[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function If(i){let t=new P_(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function c(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function L_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new If(i),t.set(s,[a])):r>=o.length?(a=new If(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var N_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D_=`uniform sampler2D shadow_pass;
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
}`,U_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],F_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Pf=new de,co=new O,fh=new O;function O_(i,t,e){let n=new ki,s=new Ct,r=new Ct,o=new ze,a=new ga,c=new xa,l={},u=e.maxTextureSize,h={[ai]:Sn,[Sn]:ai,[$e]:$e},d=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:N_,fragmentShader:D_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new we;f.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Nt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=to;let g=this.type;this.render=function(b,v,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Pa&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=to);let I=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(os),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let V=g!==this.type;V&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(Y=>Y.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,Y=b.length;N<Y;N++){let et=b[N],D=et.shadow;if(D===void 0){jt("WebGLShadowMap:",et,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let X=D.getFrameExtents();s.multiply(X),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,D.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=z,D.map===null||V===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===qs){if(et.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Nn(s.x,s.y,{format:qi,type:$n,minFilter:yn,magFilter:yn,generateMipmaps:!1}),D.map.texture.name=et.name+".shadowMap",D.map.depthTexture=new bi(s.x,s.y,Vn),D.map.depthTexture.name=et.name+".shadowMapDepth",D.map.depthTexture.format=Mi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=nn,D.map.depthTexture.magFilter=nn}else et.isPointLight?(D.map=new uo(s.x),D.map.depthTexture=new Ur(s.x,Jn)):(D.map=new Nn(s.x,s.y),D.map.depthTexture=new bi(s.x,s.y,Jn)),D.map.depthTexture.name=et.name+".shadowMap",D.map.depthTexture.format=Mi,this.type===to?(D.map.depthTexture.compareFunction=z?$c:Jc,D.map.depthTexture.minFilter=yn,D.map.depthTexture.magFilter=yn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=nn,D.map.depthTexture.magFilter=nn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let H=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();et.isPointLight!==!0&&D.updateMatrices(et,E);let Z=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:E.layers;for(let at=0;at<H;at++){let mt=D.getCamera(at);if(et.isPointLight){let B=D.camera,J=D.matrix,lt=et.distance||B.far;lt!==B.far&&(B.far=lt,B.updateProjectionMatrix()),co.setFromMatrixPosition(et.matrixWorld),B.position.copy(co),fh.copy(B.position),fh.add(U_[at]),B.up.copy(F_[at]),B.lookAt(fh),B.updateMatrixWorld(),J.makeTranslation(-co.x,-co.y,-co.z),Pf.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Pf,B.coordinateSystem,B.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,at),i.clear();else{at===0&&(i.setRenderTarget(D.map),i.clear());let B=D.getViewport(at);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),F.viewport(o)}n=D.getFrustum(at),M(v,E,mt,et,Z,this.type)}D.isPointLightShadow!==!0&&this.type===qs&&x(D,E),D.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,w,P)};function x(b,v){let E=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Nn(s.x,s.y,{format:qi,type:$n}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,E,d,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,E,p,_,null)}function y(b,v,E,I){let w=null,P=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)w=P;else if(w=E.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=w.uuid,V=v.uuid,N=l[F];N===void 0&&(N={},l[F]=N);let Y=N[V];Y===void 0&&(Y=w.clone(),N[V]=Y,v.addEventListener("dispose",S)),w=Y}if(w.visible=v.visible,w.wireframe=v.wireframe,I===qs?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:h[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let F=i.properties.get(w);F.light=E}return w}function M(b,v,E,I,w,P){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===qs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let N=t.update(b),Y=b.material;if(Array.isArray(Y)){let et=N.groups;for(let D=0,X=et.length;D<X;D++){let z=et[D],H=Y[z.materialIndex];if(H&&H.visible){let Z=y(b,H,I,P);b.onBeforeShadow(i,b,v,E,N,Z,z),i.renderBufferDirect(E,null,N,Z,b,z),b.onAfterShadow(i,b,v,E,N,Z,z)}}}else if(Y.visible){let et=y(b,Y,I,P);b.onBeforeShadow(i,b,v,E,N,et,null),i.renderBufferDirect(E,null,N,et,b,null),b.onAfterShadow(i,b,v,E,N,et,null)}}let V=b.children;for(let N=0,Y=V.length;N<Y;N++)M(V[N],v,E,I,w,P)}function S(b){b.target.removeEventListener("dispose",S);for(let E in l){let I=l[E],w=b.target.uuid;w in I&&(I[w].dispose(),delete I[w])}}}function B_(i,t){function e(){let k=!1,ut=new ze,rt=null,Rt=new ze(0,0,0,0);return{setMask:function(yt){rt!==yt&&!k&&(i.colorMask(yt,yt,yt,yt),rt=yt)},setLocked:function(yt){k=yt},setClear:function(yt,Tt,Yt,oe,_t){_t===!0&&(yt*=oe,Tt*=oe,Yt*=oe),ut.set(yt,Tt,Yt,oe),Rt.equals(ut)===!1&&(i.clearColor(yt,Tt,Yt,oe),Rt.copy(ut))},reset:function(){k=!1,rt=null,Rt.set(-1,0,0,0)}}}function n(){let k=!1,ut=!1,rt=null,Rt=null,yt=null;return{setReversed:function(Tt){if(ut!==Tt){let Yt=t.get("EXT_clip_control");Tt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),ut=Tt;let oe=yt;yt=null,this.setClear(oe)}},getReversed:function(){return ut},setTest:function(Tt){Tt?pt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(Tt){rt!==Tt&&!k&&(i.depthMask(Tt),rt=Tt)},setFunc:function(Tt){if(ut&&(Tt=tf[Tt]),Rt!==Tt){switch(Tt){case Zo:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case $o:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case Ko:i.depthFunc(i.EQUAL);break;case jo:i.depthFunc(i.GEQUAL);break;case Qo:i.depthFunc(i.GREATER);break;case ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=Tt}},setLocked:function(Tt){k=Tt},setClear:function(Tt){yt!==Tt&&(yt=Tt,ut&&(Tt=1-Tt),i.clearDepth(Tt))},reset:function(){k=!1,rt=null,Rt=null,yt=null,ut=!1}}}function s(){let k=!1,ut=null,rt=null,Rt=null,yt=null,Tt=null,Yt=null,oe=null,_t=null;return{setTest:function(Jt){k||(Jt?pt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Jt){ut!==Jt&&!k&&(i.stencilMask(Jt),ut=Jt)},setFunc:function(Jt,C,A){(rt!==Jt||Rt!==C||yt!==A)&&(i.stencilFunc(Jt,C,A),rt=Jt,Rt=C,yt=A)},setOp:function(Jt,C,A){(Tt!==Jt||Yt!==C||oe!==A)&&(i.stencilOp(Jt,C,A),Tt=Jt,Yt=C,oe=A)},setLocked:function(Jt){k=Jt},setClear:function(Jt){_t!==Jt&&(i.clearStencil(Jt),_t=Jt)},reset:function(){k=!1,ut=null,rt=null,Rt=null,yt=null,Tt=null,Yt=null,oe=null,_t=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,u={},h={},d={},p=new WeakMap,f=[],_=null,m=!1,g=null,x=null,y=null,M=null,S=null,b=null,v=null,E=new qt(0,0,0),I=0,w=!1,P=null,F=null,V=null,N=null,Y=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,X=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),D=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),D=X>=2);let H=null,Z={},at=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),B=new ze().fromArray(at),J=new ze().fromArray(mt);function lt(k,ut,rt,Rt){let yt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(k,Tt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<rt;Yt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(ut+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return Tt}let st={};st[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(Ns),Dt(!1),Et(Ic),pt(i.CULL_FACE),vt(os);function pt(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function zt(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function se(k,ut){return d[k]!==ut?(i.bindFramebuffer(k,ut),d[k]=ut,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ut),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Bt(k,ut){let rt=f,Rt=!1;if(k){rt=p.get(ut),rt===void 0&&(rt=[],p.set(ut,rt));let yt=k.textures;if(rt.length!==yt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Yt=yt.length;Tt<Yt;Tt++)rt[Tt]=i.COLOR_ATTACHMENT0+Tt;rt.length=yt.length,Rt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(rt)}function $t(k){return _!==k?(i.useProgram(k),_=k,!0):!1}let Kt={[as]:i.FUNC_ADD,[Su]:i.FUNC_SUBTRACT,[bu]:i.FUNC_REVERSE_SUBTRACT};Kt[Eu]=i.MIN,Kt[Tu]=i.MAX;let ct={[wu]:i.ZERO,[Au]:i.ONE,[Ru]:i.SRC_COLOR,[Dc]:i.SRC_ALPHA,[Du]:i.SRC_ALPHA_SATURATE,[Lu]:i.DST_COLOR,[Iu]:i.DST_ALPHA,[Cu]:i.ONE_MINUS_SRC_COLOR,[Uc]:i.ONE_MINUS_SRC_ALPHA,[Nu]:i.ONE_MINUS_DST_COLOR,[Pu]:i.ONE_MINUS_DST_ALPHA,[Uu]:i.CONSTANT_COLOR,[Fu]:i.ONE_MINUS_CONSTANT_COLOR,[Ou]:i.CONSTANT_ALPHA,[Bu]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(k,ut,rt,Rt,yt,Tt,Yt,oe,_t,Jt){if(k===os){m===!0&&(zt(i.BLEND),m=!1);return}if(m===!1&&(pt(i.BLEND),m=!0),k!==Mu){if(k!==g||Jt!==w){if((x!==as||S!==as)&&(i.blendEquation(i.FUNC_ADD),x=as,S=as),Jt)switch(k){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pc:i.blendFunc(i.ONE,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ne("WebGLState: Invalid blending: ",k);break}else switch(k){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lc:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",k);break}y=null,M=null,b=null,v=null,E.set(0,0,0),I=0,g=k,w=Jt}return}yt=yt||ut,Tt=Tt||rt,Yt=Yt||Rt,(ut!==x||yt!==S)&&(i.blendEquationSeparate(Kt[ut],Kt[yt]),x=ut,S=yt),(rt!==y||Rt!==M||Tt!==b||Yt!==v)&&(i.blendFuncSeparate(ct[rt],ct[Rt],ct[Tt],ct[Yt]),y=rt,M=Rt,b=Tt,v=Yt),(oe.equals(E)===!1||_t!==I)&&(i.blendColor(oe.r,oe.g,oe.b,_t),E.copy(oe),I=_t),g=k,w=!1}function gt(k,ut){k.side===$e?zt(i.CULL_FACE):pt(i.CULL_FACE);let rt=k.side===Sn;ut&&(rt=!rt),Dt(rt),k.blending===Ys&&k.transparent===!1?vt(os):vt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Rt=k.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Wt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(k){P!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),P=k)}function Et(k){k!==yu?(pt(i.CULL_FACE),k!==F&&(k===Ic?i.cullFace(i.BACK):k===vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),F=k}function Qt(k){k!==V&&(D&&i.lineWidth(k),V=k)}function Wt(k,ut,rt){k?(pt(i.POLYGON_OFFSET_FILL),(N!==ut||Y!==rt)&&(N=ut,Y=rt,o.getReversed()&&(ut=-ut,rt=-rt),i.polygonOffset(ut,rt))):zt(i.POLYGON_OFFSET_FILL)}function le(k){k?pt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function fe(k){k===void 0&&(k=i.TEXTURE0+et-1),H!==k&&(i.activeTexture(k),H=k)}function pe(k,ut,rt){rt===void 0&&(H===null?rt=i.TEXTURE0+et-1:rt=H);let Rt=Z[rt];Rt===void 0&&(Rt={type:void 0,texture:void 0},Z[rt]=Rt),(Rt.type!==k||Rt.texture!==ut)&&(H!==rt&&(i.activeTexture(rt),H=rt),i.bindTexture(k,ut||st[k]),Rt.type=k,Rt.texture=ut)}function W(){let k=Z[H];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Ge(){try{i.compressedTexImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function ce(){try{i.compressedTexImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function ee(){try{i.texStorage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function U(){try{i.texStorage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function T(){try{i.texImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function Q(){try{i.texImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function xt(k){return h[k]!==void 0?h[k]:i.getParameter(k)}function ft(k,ut){h[k]!==ut&&(i.pixelStorei(k,ut),h[k]=ut)}function wt(k){B.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),B.copy(k))}function It(k){J.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),J.copy(k))}function ot(k,ut){let rt=l.get(ut);rt===void 0&&(rt=new WeakMap,l.set(ut,rt));let Rt=rt.get(k);Rt===void 0&&(Rt=i.getUniformBlockIndex(ut,k.name),i.uniformBlockBinding(ut,Rt,Rt),rt.set(k,Rt))}function ht(k,ut,rt){let yt=l.get(ut).get(k);c[yt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,rt),c[yt]=rt)}function At(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},H=null,Z={},d={},c={},p=new WeakMap,f=[],_=null,m=!1,g=null,x=null,y=null,M=null,S=null,b=null,v=null,E=new qt(0,0,0),I=0,w=!1,P=null,F=null,V=null,N=null,Y=null,B.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:zt,bindFramebuffer:se,drawBuffers:Bt,useProgram:$t,setBlending:vt,setMaterial:gt,setFlipSided:Dt,setCullFace:Et,setLineWidth:Qt,setPolygonOffset:Wt,setScissorTest:le,activeTexture:fe,bindTexture:pe,unbindTexture:W,compressedTexImage2D:Ge,compressedTexImage3D:ce,texImage2D:T,texImage3D:Q,pixelStorei:ft,getParameter:xt,updateUBOMapping:ot,uniformBlockBinding:ht,texStorage2D:ee,texStorage3D:U,texSubImage2D:Ae,texSubImage3D:Mt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Xt,scissor:wt,viewport:It,reset:At}}function z_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ct,u=new WeakMap,h=new Set,d,p=new WeakMap,f=new Set,_=new FinalizationRegistry(U=>f.delete(U)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,T){return m?new OffscreenCanvas(U,T):Ar("canvas")}function x(U,T,Q){let xt=1,ft=ee(U);if((ft.width>Q||ft.height>Q)&&(xt=Q/Math.max(ft.width,ft.height)),xt<1)if(typeof HTMLImageElement!="undefined"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&U instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&U instanceof ImageBitmap||typeof VideoFrame!="undefined"&&U instanceof VideoFrame){let wt=Math.floor(xt*ft.width),It=Math.floor(xt*ft.height);d===void 0&&(d=g(wt,It));let ot=T?g(wt,It):d;return ot.width=wt,ot.height=It,ot.getContext("2d").drawImage(U,0,0,wt,It),jt("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+wt+"x"+It+")."),ot}else return"data"in U&&jt("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),U;return U}function y(U){return U.generateMipmaps}function M(U){i.generateMipmap(U)}function S(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(U,T,Q,xt,ft,wt=!1){if(U!==null){if(i[U]!==void 0)return i[U];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let It;xt&&(It=t.get("EXT_texture_norm16"),It||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=T;if(T===i.RED&&(Q===i.FLOAT&&(ot=i.R32F),Q===i.HALF_FLOAT&&(ot=i.R16F),Q===i.UNSIGNED_BYTE&&(ot=i.R8),Q===i.UNSIGNED_SHORT&&It&&(ot=It.R16_EXT),Q===i.SHORT&&It&&(ot=It.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ot=i.R8UI),Q===i.UNSIGNED_SHORT&&(ot=i.R16UI),Q===i.UNSIGNED_INT&&(ot=i.R32UI),Q===i.BYTE&&(ot=i.R8I),Q===i.SHORT&&(ot=i.R16I),Q===i.INT&&(ot=i.R32I)),T===i.RG&&(Q===i.FLOAT&&(ot=i.RG32F),Q===i.HALF_FLOAT&&(ot=i.RG16F),Q===i.UNSIGNED_BYTE&&(ot=i.RG8),Q===i.UNSIGNED_SHORT&&It&&(ot=It.RG16_EXT),Q===i.SHORT&&It&&(ot=It.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ot=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ot=i.RG16UI),Q===i.UNSIGNED_INT&&(ot=i.RG32UI),Q===i.BYTE&&(ot=i.RG8I),Q===i.SHORT&&(ot=i.RG16I),Q===i.INT&&(ot=i.RG32I)),T===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),Q===i.UNSIGNED_INT&&(ot=i.RGB32UI),Q===i.BYTE&&(ot=i.RGB8I),Q===i.SHORT&&(ot=i.RGB16I),Q===i.INT&&(ot=i.RGB32I)),T===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ot=i.RGBA32UI),Q===i.BYTE&&(ot=i.RGBA8I),Q===i.SHORT&&(ot=i.RGBA16I),Q===i.INT&&(ot=i.RGBA32I)),T===i.RGB&&(Q===i.UNSIGNED_SHORT&&It&&(ot=It.RGB16_EXT),Q===i.SHORT&&It&&(ot=It.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),T===i.RGBA){let ht=wt?wr:_e.getTransfer(ft);Q===i.FLOAT&&(ot=i.RGBA32F),Q===i.HALF_FLOAT&&(ot=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ot=ht===Pe?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&It&&(ot=It.RGBA16_EXT),Q===i.SHORT&&It&&(ot=It.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(U,T){let Q;return U?T===null||T===Jn||T===hs?Q=i.DEPTH24_STENCIL8:T===Vn?Q=i.DEPTH32F_STENCIL8:T===Js&&(Q=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Jn||T===hs?Q=i.DEPTH_COMPONENT24:T===Vn?Q=i.DEPTH_COMPONENT32F:T===Js&&(Q=i.DEPTH_COMPONENT16),Q}function E(U,T){return y(U)===!0||U.isFramebufferTexture&&U.minFilter!==nn&&U.minFilter!==yn?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function I(U){let T=new WeakRef(U);n.get(U).__ref=T,f.add(T),_.register(U,T,T)}function w(U){let T=n.get(U).__ref;T!==void 0&&(f.delete(T),_.unregister(T))}function P(U){V(U.target)}function F(U){N(U.target)}function V(U){U.removeEventListener("dispose",P),w(U),et(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&h.delete(U)}function N(U){U.removeEventListener("dispose",F),w(U),X(U)}function Y(){for(let U of f){let T=U.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):V(T))}f.clear(),h.clear()}function et(U){let T=n.get(U);if(T.__webglInit===void 0)return;let Q=U.source,xt=p.get(Q);if(xt){let ft=xt[T.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&D(U),Object.keys(xt).length===0&&p.delete(Q)}n.remove(U)}function D(U){let T=n.get(U);i.deleteTexture(T.__webglTexture);let Q=U.source,xt=p.get(Q);delete xt[T.__cacheKey],o.memory.textures--}function X(U){let T=n.get(U);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Q=U.depthTexture;if(Q&&Q.renderTarget===U&&V(Q),U.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(T.__webglFramebuffer[ft]))for(let wt=0;wt<T.__webglFramebuffer[ft].length;wt++)i.deleteFramebuffer(T.__webglFramebuffer[ft][wt]);else i.deleteFramebuffer(T.__webglFramebuffer[ft]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ft])}else{if(Array.isArray(T.__webglFramebuffer))for(let ft=0;ft<T.__webglFramebuffer.length;ft++)i.deleteFramebuffer(T.__webglFramebuffer[ft]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ft=0;ft<T.__webglColorRenderbuffer.length;ft++)T.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ft]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let xt=U.textures;for(let ft=0,wt=xt.length;ft<wt;ft++){let It=n.get(xt[ft]);It.__webglTexture&&(i.deleteTexture(It.__webglTexture),o.memory.textures--),n.remove(xt[ft])}n.remove(U)}let z=0;function H(){z=0}function Z(){return z}function at(U){z=U}function mt(){let U=z;return U>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,U}function B(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.mipmapsAutoUpdate),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function J(U,T){let Q=n.get(U);if(U.isVideoTexture&&Oe(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Q.__version!==U.version){let xt=U.image;if(xt===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(Q,U,T);return}}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+T)}function lt(U,T){let Q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){gt(Q,U,T);return}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+T)}function st(U,T){let Q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){gt(Q,U,T);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+T)}function pt(U,T){let Q=n.get(U);if(U.version>0&&Q.__version!==U.version){Dt(Q,U,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+T)}let zt={[ea]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[na]:i.MIRRORED_REPEAT},se={[nn]:i.NEAREST,[Hu]:i.NEAREST_MIPMAP_NEAREST,[eo]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Ua]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},Bt={[Xu]:i.NEVER,[Kc]:i.ALWAYS,[qu]:i.LESS,[Jc]:i.LEQUAL,[Yu]:i.EQUAL,[$c]:i.GEQUAL,[Zu]:i.GREATER,[Ju]:i.NOTEQUAL};function $t(U,T){if(T.type===Vn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===yn||T.magFilter===Ua||T.magFilter===eo||T.magFilter===Ti||T.minFilter===yn||T.minFilter===Ua||T.minFilter===eo||T.minFilter===Ti)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,zt[T.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,zt[T.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,zt[T.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,se[T.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,se[T.minFilter]),T.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,Bt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===nn||T.minFilter!==eo&&T.minFilter!==Ti||T.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Kt(U,T){let Q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",P),I(T));let xt=T.source,ft=p.get(xt);ft===void 0&&(ft={},p.set(xt,ft));let wt=B(T);if(wt!==U.__cacheKey){ft[wt]===void 0&&(ft[wt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ft[wt].usedTimes++;let It=ft[U.__cacheKey];It!==void 0&&(ft[U.__cacheKey].usedTimes--,It.usedTimes===0&&D(T)),U.__cacheKey=wt,U.__webglTexture=ft[wt].texture}return Q}function ct(U,T,Q){return Math.floor(Math.floor(U/Q)/T)}function vt(U,T,Q,xt){let wt=U.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Q,xt,T.data);else{wt.sort((k,ut)=>k.start-ut.start);let It=0;for(let k=1;k<wt.length;k++){let ut=wt[It],rt=wt[k],Rt=ut.start+ut.count,yt=ct(rt.start,T.width,4),Tt=ct(ut.start,T.width,4);rt.start<=Rt+1&&yt===Tt&&ct(rt.start+rt.count-1,T.width,4)===yt?ut.count=Math.max(ut.count,rt.start+rt.count-ut.start):(++It,wt[It]=rt)}wt.length=It+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),At=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let k=0,ut=wt.length;k<ut;k++){let rt=wt[k],Rt=Math.floor(rt.start/4),yt=Math.ceil(rt.count/4),Tt=Rt%T.width,Yt=Math.floor(Rt/T.width),oe=yt,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(i.TEXTURE_2D,0,Tt,Yt,oe,_t,Q,xt,T.data)}U.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function gt(U,T,Q){let xt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(xt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(xt=i.TEXTURE_3D);let ft=Kt(U,T),wt=T.source;e.bindTexture(xt,U.__webglTexture,i.TEXTURE0+Q);let It=n.get(wt);if(wt.version!==It.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap!="undefined"&&T.image instanceof ImageBitmap)===!1){let _t=_e.getPrimaries(_e.workingColorSpace),Jt=T.colorSpace===Ai?null:_e.getPrimaries(T.colorSpace),C=T.colorSpace===Ai||_t===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,C)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ht=x(T.image,!1,s.maxTextureSize);ht=Xt(T,ht);let At=r.convert(T.format,T.colorSpace),k=r.convert(T.type),ut=b(T.internalFormat,At,k,T.normalized,T.colorSpace,T.isVideoTexture);$t(xt,T);let rt,Rt=T.mipmaps,yt=T.isVideoTexture!==!0,Tt=It.__version===void 0||ft===!0,Yt=wt.dataReady,oe=E(T,ht);if(T.isDepthTexture)ut=v(T.format===wi,T.type),Tt&&(yt?e.texStorage2D(i.TEXTURE_2D,1,ut,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,ut,ht.width,ht.height,0,At,k,null));else if(T.isDataTexture)if(Rt.length>0){yt&&Tt&&e.texStorage2D(i.TEXTURE_2D,oe,ut,Rt[0].width,Rt[0].height);for(let _t=0,Jt=Rt.length;_t<Jt;_t++)rt=Rt[_t],yt?Yt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,rt.width,rt.height,At,k,rt.data):e.texImage2D(i.TEXTURE_2D,_t,ut,rt.width,rt.height,0,At,k,rt.data);T.generateMipmaps=!1}else yt?(Tt&&e.texStorage2D(i.TEXTURE_2D,oe,ut,ht.width,ht.height),Yt&&vt(T,ht,At,k)):e.texImage2D(i.TEXTURE_2D,0,ut,ht.width,ht.height,0,At,k,ht.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){yt&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,ut,Rt[0].width,Rt[0].height,ht.depth);for(let _t=0,Jt=Rt.length;_t<Jt;_t++)if(rt=Rt[_t],T.format!==Kn)if(At!==null)if(yt){if(Yt)if(T.layerUpdates.size>0){let C=rh(rt.width,rt.height,T.format,T.type);for(let A of T.layerUpdates){let L=rt.data.subarray(A*C/rt.data.BYTES_PER_ELEMENT,(A+1)*C/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,A,rt.width,rt.height,1,At,L)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,rt.width,rt.height,ht.depth,At,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,ut,rt.width,rt.height,ht.depth,0,rt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,rt.width,rt.height,ht.depth,At,k,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,ut,rt.width,rt.height,ht.depth,0,At,k,rt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{yt&&Tt&&e.texStorage2D(i.TEXTURE_2D,oe,ut,Rt[0].width,Rt[0].height);for(let _t=0,Jt=Rt.length;_t<Jt;_t++)rt=Rt[_t],T.format!==Kn?At!==null?yt?Yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,rt.width,rt.height,At,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,ut,rt.width,rt.height,0,rt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Yt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,rt.width,rt.height,At,k,rt.data):e.texImage2D(i.TEXTURE_2D,_t,ut,rt.width,rt.height,0,At,k,rt.data)}else if(T.isDataArrayTexture)if(yt){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,ut,ht.width,ht.height,ht.depth),Yt)if(T.layerUpdates.size>0){let _t=rh(ht.width,ht.height,T.format,T.type);for(let Jt of T.layerUpdates){let C=ht.data.subarray(Jt*_t/ht.data.BYTES_PER_ELEMENT,(Jt+1)*_t/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,ht.width,ht.height,1,At,k,C)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,At,k,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ut,ht.width,ht.height,ht.depth,0,At,k,ht.data);else if(T.isData3DTexture)yt?(Tt&&e.texStorage3D(i.TEXTURE_3D,oe,ut,ht.width,ht.height,ht.depth),Yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,At,k,ht.data)):e.texImage3D(i.TEXTURE_3D,0,ut,ht.width,ht.height,ht.depth,0,At,k,ht.data);else if(T.isFramebufferTexture){if(Tt)if(yt)e.texStorage2D(i.TEXTURE_2D,oe,ut,ht.width,ht.height);else{let _t=ht.width,Jt=ht.height;for(let C=0;C<oe;C++)e.texImage2D(i.TEXTURE_2D,C,ut,_t,Jt,0,At,k,null),_t>>=1,Jt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let _t=i.canvas;if(_t.hasAttribute("layoutsubtree")||_t.setAttribute("layoutsubtree","true"),ht.parentNode!==_t){_t.appendChild(ht),h.add(T),_t.onpaint=Jt=>{let C=Jt.changedElements;for(let A of h)C.includes(A.image)&&(A.needsUpdate=!0)},_t.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ht);else{let C=i.RGBA,A=i.RGBA,L=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,C,A,L,ht)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(yt&&Tt){let _t=ee(Rt[0]);e.texStorage2D(i.TEXTURE_2D,oe,ut,_t.width,_t.height)}for(let _t=0,Jt=Rt.length;_t<Jt;_t++)rt=Rt[_t],yt?Yt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,At,k,rt):e.texImage2D(i.TEXTURE_2D,_t,ut,At,k,rt);T.generateMipmaps=!1}else if(yt){if(Tt){let _t=ee(ht);e.texStorage2D(i.TEXTURE_2D,oe,ut,_t.width,_t.height)}Yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,k,ht)}else e.texImage2D(i.TEXTURE_2D,0,ut,At,k,ht);y(T)&&T.mipmapsAutoUpdate===!0&&M(xt),It.__version=wt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Dt(U,T,Q){if(T.image.length!==6)return;let xt=Kt(U,T),ft=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Q);let wt=n.get(ft);if(ft.version!==wt.__version||xt===!0){e.activeTexture(i.TEXTURE0+Q);let It=_e.getPrimaries(_e.workingColorSpace),ot=T.colorSpace===Ai?null:_e.getPrimaries(T.colorSpace),ht=T.colorSpace===Ai||It===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let At=T.isCompressedTexture||T.image[0].isCompressedTexture,k=T.image[0]&&T.image[0].isDataTexture,ut=[];for(let A=0;A<6;A++)!At&&!k?ut[A]=x(T.image[A],!0,s.maxCubemapSize):ut[A]=k?T.image[A].image:T.image[A],ut[A]=Xt(T,ut[A]);let rt=ut[0],Rt=r.convert(T.format,T.colorSpace),yt=r.convert(T.type),Tt=b(T.internalFormat,Rt,yt,T.normalized,T.colorSpace),Yt=T.isVideoTexture!==!0,oe=wt.__version===void 0||xt===!0,_t=ft.dataReady,Jt=E(T,rt);$t(i.TEXTURE_CUBE_MAP,T);let C;if(T.isDepthTexture){if(Tt=v(T.format===wi,T.type),oe)if(Yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,rt.width,rt.height);else for(let A=0;A<6;A++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,Tt,rt.width,rt.height,0,Rt,yt,null)}else if(At){Yt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,Tt,rt.width,rt.height);for(let A=0;A<6;A++){C=ut[A].mipmaps;for(let L=0;L<C.length;L++){let q=C[L];T.format!==Kn?Rt!==null?Yt?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,L,0,0,q.width,q.height,Rt,q.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,L,Tt,q.width,q.height,0,q.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,L,0,0,q.width,q.height,Rt,yt,q.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,L,Tt,q.width,q.height,0,Rt,yt,q.data)}}}else{if(C=T.mipmaps,Yt&&oe){C.length>0&&Jt++;let A=ee(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,Tt,A.width,A.height)}for(let A=0;A<6;A++)if(k){Yt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,0,0,ut[A].width,ut[A].height,Rt,yt,ut[A].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,Tt,ut[A].width,ut[A].height,0,Rt,yt,ut[A].data);for(let L=0;L<C.length;L++){let K=C[L].image[A].image;Yt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,L+1,0,0,K.width,K.height,Rt,yt,K.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,L+1,Tt,K.width,K.height,0,Rt,yt,K.data)}}else{Yt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,0,0,Rt,yt,ut[A]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,Tt,Rt,yt,ut[A]);for(let L=0;L<C.length;L++){let q=C[L];Yt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,L+1,0,0,Rt,yt,q.image[A]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,L+1,Tt,Rt,yt,q.image[A])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),wt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Et(U,T,Q,xt,ft,wt){let It=r.convert(Q.format,Q.colorSpace),ot=r.convert(Q.type),ht=b(Q.internalFormat,It,ot,Q.normalized,Q.colorSpace),At=n.get(T),k=n.get(Q);if(k.__renderTarget=T,!At.__hasExternalTextures){let ut=Math.max(1,T.width>>wt),rt=Math.max(1,T.height>>wt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,wt,ht,ut,rt,T.depth,0,It,ot,null):e.texImage2D(ft,wt,ht,ut,rt,0,It,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),Mt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,ft,k.__webglTexture,0,Ae(T)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xt,ft,k.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(U,T,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,U),T.depthBuffer){let xt=T.depthTexture,ft=xt&&xt.isDepthTexture?xt.type:null,wt=v(T.stencilBuffer,ft),It=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(T),wt,T.width,T.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(T),wt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,wt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,U)}else{let xt=T.textures;for(let ft=0;ft<xt.length;ft++){let wt=xt[ft],It=r.convert(wt.format,wt.colorSpace),ot=r.convert(wt.type),ht=b(wt.internalFormat,It,ot,wt.normalized,wt.colorSpace);Mt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(T),ht,T.width,T.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(T),ht,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ht,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Wt(U,T,Q){let xt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(T.depthTexture);ft.__renderTarget=T;let wt=xt?T.depthTexture.image[0]:T.depthTexture.image;(!ft.__webglTexture||wt.width!==T.width||wt.height!==T.height)&&(wt.width=T.width,wt.height=T.height,T.depthTexture.needsUpdate=!0),xt?pt(T.depthTexture,0):J(T.depthTexture,0);let It=ft.__webglTexture,ot=Ae(T),ht=xt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,At=T.depthTexture.format===wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Mi)Mt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,ht,It,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,At,ht,It,0);else if(T.depthTexture.format===wi)Mt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,ht,It,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,At,ht,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(U){let T=n.get(U),Q=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let xt=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),xt){let ft=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,xt.removeEventListener("dispose",ft)};xt.addEventListener("dispose",ft),T.__depthDisposeCallback=ft}T.__boundDepthTexture=xt}if(U.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let xt=0;xt<6;xt++)Wt(T.__webglFramebuffer[xt],U,xt);else U.texture.mipmaps.length>0?Wt(T.__webglFramebuffer[0],U,0):Wt(T.__webglFramebuffer,U,0);else if(Q){T.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[xt]),T.__webglDepthbuffer[xt]===void 0)T.__webglDepthbuffer[xt]=i.createRenderbuffer(),Qt(T.__webglDepthbuffer[xt],U,!1);else{let ft=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=T.__webglDepthbuffer[xt];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,wt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Qt(T.__webglDepthbuffer,U,!1);else{let ft=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(U,T,Q){let xt=n.get(U);T!==void 0&&Et(xt.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&le(U)}function pe(U){let T=U.texture,Q=n.get(U),xt=n.get(T);U.addEventListener("dispose",F),I(U);let ft=U.textures,wt=U.isWebGLCubeRenderTarget===!0,It=ft.length>1;if(It||(xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture()),xt.__version=T.version,o.memory.textures++),wt){Q.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(T.mipmaps.length>0){Q.__webglFramebuffer[ot]=[];for(let ht=0;ht<T.mipmaps.length;ht++)Q.__webglFramebuffer[ot][ht]=i.createFramebuffer()}else Q.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ot=0;ot<T.mipmaps.length;ot++)Q.__webglFramebuffer[ot]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(It)for(let ot=0,ht=ft.length;ot<ht;ot++){let At=n.get(ft[ot]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Mt(U)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ot=0;ot<ft.length;ot++){let ht=ft[ot];Q.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[ot]);let At=r.convert(ht.format,ht.colorSpace),k=r.convert(ht.type),ut=b(ht.internalFormat,At,k,ht.normalized,ht.colorSpace,U.isXRRenderTarget===!0),rt=Ae(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,ut,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Qt(Q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,xt.__webglTexture),$t(i.TEXTURE_CUBE_MAP,T);for(let ot=0;ot<6;ot++)if(T.mipmaps.length>0)for(let ht=0;ht<T.mipmaps.length;ht++)Et(Q.__webglFramebuffer[ot][ht],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ht);else Et(Q.__webglFramebuffer[ot],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);y(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(It){for(let ot=0,ht=ft.length;ot<ht;ot++){let At=ft[ot],k=n.get(At),ut=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ut=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,k.__webglTexture),$t(ut,At),Et(Q.__webglFramebuffer,U,At,i.COLOR_ATTACHMENT0+ot,ut,0),y(At)&&M(ut)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ot=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,xt.__webglTexture),$t(ot,T),T.mipmaps.length>0)for(let ht=0;ht<T.mipmaps.length;ht++)Et(Q.__webglFramebuffer[ht],U,T,i.COLOR_ATTACHMENT0,ot,ht);else Et(Q.__webglFramebuffer,U,T,i.COLOR_ATTACHMENT0,ot,0);y(T)?M(ot):T.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&le(U)}function W(U){let T=U.textures;for(let Q=0,xt=T.length;Q<xt;Q++){let ft=T[Q];if(y(ft)&&ft.mipmapsAutoUpdate===!0){let wt=S(U),It=n.get(ft).__webglTexture;e.bindTexture(wt,It),M(wt),e.unbindTexture()}}}let Ge=[];function ce(U){if(U.samples>0){if(Mt(U)===!1){let T=U.textures,Q=U.width,xt=U.height,ft=i.COLOR_BUFFER_BIT,wt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(U),ot=T.length>1;if(ot)for(let At=0;At<T.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let At=0;At<T.length;At++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[At]);let k=n.get(T[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,Q,xt,0,0,Q,xt,ft,i.NEAREST),c===!0&&(Ge.length=0,Ge.push(i.COLOR_ATTACHMENT0+At),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Ge.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let At=0;At<T.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,It.__webglColorRenderbuffer[At]);let k=n.get(T[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,k,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){let T=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ae(U){return Math.min(s.maxSamples,U.samples)}function Mt(U){let T=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Oe(U){let T=o.render.frame;u.get(U)!==T&&(u.set(U,T),U.update())}function Xt(U,T){let Q=U.colorSpace,xt=U.format,ft=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Q!==Tr&&Q!==Ai&&(_e.getTransfer(Q)===Pe?(xt!==Kn||ft!==Cn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",Q)),T}function ee(U){return typeof HTMLImageElement!="undefined"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame!="undefined"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=mt,this.resetTextureUnits=H,this.getTextureUnits=Z,this.setTextureUnits=at,this.setTexture2D=J,this.setTexture2DArray=lt,this.setTexture3D=st,this.setTextureCube=pt,this.rebindTextures=fe,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Mt,this.dispose=Y}function k_(i,t){function e(n,s=Ai){let r,o=_e.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Oa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vc)return i.BYTE;if(n===Wc)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===Fa)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===Yc)return i.ALPHA;if(n===Zc)return i.RGB;if(n===Kn)return i.RGBA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===za)return i.RED;if(n===ka)return i.RED_INTEGER;if(n===qi)return i.RG;if(n===Ha)return i.RG_INTEGER;if(n===Ga)return i.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Va||n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===oo||n===ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ya||n===Za)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ja)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$a)return r.COMPRESSED_R11_EAC;if(n===Ka)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oo)return r.COMPRESSED_RG11_EAC;if(n===ja)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qa)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===pl||n===ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===dl)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===xl||n===ao||n===_l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var H_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G_=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new oi({vertexShader:H_,fragmentShader:G_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,f=null,_=typeof XRWebGLBinding!="undefined",m=new yh,g={},x=e.getContextAttributes(),y=null,M=null,S=[],b=[],v=new Ct,E=null,I=null,w=new on;w.viewport=new ze;let P=new on;P.viewport=new ze;let F=[w,P],V=new Ca,N=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let J=S[B];return J===void 0&&(J=new Bs,S[B]=J),J.getTargetRaySpace()},this.getControllerGrip=function(B){let J=S[B];return J===void 0&&(J=new Bs,S[B]=J),J.getGripSpace()},this.getHand=function(B){let J=S[B];return J===void 0&&(J=new Bs,S[B]=J),J.getHandSpace()};function et(B){let J=b.indexOf(B.inputSource);if(J===-1)return;let lt=S[J];lt!==void 0&&(lt.update(B.inputSource,B.frame,l||o),lt.dispatchEvent({type:B.type,data:B.inputSource}))}function D(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",X);for(let B=0;B<S.length;B++){let J=b[B];J!==null&&(b[B]=null,S[B].disconnect(J))}N=null,Y=null,m.reset();for(let B in g)delete g[B];if(t.setRenderTarget(y),p=null,d=null,h=null,s=null,M=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),I!==null){let B=I.camera;B.fov=I.fov,B.zoom=I.zoom,B.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",D),s.addEventListener("inputsourceschange",X),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,st=null,pt=null;x.depth&&(pt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=x.stencil?wi:Mi,st=x.stencil?hs:Jn);let zt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(zt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Nn(d.textureWidth,d.textureHeight,{format:Kn,type:Cn,depthTexture:new bi(d.textureWidth,d.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let lt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Nn(p.framebufferWidth,p.framebufferHeight,{format:Kn,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),mt.setContext(s),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(B){for(let J=0;J<B.removed.length;J++){let lt=B.removed[J],st=b.indexOf(lt);st>=0&&(b[st]=null,S[st].disconnect(lt))}for(let J=0;J<B.added.length;J++){let lt=B.added[J],st=b.indexOf(lt);if(st===-1){for(let zt=0;zt<S.length;zt++)if(zt>=b.length){b.push(lt),st=zt;break}else if(b[zt]===null){b[zt]=lt,st=zt;break}if(st===-1)break}let pt=S[st];pt&&pt.connect(lt)}}function z(B,J){J===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(J.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let J=B.near,lt=B.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(lt=m.depthFar)),V.near=P.near=w.near=J,V.far=P.far=w.far=lt,(N!==V.near||Y!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),N=V.near,Y=V.far),V.layers.mask=B.layers.mask|6,w.layers.mask=V.layers.mask&-5,P.layers.mask=V.layers.mask&-3;let st=B.parent,pt=V.cameras;z(V,st);for(let zt=0;zt<pt.length;zt++)z(pt[zt],st);V.projectionMatrix.copy(w.projectionMatrix),V.projectionMatrixInverse.copy(w.projectionMatrixInverse),I===null&&B.isPerspectiveCamera&&(I={camera:B,fov:B.fov,zoom:B.zoom}),H(B,V,st)};function H(B,J,lt){lt===null?B.matrix.copy(J.matrixWorld):(B.matrix.copy(lt.matrixWorld),B.matrix.invert(),B.matrix.multiply(J.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(J.projectionMatrix),B.projectionMatrixInverse.copy(J.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=sa*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(B){c=B,d!==null&&(d.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(B){return g[B]};let Z=null;function at(B,J){if(u=J.getViewerPose(l||o),f=J,u!==null){let lt=u.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let st=!1;lt.length!==V.cameras.length&&(V.cameras.length=0,st=!0);for(let Bt=0;Bt<lt.length;Bt++){let $t=lt[Bt],Kt=null;if(p!==null)Kt=p.getViewport($t);else{let vt=h.getViewSubImage(d,$t);Kt=vt.viewport,Bt===0&&(t.setRenderTargetTextures(M,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(M))}let ct=F[Bt];ct===void 0&&(ct=new on,ct.layers.enable(Bt),ct.viewport=new ze,F[Bt]=ct),ct.matrix.fromArray($t.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray($t.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Bt===0&&(V.matrix.copy(ct.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),st===!0&&V.cameras.push(ct)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Bt=h.getDepthInformation(lt[0]);Bt&&Bt.isValid&&Bt.texture&&m.init(Bt,s.renderState)}if(pt&&pt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let Bt=0;Bt<lt.length;Bt++){let $t=lt[Bt].camera;if($t){let Kt=g[$t];Kt||(Kt=new Fr,g[$t]=Kt);let ct=h.getCameraImage($t);Kt.sourceTexture=ct}}}}for(let lt=0;lt<S.length;lt++){let st=b[lt],pt=S[lt];st!==null&&pt!==void 0&&pt.update(st,J,l||o)}Z&&Z(B,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),f=null}let mt=new Lf;mt.setAnimationLoop(at),this.setAnimationLoop=function(B){Z=B},this.dispose=function(){}}},V_=new de,Gf=new ie;Gf.set(-1,0,0,0,1,0,0,0,1);function W_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,nh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,x,y):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),y=x.envMap,M=x.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,x,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X_(i,t,e,n){let s={},r={};function o(x,y){let M=y.program;n.uniformBlockBinding(x,M,s[x.id])}function a(x,y){let M=s[x.id];M===void 0&&(f(x),M=c(x),s[x.id]=M,x.addEventListener("dispose",m));let S=y.program;n.updateUBOMapping(x,S);let b=t.render.frame;r[x.id]!==b&&(l(x),r[x.id]=b)}function c(x){let y=i.createBuffer(),M=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(x){let y=s[x.id],M=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,v=M.length;b<v;b++){let E=M[b];if(Array.isArray(E))for(let I=0,w=E.length;I<w;I++)u(E[I],b,I,S);else u(E,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,y,M,S){if(d(x,y,M,S)===!0){let b=x.__offset,v=x.value;if(Array.isArray(v)){let E=0;for(let I=0;I<v.length;I++){let w=v[I],P=_(w,!0);h(w,x.__data,E),E+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function h(x,y,M){typeof x=="number"||typeof x=="boolean"?y[M]=x:x.isMatrix3?(y[M]=x.elements[0],y[M+1]=x.elements[1],y[M+2]=x.elements[2],y[M+3]=0,y[M+4]=x.elements[3],y[M+5]=x.elements[4],y[M+6]=x.elements[5],y[M+7]=0,y[M+8]=x.elements[6],y[M+9]=x.elements[7],y[M+10]=x.elements[8],y[M+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-M),M):x.toArray(y,M)}function d(x,y,M,S){let b=x.value,v=y+"_"+M;if(Array.isArray(b)){S[v]===void 0&&(S[v]=[]);let E=S[v],I=!1;for(let w=0;w<b.length;w++)p(b[w],E,w)===!0&&(I=!0);return I}return p(b,S,v)}function p(x,y,M){if(y[M]===void 0)return typeof x=="number"||typeof x=="boolean"?y[M]=x:ArrayBuffer.isView(x)?y[M]=x.slice():y[M]=x.clone(),!0;{let S=y[M];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return y[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function f(x){let y=x.uniforms,M=0,S=16;for(let v=0,E=y.length;v<E;v++){let I=Array.isArray(y[v])?y[v]:[y[v]];for(let w=0,P=I.length;w<P;w++){let F=I[w],V=Array.isArray(F.value)?F.value:[F.value],N=Array.isArray(y[v])||Array.isArray(F.value),Y=M;for(let D=0,X=V.length;D<X;D++){let z=V[D],H=_(z,N),Z=M%S,at=Z%H.boundary,mt=Z+at;M+=at,mt!==0&&S-mt<H.storage&&(M+=S-mt),D===0&&(Y=M),M+=H.storage}let et=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new et((M-Y)/Float32Array.BYTES_PER_ELEMENT),F.__offset=Y}}let b=M%S;return b>0&&(M+=S-b),x.__size=M,x.__cache={},this}function _(x,y){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(x){let y=x.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var q_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function Y_(){return ci===null&&(ci=new Nr(q_,16,16,qi,$n),ci.name="DFG_LUT",ci.minFilter=yn,ci.magFilter=yn,ci.wrapS=ni,ci.wrapT=ni,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var js=class{constructor(t={}){let{canvas:e=Ku(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Cn}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let _=p,m=new Set([Ga,Ha,ka]),g=new Set([Cn,Jn,Js,hs,Oa,Ba]),x=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},S=null,b=null,v=[],E=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,P=!1,F=null,V=null,N=null,Y=null;this._outputColorSpace=en;let et=0,D=0,X=null,z=-1,H=null,Z=new ze,at=new ze,mt=null,B=new qt(0),J=0,lt=e.width,st=e.height,pt=1,zt=null,se=null,Bt=new ze(0,0,lt,st),$t=new ze(0,0,lt,st),Kt=!1,ct=new ki,vt=new la,gt=!1,Dt=!1,Et=new de,Qt=new O,Wt=new ze,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function pe(){return X===null?pt:1}let W=n;function Ge(R,G){return e.getContext(R,G)}let ce,Ae,Mt,Oe,Xt,ee,U,T,Q,xt,ft,wt,It,ot,ht,At,k,ut,rt,Rt,yt,Tt,Yt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",C,!1),e.addEventListener("webglcontextcreationerror",A,!1),W===null){let G="webgl2";if(W=Ge(G,R),W===null)throw Ge(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(R){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",C,!1),e.removeEventListener("webglcontextcreationerror",A,!1),ne("WebGLRenderer: "+R.message),R}function oe(){ce=new sx(W),ce.init(),yt=new k_(W,ce),Ae=new Yg(W,ce,t,yt),Mt=new B_(W,ce),Ae.reversedDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),V=W.createFramebuffer(),N=W.createFramebuffer(),Y=W.createFramebuffer(),Oe=new ax(W),Xt=new E_,ee=new z_(W,ce,Mt,Xt,Ae,yt,Oe),U=new ix(w),T=new c0(W),Tt=new Xg(W,T),Q=new rx(W,T,Oe,Tt),xt=new cx(W,Q,T,Tt,Oe),ut=new lx(W,Ae,ee),ht=new Zg(Xt),ft=new b_(w,U,ce,Ae,Tt,ht),wt=new W_(w,Xt),It=new w_,ot=new L_(ce),k=new Wg(w,U,Mt,xt,f,c),At=new O_(w,xt,Ae),Yt=new X_(W,Oe,Ae,Mt),rt=new qg(W,ce,Oe),Rt=new ox(W,ce,Oe),Oe.programs=ft.programs,w.capabilities=Ae,w.extensions=ce,w.properties=Xt,w.renderLists=It,w.shadowMap=At,w.state=Mt,w.info=Oe}_!==Cn&&(I=new ux(_,e.width,e.height,a,s,r));let _t=new vh(w,W);this.xr=_t,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let R=ce.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ce.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(R){R!==void 0&&(pt=R,this.setSize(lt,st,!1))},this.getSize=function(R){return R.set(lt,st)},this.setSize=function(R,G,nt=!0){if(_t.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=R,st=G,e.width=Math.floor(R*pt),e.height=Math.floor(G*pt),nt===!0&&(e.style.width=R+"px",e.style.height=G+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(lt*pt,st*pt).floor()},this.setDrawingBufferSize=function(R,G,nt){lt=R,st=G,pt=nt,e.width=Math.floor(R*nt),e.height=Math.floor(G*nt),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(_===Cn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Z)},this.getViewport=function(R){return R.copy(Bt)},this.setViewport=function(R,G,nt,j){R.isVector4?Bt.set(R.x,R.y,R.z,R.w):Bt.set(R,G,nt,j),Mt.viewport(Z.copy(Bt).multiplyScalar(pe()).round())},this.getScissor=function(R){return R.copy($t)},this.setScissor=function(R,G,nt,j){R.isVector4?$t.set(R.x,R.y,R.z,R.w):$t.set(R,G,nt,j),Mt.scissor(at.copy($t).multiplyScalar(pe()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(R){Mt.setScissorTest(Kt=R)},this.setOpaqueSort=function(R){zt=R},this.setTransparentSort=function(R){se=R},this.getClearColor=function(R){return R.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,nt=!0){let j=0;if(R){let tt=!1;if(X!==null){let Pt=X.texture.format;tt=m.has(Pt)}if(tt){let Pt=X.texture.type,Ht=g.has(Pt),Lt=k.getClearColor(),Ot=k.getClearAlpha(),Zt=Lt.r,re=Lt.g,ge=Lt.b;Ht?(x[0]=Zt,x[1]=re,x[2]=ge,x[3]=Ot,W.clearBufferuiv(W.COLOR,0,x)):(y[0]=Zt,y[1]=re,y[2]=ge,y[3]=Ot,W.clearBufferiv(W.COLOR,0,y))}else j|=W.COLOR_BUFFER_BIT}G&&(j|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(j|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&W.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),F=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",C,!1),e.removeEventListener("webglcontextcreationerror",A,!1),k.dispose(),It.dispose(),ot.dispose(),ee.dispose(),Xt.dispose(),U.dispose(),xt.dispose(),Q.dispose(),Tt.dispose(),Yt.dispose(),ft.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",St),_t.removeEventListener("sessionend",bt),Ft.stop()};function Jt(R){R.preventDefault(),Qc("WebGLRenderer: Context Lost."),P=!0}function C(){Qc("WebGLRenderer: Context Restored."),P=!1;let R=Oe.autoReset,G=At.enabled,nt=At.autoUpdate,j=At.needsUpdate,tt=At.type;oe(),Oe.autoReset=R,At.enabled=G,At.autoUpdate=nt,At.needsUpdate=j,At.type=tt}function A(R){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function L(R){let G=R.target;G.removeEventListener("dispose",L),q(G)}function q(R){K(R),Xt.remove(R)}function K(R){let G=Xt.get(R).programs;G!==void 0&&(G.forEach(function(nt){ft.releaseProgram(nt)}),R.isShaderMaterial&&ft.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,nt,j,tt,Pt){G===null&&(G=le);let Ht=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Lt=On(R,G,nt,j,tt);Mt.setMaterial(j,Ht);let Ot=nt.index,Zt=1;if(j.wireframe===!0){if(Ot=Q.getWireframeAttribute(nt),Ot===void 0)return;Zt=2}let re=nt.drawRange,ge=nt.attributes.position,Gt=re.start*Zt,xe=(re.start+re.count)*Zt;Pt!==null&&(Gt=Math.max(Gt,Pt.start*Zt),xe=Math.min(xe,(Pt.start+Pt.count)*Zt)),Ot!==null?(Gt=Math.max(Gt,0),xe=Math.min(xe,Ot.count)):ge!=null&&(Gt=Math.max(Gt,0),xe=Math.min(xe,ge.count));let qe=xe-Gt;if(qe<0||qe===1/0)return;Tt.setup(tt,j,Lt,nt,Ot);let Fe,Ue=rt;if(Ot!==null&&(Fe=T.get(Ot),Ue=Rt,Ue.setIndex(Fe)),tt.isMesh)j.wireframe===!0?(Mt.setLineWidth(j.wireframeLinewidth*pe()),Ue.setMode(W.LINES)):Ue.setMode(W.TRIANGLES);else if(tt.isLine){let ln=j.linewidth;ln===void 0&&(ln=1),Mt.setLineWidth(ln*pe()),tt.isLineSegments?Ue.setMode(W.LINES):tt.isLineLoop?Ue.setMode(W.LINE_LOOP):Ue.setMode(W.LINE_STRIP)}else tt.isPoints?Ue.setMode(W.POINTS):tt.isSprite&&Ue.setMode(W.TRIANGLES);if(tt.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Ue.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let ln=tt._multiDrawStarts,Vt=tt._multiDrawCounts,_n=tt._multiDrawCount,Re=Ot?T.get(Ot).bytesPerElement:1,$i=Xt.get(j).currentProgram.getUniforms();for(let cn=0;cn<_n;cn++)$i.setValue(W,"_gl_DrawID",cn),Ue.render(ln[cn]/Re,Vt[cn])}else if(tt.isInstancedMesh)Ue.renderInstances(Gt,qe,tt.count);else if(nt.isInstancedBufferGeometry){let ln=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Vt=Math.min(nt.instanceCount,ln);Ue.renderInstances(Gt,qe,Vt)}else Ue.render(Gt,qe)};function $(R,G,nt,j){F!==null&&R.isNodeMaterial&&F.setObject(j,R),gt===!0&&ht.setState(R,nt,!1),R.transparent===!0&&R.side===$e&&R.forceSinglePass===!1?(R.side=Sn,R.needsUpdate=!0,ti(R,G,j),R.side=ai,R.needsUpdate=!0,ti(R,G,j),R.side=$e):ti(R,G,j)}this.compile=function(R,G,nt=null){nt===null&&(nt=R),F!==null&&F.renderStart(R,G,nt),b=ot.get(nt),b.init(G),E.push(b),nt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(G.layers)&&(b.pushLight(tt),tt.castShadow&&b.pushShadow(tt))}),R!==nt&&R.traverseVisible(function(tt){tt.isLight&&tt.layers.test(G.layers)&&(b.pushLight(tt),tt.castShadow&&b.pushShadow(tt))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),Dt=this.localClippingEnabled,gt=ht.init(this.clippingPlanes,Dt),gt===!0&&ht.setGlobalState(this.clippingPlanes,G),F!==null&&At.render(b.state.shadowsArray,nt,G);let j=new Set;return R.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Pt=tt.material;if(Pt)if(Array.isArray(Pt))for(let Ht=0;Ht<Pt.length;Ht++){let Lt=Pt[Ht];$(Lt,nt,G,tt),j.add(Lt)}else $(Pt,nt,G,tt),j.add(Pt)}),b=E.pop(),F!==null&&F.renderEnd(),j},this.compileAsync=function(R,G,nt=null){let j=this.compile(R,G,nt);return new Promise(tt=>{function Pt(){if(j.forEach(function(Ht){let Ot=Xt.get(Ht).currentProgram;(Ot===void 0||Ot.isReady())&&j.delete(Ht)}),j.size===0){tt(R);return}setTimeout(Pt,10)}ce.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let it=null;function dt(R){it&&it(R)}function St(){Ft.stop()}function bt(){Ft.start()}let Ft=new Lf;Ft.setAnimationLoop(dt),typeof self!="undefined"&&Ft.setContext(self),this.setAnimationLoop=function(R){it=R,_t.setAnimationLoop(R),R===null?Ft.stop():Ft.start()},_t.addEventListener("sessionstart",St),_t.addEventListener("sessionend",bt),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(R,G);let nt=_t.enabled===!0&&_t.isPresenting===!0,j=I!==null&&(X===null||nt)&&I.begin(w,X);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(G),G=_t.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,G,X),b=ot.get(R,E.length),b.init(G),b.state.textureUnits=ee.getTextureUnits(),E.push(b),Et.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?vt.setFromArrayCamera(G):ct.setFromProjectionMatrix(Et,zn,G.reversedDepth),Dt=this.localClippingEnabled,gt=ht.init(this.clippingPlanes,Dt),S=It.get(R,v.length),S.init(),v.push(S),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let Ht=w.xr.getDepthSensingMesh();Ht!==null&&ae(Ht,G,-1/0,w.sortObjects)}ae(R,G,0,w.sortObjects),S.finish(),F!==null&&F.updateLights(b.state.lightsArray),w.sortObjects===!0&&S.sort(zt,se),fe=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,fe&&k.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),gt===!0&&ht.beginShadows();let tt=b.state.shadowsArray;if(At.render(tt,R,G),gt===!0&&ht.endShadows(),(j&&I.hasRenderPass())===!1){let Ht=S.opaque,Lt=S.transmissive;if(b.setupLights(),G.isArrayCamera){let Ot=G.cameras;if(Lt.length>0)for(let Zt=0,re=Ot.length;Zt<re;Zt++){let ge=Ot[Zt];he(Ht,Lt,R,ge)}fe&&k.render(R);for(let Zt=0,re=Ot.length;Zt<re;Zt++){let ge=Ot[Zt];Me(S,R,ge,ge.viewport)}}else Lt.length>0&&he(Ht,Lt,R,G),fe&&k.render(R),Me(S,R,G)}X!==null&&D===0&&(ee.updateMultisampleRenderTarget(X),ee.updateRenderTargetMipmap(X)),j&&I.end(w),R.isScene===!0&&R.onAfterRender(w,R,G),Tt.resetDefaultState(),z=-1,H=null,E.pop(),E.length>0?(b=E[E.length-1],ee.setTextureUnits(b.state.textureUnits),gt===!0&&ht.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,F!==null&&F.renderEnd()};function ae(R,G,nt,j){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)nt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Ht=G.isArrayCamera?vt:ct;if(!R.frustumCulled||R.intersectsFrustum(Ht)){j&&Wt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Et);let Lt=xt.update(R),Ot=R.material;Ot.visible&&S.push(R,Lt,Ot,nt,Wt.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){let Ht=G.isArrayCamera?vt:ct;if(!R.frustumCulled||R.intersectsFrustum(Ht)){let Lt=xt.update(R),Ot=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Wt.copy(R.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Wt.copy(Lt.boundingSphere.center)),Wt.applyMatrix4(R.matrixWorld).applyMatrix4(Et)),Array.isArray(Ot)){let Zt=Lt.groups;for(let re=0,ge=Zt.length;re<ge;re++){let Gt=Zt[re],xe=Ot[Gt.materialIndex];xe&&xe.visible&&S.push(R,Lt,xe,nt,Wt.z,Gt,G)}}else Ot.visible&&S.push(R,Lt,Ot,nt,Wt.z,null,G)}}}let Pt=R.children;for(let Ht=0,Lt=Pt.length;Ht<Lt;Ht++)ae(Pt[Ht],G,nt,j)}function Me(R,G,nt,j){let{opaque:tt,transmissive:Pt,transparent:Ht}=R;b.setupLightsView(nt),gt===!0&&ht.setGlobalState(w.clippingPlanes,nt),j&&Mt.viewport(Z.copy(j)),tt.length>0&&Ie(tt,G,nt),Pt.length>0&&Ie(Pt,G,nt),Ht.length>0&&Ie(Ht,G,nt),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function he(R,G,nt,j){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[j.id]===void 0){let Gt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[j.id]=new Nn(1,1,{generateMipmaps:!0,type:Gt?$n:Cn,minFilter:Ti,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let Pt=b.state.transmissionRenderTarget[j.id],Ht=j.viewport||Z;Pt.setSize(Ht.z*w.transmissionResolutionScale,Ht.w*w.transmissionResolutionScale);let Lt=w.getRenderTarget(),Ot=w.getActiveCubeFace(),Zt=w.getActiveMipmapLevel();w.setRenderTarget(Pt),w.getClearColor(B),J=w.getClearAlpha(),J<1&&w.setClearColor(16777215,.5),w.clear(),fe&&k.render(nt);let re=w.toneMapping;w.toneMapping=li;let ge=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),b.setupLightsView(j),gt===!0&&ht.setGlobalState(w.clippingPlanes,j),Ie(R,nt,j),ee.updateMultisampleRenderTarget(Pt),ee.updateRenderTargetMipmap(Pt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let xe=0,qe=G.length;xe<qe;xe++){let Fe=G[xe],{object:Ue,geometry:ln,material:Vt,group:_n}=Fe;if(Vt.side===$e&&Ue.layers.test(j.layers)){let Re=Vt.side;Vt.side=Sn,Vt.needsUpdate=!0,Xe(Ue,nt,j,ln,Vt,_n),Vt.side=Re,Vt.needsUpdate=!0,Gt=!0}}Gt===!0&&(ee.updateMultisampleRenderTarget(Pt),ee.updateRenderTargetMipmap(Pt))}w.setRenderTarget(Lt,Ot,Zt),w.setClearColor(B,J),ge!==void 0&&(j.viewport=ge),w.toneMapping=re}function Ie(R,G,nt){let j=G.isScene===!0?G.overrideMaterial:null;for(let tt=0,Pt=R.length;tt<Pt;tt++){let Ht=R[tt],{object:Lt,geometry:Ot,group:Zt}=Ht,re=Ht.material;re.allowOverride===!0&&j!==null&&(re=j),Lt.layers.test(nt.layers)&&Xe(Lt,G,nt,Ot,re,Zt)}}function Xe(R,G,nt,j,tt,Pt){F!==null&&tt.isNodeMaterial&&F.setObject(R,tt),R.onBeforeRender(w,G,nt,j,tt,Pt),R.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),tt.onBeforeRender(w,G,nt,j,R,Pt),tt.transparent===!0&&tt.side===$e&&tt.forceSinglePass===!1?(tt.side=Sn,tt.needsUpdate=!0,w.renderBufferDirect(nt,G,j,tt,R,Pt),tt.side=ai,tt.needsUpdate=!0,w.renderBufferDirect(nt,G,j,tt,R,Pt),tt.side=$e):w.renderBufferDirect(nt,G,j,tt,R,Pt),R.onAfterRender(w,G,nt,j,tt,Pt)}function wn(R){let G=0;for(let nt of R)nt.texture!==null&&G++;return G}function ti(R,G,nt){G.isScene!==!0&&(G=le);let j=Xt.get(R),tt=b.state.lights,Pt=b.state.shadowsArray,Ht=tt.state.version,Lt=ft.getParameters(R,tt.state,Pt,G,nt,b.state.lightProbeGridArray),Ot=ft.getProgramCacheKey(Lt),Zt=j.programs;j.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,j.fog=G.fog;let re=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;j.envMap=U.get(R.envMap||j.environment,re),j.envMapRotation=j.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Zt===void 0&&(R.addEventListener("dispose",L),Zt=new Map,j.programs=Zt,j.programVariants=new Map);let ge=Zt.get(Ot);if(ge!==void 0){if(j.currentProgram===ge&&j.lightsStateVersion===Ht)return xn(R,Lt),ge}else Lt.uniforms=ft.getUniforms(R),F!==null&&R.isNodeMaterial&&F.build(R,nt,Lt),R.onBeforeCompile(Lt,w),ge=ft.acquireProgram(Lt,Ot),Zt.set(Ot,ge),j.uniforms=Lt.uniforms;let Gt=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Gt.clippingPlanes=ht.uniform),xn(R,Lt),j.needsLights=fr(R),j.lightsStateVersion=Ht,j.needsLights&&(Gt.ambientLightColor.value=tt.state.ambient,Gt.lightProbe.value=tt.state.probe,Gt.sunLights.value=tt.state.sun,Gt.sunLightShadows.value=tt.state.sunShadow,Gt.directionalLights.value=tt.state.directional,Gt.directionalLightShadows.value=tt.state.directionalShadow,Gt.spotLights.value=tt.state.spot,Gt.spotLightShadows.value=tt.state.spotShadow,Gt.rectAreaLights.value=tt.state.rectArea,Gt.ltc_1.value=tt.state.rectAreaLTC1,Gt.ltc_2.value=tt.state.rectAreaLTC2,Gt.pointLights.value=tt.state.point,Gt.pointLightShadows.value=tt.state.pointShadow,Gt.hemisphereLights.value=tt.state.hemi,Gt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Gt.sunShadowCascade.value=tt.state.sunShadowCascade,Gt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Gt.spotLightMatrix.value=tt.state.spotLightMatrix,Gt.spotLightMap.value=tt.state.spotLightMap,Gt.pointShadowMatrix.value=tt.state.pointShadowMatrix),j.numLightProbeGrids=wn(b.state.lightProbeGridArray),j.currentProgram=ge,j.uniformsList=null,ge}function De(R,G,nt,j,tt){let Pt=Xt.get(R),Ht=Pt.currentProgram.id+","+j+","+tt,Lt=Pt.programVariants.get(Ht);return Lt===void 0?(Lt=ti(R,G,nt),Pt.programVariants.set(Ht,Lt)):(Pt.currentProgram=Lt,Pt.uniformsList=null,Pt.outputColorSpace=j,Pt.toneMapping=tt),Lt}function Ve(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=Ks.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function xn(R,G){let nt=Xt.get(R);nt.outputColorSpace=G.outputColorSpace,nt.batching=G.batching,nt.batchingColor=G.batchingColor,nt.instancing=G.instancing,nt.instancingColor=G.instancingColor,nt.instancingMorph=G.instancingMorph,nt.skinning=G.skinning,nt.morphTargets=G.morphTargets,nt.morphNormals=G.morphNormals,nt.morphColors=G.morphColors,nt.morphTargetsCount=G.morphTargetsCount,nt.numClippingPlanes=G.numClippingPlanes,nt.numIntersection=G.numClipIntersection,nt.vertexAlphas=G.vertexAlphas,nt.vertexTangents=G.vertexTangents,nt.toneMapping=G.toneMapping}function On(R,G,nt,j,tt){G.isScene!==!0&&(G=le),ee.resetTextureUnits();let Pt=G.fog,Ht=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?G.environment:null,Lt=X===null?w.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:_e.workingColorSpace,Ot=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Zt=U.get(j.envMap||Ht,Ot),re=j.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ge=!!nt.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Gt=!!nt.morphAttributes.position,xe=!!nt.morphAttributes.normal,qe=!!nt.morphAttributes.color,Fe=li;j.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Fe=w.toneMapping);let Ue=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,ln=Ue!==void 0?Ue.length:0,Vt=Xt.get(j),_n=b.state.lights;if(gt===!0&&(Dt===!0||R!==H)){let ke=R===H&&j.id===z;ht.setState(j,R,ke)}let Re=!1,$i=!1;j.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==_n.state.version||tt.isBatchedMesh&&Vt.batching===!1||!tt.isBatchedMesh&&Vt.batching===!0||tt.isBatchedMesh&&Vt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Vt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Vt.instancing===!1||!tt.isInstancedMesh&&Vt.instancing===!0||tt.isSkinnedMesh&&Vt.skinning===!1||!tt.isSkinnedMesh&&Vt.skinning===!0||tt.isInstancedMesh&&Vt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Vt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Vt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Vt.instancingMorph===!1&&tt.morphTexture!==null||Vt.envMap!==Zt||j.fog===!0&&Vt.fog!==Pt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ht.numPlanes||Vt.numIntersection!==ht.numIntersection)||Vt.vertexAlphas!==re||Vt.vertexTangents!==ge||Vt.morphTargets!==Gt||Vt.morphNormals!==xe||Vt.morphColors!==qe||Vt.morphTargetsCount!==ln||Vt.numLightProbeGrids!==wn(b.state.lightProbeGridArray)?Re=!0:(Vt.outputColorSpace!==Lt||Vt.toneMapping!==Fe)&&($i=!0):(Re=!0,Vt.__version=j.version);let cn=Vt.currentProgram;(Re===!0||$i===!0)&&(cn=$i===!0?De(j,G,tt,Lt,Fe):ti(j,G,tt),F&&j.isNodeMaterial&&F.onUpdateProgram(j,cn,Vt));let So=!1,Li=!1,Ki=!1,Ee=cn.getUniforms(),rn=Vt.uniforms;if(Mt.useProgram(cn.program)&&(So=!0,Li=!0,Ki=!0),j.id!==z&&(z=j.id,Li=!0),So||H!==R){Mt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ee.setValue(W,"projectionMatrix",R.projectionMatrix),Ee.setValue(W,"viewMatrix",R.matrixWorldInverse);let Qe=Ee.map.cameraPosition;Qe!==void 0&&Qe.setValue(W,Qt.setFromMatrixPosition(R.matrixWorld)),Ae.logarithmicDepthBuffer&&Ee.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ee.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),H!==R&&(H=R,Li=!0,Ki=!0)}if(Vt.needsLights&&(_n.state.sunShadowMap.length>0&&Ee.setValue(W,"sunShadowMap",_n.state.sunShadowMap,ee),_n.state.directionalShadowMap.length>0&&Ee.setValue(W,"directionalShadowMap",_n.state.directionalShadowMap,ee),_n.state.spotShadowMap.length>0&&Ee.setValue(W,"spotShadowMap",_n.state.spotShadowMap,ee),_n.state.pointShadowMap.length>0&&Ee.setValue(W,"pointShadowMap",_n.state.pointShadowMap,ee)),tt.isSkinnedMesh){Ee.setOptional(W,tt,"bindMatrix"),Ee.setOptional(W,tt,"bindMatrixInverse");let ke=tt.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),Ee.setValue(W,"boneTexture",ke.boneTexture,ee))}tt.isBatchedMesh&&(Ee.setOptional(W,tt,"batchingTexture"),Ee.setValue(W,"batchingTexture",tt._matricesTexture,ee),Ee.setOptional(W,tt,"batchingIdTexture"),Ee.setValue(W,"batchingIdTexture",tt._indirectTexture,ee),Ee.setOptional(W,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Ee.setValue(W,"batchingColorTexture",tt._colorsTexture,ee));let Xn=nt.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&ut.update(tt,nt,cn),(Li||Vt.receiveShadow!==tt.receiveShadow)&&(Vt.receiveShadow=tt.receiveShadow,Ee.setValue(W,"receiveShadow",tt.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&G.environment!==null&&(rn.envMapIntensity.value=G.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=Y_()),Li){if(Ee.setValue(W,"toneMappingExposure",w.toneMappingExposure),Vt.needsLights&&Pi(rn,Ki),Pt&&j.fog===!0&&wt.refreshFogUniforms(rn,Pt),wt.refreshMaterialUniforms(rn,j,pt,st,b.state.transmissionRenderTarget[R.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let ke=M,Qe=0;for(let pi of b.state.lightProbeGridArray)pi.texture!==null&&(ke.textures[Qe]=pi.texture,ke.min[Qe]=pi.boundingBox.min,ke.max[Qe]=pi.boundingBox.max,ke.resolution[Qe]=pi.resolution,Qe++);for(let pi in ke)ke[pi].length=Qe;rn.probesSH.value=ke.textures,rn.probesMin.value=ke.min,rn.probesMax.value=ke.max,rn.probesResolution.value=ke.resolution}Ks.upload(W,Ve(Vt),rn,ee)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ks.upload(W,Ve(Vt),rn,ee),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ee.setValue(W,"center",tt.center),Ee.setValue(W,"modelViewMatrix",tt.modelViewMatrix),Ee.setValue(W,"normalMatrix",tt.normalMatrix),Ee.setValue(W,"modelMatrix",tt.matrixWorld),j.uniformsGroups!==void 0){let ke=j.uniformsGroups;for(let Qe=0,pi=ke.length;Qe<pi;Qe++){let Bh=ke[Qe];Yt.update(Bh,cn),Yt.bind(Bh,cn)}}return cn}function Pi(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function fr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,G,nt){let j=Xt.get(R);j.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Xt.get(R.texture).__webglTexture=G,Xt.get(R.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:nt,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let nt=Xt.get(R);nt.__webglFramebuffer=G,nt.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,nt=0){X=R,et=G,D=nt;let j=null,tt=!1,Pt=!1;if(R){let Lt=Xt.get(R);if(Lt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(W.FRAMEBUFFER,Lt.__webglFramebuffer),Z.copy(R.viewport),at.copy(R.scissor),mt=R.scissorTest,Mt.viewport(Z),Mt.scissor(at),Mt.setScissorTest(mt),z=-1;return}else if(Lt.__webglFramebuffer===void 0)ee.setupRenderTarget(R);else if(Lt.__hasExternalTextures)ee.rebindTextures(R,Xt.get(R.texture).__webglTexture,Xt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let re=R.depthTexture;if(Lt.__boundDepthTexture!==re){if(re!==null&&Xt.has(re)&&(R.width!==re.image.width||R.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(R)}}let Ot=R.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Pt=!0);let Zt=Xt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Zt[G])?j=Zt[G][nt]:j=Zt[G],tt=!0):R.samples>0&&ee.useMultisampledRTT(R)===!1?j=Xt.get(R).__webglMultisampledFramebuffer:Array.isArray(Zt)?j=Zt[nt]:j=Zt,Z.copy(R.viewport),at.copy(R.scissor),mt=R.scissorTest}else Z.copy(Bt).multiplyScalar(pt).floor(),at.copy($t).multiplyScalar(pt).floor(),mt=Kt;if(nt!==0&&(j=V),Mt.bindFramebuffer(W.FRAMEBUFFER,j)&&Mt.drawBuffers(R,j),Mt.viewport(Z),Mt.scissor(at),Mt.setScissorTest(mt),tt){let Lt=Xt.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+G,Lt.__webglTexture,nt)}else if(Pt){let Lt=G;for(let Ot=0;Ot<R.textures.length;Ot++){let Zt=Xt.get(R.textures[Ot]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ot,Zt.__webglTexture,nt,Lt)}}else if(R!==null&&nt!==0){let Lt=Xt.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Lt.__webglTexture,nt)}z=-1};function dr(R){let G=Xt.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=Ae.textureFormatReadable(R.format),G.__typeReadable=Ae.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,nt,j,tt,Pt,Ht,Lt=0){if(!(R&&R.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Xt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ot=Ot[Ht],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){Mt.bindFramebuffer(W.FRAMEBUFFER,Ot);try{let Zt=R.textures[Lt],re=Zt.format,ge=Zt.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Lt);let Gt=dr(Zt);if(Gt.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-j&&nt>=0&&nt<=R.height-tt&&W.readPixels(G,nt,j,tt,yt.convert(re),yt.convert(ge),Pt)}finally{let Zt=X!==null?Xt.get(X).__webglFramebuffer:null;Mt.bindFramebuffer(W.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(R,G,nt,j,tt,Pt,Ht,Lt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Xt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ot=Ot[Ht],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(G>=0&&G<=R.width-j&&nt>=0&&nt<=R.height-tt){Mt.bindFramebuffer(W.FRAMEBUFFER,Ot);let Zt=R.textures[Lt],re=Zt.format,ge=Zt.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Lt);let Gt=dr(Zt);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,xe),W.bufferData(W.PIXEL_PACK_BUFFER,Pt.byteLength,W.STREAM_READ),W.readPixels(G,nt,j,tt,yt.convert(re),yt.convert(ge),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let qe=X!==null?Xt.get(X).__webglFramebuffer:null;Mt.bindFramebuffer(W.FRAMEBUFFER,qe);let Fe=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Qu(W,Fe,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,xe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Pt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(xe),W.deleteSync(Fe),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,nt=0){let j=Math.pow(2,-nt),tt=Math.floor(R.image.width*j),Pt=Math.floor(R.image.height*j),Ht=G!==null?G.x:0,Lt=G!==null?G.y:0;ee.setTexture2D(R,0),W.copyTexSubImage2D(W.TEXTURE_2D,nt,0,0,Ht,Lt,tt,Pt),Mt.unbindTexture()},this.copyTextureToTexture=function(R,G,nt=null,j=null,tt=0,Pt=0){let Ht,Lt,Ot,Zt,re,ge,Gt,xe,qe,Fe=R.isCompressedTexture?R.mipmaps[Pt]:R.image;if(nt!==null)Ht=nt.max.x-nt.min.x,Lt=nt.max.y-nt.min.y,Ot=nt.isBox3?nt.max.z-nt.min.z:1,Zt=nt.min.x,re=nt.min.y,ge=nt.isBox3?nt.min.z:0;else{let Ee=Math.pow(2,-tt);Ht=Math.floor(Fe.width*Ee),Lt=Math.floor(Fe.height*Ee),R.isDataArrayTexture?Ot=Fe.depth:R.isData3DTexture?Ot=Math.floor(Fe.depth*Ee):Ot=1,Zt=0,re=0,ge=0}j!==null?(Gt=j.x,xe=j.y,qe=j.z):(Gt=0,xe=0,qe=0);let Ue=yt.convert(G.format),ln=yt.convert(G.type),Vt;G.isData3DTexture?(ee.setTexture3D(G,0),Vt=W.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ee.setTexture2DArray(G,0),Vt=W.TEXTURE_2D_ARRAY):(ee.setTexture2D(G,0),Vt=W.TEXTURE_2D),Mt.activeTexture(W.TEXTURE0),Mt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,G.flipY),Mt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Mt.pixelStorei(W.UNPACK_ALIGNMENT,G.unpackAlignment);let _n=Mt.getParameter(W.UNPACK_ROW_LENGTH),Re=Mt.getParameter(W.UNPACK_IMAGE_HEIGHT),$i=Mt.getParameter(W.UNPACK_SKIP_PIXELS),cn=Mt.getParameter(W.UNPACK_SKIP_ROWS),So=Mt.getParameter(W.UNPACK_SKIP_IMAGES);Mt.pixelStorei(W.UNPACK_ROW_LENGTH,Fe.width),Mt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Fe.height),Mt.pixelStorei(W.UNPACK_SKIP_PIXELS,Zt),Mt.pixelStorei(W.UNPACK_SKIP_ROWS,re),Mt.pixelStorei(W.UNPACK_SKIP_IMAGES,ge);let Li=R.isDataArrayTexture||R.isData3DTexture,Ki=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let Ee=Xt.get(R),rn=Xt.get(G),Xn=Xt.get(Ee.__renderTarget),ke=Xt.get(rn.__renderTarget);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,Xn.__webglFramebuffer),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Qe=0;Qe<Ot;Qe++)Li&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Xt.get(R).__webglTexture,tt,ge+Qe),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Xt.get(G).__webglTexture,Pt,qe+Qe)),W.blitFramebuffer(Zt,re,Zt+Ht,re+Lt,Gt,xe,Gt+Ht,xe+Lt,W.DEPTH_BUFFER_BIT,W.NEAREST);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(tt!==0||R.isRenderTargetTexture||Xt.has(R)){let Ee=Xt.get(R),rn=Xt.get(G);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,N),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Y);for(let Xn=0;Xn<Ot;Xn++)Li?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ee.__webglTexture,tt,ge+Xn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ee.__webglTexture,tt),Ki?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,rn.__webglTexture,Pt,qe+Xn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,rn.__webglTexture,Pt),tt!==0?W.blitFramebuffer(Zt,re,Zt+Ht,re+Lt,Gt,xe,Gt+Ht,xe+Lt,W.COLOR_BUFFER_BIT,W.NEAREST):Ki?W.copyTexSubImage3D(Vt,Pt,Gt,xe,qe+Xn,Zt,re,Ht,Lt):W.copyTexSubImage2D(Vt,Pt,Gt,xe,Zt,re,Ht,Lt);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ki?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(Vt,Pt,Gt,xe,qe,Ht,Lt,Ot,Ue,ln,Fe.data):G.isCompressedArrayTexture?W.compressedTexSubImage3D(Vt,Pt,Gt,xe,qe,Ht,Lt,Ot,Ue,Fe.data):W.texSubImage3D(Vt,Pt,Gt,xe,qe,Ht,Lt,Ot,Ue,ln,Fe):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Pt,Gt,xe,Ht,Lt,Ue,ln,Fe.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Pt,Gt,xe,Fe.width,Fe.height,Ue,Fe.data):W.texSubImage2D(W.TEXTURE_2D,Pt,Gt,xe,Ht,Lt,Ue,ln,Fe);Mt.pixelStorei(W.UNPACK_ROW_LENGTH,_n),Mt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Re),Mt.pixelStorei(W.UNPACK_SKIP_PIXELS,$i),Mt.pixelStorei(W.UNPACK_SKIP_ROWS,cn),Mt.pixelStorei(W.UNPACK_SKIP_IMAGES,So),Pt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&W.generateMipmap(Vt),Mt.unbindTexture()},this.initRenderTarget=function(R){Xt.get(R).__webglFramebuffer===void 0&&ee.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ee.setTextureCube(R,0):R.isData3DTexture?ee.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ee.setTexture2DArray(R,0):ee.setTexture2D(R,0),Mt.unbindTexture()},this.resetState=function(){et=0,D=0,X=null,Mt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var sn="corner",Le="curve",El={"kamakura-72-v2":{baseY:.42,r:.6,hills:[[-7,-3.9,.85,.7]],tiles:{T00:{at:[-11.15,1.45]},T01:{at:[-12.31,1.45]},T02:{at:[-13.6,1.45],turn:sn},T03:{at:[-13.6,.124]},T04:{at:[-13.6,-1.073],rise:.1},T05:{at:[-13.6,-2.4],turn:sn},T06:{at:[-12.214,-2.4]},T07:{at:[-10.957,-2.4]},T08:{at:[-9.7,-2.4]},T09:{at:[-9.7,-3.66]},T10:{at:[-9.7,-5.05],turn:sn},T11:{at:[-11.1,-5.05]},T12:{at:[-12.5,-5.05],turn:sn},T13:{at:[-12.5,-6.75]},T14:{at:[-12.5,-8.29]},T15:{at:[-12.5,-9.83]},T16:{at:[-12.5,-11.5],turn:sn},T17:{at:[-11.085,-11.5]},T18:{at:[-11.215,-6.75]},T19:{at:[-9.8,-6.75],turn:sn},T20:{at:[-9.8,-8.42]},T21:{at:[-9.8,-9.96]},T22:{at:[-9.8,-11.5]},T23:{at:[-9.8,-13.135],rise:-.1},T24:{at:[-9.8,-14.9],turn:sn},T25:{at:[-8.2,-14.9]},T26:{at:[-6.735,-14.9]},T27:{at:[-5.268,-14.9]},T28:{at:[-3.8,-14.9]},T29:{at:[-2.35,-14.9]},T30:{at:[-.9,-14.5],turn:Le},T31:{at:[.15,-13.45],turn:Le},T32:{at:[.5,-12.05],turn:Le},T33:{at:[.2,-10.62],turn:Le},T34:{at:[-.78,-9.42]},T35:{at:[-1.87,-8.33],rise:.45},T36:{at:[-3,-7.2]},T37:{at:[-4.435,-7.2],rise:.42},T38:{at:[-6,-7.2],turn:sn},T39:{at:[-6,-5.43],rise:.48},T40:{at:[-6,-3.785]},T41:{at:[-6,-2.143],rise:-.5},T42:{at:[-3,-5.557]},T43:{at:[-3,-3.914]},T44:{at:[-3,-2.271],rise:.4},T45:{at:[-3,-.5],turn:sn},T46:{at:[-4.565,-.5]},T47:{at:[-6,-.5]},T48:{at:[-7.06,.56],rise:-.46},T49:{at:[-8.12,1.62],rise:-.39},T50:{at:[-9.18,2.68]},T51:{at:[-10.24,3.74]},T52:{at:[-11.2,4.7]},T53:{at:[-11.9,5.85],turn:Le},T54:{at:[-11.75,7.2],turn:Le},T55:{at:[-10.6,7.95],turn:Le},T56:{at:[-9.15,7.97],turn:Le},T57:{at:[-7.65,7.87],turn:Le},T58:{at:[-6.12,7.9],turn:Le},T59:{at:[-4.58,8.1],turn:Le},T60:{at:[-3.04,8.3],turn:Le},T61:{at:[-1.5,8.35],turn:Le},T62:{at:[.04,8.3]},T63:{at:[1.56,8.3]},T64:{at:[3.2,8.3],turn:sn},T65:{at:[3.2,6.843]},T66:{at:[3.2,5.515]},T67:{at:[3.2,4.187]},T68:{at:[3.2,2.859]},T69:{at:[3.2,1.4],turn:sn},T70:{at:[1.5,1.4],turn:sn},T71:{at:[1.5,3]}},fences:[[["T36","T37","T38","T39","T40","T41","T47"],1],[["T43","T44","T45","T46"],-1],[["T47","T48","T49"],1]],scenery:{r304:[[-14.6,10.2],[-13.7,8.6],[-13.25,6.9],[-12.95,5.3],[-12,4.04],[-11,3.04],[-9.6,1.64],[-8.45,.49],[-7.85,-.9],[-7.75,-2.6],[-7.85,-4.7],[-8.1,-6.8],[-8.15,-9],[-7.5,-12],[-6.35,-14],[-6.02,-15.6],[-6.2,-19.5]],monorail:[[-8.6,-19.6],[-11.8,-17.4],[-15.4,-14.6],[-16.2,-9.6],[-16,-5.2],[-15.8,-.6],[-15.6,2.6],[-14.95,4.9],[-16,6.1],[-19.5,7]],stationWest:[-14.95,4.9],schools:{nishi:[-14.4,-4.25,[.2,-1.3]],tebiro:[-14.6,-7.6,[.2,-1.35]],kamakura:[-15.3,7.6,null],shichiri:[-7.9,5.4,[.1,-1.25]]}}}},tr=El["kamakura-72-v2"];El["kamakura-82-v3"]={baseY:tr.baseY,r:tr.r,hills:tr.hills,tiles:Object.assign({},tr.tiles,{T72:{at:[-12.5,-6.42]},T13:{at:[-12.5,-7.85]},T14:{at:[-12.5,-9.32]},T15:{at:[-12.5,-10.7]},T16:{at:[-12.5,-12.2],turn:sn},T17:{at:[-11.1,-12.2]},T18:{at:[-11.2,-7.85]},T19:{at:[-9.8,-7.85],turn:sn},T20:{at:[-9.8,-9.32]},T21:{at:[-9.8,-10.7]},T22:{at:[-9.8,-12.2]},T23:{at:[-9.8,-13.55],rise:-.1},T24:{at:[-9.8,-14.9],turn:sn},T25:{at:[-8.3,-14.9]},T26:{at:[-6.92,-14.9]},T27:{at:[-5.55,-14.9]},T28:{at:[-4.12,-14.9]},T29:{at:[-2.7,-14.9]},T73:{at:[-1.35,-14.9]},T30:{at:[0,-14.88],turn:Le},T74:{at:[1.3,-14.5],turn:Le},T31:{at:[2.12,-13.45],turn:Le},T32:{at:[2.02,-12.12],turn:Le},T75:{at:[1.14,-11.12],turn:Le},T33:{at:[.15,-10.35]},T34:{at:[-.9,-9.3]},T35:{at:[-1.92,-8.28],rise:.45},T36:{at:[-3,-7.2]},T48:{at:[-6.98,.48],rise:-.38},T49:{at:[-7.9,1.4],rise:-.3},T76:{at:[-8.83,2.33],rise:-.17},T50:{at:[-9.76,3.26]},T51:{at:[-10.69,4.19]},T52:{at:[-11.6,5.1]},T77:{at:[-12.33,6.12],turn:Le},T53:{at:[-12.42,7.35],turn:Le},T54:{at:[-11.5,8.12],turn:Le},T55:{at:[-10.3,8.17],turn:Le},T78:{at:[-9.1,8.05],turn:Le},T56:{at:[-7.92,7.92],turn:Le},T57:{at:[-6.74,7.9],turn:Le},T58:{at:[-5.56,8.05],turn:Le},T59:{at:[-4.38,8.28],turn:Le},T79:{at:[-3.2,8.52],turn:Le},T60:{at:[-2.02,8.7],turn:Le},T61:{at:[-.84,8.76],turn:Le},T62:{at:[.4,8.76]},T63:{at:[1.65,8.76]},T64:{at:[3.2,8.76],turn:sn},T65:{at:[3.2,7.3]},T66:{at:[3.2,6.05]},T80:{at:[3.2,4.8]},T67:{at:[3.2,3.55]},T81:{at:[3.2,2.3]},T68:{at:[3.2,1.05]},T69:{at:[3.2,-.4],turn:sn},T70:{at:[1.5,-.4],turn:sn},T71:{at:[1.5,1.3]}}),fences:tr.fences,scenery:Object.assign({},tr.scenery,{r304:[[-15.1,10.2],[-14.3,8.7],[-13.85,7.2],[-13.6,5.9],[-12.85,4.75],[-11.8,3.75],[-9.6,1.64],[-8.45,.49],[-7.85,-.9],[-7.75,-2.6],[-7.85,-4.7],[-8.1,-6.8],[-8.15,-9],[-7.5,-12],[-6.5,-14],[-6.2,-15.6],[-6.25,-19.5]],kamakura:[-.3,1.5],temples:[[4.75,-13.9,-1.45,!0],[3.7,-10.4,-2.3,!1]]})};var Yf=Xd(Wf()),er=.9,Ze=.172,bh=.105,Eh=Ze-bh;function Zf(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function wl(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Xf(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=p=>p*p*(3-2*p),a=wl(e,n),c=wl(e+1,n),l=wl(e,n+1),u=wl(e+1,n+1),h=o(s),d=o(r);return a+(c-a)*h+(l-a)*d+(a-c-l+u)*h*d}var an=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},Yi=(i,t,e)=>i+(t-i)*e,Mh=[[-4.6,-4.4,2.2,2.3],[-.2,-3.6,1.8,1.9],[3.8,-12.6,2.6,3.2],[-1.7,-11.2,1.7,2],[2.4,-17.8,2.6,3],[-11.1,-10.9,.9,.7],[-17.6,-12,3,3],[-17.2,-3,2.8,2.6],[-15.3,4.6,1.5,1.2],[-6.2,3.6,2.4,1.6],[-1.6,4.2,1.9,1.7],[-3.5,10.9,1.2,1.3],[4.7,-2.7,2,2.2],[8.4,1.8,3,3.2],[7.6,-6.6,3.4,3.6],[-12.4,-.4,1.6,.35]];function bn(i){return 10.2+.06*(i+14)+1.25*Math.exp(-Math.pow((i+3.5)/1.3,2))}function Z_(i,t,e){let n=.32+.22*Xf(i*.42+11,t*.42-7)+.1*Xf(i*1.1,t*1.1);for(let[r,o,a,c]of Mh){let l=((i-r)*(i-r)+(t-o)*(t-o))/(a*a);l<9&&(n+=c*Math.exp(-l))}if(e)for(let[r,o,a,c]of e)n+=c*Math.exp(-((i-r)**2+(t-o)**2)/(a*a));t<-18.5&&(n+=(-18.5-t)*.55),i>8.5&&(n+=(i-8.5)*.5),i<-18.5&&(n+=(-18.5-i)*.45);let s=t-bn(i);return s>0?.06-Math.min(s,6)*.32:.06+(n-.06)*an(0,-1.8,s)}var Rl=i=>({x:-i.z,z:i.x}),fs=.7,J_=.12,$_=.5,qf=er/2;function K_(i,t,e,n){let s=t.x*e.z-t.z*e.x>0?1:-1,r=Rl(t),o=Rl(e),a=h=>{let d=s*h;return Math.max(.05,d>0?Yi(n,J_,Math.min(1.2,d/qf)):Yi(n,$_,-d/qf))},c=fs-n+n*Math.PI/4,l=(h,d)=>{let p=h>1,f=p?2-h:h,_=a(d),m=s*d+_,g=fs-m,x=f*(g+_*Math.PI/4),y=p?{x:-e.x,z:-e.z}:t,M=p?o:r;if(x<=g)return{x:i.x-y.x*(fs-x)+M.x*d,z:i.z-y.z*(fs-x)+M.z*d};let S=(x-g)/_,b=i.x-y.x*m+M.x*(d+s*_),v=i.z-y.z*m+M.z*(d+s*_);return{x:b+_*(-s*M.x*Math.cos(S)+y.x*Math.sin(S)),z:v+_*(-s*M.z*Math.cos(S)+y.z*Math.sin(S))}};return{V:i,r:n,half:c,at:l,dir:h=>{let d=h>1?2-h:h,p=Math.max(0,(d*c-(fs-n))/n),f=h>1?Math.PI/2-p:p;return{x:t.x*Math.cos(f)+e.x*Math.sin(f),z:t.z*Math.cos(f)+e.z*Math.sin(f)}},side:s,mid:l(1,0),inward:{x:(e.x-t.x)*Math.SQRT1_2,z:(e.z-t.z)*Math.SQRT1_2}}}function j_(i,t,e,n){let s=Math.hypot(t.x-i.x,t.z-i.z),r=s*.95,o=64,a=p=>{let f=p*p,_=f*p,m=2*_-3*f+1,g=_-2*f+p,x=-2*_+3*f,y=_-f;return{x:m*i.x+g*r*e.x+x*t.x+y*r*n.x,z:m*i.z+g*r*e.z+x*t.z+y*r*n.z}},c=[0],l=a(0);for(let p=1;p<=o;p++){let f=a(p/o);c.push(c[p-1]+Math.hypot(f.x-l.x,f.z-l.z)),l=f}let u=c[o],h=p=>{let f=Math.max(0,Math.min(1,p))*u,_=0,m=o;for(;m-_>1;){let g=_+m>>1;c[g]<f?_=g:m=g}return(_+(f-c[_])/(c[m]-c[_]||1))/o},d=p=>{let f=a(Math.max(0,p-.002)),_=a(Math.min(1,p+.002)),m=_.x-f.x,g=_.z-f.z,x=Math.hypot(m,g)||1;return{x:m/x,z:g/x}};return{arc:u,uOf:h,at:(p,f)=>{let _=h(p),m=a(_);if(!f)return m;let g=Rl(d(_));return{x:m.x+g.x*f,z:m.z+g.z*f}},dir:p=>d(h(p))}}function Q_(i,t,e){let n=new Map(i.map(o=>[o.id,e.get(o.id).length])),s=i.filter(o=>!n.get(o.id)),r=[];for(;s.length;){let o=s.shift();r.push(o);for(let a of o.next)n.set(a,n.get(a)-1),n.get(a)||s.push(t.get(a))}return r}function Cl(i){let t=El[i.boardId]||null,e=(D,X)=>Z_(D,X,t&&t.hills),n=t&&t.scenery||{},s=Object.assign({},ey,n,n.r304?{r304:Jf(n.r304)}:null),r=new Map(i.tiles.map(D=>[D.id,[]]));for(let D of i.tiles)for(let X of D.next)r.get(X).push(D.id);let o=new Map,a=i.tiles;if(t){let D=z=>{let[H,Z]=t.tiles[z].at;return{x:H,z:Z}},X=(z,H)=>{let Z=H.x-z.x,at=H.z-z.z,mt=Math.hypot(Z,at)||1;return{x:Z/mt,z:at/mt}};for(let z of i.tiles)t.tiles[z.id].turn==="corner"&&o.set(z.id,K_(D(z.id),X(D(r.get(z.id)[0]),D(z.id)),X(D(z.id),D(z.next[0])),t.r));a=i.tiles.map(z=>{let H=o.get(z.id),Z=H?H.mid:D(z.id);return Object.assign({},z,{anchor:{x:Z.x,z:Z.z}})})}let c=new Map(a.map(D=>[D.id,D])),l=D=>c.get(D).anchor,u=D=>o.has(D)?o.get(D).V:l(D),h=new Map;for(let D of a){let X=u(D.id),z=(J,lt)=>{let st=0,pt=0;for(let zt of J){let se=u(zt),Bt=(se.x-X.x)*lt,$t=(se.z-X.z)*lt,Kt=t&&Math.hypot(Bt,$t)||1;st+=Bt/Kt/J.length,pt+=$t/Kt/J.length}return{x:st,z:pt}},H=z(D.next,1),Z=z(r.get(D.id),-1);if(t&&!t.tiles[D.id].turn&&D.next.length===1&&r.get(D.id).length===1){let J=t.tiles[r.get(D.id)[0]].turn==="curve",lt=t.tiles[D.next[0]].turn==="curve";lt&&!J?H=Z:J&&!lt&&(Z=H)}let at=H.x+Z.x,mt=H.z+Z.z,B=Math.hypot(at,mt)||1;h.set(D.id,{x:at/B,z:mt/B})}let d=[],p=new Map;for(let D of a)for(let X of D.next){let z=o.get(D.id),H=o.get(X),Z=D.anchor,at=l(X),mt;if(!t||t.tiles[D.id].turn==="curve"||t.tiles[X].turn==="curve")mt=j_(Z,at,h.get(D.id),h.get(X));else{let J=u(D.id),lt=u(X),st=Math.hypot(lt.x-J.x,lt.z-J.z),pt={x:(lt.x-J.x)/st,z:(lt.z-J.z)/st},zt=Rl(pt),se=z?z.half:0,Bt=H?H.half:0,$t=z?fs:0,Kt=st-$t-(H?fs:0),ct=se+Kt+Bt;mt={arc:ct,uOf:vt=>vt,at:(vt,gt=0)=>{let Dt=vt*ct;if(Dt<se)return z.at(1+Dt/se,gt);if(Dt>se+Kt&&Bt)return H.at((Dt-se-Kt)/Bt,gt);let Et=$t+Dt-se;return{x:J.x+pt.x*Et+zt.x*gt,z:J.z+pt.z*Et+zt.z*gt}},dir:vt=>{let gt=vt*ct;return gt<se?z.dir(1+gt/se):gt>se+Kt&&Bt?H.dir((gt-se-Kt)/Bt):pt}}}let B={from:D.id,to:X,len:Math.hypot(at.x-Z.x,at.z-Z.z),arc:mt.arc,plan:mt};d.push(B),p.set(D.id+">"+X,B)}let f=new Map,_=new Map;if(t){let D=z=>{let H=r.get(z).map(at=>p.get(at+">"+z).arc/2),Z=c.get(z).next.map(at=>p.get(z+">"+at).arc/2);return[H[0]||0,Z[0]||0]},X=new Map([[a[0].id,t.baseY]]);for(let z of Q_(a,c,r)){let H=X.get(z.id),Z=t.tiles[z.id].rise||0,[at,mt]=D(z.id);_.set(z.id,Z/(at+mt||1)),f.set(z.id,H+Z*at/(at+mt||1));for(let B of z.next)X.set(B,H+Z)}}else{for(let D of a){let{x:X,z}=D.anchor,H=e(X,z)*2,Z=2;for(let at=0;at<8;at++){let mt=at/8*Math.PI*2;H+=e(X+Math.cos(mt)*.9,z+Math.sin(mt)*.9),Z+=1}f.set(D.id,Math.max(.18,H/Z))}for(let D=0;D<2;D++){let X=new Map;for(let z of a){let H=z.next.concat(r.get(z.id)),Z=f.get(z.id)*2;for(let at of H)Z+=f.get(at);X.set(z.id,Z/(2+H.length))}for(let[z,H]of X)f.set(z,H)}for(let D of a)_.set(D.id,0)}let m=.12;for(let D of d){let{plan:X,arc:z}=D,H=f.get(D.from),Z=f.get(D.to),at=_.get(D.from),mt=_.get(D.to),B=t?J=>{let lt=J*z,st=lt-z/2,pt=st<=-m?0:st>=m?st:(st+m)**2/(4*m);return H+at*lt+(mt-at)*pt}:J=>Yi(H,Z,an(0,1,X.uOf(J)));D.atF=(J,lt)=>{let st=Math.max(0,Math.min(1,J)),pt=X.at(st,lt);return pt.y=B(st),pt},D.dirF=J=>X.dir(Math.max(0,Math.min(1,J))),D.gradF=J=>{let lt=Math.max(0,J-.02),st=Math.min(1,J+.02);return(B(st)-B(lt))/((st-lt)*z||1)},D.uOf=X.uOf,D.at=D.atF,D.dir=D.dirF}let g=[];for(let D of d){let X=Math.max(8,Math.ceil(D.len/.12));for(let z=0;z<=X;z++){let H=D.at(z/X);g.push(H)}}for(let[D,X]of o)g.push({x:X.V.x,y:f.get(D),z:X.V.z});let x=1,y=new Map,M=(D,X)=>D*10007+X;for(let D of g){let X=M(Math.floor(D.x/x),Math.floor(D.z/x));y.has(X)||y.set(X,[]),y.get(X).push(D)}function S(D,X,z=3){let H=Math.floor(D/x),Z=Math.floor(X/x),at=1/0,mt=0;for(let B=-z;B<=z;B++)for(let J=-z;J<=z;J++){let lt=y.get(M(H+B,Z+J));if(lt)for(let st of lt){let pt=(st.x-D)*(st.x-D)+(st.z-X)*(st.z-X);pt<at&&(at=pt,mt=st.y)}}return{d:Math.sqrt(at),y:mt}}function b(D,X){let z=Math.floor(D/x),H=Math.floor(X/x),Z=0,at=0;for(let mt=-3;mt<=3;mt++)for(let B=-3;B<=3;B++){let J=y.get(M(z+mt,H+B));if(J)for(let lt of J){let st=(lt.x-D)**2+(lt.z-X)**2+.01,pt=1/(st*st*st);Z+=lt.y*pt,at+=pt}}return Z/at}function v(D,X){let z=e(D,X),H=S(D,X);return H.d===1/0?z:(t&&H.d>.75&&H.d<2.1&&(H.y=Yi(H.y,b(D,X),an(.75,1,H.d))),Yi(H.y-.02,z,an(t?.82:.62,2.1,H.d)))}let E=new Map;for(let D of[s.r304,Sh.wakamiya]){let X=En(D,.15),z=X.map(H=>{let Z=0,at=0;for(let mt of[-.5,-.25,0,.25,.5])Z+=v(H.x-H.dz*mt,H.z+H.dx*mt),at++;return Z/at});X.forEach((H,Z)=>{let at=0,mt=0;for(let lt=-6;lt<=6;lt++){let st=Math.max(0,Math.min(X.length-1,Z+lt));at+=z[st],mt++}let B={x:H.x,z:H.z,y:Math.max(.07,at/mt)},J=M(Math.floor(H.x/x),Math.floor(H.z/x));E.has(J)||E.set(J,[]),E.get(J).push(B)})}function I(D,X){let z=Math.floor(D/x),H=Math.floor(X/x),Z=1/0,at=0;for(let mt=-2;mt<=2;mt++)for(let B=-2;B<=2;B++){let J=E.get(M(z+mt,H+B));if(J)for(let lt of J){let st=(lt.x-D)**2+(lt.z-X)**2;st<Z&&(Z=st,at=lt.y)}}return{d:Math.sqrt(Z),y:at}}let w=[];function P(D,X){let z=F(D,X),H=null,Z=.45;for(let at of w){let mt=Math.max(Math.abs(D-at.x),Math.abs(X-at.z))-at.half;mt<Z&&(Z=mt,H=at)}return H?Yi(z,Yi(H.y,z,an(.12,.45,Z)),an(t?.68:.58,t?.82:.72,S(D,X,1).d)):z}function F(D,X){let z=v(D,X),H=I(D,X);if(H.d>=1.5)return z;let Z=S(D,X),at=1-an(.55,.8,Z.d),mt=Math.max(an(.5,1.5,H.d),at);return Yi(H.y-.01,z,mt)}function V(D,X){let z=null,H=1/0;for(let Z of a){let at=(Z.anchor.x-D)**2+(Z.anchor.z-X)**2;at<H&&(H=at,z=Z)}return{tile:z,d:Math.sqrt(H)}}let N=a.map(D=>D.anchor.x),Y=a.map(D=>D.anchor.z),et={minX:Math.min(...N),maxX:Math.max(...N),minZ:Math.min(...Y),maxZ:Math.max(...Y)};return{def:i,tiles:a,byId:c,prev:r,tileY:f,slope:_,tangent:h,corners:o,street:!!t,scenery:s,fences:t&&t.fences||[],hills:t?Mh.concat(t.hills):Mh,edges:d,edgeMap:p,samples:g,nearestPath:S,height:P,nearestTile:V,bounds:et,flats:w,edge:(D,X)=>p.get(D+">"+X)||null,tilePos:D=>{let X=c.get(D);return{x:X.anchor.x,y:f.get(D),z:X.anchor.z}}}}function Jf(i,t=8){let e=[];for(let n=0;n<i.length-1;n++){let s=i[Math.max(0,n-1)],r=i[n],o=i[n+1],a=i[Math.min(i.length-1,n+2)];for(let c=0;c<t;c++){let l=c/t,u=h=>.5*(2*r[h]+(o[h]-s[h])*l+(2*s[h]-5*r[h]+4*o[h]-a[h])*l*l+(3*r[h]-s[h]-3*o[h]+a[h])*l*l*l);e.push([u(0),u(1)])}}return e.push(i[i.length-1]),e}var Sh={r304:Jf([[-14.8,10.2],[-14.2,6.9],[-12.6,3.05],[-10.95,.1],[-8.6,-1.7],[-8.15,-4.5],[-8.9,-7.1],[-8.2,-9],[-7.5,-12],[-6.35,-14.3],[-6.2,-19.5]]),wakamiya:[[4.95,11.6],[4.95,-.9]]},ty=[[-8.6,-19.6],[-11.8,-17.4],[-15.4,-14.6],[-16.2,-9.6],[-15.9,-5.2],[-15.6,-.6],[-14.4,2.4],[-13,3.8],[-15,5.6],[-19.5,7.6]],ey={r304:Sh.r304,wakamiya:Sh.wakamiya,monorail:ty,stationWest:[-14.3,5],kamakura:[-.3,3.2],temples:[[1.9,-14.9,.4,!0],[2.6,-10.2,-.3,!1]],schools:{nishi:[-14.3,-4.3,[.3,1.25]],tebiro:[-14.6,-7.6,[.2,-1.35]],kamakura:[-14.7,7,null],shichiri:[-8.4,5.2,[.1,-1.25]]}};function nr(i,t=-24,e=16,n=.5){let s=[];for(let r=t;r<=e;r+=n)s.push([r,bn(r)-i]);return s}function En(i,t){let e=[],n=0;for(let o=0;o<i.length-1;o++){let[a,c]=i[o],[l,u]=i[o+1],h=Math.hypot(l-a,u-c);h<1e-6||(e.push({x0:a,z0:c,dx:(l-a)/h,dz:(u-c)/h,l:h,start:n}),n+=h)}let s=[],r=0;for(let o=0;o<=n+1e-6;o+=t){for(;r<e.length-1&&o>e[r].start+e[r].l;)r++;let a=e[r],c=Math.min(a.l,o-a.start);s.push({x:a.x0+a.dx*c,z:a.z0+a.dz*c,dx:a.dx,dz:a.dz,s:o})}return s}var Ri={start:{fill:"#ffe489",ink:"#2c2a10",border:"#245d40"},goal:{fill:"#ffe489",ink:"#2c2a10",border:"#c23b26"},moneyPlus:{fill:"#f3bd35",ink:"#3a2a04"},moneyMinus:{fill:"#ee735a",ink:"#3a0c04",pill:"#7f1a0e"},pay:{fill:"#58bd80",ink:"#062d19",pill:"#0b4a2a"},job:{fill:"#64aee2",ink:"#05263f"},training:{fill:"#8cc7ec",ink:"#05263f"},card:{fill:"#f08fb0",ink:"#470d25"},talk:{fill:"#c3d0da",ink:"#1f2e3b"},chance:{fill:"#bda2ea",ink:"#2a1056"},fork:{fill:"#fff3c4",ink:"#173d26",border:"#1f6b3a"},house:{fill:"#d0a06a",ink:"#331d07",border:"#7a4a1c"},maintenance:{fill:"#dcb48a",ink:"#3a2109"},treasure:{fill:"#f09a2e",ink:"#3b1d00",border:"#8a4b06"},insurance:{fill:"#23827f",ink:"#ffffff",pill:"#0c3f3e"},accident:{fill:"#f08e74",ink:"#3a0c04",pill:"#7f1a0e"},stock:{fill:"#41609f",ink:"#ffffff",pill:"#1a2f5c"}};function ir(i){return i.type==="money"?i.delta>=0?"moneyPlus":"moneyMinus":i.type}var $f={start:"station",goal:"flag",money:"coin",talk:"talk",pay:"pay",chance:"dice",job:"job",fork:"fork",house:"house",training:"study",maintenance:"wrench",card:"card",treasure:"chest",insurance:"shield",accident:"alert",stock:"stock"},Al={fmt:i=>i+"\u4E07",signed:i=>(i>0?"+":"\u2212")+Math.abs(i)+"\u4E07"},Il=i=>i&&i.currency==="USD"?Yf.default.usd:Al;function Kf(i,t=Al){switch(i.type){case"money":return t.signed(i.delta);case"pay":return"\u7D66\u6599";case"chance":return t===Al?"+"+i.win+"\uFF0F\u2212"+Math.abs(i.lose):t.signed(i.win)+" / "+t.signed(-Math.abs(i.lose));case"training":return i.salaryBonus?t.signed(-i.cost)+" \u7D66\u6599+"+(t===Al?i.salaryBonus:t.fmt(i.salaryBonus)):"\u7814\u4FEE";case"maintenance":return"\u7DAD\u6301\u8CBB";case"card":return"\u30AB\u30FC\u30C9";case"talk":return"\u30C8\u30FC\u30AF";case"job":case"fork":case"house":return"STOP";case"goal":return"GOAL";case"start":return"START";case"treasure":return"\u304A\u5B9D";case"insurance":return"\u4FDD\u967A";case"accident":return"\u5099\u3048\u78BA\u8A8D";case"stock":return"\u682A\u53D6\u5F15"}return""}var Th={west:"#1f8a80",tebiro:"#3b73b0",ofuna:"#7660ad",kitakamakura:"#a8693f",yama:"#4d8f4f",coastwest:"#c4664a",shichiri:"#25809a",central:"#946238"},wh={west:"#8cc35a",tebiro:"#74b552",ofuna:"#7fb257",kitakamakura:"#a7ad57",yama:"#86c05a",coastwest:"#80b955",shichiri:"#86bc58",central:"#a3ab5a"};var gn=i=>new qt(i),ny=gn("#9c7a3c"),iy=gn("#6da055"),sy=gn("#a69a82"),ry=gn("#f0dfae"),oy=gn("#d8c48a"),ay=gn("#7cc0bd"),ly=gn("#c9c6bb"),Qf={x0:-30,x1:20,z0:-32,z1:26};function td(i,t={}){let{x0:e,x1:n,z0:s,z1:r}=Qf,o=t.step||.3,a=Math.ceil((n-e)/o),c=Math.ceil((r-s)/o),l=Object.keys(wh),u=Object.fromEntries(l.map(I=>[I,gn(wh[I])])),h=t.urban||[],d=(I,w)=>{let P=new qt(0,0,0),F=0;for(let V of i.tiles){let N=(V.anchor.x-I)**2+(V.anchor.z-w)**2,Y=Math.exp(-N/9);Y<1e-4||(P.r+=u[V.zone].r*Y,P.g+=u[V.zone].g*Y,P.b+=u[V.zone].b*Y,F+=Y)}return F<.001?gn("#86b85c"):(P.multiplyScalar(1/F),F<.6&&P.lerp(gn("#86b85c"),1-F/.6),P)},p=(I,w)=>{let P=0,F=0;for(let V of i.tiles){let N=Math.exp(-((V.anchor.x-I)**2+(V.anchor.z-w)**2)/12);P+=N*(V.zone==="kitakamakura"||V.zone==="central"?1:0),F+=N}return F>.001?P/F:0},f=new Float32Array((a+1)*(c+1)*3),_=new Float32Array((a+1)*(c+1)*3),m=new qt;for(let I=0;I<=c;I++)for(let w=0;w<=a;w++){let P=I*(a+1)+w;f[P*3]=e+w*o,f[P*3+1]=i.height(e+w*o,s+I*o),f[P*3+2]=s+I*o}let g=(I,w)=>f[(Math.max(0,Math.min(c,w))*(a+1)+Math.max(0,Math.min(a,I)))*3+1];for(let I=0;I<=c;I++)for(let w=0;w<=a;w++){let P=I*(a+1)+w,F=e+w*o,V=s+I*o,N=f[P*3+1],Y=(g(w+1,I)-g(w-1,I))/(2*o),et=(g(w,I+1)-g(w,I-1))/(2*o),D=1/Math.hypot(Y,1,et),X=V-bn(F),z=jf(F*.9,V*.9),H=jf(F*3.1+7,V*3.1-3);if(X>.05)m.copy(ay).lerp(gn("#3f8fa6"),Math.min(1,X/3));else if(X>-1.1||N<.12)m.copy(ry).lerp(gn("#f3e6bd"),H*.5),X>-.3&&m.lerp(oy,an(-.3,.05,X)*.8);else{m.copy(d(F,V)),m.lerp(gn("#6f9e4a"),z*.35),m.offsetHSL(0,-.04,(H-.5)*.05);let Z=p(F,V),at=an(1,2.4,N),mt=iy.clone().lerp(ny,Z*.8);m.lerp(mt,at*.8),D<.82&&m.lerp(sy,an(.82,.62,D)*.6);for(let J of h){let lt=Math.hypot(F-J[0],V-J[1]);lt<J[2]&&m.lerp(ly,an(J[2],J[2]*.55,lt)*.8)}let B=i.nearestPath(F,V,1);B.d<1&&m.lerp(gn("#a7cf78"),an(1,.6,B.d)*.35)}_[P*3]=m.r,_[P*3+1]=m.g,_[P*3+2]=m.b}let x=new be({vertexColors:!0,roughness:.95,metalness:0}),y=new ye(f,3),M=new ye(_,3),S=new Float32Array(f.length);for(let I=0;I<=c;I++)for(let w=0;w<=a;w++){let P=(g(w+1,I)-g(w-1,I))/(2*o),F=(g(w,I+1)-g(w,I-1))/(2*o),V=Math.hypot(P,1,F),N=(I*(a+1)+w)*3;S[N]=-P/V,S[N+1]=1/V,S[N+2]=-F/V}let b=new ye(S,3),v=new Te,E=28;v.name="terrain";for(let I=0;I<c;I+=E)for(let w=0;w<a;w+=E){let P=[],F=new An,V=new O;for(let et=I;et<Math.min(c,I+E);et++)for(let D=w;D<Math.min(a,w+E);D++){let X=et*(a+1)+D,z=X+1,H=X+a+1,Z=H+1;P.push(X,H,z,z,H,Z),F.expandByPoint(V.fromArray(f,X*3)),F.expandByPoint(V.fromArray(f,Z*3))}let N=new we;N.setAttribute("position",y),N.setAttribute("normal",b),N.setAttribute("color",M),N.setIndex(P),N.boundingSphere=F.getBoundingSphere(new si);let Y=new Nt(N,x);Y.receiveShadow=!0,v.add(Y)}return v}function Pl(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function jf(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),c=Pl(e,n),l=Pl(e+1,n),u=Pl(e,n+1),h=Pl(e+1,n+1);return c+(l-c)*o+(u-c)*a+(c-l-u+h)*o*a}function ed(){let{x0:i,x1:t}=Qf,e=t-i+40,n=34,s=new Un(e,n,100,44);s.rotateX(-Math.PI/2),s.translate((i+t)/2,0,8+n/2);let r=s.attributes.position.array,o=new Float32Array(s.attributes.position.count*3),a=gn("#5fc4cf"),c=gn("#1f6f9a"),l=new qt;for(let f=0;f<s.attributes.position.count;f++){let _=r[f*3],g=r[f*3+2]-bn(_);l.copy(a).lerp(c,an(.2,6,g)),o[f*3]=l.r,o[f*3+1]=l.g,o[f*3+2]=l.b}s.setAttribute("color",new ye(o,3));let u=new be({vertexColors:!0,transparent:!0,opacity:.9,roughness:.5,metalness:0}),h={value:0};u.onBeforeCompile=f=>{f.uniforms.uT=h,f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;
varying vec2 vSea;`).replace("#include <beginnormal_vertex>","vec3 objectNormal = normalize(vec3(-(0.024 * cos(position.x * 0.8 + uT * 0.9) + 0.0075 * cos(position.z * 1.1 - uT * 0.7 + position.x * 0.3)), 1.0, -0.0275 * cos(position.z * 1.1 - uT * 0.7 + position.x * 0.3)));").replace("#include <begin_vertex>",`#include <begin_vertex>
        vSea = position.xz;
        transformed.y += 0.03 * sin(position.x * 0.8 + uT * 0.9) + 0.025 * sin(position.z * 1.1 - uT * 0.7 + position.x * 0.3);`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT;
varying vec2 vSea;`).replace("#include <color_fragment>",`#include <color_fragment>
        float w1 = sin(vSea.y * 5.0 + 1.3 * sin(vSea.x * 0.9 + uT * 0.25) - uT * 0.9);
        float w2 = sin(vSea.x * 1.7 + vSea.y * 0.6 + uT * 0.2) * sin(vSea.x * 0.53 - 1.7);
        diffuseColor.rgb += 0.16 * smoothstep(0.93, 1.0, w1) * smoothstep(0.25, 0.8, w2);`)};let d=new Nt(s,u);d.name="sea",d.receiveShadow=!0;let p=[.1,.45].map((f,_)=>{let m=[];for(let y=i-10;y<=t+10;y+=.4)m.push(new O(y,.03,bn(y)+f));let g=new qr(new Hi(m),400,_?.035:.06,6,!1);g.scale(1,.25,1),g.translate(0,.02,0);let x=new Nt(g,new Hn({color:16055295,transparent:!0,opacity:.85,depthWrite:!1}));return d.add(x),x});return d.userData.update=f=>{h.value=f,p.forEach((_,m)=>{let g=f*.6+m*1.7;_.position.z=Math.sin(g)*.12,_.material.opacity=.45+.4*(.5+.5*Math.sin(g+1.2))})},d}var Qn={size:.84,title:.16,amount:.166,icon:.196,line:1.05,pillH:.186,pillPad:.05},sr=304,ds=sr/Qn.size,cy='"M PLUS Rounded 1c"',hy='"Hiragino Maru Gothic ProN", "Hiragino Sans", "Yu Gothic", "Meiryo", "Noto Sans JP", sans-serif',Nl=(i,t)=>`${t} ${(i*ds).toFixed(1)}px ${cy}, ${hy}`,nd={\u5730\u57DF\u30D5\u30EA\u30FC\u30DE\u30FC\u30B1\u30C3\u30C8:["\u5730\u57DF\u306E","\u30D5\u30EA\u30DE"],\u5C06\u6765\u306E\u4ED5\u4E8B\u3092\u6C7A\u3081\u308B:["\u4ED5\u4E8B\u3092","\u6C7A\u3081\u308B"],\u5C06\u6765\u306E\u4ED5\u4E8B\u3092\u9078\u3076:["\u4ED5\u4E8B\u3092","\u9078\u3076"],\u3061\u3087\u3063\u3068\u3057\u305F\u8D08\u308A\u7269:["\u3061\u3087\u3063\u3068","\u3057\u305F\u8D08\u308A\u7269"],\u6D77\u8FBA\u306E\u30EF\u30FC\u30AF\u30B7\u30E7\u30C3\u30D7:["\u6D77\u8FBA\u306E","\u30EF\u30FC\u30AF","\u30B7\u30E7\u30C3\u30D7"],\u6280\u80FD\u3092\u78E8\u304F:["\u6280\u80FD\u3092","\u78E8\u304F"],\u307E\u3061\u3092\u6B69\u304F:["\u307E\u3061\u3092","\u6B69\u304F"],\u751F\u6D3B\u9053\u5177\u306E\u6545\u969C:["\u751F\u6D3B\u9053\u5177","\u306E\u6545\u969C"],\u65B0\u3057\u3044\u6280\u80FD:["\u65B0\u3057\u3044","\u6280\u80FD"],\u99C5\u5468\u8FBA\u3067\u8CB7\u3044\u7269:["\u99C5\u5468\u8FBA\u3067","\u8CB7\u3044\u7269"],\u5730\u57DF\u30B5\u30FC\u30D3\u30B9:["\u5730\u57DF","\u30B5\u30FC\u30D3\u30B9"],\u897F\u938C\u5009\u99C5\u304B\u3089\u51FA\u767A:["\u897F\u938C\u5009\u99C5","\u304B\u3089\u51FA\u767A"],\u4E18\u3092\u4E0B\u308B\u7D66\u6599\u65E5:["\u4E18\u3092\u4E0B\u308B","\u7D66\u6599\u65E5"],\u5730\u57DF\u30B3\u30FC\u30B9\u5408\u6D41:["\u5730\u57DF\u30B3\u30FC\u30B9","\u5408\u6D41"],\u4E8C\u5EA6\u76EE\u306E\u4F4F\u307E\u3044\u70B9\u691C:["\u4E8C\u5EA6\u76EE\u306E","\u4F4F\u307E\u3044\u70B9\u691C"],\u307E\u3061\u3065\u304F\u308A\u682A:["\u307E\u3061","\u3065\u304F\u308A\u682A"],\u682A\u306E\u8FFD\u52A0\u53D6\u5F15:["\u682A\u306E","\u8FFD\u52A0\u53D6\u5F15"],\u8ECA\u306E\u30C8\u30E9\u30D6\u30EB:["\u8ECA\u306E","\u30C8\u30E9\u30D6\u30EB"],\u4F4F\u307E\u3044\u306E\u5099\u3048:["\u4F4F\u307E\u3044\u306E","\u5099\u3048"],\u3082\u3057\u3082\u306E\u5099\u3048:["\u3082\u3057\u3082\u306E","\u5099\u3048"]},uy="\u30FC\u3063\u3083\u3085\u3087\u30C3\u30E3\u30E5\u30E7\u3001\u3002\uFF09\u300D";function sd(i){if(nd[i])return nd[i];if(i.length<=5&&!/[のをに].{2,}$/.test(i.slice(1)))return[i];let t=null;for(let e=1;e<i.length;e++){let n=i.slice(0,e),s=i.slice(e);if(uy.includes(s[0]))continue;let o=(Math.max(0,n.length-5)+Math.max(0,s.length-5))*20+Math.abs(n.length-s.length)+(/[のをにとへ・]$/.test(n)?0:/^[のをに]/.test(s)?3:6)+(s.length<2?6:0);(!t||o<t.cost)&&(t={cost:o,l:[n,s]})}return t?t.l:[i]}var rd=(i,t=Il(null))=>i.type==="training"?i.cost?t.signed(-i.cost):"\u7814\u4FEE":Kf(i,t);function fy(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}var id=i=>i.stop?"#b62f22":i.type==="money"?i.delta>=0?"#14693a":"#b0301c":i.type==="pay"?"#14693a":"#3b4650";function dy(i,t,e,n,s){let r=n.event,o=Ri[ir(r)]||Ri.moneyPlus,a=sr,c=t+a/2,l=rd(r,s),u=r.type==="chance"&&l.includes(" / ")?l.split(" / "):null,h=sd(r.title),d=Qn.title*Qn.line*ds*(h.length>2||u?.95:1),p=h.length*d,f=Qn.pillH*ds*(u?.93:1),_=Qn.icon*ds*(u?.76:1),m=h.length>2||u?.006*ds:.026*ds,g=_+p+(u?f*2+m:f)+m*2,x=e+(a-g)/2;i.textBaseline="middle",i.fillStyle=o.ink,typeof window!="undefined"&&window.JGIcons&&window.JGIcons.draw(i,$f[r.type]||"star",c,x+_/2,_,o.ink),x+=_+m,i.textAlign="center",i.font=Nl(Qn.title,800);let y=0;for(let[v,E]of h.entries())i.fillText(E,c,x+d*(v+.5)+1),y=Math.max(y,i.measureText(E).width-a);x+=p+m;let M=Qn.pillPad*2*ds,S=(v,E,I)=>{i.font=Nl(Qn.amount,800);let w=i.measureText(v).width;return w+M>a*.96&&(i.font=Nl(Qn.amount*(a*.96-M)/w,800),w=i.measureText(v).width),i.fillStyle=E,fy(i,c-(w+M)/2,I,w+M,f,f*.3),i.fill(),i.fillStyle="#fff",i.fillText(v,c,I+f/2+2),w+M},b=u?Math.max(S(u[0],"#14693a",x),S(u[1],"#b0301c",x+f+m)):S(l,r.stop?id(r):o.pill||id(r),x);return Math.max(y,b-a)}var py=Math.PI/4+.2,Ll=i=>{for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i};function od(i,t,e){let n=i.length,s=Math.ceil(Math.sqrt(n)),r=Math.ceil(n/s),o=document.createElement("canvas");o.width=s*sr,o.height=r*sr;let a=o.getContext("2d"),c={overflow:[],webfont:!1,count:n},l=()=>{a.clearRect(0,0,o.width,o.height),c.overflow=[],i.forEach((S,b)=>{dy(a,b%s*sr,Math.floor(b/s)*sr,S.tile,e)>0&&c.overflow.push(S.tile.id)})};l();let u=new ri(o);u.colorSpace=en,u.anisotropy=t?t.capabilities.getMaxAnisotropy():4,u.premultiplyAlpha=!0;let h=!0;if(document.fonts&&document.fonts.load){let S=[...new Set(i.map(b=>b.tile.event.title+sd(b.tile.event.title).join("")+rd(b.tile.event,e)).join(""))].join("");document.fonts.load(Nl(Qn.title,800),S).then(b=>{h&&b.length&&(c.webfont=!0,l(),u.needsUpdate=!0)}).catch(()=>{})}let d=new Float32Array(n*12),p=new Float32Array(n*12),f=new Float32Array(n*8),_=[],m=i.map((S,b)=>{let v=Math.cos(Math.atan(S.slope||0)),E=Math.sin(Math.atan(S.slope||0)),I=b%s/s,w=1-Math.floor(b/s)/r,P=1/s,F=1/r;f.set([I,w-F,I+P,w-F,I+P,w,I,w],b*8),_.push(b*4,b*4+1,b*4+2,b*4,b*4+2,b*4+3);let V=[-S.fwd.x*E,v,-S.fwd.z*E];for(let N=0;N<4;N++)p.set(V,b*12+N*3);return{s:S,F:[S.fwd.x*v,E,S.fwd.z*v],R:[-S.fwd.z,0,S.fwd.x],yaw:Math.atan2(S.fwd.x,S.fwd.z),k:0,a:null}}),g=(S,b)=>{let v=Qn.size/2,E=Math.cos(S.a),I=Math.sin(S.a),{F:w,R:P,s:F}=S;[[-v,-v],[v,-v],[v,v],[-v,v]].forEach(([V,N],Y)=>{let et=V*E+N*I,D=N*E-V*I,X=b*12+Y*3;d[X]=F.pos.x+P[0]*et+w[0]*D,d[X+1]=F.pos.y+P[1]*et+w[1]*D,d[X+2]=F.pos.z+P[2]*et+w[2]*D})},x=new we;x.setAttribute("position",new ye(d,3)),x.setAttribute("normal",new ye(p,3)),x.setAttribute("uv",new ye(f,2)),x.setIndex(_);let y=new Nt(x,new be({map:u,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));y.name="tile-labels",y.receiveShadow=!0,y.frustumCulled=!1,y.renderOrder=2;let M=performance.now();return{mesh:y,info:c,marks:m,dispose(){h=!1},orient(S,b){let v=Math.atan2(S,b),E=performance.now(),I=Math.min(.1,(E-M)/1e3);M=E;let w=!1;m.forEach((P,F)=>{let V=Ll(P.yaw-v),N;P.s.free?N=V:((P.a==null||Math.abs(Ll(V-P.k*Math.PI/2))>py)&&(P.k=Math.round(V/(Math.PI/2))),N=P.k*Math.PI/2);let Y=P.a==null?0:Ll(N-P.a),et=P.a==null||P.s.free||Math.abs(Y)<.002?N:P.a+Y*(1-Math.exp(-9*I));(P.a==null||Math.abs(Ll(et-P.a))>1e-4)&&(P.a=et,g(P,F),w=!0)}),w&&(x.attributes.position.needsUpdate=!0)}}}var my=er+.18,gy=er/2+.012,ad=.03,rr=.12,ps=.016,ld=.034,cd=-bh-.02,xy=er*.74,po=class{constructor(){this.pos=[],this.col=[],this.idx=[]}add(t,e,n,s){return this.pos.push(t,e,n),s&&this.col.push(s.r,s.g,s.b),this.pos.length/3-1}geometry(){let t=new we;return t.setAttribute("position",new te(this.pos,3)),this.col.length&&t.setAttribute("color",new te(this.col,3)),t.setIndex(this.idx),t.computeVertexNormals(),t}};function _y(i,t,e,n,s){let r=n.length,o=i.pos.length/3;for(let a=0;a<=e;a++)for(let[c,l]of n){let u=t.atF(a/e,c);i.add(u.x,s(u)+l,u.z)}for(let a=0;a<e;a++)for(let c=0;c<r-1;c++){let l=o+a*r+c,u=l+1,h=l+r,d=h+1;i.idx.push(l,u,h,u,d,h)}}function Ah(i,t,e){let n=t.map(r=>r.pts.map(o=>i.add(o[0],o[1],o[2],r.c))),s=n[0].length;for(let r=0;r+1<n.length;r++)if(!t[r+1].seam)for(let o=0;o<s;o++){let a=(o+1)%s,c=n[r][o],l=n[r][a],u=n[r+1][o],h=n[r+1][a];i.idx.push(c,u,l,l,u,h)}e(n[n.length-1],s)}var Dl=(i,t,e=1)=>{let n=new qt(i),s={};return n.getHSL(s),n.setHSL(s.h,Math.min(1,s.s*e),Math.max(0,Math.min(1,s.l+t)))};function hd(i,t){let e=new Te;e.name="ribbon";let n=new Map;for(let f of i.tiles){let _=i.prev.get(f.id).length,m=f.next.length,g=i.street||f.event.stop||!_||!m;(_!==1||m!==1||f.event.stop)&&n.set(f.id,g?xy:er*.62)}let s=f=>Ri[ir(f.event)]||Ri.moneyPlus,r=new po,o=my/2,a=[[-o-.03,-Ze-.05],[-o-.012,-.035],[-o,-.01],[-o+.02,0],[0,0],[o-.02,0],[o,-.01],[o+.012,-.035],[o+.03,-Ze-.05]];for(let f of i.edges){let _=[f.from,f.to].filter(m=>n.has(m)).map(m=>[i.tilePos(m),n.get(m)]);_y(r,f,Math.max(16,Math.ceil(f.arc/.045)),a,m=>{let g=m.y;for(let[x,y]of _){let M=Math.max(0,Math.min(1,(Math.hypot(m.x-x.x,m.z-x.z)-y-.1)/.45));g>x.y-.012&&(g=x.y-.012+(g-x.y+.012)*M)}return g+Eh})}let c=(f,_,m,g=56)=>Array.from({length:g},(x,y)=>{let M=y/g*Math.PI*2;return[f.x+Math.cos(M)*_,m,f.z+Math.sin(M)*_]}),l=f=>(_,m)=>{for(let g=1;g<m-1;g++)f.idx.push(_[0],_[g+1],_[g])};for(let[f,_]of n){let m=i.tilePos(f),g=_+(i.street?.12:.09),x=m.y+Eh;Ah(r,[[g+.03,-Ze-.05],[g+.012,-.035],[g,-.01],[g-.02,.001]].map(([y,M])=>({pts:c(m,y,x+M)})),l(r))}let u=new po,h=[];for(let f of i.tiles){let _=i.tilePos(f.id),m=s(f),g=Dl(m.fill,-.02,1.16),x=Dl(m.fill,-.2),y=Dl(m.fill,-.07),M=Dl(m.fill,-.1);if(n.has(f.id)){let J=n.get(f.id),lt=_.y+Ze,st=m.border?new qt(m.border):null,pt=[{pts:c(_,J,lt+cd),c:x},{pts:c(_,J,lt-ps*.8),c:x},{pts:c(_,J-ps,lt),c:y},{pts:c(_,J-ps,lt),c:st||M,seam:!0}],zt=st?.066:ps+ld;pt.push({pts:c(_,J-zt,lt),c:st||M},{pts:c(_,J-zt,lt),c:g,seam:!0}),Ah(u,pt,l(u)),h.push({tile:f,pos:{x:_.x,y:lt+.004,z:_.z},fwd:i.tangent.get(f.id),slope:0,free:!0});continue}let S=i.edge(i.prev.get(f.id)[0],f.id),b=i.edge(f.id,f.next[0]),v=n.get(S.from),E=n.get(b.to),I=v?Math.min(.85*S.arc,v+.045):S.arc/2+ad,w=E?Math.max(.15*b.arc,b.arc-E-.045):b.arc/2-ad,P=S.arc-I,F=P+w,V=i.slope.get(f.id),N=(J,lt)=>{let st=J<=P?S.atF((I+J)/S.arc,lt):b.atF((J-P)/b.arc,lt);return i.street&&(st.y=_.y+V*(J-P)),st},Y=[];for(let J=0;J<=7;J++)Y.push(rr*(1-Math.cos(J/7*Math.PI/2)));let et=Math.max(6,Math.ceil((F-rr*2)/.05));for(let J=1;J<et;J++)Y.push(rr+(F-rr*2)*J/et);for(let J=7;J>=0;J--)Y.push(F-rr*(1-Math.cos(J/7*Math.PI/2)));let D=(J,lt)=>{let st=rr-J,pt=zt=>Y.map(se=>{let Bt=J+(F-J*2)*(se/F),$t=Math.min(Bt-J,F-J-Bt),Kt=$t<st?st-Math.sqrt(Math.max(0,st*st-(st-$t)**2)):0,ct=N(Bt,zt*(gy-J-Kt));return[ct.x,ct.y+Ze+lt,ct.z]});return pt(-1).concat(pt(1).reverse())},X=D(ps,0),z=D(ps+ld,0);Ah(u,[{pts:D(0,cd),c:x},{pts:D(0,-ps*.8),c:x},{pts:X,c:y},{pts:X,c:M,seam:!0},{pts:z,c:M},{pts:z,c:g,seam:!0}],(J,lt)=>{for(let st=0;st<lt/2-1;st++){let pt=J[st],zt=J[st+1],se=J[lt-1-st],Bt=J[lt-2-st];u.idx.push(pt,se,zt,se,Bt,zt)}});let H=i.corners.get(f.id),Z=N(F/2,0),at=F/2<=P?S.dirF((I+F/2)/S.arc):b.dirF((F/2-P)/b.arc);H&&(Z.x=H.V.x+H.inward.x*.07,Z.z=H.V.z+H.inward.z*.07,Z.y=_.y);let mt=H?{x:Math.round(S.dirF(.5).x*1e6)/1e6,z:S.dirF(.5).z}:at,B=i.street?V:(N(F/2+.2,0).y-N(F/2-.2,0).y)/.4;h.push({tile:f,pos:{x:Z.x,y:Z.y+Ze+.004,z:Z.z},fwd:mt,slope:B,free:!1})}let d=(f,_)=>{let m=new Nt(f.geometry(),_);return m.receiveShadow=!0,m.castShadow=!0,e.add(m),m};if(d(r,new be({color:14863260,roughness:.9})).name="under",d(u,new be({vertexColors:!0,roughness:.7})).name="plates",i.fences.length){let f=new po,_=[[-.013,.1],[-.013,.13],[.013,.13],[.013,.1],[-.013,.1]],m=[...n].map(([x,y])=>[i.tilePos(x),y+.17]);for(let[x,y]of i.fences)for(let M=0;M+1<x.length;M++){let S=i.edge(x[M],x[M+1]),b=y*(o+.07),v=I=>{let w=S.atF(I,b);return m.every(([P,F])=>Math.hypot(w.x-P.x,w.z-P.z)>F)},E=Math.ceil(S.arc/.06);for(let I=0;I<E;I++)if(!(!v(I/E)||!v((I+1)/E))){for(let w of[0,-.055]){let P=f.pos.length/3;for(let F of[I/E,(I+1)/E])for(let[V,N]of _){let Y=S.atF(F,b+V);f.add(Y.x,Y.y+N+w+Ze-.05,Y.z)}for(let F=0;F<4;F++)f.idx.push(P+F,P+F+1,P+F+5,P+F+1,P+F+6,P+F+5)}if(I%5===0){let w=S.atF(I/E,b),P=.022,F=f.pos.length/3;for(let V of[-.12,Ze+.105])for(let[N,Y]of[[-P,-P],[P,-P],[P,P],[-P,P]])f.add(w.x+N,w.y+V,w.z+Y);for(let V=0;V<4;V++){let N=(V+1)%4;f.idx.push(F+V,F+V+4,F+N,F+N,F+V+4,F+N+4)}f.idx.push(F+4,F+6,F+5,F+4,F+7,F+6)}}}let g=d(f,new be({color:12160867,roughness:.9,flatShading:!0}));g.name="fence",g.castShadow=!0}let p=od(h,t,Il(i.def));return e.add(p.mesh),{group:e,spots:h,labels:p,orient:p.orient,dispose:p.dispose}}var mo=new O;function Wn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;mo.copy(t),mo[n]=0,mo.normalize();let l=.5*o/(o+a),u=1-mo.angleTo(i)/c;return Math.sign(mo[e])===1?u*l:a/(o+a)+l+l*(1-u)}var ui=class i extends Je{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new O,l=new O,u=new O(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,f=h.length/6,_=new O,m=.5/o;for(let g=0,x=0;g<h.length;g+=3,x+=2)switch(c.fromArray(h,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[g+0]=u.x*Math.sign(c.x)+l.x*r,h[g+1]=u.y*Math.sign(c.y)+l.y*r,h[g+2]=u.z*Math.sign(c.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/f)){case 0:_.set(1,0,0),p[x+0]=Wn(_,l,"z","y",r,n),p[x+1]=1-Wn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),p[x+0]=1-Wn(_,l,"z","y",r,n),p[x+1]=1-Wn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),p[x+0]=1-Wn(_,l,"x","z",r,t),p[x+1]=Wn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),p[x+0]=1-Wn(_,l,"x","z",r,t),p[x+1]=1-Wn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),p[x+0]=1-Wn(_,l,"x","y",r,t),p[x+1]=1-Wn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),p[x+0]=Wn(_,l,"x","y",r,t),p[x+1]=1-Wn(_,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function go(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new we;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,p=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(e){let u=0,h=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let f=0;f<p.count;++f)h.push(p.getX(f)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(let u in r){let h=ud(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let p=[];for(let _=0;_<o[u].length;++_)p.push(o[u][_][d]);let f=ud(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(f)}}}return c}function ud(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new ye(o,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/e;for(let d=0,p=u.count;d<p;d++)for(let f=0;f<e;f++){let _=u.getComponent(d,f);a.setComponent(d+h,f,_)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function Rh(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),c=[],l=new Map,u=[],h=["getX","getY","getZ","getW"],d=t*.5,p=Math.log10(1/t),f=Math.pow(10,p),_=d*f;for(let g=0;g<r;g++){let x=n?n.getX(g):g,y="";for(let M=0,S=a.length;M<S;M++){let b=a[M],v=i.getAttribute(b),E=v.itemSize;for(let I=0;I<E;I++)y+=`${Math.trunc(v[h[I]](x)*f+_)},`}y in e?u.push(e[y]):(c.push(x),e[y]=o,u.push(o),o++)}let m=i.clone();for(let g in i.attributes)m.setAttribute(g,fd(i.attributes[g],c,l));for(let g in i.morphAttributes)m.morphAttributes[g]=i.morphAttributes[g].map(x=>fd(x,c,l));return m.setIndex(u),m}function fd(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?e.get(s):void 0;if(o===void 0){let c=new s.array.constructor(t.length*r);for(let l=0;l<t.length;l++)for(let u=0;u<r;u++)c[l*r+u]=s.array[t[l]*r+u];o=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&e.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var Ne=(i,t={})=>new be(Object.assign({color:i,roughness:.82,metalness:0},t));function Ce(i,t,e,n=.03,s=2){let r=Math.max(.001,Math.min(n,i/2-.001,t/2-.001,e/2-.001));return new ui(i,t,e,s,r)}function ms(i){let t=i.map(e=>{let n=e.index?e.toNonIndexed():e.clone();for(let s of Object.keys(n.attributes))s!=="position"&&s!=="normal"&&n.deleteAttribute(s);return n.attributes.normal||n.computeVertexNormals(),n});return go(t,!1)}function ar(){let t=new pn;t.moveTo(-.5,0),t.lineTo(0,1),t.lineTo(.5,0),t.lineTo(.5-.12*.9,0),t.lineTo(0,1-.12*1.6),t.lineTo(-.5+.12*.9,0),t.closePath();let e=new Mn(t,{depth:1,bevelEnabled:!0,bevelThickness:.02,bevelSize:.015,bevelSegments:2,curveSegments:1});return e.translate(0,0,-.5),e}function lr(){let i=new pn;i.moveTo(-.5,0),i.lineTo(0,1),i.lineTo(.5,0),i.closePath();let t=new Mn(i,{depth:1,bevelEnabled:!1});return t.translate(0,0,-.5),t}function Bl(i=.36){let t=i/2,e=[-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,.5,0,1,-t,0,1,t],n=[0,4,1,1,4,5,1,5,2,2,5,3,3,5,4,3,4,0,0,1,2,0,2,3],s=new we;s.setAttribute("position",new te(e,3)),s.setIndex(n);let r=s.toNonIndexed();r.computeVertexNormals();let o=Ce(1,.07,1,.03,2);return o.translate(0,0,0),ms([r,o])}function fi(i,t,e,n=.18){let s=new pn,r=10,o=[];for(let h=0;h<=r;h++){let d=h/r,p=i/2*(1-d),f=e*Math.pow(d,1.7)+n*e*Math.pow(1-d,3)*.6;o.push([p,f])}let a=e*.12;s.moveTo(-o[0][0],o[0][1]);for(let h=1;h<=r;h++)s.lineTo(-o[h][0],o[h][1]);for(let h=r-1;h>=0;h--)s.lineTo(o[h][0],o[h][1]);for(let h=0;h<=r;h++)s.lineTo(o[h][0]*.97,o[h][1]-a);for(let h=r-1;h>=0;h--)s.lineTo(-o[h][0]*.97,o[h][1]-a);s.closePath();let c=new Mn(s,{depth:t,bevelEnabled:!0,bevelThickness:.02,bevelSize:.012,bevelSegments:2,curveSegments:2});c.translate(0,a,-t/2);let l=c.attributes.position;for(let h=0;h<l.count;h++){let d=l.getZ(h),p=l.getX(h),f=Math.pow(Math.abs(d)/(t/2+.02),4),_=Math.pow(Math.abs(p)/(i/2+.02),4);l.setY(h,l.getY(h)+n*e*.35*f*(.4+_))}c.computeVertexNormals();let u=Ce(Math.max(.035,i*.07),Math.max(.025,e*.16),t*.94,.012);return u.translate(0,e+a*.9,0),ms([c,u])}function or(i,t,e,n,s=1,r=1){let o=new Rn(i,r);return o.scale(1,s,1),o.translate(t,e,n),o}function gd(i){let t=ms(i);t.deleteAttribute("normal");let e=Rh(t,1e-4);return e.computeVertexNormals(),e}function Ch(i=0){let t=yy(i+11),e=[or(.78,0,0,0,.92)];for(let n=0;n<4;n++){let s=n/4*Math.PI*2+t()*.8;e.push(or(.5+t()*.12,Math.cos(s)*.48,.05+t()*.25,Math.sin(s)*.48,.9))}return e.push(or(.5,0,.42,0,.9)),gd(e)}function xd(){let i=new Gn(.5,.7,12,1);i.translate(0,.35,0);let t=new Gn(.38,.6,12,1);return t.translate(0,.72,0),ms([i,t])}function _d(){return gd([or(.6,0,0,0,.42),or(.45,.42,.28,.1,.4),or(.4,-.35,.45,-.05,.4)])}function zl(){let i=new Se(.6,1,1,7,1);return i.translate(0,.5,0),i}function yd(i=1,t="#d2402f",e="#2b2b2b"){let n=new Te,s=Ne(t,{roughness:.6}),r=Ne(e,{roughness:.5});for(let f of[-.42,.42]){let _=new Nt(new Se(.045,.055,.92,12),s);_.position.set(f,.46,0),_.rotation.z=-f*.06,n.add(_);let m=new Nt(new Se(.07,.075,.07,12),r);m.position.set(f,.035,0),n.add(m)}let o=new pn,a=.68,c=12,l=[];for(let f=0;f<=c;f++){let _=-a+2*a*f/c;l.push([_,.075+Math.pow(Math.abs(_)/a,3)*.09])}o.moveTo(l[0][0],l[0][1]);for(let[f,_]of l)o.lineTo(f,_);for(let f=c;f>=0;f--){let[_,m]=l[f];o.lineTo(_*.96,m-.075+(Math.abs(_)>a*.9?.02:0))}o.closePath();let u=new Nt(new Mn(o,{depth:.12,bevelEnabled:!0,bevelThickness:.01,bevelSize:.01,bevelSegments:2}),r);u.position.set(0,.93,-.06),n.add(u);let h=new Nt(Ce(1.18,.06,.1,.02),s);h.position.y=.93,n.add(h);let d=new Nt(Ce(1.05,.055,.07,.02),s);d.position.y=.74,n.add(d);let p=new Nt(Ce(.12,.16,.04,.015),r);return p.position.y=.84,n.add(p),n.scale.setScalar(i),n.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.receiveShadow=!0)}),n}function vd(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d");t.fillStyle="#fbf7ec",t.beginPath(),t.arc(64,64,60,0,Math.PI*2),t.fill(),t.strokeStyle="#3a3a3a",t.lineWidth=6,t.stroke(),t.lineCap="round";for(let n=0;n<12;n++){let s=n/12*Math.PI*2;t.lineWidth=4,t.beginPath(),t.moveTo(64+Math.sin(s)*46,64-Math.cos(s)*46),t.lineTo(64+Math.sin(s)*54,64-Math.cos(s)*54),t.stroke()}t.lineWidth=6,t.beginPath(),t.moveTo(64,64),t.lineTo(90,46),t.stroke(),t.lineWidth=4,t.beginPath(),t.moveTo(64,64),t.lineTo(58,20),t.stroke();let e=new ri(i);return e.colorSpace=en,e}function Md(){let i=document.createElement("canvas");i.width=256,i.height=160;let t=i.getContext("2d");t.fillStyle="#cfae7f",t.fillRect(0,0,256,160);for(let n=0;n<400;n++)t.fillStyle=`rgba(120,90,50,${Math.random()*.08})`,t.fillRect(Math.random()*256,Math.random()*160,3,3);t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=3;for(let n of[0,12])t.beginPath(),t.roundRect(30+n,24+n,196-2*n,112-2*n,56-n),t.stroke();let e=new ri(i);return e.colorSpace=en,e}function yy(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var dd=8,Ul=new qt,xo=new O,Fl=new O,pd=new de,vy=new kn,My=new fn,Sy=new O,by=new O,md=new ie;function Tn(i){let t=i.index?i.toNonIndexed():i.clone();for(let n of Object.keys(t.attributes))n!=="position"&&n!=="normal"&&t.deleteAttribute(n);t.attributes.normal||t.computeVertexNormals();let e=Rh(t,1e-4);return{pos:e.attributes.position.array,nor:e.attributes.normal.array,idx:e.index.array}}var Ol=class{constructor(){this.cells=new Map,this.tris=0}add(t,e,n,s,r,o=1,a=1,c=1,l=0,u=0){pd.compose(by.set(n,s,r),vy.setFromEuler(My.set(0,l,0)),Sy.set(o,a,c)),this.addM(t,e,pd,u)}addM(t,e,n,s=0){let r=n.elements,o=Math.floor(r[12]/dd)+","+Math.floor(r[14]/dd),a=this.cells.get(o);a||this.cells.set(o,a={parts:[],nv:0,ni:0}),md.getNormalMatrix(n);let c=t.pos.length/3,l=new Float32Array(c*3),u=new Int8Array(c*4),h=1/0,d=-1/0;for(let _=0;_<c;_++)xo.fromArray(t.pos,_*3).applyMatrix4(n).toArray(l,_*3),Fl.fromArray(t.nor,_*3).applyMatrix3(md).normalize(),u[_*4]=Fl.x*127,u[_*4+1]=Fl.y*127,u[_*4+2]=Fl.z*127,xo.y<h&&(h=xo.y),xo.y>d&&(d=xo.y);let p=t.idx,f=[];for(let _=0;_<p.length;_+=3){let m=p[_]*3,g=p[_+1]*3,x=p[_+2]*3,y=l[g]-l[m],M=l[g+1]-l[m+1],S=l[g+2]-l[m+2],b=l[x]-l[m],v=l[x+1]-l[m+1],E=l[x+2]-l[m+2],I=M*E-S*v,w=S*b-y*E,P=y*v-M*b,F=Math.hypot(I,w,P);F>1e-12&&w/F>-.55&&f.push(p[_],p[_+1],p[_+2])}Ul.set(e),a.parts.push({pos:l,nor:u,idx:f,col:[Ul.r*255,Ul.g*255,Ul.b*255],sway:s,y0:h,y1:d}),a.nv+=c,a.ni+=f.length,this.tris+=f.length/3}addMesh(t,e){return!t.isMesh||t.isInstancedMesh||!t.material||t.material.map||t.material.transparent||t.material.vertexColors||t.material.side===$e||t.material.isMeshBasicMaterial?!1:(t.updateWorldMatrix(!0,!1),this.addM(Tn(t.geometry),e||t.material.color,t.matrixWorld),!0)}build(t){let e=[];for(let n of this.cells.values()){let s=new Float32Array(n.nv*3),r=new Int8Array(n.nv*4),o=new Uint8Array(n.nv*4),a=new Float32Array(n.nv),c=new Uint32Array(n.ni),l=0,u=0;for(let p of n.parts){s.set(p.pos,l*3),r.set(p.nor,l*4);let f=p.pos.length/3,_=p.y1-p.y0||1;for(let m=0;m<f;m++){let g=(p.pos[m*3+1]-p.y0)/_,x=p.sway?.86+.2*g:1;for(let y=0;y<3;y++)o[(l+m)*4+y]=Math.min(255,p.col[y]*x);o[(l+m)*4+3]=255,a[l+m]=p.sway*g}for(let m=0;m<p.idx.length;m++)c[u+m]=p.idx[m]+l;l+=f,u+=p.idx.length}let h=new we;h.setAttribute("position",new ye(s,3)),h.setAttribute("normal",new ye(r,4,!0)),h.setAttribute("color",new ye(o,4,!0)),h.setAttribute("aSway",new ye(a,1)),h.setIndex(new ye(c,1)),h.computeBoundingSphere();let d=new Nt(h,t);d.castShadow=d.receiveShadow=!0,d.matrixAutoUpdate=!1,e.push(d)}return this.cells.clear(),e}};function Zi(i,t){let e=[];i.updateMatrixWorld(!0);let n=i.matrixWorld.clone().invert();i.traverse(r=>{if(!r.isMesh)return;let o=Tn(r.geometry),a=new we,c=o.pos.length/3,l=new Float32Array(c*3),u=r.material.color;a.setAttribute("position",new ye(o.pos.slice(),3)),a.setAttribute("normal",new ye(o.nor.slice(),3));for(let h=0;h<c;h++)l[h*3]=u.r,l[h*3+1]=u.g,l[h*3+2]=u.b;a.setAttribute("color",new ye(l,3)),a.setIndex(new ye(new Uint32Array(o.idx),1)),a.applyMatrix4(n.clone().multiply(r.matrixWorld)),e.push(a)});let s=new Nt(go(e,!1),t||new be({vertexColors:!0,roughness:.42,metalness:.08}));return s.castShadow=!0,s}var ve={cream:"#f1e8d4",white:"#f7f5ef",vermilion:"#d4452f",copper:"#4d8a76",tile:"#474b52",wood:"#7a4f33",stone:"#bdb6a6",glass:"#5a83a0",bronze:"#5f8a78",brick:"#7a3e33"},kt=(i,t,e,n)=>Math.max(i,t,e)>.7&&Math.min(i,t,e)>.2?Ce(i,t,e,n,2):Math.min(i,t,e)<.045?new Je(i,t,e):Ce(i,t,e,n,1),Ih=new Map;function gs(i,t){let e=i+JSON.stringify(t||{});return Ih.has(e)||Ih.set(e,Ne(i,t)),Ih.get(e)}function Sd(i){let{group:t,H:e,occupy:n,label:s,L:r}=i,o=(d,p,f,_,m,g=0,x)=>{let y=new Nt(d,typeof p=="string"?gs(p,x):p);return y.position.set(f,_,m),y.rotation.y=g,y.castShadow=!0,y.receiveShadow=!0,t.add(y),y},a=(d,p,f)=>(_,m)=>[d+Math.cos(f)*_+Math.sin(f)*m,p-Math.sin(f)*_+Math.cos(f)*m],c=(d,p,f=.22,_="#5f9e4e")=>{let m=e(d,p);o(zl().scale(.05,f*1.3,.05),"#7a5a3c",d,m,p),o(Ch(Math.floor(d*7+p*13)).scale(f,f*.9,f),_,d,m+f*1.6,p)};{let[d,p]=r.scenery.kamakura,f=.06,_=a(d,p,f),m=e(d,p);o(kt(.9,.48,1.75,.05),ve.cream,d,m+.24,p,f),o(Bl(.9).scale(1.02,.26,1.88),"#9b4c3b",d,m+.48,p,f),o(kt(.05,.035,.8,.015),"#6e3226",d,m+.745,p,f);for(let M of[-1,1])for(let S of[-1,0,1]){let[b,v]=_(M*.27,S*.42);o(kt(.1,.1,.12,.02),ve.cream,b,m+.6,v,f),o(kt(.012,.06,.07,.004),ve.glass,..._(M*.326,S*.42).flatMap((E,I)=>I===0?[E,m+.6]:[E]),f,{roughness:.2}),o(ar().scale(.13,.07,.17),"#6e3226",b,m+.65,v,f+Math.PI/2)}for(let M=-2;M<=2;M++){let[S,b]=_(.452,M*.3);o(kt(.02,.2,.16,.01),ve.glass,S,m+.27,b,f,{roughness:.2,metalness:.2})}{let[M,S]=_(.58,.2);o(kt(.3,.04,.8,.02),"#6b6f75",M,m+.38,S,f);for(let b of[-.35,.35]){let[v,E]=_(.7,.2+b);o(new Se(.015,.015,.36,8),"#6b6f75",v,m+.18,E)}}{let[M,S]=_(.5,-.1);o(ar().scale(.62,.22,.36),ve.brick,M,m+.48,S,f+Math.PI/2),o(lr().scale(.58,.19,.3),ve.cream,M,m+.48,S,f+Math.PI/2)}{let[M,S]=_(1,-.62),b=e(M,S);o(kt(.22,1.05,.22,.04),ve.cream,M,b+.525,S,f),o(kt(.26,.06,.26,.02),"#d9cdb4",M,b+1.05,S,f);let v=new Gn(.2,.34,4,1);v.rotateY(Math.PI/4),o(v,ve.brick,M,b+1.08+.17,S,f);let E=new be({map:vd(),roughness:.6});for(let I=0;I<4;I++){let w=f+I*Math.PI/2,P=new Nt(new ks(.075,24),E);P.position.set(M+Math.sin(w)*.112,b+.9,S+Math.cos(w)*.112),P.rotation.y=w,t.add(P)}n(M,S,.2)}let g=-1.1;o(kt(.26,.1,3,.03),"#c9c4b8",g-.38,e(g-.38,p)+.05,p+.4,.02),o(kt(.32,.03,2.6,.015),"#7c8790",g-.38,e(g-.38,p)+.42,p+.4,.02);for(let M=-1;M<=1;M++)o(new Se(.015,.015,.32,6),"#7c8790",g-.38,e(g-.38,p)+.26,p+.4+M*1);t.add(i.train(g,p+1.4,Math.PI+.02,4,"#f2ede2","#2f5fa8"));let[x,y]=_(.85,.3);o(kt(.55,.025,1.4,.01),"#cfc9bb",x,e(x,y)+.012,y,f),o(kt(.16,.16,.5,.05),"#ffffff",x-.05,e(x,y)+.1,y+.35,f),o(kt(.162,.05,.5,.02),"#2f9a5e",x-.05,e(x,y)+.06,y+.35,f);for(let M of[-.3,-.55])o(kt(.1,.08,.18,.03),"#f2c230",x+.1,e(x,y)+.05,y+M,f);c(x+.15,y+.05,.13),n(d,p,1.25),n(x,y,.6),s("\u938C\u5009\u99C5",d,m+1.5,p)}{let[d,p]=r.scenery.stationWest,f=i.monoY(d,p),_=i.monoDir(d,p),m=Math.atan2(_.x,_.z),g=a(d,p,m),x=f-.78;o(kt(.9,.08,1.9,.03),"#e8e4da",d,x,p,m);for(let E of[-1,1]){let[I,w]=g(E*.42,0);o(kt(.03,.22,1.85,.012),"#a9c4cf",I,x+.15,w,m,{transparent:!0,opacity:.6,roughness:.1})}let y=new Se(.5,.5,2,24,1,!0,-Math.PI/2,Math.PI);y.rotateZ(Math.PI/2),y.rotateY(Math.PI/2),o(y,"#2f7d74",d,f-.05,p,m,{side:$e,roughness:.55}).scale.set(1,.55,1);for(let[E,I]of[[-.4,-.8],[.4,-.8],[-.4,.8],[.4,.8]]){let[w,P]=g(E,I),F=e(w,P);o(kt(.1,x-F,.1,.03),"#c7cbd1",w,(F+x)/2,P)}let[S,b]=g(.75,.3),v=e(S,b);o(kt(.36,x-v+.2,.5,.05),"#e9e6df",S,(v+x+.2)/2,b,m),o(kt(.42,.04,.56,.02),"#2f7d74",S,x+.22,b,m),n(d,p,.6),n(S,b,.35),s("\u897F\u938C\u5009\u99C5",d,f+.55,p)}{for(let[_,m]of[[8.2,.78],[4.9,.68],[.35,.62]]){let g=yd(m);g.position.set(4.95,e(4.95,_),_),t.add(g)}{let g=new Nt(new ks(.62,40),gs("#5aaec0",{roughness:.2,metalness:.1}));g.scale.set(1,.68,1),g.rotation.x=-Math.PI/2,g.position.set(6.15,e(6.15,.55)+.03,.55),t.add(g);let x=new Nt(new Ws(.62,.03,6,40),gs(ve.stone));x.scale.set(1,.68,1),x.rotation.x=-Math.PI/2,x.position.copy(g.position),t.add(x),c(6.15+.1,.55,.12,"#ffb7c9");let y=new Nt(new Ws(.22,.03,6,16,Math.PI),gs(ve.vermilion));y.position.set(4.95+.55,e(4.95+.55,.55)+.02,.55),y.rotation.y=Math.PI/2,y.scale.set(1,.6,1.6),t.add(y),n(6.15,.55,.7)}{let g=e(4.95,-.45);o(kt(.62,.08,.46,.02),"#d8cfbf",4.95,g+.04,-.45);for(let[x,y]of[[-.26,-.18],[.26,-.18],[-.26,.18],[.26,.18]])o(new Se(.018,.018,.26,8),ve.vermilion,4.95+x,g+.21,-.45+y);o(fi(.6,.78,.22),ve.copper,4.95,g+.32,-.45,Math.PI/2)}let p=-1.75,f=e(4.95,p)+.05;{let x=e(4.95,-.85);for(let y=0;y<9;y++){let M=y/8,S=-.85+(-1.3- -.85)*M,b=x+(f-x)*M;o(kt(.5,Math.max(.04,b-x+.04),.07,.01),ve.stone,4.95,(x+b)/2,S)}}o(kt(2.3,.14,1.3,.04),"#cfc6b4",4.95,f-.02,p-.15);{o(kt(.7,.36,.3,.02),ve.vermilion,4.95,f+.18,-1.42),o(kt(.26,.26,.32,.01),"#2b2b2b",4.95,f+.13,-1.42);for(let m of[-.24,.24])o(kt(.14,.18,.31,.01),"#f4eedf",4.95+m,f+.2,-1.42);o(fi(.44,.84,.12,.12),ve.copper,4.95,f+.36,-1.42,Math.PI/2),o(kt(.56,.2,.24,.02),ve.vermilion,4.95,f+.56,-1.42),o(fi(.42,.74,.22),ve.copper,4.95,f+.66,-1.42,Math.PI/2);for(let m of[-1,1])o(kt(.62,.18,.12,.02),ve.vermilion,4.95+m*.72,f+.09,-1.42),o(kt(.6,.1,.125,.01),"#f4eedf",4.95+m*.72,f+.1,-1.42),o(fi(.26,.66,.07,.08),ve.copper,4.95+m*.72,f+.18,-1.42,Math.PI/2),o(kt(.12,.18,.62,.02),ve.vermilion,4.95+m*1.02,f+.09,-1.42-.36),o(fi(.26,.66,.07,.08),ve.copper,4.95+m*1.02,f+.18,-1.42-.36,0)}{o(kt(1,.36,.44,.02),ve.vermilion,4.95,f+.18,-2);for(let m=-2;m<=2;m++)o(kt(.14,.2,.02,.005),"#f4eedf",4.95+m*.19,f+.2,-2+.23);o(fi(.62,1.16,.28),ve.copper,4.95,f+.36,-2,Math.PI/2)}n(4.95,-1.55,1.4),n(4.95,-.45,.45),s("\u9DB4\u5CA1\u516B\u5E61\u5BAE",4.95,f+1.35,-1.6)}{let f=e(-2.4,6.4),_=.15,m=gs(ve.bronze,{roughness:.5,metalness:.35});o(kt(.95,.1,.85,.03),ve.stone,-2.4,f+.05,6.4,_),o(new Se(.42,.46,.12,24),"#9f998a",-2.4,f+.16,6.4);let g=new Te,x=(y,M,S,b,v=1,E=1,I=1)=>{let w=new Nt(y,m);return w.position.set(M,S,b),w.scale.set(v,E,I),w.castShadow=!0,g.add(w),w};x(new We(.36,28,16),0,.12,.06,1.25,.36,.85);for(let y of[-1,1])x(new We(.13,20,12),y*.3,.12,.2,1.2,.6,1);x(new We(.23,28,18),0,.37,-.05,1.08,1.2,.74),x(new We(.19,24,14),0,.5,-.07,1.5,.55,.85),x(new We(.11,18,10),0,.2,.18,1.35,.45,.8),x(new We(.115,24,16),0,.71,-.03,1,1.12,1),x(new Rn(.11,2),0,.76,-.045,1.04,.85,1.02),x(new We(.055,16,10),0,.84,-.05,1.1,.8,1.1);for(let y of[-1,1])x(new Ei(.02,.1,4,8),y*.112,.68,-.02);g.position.set(-2.4,f+.22,6.4),g.rotation.y=_,g.scale.setScalar(1.25),t.add(g),n(-2.4,6.4,.8),s("\u9577\u8C37\u306E\u5927\u4ECF",-2.4,f+1.35,6.4)}{let f=new We(1,48,24,0,Math.PI*2,0,Math.PI/2),_=f.attributes.position,m=[];for(let v=0;v<_.count;v++){let E=_.getX(v),I=_.getY(v),w=_.getZ(v),P=1+.08*Math.sin(E*7+w*5)+.05*Math.sin(w*11);_.setXYZ(v,E*P,I*P,w*P);let F=new qt(I<.18?"#b9a98a":I<.3?"#8aa35a":"#4f8a45");m.push(F.r,F.g,F.b)}f.setAttribute("color",new te(m,3)),f.computeVertexNormals();let g=new Nt(f,Ne("#ffffff",{vertexColors:!0,roughness:.95}));g.scale.set(2.1,.95,1.5),g.position.set(-20.5,-.12,14.4),g.castShadow=g.receiveShadow=!0,t.add(g);let x=Ey(5);for(let v=0;v<26;v++){let E=x()*Math.PI*2,I=Math.sqrt(x())*.85,w=-20.5+Math.cos(E)*I*2,P=14.4+Math.sin(E)*I*1.4,F=-.12+.95*Math.sqrt(Math.max(0,1-I*I))-.05,V=.16+x()*.1;o(_d().scale(V,V,V),x()<.5?"#3f7d43":"#4f8f4a",w,F+V*.6,P,x()*6)}let y=.83;o(new Se(.035,.07,1,16),"#e8e8e6",-20.5+.2,y+.5,14.4-.1),o(new Se(.17,.12,.08,24),"#d8dade",-20.5+.2,y+.98,14.4-.1),o(new Se(.06,.06,.12,16),"#bfe3f2",-20.5+.2,y+1.08,14.4-.1,0,{roughness:.1,metalness:.3}),o(new We(.06,16,8,0,Math.PI*2,0,Math.PI/2),"#9aa0a8",-20.5+.2,y+1.14,14.4-.1);let M=-20.5+.9,S=14.4-1.2,b=10.2;o(kt(.12,.04,S-b,.015),"#d9d4c6",M,.12,(S+b)/2,-.05),s("\u6C5F\u306E\u5CF6",-20.5,2,14.4)}{let f=e(-6.6,-18.4),_=a(-6.6,-18.4,.05),m=(g,x,y,M,S)=>{let[b,v]=_(y,S);return o(g,x,b,f+M,v,.05)};m(kt(2.3,.62,.86,.04),"#f3ede0",-.35,.31,0),m(kt(.95,1.2,.9,.04),"#f7f3ea",1.05,.6,0),m(kt(.36,.86,.94,.03),"#7fb0c8",.42,.43,0);for(let g=0;g<3;g++)m(kt(2,.09,.88,.01),"#6d95b0",-.45,.14+g*.19,0);for(let g=0;g<5;g++)m(kt(.74,.09,.92,.01),"#6d95b0",1.05,.2+g*.2,0);m(kt(.97,.05,.93,.01),"#c8683f",1.05,1.13,0),m(kt(2.36,.05,.92,.02),"#cfd2cd",-.35,.64,0),m(kt(1.5,.03,.56,.01),"#8fbf6a",-.55,.675,0);for(let[g,x]of[[-1.1,.1],[-.7,-.12],[-.3,.12],[.05,-.08]])m(Ch(1).scale(.09,.08,.09),"#5f9e4e",g,.75,x);m(kt(1,.06,.95,.02),"#b9bfc2",1.05,1.22,0),m(kt(.34,.16,.4,.02),"#a9b1b5",1.12,1.32,0),m(kt(2.5,.035,.3,.015),"#4f7f9c",-.2,.3,.55);for(let g of[-1.3,-.6,.1,.8])m(new Se(.014,.014,.3,8),"#8b9296",g,.15,.67);m(kt(.7,.14,.03,.01),"#2f7d74",-.35,.52,.45);for(let g of[-.7,.05]){let[x,y]=_(g,1);o(kt(.46,.15,.15,.03),"#ffffff",x,e(x,y)+.1,y,.05),o(kt(.42,.05,.155,.01),"#5c6f7e",x,e(x,y)+.13,y,.05),o(kt(.45,.03,.156,.01),"#d8662b",x,e(x,y)+.06,y,.05)}for(let[g,x]of[[-19.62,"#e7e1d2"]])o(kt(4.2,.09,.22,.03),"#c9c4b8",-7.2,e(-7.2,g)+.05,g,.03),o(kt(3.8,.03,.28,.015),"#7c8790",-7.2,e(-7.2,g)+.38,g,.03);t.add(i.train(-8.6,-19.38,Math.PI/2+.03,5,"#f2ede2","#d8662b")),n(-6.6,-18.4,1.7),s("\u5927\u8239\u99C5",-6.6,f+1.4,-18.4);{let y=e(-10.3,-21),M=gs("#f6f4ee",{roughness:.6}),S=new Te,b=(E,I,w,P,F=1,V=1,N=1)=>{let Y=new Nt(E,M);Y.position.set(I,w,P),Y.scale.set(F,V,N),Y.castShadow=!0,S.add(Y)};b(new We(.42,28,16,0,Math.PI*2,0,Math.PI/2),0,0,0,1.15,1.1,.85),b(new Se(.09,.12,.2,16),0,.5,0),b(new We(.2,24,16),0,.72,.02,.92,1.12,.95),b(new We(.24,28,18),0,.7,-.07,1.02,1.3,.95),b(new We(.3,28,14),0,.42,-.1,1.05,.9,.8),b(new We(.06,16,10),0,.98,-.05,1.2,.8,1.2);let v=new Nt(new We(.155,24,16),gs("#fbf8f1",{roughness:.5}));v.position.set(0,.7,.08),v.scale.set(.95,1.18,.8),S.add(v),S.position.set(-10.3,y+.02,-21),S.rotation.y=.5,t.add(S),o(kt(1,.06,.8,.02),ve.stone,-10.3,y+.01,-21),n(-10.3,-21,.7),s("\u5927\u8239\u89B3\u97F3",-10.3,y+1.45,-21)}}let l=(d,p,f,_,m)=>{let g=e(d,p),x=a(d,p,f);o(kt(1.25,.12,1,.03),ve.stone,d,g+.04,p,f),o(kt(.95,.38,.7,.02),ve.wood,d,g+.29,p,f),o(kt(.6,.22,.02,.005),"#efe6d0",...(()=>{let[y,M]=x(0,.36);return[y,g+.27,M]})(),f),o(fi(.92,1.18,.4),ve.tile,d,g+.47,p,f+Math.PI/2);for(let y of[-.35,.35]){let[M,S]=x(y,.75),b=e(M,S);o(new Se(.025,.035,.16,8),ve.stone,M,b+.08,S),o(new Gn(.06,.06,6),ve.stone,M,b+.19,S)}if(m){let[y,M]=x(0,1.35),S=e(y,M);o(kt(.7,.3,.3,.02),ve.wood,y,S+.15,M,f),o(fi(.46,.86,.15,.12),ve.tile,y,S+.3,M,f+Math.PI/2),o(kt(.56,.18,.24,.02),ve.wood,y,S+.48,M,f),o(fi(.42,.78,.22),ve.tile,y,S+.57,M,f+Math.PI/2),n(y,M,.5)}for(let y=0,M=m?1.62:.66;y<16;y++,M+=.15){let[S,b]=x(0,M);if(r.nearestPath(S,b).d<.74)break;let v=e(S,b);o(kt(.6,.09,.165,.01),y%2?"#c9c4b6":"#b5b0a3",S,v+.035,b,f);for(let E of[-.35,.35]){let[I,w]=x(E,M);o(kt(.07,.14,.17,.01),"#9c988c",I,e(I,w)+.05,w,f)}n(S,b,.4)}n(d,p,.85),_&&s(_,d,g+1.3,p)};r.scenery.temples.forEach(([d,p,f,_],m)=>l(d,p,f,m?null:"\u5BFA\u793E\u306E\u8C37\u6238",_));let u=(d,p,f,_,m,g="#5f8fa0",x="#f3b9c9")=>{let y=e(d,p),M=a(d,p,f);o(kt(2,.7,.6,.03),"#f7f1e2",d,y+.31,p,f);{let[S,b]=M(-1.28,.05),v=e(S,b);o(kt(.5,.36,.7,.03),"#efe6d2",S,v+.18,b,f);let E=new Se(.29,.29,.76,20,1,!1,0,Math.PI);E.rotateZ(Math.PI/2),E.rotateY(Math.PI/2),E.scale(1,.5,1),o(E,g,S,v+.35,b,f),n(S,b,.45)}{let[S,b]=M(.75,.19),v=o(new Se(.075,.075,.02,20).rotateX(Math.PI/2),"#ffffff",S,y+.77,b,f);v.name="clock",o(kt(.012,.05,.024,.003),"#333b42",...(()=>{let[E,I]=M(.75,.195);return[E,y+.79,I]})(),f)}for(let S of[-.8,-.45,.35]){let[b,v]=M(S,.52);r.nearestPath(b,v).d>.75&&c(b,v,.13,x)}for(let S=0;S<3;S++)for(let b of[-1,1]){let[v,E]=M(0,b*.302);o(kt(1.8,.07,.01,.004),ve.glass,v,y+.14+S*.19,E,f,{roughness:.2,metalness:.2})}o(kt(2.06,.05,.66,.02),g,d,y+.68,p,f),o(kt(1.84,.02,.5,.01),"#d9dbd3",d,y+.71,p,f);{let[S,b]=M(.75,0);o(kt(.3,.86,.36,.04),"#f2ede2",S,e(S,b)+.43,b,f)}if(m){let[S,b]=M(m[0],m[1]),v=new Nt(new Un(1.8,1.1),new be({map:Md(),roughness:1}));v.rotation.order="YXZ",v.rotation.y=f,v.rotation.x=-Math.PI/2,v.position.set(S,e(S,b)+.03,b),v.receiveShadow=!0,t.add(v),n(S,b,.95)}n(d,p,1.15),s(_,d,y+1.35,p)},h=r.scenery.schools;u(h.nishi[0],h.nishi[1],r.street?0:.35,"\u897F\u938C\u5009\u5C0F\u5B66\u6821",h.nishi[2],"#7d9c6a"),u(h.tebiro[0],h.tebiro[1],r.street?0:-.2,"\u624B\u5E83\u4E2D\u5B66\u6821",h.tebiro[2],"#b77a55","#6fb257"),u(h.kamakura[0],h.kamakura[1],.25,"\u938C\u5009\u9AD8\u6821",h.kamakura[2],"#4a86a5","#5aa24d"),u(h.shichiri[0],h.shichiri[1],.05,"\u4E03\u91CC\u30AC\u6D5C\u9AD8\u6821",h.shichiri[2],"#3f86a3","#5aa24d"),r.street&&s("\u938C\u5009\u5C71",-6.95,e(-6.95,-3.9)+.75,-3.9),s("\u624B\u5E83\u4EA4\u5DEE\u70B9",-7.7,e(-7.7,-11.6)+.9,-11.6),s("\u7A32\u6751\u30F6\u5D0E",-3.5,e(-3.5,11.2)+1,11.2),s("\u7531\u6BD4\u30F6\u6D5C",.8,.9,10.9)}function Ey(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var di=.96,Ty="#f3ead7",wy="#3b4048",Uh=class{constructor(){this.list=[],this.c=new qt,this.m=new de,this.e=new fn}add(t,e,n,s,r,o=0,a=0,c=0){let l=t.index?t.toNonIndexed():t;for(let d of Object.keys(l.attributes))d!=="position"&&d!=="normal"&&l.deleteAttribute(d);l.attributes.normal||l.computeVertexNormals(),l.applyMatrix4(this.m.makeRotationFromEuler(this.e.set(a,o,c,"YXZ")).setPosition(n,s,r));let u=l.attributes.position.count,h=new Float32Array(u*3);this.c.set(e);for(let d=0;d<u;d++)h[d*3]=this.c.r,h[d*3+1]=this.c.g,h[d*3+2]=this.c.b;return l.setAttribute("color",new ye(h,3)),this.list.push(l),this}box(t,e,n,s,r,o,a,c=.012,l=0){return this.add(Ce(e,n,s,c,1),t,r,o+n/2,a,l)}build(){return go(this.list,!1)}},Ph=(i,t,e)=>"#"+new qt(i).lerp(new qt(t),e).getHexString(),Ay="#5c87a5",Ci="#fbfaf5",xs="#9a6b43",Ry="#6b4630",bd="#b9b1a1",Ii="#cfcdc6",Lh="#4f8a45",_o="#69a657",cr="#f3b3c6",Ed="#3f7d4a",Nh="#8a6a4a";function Cy(i,t,e=Ty,n=wy,s="#e74c3c"){let r=new Uh,o=Ph(e,"#6f6a62",.45),a=(y,M,S,b,v,E=.9)=>r.add(new Rn(M,2).scale(1,E,1),y,S,b,v),c=(y,M,S,b,v=0)=>{r.add(new Se(b*.12,b*.18,b*1.3,6),Nh,M,v+b*.65,S),a(y,b*.72,M,v+b*1.6,S),a(y,b*.5,M+b*.45,v+b*1.35,S+b*.2),a(y,b*.46,M-b*.4,v+b*1.4,S-b*.15)},l=(y,M,S,b=0)=>{r.add(new Se(S*.1,S*.16,S*2,6),Nh,y,b+S,M),a(Ed,S*.7,y,b+S*1.9,M,.42),a(Ed,S*.5,y+S*.3,b+S*2.35,M,.42)},u=(y,M,S,b,v,E=0)=>{let I=E?Math.PI/2:0;r.add(Ce(y+.026,M+.026,.02,.006,1),Ci,S,b,v,I),r.add(Ce(y,M,.026,.004,1),Ay,S,b,v,I),r.add(Ce(.008,M,.03,.002,1),Ci,S,b,v,I)},h=(y,M,S)=>{r.box(Ry,.085,.165,.02,y,M,S),r.box(Ci,.105,.012,.03,y,M+.165,S)},d=(y,M,S,b,v,E)=>{r.box(o,y+.02,.03,S+.02,b,v,E,.006),r.box(e,y,M,S,b,v,E,.018)},p=(y,M,S,b,v,E,I=!0)=>{let w=I?[M,y]:[y,M],P=I?Math.PI/2:0;r.add(lr().scale(w[0]-.012,S*.86,w[1]-.012),e,b,v-.004,E,P),r.add(ar().scale(w[0]+.11,S,w[1]+.08),n,b,v-.012,E,P)},f=(y,M,S,b,v,E)=>r.add(Bl(.45).scale(M+.13,S,y+.13),n,b,v,E,Math.PI/2),_=(y,M,S,b,v,E,I)=>{let w=new pn;w.moveTo(-M/2,0),w.lineTo(M/2,0),w.lineTo(M/2,b),w.lineTo(-M/2,S),w.closePath();let P=new Mn(w,{depth:y,bevelEnabled:!1});P.translate(0,0,-y/2),r.add(P,e,v,E,I,Math.PI/2);let F=Math.hypot(M,S-b)+.13;r.add(Ce(y+.12,.032,F,.01,1),n,v,E+(S+b)/2+.018,I,0,-Math.atan2(S-b,M))},m=(y,M,S,b,v=.075)=>{let E=Math.abs(S-y)+.05,I=Math.abs(b-M)+.05;r.box(Lh,E,v,I,(y+S)/2,0,(M+b)/2,.022)},g=(y,M,S,b=0)=>{r.box(S,.1,.05,.19,y,.018,M,.018,b),r.box("#3c4a57",.086,.036,.1,y,.06,M,.012,b)},x=di/2-.03;if(i==="west")if(t==="compact")d(.42,.29,.36,-.02,0,-.06),p(.42,.36,.2,-.02,.29,-.06,!1),h(-.1,0,.125),u(.1,.09,.09,.17,.122),u(.07,.06,-.02,.36,.118),u(.12,.09,.192,.17,-.08,1),r.box(n,.16,.014,.09,-.1,.2,.16,.004),m(-x,x,-.2,x),m(.04,x,x,x),c(cr,.32,.26,.11);else if(t==="standard"){d(.48,.52,.38,-.12,0,-.1),p(.48,.38,.22,-.12,.52,-.1,!1),d(.26,.26,.3,.22,0,-.1),p(.26,.3,.13,.22,.26,-.1,!0),h(-.02,0,.095),r.box(n,.2,.018,.13,-.02,.21,.15,.005);for(let y of[-.1,.06])r.box(Ci,.016,.21,.016,y,0,.2,.004);u(.14,.12,-.23,.14,.092),u(.11,.1,-.23,.39,.092),u(.11,.1,-.01,.39,.092),u(.12,.1,.22,.15,.052),u(.13,.1,-.362,.39,-.1,2),r.box(Ii,.22,.012,.36,.3,0,.26,.003),g(.3,.25,"#e8e6df"),m(-x,0,-x,x),m(-x,x,-.1,x),c(cr,-.35,.31,.125)}else d(.52,.56,.42,-.16,0,-.14),p(.52,.42,.24,-.16,.56,-.14,!1),d(.4,.5,.34,.24,0,-.18),p(.4,.34,.2,.24,.5,-.18,!0),d(.24,.24,.2,.06,0,.13),p(.24,.2,.12,.06,.24,.13,!1),h(.06,0,.236),u(.17,.13,-.28,.14,.072),u(.17,.12,-.16,.42,.072),u(.08,.07,-.16,.64,.068),u(.13,.12,.31,.14,-.008),u(.13,.11,.31,.38,-.008),u(.08,.1,.17,.38,-.008),u(.14,.11,.442,.38,-.2,1),r.box(xs,.3,.03,.14,-.28,0,.15,.006),r.box(Ii,.24,.012,.42,.32,0,.24,.003),g(.27,.27,"#4a78a8"),g(.39,.27,"#d9d6cd"),m(-x,-.05,-x,x,.09),m(-x,x,-.02,x,.09),c(cr,-.36,.33,.14),c(cr,-.16,.36,.1),a(Lh,.05,.16,.04,.32);else if(i==="tebiro"){let y=(M,S,b,v)=>{r.box(Nh,b,.016,v*.06,M,0,S,.004);for(let E=0;E<v;E++)r.box(E%2?"#7cb84f":"#a3c94f",b-.04,.03,.022,M,.014,S+(E-(v-1)/2)*.056,.01)};if(t==="compact")d(.56,.24,.36,0,0,-.1),f(.56,.36,.17,0,.25,-.1),h(.16,0,.085),u(.2,.12,-.12,.12,.082),u(.12,.09,-.282,.14,-.1,2),r.box(xs,.3,.03,.08,-.12,0,.13,.005),y(-.22,.34,.34,3),a(_o,.07,.34,.06,.3),r.box("#d9a441",.05,.05,.03,.24,0,.3,.006);else if(t==="standard")d(.66,.26,.44,-.04,0,-.14),f(.66,.44,.12,-.04,.27,-.14),d(.4,.2,.3,-.12,.3,-.16),f(.4,.3,.16,-.12,.5,-.16),h(.14,0,.085),r.box(n,.18,.016,.11,.14,.2,.13,.004),r.box(Ci,.015,.2,.015,.215,0,.17,.003),u(.24,.13,-.18,.13,.082),u(.12,.09,-.2,.41,-.008),u(.12,.09,-.03,.41,-.008),u(.14,.1,.292,.14,-.14,1),r.box(xs,.34,.03,.08,-.18,0,.13,.005),r.box(Ii,.24,.012,.34,.33,0,.27,.003),g(.33,.27,"#e3b23c"),y(-.24,.35,.34,3),c(_o,.4,-.02,.09);else{d(.76,.27,.42,-.04,0,-.2),f(.76,.42,.12,-.04,.28,-.2),d(.5,.22,.32,-.12,.31,-.22),f(.5,.32,.18,-.12,.53,-.22),d(.28,.25,.28,-.28,0,.1),f(.28,.28,.14,-.28,.26,.1),h(.02,0,.015),r.box(n,.2,.018,.13,.02,.205,.07,.004),r.box(Ci,.016,.205,.016,.1,0,.12,.003),u(.16,.13,-.28,.13,.244),u(.16,.13,.21,.14,.014);for(let M of[-.28,-.12,.04])u(.1,.09,M,.43,-.058);u(.16,.1,.342,.15,-.2,1),r.box("#a9835c",.2,.19,.18,.36,0,-.34,.008),r.add(ar().scale(.23,.1,.24),Ph(n,"#777777",.3),.36,.185,-.34),r.box(Ii,.28,.012,.4,.31,0,.25,.003),g(.25,.26,"#f0efe9"),g(.38,.26,"#5a9a68"),y(-.27,.38,.32,2),y(.02,.34,.2,4),m(-x,-.2,-x,.3,.07),c(_o,-.42,-.4,.12)}}else{let y=(S,b,v,E,I)=>{r.box(bd,S,b,v,E,0,I,.014);for(let w=0;w<4;w++)r.box(Ph(bd,"#7d7668",.35),S*.96,.006,.008,E,b*(w+.6)/4,I+v/2,.002)},M=(S,b,v,E)=>{r.box(xs,S,.012,.012,b,v+.07,E,.003);let I=Math.max(3,Math.round(S/.07));for(let w=0;w<I;w++)r.box(Ci,.008,.07,.008,b-S/2+.006+w*(S-.012)/(I-1),v,E,.002)};if(t==="compact"){y(.62,.1,.52,0,-.12),_(.42,.34,.4,.24,0,.1,-.14),h(.13,.1,.035),u(.18,.2,-.08,.1+.18,.033),u(.1,.07,-.212,.1+.16,-.16,2);for(let b=0;b<3;b++)r.box(Ii,.12,.034*(3-b),.05,.13,0,.165+b*.05,.004);l(-.34,.24,.13),a(_o,.06,-.14,.04,.28),a(_o,.05,.34,.04,.26)}else if(t==="standard"){y(.78,.13,.6,-.02,-.14),_(.42,.38,.62,.46,-.14,.13,-.2),_(.3,.32,.36,.24,.2,.13,-.17),u(.28,.17,-.14,.13+.13,-.008),u(.28,.15,-.14,.13+.42,-.008),h(.16,.13,-.005),u(.08,.13,.27,.13+.18,-.008),u(.14,.12,-.352,.13+.4,-.22,2),r.box(xs,.44,.02,.13,-.14,.13+.27,.05,.004),M(.44,-.14,.13+.29,.11);for(let b of[-.34,.06])r.box(Ci,.016,.27,.016,b,.13,.1,.003);for(let b=0;b<4;b++)r.box(Ii,.12,.13*(4-b)/4,.045,.16,0,.18+b*.045,.004);r.box(Ii,.2,.012,.26,.36,0,.32,.003),g(.36,.32,"#8d99a6"),l(-.4,.3,.14);for(let[b,v]of[[-.24,.27],[-.1,.27],[.02,.28]])a(Lh,.052,b,.04,v);c(cr,.42,-.02,.09)}else{y(.92,.1,.74,0,-.1),y(.88,.2,.44,0,-.24),_(.46,.4,.66,.5,-.16,.2,-.24),_(.36,.34,.42,.28,.24,.2,-.24),r.box(e,.3,.24,.2,.12,.1,.08,.012),r.box(n,.34,.024,.24,.12,.1+.24,.08,.006),u(.34,.18,-.16,.2+.14,-.038),u(.34,.17,-.16,.2+.44,-.038),u(.22,.16,.25,.2+.24,-.068),u(.12,.12,.18,.1+.12,.182),h(.05,.1,.185),u(.16,.14,-.392,.2+.42,-.26,2),r.box(xs,.5,.022,.17,-.18,.2+.28,.04,.004),M(.5,-.18,.2+.302,.12);for(let v of[-.41,.03])r.box(Ci,.018,.38,.018,v,.1,.11,.003);r.box(xs,.36,.018,.16,-.24,.1,.17,.004);for(let v=0;v<4;v++)r.box(Ii,.13,.1*(4-v)/4,.04,.05,0,.3+v*.04,.004);r.box(Ii,.24,.012,.2,.34,0,.36,.003),g(.33,.36,"#2f4858",Math.PI/2),l(-.41,.36,.15),l(.42,.06,.11,.1),m(-.3,.32,-.08,.32,.07),m(-.28,.43,-.04,.43,.06),c(cr,-.42,.12,.1,.1)}}return r.add(new Se(.008,.008,.34,6),"#ffffff",-x+.02,.17,x-.06),r.add(Ce(.13,.08,.012,.004,1),s,-x+.09,.3,x-.06),r.build()}var Dh=null;function kl(i,t,e,n,s){Dh=Dh||new be({vertexColors:!0,roughness:.78});let r=new Nt(Cy(i,t,e,n,s),Dh);return r.castShadow=!0,r.receiveShadow=!0,r}var Hl=(i,t,e)=>i<t?t:i>e?e:i,hr=class{constructor(t){this.p=t;let e=t.length,n=this.cum=new Float64Array(e),s=this.t=[];for(let r=1;r<e;r++)n[r]=n[r-1]+Math.hypot(t[r].x-t[r-1].x,t[r].y-t[r-1].y,t[r].z-t[r-1].z);this.len=n[e-1];for(let r=0;r<e;r++){let o=t[Math.max(0,r-1)],a=t[Math.min(e-1,r+1)],c=Math.hypot(a.x-o.x,a.y-o.y,a.z-o.z)||1;s.push({x:(a.x-o.x)/c,y:(a.y-o.y)/c,z:(a.z-o.z)/c})}}at(t,e={}){let n=this.cum,s=n.length;t=Hl(t,0,this.len);let r=0,o=s-1;for(;o-r>1;){let y=r+o>>1;n[y]<=t?r=y:o=y}let a=n[o]-n[r]||1,c=(t-n[r])/a,l=c*c,u=l*c,h=this.p[r],d=this.p[o],p=this.t[r],f=this.t[o],_=2*u-3*l+1,m=(u-2*l+c)*a,g=3*l-2*u,x=(u-l)*a;return e.x=h.x*_+p.x*m+d.x*g+f.x*x,e.y=h.y*_+p.y*m+d.y*g+f.y*x,e.z=h.z*_+p.z*m+d.z*g+f.z*x,e.dx=p.x+(f.x-p.x)*c,e.dy=p.y+(f.y-p.y)*c,e.dz=p.z+(f.z-p.z)*c,e}},yo=class{constructor(t,{v:e=.9,a:n=.28,dwell:s=2.5,start:r=0,from:o=0,to:a=t.len}={}){Object.assign(this,{rail:t,from:o,to:a,start:r});let c=this.D=a-o,l=Math.min(e/n,Math.sqrt(c/n));this.a=n,this.ta=l,this.v=n*l,this.run=2*l+Math.max(0,(c-n*l*l)/this.v),this.half=this.run+s}dist(t){let e=((t+this.start)%(this.half*2)+this.half*2)%(this.half*2),n=e>=this.half,s=Math.min(this.run,n?e-this.half:e),{a:r,ta:o,v:a,run:c,D:l}=this,u=s<o?r*s*s/2:s>c-o?l-r*(c-s)**2/2:r*o*o/2+a*(s-o);return this.from+(n?l-u:u)}},Iy=.8,Py=1/240,vo=class{constructor({id:t,arcs:e,stepMs:n=380,gates:s=[],start:r=0}){this.id=t,this.n=e.length,this.step=Math.max(60,n)/1e3,this.cum=[0];for(let o of e)this.cum.push(this.cum[this.cum.length-1]+o);this.total=this.cum[this.n],this.vc=this.total/this.n/this.step,this.acc=this.vc/(1.05*this.step),this.dec=this.vc*this.vc/(2*.52*this.total/this.n),this.gates=s,this.s=0,this.v=0,this.a=0,this.t=-.25*this.step,this.cursor=r,this.since=0,this.moving=!0,this.done=!1}sync(t,e){(t!==this.cursor||e!==this.moving)&&((t>this.cursor||!this.moving)&&(this.since=0),this.cursor=Math.max(this.cursor,t),this.moving=e)}resync(){let t=this.cum[Math.min(this.n,this.cursor)];this.s<t&&(this.s=t),this.v=0,this.done=this.s>=this.total-1e-6}get limit(){if(this.cursor>=this.n)return this.total;if(!this.moving)return Math.max(this.cum[this.cursor],Math.min(this.total,this.s+(this.s>this.cum[this.cursor]?this.v*this.v/(2*this.dec):0)));for(let t of this.gates)if(t>this.cursor)return this.cum[t];return this.total}advance(t){if(this.done)return this.s;let e=t;for(;e>1e-9&&!this.done;){let n=Math.min(Py,e);if(e-=n,this.t+=n,this.since+=n,this.t<0)continue;let s=this.limit,r=s-this.s,o=this.cursor+(this.moving?Math.min(1,this.since/this.step):0),a=this.s/this.total*this.n-(Math.min(this.n,o)-Iy),c=this.moving?Hl(1-a*.3,.88,1.12):1;a<-2.2&&(c=1.9);let l=Math.sqrt(2*this.dec*Math.max(0,r)),u=Math.min(this.vc*c,l),h=this.v;this.v+=Hl(u-this.v,-this.dec*1.35*n,this.acc*n),r<1e-4||r<.02&&this.v<.03?(this.s=Math.max(this.s,s),this.v=0):this.s=Math.min(s,this.s+(h+this.v)/2*n),this.s>=s&&(this.v=0),this.a=(this.v-h)/n,this.s>=this.total-1e-6&&this.cursor>=this.n&&(this.s=this.total,this.v=0,this.done=!0)}return this.s}where(t=this.s){let e=0;for(;e<this.n-1&&t>=this.cum[e+1];)e++;return{i:e,f:Hl((t-this.cum[e])/(this.cum[e+1]-this.cum[e]),0,1)}}get resting(){return this.v<1e-4&&this.t>=0}};function Ji(i,t,e,n,s,r=.2,o=.02,a=e,c=0){let l=En(t,r),u=[],h=[],d=[[-e/2-.02,-o],[-e/2,0],[e/2,0],[e/2+.02,-o]];l.forEach(m=>{let g=-m.dz,x=m.dx,y=Math.max(i.height(m.x-g*a/2,m.z-x*a/2),i.height(m.x+g*a/2,m.z+x*a/2),i.height(m.x,m.z),.07)+n;for(let[M,S]of d)u.push(m.x+g*(M+c),y+S,m.z+x*(M+c))});let p=d.length;for(let m=0;m<l.length-1;m++)for(let g=0;g<p-1;g++){let x=m*p+g,y=x+1,M=x+p,S=M+1;h.push(x,y,M,y,S,M)}let f=new we;f.setAttribute("position",new te(u,3)),f.setIndex(h),f.computeVertexNormals();let _=new Nt(f,s);return _.receiveShadow=!0,_}function Ly(i,t,e,n,s=.3,r=.3){let o=En(t,(s+r)/2),a=[];for(let c=0;c<o.length;c+=2){let l=o[c],u=new Un(.035,s);u.rotateX(-Math.PI/2),u.rotateY(Math.atan2(l.dx,l.dz)),u.translate(l.x,Math.max(i.height(l.x,l.z),.07)+e,l.z),a.push(u)}return new Nt(ms(a),n)}var ur={uCam:{value:new O},uCar:{value:new O},uOn:{value:0},uTime:{value:0}};function Td(i,t=!1){i.userData.occl||(i.userData.occl=!0,i.onBeforeCompile=e=>{Object.assign(e.uniforms,ur),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},i.customProgramCacheKey=()=>"occl"+t)}var wd={spring:["#7fb65c","#6ca851","#8cc067","#5f9a4c"],earlysummer:["#6fb257","#5aa24d","#88c05c","#4c9348"],summer:["#4f9a4c","#3f8a47","#62a855","#377c41"],autumn:["#7d9f50","#5f8f4a","#94a653"]},Ny={spring:["#f3b9c9","#f7c9d5","#eaa6bb"],earlysummer:["#b7d86a","#a3cf5e"],summer:["#79b84f","#8cc35b"],autumn:["#d98a3a","#cc6433","#e0ac47","#c24f38","#b9803a"]},Dy={spring:.3,earlysummer:.2,summer:.15,autumn:.62},Ad={west:"spring",yama:"spring",tebiro:"earlysummer",ofuna:"summer",coastwest:"summer",shichiri:"summer",kitakamakura:"autumn",central:"autumn"},Mo={west:{walls:["#fbf5e6","#f4ead2","#f7f3ea","#e9e1d0"],roofs:["#5b6675","#8b5a45","#4f6173","#6e7a80","#a0644c"],gable:.8,tall:.6},tebiro:{walls:["#f6efdd","#efe3c8","#e7ddca","#f2ece0"],roofs:["#6f7780","#7d5a48","#557263","#8a6a52"],gable:.35,tall:.4},ofuna:{walls:["#f4f0e8","#e6e4df","#dfe6ea","#f1e2cf","#e8d5c4"],roofs:["#8d949b","#6d7780","#7b6a5c"],gable:.5,tall:.8},kitakamakura:{walls:["#efe3cb","#d9c4a2","#e6d9c0"],roofs:["#50555c","#5b4a3f","#454b52"],gable:.75,tall:.2},yama:{walls:["#fbf8f0","#efe9dc","#e4ddd0","#dbe0dc"],roofs:["#5c5248","#4c5b52","#6b6f73"],gable:.25,tall:.6,shed:.6},coastwest:{walls:["#ffffff","#f4f7f8","#fbf3e2","#dfeef2"],roofs:["#4a7f9c","#5f97a6","#c98257","#5d6b78"],gable:.6,tall:.6},shichiri:{walls:["#ffffff","#f6fafa","#fdf2df","#d9ecf1"],roofs:["#3f86a3","#64a3b0","#cf8a5d","#6b7f8a"],gable:.55,tall:.6},central:{walls:["#f5ead4","#efe0c4","#f8f2e6","#e3d0b0"],roofs:["#565c63","#6e4f40","#4e5a55"],gable:.7,tall:.5}};function Uy(i,t,e){let n=new Te,s=Ne(t,{roughness:.45}),r=Ne(e,{roughness:.5}),o=Ne("#2b3a4a",{roughness:.15,metalness:.3}),a=Ne("#8e959c",{roughness:.6});for(let c=0;c<i;c++){let l=-c*.6,u=new Nt(Ce(.24,.24,.56,.06),s);u.position.set(0,.16,l);let h=new Nt(Ce(.245,.04,.54,.015),r);h.position.set(0,.11,l);let d=new Nt(Ce(.245,.06,.48,.02),o);d.position.set(0,.2,l);let p=new Nt(Ce(.2,.03,.5,.012),a);p.position.set(0,.29,l),n.add(u,h,d,p)}return Zi(n)}function Fy(){let i=new Te,t=Ne("#2f7d4e",{roughness:.45}),e=Ne("#efe3b5",{roughness:.45}),n=Ne("#2b3a4a",{roughness:.15,metalness:.3}),s=Ne("#7d838a");for(let o of[-.36,.36]){let a=new Nt(Ce(.28,.14,.68,.06,3),t);a.position.set(0,.12,o);let c=new Nt(Ce(.28,.13,.68,.06,3),e);c.position.set(0,.25,o);let l=new Nt(Ce(.285,.06,.56,.025),n);l.position.set(0,.25,o);let u=new Nt(Ce(.24,.03,.6,.015),s);u.position.set(0,.325,o),i.add(a,c,l,u)}let r=new Nt(new Je(.02,.1,.12),s);return r.position.set(0,.38,.36),r.rotation.x=.5,i.add(r),Zi(i)}function Oy(){let i=new Te,t=Ne("#f5f5f2",{roughness:.35}),e=Ne("#d9502a",{roughness:.45}),n=Ne("#2b3a4a",{roughness:.15,metalness:.3}),s=Ne("#8f969e");for(let r of[-.3,.3]){let o=new Nt(new Ei(.15,.42,6,14),t);o.rotation.x=Math.PI/2,o.position.set(0,0,r);let a=new Nt(new Ei(.153,.42,6,14),e);a.rotation.x=Math.PI/2,a.scale.set(1,1,.25),a.position.set(0,-.06,r);let c=new Nt(new Ei(.152,.38,6,14),n);c.rotation.x=Math.PI/2,c.scale.set(1,1,.35),c.position.set(0,.05,r);let l=new Nt(Ce(.08,.2,.18,.03),s);l.position.set(0,.24,r),i.add(o,a,c,l)}return Zi(i)}var By=[[4.95,-1.4,1.7],[6.15,.55,.8],[-2.4,6.4,1],[-6.6,-18.4,2]];function Rd(i){let t={west:[-11.9,0],tebiro:[-14.6,-10.6],yama:[-4.7,-4.3]},e=di/2,n=[],s=[[i.scenery.r304,.42],[i.scenery.wakamiya,.45],[i.scenery.monorail,.45],[[[-7.72,-11.3],[-6.6,-11],[-5.4,-10.4],[-4.4,-9.7]],.36],[[[-.9,11],[-1.05,6],[-1.1,3.2],[-1.4,-1.5],[-.2,-8]],.3]].map(([h,d])=>[En(h,.15),d]),r=i.scenery,o=Object.values(r.schools).filter(h=>h[2]).map(([h,d,p])=>[h+p[0],d+p[1]]),[a,c]=r.kamakura,l=By.concat([[a,c,1.5],[a+.9,c+.3,.8]],r.temples.map(([h,d])=>[h,d,1.1]),[[r.stationWest[0],r.stationWest[1],1.3]],Object.values(r.schools).map(([h,d])=>[h,d,1.3]),o.map(([h,d])=>[h,d,1])),u=(h,d)=>l.every(([p,f,_])=>(p-h)**2+(f-d)**2>_*_)&&s.every(([p,f])=>p.every(_=>(_.x-h)**2+(_.z-d)**2>f*f));i.plots={};for(let[h,[d,p]]of Object.entries(t)){let f=[];for(let m=-30;m<=30;m++)for(let g=-30;g<=30;g++){let x=d+m*.18,y=p+g*.18,M=1/0,S=-1/0,b=0,v=y<bn(x)-2.6;for(let E=-1;v&&E<=1;E++)for(let I=-1;I<=1;I++){let w=x+E*e,P=y+I*e,F=i.height(w,P);if(M=Math.min(M,F),S=Math.max(S,F),b+=F/9,i.nearestPath(w,P).d<(i.street?.82:.68)||!u(w,P)){v=!1;break}}v&&S-M<1.1&&f.push({x,z:y,y:b,w:(m*m+g*g)*.03+(S-M)*9})}f.sort((m,g)=>m.w-g.w);let _=i.plots[h]=[];for(let m of f){if(_.length>=8)break;if(n.some(M=>Math.abs(M.x-m.x)<di+.14&&Math.abs(M.z-m.z)<di+.14))continue;let g=0,x=1/0;for(let M=0;M<4;M++){let S=M*Math.PI/2,b=i.nearestPath(m.x+Math.sin(S)*.9,m.z+Math.cos(S)*.9).d;b<x-.02&&(x=b,g=S)}let y={x:m.x,y:m.y+(i.street?.06:.02),z:m.z,ry:g,half:e};_.push(y),n.push(y)}}if(i.street)for(let[h,d]of o)i.flats.push({x:h,z:d,y:i.height(h,d),half:.95});for(let h of n)i.flats.push({x:h.x,z:h.z,y:h.y-(i.street?.06:.02),half:e});return i.plots}function Cd(i){let t=new Te;t.name="props";let e=new Te,n=new Te;t.add(n);let s=new Ol,r=Zf(20261219),o=new Map,a=(C,A)=>C*4099+A,c=0,l=(C,A,L)=>{let q=a(Math.floor(C),Math.floor(A));o.has(q)||o.set(q,[]),o.get(q).push([C,A,L]),c=Math.max(c,L)},u=(C,A,L)=>{let q=Math.ceil(L+c),K=Math.floor(C),$=Math.floor(A);for(let it=-q;it<=q;it++)for(let dt=-q;dt<=q;dt++){let St=o.get(a(K+it,$+dt));if(St){for(let[bt,Ft,ae]of St)if((bt-C)**2+(Ft-A)**2<=(ae+L)**2)return!1}}return!0};for(let C of Object.values(i.plots))for(let A of C)for(let L of[-.35,0,.35])for(let q of[-.35,0,.35])l(A.x+L,A.z+q,.24);let h=(C,A)=>i.height(C,A),d=[],p=(C,A,L,q)=>d.push({text:C,x:A,y:L,z:q}),f=Ne("#85888d",{roughness:.92}),_=Ne("#dcd7ca",{roughness:.95}),m=Ne("#a9a9a4",{roughness:.95}),g=new Hn({color:16052710}),x=nr(.62),y=[i.scenery.r304,i.scenery.wakamiya,x],M=[.56,.6,.62];y.forEach((C,A)=>{t.add(Ji(i,C,M[A]+.2,.014,_,.2,.03)),t.add(Ji(i,C,M[A],.022,f,.2,.02,M[A]+.2)),t.add(Ly(i,C,.03,g));for(let L of En(C,.35))l(L.x,L.z,M[A]/2+.14)});let S=[[-7.72,-11.3],[-6.6,-11],[-5.4,-10.4],[-4.4,-9.7]];t.add(Ji(i,S,.46,.02,f,.2,.02));for(let C of En(S,.35))l(C.x,C.z,.36);t.add(Ji(i,[[4.95,7.6],[4.95,-.2]],.24,.07,Ne("#dccba4"),.2,.06)),t.add(Ji(i,nr(.2),.07,.1,Ne("#cfcabd"),.25,.14));let b=Ne("#a39785",{roughness:1}),v=Ne("#6e7075",{metalness:.5,roughness:.4}),E=(C,A)=>{t.add(Ji(i,C,A,.012,b));for(let L of[-.075,.075])t.add(Ji(i,C,.02,.03,v,.2,.005,A,L));for(let L of En(C,.35))l(L.x,L.z,A/2+.1)},I=nr(1.32,-24,16,.5);E(I,.34);let w=Fy();t.add(w);let P=En(I,.05);E([[-.9,11],[-1.05,6],[-1.1,3.2],[-1.4,-1.5],[-.2,-8]],.36),E([[-14,-19.4],[-6.6,-19.38],[2,-19]],.36);let F=1.75,V=new Hi(i.scenery.monorail.map(([C,A])=>new O(C,0,A)),!1,"centripetal"),N=En(V.getSpacedPoints(400).map(C=>[C.x,C.z]),.2);{let C=N.map(A=>{let L=.1;for(let[q,K]of[[0,0],[.6,0],[-.6,0],[0,.6],[0,-.6]])L=Math.max(L,h(A.x+q,A.z+K));return L+F});for(let A=0;A<N.length;A++){let L=0,q=0;for(let K=-12;K<=12;K++){let $=Math.max(0,Math.min(N.length-1,A+K));L+=C[$],q++}N[A].y=Math.max(C[A],L/q)}for(let A=0;A<N.length;A++){let L=0,q=0;for(let $=-3;$<=3;$++){let it=N[Math.max(0,Math.min(N.length-1,A+$))];L+=it.dx,q+=it.dz}let K=Math.hypot(L,q)||1;N[A].sx=L/K,N[A].sz=q/K}}let Y=(C,A)=>{let L=N[0],q=1/0;for(let K of N){let $=(K.x-C)**2+(K.z-A)**2;$<q&&(q=$,L=K)}return L},et=(C,A)=>Y(C,A).y,D=(C,A)=>{let L=Y(C,A);return{x:L.sx,z:L.sz}};{let C=[[-.1,-.14],[-.11,-.12],[-.11,.1],[-.09,.12],[.09,.12],[.11,.1],[.11,-.12],[.1,-.14],[-.1,-.14]],A=[],L=[];N.forEach(it=>{for(let[dt,St]of C)A.push(it.x-it.sz*dt,it.y+St,it.z+it.sx*dt)});let q=C.length;for(let it=0;it<N.length-1;it++)for(let dt=0;dt<q-1;dt++){let St=it*q+dt,bt=St+1,Ft=St+q,ae=Ft+1;L.push(St,bt,Ft,bt,ae,Ft)}let K=new we;K.setAttribute("position",new te(A,3)),K.setIndex(L),K.computeVertexNormals();let $=new Nt(K,Ne("#d9dce1",{roughness:.55,side:$e}));$.castShadow=!0,t.add($)}let X=Ne("#9fb0a8",{roughness:.55,metalness:.2});for(let C=0;C<N.length;C+=7){let A=N[C],L=.36,q=A.x+A.sz*L,K=A.z-A.sx*L;if(i.nearestPath(q,K).d<.8)continue;let $=Math.max(h(q,K),.05),it=A.y+.2,dt=new Nt(new Se(.06,.08,it-$,12),X);dt.position.set(q,($+it)/2,K),dt.castShadow=!0,e.add(dt);let St=new Nt(Ce(L+.14,.08,.1,.03),X);St.position.set((q+A.x)/2,it,(K+A.z)/2),St.rotation.y=Math.atan2(A.sx,A.sz)+Math.PI/2,St.castShadow=!0,e.add(St);let bt=new Nt(Ce(.08,.1,.12,.03),X);bt.position.set(A.x,it-.08,A.z),e.add(bt)}let z=Oy();t.add(z),Sd({group:e,H:h,occupy:l,free:u,label:p,L:i,monoY:et,monoDir:D,train:(C,A,L,q,K,$)=>{let it=Uy(q,K,$);return it.position.set(C,Math.max(h(C,A),.07)+.02,A),it.rotation.y=L,t.add(it),new Te}});let H=C=>{C.deleteAttribute("normal"),C.deleteAttribute("uv");let A=C.attributes.position,L=new Float32Array(A.count*3),q=new O;for(let K=0;K<A.count;K++)q.fromBufferAttribute(A,K).normalize().toArray(L,K*3);return C.setAttribute("normal",new ye(L,3)),Tn(C)},Z=(()=>{let C=[-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,.5,0,1,-.22,0,1,.22],A=[0,4,1,1,4,5,1,5,2,2,5,3,3,5,4,3,4,0],L=new we;L.setAttribute("position",new te(C,3)),L.setIndex(A);let q=L.toNonIndexed();return q.computeVertexNormals(),Tn(q)})(),at=(()=>{let C=new pn;C.moveTo(-.5,0),C.lineTo(0,1),C.lineTo(.5,0),C.lineTo(.42,0),C.lineTo(0,.84),C.lineTo(-.42,0),C.closePath();let A=new Mn(C,{depth:1,bevelEnabled:!1});return A.translate(0,0,-.5),Tn(A)})(),mt=(()=>{let C=new pn;C.moveTo(-.5,0),C.lineTo(.5,0),C.lineTo(.5,1),C.closePath();let A=new Mn(C,{depth:1,bevelEnabled:!1});return A.translate(0,0,-.5),A.rotateY(-Math.PI/2),Tn(A)})(),B={wall:Tn(Ce(1,1,1,.035,1)),box:Tn(new Je(1,1,1)),gable:at,fill:Tn(lr()),hip:Z,shed:mt,trunk:Tn(zl()),blob:H(new Rn(1,1)),bush:H(new Rn(1,0)),cone:Tn(xd()),cyl:Tn(new Se(.5,.5,1,8)),leaf:Tn(new Gn(.16,1,4,1).rotateX(Math.PI/2).translate(0,0,.5)),sail:Tn(new Gn(.5,1,3,1))},J=C=>C[Math.floor(r()*C.length)],lt=(C,A,L,q,K)=>[C+Math.cos(L)*q+Math.sin(L)*K,A-Math.sin(L)*q+Math.cos(L)*K],st=(C,A,L,q,K,$,it,dt,St,bt,Ft,ae,Me=0,he=0)=>{let[Ie,Xe]=lt(L,K,$,it,St);s.add(C,A,Ie,q+dt,Xe,bt,Ft,ae,$+Me,he)},pt=(C,A,L,q=1,K=!0,$=null)=>{let it=h(C,A)-.02,dt=(.17+r()*.1)*q,St=$==null?r()<Dy[L]:$,bt=J(St?Ny[L]:wd[L]),Ft=r()*6;if(!St&&L!=="earlysummer"&&r()<.16){s.add(B.trunk,"#7d5c40",C,it,A,dt*.2,dt*.8,dt*.2),s.add(B.cone,bt,C,it+dt*.4,A,dt*1.7,dt*3,dt*1.7,Ft,.012);return}s.add(B.trunk,St&&L==="spring"?"#6b4a3c":"#7d5c40",C,it,A,dt*.18,dt*1.5,dt*.18);let ae=it+dt*1.75,Me=.03;K?(s.add(B.blob,bt,C,ae,A,dt*.86,dt*.78,dt*.86,Ft,Me),s.add(B.blob,bt,C+Math.cos(Ft)*dt*.55,ae-dt*.12,A+Math.sin(Ft)*dt*.55,dt*.6,dt*.52,dt*.6,Ft,Me),s.add(B.bush,bt,C+Math.cos(Ft+2.3)*dt*.55,ae+dt*.22,A+Math.sin(Ft+2.3)*dt*.55,dt*.58,dt*.5,dt*.58,Ft,Me)):(s.add(B.blob,bt,C,ae,A,dt*.92,dt*.8,dt*.92,Ft,Me),s.add(B.bush,bt,C+Math.cos(Ft)*dt*.6,ae-dt*.1,A+Math.sin(Ft)*dt*.6,dt*.66,dt*.56,dt*.66,Ft,Me))},zt=(C,A,L=.24)=>{let q=h(C,A),K=r()<.5?"#3f7a49":"#4e8a50",$=r()*6;s.add(B.trunk,"#7a5a43",C,q,A,L*.16,L*2.4,L*.16),s.add(B.blob,K,C,q+L*2.3,A,L*.75,L*.3,L*.75,$,.015),s.add(B.blob,K,C+Math.cos($)*L*.5,q+L*1.75,A+Math.sin($)*L*.5,L*.5,L*.22,L*.5,$,.012)},se=(C,A,L=1)=>{let q=h(C,A);s.add(B.trunk,"#96795a",C,q,A,.028*L,.62*L,.028*L);for(let K=0;K<7;K++){let $=K/7*Math.PI*2;s.add(B.leaf,K%2?"#5aa04c":"#4c8f45",C,q+.62*L,A,.42*L,.1*L,.26*L,$,.03)}s.add(B.bush,"#5aa04c",C,q+.63*L,A,.05*L,.05*L,.05*L)},Bt=(C,A,L,q=.09)=>s.add(B.bush,L,C,h(C,A)+q*.4,A,q,q*.8,q,r()*6,.006),$t=(C,A,L,q,K)=>{for(let $ of C){let it=i.tilePos($),dt=i.tangent.get($);for(let St of[-1,1])for(let bt of L){let Ft=it.x-dt.z*St*A+dt.x*bt,ae=it.z+dt.x*St*A+dt.z*bt;i.nearestPath(Ft,ae).d>.7&&u(Ft,ae,.12)&&(pt(Ft,ae,q,K,!0,!0),l(Ft,ae,.2))}}};$t(["T02","T03","T04","T05"],i.street?1:.84,[-.35,.35],"spring",.95),$t(i.street?["T38","T39","T40","T41"]:["T38","T39","T40","T41","T43","T44"],i.street?1.05:.84,[0],"spring",1.05);for(let C=7.2;C>.9;C-=.6)for(let A of[-.075,.075])pt(4.95+A,C,"spring",.36,!0,!0);for(let C=7.4;C>-.3;C-=.9)for(let A of[-.38,.38])u(4.95+A*1.18,C,.02)&&(pt(4.95+A*1.18,C,"autumn",.55,!0,!0),l(4.95+A*1.18,C,.1));let Kt=i.plots,ct=[],vt=di/2;for(let[C,A]of Object.entries(Kt))A.forEach((L,q)=>{s.add(B.wall,"#c3bbaa",L.x,L.y-.1,L.z,di+.04,.2,di+.04),s.add(B.box,"#a5cf78",L.x,L.y,L.z,di-.02,.014,di-.02),ct.push([C+"-"+q,L.x,L.y,L.z,L.ry])});let gt=new zi(ms([new Je(.02,.18,.02).translate(0,.09,0),new Je(.2,.11,.016).translate(0,.18,.012)]),Ne("#f7f0dc"),ct.length);gt.userData.index=new Map(ct.map((C,A)=>[C[0],A])),ct.forEach(([,C,A,L,q],K)=>{let[$,it]=lt(C,L,q,.2,.3);gt.setMatrixAt(K,new de().makeRotationY(q).setPosition($,A,it))}),gt.userData.base=gt.instanceMatrix.array.slice(),gt.castShadow=!0,gt.computeBoundingSphere(),t.add(gt);let Dt=(C,A,L,q)=>i.tiles.every(K=>{let $=Math.hypot(K.anchor.x-C,K.anchor.z-A);return $>3.2||L-i.tileY.get(K.id)<=Math.max(0,$-.4-q)*.95}),Et=(C,A,L,q,K,$=.62,it=.5,dt=0)=>{let St=1/0,bt=-1/0;for(let Ft of[-.5,0,.5])for(let ae of[-.5,0,.5]){let[Me,he]=lt(C,A,L,Ft*q,ae*K),Ie=h(Me,he);if(St=Math.min(St,Ie),bt=Math.max(bt,Ie),i.nearestPath(Me,he).d<$||he>bn(Me)-1.75)return null}return bt-St>it||!u(C,A,Math.min(q,K)*.5)||dt&&i.street&&!Dt(C,A,bt+dt,Math.min(q,K)*.5)?null:{y:bt+.01,lo:St}},Qt="#6d95b0",Wt="#fbfaf5",le=(C,A,L,q,K,$,it,dt)=>{for(let St of[1,-1])for(let bt=0;bt<dt;bt++){let Ft=((bt+.5)/dt-.5)*K*.92;st(B.box,Wt,C,A,L,q,Ft,it,St*$/2,K*.2+.024,.124,.014),st(B.box,Qt,C,A,L,q,Ft,it,St*$/2,K*.2,.1,.022)}for(let St of[1,-1])st(B.box,Qt,C,A,L,q,St*K/2,it,0,.02,.1,$*.32)},fe=0,pe=(C,A,L,q)=>{let K=Mo[q]||Mo.west,$=.56+r()*.2,it=.46+r()*.12,dt=r()<K.tall&&i.nearestPath(C,A).d>1.45,St=Et(C,A,L,$+.12,it+.12,.62,.5,dt?.8:.55);if(!St)return!1;let bt=St.y,Ft=dt?.52:.29,ae=J(K.walls),Me=J(K.roofs);s.add(B.box,"#b9b2a4",C,(bt+.03+St.lo-.05)/2,A,$+.03,bt-St.lo+.08,it+.03,L),st(B.wall,ae,C,bt,A,L,0,Ft/2+.02,0,$,Ft,it);let he=Ft+.02;((De,Ve,xn,On,Pi,fr)=>{let dr=r();if(K.shed&&dr<K.shed){st(B.shed,ae,C,bt,A,L,xn,Pi,On,De,.14,Ve);let[tt,Pt]=lt(C,A,L,xn,On);W.makeRotationFromEuler(Ge.set(-Math.atan2(.14,Ve),L,0,"YXZ")).scale(ce.set(De+.12,.03,Math.hypot(Ve,.14)+.12)).setPosition(tt,bt+Pi+.085,Pt),s.addM(B.box,Me,W);return}let R=De>=Ve,G=R?Ve:De,nt=R?De:Ve,j=R?Math.PI/2:0;dr<(K.shed||0)+K.gable?(st(B.fill,ae,C,bt,A,L,xn,Pi-.005,On,G-.01,fr*.84,nt-.01,j),st(B.gable,Me,C,bt,A,L,xn,Pi-.02,On,G+.14,fr,nt+.11,j)):(st(B.box,Me,C,bt,A,L,xn,Pi+.008,On,De+.13,.024,Ve+.13),st(B.hip,Me,C,bt,A,L,xn,Pi+.02,On,G+.13,fr*.82,nt+.13,j))})($,it,0,0,he,it*.44),le(C,bt,A,L,$,it,.2,2),dt&&le(C,bt,A,L,$,it,.42,2),st(B.box,"#7a5438",C,bt,A,L,0,.1,it/2,.09,.17,.024);let Xe=r();if(Xe<.35)st(B.box,Me,C,bt,A,L,0,.215,it/2+.05,.2,.02,.12);else if(Xe<.6&&dt)st(B.box,Wt,C,bt,A,L,$*.1,.3,it/2+.045,$*.6,.07,.09),st(B.box,"#9fb4bf",C,bt,A,L,$*.1,.325,it/2+.04,$*.55,.03,.08);else if(Xe<.75){let[De,Ve]=lt(C,A,L,$*.5+.1,.05);i.nearestPath(De,Ve).d>.75&&(st(B.wall,ae,C,bt,A,L,$*.5+.06,.12,.04,.2,.24,it*.7),st(B.box,Me,C,bt,A,L,$*.5+.06,.25,.04,.27,.025,it*.7+.08))}let wn=r(),ti=(De,Ve)=>{let[xn,On]=lt(C,A,L,De,Ve);return i.nearestPath(xn,On).d>.66&&u(xn,On,.03)?[xn,On]:null};if(wn<.4){let De=ti(-$*.42,it/2+.13);De&&Bt(De[0],De[1],"#5d9a4c",.075);let Ve=ti(-$*.2,it/2+.14);Ve&&Bt(Ve[0],Ve[1],J(["#6aa654","#e58fa8","#f0c24d"]),.06)}if(wn>.55){let De=ti($/2+.17,it*.25);if(De){let Ve=h(De[0],De[1]),xn=J(["#e9e7e0","#5a7fa8","#b84c42","#74808a","#e0b84a"]);s.add(B.wall,xn,De[0],Ve+.055,De[1],.11,.06,.23,L),s.add(B.wall,"#465461",De[0],Ve+.095,De[1],.095,.04,.12,L)}}if(wn>.3&&wn<.75){let De=ti(-$/2-.14,-it*.2);De&&pt(De[0],De[1],Ad[q],.6)}return l(C,A,Math.max($,it)*.56),fe++,!0},W=new de,Ge=new fn,ce=new O,Ae=["#d9534a","#3f8f7c","#e0a13a","#4a78a8","#b85f8f","#5a9a4f"],Mt=(C,A,L,q)=>{let K=Mo[q]||Mo.central,$=.6+r()*.24,it=.52,dt=Et(C,A,L,$+.06,it+.06);if(!dt)return!1;let St=dt.y,bt=q==="ofuna"?2+Math.floor(r()*2):1+Math.floor(r()*2),Ft=.05+bt*.24,ae=J(K.walls),Me=J(Ae);s.add(B.box,"#b9b2a4",C,(St+dt.lo-.05)/2,A,$+.03,St-dt.lo+.06,it+.03,L),st(B.wall,ae,C,St,A,L,0,Ft/2,0,$,Ft,it),st(B.box,Qt,C,St,A,L,-$*.08,.095,it/2,$*.7,.15,.02),st(B.box,"#7a5438",C,St,A,L,$*.36,.09,it/2,.1,.17,.024);for(let he=0;he<6;he++)st(B.box,he%2?"#fdfaf2":Me,C,St,A,L,(he-2.5)*$/6,.215,it/2+.06,$/6,.026,.14);st(B.box,Me,C,St,A,L,0,.27,it/2+.012,$*.8,.06,.03);for(let he=1;he<bt;he++)le(C,St,A,L,$,it,.17+he*.24,3);if(q==="central"||q==="tebiro"){let he=J(K.roofs);st(B.fill,ae,C,St,A,L,0,Ft-.004,0,it-.01,.17,$-.01,Math.PI/2),st(B.gable,he,C,St,A,L,0,Ft-.015,0,it+.13,.21,$+.08,Math.PI/2)}else st(B.box,"#9aa0a4",C,St,A,L,0,Ft+.012,0,$+.03,.03,it+.03),st(B.box,"#c9ccc9",C,St,A,L,$*.2,Ft+.07,-.08,.16,.09,.14);return l(C,A,Math.max($,it)*.55),!0},Oe=(C,A,L,q,K="ofuna")=>{i.street&&(q=Math.min(q,Math.max(2,Math.floor((i.nearestPath(C,A).d-.4)/.5))));let $=.72+r()*.34,it=.6+r()*.18,dt=Et(C,A,L,$+.05,it+.05,.62,.5,.16+q*.2);if(!dt)return!1;let St=dt.y,bt=.1+q*.2,Ft=J(Mo[K].walls),ae=r(),Me=J(["#b7674a","#5f7f98","#7d8a72","#c9a05c"]);s.add(B.box,"#b5b1a8",C,(St+dt.lo-.05)/2,A,$+.05,St-dt.lo+.06,it+.05,L),st(B.wall,Ft,C,St,A,L,0,bt/2,0,$,bt,it),ae<.5&&st(B.box,Me,C,St,A,L,$*.38,bt/2+.03,0,$*.2,bt+.06,it+.03);for(let he=0;he<q;he++)for(let Ie of[1,-1]){let Xe=.17+he*.2;if(ae<.55)st(B.box,Qt,C,St,A,L,-$*.08,Xe+.03,Ie*it/2,$*.72,.09,.02),st(B.box,Wt,C,St,A,L,-$*.08,Xe-.035,Ie*(it/2+.03),$*.76,.045,.06);else for(let wn=0;wn<4;wn++)st(B.box,Qt,C,St,A,L,(wn-1.5)*$*.23,Xe+.02,Ie*it/2,$*.15,.11,.02)}for(let he of[1,-1])st(B.box,Qt,C,St,A,L,he*$/2,bt*.55,0,.02,bt*.6,.09);return st(B.box,J(Ae),C,St,A,L,0,.11,it/2+.03,$*.92,.035,.08),st(B.box,"#a7abad",C,St,A,L,0,bt+.015,0,$+.03,.035,it+.03),st(B.box,"#d5d6d2",C,St,A,L,0,bt+.03,0,$-.06,.02,it-.06),st(B.wall,"#c4c8c8",C,St,A,L,-$*.22,bt+.09,0,$*.26,.13,it*.36),st(B.box,"#8f979b",C,St,A,L,$*.15,bt+.06,.06,.12,.07,.1),r()<.45&&st(B.box,J(Ae),C,St,A,L,0,bt+.13,it/2-.04,$*.5,.15,.025),l(C,A,Math.max($,it)*.58),!0},Xt=(C,A,L,q)=>{let K=En(C,L);for(let $ of K)for(let it of[1,-1]){let dt=$.x-$.dz*it*A,St=$.z+$.dx*it*A,bt=i.nearestTile(dt,St).tile.zone;q(dt,St,Math.atan2($.dz*it,-$.dx*it),bt,$)}};En(i.scenery.r304.filter(C=>C[1]>-7.4&&C[1]<3.4),.62).forEach((C,A,L)=>{let q=L[Math.min(L.length-1,A+1)],K=L[Math.max(0,A-1)],$=Math.hypot(q.x-K.x,q.z-K.z)||1,it=-(q.z-K.z)/$,dt=(q.x-K.x)/$;for(let St of[-.5,.5]){let bt=C.x+it*St,Ft=C.z+dt*St;i.nearestPath(bt,Ft).d>.72&&u(bt,Ft,.03)&&(pt(bt,Ft,"spring",.62,!0,!0),l(bt,Ft,.12))}});let ee=i.scenery.r304.filter(C=>C[1]<-12.2),U=i.scenery.r304.filter(C=>C[1]>-12.6&&C[1]<-8);Xt(ee,.86,.98,(C,A,L)=>{A>-18.6&&(r()<.7?Oe(C,A,L,3+Math.floor(r()*3)):Mt(C,A,L,"ofuna"))}),Xt(U,.8,.9,(C,A,L)=>Mt(C,A,L,"tebiro")),Xt(S,.76,.86,(C,A,L)=>Mt(C,A,L,"tebiro")),Xt([[4.95,8.6],[4.95,.6]],.98,.86,(C,A,L)=>Mt(C,A,L,"central"));for(let C=0;C<260;C++){let A=r()*6.3,L=.8+r()*3.3,q=-6.6+Math.cos(A)*L,K=-16.6+Math.sin(A)*L*.9,$=i.nearestTile(q,K).tile,it=i.tangent.get($.id);$.zone==="ofuna"&&(r()<.6?Oe(q,K,Math.atan2(it.x,it.z)+Math.PI/2,2+Math.floor(r()*4)):Mt(q,K,Math.atan2(it.x,it.z)+Math.PI/2,"ofuna"))}let T=[];{let C=(q,K,$)=>{let it=[],dt=()=>{it.length>14&&T.push(it),it=[]};for(let St=0;St<q.length-1;St++){let bt=i.edge(q[St],q[St+1]);if(!bt){dt();continue}for(let Ft=0;Ft<1;Ft+=.12/bt.arc){let ae=bt.atF(Ft),Me=bt.dirF(Ft),he=ae.x-Me.z*K,Ie=ae.z+Me.x*K,Xe=Math.abs(h(he+.3,Ie)-h(he-.3,Ie))+Math.abs(h(he,Ie+.3)-h(he,Ie-.3));i.nearestPath(he,Ie).d>Math.abs(K)-.12&&Xe<.75&&Ie<bn(he)-2.3&&u(he,Ie,.22)&&$(i.nearestTile(he,Ie).tile.zone)?it.push([he,Ie]):dt()}}dt()},A=q=>{let K=[],$="T00";for(;;){K.push($);let it=i.byId.get($).next;if(!it.length)return K;$=it[q&&it.length>1?1:0]}},L=q=>q!=="kitakamakura"&&q!=="ofuna";for(let q of[!1,!0])for(let K of[1.95,-1.95])C(A(q),K,L)}let Q=[];for(let C of T){let A=C.filter(([K,$])=>Q.every(([it,dt])=>(it-K)**2+(dt-$)**2>.8));if(A.length<14)continue;let L=A.filter((K,$)=>$%5===0),q=!0;for(let K=1;K<L.length;K++)Math.hypot(L[K][0]-L[K-1][0],L[K][1]-L[K-1][1])>1.2&&(q=!1);if(!(!q||L.length<3)){t.add(Ji(i,L,.36,.016,m,.15,.02));for(let K of En(L,.3))l(K.x,K.z,.2),Q.push([K.x,K.z]);Xt(L,.58,.82,(K,$,it,dt)=>pe(K,$,it,dt));for(let K of En(L,1.9)){let $=K.x-K.dz*.24,it=K.z+K.dx*.24,dt=h($,it);s.add(B.cyl,"#9a938a",$,dt+.42,it,.022,.84,.022),s.add(B.box,"#8a837a",$,dt+.76,it,.2,.014,.014,Math.atan2(K.dx,K.dz))}}}Xt(i.scenery.r304.filter(C=>C[1]>-8),.86,.9,(C,A,L,q)=>r()<.2?Mt(C,A,L,"tebiro"):pe(C,A,L,q)),Xt(nr(2.3),0,.95,(C,A,L,q)=>{C>-15&&C<6&&(r()<.3?Mt(C,A,0,q):pe(C,A,0,q))});let xt={west:1,tebiro:.8,ofuna:.4,yama:.75,coastwest:.95,shichiri:1,central:.95,kitakamakura:.1};for(let C=0;C<5200;C++){let A=-19.5+r()*27,L=-17+r()*26.5,q=i.nearestPath(A,L).d;if(q<1.02||q>6.2||!u(A,L,.4))continue;let K=i.nearestTile(A,L).tile,$=i.tangent.get(K.id);if(r()>xt[K.zone]*(q<3?1:.3))continue;let it=Math.atan2($.x,$.z)+Math.PI/2;(K.anchor.x-A)*Math.sin(it)+(K.anchor.z-L)*Math.cos(it)<0&&(it+=Math.PI),r()<.08&&K.zone!=="west"&&K.zone!=="yama"?Mt(A,L,it,K.zone):pe(A,L,it,K.zone)}for(let[C,A,L]of[[-7.62,-10.8,0],[-7.86,-11.8,0],[-7.15,-11.15,Math.PI/2]])for(let q=-2;q<=2;q++){let[K,$]=lt(C,A,L+.2,q*.095,0);s.add(B.box,"#f7f5ec",K,h(K,$)+.03,$,.045,.008,.24,L+.2)}for(let[C,A]of[[-7.3,-10.75],[-8.15,-11.75]]){let L=h(C,A);s.add(B.cyl,"#7f868a",C,L+.3,A,.024,.6,.024),s.add(B.box,"#4a5358",C+.09,L+.58,A,.2,.06,.04),["#4fae6a","#e6b93e","#d8483c"].forEach((q,K)=>s.add(B.bush,q,C+.03+K*.06,L+.58,A+.022,.022,.022,.014))}for(let C=0,A=0;C<300&&A<7;C++){let L=-17+r()*9,q=-13.6+r()*6,K=.2,$=Et(L,q,K,1.15,.85,.7,.16);if(!$||i.nearestTile(L,q).tile.zone!=="tebiro"||!u(L,q,.6))continue;A++,l(L,q,.62),s.add(B.box,"#93714e",L,$.y-.02,q,1.1,.06,.8,K);let it=J(["#7cbf4e","#a8cc52","#62aa52","#d9c04e"]);for(let dt=0;dt<7;dt++){let[St,bt]=lt(L,q,K,0,(dt-3)*.105);s.add(B.box,it,St,$.y+.03,bt,1,.05,.05,K)}}for(let C=-15;C<7;C+=.62){let A=C+r()*.3,L=bn(A),q=r();if(!(Math.abs(A+3.5)<1.6)){if(q<.34){let K=L+.02,$=Math.max(h(A,K),.03),it=J(["#e8574a","#f2b63c","#4aa3c2","#ffffff","#f28ba8"]);s.add(B.cyl,"#f4f1e8",A,$+.12,K,.014,.24,.014),s.add(B.hip,it,A,$+.2,K,.28,.09,.28,r()*3),s.add(B.box,J(["#fff3d6","#bfe0ea","#f7c9b8"]),A+.16,$+.012,K+.02,.1,.012,.22,r())}else if(q<.46){let K=L-.04,$=h(A,K);s.add(B.wall,J(["#fdf6e4","#ff9f7a","#5fb8c9"]),A,$+.1,K,.05,.24,.018,r())}}}for(let C=-14.5;C<6;C+=1.05){let A=bn(C)-1.06;Math.abs(C+3.5)>1.9&&u(C,A,-.1)&&se(C,A,.85+r()*.3)}for(let[C,A,L]of[[-13,15.5,1],[-9.2,13.6,.8],[-6.4,16,1.1],[.8,14.4,.9],[3.4,13.2,.75],[-16.5,13.4,.7]])s.add(B.wall,"#ffffff",C,.05,A,.16*L,.09*L,.5*L,.5),s.add(B.sail,J(["#ffffff","#f7d8c8","#cfe6ee"]),C,.42*L,A,.32*L,.7*L,.05*L,.5+Math.PI/2);let ft=.52;for(let C=-24;C<=14;C+=ft)for(let A=-24;A<=14;A+=ft){let L=A+(r()-.5)*ft*.8,q=C+(r()-.5)*ft*.8,K=q-bn(L);if(K>-1.4){K<-1&&r()<.2&&u(L,q,.12)&&zt(L,q,.2+r()*.08);continue}let $=i.nearestPath(L,q).d;if($<.74)continue;let it=h(L,q),dt=i.nearestTile(L,q),St=dt.d<6?dt.tile.zone:q<-14?"kitakamakura":q>3?"central":"yama",bt=Ad[St],Ft=.5+.5*Math.sin(L*.9+Math.sin(q*.7)*1.6)*Math.cos(q*.8-L*.25),ae=St==="kitakamakura"?.75:it>1.25?.9:$>5?.8:St==="ofuna"?.12:.18+Ft*.34;if($>.95&&u(L,q,.17)&&r()<ae&&(!i.street||$>2.4||Dt(L,q,it+.6,.16)))pt(L,q,bt,it>1.25||$>5?1.25:.95,$<3.4,$>6&&bt==="spring"?r()<.12:null),l(L,q,.13);else if($<3.2&&u(L,q,.09)){let Me=r();if(Me<.3)Bt(L,q,J(wd[bt]),.06+r()*.05);else if(Me<.5){let he=J({spring:["#f7b6c6","#fff2a8","#ffffff"],earlysummer:["#8fa6e8","#b9a0e6","#ffffff"],summer:["#ffd24d","#ff9f6b","#ffffff"],autumn:["#e8964a","#d9645a","#f0d070"]}[bt]);for(let Ie=0;Ie<4;Ie++){let Xe=L+(r()-.5)*.24,wn=q+(r()-.5)*.24;s.add(B.bush,he,Xe,h(Xe,wn)+.022,wn,.022,.02,.022)}}else Me<.55&&s.add(B.bush,"#b3ab9c",L,it+.02,q,.07,.05,.06,r()*6)}}let wt=(()=>{let C=new Te,A=(L,q,K,$,it)=>{let dt=new Nt(L,Ne(q));dt.position.set(K,$,it),C.add(dt)};return A(Ce(.12,.06,.25,.022,1),"#ffffff",0,.05,0),A(Ce(.105,.05,.13,.018,1),"#5c6f7e",0,.095,-.01),A(new Je(.128,.03,.045),"#30363c",0,.026,.075),A(new Je(.128,.03,.045),"#30363c",0,.026,-.075),Zi(C).geometry})(),It=(()=>{let C=new Te,A=(L,q,K,$,it)=>{let dt=new Nt(L,Ne(q));dt.position.set(K,$,it),C.add(dt)};return A(Ce(.14,.15,.44,.022,1),"#ffffff",0,.105,0),A(new Je(.145,.05,.4),"#5c6f7e",0,.13,0),A(new Je(.146,.025,.43),"#3f9a6a",0,.07,0),Zi(C).geometry})(),ot=new Te;n.add(ot);let ht=new be({vertexColors:!0,roughness:.5}),At=[i.scenery.r304.slice(0,-4),nr(.62,-19,11)].map(C=>En(C,.08)),k=[];At.forEach((C,A)=>{for(let L=0;L<(A?9:10);L++)k.push({pts:C,dir:L%2?1:-1,off:L/(A?9:10),v:.42+L%3*.03,bus:L%5===3,c:["#f2f1ec","#d9584c","#5b86b0","#e8bf4c","#7d8891","#69a37e"][(L*5+A)%6]})}),At.forEach(C=>C.forEach(A=>{A.y=Math.max(h(A.x,A.z),h(A.x-A.dz*.14,A.z+A.dx*.14),h(A.x+A.dz*.14,A.z-A.dx*.14),.07)+.03,A.k=an(.68,.95,i.nearestPath(A.x,A.z).d)}));let ut=[!1,!0].map(C=>{let A=k.filter(q=>q.bus===C),L=new zi(C?It:wt,ht,A.length);return A.forEach((q,K)=>L.setColorAt(K,new qt(C?"#ffffff":q.c))),L.castShadow=!0,L.frustumCulled=!1,ot.add(L),{m:L,d:A}}),rt=C=>{for(let{m:A,d:L}of ut)L.forEach((q,K)=>{let $=q.pts.length,it=$*.08,dt=(q.off*it+C*q.v)%it/.08;q.dir<0&&(dt=$-1-dt);let St=Math.max(0,Math.min($-2,Math.floor(dt))),bt=dt-St,Ft=q.pts[St],ae=q.pts[St+1],Me=Math.min(1,Math.min(dt,$-1-dt)*.08/.6),he=Math.max(.001,(Ft.k+(ae.k-Ft.k)*bt)*Me),Ie=Ft.dx*q.dir,Xe=Ft.dz*q.dir;W.makeRotationY(Math.atan2(Ie,Xe)).scale(ce.setScalar(he)).setPosition(Ft.x+(ae.x-Ft.x)*bt+Xe*.14,Ft.y+(ae.y-Ft.y)*bt,Ft.z+(ae.z-Ft.z)*bt-Ie*.14),A.setMatrixAt(K,W)}),A.instanceMatrix.needsUpdate=!0};rt(3),e.updateMatrixWorld(!0);let Rt=[];e.traverse(C=>{C.isMesh&&!s.addMesh(C)&&Rt.push(C)});for(let C of Rt){C.updateWorldMatrix(!0,!1);let A=C.matrixWorld.clone();t.add(C),A.decompose(C.position,C.quaternion,C.scale)}let yt=new be({vertexColors:!0,roughness:.84,shadowSide:ai});Td(yt,!0);for(let C of s.build(yt))t.add(C);t.traverse(C=>{C.isMesh&&C.material&&C.material!==yt&&!C.material.isMeshBasicMaterial&&Td(C.material)});let Tt=new hr(P.map(C=>({x:C.x,y:0,z:C.z})));P.forEach(C=>{C.y=Math.max(h(C.x,C.z),.07)+.035});{let C=P.map((A,L)=>{let q=0,K=0;for(let $=-10;$<=10;$++){let it=P[L+$];it&&(q+=it.y,K++)}return q/K});Tt.p.forEach((A,L)=>{A.y=C[L]})}let Yt=[{o:w,dy:0,run:new yo(new hr(Tt.p),{v:1.05,a:.3,dwell:2.4})},{o:z,dy:-.4,run:new yo(new hr(N),{v:1.35,a:.3,dwell:2.6,start:9})}],oe=C=>{for(let A of Yt){let L=A.run.rail.at(A.run.dist(C),zy);A.o.position.set(L.x,L.y+A.dy,L.z),A.o.rotation.set(-Math.atan2(L.dy,Math.hypot(L.dx,L.dz)),Math.atan2(L.dx,L.dz),0,"YXZ")}};oe(0);let _t=!1,Jt=!1;return{group:t,labels:d,plots:Kt,signs:gt,houseCount:fe,rides:Yt,setStill(C,A){_t=C,Jt=!!A,ot.visible=!C&&!A},update(C){_t||(oe(C),!Jt&&(ur.uTime.value=C,rt(C)))}}}var zy={};var Gl=null;function ky(){if(Gl)return Gl;let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,4,32,32,30);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Gl=new ri(i),Gl}function Id(i){let t=new Te,e=new Te,n=new be({color:i,roughness:.32,metalness:.15}),s=new be({color:"#262c33",roughness:.7}),r=new be({color:"#9fd3f0",roughness:.08,metalness:.4}),o=new be({color:"#e8ecef",roughness:.25,metalness:.8}),a=new Nt(new ui(.42,.16,.68,4,.07),n);a.position.y=.135;let c=new ui(.36,.16,.4,4,.07),l=c.attributes.position;for(let x=0;x<l.count;x++)l.getY(x)>0&&(l.setX(x,l.getX(x)*.88),l.setZ(x,l.getZ(x)*.82));c.computeVertexNormals();let u=new Nt(c,r);u.position.set(0,.27,-.04);let h=new Nt(new ui(.3,.035,.3,3,.015),n);h.position.set(0,.35,-.05);let d=new be({color:"#fff7d1",emissive:"#fff1b0",emissiveIntensity:.5,roughness:.2}),p=new be({color:"#e0453a",emissive:"#a01e14",emissiveIntensity:.3,roughness:.3});for(let x of[-.13,.13]){let y=new Nt(new We(.035,16,10),d);y.scale.set(1.2,.8,.5),y.position.set(x,.15,.338),e.add(y);let M=new Nt(new ui(.07,.035,.02,2,.008),p);M.position.set(x,.16,-.342),e.add(M)}for(let x of[.335,-.335]){let y=new Nt(new ui(.4,.04,.04,2,.018),o);y.position.set(0,.075,x),e.add(y)}e.add(a,u,h);let f=new Se(.075,.075,.07,20);f.rotateZ(Math.PI/2);let _=new Se(.04,.04,.074,16);_.rotateZ(Math.PI/2);for(let[x,y]of[[-.19,.22],[.19,.22],[-.19,-.22],[.19,-.22]]){let M=new Nt(f,s);M.position.set(x,.075,y);let S=new Nt(_,o);S.position.set(x,.075,y),e.add(M,S)}let m=Zi(e);e.clear(),e.add(m);let g=new Nt(new Un(.62,.86),new Hn({map:ky(),transparent:!0,depthWrite:!1}));return g.rotation.x=-Math.PI/2,g.position.y=.006,g.renderOrder=3,t.add(g),t.add(e),e.scale.setScalar(.92),t.userData={body:e},t}function Pd(){let i=new Te,t=new Nt(new Vs(.48,.56,40),new Hn({color:16777215,transparent:!0,opacity:.95,depthWrite:!1,side:$e}));t.rotation.x=-Math.PI/2;let e=new Nt(new Vs(.56,.7,40),new Hn({color:16777215,transparent:!0,opacity:.35,depthWrite:!1,side:$e}));return e.rotation.x=-Math.PI/2,t.renderOrder=e.renderOrder=4,i.add(t,e),i.userData={ring:t,glow:e},i}function Fh(i="#ffffff"){let t=new pn;t.moveTo(0,.32),t.lineTo(.22,.06),t.lineTo(.09,.06),t.lineTo(.09,-.22),t.lineTo(-.09,-.22),t.lineTo(-.09,.06),t.lineTo(-.22,.06),t.closePath();let e=new Mn(t,{depth:.03,bevelEnabled:!0,bevelThickness:.01,bevelSize:.012,bevelSegments:3});e.rotateX(-Math.PI/2),e.rotateY(Math.PI);let n=new Nt(e,new Yr({color:i,emissive:i,emissiveIntensity:.35}));return n.castShadow=!0,n}var Vl=Math.PI/180,Wl=i=>{for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i},Xl=class{constructor(t){this.camera=t,this.fov=45,this.pitch=59,this.dist=12,this.distNow=12,this.lookK=.15,this.yaw=0,this.yawVel=0,this.lookKNow=.15,this.pitchNow=59,this.yawTarget=0,this.target=new O,this.carPos=new O,this.carYaw=0,this.smoothAim=new O,this.manual={yaw:0,pitch:0,dist:0,active:!1},this.tween=null,this.mode="LOBBY",this.initialized=!1,this.ov=null,t.fov=this.fov,t.near=.1,t.far=160,t.updateProjectionMatrix()}setTarget(t,e){if(this.carPos.copy(t),this.ov){e&&(this.carYaw=Math.atan2(e.x,e.z));return}this.target.copy(t),e&&(this.yawTarget=Math.atan2(e.x,e.z))}focus(t,e,{far:n=!1,instant:s=!1}={}){if(this.setTarget(t,e),this.resetManual(),s||!this.initialized){this.snap();return}let r=this.smoothAim.clone(),o=n?950:560;this.tween={t0:performance.now(),dur:o,from:r,fromYaw:this.yaw,fromD:this.distNow,fromP:this.pitchNow,far:n}}get D(){return this.ov?this.ov.dist:this.dist}get P(){return this.ov?this.ov.pitch:this.pitch}get K(){return this.ov?0:this.lookK}goVisit(t,e,n,s){this.resetManual(),this.ov={dist:n,pitch:s},this.target.copy(t),this.yawTarget=Math.atan2(e.x,e.z),this.tween={t0:performance.now(),dur:900,from:this.smoothAim.clone(),fromYaw:this.yaw,fromD:this.distNow,fromP:this.pitchNow,far:!0}}leaveVisit(){this.ov&&(this.ov=null,this.target.copy(this.carPos),this.yawTarget=this.carYaw,this.tween={t0:performance.now(),dur:900,from:this.smoothAim.clone(),fromYaw:this.yaw,fromD:this.distNow,fromP:this.pitchNow,far:!0})}resetManual(){this.manual={yaw:0,pitch:0,dist:0,active:!1}}manualRotate(t,e){this.manual.yaw=Wl(this.manual.yaw+t),this.manual.pitch=Math.max(55-this.pitch,Math.min(65-this.pitch,this.manual.pitch+e)),this.manual.active=!0}manualZoom(t){let e=this.dist;this.manual.dist=Math.max(8.5-e,Math.min(18-e,this.manual.dist+t)),this.manual.active=!0}pose(t,e,n,s,r){let o=new O(Math.sin(e),0,Math.cos(e)),a=s*Vl,c=t.clone().addScaledVector(o,n*r);c.y+=.12;let l=c.clone().addScaledVector(o,-n*Math.cos(a));return l.y+=n*Math.sin(a),{aim:c,pos:l}}snap(){this.yaw=this.yawTarget+this.manual.yaw,this.distNow=this.dist+this.manual.dist;let{aim:t,pos:e}=this.pose(this.target,this.yaw,this.distNow,this.pitch+this.manual.pitch,this.lookK);this.camera.position.copy(e),this.smoothAim.copy(t),this.camera.lookAt(t),this.initialized=!0,this.tween=null,this.yawVel=0,this.lookKNow=this.lookK,this.pitchNow=this.pitch+this.manual.pitch}update(t){t=Math.min(t,.1);let e=1-Math.exp(-12*t),n=this.yawTarget+this.manual.yaw;if(this.tween){let d=this.tween,p=Math.min(1,(performance.now()-d.t0)/d.dur),f=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;this.yaw=d.fromYaw+Wl(n-d.fromYaw)*f;let _=d.far?Math.sin(p*Math.PI)*3:Math.sin(p*Math.PI)*.8;this.distNow=(d.fromD==null?this.D:d.fromD+(this.D-d.fromD)*f)+_,this.pitchNow=d.fromP==null?this.P:d.fromP+(this.P-d.fromP)*f;let m=this.pose(this.target,this.yaw,this.distNow,this.pitchNow,this.K),g=d.from.clone().lerp(m.aim,f),x=g.clone(),y=this.pitchNow*Vl,M=new O(Math.sin(this.yaw),0,Math.cos(this.yaw));x.addScaledVector(M,-this.distNow*Math.cos(y)),x.y+=this.distNow*Math.sin(y),this.camera.position.copy(x),this.smoothAim.copy(g),this.camera.lookAt(g),p>=1&&(this.tween=null,this.yawVel=0,this.pitchNow=this.P,this.lookKNow=this.K);return}let s=Wl(n-this.yaw),r=this.manual.active?9:3.2;this.yawVel+=(r*r*s-2*r*this.yawVel)*t;let o=66*Vl*(this.manual.active?4:1);this.yawVel=Math.max(-o,Math.min(o,this.yawVel)),this.yaw=Wl(this.yaw+this.yawVel*t);let a=this.D+this.manual.dist;this.distNow+=(a-this.distNow)*(1-Math.exp(-2.5*t)),this.lookKNow+=(this.K-this.lookKNow)*(1-Math.exp(-2*t));let c=this.P+this.manual.pitch;this.pitchNow+=(c-this.pitchNow)*(1-Math.exp(-8*t));let{aim:l}=this.pose(this.target,this.yaw,this.distNow,this.pitchNow,this.lookKNow);this.smoothAim.lerp(l,e);let u=this.pitchNow*Vl,h=new O(Math.sin(this.yaw),0,Math.cos(this.yaw));this.camera.position.copy(this.smoothAim).addScaledVector(h,-this.distNow*Math.cos(u)),this.camera.position.y+=this.distNow*Math.sin(u),this.camera.lookAt(this.smoothAim)}adapt(t,e){this.manual.active||this.tween||this.ov||!t||(t.carY!=null&&(t.carY<.63?this.lookK=Math.min(.3,this.lookK+.05*e):t.carY>.73&&(this.lookK=Math.max(.04,this.lookK-.05*e))),t.visible>30?this.dist=Math.max(9,this.dist-(.8+(t.visible-30)*.12)*e):t.visible<15&&(this.dist=Math.min(16,this.dist+(.8+(15-t.visible)*.25)*e)),t.carWpct>3.8&&t.visible<30?this.dist=Math.min(16,this.dist+(.6+(t.carWpct-3.8)*3)*e):t.carWpct>0&&t.carWpct<2.4&&t.visible>15&&(this.dist=Math.max(9,this.dist-(.6+(2.4-t.carWpct)*3)*e)))}};var Hy=new O,Ld={x:0,z:0,s:1},Oh=.2,Gy=.5,Nd=9,Dd=80,Ud=i=>new O(i.x,i.y,i.z),ql=class{constructor(){this.cars=new Map,this.houses=new Map,this.state=null,this.listeners={},this.offs=[]}on(t,e){(this.listeners[t]=this.listeners[t]||[]).push(e)}fire(t,e){(this.listeners[t]||[]).forEach(n=>n(e))}init({mount:t,overlay:e,def:n,quality:s="high",still:r=!1}){this.mount=t,this.overlay=e,this.def=n;let o=this.L=Cl(n),a=this.renderer=new js({antialias:!0,powerPreference:"high-performance"});a.shadowMap.enabled=!0,a.shadowMap.type=Pa,a.toneMapping=ls,a.toneMappingExposure=.92,a.domElement.className="k3d-canvas",t.appendChild(a.domElement),a.domElement.addEventListener("webglcontextlost",y=>{y.preventDefault(),this.fire("contextlost")});let c=this.scene=new is,l=new qt("#bfe3f2");c.background=l,c.fog=new Cr(l,30,66);let u=this.camera=new on(45,16/9,.1,160);this.cam=new Xl(u),c.add(new rs(15398143,9077864,1.5));let h=this.sun=new Xi(16773336,2.65);h.position.set(6,14,8),h.castShadow=!0,h.shadow.mapSize.set(2048,2048);let d=h.shadow.camera;d.left=-13,d.right=13,d.top=13,d.bottom=-13,d.near=1,d.far=50,h.shadow.bias=-5e-4,h.shadow.radius=3,h.shadow.normalBias=.02,c.add(h,h.target);let p=new Xi(15331839,.75);p.position.set(-7,6,-6),c.add(p),Rd(o);let f=[[-7,-17,2.6],[o.scenery.kamakura[0]+.7,o.scenery.kamakura[1],1.6],[-11.6,1.2,1.1]];c.add(td(o,{urban:f})),this.sea=ed(),c.add(this.sea);let _=this.rib=hd(o,a);c.add(_.group),this.props=Cd(o),c.add(this.props.group),this.plots=this.props.plots,this.still=r,this.setQuality(s),this.puffs=Vy(),c.add(this.puffs.mesh),this.ring=Pd(),this.ring.visible=!1,c.add(this.ring),this.arrows=[Fh("#ffffff"),Fh("#ffffff")],this.arrows.forEach(y=>{y.visible=!1,c.add(y)}),this.forkLabels=[0,1].map(()=>{let y=document.createElement("div");return y.className="k3d-fork",y.hidden=!0,e.appendChild(y),y});let m=a.domElement,g=null;m.addEventListener("pointerdown",y=>{g={x:y.clientX,y:y.clientY},m.setPointerCapture(y.pointerId)}),m.addEventListener("pointermove",y=>{if(!g||!this.manualAllowed())return;let M=y.clientX-g.x,S=y.clientY-g.y;g={x:y.clientX,y:y.clientY},this.cam.manualRotate(-M*.006,S*.06),this.fire("manual",!0)}),m.addEventListener("pointerup",()=>{g=null}),m.addEventListener("wheel",y=>{this.manualAllowed()&&(y.preventDefault(),this.cam.manualZoom(y.deltaY*.01),this.fire("manual",!0))},{passive:!1}),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.resize(),this.clock=new Qr,this.diagTimer=0,this.lobbyYaw=-1.9,this.focusAt("T00",{instant:!0});let x=()=>{if(this.raf=requestAnimationFrame(x),document.hidden||!this.onScreen){this.asleep=!0;return}let y=this.clock.getDelta();(this.asleep||y>.6)&&(this.asleep=!1,y=1/60,this.wake()),this.update(y)};return this.onScreen=!0,window.IntersectionObserver&&(this.io=new IntersectionObserver(y=>{this.onScreen=y[y.length-1].isIntersecting}),this.io.observe(t)),x(),this}setQuality(t){this.quality=t==="low"?"low":"high";let e=this.quality==="low";this.renderer.setPixelRatio(Math.min(e?1:1.5,window.devicePixelRatio||1)),this.sun.castShadow=!e,this.props.setStill(this.still,e),this.vw&&this.resize()}setInsetRight(t){this.insetTarget=t||0}manualAllowed(){let t=this.state;return!t||t.phase!=="playing"||t.stage==="await_spin"||t.stage==="event"}resetView(){this.cam.resetManual(),this.fire("manual",!1)}resize(){let t=this.mount.getBoundingClientRect(),e=Math.max(1,t.width),n=Math.max(1,t.height);this.renderer.setSize(e,n,!1),this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.vw=e,this.vh=n}applySnapshot(t,{fast:e=!1}={}){let n=this.state;this.state=t;let s=this.L;this.stepMs=t.timing?t.timing.stepMs:380;let r=e||this.stepMs<40,o=new Set;t.players.forEach(u=>{o.add(u.id);let h=this.cars.get(u.id);if(s.byId.has(u.tileId)){if(!h||h.color!==u.color){h&&this.scene.remove(h.obj);let d=Id(u.color);this.scene.add(d);let p=document.createElement("div");p.className="k3d-tag",this.overlay.appendChild(p),h&&h.tag&&h.tag.remove();{let f=s.tilePos(u.tileId),_=s.tangent.get(u.tileId);h={obj:d,color:u.color,tileId:u.tileId,rest:u.tileId,drive:null,edges:null,base:new O(f.x,f.y+Ze,f.z),pos:new O(f.x,f.y+Ze,f.z),off:{x:0,z:0},yaw:Math.atan2(_.x,_.z),grade:s.slope.get(u.tileId)||0,tag:p}}this.cars.set(u.id,h)}h.tag.textContent=u.name,h.tag.style.setProperty("--pc",u.color),h.offline=!u.connected,this.syncCar(h,u,t,r||!n)}});for(let[u,h]of this.cars)o.has(u)||(this.scene.remove(h.obj),h.tag.remove(),this.cars.delete(u));this.layoutSlots(),this.syncHouses(t);let a=t.players.find(u=>u.id===t.currentId),c=!n||n.turnId!==t.turnId||n.currentId!==t.currentId,l=!n||n.stage!==t.stage;if(t.phase==="lobby")this.cam.mode="LOBBY";else if(t.phase==="over")this.cam.mode="RESULT";else if(a&&(this.cam.mode=t.stage==="moving"?"FOLLOW":t.stage==="spinning"?"SPIN":t.stage==="choice"?"CHOICE":t.stage==="event"?"EVENT":"READY",l&&["spinning","moving"].includes(t.stage)&&this.endVisit(),l&&["spinning","moving","choice"].includes(t.stage)&&this.resetView(),c)){this.endVisit(),this.resetView();let u=this.cars.get(a.id),h=u?u.pos.distanceTo(this.cam.target)>7:!1,d=this.forwardFrom(a);this.lookF={x:d.x,z:d.z},this.cam.focus(u?u.base.clone():Ud(s.tilePos(a.tileId)),d,{far:h,instant:!n})}t.phase==="playing"&&n&&n.phase!=="playing"&&this.resetView()}syncCar(t,e,n,s){let r=this.L,o=n.motion&&n.motion.playerId===e.id?n.motion:null;if(t.tileId=e.tileId,s){t.motionId=o?o.id:null,this.place(t,e.tileId);return}if(o&&o.id!==t.motionId){let a=[],c=Math.min(o.cursor||0,o.plannedPath.length),l=o.from||t.rest;for(let u of o.plannedPath){let h=r.edge(l,u);if(!h){a.length=0;break}a.push(h),l=u}if(t.motionId=o.id,t.drive&&this.place(t,o.from||t.rest,!0),a.length&&(o.from||t.rest)===t.rest){let u=[];o.plannedPath.forEach((h,d)=>{this.mayPause(h)&&u.push(d+1)}),t.edges=a,t.drive=new vo({id:o.id,arcs:a.map(h=>h.arc),stepMs:this.stepMs,gates:u,start:0}),c>1&&(t.drive.sync(c,!0),t.drive.resync())}else this.place(t,e.tileId)}if(t.drive)o?t.drive.sync(o.cursor,n.stage==="moving"):t.edges[t.edges.length-1].to===e.tileId?t.drive.sync(t.drive.n,!0):this.place(t,e.tileId);else if(t.rest!==e.tileId&&!(o&&o.id===t.motionId&&o.plannedPath.includes(t.rest)&&o.plannedPath.indexOf(t.rest)>=o.cursor)){let a=r.edge(t.rest,e.tileId);a?(t.edges=[a],t.drive=new vo({id:null,arcs:[a.arc],stepMs:this.stepMs}),t.drive.sync(1,!0)):this.place(t,e.tileId)}}mayPause(t){let e=this.L.byId.get(t),n=e.event,s=this.def.cards;return!!(n.timing==="pass"||n.type==="pay"||n.type==="maintenance"||n.stageUp||s&&(s.passGrantTiles||[]).includes(t))}place(t,e,n){let s=this.L.tilePos(e),r=this.L.tangent.get(e);t.drive=null,t.edges=null,t.rest=e,t.moving=!1,t.grade=this.L.slope.get(e)||0,t.base.set(s.x,s.y+Ze,s.z),n||(t.off.x=t.slot?t.slot.x:0,t.off.z=t.slot?t.slot.z:0,t.yaw=Math.atan2(r.x,r.z))}wake(){for(let t of this.cars.values())t.drive&&(t.drive.resync(),t.drive.done&&this.place(t,t.edges[t.edges.length-1].to));this.cam.initialized=!1,this.wokeUp=!0}layoutSlots(){let t={},e=this.state&&this.state.motion;for(let[s,r]of this.cars){let o=e&&e.playerId===s&&r.drive?this.state.stage!=="moving"&&e.cursor?e.plannedPath[e.cursor-1]:e.plannedPath[e.plannedPath.length-1]:r.tileId;(t[o]=t[o]||[]).push(s)}let n=this.state?this.state.players.map(s=>s.id):[];for(let[s,r]of Object.entries(t)){r.sort((d,p)=>n.indexOf(d)-n.indexOf(p));let o=r.length,a=this.L.tangent.get(s),c=a.x,l=a.z,u=-l,h=c;r.forEach((d,p)=>{let f=this.cars.get(d),_=0,m=0,g=1;o===1||(o===2?_=p?.21:-.21:o<=4?(_=p%2?.21:-.21,m=p<2?.3:-.3,g=.92):o>4&&(_=p%2?.2:-.2,m=.66-Math.floor(p/2)*.44,g=.72)),f.slot={x:u*_+c*m,z:h*_+l*m,s:g}})}}houseLook(t){let e=t.house,n=this.def.housing,s=n&&(n.regions||[]).find(o=>o.id===e.regionId),r=(o,a,c)=>{let l=o&&(o.find(u=>u.id===a)||o.find(u=>u.id===c));return l?l.hex:void 0};return{wall:r(n&&n.wallColors,e.wall,s&&s.defaultWall),roof:r(n&&n.roofColors,e.roof,s&&s.defaultRoof)}}syncHouses(t){let e=new Map;t.players.forEach(s=>{s.house&&(s.house.owning||s.house.sold)&&s.house.plotId&&e.set(s.id,s)});let n=(s,r)=>{this.scene.remove(r.obj),r.obj.geometry.dispose(),r.el.remove(),this.houses.delete(s),this.showSign(r.plotId,!0),this.visit&&this.visit.id===s&&this.endVisit()};for(let[s,r]of this.houses){let o=e.get(s);(!o||r.key!==[o.house.plotId,o.house.gradeId,o.house.wall,o.house.roof,o.color].join())&&n(s,r)}for(let[s,r]of e){let o=this.houses.get(s);if(!o){let[c,l]=r.house.plotId.split("-"),u=(this.plots[c]||[])[+l]||(this.plots[c]||[])[0];if(!u)continue;let h=this.houseLook(r),d=kl(c,r.house.gradeId,h.wall,h.roof,r.color);d.position.set(u.x,u.y+.006,u.z),d.rotation.y=u.ry||0,this.scene.add(d);let p=document.createElement("button");p.type="button",p.className="k3d-house",p.style.setProperty("--pc",r.color),p.addEventListener("click",()=>this.fire("house",s)),this.overlay.appendChild(p),o={obj:d,el:p,plot:u,plotId:r.house.plotId,key:[r.house.plotId,r.house.gradeId,r.house.wall,r.house.roof,r.color].join(),top:new An().setFromObject(d).max.y},this.houses.set(s,o),this.showSign(o.plotId,!1)}let a=r.name+"\u306E\u5BB6"+(r.house.sold?"\uFF08\u58F2\u5374\u6E08\u307F\uFF09":"");o.el.textContent!==a&&(o.el.textContent=a),o.el.classList.toggle("sold",!!r.house.sold)}}showSign(t,e){let n=this.props.signs,s=n.userData.index.get(t);if(s!=null){for(let r=0;r<12;r++)n.instanceMatrix.array[s*16+r]=e?n.userData.base[s*16+r]:0;n.instanceMatrix.needsUpdate=!0}}playHouse(t){let e=this.houses.get(t);if(!e)return!1;this.resetView();let n=e.plot.ry||0,s=performance.now();return this.visit={id:t,t0:s,build0:s+900,build1:s+2700,end:s+4300},e.el.classList.add("building"),e.obj.scale.set(1,this.still?1:.001,1),this.cam.goVisit(new O(e.plot.x,e.plot.y+.1,e.plot.z),{x:-Math.sin(n+.35),z:-Math.cos(n+.35)},5.4,48),!0}endVisit(){let t=this.visit;if(!t)return;this.visit=null;let e=this.houses.get(t.id);e&&(e.obj.scale.set(1,1,1),e.el.classList.remove("building","fresh")),this.puffs.mesh.visible=!1,this.cam.leaveVisit()}updateVisit(t){let e=this.visit,n=e&&this.houses.get(e.id);if(!n)return;let s=Math.max(0,Math.min(1,(t-e.build0)/(e.build1-e.build0))),r=s<.8?1-Math.pow(1-s/.8,2.2):1+.05*Math.sin((s-.8)/.2*Math.PI);this.still||n.obj.scale.set(1,Math.max(.001,r),1),this.puffs.play(n.plot,s,this.still),s>=1&&n.el.classList.contains("building")&&(n.el.classList.remove("building"),n.el.classList.add("fresh"),this.fire("built",e.id)),t>e.end&&this.endVisit()}forwardFrom(t){let e=this.L,n=e.tilePos(t.tileId),s=[t.tileId],r=(h,d)=>{let p=e.byId.get(h);if(!p||!d||!p.next.length)return[];let f;if(p.next.length>1){let _=t.forkChoices&&t.forkChoices[h];if(!_)return p.next.slice();f=_}else f=p.next[0];return[f].concat(r(f,d-1))};if(s=r(t.tileId,3),!s.length){let h=e.tangent.get(t.tileId);return{x:h.x,z:h.z}}let o=0,a=0,c=0;s.forEach((h,d)=>{let p=e.tilePos(h),f=1/(d+1);o+=(p.x-n.x)*f,a+=(p.z-n.z)*f,c+=f});let l=e.tangent.get(t.tileId);o=o/c+l.x*.8,a=a/c+l.z*.8;let u=Math.hypot(o,a)||1;return{x:o/u,z:a/u}}routePoint(t,e){let n=this.L,s=t.rest,r=e;if(t.drive){let l=t.drive.s+e;if(l<=t.drive.total){if(l<0){let h=t.edges[0],d=h.atF(0),p=h.dirF(0),f=n.slope.get(h.from)||0;return{x:d.x+p.x*l,y:d.y+f*l,z:d.z+p.z*l}}let u=t.drive.where(l);return t.edges[u.i].atF(u.f)}r=l-t.drive.total,s=t.edges[t.edges.length-1].to}if(r>0)for(let l of this.walkFrom(t,s,4)){let u=n.edge(s,l);if(!u)break;if(r<u.arc)return u.atF(r/u.arc);r-=u.arc,s=l}let o=n.tilePos(s),a=n.tangent.get(s),c=n.slope.get(s)||0;return{x:o.x+a.x*r,y:o.y+c*r,z:o.z+a.z*r}}walkFrom(t,e,n){let s=this.state,r=this.L,o=[],a=s&&s.players.find(c=>this.cars.get(c.id)===t);for(;o.length<n;){let c=r.byId.get(e);if(!c||!c.next.length)break;let l=a&&a.forkChoices&&a.forkChoices[e];if(c.next.length>1&&!l)break;e=c.next.length>1?l:c.next[0],o.push(e)}return o}lookDir(t,e,n){let s,r;if(e.moving){let l=e.base,u=0,h=0,d=0;for(let[p,f]of[[.9,1],[2,.8],[3.4,.6]]){let _=this.routePoint(e,p),m=_.x-l.x,g=_.z-l.z,x=Math.hypot(m,g);x>.001&&(u+=m/x*f,h+=g/x*f,d+=f)}d&&(s=u/d,r=h/d)}if(s==null){let l=this.forwardFrom(Object.assign({},t,{tileId:e.rest}));s=l.x,r=l.z}let o=Math.hypot(s,r)||1;s/=o,r/=o,this.lookF||(this.lookF={x:s,z:r});let a=1-Math.exp(-3.5*n);this.lookF.x+=(s-this.lookF.x)*a,this.lookF.z+=(r-this.lookF.z)*a;let c=Math.hypot(this.lookF.x,this.lookF.z)||1;return{x:this.lookF.x/c,z:this.lookF.z/c}}focusAt(t,e){let n=this.L.tilePos(t),s=this.L.tangent.get(t);this.cam.focus(new O(n.x,n.y+Ze,n.z),s,e)}update(t){let e=performance.now(),n=e/1e3,s=this.L;!this.still&&this.quality!=="low"&&this.sea.userData.update(n),this.visit&&this.updateVisit(e),this.props.update(n);let r=this.state;for(let[u,h]of this.cars){let d=h.obj.userData.body,p=null,f=0;if(h.moving=!!h.drive,h.drive){h.drive.advance(t),f=h.drive.a;let P=this.routePoint(h,0),F=this.routePoint(h,Oh),V=this.routePoint(h,-Oh),N=Math.hypot(F.x-V.x,F.z-V.z)||1,Y=Math.min(Gy,h.drive.s,h.drive.total-h.drive.s),et=P.x,D=P.z,X=F,z=V;if(Y>.01){let H=this.routePoint(h,Y),Z=this.routePoint(h,-Y),at=12;et=(H.x+Z.x)/2,D=(H.z+Z.z)/2;for(let mt=1;mt<at;mt++){let B=this.routePoint(h,(mt/at*2-1)*Y);et+=B.x,D+=B.z}et/=at,D/=at,Y>Oh&&(X=H,z=Z)}if(p=Math.atan2(X.x-z.x,X.z-z.z),h.grade=(F.y-V.y)/N,h.base.set(et,Math.max(P.y-.012,(F.y+V.y)/2)+Ze,D),h.drive.done){let H=h.edges[h.edges.length-1].to;h.drive=null,h.edges=null,h.rest=H}else h.drive.resting&&h.drive.cursor&&!h.drive.moving&&(h.moving=!1)}if(!h.drive){let P=s.tilePos(h.rest),F=s.tangent.get(h.rest);p=Math.atan2(F.x,F.z),h.grade=s.slope.get(h.rest)||0,h.base.set(P.x,P.y+Ze,P.z)}let _=h.moving?Ld:h.slot||Ld,m=1-Math.exp(-(h.moving?5:7)*t);h.off.x+=(_.x-h.off.x)*m,h.off.z+=(_.z-h.off.z)*m;let g=Math.sin(h.yaw),x=Math.cos(h.yaw);h.pos.set(h.base.x+h.off.x,h.base.y+(h.off.x*g+h.off.z*x)*h.grade,h.base.z+h.off.z);let y=p-h.yaw;for(;y>Math.PI;)y-=Math.PI*2;for(;y<-Math.PI;)y+=Math.PI*2;let M=Math.min(t,.05),S=Math.max(-Nd,Math.min(Nd,y*(h.moving?24:7))),b=h.yr||0;h.yr=Math.abs(S)>Math.abs(b)||S*b<0?b+Math.max(-Dd*M,Math.min(Dd*M,S-b)):S,h.yaw+=Math.abs(h.yr*M)>Math.abs(y)&&h.yr*y>0?y:h.yr*M;let v=h.moving?Math.max(-.05,Math.min(.05,-f*.005)):0;d.rotation.x+=(v-d.rotation.x)*(1-Math.exp(-8*t)),h.obj.scale.setScalar(h.obj.scale.x+(_.s-h.obj.scale.x)*m),h.obj.position.copy(h.pos);let E=-Math.atan(h.grade||0);h.lean=h.lean==null?E:h.lean+(E-h.lean)*(1-Math.exp(-30*t)),h.obj.rotation.set(h.lean,h.yaw,0,"YXZ");let w=r&&r.phase==="playing"&&r.currentId===u&&!h.moving&&!this.still?Math.abs(Math.sin(n*3.2))*.02:0;d.position.y+=(w-d.position.y)*(1-Math.exp(-12*t))}let o=r&&r.phase==="playing"?r.players.find(u=>u.id===r.currentId):null,a=o&&this.cars.get(o.id);if(o&&a){this.ring.visible=!0,this.ring.position.set(a.base.x,a.base.y+.012,a.base.z),this.ring.rotation.set(a.lean,a.yaw,0,"YXZ");let u=1+.06*Math.sin(n*5),h=!a.moving&&s.byId.get(a.rest).event.stop?1.25:1;this.ringS=this.ringS==null?h:this.ringS+(h-this.ringS)*(1-Math.exp(-8*t)),this.ring.scale.setScalar(u*this.ringS),this.ring.userData.ring.material.color.set(o.color),this.ring.userData.glow.material.color.set(o.color),this.updateArrows(o,r,n);let d=this.routePoint(a,1.9).y+Ze,p=a.base.y+(d-a.base.y)*.5;(this.lookId!==o.id||this.lookY==null)&&(this.lookY=p,this.lookId=o.id),this.lookY+=(p-this.lookY)*(1-Math.exp(-4*t)),this.cam.setTarget(Hy.set(a.base.x,this.lookY,a.base.z),this.lookDir(o,a,t)),this.wokeUp&&(this.wokeUp=!1,this.cam.snap())}else if(this.ring.visible=!1,this.arrows.forEach(u=>{u.visible=!1}),this.forkLabels.forEach(u=>{u.hidden=!0}),this.debugCam){let u=this.debugCam;this.cam.dist=u.dist,this.cam.setTarget(new O(u.x,u.y,u.z),{x:Math.sin(u.yaw),z:Math.cos(u.yaw)})}else if(!r||r.phase==="lobby"){this.lobbyYaw+=t*.06;let u=s.tilePos("T00");this.cam.setTarget(new O(u.x,u.y,u.z),{x:Math.sin(this.lobbyYaw),z:Math.cos(this.lobbyYaw)})}this.cam.update(t);{let u=this.cam.yaw;this.rib.orient(Math.sin(u),Math.cos(u))}let c=(this.insetTarget||0)*.32;this.inset=(this.inset||0)+(c-(this.inset||0))*(1-Math.exp(-6*t)),Math.abs(this.inset)>.5?this.camera.setViewOffset(this.vw,this.vh,this.inset,0,this.vw,this.vh):this.camera.view&&this.camera.view.enabled&&this.camera.clearViewOffset(),ur.uOn.value=a?1:0,a&&(ur.uCam.value.copy(this.camera.position),ur.uCar.value.copy(a.pos));let l=this.cam.smoothAim;if(this.sun.position.set(l.x+6,l.y+14,l.z+8),this.sun.target.position.copy(l),this.renderer.render(this.scene,this.camera),this.updateLabels(o),this.diagTimer+=t,this.diagTimer>.25){let u=this.diag();this.lastDiag=u,o&&!this.visit&&["READY","FOLLOW","EVENT"].includes(this.cam.mode)&&this.cam.adapt(u,this.diagTimer),this.diagTimer=0,this.fire("frame",u)}}updateArrows(t,e,n){let s=this.L,r=s.byId.get(t.tileId),o=e.stage==="await_spin"||e.stage==="choice",a=[];if(o&&r.next.length){let c=t.forkChoices&&t.forkChoices[r.id];a=r.next.length>1&&!c?r.next:[c||r.next[0]]}this.arrows.forEach((c,l)=>{let u=a[l];if(!u){c.visible=!1,this.forkLabels[l].hidden=!0;return}let h=s.edge(r.id,u),d=.5+(.045*Math.sin(n*3)-.08)/h.arc,p=h.at(d),f=h.dir(d);c.visible=!0,c.position.set(p.x,p.y+Ze+.03,p.z),c.rotation.set(-Math.atan(h.gradF(d)),Math.atan2(f.x,f.z),0,"YXZ"),c.scale.setScalar(.82),c.material.color.set(a.length>1?"#ffffff":t.color),c.material.emissive.set(a.length>1?"#ffffff":t.color);let _=this.forkLabels[l];if(a.length>1){let m=(r.event.options||[]).find(x=>x.to===u);_.textContent=m?m.label:u,_.hidden=!1;let g=h.at(1);_.dataset.x=g.x,_.dataset.y=g.y+.45,_.dataset.z=g.z}else _.hidden=!0})}project(t){let e=t.clone().project(this.camera);return{x:(e.x+1)/2*this.vw,y:(1-e.y)/2*this.vh,z:e.z,inFront:e.z<1&&e.z>-1}}updateLabels(t){let e=this.camera.position;for(let[,n]of this.cars){let s=this.project(n.pos.clone().add(new O(0,.55,0))),r=t&&this.cars.get(t.id)===n,o=e.distanceTo(n.pos),a=s.inFront&&s.x>-50&&s.x<this.vw+50&&s.y>-50&&s.y<this.vh+50&&o<26;n.tag.style.display=a?"":"none",a&&(n.tag.style.transform=`translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -100%)`,n.tag.classList.toggle("active",!!r),n.tag.classList.toggle("offline",!!n.offline),n.tag.style.zIndex=r?5:2)}for(let[n,s]of this.houses){let r=new O(s.plot.x,s.top+.12,s.plot.z),o=this.project(r),a=e.distanceTo(r),c=this.visit&&this.visit.id===n,l=o.inFront&&o.x>0&&o.x<this.vw&&o.y>30&&o.y<this.vh&&a<30;s.el.style.display=l?"":"none",l&&(s.el.classList.toggle("far",a>14&&!c),s.el.style.transform=`translate(${o.x.toFixed(1)}px, ${o.y.toFixed(1)}px) translate(-50%, -100%)`)}for(let n of this.forkLabels){if(n.hidden)continue;let s=this.project(new O(+n.dataset.x,+n.dataset.y,+n.dataset.z));n.style.transform=`translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -100%)`}}diag(){let t=this.state;this.camera.updateMatrixWorld();let n=0,s=new Set;for(let c of this.L.tiles){let l=this.project(Ud(this.L.tilePos(c.id)));l.inFront&&l.x>=0&&l.x<=this.vw&&l.y>=0&&l.y<=this.vh&&(n++,s.add(c.id))}let r={visible:n,fov:this.cam.fov,pitch:this.cam.pitch+this.cam.manual.pitch,dist:+this.cam.distNow.toFixed(2),lookK:+this.cam.lookK.toFixed(3),mode:this.cam.mode,vw:this.vw,vh:this.vh},o=t&&t.players.find(c=>c.id===t.currentId),a=o&&this.cars.get(o.id);if(a){let c=this.project(a.pos);r.carX=+(c.x/this.vw).toFixed(3),r.carY=+(c.y/this.vh).toFixed(3);let l=1/0,u=-1/0,h=new O;a.obj.userData.body.updateMatrixWorld(!0),a.obj.userData.body.traverse(f=>{if(!f.isMesh)return;let _=f.geometry.attributes.position;for(let m=0;m<_.count;m++){h.fromBufferAttribute(_,m).applyMatrix4(f.matrixWorld);let g=this.project(h);l=Math.min(l,g.x),u=Math.max(u,g.x)}}),r.carWpx=Math.round(u-l),r.carWpct=+((u-l)/this.vw*100).toFixed(2);let d=0,p=a.tileId;for(let f=0;f<30;f++){let _=this.L.byId.get(p);if(!_||!_.next.length)break;if(p=_.next.length>1&&o.forkChoices[p]||_.next[0],s.has(p))d++;else break}r.ahead=d,r.tileId=a.tileId}return r}viewPolygon(){let t=new jr,e=new Ln(new O(0,1,0),-.3),n=[];for(let[s,r]of[[-1,1],[1,1],[1,-1],[-1,-1]]){t.setFromCamera(new Ct(s,r*(r>0?.85:1)),this.camera);let o=new O;if(!t.ray.intersectPlane(e,o))return null;let a=o.x-this.camera.position.x,c=o.z-this.camera.position.z,l=Math.hypot(a,c);l>40&&(o.x=this.camera.position.x+a/l*40,o.z=this.camera.position.z+c/l*40),n.push({x:o.x,z:o.z})}return n}dispose(){cancelAnimationFrame(this.raf),this.ro.disconnect(),this.io&&this.io.disconnect(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose();let e=t.material;e&&(e.map&&e.map.dispose(),e.dispose()),t.isInstancedMesh&&t.dispose()}),this.sun.shadow.map&&this.sun.shadow.map.dispose(),this.renderer.dispose(),this.overlay.textContent="",this.mount.removeChild(this.renderer.domElement)}};function Vy(){let t=new zi(new Rn(.05,1),new be({roughness:1}),26),e=new de,n=new O,s=["#efe6d2","#efe6d2","#f7d774","#f28ba8","#7cc6e0"];for(let r=0;r<26;r++)t.setColorAt(r,new qt(s[r%5]));return t.visible=!1,t.frustumCulled=!1,{mesh:t,play(r,o,a){if(t.visible=!a&&o>0&&o<1,!!t.visible){for(let c=0;c<26;c++){let l=c%5<2,u=c*2.4,h=(o*(l?2.6:1)+c*.13)%1,d=l?.4+h*.35:.2+h*.6,p=l?.04+h*.12:.5+h*1.1-h*h*1.1,f=l?1.2*(1-h):o>.7?.45*(1-h):.001;e.makeRotationY(u).scale(n.setScalar(Math.max(.001,f))).setPosition(r.x+Math.cos(u)*d,r.y+p,r.z+Math.sin(u)*d),t.setMatrixAt(c,e)}t.instanceMatrix.needsUpdate=!0}}}}function Fd(){try{let i=document.createElement("canvas");return!!(window.WebGL2RenderingContext&&i.getContext("webgl2"))||!!i.getContext("webgl")}catch{return!1}}function Wy(i,t,e,n,s,r,o){i.fillStyle="#dcebc9",i.fillRect(0,0,s,r);for(let[a,c,l,u]of t.hills){let[h,d]=e(a,c),p=i.createRadialGradient(h,d,0,h,d,l*n*1.4);p.addColorStop(0,`rgba(96,150,80,${Math.min(.55,u*.18)})`),p.addColorStop(1,"rgba(96,150,80,0)"),i.fillStyle=p,i.beginPath(),i.arc(h,d,l*n*1.4,0,Math.PI*2),i.fill()}i.beginPath();for(let a=o.x0-2;a<=o.x1+2;a+=.3){let[c,l]=e(a,bn(a));a===o.x0-2?i.moveTo(c,l):i.lineTo(c,l)}i.lineTo(s+10,r+10),i.lineTo(-10,r+10),i.closePath(),i.fillStyle="#8fcbd3",i.fill(),i.strokeStyle="#f3dfa6",i.lineWidth=Math.max(2,n*.35),i.stroke(),i.setLineDash([n*.4,n*.35]),i.strokeStyle="rgba(110,110,110,0.55)",i.lineWidth=Math.max(1,n*.12);for(let a of[t.scenery.r304,t.scenery.wakamiya,t.scenery.monorail])i.beginPath(),a.forEach(([c,l],u)=>{let[h,d]=e(c,l);u?i.lineTo(h,d):i.moveTo(h,d)}),i.stroke();i.setLineDash([])}var Yl=class{constructor(t,e,n={}){this.cv=t,this.L=e,this.big=!!n.big,this.pad=n.pad||(this.big?40:10);let s=e.bounds;this.world={x0:s.minX-2.2,x1:s.maxX+2.4,z0:s.minZ-2.2,z1:s.maxZ+2.6}}resize(){let t=this.cv.getBoundingClientRect(),e=Math.min(2,window.devicePixelRatio||1);this.w=Math.max(10,t.width),this.h=Math.max(10,t.height),this.cv.width=Math.round(this.w*e),this.cv.height=Math.round(this.h*e),this.dpr=e;let n=this.world,s=(this.w-this.pad*2)/(n.x1-n.x0),r=(this.h-this.pad*2)/(n.z1-n.z0);this.s=Math.min(s,r),this.ox=(this.w-(n.x1-n.x0)*this.s)/2-n.x0*this.s,this.oz=(this.h-(n.z1-n.z0)*this.s)/2-n.z0*this.s}P(t,e){return[this.ox+t*this.s,this.oz+e*this.s]}draw(t,e){if(this.w||this.resize(),!(this.s>0))return;let n=this.cv.getContext("2d"),s=this.L,r=this.s;n.setTransform(this.dpr,0,0,this.dpr,0,0),n.clearRect(0,0,this.w,this.h),Wy(n,s,(u,h)=>this.P(u,h),r,this.w,this.h,this.world);let o={},a=t&&t.players?t.players.find(u=>u.id===t.currentId):null;for(let u of s.edges){let h=s.byId.get(u.from).zone;n.strokeStyle="#ffffff",n.lineWidth=Math.max(3,r*.55),n.lineCap="round",n.beginPath();for(let d=0;d<=12;d++){let p=u.at(d/12),[f,_]=this.P(p.x,p.z);d?n.lineTo(f,_):n.moveTo(f,_)}n.stroke(),n.strokeStyle=Th[h],n.lineWidth=Math.max(2,r*.32),n.stroke()}if(a&&a.forkChoices)for(let[u,h]of Object.entries(a.forkChoices)){let d=s.edge(u,h);if(d){n.strokeStyle=a.color,n.lineWidth=Math.max(3,r*.42),n.beginPath();for(let p=0;p<=12;p++){let f=d.at(p/12),[_,m]=this.P(f.x,f.z);p?n.lineTo(_,m):n.moveTo(_,m)}n.stroke()}}for(let u of s.tiles){let[h,d]=this.P(u.anchor.x,u.anchor.z),p=u.event,f=p.stop||p.type==="start",_=Ri[ir(p)]||Ri.moneyPlus,m=f?Math.max(4,r*.42):Math.max(2,r*(this.big?.3:.2));n.fillStyle=this.big||f?_.fill:"#ffffff",n.strokeStyle=f?_.border||"#1f4d2b":this.big?"#4b4030":Th[u.zone],n.lineWidth=f?2:1.2,n.beginPath(),n.arc(h,d,m,0,Math.PI*2),n.fill(),n.stroke()}if(e&&e.length===4&&(n.beginPath(),e.forEach((u,h)=>{let[d,p]=this.P(u.x,u.z);h?n.lineTo(d,p):n.moveTo(d,p)}),n.closePath(),n.fillStyle="rgba(255,255,255,0.18)",n.fill(),n.strokeStyle="rgba(30,60,40,0.85)",n.lineWidth=1.5,n.stroke()),t&&t.players){let u={};t.players.forEach(h=>{(u[h.tileId]=u[h.tileId]||[]).push(h)});for(let[h,d]of Object.entries(u)){let p=s.byId.get(h);p&&d.forEach((f,_)=>{let[m,g]=this.P(p.anchor.x,p.anchor.z),x=_/d.length*Math.PI*2,y=d.length>1?Math.max(4,r*.35):0,M=m+Math.cos(x)*y,S=g+Math.sin(x)*y,b=t.currentId===f.id,v=(b?1.5:1)*Math.max(4,r*(this.big?.42:.3));b&&(n.fillStyle="rgba(255,255,255,0.85)",n.beginPath(),n.arc(M,S,v+4,0,Math.PI*2),n.fill()),n.fillStyle=f.color,n.strokeStyle="#1b1b1b",n.lineWidth=2,n.beginPath(),n.arc(M,S,v,0,Math.PI*2),n.fill(),n.stroke(),this.big&&(n.fillStyle="#1b1b1b",n.font=`800 ${Math.max(10,v*1.1)}px "M PLUS Rounded 1c", sans-serif`,n.fillText(Array.from(f.name)[0]||"?",M,S+.5))})}}let c=this.w-(this.big?34:16),l=this.big?34:16;n.fillStyle="#1f4d2b",n.font=`800 ${this.big?16:11}px sans-serif`,n.textAlign="center",n.beginPath(),n.moveTo(c,l-(this.big?14:9)),n.lineTo(c+(this.big?7:5),l+2),n.lineTo(c-(this.big?7:5),l+2),n.closePath(),n.fill(),n.fillText("N",c,l+(this.big?14:10))}};function Od(i){let t;try{t=new js({antialias:!0,alpha:!0,powerPreference:"low-power"})}catch{return null}t.toneMapping=ls,t.toneMappingExposure=.92,t.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),t.shadowMap.enabled=!0;let e=t.domElement,n=new is,s=new on(32,1.8,.1,20);n.add(new rs(15398143,9077864,1.5));let r=new Xi(16773336,2.65);r.position.set(1.6,3.6,2.6),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.bias=-8e-4,r.shadow.normalBias=.01,Object.assign(r.shadow.camera,{left:-1,right:1,top:1,bottom:-1,near:.5,far:9}),n.add(r);let o=new Te;n.add(o);let a=new Nt(new Se(.72,.75,.05,48),new be({color:"#8fc163",roughness:1}));a.position.y=-.026,a.receiveShadow=!0,o.add(a);let c=null,l=0,u=.5,h=null,d=0,p=0,f=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;function _(g){c&&(o.remove(c),c.geometry.dispose()),c=kl(g.regionId,g.gradeId,g.wall,g.roof,g.color),o.add(c)}_(i),e.addEventListener("pointerdown",g=>{h=g.clientX,e.setPointerCapture(g.pointerId)}),e.addEventListener("pointermove",g=>{h!=null&&(u+=(g.clientX-h)*.012,h=g.clientX,d=0)}),e.addEventListener("pointerup",()=>{h=null}),e.addEventListener("pointercancel",()=>{h=null});function m(g){if(l=requestAnimationFrame(m),document.hidden)return;let x=Math.min(.1,(g-p)/1e3);p=g,d+=x;let y=e.parentNode?e.parentNode.clientWidth:0,M=e.parentNode?e.parentNode.clientHeight:0;!y||!M||(e.dataset.s!==y+"x"+M&&(e.dataset.s=y+"x"+M,t.setSize(y,M,!1),s.aspect=y/M,s.updateProjectionMatrix()),!f&&h==null&&d>1.5&&(u+=x*.35),o.rotation.y=u,s.position.set(0,1.5,2.35),s.lookAt(0,.24,0),t.render(n,s))}return{canvas:e,set:_,start(){p=performance.now(),l=requestAnimationFrame(m)},dispose(){cancelAnimationFrame(l),c&&c.geometry.dispose(),a.geometry.dispose(),a.material.dispose(),t.dispose(),t.forceContextLoss&&t.forceContextLoss()}}}window.K3D={BoardView3D:ql,MiniMap:Yl,buildLayout:Cl,webglAvailable:Fd,createHousePreview:Od};})();
